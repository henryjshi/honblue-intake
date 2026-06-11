#!/usr/bin/env python3
"""
HONBLUE KB validator. Single-file, no dependencies (stdlib only). Runs from anywhere; assumes
the script lives in `<KB root>/_tools/validate_kb.py` and the KB folders sit alongside.

What it checks:

1. ERRORS (broken contract — must fix):
   - filename mismatch: the `id:` field doesn't match the filename
   - missing required field: id, display_name, source_type, status
   - broken cross-reference: a referenced ID doesn't exist as a file, and doesn't match
     the known "intentional placeholder" patterns
   - invalid controlled-vocab value: a field uses a value not in the allowed enum

2. WARNINGS (intentional gaps — informational):
   - pending-stub reference: a referenced ID is in the known "external brand /
     industry-equivalent / future-stub" list and is genuinely expected to become an
     entry eventually
   - placeholder reference: a `generic-*` or category-string reference that is intentional
     and never needs a real entry

3. INFO (drift/staleness — for housekeeping):
   - status: draft AND confidence_score: >= 8 → review-ready, flag for SME
   - last_verified more than 180 days old

Usage:
    python validate_kb.py                  # validate everything
    python validate_kb.py --quiet          # only errors
    python validate_kb.py --warnings       # errors + warnings (default also shows pending stubs)
    python validate_kb.py --info           # add staleness/review-ready info
    python validate_kb.py --stub-punchlist # print just the pending stubs as a checklist

Exit code: 0 if no errors, 1 if errors present.
"""

import argparse
import os
import re
import sys
from collections import defaultdict
from datetime import date, datetime

# ---------------------------------------------------------------------------
# KB layout
# ---------------------------------------------------------------------------

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
KB_ROOT = os.path.dirname(SCRIPT_DIR)

CONTENT_FOLDERS = [
    "substrates", "products", "workflows", "labor", "fulfillment",
    "industries", "use-cases", "_references", "hardware",
]
THREE_AXIS_FOLDERS = {"products", "use-cases", "industries"}

# Folders that should NOT be processed as entries
SKIP_FOLDERS = {"_templates", "_tools"}

# Files within content folders to skip
SKIP_FILE_PREFIXES = ("_",)  # _table-of-contents.md etc.

# ---------------------------------------------------------------------------
# Controlled vocabularies (kept in sync with _vocabularies.md)
# ---------------------------------------------------------------------------

VOCAB = {
    "status": {"draft", "sme-reviewed", "verified"},
    "source_type": {"manufacturer_stated", "industry_standard", "honblue_standard"},
    "environment": {"indoor", "outdoor", "fleet", "marine_adjacent"},
    "durability_class": {"ephemeral", "short", "medium", "long", "permanent"},
    "complexity": {"standard", "custom", "high_touch", "custom_simplex", "custom_complex"},
    "use_context": {
        "indoor_temporary", "indoor_permanent", "outdoor_event_short", "outdoor_temporary",
        "outdoor_permanent", "fleet", "marine_adjacent", "wayfinding", "floor_traffic",
        "pop_retail", "regulated_ada",
    },
    "workflow_category": {
        "prepress", "print", "finish", "cut", "fabricate", "mount", "assemble", "install_prep",
    },
    "install_type": {"vinyl", "mechanical", "electrical", "wallcovering", "hybrid"},
    "install_complexity": {"simple", "standard", "complex", "high_touch"},
    "travel_capability": {"oahu_only", "neighbor_island_capable", "mainland_capable"},
    "security_clearance": {"none", "controlled_access", "security_cleared"},
    "division": {"lfg", "aec", "cp", "dp", "hb_maui", "dispatch"},
    "production_mode": {"in_house", "outsourced", "hybrid"},
    "industry_type": {
        "aec", "hospitality", "healthcare", "government", "nonprofit_education",
        "corporate", "agencies", "retail", "financial_services",
    },
    "certifications": {
        "3m_mcs", "uasg", "pdaa_master", "pdaa_certified", "ada_compliant",
        "class_a_fire", "astm_slip_resistant", "wia",
        # Substrate/material certs in real use (extend vocab in _vocabularies.md to match):
        "greenguard", "iso_22196", "epa_registered", "facts_certified", "ul_listed",
        # Prepress/print certs:
        "g7_certified",
    },
}

REQUIRED_FIELDS = {
    "default": ["id", "display_name", "source_type", "status"],
}

