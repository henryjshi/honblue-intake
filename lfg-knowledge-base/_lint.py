#!/usr/bin/env python3
"""
HONBLUE KB Linter — schema v1.0 validation.

Walks every entry-type folder in the KB and validates:

  1. YAML frontmatter parses cleanly
  2. Required fields are present per entry type
  3. id field matches the filename
  4. Enum values are valid (product_type, use_case_type, industry_type,
     source_type, status, etc.) per _vocabularies.md
  5. Cross-references resolve to existing entries (typical_industries,
     appears_in_use_cases, typical_products, typical_use_cases,
     related_use_cases, specialization_of, and atomic IDs inside
     typical_compositions)
  6. Master/specialization consistency:
       - cannot be both master_product: true AND have specialization_of set
       - specialization_of must reference an existing product with master_product: true
       - specialization should share its master's L1 parent
  7. No entries still reference retired legacy enum values (sub-batch 18/20
     legacy parent migrations)

Usage:
  cd /path/to/honblue\ knowledge\ base
  python3 _lint.py             # human-readable output, exits non-zero on errors

Requires:
  Python 3.8+
  PyYAML (pip install pyyaml --break-system-packages on managed systems)

Exit codes:
  0  no errors (warnings only)
  1  errors found
  2  setup error (PyYAML missing, can't find KB folders)
"""

import sys
import re
from pathlib import Path
from collections import defaultdict

try:
    import yaml
except ImportError:
    print("ERROR: PyYAML not installed. Run: pip install pyyaml")
    sys.exit(2)


# ============================================================================
# Schema constants — keep in sync with _vocabularies.md and _schema.md
# ============================================================================

KB_ROOT = Path(__file__).parent

ENTRY_FOLDERS = [
    "substrates", "workflows", "labor", "fulfillment",
    "products", "industries", "use-cases",
]

PRODUCT_TYPE_PARENTS = {
    "banners", "rigid_signs", "dimensional_signs", "illuminated_signs",
    "ada_and_wayfinding", "vehicle_graphics", "wall_graphics_and_coverings",
    "window_graphics", "floor_graphics", "stickers_and_labels",
    "tradeshow_and_event", "pop_and_retail", "services",
}

USE_CASE_TYPE_PARENTS = {
    "new_build_projects", "refresh_rebrand_programs", "promotional_cycles",
    "recognition_honors", "compliance_regulatory", "specialty_events",
    "multi_location_rollouts",
}

INDUSTRY_TYPES = {
    "aec", "hospitality", "healthcare", "government", "nonprofit_education",
    "corporate", "agencies", "retail", "financial_services",
}

SOURCE_TYPES = {"manufacturer_stated", "industry_standard", "honblue_standard"}
STATUSES = {"draft", "sme-reviewed", "verified"}
DIVISIONS = {
    "lfg", "reprographics", "digital_print", "offset_print",
    "promotional_items", "rentals", "managed_print_services", "direct_mail",
}

PRODUCTION_MODES = {"in_house", "outsourced", "hybrid"}
SUBSTRATE_TIERS = {"budget", "standard", "premium", "specialty"}
SITE_SURVEY_REQUIREMENTS = {"never", "conditional", "always"}

# Sub-batch 30 — sme_questions[] structure
SME_OWNERS = {
    "stan", "dave", "install_lead", "finishing_operator",
    "sales", "marketing", "legal", "henry",
}
SME_PRIORITIES = {"critical", "high", "medium", "low"}
SME_ANSWER_FORMATS = {"yes_no", "validate_only", "multi_select", "structured", "free_text"}
SME_QUESTION_STATUSES = {"open", "answered", "pending_review", "closed"}
# Vocab is yes / no / limited. Unquoted `yes`/`no` parse as YAML booleans (True/False),
# so the linter accepts booleans + the literal string "limited". Authors may write
# yes/no unquoted or "yes"/"no" quoted — both forms are accepted.
CUSTOMIZATION_FLAGS = {True, False, "limited", "yes", "no"}

