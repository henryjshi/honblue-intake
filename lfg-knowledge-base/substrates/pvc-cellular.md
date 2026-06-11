---
id: pvc-cellular
display_name: Cellular PVC — Architectural (Komatex / Palight / Versacel for premium exterior + trim + dimensional)
manufacturer: multiple (3A Composites — Komatex; Palram — Palight; Versacel; Inteplast — InteFoam premium)
substrate_category: rigid_pvc
environment: [indoor, outdoor]
durability_class: permanent
source_type: manufacturer_stated
confidence_score: 7
confidence_notes: |
  Authored from cellular PVC industry-standard practice; manufacturer-stated spec layer references
  Komatex / Palight architectural datasheets (HONBLUE folder coverage: see Vycom Celtec User Manual
  for adjacent foamed-PVC characteristics — cellular is a denser, higher-grade variant).
  Split from legacy `pvc-sheet` umbrella in sub-batch 29.

  Cellular PVC (sometimes called "architectural PVC" or "exterior PVC trim") is a denser, higher
  -performance variant of expanded PVC engineered for exterior architectural applications:
  building trim, sign monument cladding, exterior wayfinding monuments, dimensional architectural
  signage. Better weather resistance, paintability, and rigidity than sign-grade foamed PVC.

  Komatex and Palight are the two most-cited architectural cellular brands. Versacel and InteFoam
  premium variants serve same use case.

  See `_vocabularies.md` for variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 PVC split — architectural cellular tier)
division: lfg

aliases:
  - cellular PVC
  - architectural PVC
  - PVC trim
  - exterior PVC trim
  - Komatex
  - Palight
  - Versacel
  - architectural sign monument PVC
  - cladding PVC
  - moldable PVC trim
  - exterior PVC dimensional

suitable_use_contexts:
  - outdoor_permanent
  - architectural_exterior
  - sign_monument
  - wayfinding_exterior
  - dimensional_exterior
  - facade_signage

not_suitable_for:
  - vehicle
  - floor_traffic
  - cost_sensitive_indoor (use pvc-sign-grade)
  - backlit_face (use acrylic-backlit-face)
  - dimensional_letter_routed (use pvc-dimensional for routed PVC dimensional; cellular is for trim / cladding / sculptural)

typical_workflows:
  - prepress-file-prep
  - cnc-router-fabricate
  - mount-rigid-to-substrate  # painted finish + applied vinyl
  - flatbed-print-hp-r2000  # direct print less common

typical_finishes:
  - painted (architectural-grade exterior paint; standard for cellular)
  - vinyl-faced
  - routed-edge
  - profiled-edge (CNC-shaped architectural edge profiles)

certifications: []
typical_widths:
  - 4ft x 8ft (standard)
  - 4ft x 10ft (specialty)
  - 4ft x 18ft (long-length specialty for trim runs)
  - cut-to-size

variants:
  - id: 1-2-komatex-white
    thickness: 1/2 in
    surface: smooth
    color: white
    grade: architectural
    manufacturer_sku: "Komatex"
    notes: "Architectural cellular workhorse for exterior trim / sign monument"
  - id: 3-4-komatex-white
    thickness: 3/4 in
    surface: smooth
    color: white
    grade: architectural
    manufacturer_sku: "Komatex"
    notes: "Heavier architectural exterior; sign monument cladding"
  - id: 1-komatex-white
    thickness: 1 in
    surface: smooth
    color: white
    grade: architectural
    manufacturer_sku: "Komatex"
    notes: "Premium architectural; sculpted exterior feature"
  - id: 1-2-palight-white
    thickness: 1/2 in
    surface: smooth
    color: white
    grade: architectural
    manufacturer_sku: "Palight"
    notes: "Palram architectural cellular alternative to Komatex"
  - id: 3-4-palight-white
    thickness: 3/4 in
    surface: smooth
    color: white
    grade: architectural
    manufacturer_sku: "Palight"
    notes: "Palight 3/4\""
  - id: 1-2-cellular-black
    thickness: 1/2 in
    surface: smooth
    color: black
    grade: architectural
    notes: "Pre-pigmented black cellular for hospitality / retail exterior"