# Fields whose values are CROSS-REFERENCES (IDs that should resolve to entries).
# Not all of these appear on every entry; checked only when present.
CROSSREF_FIELDS = {
    "typical_workflows", "typical_finishes", "typical_applications",
    "typical_products", "typical_industries", "typical_use_cases",
    "appears_in_use_cases", "related_use_cases",
    "runs_substrates", "not_for_substrates",
    "upstream_workflows", "downstream_workflows",
}

# Cross-reference fields inside `substitute_substrates:` block
SUBSTITUTE_KEYS = {"direct_equivalent", "acceptable_substitute", "emergency_substitute"}

# Known intentional-placeholder ID prefixes / exact values (warned, not errored)
PENDING_STUB_PREFIXES = (
    # Vinyl film brand variants (mainland equivalents to 3M, awaiting substrate inventory)
    "avery-", "orafol-", "3m-180mc", "3m-edge-sealer", "3m-ij35c",
    "3m-8520-laminate", "8171-perforated-window-laminate",
    # 3M floor-laminate variants
    "3m-3647-", "3m-8509-",
    # ACM brand variants — RESOLVED in B4: all folded as aliases on aluminum-composite-material
    # PVC brand variants — RESOLVED in B4: all folded as aliases on pvc-sheet
    # Coroplast brand variants — RESOLVED in B5: folded as aliases on corrugated-polypropylene
    # Banner brand variants — RESOLVED in B6: all folded as aliases on scrim-banner / blockout-banner / mesh-banner
    # arlon-dpf-8000 / avery-dpf-8000 — RESOLVED in B6: full entry created at arlon-dpf-8000 with Avery as alias
    # Acrylic brand variants — RESOLVED in B4: lucite/optix/acrylite folded as aliases on acrylic-sheet
    # ADA fabrication materials
    "photopolymer-resin",
    # Workflows not yet drafted
    "sign-assembly", "screen-print", "dye-sub-print", "laser-cut",
    "edge-polishing", "h-wire-stake", "vehicle-surface-prep", "wall-graphic-surface-prep",
    "prepress-design-selection", "wet-application-install",
    # Future product subtypes
    "monument-sign",
    # Composition row IDs (substrate-format prefix — size + spec, not real substrate IDs)
    # Linter sub-batch 29+ added typical_compositions rows with descriptive IDs like
    # "3mm-brushed-aluminum" / "1-4-clear-cast" / "13oz-backlit" — treat as placeholder composition labels
    "1-", "2-", "3-", "8mm-", "3mm-", "4mm-", "6mm-", "9mm-", "10mm-", "12mm-", "16mm-", "19mm-", "25mm-",
    "1mm-", "5mm-", "38mm-", "7oz-", "8oz-", "13oz-", "15oz-", "18oz-",
    # SME question IDs (linter-generated tracking refs)
    "q-",
    # Linter sub-batch 29+ composition row IDs by substrate / brand
    "3630-", "8624-", "aftermarket-", "dpf-8000-",
    "bright-white-", "3m-optical-clear-",
)
PLACEHOLDER_PREFIXES = (
    "generic-", "calendered-vinyl-",  # categorical placeholders, never real entries
)
PLACEHOLDER_EXACT = {
    # Design-labor application placeholders (P2 schema; design crosses all applications)
    "any", "sign-system", "brand-standard", "logo", "layout-only",
    # Raw material categories (no entry needed)
    "cardboard", "plywood", "foamboard", "poster-board",
    # Finish-type descriptors (used in `typical_finishes` informally)
    "paint", "anodized", "mill", "brushed", "raw", "sealer", "stain",
    "stock", "custom", "other", "for", "generic",
    "vinyl-faced", "direct-printed", "grommet", "silicone-edge-sewn",
    # Categorical strings used in `not_for_substrates` (multi-word originals;
    # parser keeps first token — these are the captured tokens)
    "all", "All", "wood", "fabric", "opaque", "Fasara",
    "lightweight-construction-wrap",
    # Sentinels
    "none", "N/A",
    # Sub-batch 29+ linter-added finish/treatment descriptors used in `typical_finishes`
    # These describe processes / aesthetics, not substrate IDs
    "applied", "factory", "matte", "painted", "polished", "routed", "sandblasted",
    "edge-painted", "face-applied", "hardcoat-film-aftermarket", "matte-overlay-aftermarket",
    "flame-polished", "profiled-edge", "routed-edge",
    "factory-AR", "factory-matte", "gloss-canvas", "satin-cotton-poly", "matte-cotton-poly", "matte-clear",
    "optical-clear", "drytac-optical-clear", "laminate-overcoat",
    "standard-frontlit", "standard-wallscape", "framed-print", "museum-mount",
    "paste-wall-suede", "peel-stick-suede", "gallery-wrap", "DI-NOC",
    # Additional finish/treatment descriptors from sub-batch 29+ linter
    "buff-polished", "cold-roll", "dimensional-letter-finish",
    "aftermarket-applied", "aftermarket-matte-overlay",
    # P-Taxo Step 3 — commercial-wallcovering surface_specializations inline IDs
    # These are master/specialization registry entries, not standalone substrate entries
    # (dreamscape-suede IS its own substrate file and resolves normally)
    "vinyl-smooth", "caviar",
}