# Parents retired in sub-batch 20 — any entry still using one of these
# is a migration miss and gets flagged.
RETIRED_PRODUCT_PARENTS = {
    "wraps_and_vehicle_graphics", "wall_and_window_graphics", "signage",
    "building_and_construction", "pop_and_retail_displays",
}

REQUIRED_BASE = [
    "id", "display_name", "source_type", "confidence_score",
    "status", "last_verified", "last_verified_by", "division",
]

REQUIRED_PER_FOLDER = {
    "products":    REQUIRED_BASE + ["product_type"],
    "industries":  REQUIRED_BASE + ["industry_type", "icp_id"],
    "use-cases":   REQUIRED_BASE + ["use_case_type", "scope", "typical_duration"],
    "substrates":  REQUIRED_BASE + ["manufacturer", "substrate_category", "environment"],
    "workflows":   REQUIRED_BASE + ["workflow_category"],
    "labor":       REQUIRED_BASE + ["labor_category", "crew_size"],
    "fulfillment": REQUIRED_BASE + ["fulfillment_mode"],
}


# ============================================================================
# Error collection
# ============================================================================

class LintError:
    __slots__ = ("severity", "file", "message")

    def __init__(self, severity, file, message):
        self.severity = severity  # "error" | "warning"
        self.file = file
        self.message = message


errors = []


def err(file, message):
    errors.append(LintError("error", file, message))


def warn(file, message):
    errors.append(LintError("warning", file, message))


# ============================================================================
# Frontmatter parsing
# ============================================================================

def parse_frontmatter(path):
    """Return (frontmatter_dict, error_message). On success, error is None."""
    text = path.read_text(encoding="utf-8")
    if not text.startswith("---"):
        return None, "no YAML frontmatter (file does not start with ---)"
    # Find closing --- on its own line
    end = re.search(r"\n---\s*\n", text)
    if not end:
        return None, "unterminated YAML frontmatter (no closing ---)"
    fm_text = text[3:end.start()]
    try:
        return yaml.safe_load(fm_text), None
    except yaml.YAMLError as e:
        return None, f"YAML parse error: {e}"


# ============================================================================
# Validators
# ============================================================================

