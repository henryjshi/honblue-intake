---
id: foam-board
display_name: Foam Board (FOME-COR, EnCore Extreme White, FiberMark DuoBoard and other polystyrene foam-core variants)
manufacturer: multiple (3A Composites — FOME-COR; EnCore branding; FiberMark — DuoBoard Eclipse; Pregis / Coda — Gator Board; others)
substrate_category: rigid_acm  # vocab gap — needs `rigid_foam_board` value
environment: [indoor]
durability_class: short
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from 3A Composites FOME-COR collection brochure in HONBLUE's
  `Material Spec Sheets/3A_FOMECOR.pdf`, EnCore Extreme White Foam Boards datasheet
  (`Encore Extreme-White-Foamboard.pdf`), and FiberMark DuoBoard Eclipse 011 spec
  (`FiberMark_DuoBoard_Eclipse_011.pdf`).
  Confidence raised from 7 → 9.
  **B5 NOTE**: the InteFoam (`InteFoam_GraphicArt.pdf`) document in HONBLUE's folder describes
  Inteplast's product as "expanded PVC foam board" — that's PVC chemistry, NOT polystyrene
  foam. InteFoam has been folded as an alias on `pvc-sheet`, NOT on this foam-board entry.
  Falconboard (paper-based honeycomb) has been FORKED as `honeycomb-paperboard` per the B5
  playbook — it's structurally distinct from cellular foam.
  Spec confirmations from the PDFs:
   - FOME-COR (3A Composites): polystyrene foam + bright white clay-coated paper facers
     (or black uncoated). Sub-variants: FOME-COR (original), FOME-COR WITH ENCORE TECHNOLOGY
     (memory foam — edges remain open when die-cut), FOME-COR FOUNDATION (acid-free paper
     facers for archival mounting/framing). Sheet sizes up to 8'×10' available cut-to-size.
     1/8", 3/16", 3/8" thicknesses.
   - EnCore Extreme White: ultra-bright-white clay-coated polystyrene foam board for
     high-fidelity imaging. 1/8", 3/16", 1/2" thicknesses. 48"×96" and 48"×120" standard.
     Item codes 905-250 (1/8"×48×96, 25/case), 905-253 (3/16"×48×96), 905-254 (3/16"×48×120).
   - FiberMark DuoBoard Eclipse 011: distinct from polystyrene foam — 11-mil block-out
     two-sided printable cellulose-fiber board with gray glue blockout layer. Indoor POP /
     window signs / semi-rigid display. Latex and UV-curable inkjet compatible. PVC-free,
     phthalate-free, heavy-metal-free, no IARC Group 1 carcinogens. REACH-compliant.
     Specs: 315 GSM basis weight, 11.1 mil caliper, gloss 12, brightness 95 min, opacity
     99.5%, stiffness 110/95 MD/CD. 54"×150' or 54"×300' rolls on 3" core.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B5 rewrite from FOME-COR + EnCore Extreme White + FiberMark DuoBoard datasheets)

aliases:
  - FOME-COR                  # 3A Composites original — the canonical "original graphic arts foam board"
  - Fome-Cor                  # alt-case spelling
  - FOME-COR WITH ENCORE TECHNOLOGY  # memory-foam variant
  - FOME-COR FOUNDATION       # archival framing/mounting variant
  - EnCore                    # standalone EnCore branding
  - EnCore Extreme White      # ultra-bright variant for high-fidelity imaging
  - FiberMark DuoBoard        # cellulose-fiber block-out board (different chemistry; folded for use-case overlap)
  - DuoBoard Eclipse          # FiberMark variant
  - Gator Board               # Pregis / Coda brand
  - Ultra Board               # premium variant
  - Foamcore                  # generic
  - foam core                 # generic
  - foamboard                 # generic
  - polystyrene foam board    # technical
  - presentation board        # market term
  - mounting board            # market term

suitable_use_contexts:
  - indoor_temporary
  - indoor_permanent (limited; not for high-touch areas)
  - pop_retail

not_suitable_for:
  - outdoor_event_short (susceptible to moisture)
  - outdoor_temporary (not weather-rated)
  - outdoor_permanent (will degrade)
  - fleet
  - marine_adjacent
  - floor_traffic

typical_workflows:
  - prepress-file-prep
  - flatbed-print-hp-r2000
  - mount-rigid-to-substrate
  - zund-contour-cut

typical_finishes:
  - none

certifications: []

manufacturer_warranty_mainland:
  indoor_years: 3-5 (with proper care; foam board degrades faster than corrugated-polypropylene or PVC)
  removability: permanent (typically disposed at end of campaign)

typical_widths:
  - 4ft x 8ft (standard sheet)
  - 30x40 in (common presentation board size)

substitute_substrates:
  direct_equivalent: []
  # Polystyrene foam-board brand variants (FOME-COR, EnCore Extreme White, Gator Board,
  # Ultra Board) are spec-equivalent and folded as aliases on this entry. FiberMark DuoBoard
  # Eclipse is cellulose-fiber (not polystyrene) but covers the same indoor POP / display
  # use case and is included as an alias with chemistry difference documented.
  acceptable_substitute:
    - honeycomb-paperboard  # Falconboard — eco-positioned alternative; rigid; indoor only
    - corrugated-polypropylene  # outdoor-capable rigid alternative (formerly `corrugated-polypropylene` — renamed in B5)
    - pvc-sheet              # premium indoor — significantly more expensive
  emergency_substitute: []
  # cardboard — informal placeholder (no KB entry)
substitute_notes: |
  Polystyrene foam board is the entry-tier indoor rigid substrate — cheaper than corrugated
  polypropylene on per-sheet basis; significantly lighter. Use when indoor temporary work
  doesn't justify corrugated PP or PVC. NOT for outdoor — foam board absorbs moisture and
  degrades rapidly.

  Substitution decision logic:
  - Sustainability requirement → upgrade to `honeycomb-paperboard` (Falconboard) — paper-based,
    recyclable, SFI-sourced. Premium cost but eco-positioned.
  - Outdoor or weather-tolerance required → upgrade to `corrugated-polypropylene` (formerly
    `coroplast` — renamed in B5) — weatherable, lower cost than PVC.
  - Premium look + long indoor service life → upgrade to `pvc-sheet`.
  - Two-sided printable indoor POP without polystyrene → use FiberMark DuoBoard Eclipse 011
    variant within this entry (cellulose-fiber blockout chemistry; PVC-free).
  - Archival mounting/framing application → use FOME-COR FOUNDATION variant (acid-free
    paper facers; meets Library of Congress conservation standards).
  - Memory foam / die-cutting where edges should remain open → use FOME-COR WITH ENCORE
    TECHNOLOGY variant.

source_documents:
  - Material Spec Sheets/3A_FOMECOR.pdf                       # 3A Composites FOME-COR collection brochure
  - Material Spec Sheets/Encore Extreme-White-Foamboard.pdf   # EnCore Extreme White datasheet
  - Material Spec Sheets/FiberMark_DuoBoard_Eclipse_011.pdf   # FiberMark DuoBoard Eclipse 011 spec

division: lfg

# ===== Legal implications =====
legal_implications:
  - indoor-only-disclosure                # polystyrene foam absorbs moisture; outdoor degrades rapidly
  - short-service-life-disclosure         # 3-5 year indoor; customer expectation-setting for permanent applications
  - chemistry-substitution-disclosure     # FiberMark DuoBoard is cellulose-fiber NOT polystyrene; substitution affects recyclability + PVC-free claims
  - archival-grade-disclosure             # FOME-COR FOUNDATION acid-free-free claim requires the FOUNDATION variant specifically
  - die-cut-edge-behavior-disclosure      # FOME-COR with ENCORE TECHNOLOGY edges remain open vs standard FOME-COR pillowing edge

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: rigid_board
legacy_sku_aliases:
  - JET0117
stocking_status: stocked
---

# Foam Board (FOME-COR, EnCore Extreme White, FiberMark DuoBoard family)

## What it is [manufacturer_stated]

Polystyrene foam board — the entry-tier indoor rigid display substrate. Per the 3A Composites FOME-COR brochure, EnCore Extreme White datasheet, and FiberMark DuoBoard Eclipse spec sheet in HONBLUE's `Material Spec Sheets/` folder, foam board is a sandwich panel: closed-cell polystyrene foam core with paper facers (clay-coated bright white for printing, OR uncoated black/acid-free for mounting and framing).

The category includes three distinct chemistry tiers documented in HONBLUE's folder:

- **Polystyrene foam + clay-coated paper** (FOME-COR original, EnCore Extreme White) — workhorse signage variant; bright white for digital and screen printing
- **Polystyrene memory foam** (FOME-COR WITH ENCORE TECHNOLOGY) — edges remain open when die-cut (vs. standard pillowing edge); more resilient to denting
- **Polystyrene foam + acid-free paper** (FOME-COR FOUNDATION) — archival framing and mounting; meets Library of Congress conservation standards
- **Cellulose-fiber blockout board** (FiberMark DuoBoard Eclipse 011) — distinct chemistry; 11-mil two-sided printable; PVC-free, phthalate-free, REACH-compliant; for window signs and two-sided POS

For pure polystyrene-foam substrates, brand variants (FOME-COR, EnCore Extreme White, Gator Board, Ultra Board) are spec-equivalent. FiberMark DuoBoard is positioned as an alias here for use-case overlap (same indoor POP / display / mounting role) but the underlying chemistry is cellulose-fiber — material differs.

Per the EnCore Extreme White datasheet, thickness range 1/8" / 3/16" / 1/2"; standard sheet sizes 48"×96" and 48"×120". Per FOME-COR brochure: cut-to-size large sheets up to 8'×10' available; FOME-COR is "extremely lightweight & cuts easily and cleanly, even by hand."

## When to use it [industry_standard]

The right substrate when ALL of the following apply:

- Application is INDOOR (foam board absorbs moisture; outdoor degrades)
- Service life is short to medium-term (3-5 years indoor max)
- Customer prioritizes cost / weight over premium appearance
- Standard digital, screen, or vinyl-mount workflow

Common buyer scenarios:

- Tradeshow boards, presentation boards, conference displays
- Indoor POP / retail signage with short refresh cycles
- Mounting substrate for printed graphics (foam board is the lightweight mounting board)
- Architectural / interior-design model-making
- Photography / fine-art presentation mounting
- Two-sided window POS (use FiberMark DuoBoard Eclipse variant)
- Archival framing / mounting (use FOME-COR FOUNDATION variant)

## When not to use it [industry_standard]

- **Outdoor / weather-exposed** — foam board absorbs moisture and degrades rapidly
- **High-humidity indoor** — tropical / non-AC environments shorten service life
- **Long-term permanent signage** — short service life
- **Heavy-touch / high-wear areas** — surface damages easily
- **Fleet / vehicle work** — wrong substrate class
- **Floor traffic** — wrong substrate class
- **Eco-positioned customer requirement** — use `honeycomb-paperboard` (Falconboard) instead
- **Outdoor-capable rigid needed at low cost** — use `corrugated-polypropylene` instead

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when Stan / Dave reviews.)*