# ---------------------------------------------------------------------------
# Frontmatter parsing (minimal YAML — no dep)
# ---------------------------------------------------------------------------

def read_frontmatter(path):
    """Return (frontmatter_text, body_text) or (None, None) if missing/malformed."""
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()
    m = re.match(r"^---\n(.*?)\n---\n?", content, re.DOTALL)
    if not m:
        return None, None
    return m.group(1), content[m.end():]


def parse_scalar(s):
    s = s.strip()
    # Strip surrounding quotes if balanced
    if (s.startswith('"') and s.endswith('"')) or (s.startswith("'") and s.endswith("'")):
        s = s[1:-1]
    return s


def parse_inline_list(s):
    """Parse `[a, b, c]` or empty `[]`. Returns list of strings."""
    s = s.strip()
    if s == "[]":
        return []
    m = re.match(r"^\[(.*)\]$", s)
    if not m:
        return None  # not an inline list
    inner = m.group(1).strip()
    if not inner:
        return []
    return [parse_scalar(x) for x in inner.split(",")]


def extract_fields(frontmatter):
    """
    Very small YAML-ish parser tailored to this KB's frontmatter shape.

    Returns dict where each value is one of:
      - str (scalar)
      - list of str (block-list or inline-list)
      - dict (nested block) — used for substitute_substrates, product_type, use_case_type
      - "BLOCK_SCALAR" sentinel for `|` block scalars (not parsed deeply; we just record
        the field exists)
    Lines starting with # are skipped. Inline `# comment` after a value is stripped.
    """
    fields = {}
    lines = frontmatter.split("\n")
    i = 0
    while i < len(lines):
        line = lines[i]
        stripped = line.rstrip()
        # Skip blank lines and full-line comments
        if not stripped.strip() or stripped.lstrip().startswith("#"):
            i += 1
            continue
        # Top-level field: starts at column 0, has "key: value" or "key:"
        m = re.match(r"^([A-Za-z_][A-Za-z0-9_]*)\s*:\s*(.*)$", line)
        if m:
            key = m.group(1)
            value_part = m.group(2)
            # Strip trailing comment from value
            value_part = re.sub(r"\s+#.*$", "", value_part).rstrip()

            if value_part == "":
                # Could be a block list, a block dict, or simply empty
                # Look ahead
                j = i + 1
                while j < len(lines) and (not lines[j].strip() or lines[j].lstrip().startswith("#")):
                    j += 1
                if j < len(lines) and lines[j].startswith("  - "):
                    # Block list
                    items = []
                    while j < len(lines):
                        nxt = lines[j]
                        if nxt.startswith("  - "):
                            item_text = nxt[4:]
                            item_text = re.sub(r"\s+#.*$", "", item_text).strip()
                            # If the item has a space (annotation like "fleet-wrap (when...)"),
                            # take only the first token as the ID candidate
                            if item_text:
                                items.append(item_text.split()[0] if " " in item_text else item_text)
                        elif nxt.strip() == "" or nxt.lstrip().startswith("#"):
                            j += 1
                            continue
                        elif nxt.startswith("  ") and not nxt.startswith("   "):
                            # 2-space indent without "- " — break (different field's content)
                            break
                        else:
                            break
                        j += 1
                    fields[key] = items
                    i = j
                    continue
                elif j < len(lines) and lines[j].startswith("  ") and not lines[j].startswith("  - "):
                    # Block dict — for substitute_substrates, product_type, etc.
                    sub = {}
                    while j < len(lines):
                        nxt = lines[j]
                        if nxt.startswith("  ") and not nxt.startswith("    "):
                            sub_m = re.match(r"^  ([A-Za-z_][A-Za-z0-9_]*)\s*:\s*(.*)$", nxt)
                            if sub_m:
                                sk = sub_m.group(1)
                                sv = re.sub(r"\s+#.*$", "", sub_m.group(2)).strip()
                                if sv == "":
                                    # Nested list?
                                    sub_items = []
                                    j2 = j + 1
                                    while j2 < len(lines):
                                        if lines[j2].startswith("    - "):
                                            it = re.sub(r"\s+#.*$", "", lines[j2][6:]).strip()
                                            if it:
                                                sub_items.append(it.split()[0] if " " in it else it)
                                        elif lines[j2].strip() == "" or lines[j2].lstrip().startswith("#"):
                                            j2 += 1
                                            continue
                                        else:
                                            break
                                        j2 += 1
                                    sub[sk] = sub_items
                                    j = j2
                                    continue
                                else:
                                    inline = parse_inline_list(sv)
                                    sub[sk] = inline if inline is not None else parse_scalar(sv)
                            else:
                                pass
                            j += 1
                        elif nxt.strip() == "" or nxt.lstrip().startswith("#"):
                            j += 1
                            continue
                        else:
                            break
                    fields[key] = sub
                    i = j
                    continue
                else:
                    fields[key] = ""
                    i = j
                    continue
            elif value_part == "|":
                # Block scalar — skip its body
                j = i + 1
                while j < len(lines) and (lines[j].startswith("  ") or lines[j].strip() == ""):
                    j += 1
                fields[key] = "BLOCK_SCALAR"
                i = j
                continue
            else:
                inline = parse_inline_list(value_part)
                fields[key] = inline if inline is not None else parse_scalar(value_part)
        i += 1
    return fields


