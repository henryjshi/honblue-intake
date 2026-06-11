---
id: acm-architectural-finish
display_name: ACM — Architectural Finish (E-Panel brushed / mirror / textured for premium hospitality + architectural)
manufacturer: multiple (3A Composites — E-Panel architectural; Alpolic; Reynobond architectural; Larson manufactured architectural ACM)
substrate_category: rigid_acm
environment: [indoor, outdoor]
durability_class: permanent
source_type: manufacturer_stated
confidence_score: 7
confidence_notes: |
  Authored from 3A Composites E-Panel architectural datasheets + industry-standard architectural
  ACM practice. Split from legacy `aluminum-composite-material` umbrella in sub-batch 29.

  Architectural ACM is the premium-finish tier — brushed aluminum, mirror, textured, anodized
  color, wood-grain, stone-pattern finishes — distinct from standard painted ACM (Dibond white).
  Used for hospitality lobbies, architectural facade panels, premium retail signage, donor
  recognition walls where the substrate finish IS the aesthetic.

  3A Composites E-Panel is the prominent HONBLUE-stocked architectural brand per the spec sheet
  inventory; Alpolic and Reynobond are higher-end architectural curtain-wall-grade alternatives.

  See `_vocabularies.md` for variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 ACM split — architectural finish tier)
division: lfg

aliases:
  - architectural ACM
  - brushed ACM
  - mirror ACM
  - textured ACM
  - anodized ACM
  - E-Panel
  - E-Panel architectural
  - Alpolic
  - Reynobond architectural
  - architectural aluminum composite
  - hospitality ACM finish
  - DI-NOC over ACM  # when ACM is the substrate for DI-NOC architectural film

suitable_use_contexts:
  - architectural_premium
  - hospitality_premium
  - donor_recognition
  - corporate_lobby
  - retail_flagship
  - facade_signage
  - dimensional_premium

not_suitable_for:
  - vehicle
  - floor_traffic
  - cost_sensitive_exterior (use acm-flat-panel)
  - thick_fabrication (use acm-thick-fabrication)
  - backlit_face (use acrylic-backlit-face)

typical_workflows:
  - prepress-file-prep
  - cnc-router-fabricate  # routed letter / panel cuts
  - zund-contour-cut  # thinner architectural panel cuts
  - mount-rigid-to-substrate  # for layered architectural assembly

typical_finishes:
  - factory finish (brushed / mirror / textured as-stocked)
  - DI-NOC overlay (3M architectural film for wood-grain / stone / metal aesthetics)
  - routed edge with painted match
  - polished edge

certifications: []
typical_widths:
  - 4ft x 8ft (standard)
  - 5ft x 10ft
  - cut-to-size

variants:
  - id: 3mm-brushed-aluminum
    thickness: 3 mm
    surface: brushed
    color: brushed_aluminum
    grade: architectural
    manufacturer_sku: "E-Panel brushed aluminum / Dibond Butlerfinish"
    notes: "Brushed aluminum face; hospitality / corporate signature finish"
  - id: 4mm-brushed-aluminum
    thickness: 4 mm
    surface: brushed
    color: brushed_aluminum
    grade: architectural
    notes: "Heavier brushed for substantial architectural"
  - id: 3mm-mirror-aluminum
    thickness: 3 mm
    surface: mirror
    color: mirror_aluminum
    grade: architectural
    notes: "Mirror finish — donor walls / retail accent"
  - id: 3mm-anodized-bronze
    thickness: 3 mm
    surface: anodized
    color: bronze_anodized
    grade: architectural
    notes: "Bronze anodized — warm-tone hospitality / architectural"
  - id: 3mm-anodized-gold
    thickness: 3 mm
    surface: anodized
    color: gold_anodized
    grade: specialty
    notes: "Gold-tone anodized; specialty hospitality / luxury retail"
  - id: 3mm-textured-stone
    thickness: 3 mm
    surface: texture
    color: stone_pattern
    grade: architectural
    notes: "Stone-pattern textured face; facade applications"
  - id: 3mm-wood-grain
    thickness: 3 mm
    surface: gloss
    color: wood_grain_print
    grade: architectural
    notes: "Pre-printed wood-grain ACM; hospitality"
  - id: 4mm-e-panel
    thickness: 4 mm
    surface: gloss
    color: factory_finish_options
    grade: architectural
    manufacturer_sku: "E-Panel"
    notes: "E-Panel 4mm architectural — generic finish placeholder"