adhesive_type: N/A
removability: permanent
preferred_supplier: architectural distributors (specialized exterior trim suppliers; not standard sign-supply)

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - aluminum-composite-material  # for flat exterior architectural; cheaper than cellular for flat panel
    - acm-architectural-finish  # premium brushed / textured architectural exterior
  emergency_substitute:
    - pvc-dimensional  # for indoor dimensional-only swaps

substitute_notes: |
  Cellular PVC is the architectural-grade exterior PVC — distinct from sign-grade foamed PVC
  (pvc-sign-grade) by density, rigidity, and paint-finish quality. Use sign-grade for everyday
  indoor / sheltered outdoor flat work; use cellular when the project specifies exterior trim,
  architectural cladding, sign monuments, or hospitality / corporate exterior dimensional
  signage that needs PVC's millable/paintable qualities at exterior service life.

source_documents:
  # Komatex / Palight architectural datasheets not in HONBLUE folder; SME (Stan) to confirm
  # vendor relationship + spec sheet availability
  - Material Spec Sheets/Celtec-User-Manual_Rev-D_2016.pdf  # adjacent foamed-PVC reference

legal_implications:
  - architectural-spec-disclosure  # if project spec calls out specific cellular brand, substitution warning
  - thermal-service-temperature-disclosure
  - chlorinated-polymer-disclosure
  - exterior-paint-finish-disclosure  # painted finish on cellular has different maintenance cycle than vinyl-faced

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: rigid_board
legacy_sku_aliases: []
stocking_status: stocked
---

# Cellular PVC — Architectural (premium exterior trim + sign monument)

## What it is [industry_standard]

Cellular PVC — denser, higher-grade variant of expanded PVC engineered for exterior architectural applications. Architects spec cellular for: building trim, sign monument cladding, exterior wayfinding monuments, dimensional architectural signage where painted exterior finish + multi-decade weather service life is required. Komatex (3A Composites) and Palight (Palram) are the two most-cited brands.

For thin sign-grade work see [`pvc-sign-grade`]. For routed dimensional letters see [`pvc-dimensional`].

## When to use it [industry_standard]

- **Architectural sign monuments** — exterior freestanding signage with PVC face / trim / cladding
- **Building trim** — exterior trim around windows, doors, architectural details where PVC's mill-ability + weather service life > 25 years matters
- **Exterior dimensional signage** — when the project spec calls for paintable PVC dimensional letters or sculpted exterior feature
- **Wayfinding monuments** — campus / parking lot directional monuments with PVC trim or cladding
- **Hospitality / corporate exterior dimensional** — when the project wants painted PVC's softer aesthetic vs. ACM's metallic look

## When not to use it [industry_standard]

- **Thin indoor signs** → use [`pvc-sign-grade`] (3mm / 6mm cheaper for flat sign)
- **Indoor dimensional letters** → use [`pvc-dimensional`] (sign-grade is cheaper for indoor dimensional)
- **Backlit channel letter face** → use [`acrylic-backlit-face`]
- **Flat exterior panel** → consider [`acm-flat-panel`] cheaper for flat panel exterior
- **Vehicle / fleet** — wrong substrate class

## Variants stocked (typical)

See `variants:` array. Komatex 1/2" and 3/4" are common architectural sizes. Stocking confirmation by Stan (SME) — cellular is often cut-to-order from specialty architectural distributors rather than stocked at the sign-supply level.

## Related entries

- For thin flat sign: [`pvc-sign-grade`]
- For routed dimensional: [`pvc-dimensional`]
- Premium alternatives: [`acm-architectural-finish`], [`acrylic-dimensional`]
- Product: [`flat-sign`] (exterior premium), [`dimensional-letters`] (exterior architectural), [`wayfinding-system`]

## Notes and history

Split from legacy `pvc-sheet` umbrella in sub-batch 29. Architectural cellular is a distinct product tier from sign-grade foamed PVC — Komatex / Palight are the architectural brands; Sintra / Celtec are sign-grade.