# ---------------------------------------------------------------------------
# Validation
# ---------------------------------------------------------------------------

def collect_known_ids():
    """Walk all content folders and return set of known IDs (filename without .md)."""
    known = set()
    for folder in CONTENT_FOLDERS:
        path = os.path.join(KB_ROOT, folder)
        if not os.path.isdir(path):
            continue
        for filename in os.listdir(path):
            if not filename.endswith(".md") or filename.startswith(SKIP_FILE_PREFIXES):
                continue
            known.add(filename[:-3])
    return known


def classify_ref(ref, known_ids):
    """
    Return one of: "ok", "pending_stub", "placeholder", "broken".
    """
    if ref in known_ids:
        return "ok"
    if ref in PLACEHOLDER_EXACT:
        return "placeholder"
    for p in PLACEHOLDER_PREFIXES:
        if ref.startswith(p):
            return "placeholder"
    for p in PENDING_STUB_PREFIXES:
        if ref.startswith(p):
            return "pending_stub"
    return "broken"


def gather_crossrefs(fields):
    """Yield (field_path, ref) for every cross-reference in the frontmatter."""
    for k in CROSSREF_FIELDS:
        v = fields.get(k)
        if isinstance(v, list):
            for item in v:
                yield k, item
    sub = fields.get("substitute_substrates")
    if isinstance(sub, dict):
        for sk, sv in sub.items():
            if isinstance(sv, list):
                for item in sv:
                    yield f"substitute_substrates.{sk}", item
    # typical_compositions[].substrates[].id, .workflows[].id, .labor[].id, .fulfillment[].id
    # Block-scalar / nested-block parsing is incomplete in this minimal parser;
    # composition refs are accepted as structural and not validated here. The TODO
    # is to parse compositions; for now they are surfaced via regex in scan_compositions.


COMPOSITION_REF_RE = re.compile(r"^\s+-\s+id:\s+([a-z0-9_-][a-z0-9_-]*)\s*(#.*)?$")


def scan_compositions(frontmatter):
    """Regex-scan composition blocks for `- id: foo` cross-references."""
    refs = []
    for line in frontmatter.split("\n"):
        m = COMPOSITION_REF_RE.match(line)
        if m:
            refs.append(("typical_compositions.*.id", m.group(1)))
    return refs