adhesive_type: N/A
removability: permanent
preferred_supplier: 3A Composites (E-Panel), Alpolic distributors, architectural specialty distributors

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - acm-flat-panel  # for painted-finish alternative
    - aluminum-sheet  # for heavy-duty solid-aluminum architectural
    - 3m-di-noc  # film-over-substrate alternative for hospitality wood-grain / stone aesthetics
  emergency_substitute: []

substitute_notes: |
  Architectural finish is selected for aesthetic specification — substitution typically requires
  architect / interior designer approval. 3M DI-NOC film applied over standard ACM is the most
  common cost-savings alternative when the project specifies wood-grain / stone aesthetics on
  ACM substrate.

source_documents:
  # E-Panel + Alpolic architectural datasheets; HONBLUE folder coverage to be confirmed
  - Material Spec Sheets/  # E-Panel datasheets if available

legal_implications:
  - brand-specification-disclosure
  - architectural-finish-disclosure  # finish variation between brands / production lots
  - di-noc-substitution-disclosure  # when DI-NOC over ACM substitutes for native architectural finish

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: rigid_board
legacy_sku_aliases:
  - JET0125
stocking_status: stocked
---

# ACM — Architectural Finish (premium brushed / mirror / textured + DI-NOC platform)

## What it is [industry_standard]

Aluminum composite material with factory architectural finish — brushed aluminum, mirror, anodized, textured, stone-pattern, wood-grain — for premium hospitality, architectural, and retail flagship signage where the substrate's surface aesthetic IS the design. 3A Composites E-Panel is the prominent brand; Alpolic and Reynobond serve curtain-wall-grade architectural applications.

ACM with 3M DI-NOC architectural film applied is the cost-effective alternative when the project wants wood-grain / stone / metal aesthetic but doesn't require factory-finished anodized substrate.

For standard painted ACM see [`acm-flat-panel`]. For thick routed letter work see [`acm-thick-fabrication`].

## When to use it [industry_standard]

- **Premium hospitality signage** — resort lobby ID, restaurant facade, luxury retail
- **Donor recognition walls** — brushed or mirror aluminum panels with engraved / vinyl-applied names
- **Corporate lobby signage** — when aesthetic spec requires premium finish over painted ACM
- **Architectural facade signage** — exterior architectural signage on premium-finish substrate
- **Retail flagship signage** — when brand spec calls for specific architectural finish
- **Dimensional cut letters from architectural ACM** — premium dimensional letters with native finish vs. painted finish

## When not to use it [industry_standard]

- **Cost-sensitive exterior** — [`acm-flat-panel`] painted white is 2-3x cheaper
- **Thick dimensional letter routed work** — [`acm-thick-fabrication`] is the heavier-gauge platform
- **Backlit channel letter face** → [`acrylic-backlit-face`]
- **Vehicle / fleet** — wrong substrate class
- **Cost-effective wood-grain or stone aesthetic** — apply [`3m-di-noc`] over [`acm-flat-panel`] instead

## Variants stocked (typical)

See `variants:` array. E-Panel is the HONBLUE-documented brand per spec sheet inventory. Brushed and mirror finishes are most commonly stocked architectural variants; anodized colors typically cut-to-order from architectural distributors. Stocking confirmation by Stan (SME).

## Related entries

- For standard painted ACM: [`acm-flat-panel`]
- For thick fabrication: [`acm-thick-fabrication`]
- DI-NOC overlay alternative: [`3m-di-noc`]
- Premium dimensional alternative: [`acrylic-dimensional`]

## Notes and history

Split from legacy `aluminum-composite-material` umbrella in sub-batch 29 to surface the premium architectural finish tier as a distinct product line from standard painted ACM.
