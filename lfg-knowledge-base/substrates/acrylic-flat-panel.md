---
id: acrylic-flat-panel
display_name: Acrylic Sheet — Flat Panel (1/8"–1/4" clear / non-glare / colored for flat signs + POP + face-mount art)
manufacturer: multiple (Plaskolite OPTIX + OPTIX NG; Roehm/Evonik ACRYLITE; Lucite; Plexiglas; others)
substrate_category: rigid_acrylic
environment: [indoor, outdoor]
durability_class: long
source_type: manufacturer_stated
confidence_score: 8
confidence_notes: |
  Authored from Plaskolite Capabilities Brochure, Plaskolite Acrylic Sheet Fabrication Guide,
  Plaskolite OPTIX NG Non-Glare Acrylic Heavy Matte datasheet, ACRYLITE Cast + Extruded datasheet,
  ACRYLITE Digital Print Technical Information. Split from the legacy `acrylic-sheet` entry in
  sub-batch 29 to capture the use-case-tuned flat-panel domain distinct from dimensional and
  backlit-face use cases.

  Covers thin-format acrylic (1/8" - 1/4") for flat sign / POP / pos-menu / face-mount / wall-art
  applications. Cast or extruded both apply at this thickness range; extruded is more common at
  this tier for cost reasons. Premium variants (OPTIX NG non-glare, mirrored, colored) use cast.

  See `_vocabularies.md` for the variants[] field convention (sub-batch 29).
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 acrylic split)
division: lfg

aliases:
  - flat panel acrylic
  - thin acrylic
  - sign-grade acrylic flat panel
  - Plexiglas flat panel
  - OPTIX flat panel
  - ACRYLITE flat panel
  - non-glare acrylic flat panel
  - OPTIX NG
  - clear acrylic 1/8 inch
  - clear acrylic 1/4 inch
  - acrylic POP display
  - acrylic flat sign

suitable_use_contexts:
  - indoor_permanent
  - outdoor_permanent
  - indoor_retail

