---
id: pvc-sign-grade
display_name: Expanded PVC — Sign Grade (1/8"–1/4" Sintra / Celtec workhorse for flat signs + POP + barricade)
manufacturer: multiple (Vycom — Celtec; 3A Composites — Sintra; Inteplast — InteFoam; Komatex; Palight)
substrate_category: rigid_pvc
environment: [indoor, outdoor]
durability_class: medium
source_type: manufacturer_stated
confidence_score: 8
confidence_notes: |
  Authored from Vycom Celtec User Manual + Inteplast InteFoam datasheets + industry-standard
  flat-panel PVC practice. Split from legacy `pvc-sheet` umbrella in sub-batch 29.

  Covers thin-format expanded PVC (1/8" – 1/4" / 3mm – 6mm) for flat signs, POP, barricade
  backers, indoor wayfinding panels, real estate signs above Coroplast tier. Celtec is the
  HONBLUE-documented brand; Sintra is the most-cited brand name.

  Die-cuts cleanly at 3mm or less per Celtec User Manual — this thickness range is the
  workhorse Zünd / shear / die-cut production tier.

  See `_vocabularies.md` for variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 PVC split)
division: lfg

aliases:
  - PVC flat sign
  - thin PVC
  - Celtec flat
  - Sintra flat
  - sign-grade PVC
  - PVC POP
  - PVC barricade backer
  - 3mm PVC
  - 6mm PVC
  - white PVC sign panel
  - indoor PVC sign

suitable_use_contexts:
  - indoor_permanent
  - indoor_temporary
  - outdoor_temporary
  - outdoor_permanent  # 1/4" and above; thinner is sheltered-outdoor only
  - pop_retail
  - wayfinding_interior

not_suitable_for:
  - vehicle
  - floor_traffic
  - dimensional_letter_routed (use pvc-dimensional)
  - exterior_high_wind_freestanding (too flexible at this thickness; use acm-flat-panel)

typical_workflows:
  - prepress-file-prep
  - flatbed-print-hp-r2000  # direct print on PVC surface
  - mount-rigid-to-substrate  # printed vinyl mounted on PVC
  - zund-contour-cut  # die-cuts cleanly at 3mm and under
  - cnc-router-fabricate  # for shaped or routed work

typical_finishes:
  - none (raw cut edge for budget)
  - routed edge (smooth-finished)
  - painted edge (color match)

certifications:
  - ul_listed  # UL 1975 plastics combustibility (Celtec meets all three UL 1975 fire test requirements)

typical_widths:
  - 4ft x 8ft (standard)
  - 5ft x 10ft (specialty)
  - cut-to-size

variants:
  - id: 3mm-white
    thickness: 3 mm
    surface: gloss
    color: white
    grade: sign_grade
    manufacturer_sku: "Celtec / Sintra / InteFoam"
    notes: "Workhorse thin PVC; flat sign + POP"
  - id: 3mm-black
    thickness: 3 mm
    surface: gloss
    color: black
    grade: sign_grade
    manufacturer_sku: "Celtec / Sintra"
    notes: "Black PVC sign; menu boards / contrast"
  - id: 3mm-colored
    thickness: 3 mm
    surface: gloss
    color: opaque_color_family
    grade: sign_grade
    notes: "Branded color PVC — red / blue / yellow / etc."
  - id: 6mm-white
    thickness: 6 mm
    surface: gloss
    color: white
    grade: sign_grade
    manufacturer_sku: "Celtec / Sintra"
    notes: "Heavier white PVC; substantial flat sign; barricade backer"
  - id: 6mm-black
    thickness: 6 mm
    surface: gloss
    color: black
    grade: sign_grade
    notes: "Heavier black PVC"
  - id: 1-8-white
    thickness: 1/8 in
    surface: gloss
    color: white
    grade: sign_grade
    notes: "Imperial-spec thin white"
  - id: 1-4-white
    thickness: 1/4 in
    surface: gloss
    color: white
    grade: sign_grade
    notes: "Imperial-spec quarter-inch — exterior-capable at this thickness"
  - id: 3mm-fire-rated
    thickness: 3 mm
    surface: gloss
    color: white
    grade: specialty
    manufacturer_sku: "Celtec FR"
    notes: "Fire-rated variant per Celtec FIRE user manual; specialty use"

adhesive_type: N/A
removability: permanent
preferred_supplier: regional sign-supply distributors (Vycom direct, Piedmont, Interstate, etc.)

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - pvc-cellular  # for premium exterior architectural PVC
    - aluminum-composite-material  # opaque flat panel — premium exterior tier
    - corrugated-polypropylene  # budget short-term substitute
  emergency_substitute:
    - foam-board  # indoor only

substitute_notes: |
  Sign-grade thin PVC is the workhorse mid-tier substrate between budget corrugated polypropylene
  and premium ACM. Use cellular (Komatex / Palight) for premium exterior architectural; ACM for
  permanent outdoor where service life > 5 years matters.

source_documents:
  - Material Spec Sheets/Celtec-User-Manual_Rev-D_2016.pdf
  - Material Spec Sheets/Celtec MSDS Foamed PVC Sheets.pdf
  - Material Spec Sheets/Celtec-User-Manual_Rev-D_FIRE.pdf

legal_implications:
  - brand-specification-disclosure
  - thermal-service-temperature-disclosure
  - chlorinated-polymer-disclosure  # PVC is chlorinated; some specs exclude

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: rigid_board
legacy_sku_aliases:
  - JET0101
  - JET0102
  - JET0103
  - JET0105
  - JET0108
stocking_status: stocked
---

# Expanded PVC — Sign Grade (thin flat-panel workhorse)

## What it is [industry_standard]

Thin-format expanded (foamed) PVC sheet in 3mm – 6mm (~1/8" – 1/4") for flat signs, POP displays, indoor wayfinding panels, barricade backers, and the mid-tier between corrugated-polypropylene (budget short-term) and ACM (premium permanent exterior). Celtec is HONBLUE's documented brand; Sintra is the most-cited customer-language brand name.

For thick routed dimensional letters see [`pvc-dimensional`]. For premium architectural cellular grade see [`pvc-cellular`].

## When to use it [industry_standard]

- **Flat signs** — indoor permanent, sheltered outdoor (6mm for outdoor confidence)
- **POP displays** — countertop, shelf signage, retail signage
- **Indoor wayfinding panels** — corporate ID, directional signage above Coroplast tier
- **Barricade backers** — Class 1 hospitality / retail construction-period barricades (paired with 3M Barricade Vinyl printed face)
- **Real estate signage** — premium tier above Coroplast yard signs
- **Quick-turn quotes** — die-cuts cleanly, prints direct on flatbed, ships fast

## When not to use it [industry_standard]

- **Dimensional letters routed thicker than 1/4"** → use [`pvc-dimensional`]
- **Premium exterior architectural** → use [`pvc-cellular`] (Komatex / Palight) or [`acm-flat-panel`]
- **Exterior freestanding high-wind** — too flexible at this thickness; use ACM
- **Vehicle / fleet** — wrong substrate class
- **Floor traffic** — too soft / not rated

## Variants stocked (typical)

See `variants:` array. 3mm and 6mm white + black are workhorse stock. Stocking confirmation by Stan (SME).

## Related entries

- For routed dimensional: [`pvc-dimensional`]
- For premium architectural exterior: [`pvc-cellular`]
- Adjacent: [`corrugated-polypropylene`] (budget), [`aluminum-composite-material`] / [`acm-flat-panel`] (premium permanent exterior)

## Notes and history

Split from legacy `pvc-sheet` umbrella in sub-batch 29.