- HONBLUE-stocked foam board brands: TBD (FOME-COR? EnCore Extreme White? Both? Gator Board?)
- HONBLUE-stocked thicknesses: TBD (1/8" / 3/16" / 1/2" common; 3/8" specialty)
- HONBLUE FiberMark DuoBoard Eclipse stocking: TBD (specialty two-sided POS variant)
- HONBLUE FOME-COR FOUNDATION archival variant stocking: TBD (specialty framing)
- HONBLUE typical foam-board project profile: tradeshow boards? presentation? POP retail? mounting substrate?

## Hawaii field reality [honblue_standard]

Hawaii's tropical humidity shortens foam-board indoor service life relative to mainland Zone 2 conditions. Air-conditioned commercial interiors are fine; lanai-adjacent, naturally-ventilated, or non-AC spaces may show facer delamination or core sag in months rather than years. PLACEHOLDER pending HONBLUE field data.

## Related entries

- Workflows: `prepress-file-prep`, `flatbed-print-hp-r2000`, `mount-rigid-to-substrate`, `zund-contour-cut`
- Substrates that pair / substitute:
  - `honeycomb-paperboard` — eco-positioned alternative (Falconboard); paper honeycomb structure (B5 fork)
  - `corrugated-polypropylene` — outdoor-capable alternative (formerly `coroplast`; renamed B5)
  - `pvc-sheet` — premium indoor upgrade
  - `aluminum-composite-material` — premium permanent alternative

## Notes and history

Updated 2026-05-29 in B5 from FOME-COR collection brochure, EnCore Extreme White datasheet, and FiberMark DuoBoard Eclipse 011 spec. Falconboard forked to `honeycomb-paperboard` (structurally distinct); InteFoam folded to `pvc-sheet` aliases (PVC chemistry not polystyrene). Coroplast renamed to `corrugated-polypropylene` (separate rename) — referenced from this entry's substitute decision logic.

**Action items:**

1. Confirm HONBLUE foam-board brand + thickness stocking with Stan / Dave.
2. Document HONBLUE FOME-COR FOUNDATION (archival) and FiberMark DuoBoard Eclipse (two-sided) stocking for specialty customer requests.
3. Vocabulary extension: add `rigid_foam_board` to `substrate_category` e