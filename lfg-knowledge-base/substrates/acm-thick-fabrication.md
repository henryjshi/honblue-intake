---
id: acm-thick-fabrication
display_name: ACM — Thick Fabrication (6mm+ for cut dimensional letters + structural panels)
manufacturer: multiple (3A Composites — Dibond 6mm+; Laminators — Alumalite; Vycom Compbond; specialty thick-gauge ACM)
substrate_category: rigid_acm
environment: [indoor, outdoor]
durability_class: permanent
source_type: manufacturer_stated
confidence_score: 7
confidence_notes: |
  Authored from 3A Composites Dibond thick-gauge datasheets and dimensional letter fabrication
  industry practice. Split from legacy `aluminum-composite-material` umbrella in sub-batch 29.

  Covers thick-gauge ACM (6mm and above) for CNC-cut dimensional letters, structural panel
  applications, channel letter back panels at thicker gauge, and any application where the
  flat-panel 3mm/4mm thickness isn't substantial enough.

  Thick ACM cut dimensional letters are a budget-tier alternative to cast acrylic dimensional —
  flat-letter aesthetic rather than the dimensional depth of routed acrylic, but ~1/3 the cost.

  See `_vocabularies.md` for variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 ACM split — thick fabrication tier)
division: lfg

aliases:
  - thick ACM
  - 6mm ACM
  - 8mm ACM
  - ACM cut letter
  - ACM dimensional flat-letter
  - Dibond 6mm
  - Compbond thick
  - Alumalite thick
  - ACM structural panel
  - channel letter back panel ACM

suitable_use_contexts:
  - outdoor_permanent
  - indoor_permanent
  - dimensional_letter_flat (cut from sheet — distinct from routed dimensional which has depth)
  - structural_panel
  - channel_letter_back

not_suitable_for:
  - vehicle
  - floor_traffic
  - thin_flat_panel (use acm-flat-panel)
  - premium_architectural_finish (use acm-architectural-finish)
  - backlit_face (use acrylic-backlit-face)
  - true_dimensional_depth (use pvc-dimensional or acrylic-dimensional for sculpted dimensional)

typical_workflows:
  - prepress-file-prep
  - cnc-router-fabricate  # primary cutting path for thick ACM
  - zund-contour-cut  # 6mm at upper Zünd limit
  - mount-rigid-to-substrate

typical_finishes:
  - routed edge (smooth as-routed)
  - painted edge (color match)
  - polished edge (premium)
  - face-applied vinyl

certifications: []
typical_widths:
  - 4ft x 8ft (standard)
  - 5ft x 10ft
  - cut-to-size

variants:
  - id: 6mm-white-painted
    thickness: 6 mm
    surface: gloss
    color: white_painted
    grade: standard
    manufacturer_sku: "Dibond 6mm white"
    notes: "Workhorse thick ACM; cut dimensional letters"
  - id: 6mm-black-painted
    thickness: 6 mm
    surface: gloss
    color: black_painted
    grade: standard
    notes: "Thick black ACM"
  - id: 8mm-white-painted
    thickness: 8 mm
    surface: gloss
    color: white_painted
    grade: standard
    notes: "Heavier 8mm ACM; structural panel applications"
  - id: 6mm-colored
    thickness: 6 mm
    surface: gloss
    color: opaque_color_family
    grade: standard
    notes: "Pre-painted color 6mm; branded cut letters"
  - id: 6mm-brushed-aluminum
    thickness: 6 mm
    surface: brushed
    color: brushed_aluminum
    grade: architectural
    notes: "Cross-listed with acm-architectural-finish for thick brushed cut letters"

adhesive_type: N/A
removability: permanent
preferred_supplier: 3A Composites (Dibond thick), regional sign-supply distributors with thick-gauge stocking

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - pvc-dimensional  # mid-tier dimensional alternative; cheaper, less substantial
    - acrylic-dimensional  # premium tier; clear/colored cast acrylic dimensional
    - aluminum-sheet  # heaviest-duty solid aluminum alternative
  emergency_substitute:
    - acm-flat-panel  # 4mm can substitute for some 6mm uses if structural load is light

substitute_notes: |
  Thick ACM cut dimensional letters are a flat-letter aesthetic — distinct from the
  sculpted depth of pvc-dimensional or acrylic-dimensional routed letters. Choose by
  aesthetic intent: flat brand-mark cut from sheet → acm-thick-fabrication; sculpted
  3D dimensional → pvc-dimensional or acrylic-dimensional.

source_documents:
  # 3A Composites Dibond 6mm + 8mm datasheets; HONBLUE folder coverage to be confirmed
  - Material Spec Sheets/  # Dibond thick-gauge datasheets

legal_implications:
  - brand-specification-disclosure
  - dimensional-letter-mounting-disclosure

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: rigid_board
legacy_sku_aliases: []
stocking_status: special_order
---

# ACM — Thick Fabrication (6mm+ cut dimensional + structural panel)

## What it is [industry_standard]

Thick-gauge ACM (6mm and above) for CNC-cut dimensional letters and structural panel applications. Aesthetically distinct from routed dimensional (which has visible depth from the routed edge profile) — thick ACM cut letters give a flat letter aesthetic at the same panel scale as 3mm/4mm flat ACM, but with enough thickness for substantial cut-letter mounting.

For thin flat panel see [`acm-flat-panel`]. For premium architectural finish see [`acm-architectural-finish`]. For true dimensional depth see [`pvc-dimensional`] or [`acrylic-dimensional`].

## When to use it [industry_standard]

- **Flat-aesthetic dimensional letters** — cut from sheet, pin-mounted or flush-mounted with substantial visual weight
- **Structural panel applications** — when a flat panel needs more rigidity than 3mm/4mm provides
- **Channel letter back panels** — at thicker gauge for substantial channel letter construction
- **Premium real estate / corporate exterior dimensional** — when the brand wants flat-letter aesthetic on a substantial substrate
- **Wayfinding monument panels** — heavier wayfinding signage needing structural rigidity

## When not to use it [industry_standard]

- **Thin flat panel signage** → use [`acm-flat-panel`] (3mm / 4mm cheaper)
- **Premium architectural finish** → use [`acm-architectural-finish`] (brushed / mirror / textured)
- **Sculpted dimensional depth** → use [`pvc-dimensional`] (1/2"+ PVC) or [`acrylic-dimensional`] (1/4"+ cast acrylic)
- **Backlit face** → [`acrylic-backlit-face`]
- **Vehicle / fleet** — wrong substrate class
- **Floor traffic** — not rated

## Variants stocked (typical)

See `variants:` array. 6mm white is the workhorse cut-letter stock. 8mm is specialty-order for structural applications. Stocking by Stan (SME).

## Related entries

- For thin flat panel: [`acm-flat-panel`]
- For premium architectural finish: [`acm-architectural-finish`]
- Dimensional alternatives: [`pvc-dimensional`], [`acrylic-dimensional`]
- Workflow: [`cnc-router-fabricate`]

## Notes and history

Split from legacy `aluminum-composite-material` umbrella in sub-batch 29.