not_suitable_for:
  - vehicle
  - floor_traffic
  - dimensional_letter_thick (use acrylic-dimensional instead for 1/4"+ premium dimensional)
  - backlit_channel_letter_face (use acrylic-backlit-face for translucent diffusion grade)

typical_workflows:
  - prepress-file-prep
  - flatbed-print-hp-r2000  # direct print on acrylic surface
  - mount-rigid-to-substrate  # printed vinyl mounted on acrylic
  - zund-contour-cut  # thin acrylic only
  - cnc-router-fabricate  # for shaped cuts
  - subsurface-print  # face-mount premium

typical_finishes:
  - none (raw cut edge for budget)
  - flame-polished (premium edge — cast only)
  - buff-polished (matte / satin edge)

certifications: []
typical_widths:
  - 4ft x 8ft (standard sheet)
  - 5ft x 10ft (specialty)
  - cut-to-size

variants:
  - id: 1-8-clear
    thickness: 1/8 in
    surface: gloss
    color: clear
    cast_or_extruded: extruded
    grade: general_purpose
    notes: "Budget flat sign and POP; OPTIX or ACRYLITE workhorse"
  - id: 3-16-clear
    thickness: 3/16 in
    surface: gloss
    color: clear
    cast_or_extruded: extruded
    grade: general_purpose
    notes: "Mid-tier rigidity; flat sign and POP standoff installs"
  - id: 1-4-clear-extruded
    thickness: 1/4 in
    surface: gloss
    color: clear
    cast_or_extruded: extruded
    grade: general_purpose
    notes: "Standard thickness for substantial flat sign + POP"
  - id: 1-4-clear-cast
    thickness: 1/4 in
    surface: gloss
    color: clear
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Premium 1/4\" — better optics + edge polish; face-mount art"
  - id: 1-8-non-glare-matte
    thickness: 1/8 in
    surface: non_glare
    color: clear
    cast_or_extruded: extruded
    grade: specialty
    manufacturer_sku: OPTIX NG
    notes: "Plaskolite OPTIX NG Non-Glare Heavy Matte; honblue.com lists for lighting-sensitive interiors"
  - id: 1-4-non-glare-matte
    thickness: 1/4 in
    surface: non_glare
    color: clear
    cast_or_extruded: extruded
    grade: specialty
    manufacturer_sku: OPTIX NG
    notes: "Premium non-glare for galleries, museums, conference rooms"
  - id: 1-8-white-opaque
    thickness: 1/8 in
    surface: gloss
    color: white_opaque
    cast_or_extruded: extruded
    grade: general_purpose
    notes: "White flat sign; common branded POP"
  - id: 1-8-black-opaque
    thickness: 1/8 in
    surface: gloss
    color: black_opaque
    cast_or_extruded: extruded
    grade: general_purpose
    notes: "Black flat sign; menu boards, dimensional backers"
  - id: 1-8-mirror
    thickness: 1/8 in
    surface: mirror
    color: mirror_silver
    cast_or_extruded: extruded
    grade: specialty
    notes: "Acrylic mirror for retail / display / award backings"
  - id: 1-4-colored
    thickness: 1/4 in
    surface: gloss
    color: opaque_color_family
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Branded color signs; P95 series typical (red / blue / yellow / etc.)"

adhesive_type: N/A (rigid panel; printed directly or has vinyl mounted)
removability: permanent
preferred_supplier: TAP Plastics, Piedmont Plastics, Commercial Plastics Depot, Interstate Plastics, JPPlus, regional sign-supply distributors

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - polycarbonate  # higher impact resistance; more $ — security / vandalism-prone
    - aluminum-composite-material  # opaque alternative; cheaper for exterior flat panel
    - pvc-sheet  # opaque dimensional letters only
  emergency_substitute: []

substitute_notes: |
  When transparency / dimensional aesthetic is not required, ACM or PVC are cheaper alternatives.
  When higher impact resistance is needed, polycarbonate is the swap.

source_documents:
  - Material Spec Sheets/Plaskolite capabilities-brochure.pdf
  - Material Spec Sheets/Plaskolite acrylic-sheet-fabrication-guide.pdf
  - Material Spec Sheets/Plaskolite Optix-NG.pdf
  - Material Spec Sheets/Plaskolite OPTIX NG  Non-Glare Acrylic Heavy Matte.pdf
  - Material Spec Sheets/ACRYLITE Cast and Extruded_Acrylic Sheet Rod and Tube_US v2.0.pdf
  - Material Spec Sheets/ACRYLITE-digital-print-technical-information.pdf

legal_implications:
  - cast-vs-extruded-substitution-disclosure
  - brand-specification-disclosure
  - solvent-crazing-disclosure
  - non-glare-coating-disclaimer
  - thermal-service-temperature-disclosure
  - edge-finishing-disclosure

# Sub-batch 30 — SME questions attached to this entry
sme_questions:
  - id: q-optix-ng-stocking
    question: "Does HONBLUE stock OPTIX NG Non-Glare matte acrylic, and in what thicknesses?"
    context: |
      honblue.com signage page calls out OPTIX NG for lighting-sensitive interiors. The
      entry currently lists OPTIX NG as a specialty variant. We need to know whether it's
      truly stocked (and if so what's the typical inventory) vs. cut-to-order from distributor.
    owner: stan
    priority: high
    answer_format: structured
    answer_schema:
      stocked: yes_no_partial
      thicknesses_stocked: free_text
      typical_inventory: free_text
      typical_lead_time_days: integer
    estimated_time_min: 3
    status: open

  - id: q-acrylic-flatbed-print-frequency
    question: "How often does HONBLUE direct-print on acrylic via HP R2000 vs. mount printed vinyl onto acrylic?"
    context: |
      Entry lists both paths as possible. Frequency tells us which to default the intake
      flow to for "I want a flat sign on acrylic" quotes.
    owner: dave
    priority: medium
    answer_format: multi_select
    answer_schema:
      primary_path: ['direct_print', 'mount_vinyl', 'roughly_50_50']
      notes: free_text
    estimated_time_min: 2
    status: open

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: rigid_board
legacy_sku_aliases:
  - JET0140
  - JET0142
stocking_status: stocked
---

# Acrylic Sheet — Flat Panel (thin-format)

## What it is [industry_standard]

Thin-format acrylic sheet (1/8" – 1/4") used for flat signs, POP displays, pos-menu signage, face-mount art, and general flat-panel signage. Cast or extruded both apply at this thickness range — extruded is more common for budget work, cast for premium face-mount and architectural visibility.

For thicker dimensional letter or routed work see [`acrylic-dimensional`]. For translucent backlit channel-letter face see [`acrylic-backlit-face`]. For premium protective overlays see [`acrylic-anti-scratch-hardcoat`], [`acrylic-anti-glare-matte-overlay`], [`acrylic-optical-clarity-laminate`].

## When to use it [industry_standard]

- **Flat signs** that need optical clarity or premium aesthetic that ACM / PVC don't offer
- **POP displays** for retail / restaurant — countertop signage, holders, menu boards
- **Face-mount art** — print mounted to back of clear acrylic for premium "behind glass" wall art (use cast for premium edge polish + clearer surface)
- **Wayfinding panels** when premium architectural aesthetic justifies the cost
- **Lighting-sensitive interiors** — OPTIX NG non-glare matte is the spec for galleries, conference rooms, museums where direct light would cause glare on standard acrylic
- **Branded color signs** — when a brand wants their specific opaque color in acrylic rather than vinyl-on-substrate (P95 colored cast acrylic)

## When not to use it [industry_standard]

- **Dimensional letters** thicker than 1/4" → use `acrylic-dimensional`
- **Backlit channel letter faces** → use `acrylic-backlit-face` (translucent white)
- **Cost-sensitive opaque signage** → ACM or PVC are cheaper
- **High-impact public-area applications** → polycarbonate
- **Vehicle / fleet** → wrong substrate class
- **Floor traffic** → too brittle

## Variants stocked (typical)

See `variants:` array in frontmatter for the formal list. Stocking confirmation by SME (Stan).

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- Stan: confirm which acrylic thicknesses + finishes HONBLUE actually stocks vs. orders cut-to-size from distributors
- Stan: confirm OPTIX NG stocking (honblue.com calls it out — should be regular stock)
- Dave: confirm flatbed direct-print capability on acrylic via HP R2000 (workflow validation)
- Dave: confirm flame-polish capability for cast acrylic premium edge work

## Hawaii context [industry_standard + honblue_standard]

Cast acrylic excels in Hawaii tropical UV — natural non-yellowing, multi-decade outdoor service life for properly mounted installations. Salt-air-adjacent: acrylic itself is impervious; mounting hardware (316 stainless or aluminum) is the failure point.

## Related entries

- For thicker dimensional work: [`acrylic-dimensional`]
- For backlit channel letter face stock: [`acrylic-backlit-face`]
- For protective coatings: [`acrylic-anti-scratch-hardcoat`], [`acrylic-anti-glare-matte-overlay`], [`acrylic-optical-clarity-laminate`]
- Alternative substrates: [`aluminum-composite-material`], [`pvc-sheet`], [`polycarbonate`]

## Notes and history

Split from the legacy `acrylic-sheet` umbrella entry in sub-batch 29 to support use-case-tuned intake routing. The umbrella `acrylic-sheet` entry remains as a redirect pointer.