def validate_entry(path, folder, known_ids):
    errors, warnings, infos = [], [], []
    pending_stubs = set()

    fm, _body = read_frontmatter(path)
    if fm is None:
        errors.append(f"{path}: no frontmatter")
        return errors, warnings, infos, pending_stubs

    fields = extract_fields(fm)
    filename = os.path.basename(path)[:-3]

    # 1) required fields
    for req in REQUIRED_FIELDS["default"]:
        if req not in fields or fields[req] == "":
            errors.append(f"{path}: missing required field `{req}`")

    # 2) filename == id
    entry_id = fields.get("id", "")
    if entry_id and entry_id != filename:
        # strip leading "★ " convention seen in templates
        clean_id = entry_id.replace("★ ", "").strip()
        if clean_id != filename:
            errors.append(f"{path}: id `{entry_id}` does not match filename `{filename}`")

    # 3) controlled vocab values
    for field, allowed in VOCAB.items():
        v = fields.get(field)
        if v is None or v == "" or v == "BLOCK_SCALAR":
            continue
        if isinstance(v, list):
            for item in v:
                bare = item.split("(")[0].strip()  # strip annotations like "fleet (with limits...)"
                if bare and bare not in allowed and not bare.startswith("★"):
                    errors.append(f"{path}: field `{field}` has invalid value `{item}` (allowed: {sorted(allowed)})")
        elif isinstance(v, str):
            bare = v.split("(")[0].strip()
            if bare and bare not in allowed and not bare.startswith("★"):
                errors.append(f"{path}: field `{field}` has invalid value `{v}` (allowed: {sorted(allowed)})")

    # 4) cross-references
    refs = list(gather_crossrefs(fields)) + scan_compositions(fm)
    for field_path, ref in refs:
        bare = ref.split("(")[0].strip()
        if not bare:
            continue
        status = classify_ref(bare, known_ids)
        if status == "broken":
            errors.append(f"{path}: broken cross-reference `{bare}` in `{field_path}`")
        elif status == "pending_stub":
            warnings.append(f"{path}: pending-stub reference `{bare}` in `{field_path}` (no entry yet; expected)")
            pending_stubs.add(bare)
        # placeholders and ok refs: no message

    # 5) info: review-ready and staleness
    try:
        cs = fields.get("confidence_score")
        if isinstance(cs, str):
            cs_int = int(cs.split()[0]) if cs.strip() else None
        else:
            cs_int = None
        status = fields.get("status", "")
        if cs_int is not None and cs_int >= 8 and status == "draft":
            infos.append(f"{path}: confidence {cs_int} but status draft — likely SME-ready")
    except (ValueError, TypeError):
        pass

    lv = fields.get("last_verified", "")
    if isinstance(lv, str) and re.match(r"^\d{4}-\d{2}-\d{2}$", lv):
        try:
            d = datetime.strptime(lv, "%Y-%m-%d").date()
            age = (date.today() - d).days
            if age > 180:
                infos.append(f"{path}: last_verified {age} days ago ({lv})")
        except ValueError:
            pass

    return errors, warnings, infos, pending_stubs


def main():
    parser = argparse.ArgumentParser(description="HONBLUE KB validator")
    parser.add_argument("--quiet", action="store_true", help="errors only")
    parser.add_argument("--warnings", action="store_true", help="errors + warnings")
    parser.add_argument("--info", action="store_true", help="errors + warnings + info")
    parser.add_argument("--stub-punchlist", action="store_true",
                        help="print the unique pending-stub IDs as a checklist and exit")
    args = parser.parse_args()

    known_ids = collect_known_ids()
    all_errors, all_warnings, all_infos = [], [], []
    all_pending = set()
    file_count = 0

    for folder in CONTENT_FOLDERS:
        folder_path = os.path.join(KB_ROOT, folder)
        if not os.path.isdir(folder_path):
            continue
        for filename in sorted(os.listdir(folder_path)):
            if not filename.endswith(".md") or filename.startswith(SKIP_FILE_PREFIXES):
                continue
            path = os.path.join(folder_path, filename)
            errors, warnings, infos, pending = validate_entry(path, folder, known_ids)
            all_errors.extend(errors)
            all_warnings.extend(warnings)
            all_infos.extend(infos)
            all_pending.update(pending)
            file_count += 1

    print(f"Validated {file_count} entries against {len(known_ids)} known IDs.")
    print(f"  Errors:   {len(all_errors)}")
    print(f"  Warnings: {len(all_warnings)}")
    print(f"  Info:     {len(all_infos)}")

    if args.stub_punchlist:
        print(f"\nUnique pending stubs ({len(all_pending)}):")
        for sid in sorted(all_pending):
            print(f"  - {sid}")
        return 0

    if all_errors:
        print("\nERRORS:")
        for e in all_errors:
            print(f"  {e}")
    if all_warnings and not args.quiet:
        print("\nWARNINGS:")
        for w in all_warnings:
            print(f"  {w}")
    if args.info and not args.quiet and all_infos:
        print("\nINFO:")
        for inf in all_infos:
            print(f"  {inf}")

    return 0 if not all_errors else 1


if __name__ == "__main__":
    sys.exit(main())
ending)}):")
        for sid in sorted(all_pending):
            print(f"  - {sid}")

    return 1 if all_errors else 0


if __name__ == "__main__":
    sys.exit(main())
rted(all_pending):
            print(f"  - {sid}")

    return 1 if all_errors else 0


if __name__ == "__main__":
    sys.exit(main())

