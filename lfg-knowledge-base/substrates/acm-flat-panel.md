---
id: acm-flat-panel
display_name: ACM — Flat Panel (3mm / 4mm white + painted color for standard exterior signs + wayfinding)
manufacturer: multiple (3A Composites — Dibond + E-Panel; Laminators Inc. — Alumalite; Vycom; Alumet Supply — Compbond; others)
substrate_category: rigid_acm
environment: [indoor, outdoor]
durability_class: permanent
source_type: manufacturer_stated
confidence_score: 8
confidence_notes: |
  Authored from 3A Composites Dibond datasheets, Laminators Alumalite specs, and industry-standard
  ACM flat-panel signage practice. Split from legacy `aluminum-composite-material` umbrella in
  sub-batch 29.

  Covers standard ACM (3mm and 4mm white or painted-color) for the workhorse exterior signage
  use cases: flat signs, wayfinding panels, real estate signs, barricade backers, banner
  reinforcement panels. The premium-permanent-exterior workhorse — non-corrosive, paint-finishes
  well, 10+ year service life.

  See `_vocabularies.md` for variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 ACM split)
division: lfg

aliases:
  - ACM flat
  - Dibond flat panel
  - Dibond 3mm
  - Dibond 4mm
  - E-Panel flat
  - aluminum composite flat panel
  - exterior ACM sign
  - flat aluminum sign panel

suitable_use_contexts:
  - outdoor_permanent
  - indoor_permanent
  - wayfinding
  - flat_sign
  - barricade_backer

not_suitable_for:
  - vehicle
  - floor_traffic
  - dimensional_letter_thick (use acm-thick-fabrication for routed letters)
  - architectural_premium_finish (use acm-architectural-finish for brushed / mirror / textured)
  - backlit_face (use acrylic-backlit-face)

typical_workflows:
  - prepress-file-prep
  - flatbed-print-hp-r2000  # direct flatbed print on ACM face
  - mount-rigid-to-substrate  # printed vinyl mounted on ACM
  - zund-contour-cut  # shaped flat panel cuts
  - cnc-router-fabricate  # routed flat panel

typical_finishes:
  - none (raw cut edge for budget)
  - routed edge
  - painted edge (color matched to face)
  - face-applied vinyl

certifications: []
typical_widths:
  - 4ft x 8ft (standard)
  - 5ft x 10ft (specialty)
  - 4ft x 10ft
  - cut-to-size

variants:
  - id: 3mm-white-painted
    thickness: 3 mm
    surface: gloss
    color: white_painted
    grade: standard
    manufacturer_sku: "Dibond 3mm white / Alumalite 3mm white"
    notes: "Workhorse exterior flat panel; 4x8 standard"
  - id: 4mm-white-painted
    thickness: 4 mm
    surface: gloss
    color: white_painted
    grade: standard
    manufacturer_sku: "Dibond 4mm white / Alumalite 4mm white"
    notes: "Heavier 4mm white; standard exterior signage workhorse"
  - id: 3mm-black-painted
    thickness: 3 mm
    surface: gloss
    color: black_painted
    grade: standard
    notes: "Black ACM; menu boards / contrast / hospitality"
  - id: 4mm-black-painted
    thickness: 4 mm
    surface: gloss
    color: black_painted
    grade: standard
    notes: "Black ACM 4mm"
  - id: 3mm-colored
    thickness: 3 mm
    surface: gloss
    color: opaque_color_family
    grade: standard
    notes: "Pre-painted color (red / blue / etc.); branded exterior signage"
  - id: 4mm-colored
    thickness: 4 mm
    surface: gloss
    color: opaque_color_family
    grade: standard
    notes: "Pre-painted color 4mm"
  - id: 3mm-grey-painted
    thickness: 3 mm
    surface: matte
    color: grey_painted
    grade: standard
    notes: "Grey for architectural / corporate / wayfinding"

adhesive_type: N/A
removability: permanent
preferred_supplier: 3A Composites (Dibond), regional sign-supply distributors

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - acm-architectural-finish  # premium architectural finish tier
    - acm-thick-fabrication  # heavier-gauge or routed-letter use case
    - aluminum-sheet  # solid aluminum for marine-grade or heavy-duty
    - pvc-cellular  # architectural cellular alternative
  emergency_substitute:
    - pvc-sign-grade  # budget thin-panel alternative (indoor / sheltered)

substitute_notes: |
  Standard ACM flat panel is the exterior signage workhorse. Step up to acm-architectural-finish
  for brushed / mirror / textured premium finishes. Step up to acm-thick-fabrication for routed
  dimensional letter work or heavier-gauge structural panels.

source_documents:
  # 3A Composites Dibond + E-Panel datasheets; HONBLUE folder coverage to be confirmed
  - Material Spec Sheets/  # Dibond datasheets if available

legal_implications:
  - brand-specification-disclosure
  - paint-finish-disclosure  # painted ACM may show face-paint variation with substitution

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: rigid_board
legacy_sku_aliases:
  - JET0128
  - JET0129
stocking_status: stocked
---

# ACM — Flat Panel (standard 3mm / 4mm exterior workhorse)

## What it is [industry_standard]

Standard aluminum composite material (ACM) in 3mm and 4mm thickness, white or painted-color face, for the exterior-permanent flat-sign workhorse. Dibond (3A Composites) is the most-cited brand; Alumalite, E-Panel, Compbond are functional equivalents at this tier.

For premium architectural finishes (brushed / mirror / textured) see [`acm-architectural-finish`]. For thicker fabrication-grade (6mm+ for cut letters) see [`acm-thick-fabrication`].

## When to use it [industry_standard]

- **Exterior flat signs** — the LFG workhorse for premium permanent exterior signage
- **Wayfinding panels** — campus / parking / building ID at flat-panel scale
- **Real estate brokerage signs** — premium tier above Coroplast / PVC
- **Barricade backers** — heavy permanent barricade with printed face
- **Building ID** — small-to-medium exterior flat panel ID
- **Hospitality / restaurant exterior signage** — direct-printed or vinyl-faced

## When not to use it [industry_standard]

- **Thick dimensional letters / routed work** → use [`acm-thick-fabrication`]
- **Premium architectural brushed / mirror / textured** → use [`acm-architectural-finish`]
- **Backlit channel letter face** → use [`acrylic-backlit-face`]
- **Vehicle / fleet** — wrong substrate class
- **Floor traffic** — not rated
- **Marine-grade extreme exposure** → consider [`aluminum-sheet`] (solid aluminum more durable)

## Variants stocked (typical)

See `variants:` array. 3mm white and 4mm white are the workhorse stocks. Stocking by Stan (SME).

## Related entries

- For premium architectural finish: [`acm-architectural-finish`]
- For thick fabrication: [`acm-thick-fabrication`]
- Alternatives: [`aluminum-sheet`], [`pvc-cellular`]

## Notes and history

Split from legacy `aluminum-composite-material` umbrella in sub-batch 29.