def validate_base(file_rel, folder, fm, path):
    """Required fields, id/filename, enum values, date format."""
    required = REQUIRED_PER_FOLDER.get(folder, REQUIRED_BASE)
    for field in required:
        if field not in fm or fm[field] is None or fm[field] == "":
            err(file_rel, f"missing required field: {field}")

    fm_id = fm.get("id")
    if fm_id is not None and fm_id != path.stem:
        err(file_rel, f"id field '{fm_id}' does not match filename stem '{path.stem}'")

    src = fm.get("source_type")
    if src is not None and src not in SOURCE_TYPES:
        err(file_rel, f"invalid source_type: '{src}' (must be one of: {sorted(SOURCE_TYPES)})")

    status = fm.get("status")
    if status is not None and status not in STATUSES:
        err(file_rel, f"invalid status: '{status}' (must be one of: {sorted(STATUSES)})")

    division = fm.get("division")
    if division is not None and division not in DIVISIONS:
        err(file_rel, f"invalid division: '{division}' (must be one of: {sorted(DIVISIONS)})")

    cs = fm.get("confidence_score")
    if cs is not None and not (isinstance(cs, int) and 1 <= cs <= 10):
        err(file_rel, f"confidence_score must be integer 1-10, got: {cs}")

    lv = fm.get("last_verified")
    if lv is not None and not re.match(r"^\d{4}-\d{2}-\d{2}$", str(lv)):
        err(file_rel, f"last_verified must be YYYY-MM-DD, got: '{lv}'")

    # Sub-batch 30 — sme_questions[] validation (optional field)
    sq = fm.get("sme_questions")
    if sq is not None:
        if not isinstance(sq, list):
            err(file_rel, "sme_questions must be a list of dicts")
        else:
            seen_ids = set()
            for i, q in enumerate(sq):
                if not isinstance(q, dict):
                    err(file_rel, f"sme_questions[{i}] must be a dict")
                    continue
                # Required fields
                for required in ("id", "question", "context", "owner",
                                 "priority", "answer_format", "status"):
                    if required not in q or q[required] in (None, ""):
                        err(file_rel,
                            f"sme_questions[{i}]: missing required field '{required}'")
                # Uniqueness of id within entry
                qid = q.get("id")
                if qid:
                    if qid in seen_ids:
                        err(file_rel,
                            f"sme_questions[{i}]: duplicate id '{qid}' within entry")
                    seen_ids.add(qid)
                # Enums
                owner = q.get("owner")
                if owner is not None and owner not in SME_OWNERS:
                    err(file_rel,
                        f"sme_questions[{i}].owner invalid: '{owner}' "
                        f"(must be one of: {sorted(SME_OWNERS)})")
                priority = q.get("priority")
                if priority is not None and priority not in SME_PRIORITIES:
                    err(file_rel,
                        f"sme_questions[{i}].priority invalid: '{priority}' "
                        f"(must be one of: {sorted(SME_PRIORITIES)})")
                fmt = q.get("answer_format")
                if fmt is not None and fmt not in SME_ANSWER_FORMATS:
                    err(file_rel,
                        f"sme_questions[{i}].answer_format invalid: '{fmt}' "
                        f"(must be one of: {sorted(SME_ANSWER_FORMATS)})")
                status_q = q.get("status")
                if status_q is not None and status_q not in SME_QUESTION_STATUSES:
                    err(file_rel,
                        f"sme_questions[{i}].status invalid: '{status_q}' "
                        f"(must be one of: {sorted(SME_QUESTION_STATUSES)})")
                # answer_schema required for structured/multi_select
                if fmt in ("structured", "multi_select"):
                    if "answer_schema" not in q or not isinstance(q.get("answer_schema"), dict):
                        warn(file_rel,
                             f"sme_questions[{i}]: answer_format is '{fmt}' but "
                             f"answer_schema is missing or not a dict")
                # estimated_time_min sanity
                etm = q.get("estimated_time_min")
                if etm is not None and (not isinstance(etm, int) or etm < 1 or etm > 60):
                    warn(file_rel,
                         f"sme_questions[{i}].estimated_time_min should be integer 1-60, "
                         f"got: {etm}")


def validate_product(file_rel, fm, all_entries, all_frontmatter):
    pt = fm.get("product_type")
    if not isinstance(pt, dict):
        err(file_rel, "product_type must be a dict with 'parent' and 'subtype'")
        return

    parent = pt.get("parent")
    if parent in RETIRED_PRODUCT_PARENTS:
        err(file_rel,
            f"product_type.parent uses RETIRED value '{parent}' — "
            f"see legacy migration table in _vocabularies.md")
    elif parent not in PRODUCT_TYPE_PARENTS:
        err(file_rel, f"product_type.parent invalid: '{parent}'")

    if not pt.get("subtype"):
        err(file_rel, "product_type.subtype is required")

    # Production posture (sub-batch 24)
    dpm = fm.get("default_production_mode")
    if dpm is not None and dpm not in PRODUCTION_MODES:
        err(file_rel,
            f"default_production_mode invalid: '{dpm}' "
            f"(must be one of: {sorted(PRODUCTION_MODES)})")

    dop = fm.get("default_outsource_partners")
    if dop is not None and not isinstance(dop, list):
        err(file_rel, f"default_outsource_partners must be a list, got: {type(dop).__name__}")

    # If product declares hybrid or outsourced mode, partners list should normally
    # be populated. Warn (not error) when empty — SMEs sometimes haven't filled in
    # partner names yet.
    if dpm in ("hybrid", "outsourced") and (not dop or len(dop) == 0):
        warn(file_rel,
             f"default_production_mode is '{dpm}' but default_outsource_partners is empty "
             f"— populate partner names for portfolio visibility")

    # Product intake fields (sub-batch 25)
    es = fm.get("eligible_substrates")
    if es is not None:
        if not isinstance(es, list):
            err(file_rel, "eligible_substrates must be a list")
        else:
            for i, item in enumerate(es):
                if not isinstance(item, dict):
                    continue
                sid = item.get("id")
                tier = item.get("tier")
                if sid and ("substrates", sid) not in all_entries:
                    warn(file_rel,
                         f"eligible_substrates[{i}] references substrate '{sid}' that "
                         f"doesn't exist in substrates/ — create entry or rename")
                if tier and tier not in SUBSTRATE_TIERS:
                    err(file_rel,
                        f"eligible_substrates[{i}].tier invalid: '{tier}' "
                        f"(must be one of: {sorted(SUBSTRATE_TIERS)})")

    ss = fm.get("site_survey")
    if isinstance(ss, dict):
        req = ss.get("requirement")
        if req and req not in SITE_SURVEY_REQUIREMENTS:
            err(file_rel,
                f"site_survey.requirement invalid: '{req}' "
                f"(must be one of: {sorted(SITE_SURVEY_REQUIREMENTS)})")

    cs = fm.get("customization_scope")
    if isinstance(cs, dict):
        for flag in ("custom_size", "custom_shape", "custom_finish", "custom_substrate"):
            val = cs.get(flag)
            if val is not None and val not in CUSTOMIZATION_FLAGS:
                err(file_rel,
                    f"customization_scope.{flag} invalid: '{val}' "
                    f"(must be: yes / no / limited — see _vocabularies.md)")

    # Master / specialization consistency
    is_master = bool(fm.get("master_product"))
    spec_of = fm.get("specialization_of")

    if is_master and spec_of:
        err(file_rel, "cannot be both master_product: true AND have specialization_of set")

    if spec_of:
        key = ("products", spec_of)
        if key not in all_entries:
            err(file_rel, f"specialization_of references nonexistent product: '{spec_of}'")
        else:
            master_fm = all_frontmatter.get(key)
            if master_fm:
                if not master_fm.get("master_product"):
                    err(file_rel,
                        f"specialization_of '{spec_of}' is not marked master_product: true")
                # Same L1 parent expectation
                master_pt = master_fm.get("product_type") or {}
                if isinstance(master_pt, dict):
                    master_parent = master_pt.get("parent")
                    if master_parent and parent and master_parent != parent:
                        warn(file_rel,
                             f"specialization lives in parent '{parent}' but its master "
                             f"'{spec_of}' lives in parent '{master_parent}'")

    # Cross-references
    _validate_id_list(file_rel, fm, "typical_industries", "industries", all_entries)
    _validate_id_list(file_rel, fm, "appears_in_use_cases", "use-cases", all_entries)

    # Compositions
    for i, comp in enumerate(fm.get("typical_compositions") or []):
        if not isinstance(comp, dict):
            continue
        ctx = f"composition #{i+1} ('{comp.get('name', '?')}')"
        _validate_composition_refs(file_rel, ctx, comp, all_entries)


def validate_use_case(file_rel, fm, all_entries, all_frontmatter):
    uct = fm.get("use_case_type")
    if isinstance(uct, dict):
        parent = uct.get("parent")
        if parent and parent not in USE_CASE_TYPE_PARENTS:
            err(file_rel, f"use_case_type.parent invalid: '{parent}'")
        if not uct.get("subtype"):
            err(file_rel, "use_case_type.subtype is required")

    _validate_id_list(file_rel, fm, "typical_products", "products", all_entries)
    _validate_id_list(file_rel, fm, "typical_industries", "industries", all_entries)
    _validate_id_list(file_rel, fm, "related_use_cases", "use-cases", all_entries)


def validate_industry(file_rel, fm, all_entries, all_frontmatter):
    it = fm.get("industry_type")
    if it is not None:
        # industry_type uses snake_case in the enum but file IDs use kebab.
        # Accept both for tolerance, normalize for the lookup.
        candidate = str(it).replace("-", "_")
        if candidate not in INDUSTRY_TYPES:
            err(file_rel, f"industry_type invalid: '{it}' (must be one of: {sorted(INDUSTRY_TYPES)})")

    _validate_id_list(file_rel, fm, "typical_products", "products", all_entries)
    _validate_id_list(file_rel, fm, "typical_use_cases", "use-cases", all_entries)


# ============================================================================
# Cross-reference helpers
# ============================================================================

def _validate_id_list(file_rel, fm, field, target_folder, all_entries):
    """Each item in fm[field] must exist as an entry in target_folder."""
    items = fm.get(field) or []
    for item in items:
        if not isinstance(item, str):
            continue
        # Strip any inline YAML comment artifacts if present (defensive)
        item = item.strip()
        if not item:
            continue
        if (target_folder, item) not in all_entries:
            err(file_rel, f"{field} references nonexistent {target_folder} entry: '{item}'")


def _validate_composition_refs(file_rel, ctx, comp, all_entries):
    """Inside a composition block, check substrate/workflow/labor/fulfillment IDs."""
    for ref_field, target_folder in [
        ("substrates", "substrates"),
        ("workflows", "workflows"),
        ("labor", "labor"),
        ("fulfillment", "fulfillment"),
        ("delivery", "fulfillment"),  # legacy field name; should be renamed
    ]:
        items = comp.get(ref_field) or []
        for item in items:
            if isinstance(item, dict):
                ref_id = item.get("id")
            elif isinstance(item, str):
                ref_id = item
            else:
                continue
            if not ref_id:
                continue
            if (target_folder, ref_id) not in all_entries:
                err(file_rel,
                    f"{ctx}: {ref_field} references nonexistent "
                    f"{target_folder} entry: '{ref_id}'")
            if ref_field == "delivery":
                warn(file_rel,
                     f"{ctx}: uses legacy field name 'delivery'; "
                     f"rename to 'fulfillment' (sub-batch 10 schema change)")


# ============================================================================
# Main
# ============================================================================

def is_template_or_meta(path):
    return path.stem.endswith("-template") or path.name.startswith("_")


def main():
    if not KB_ROOT.exists():
        print(f"ERROR: KB root not found: {KB_ROOT}")
        return 2

    # Pass 1: discover all entries by (folder, id)
    all_entries = {}  # (folder, id) -> Path
    for folder in ENTRY_FOLDERS:
        folder_path = KB_ROOT / folder
        if not folder_path.exists():
            warn("<setup>", f"expected folder not found: {folder}/")
            continue
        for path in folder_path.glob("*.md"):
            if is_template_or_meta(path):
                continue
            all_entries[(folder, path.stem)] = path

    # Pass 2: parse all frontmatter (so cross-ref validators can read master flags)
    all_frontmatter = {}  # (folder, id) -> dict
    for (folder, entry_id), path in all_entries.items():
        file_rel = f"{folder}/{path.name}"
        fm, parse_err = parse_frontmatter(path)
        if parse_err:
            err(file_rel, parse_err)
            continue
        if not isinstance(fm, dict):
            err(file_rel, "frontmatter is not a YAML dict")
            continue
        all_frontmatter[(folder, entry_id)] = fm

    # Pass 3: validate each entry
    for (folder, entry_id), fm in sorted(all_frontmatter.items()):
        path = all_entries[(folder, entry_id)]
        file_rel = f"{folder}/{path.name}"

        validate_base(file_rel, folder, fm, path)

        if folder == "products":
            validate_product(file_rel, fm, all_entries, all_frontmatter)
        elif folder == "use-cases":
            validate_use_case(file_rel, fm, all_entries, all_frontmatter)
        elif folder == "industries":
            validate_industry(file_rel, fm, all_entries, all_frontmatter)

    # Report
    err_count = sum(1 for e in errors if e.severity == "error")
    warn_count = sum(1 for e in errors if e.severity == "warning")

    if errors:
        by_file = defaultdict(list)
        for e in errors:
            by_file[e.file].append(e)

        for file in sorted(by_file.keys()):
            print(f"\n{file}:")
            for e in by_file[file]:
                tag = "ERROR" if e.severity == "error" else "WARN"
                print(f"  [{tag}] {e.message}")

    print(f"\n{'='*60}")
    print(f"Scanned: {len(all_entries)} entries across {len(ENTRY_FOLDERS)} folders")
    print(f"Result:  {err_count} errors, {warn_count} warnings")
    if err_count == 0:
        print("OK — KB passes schema v1.0 validation")
    print(f"{'='*60}")

    return 1 if err_count > 0 else 0


if __name__ == "__main__":
    sys.exit(main())
