---
id: pvc-dimensional
display_name: Expanded PVC — Dimensional (1/2"–1.5"+ for routed letters + sculpted dimensional + thick fabrication)
manufacturer: multiple (Vycom — Celtec; 3A Composites — Sintra; Inteplast — InteFoam; Komatex)
substrate_category: rigid_pvc
environment: [indoor, outdoor]
durability_class: long
source_type: manufacturer_stated
confidence_score: 8
confidence_notes: |
  Authored from Vycom Celtec User Manual + dimensional-letter fabrication industry standard.
  Split from legacy `pvc-sheet` umbrella in sub-batch 29.

  Thick-format expanded PVC (1/2" – 1.5"+ / 12mm – 38mm+) for CNC-routed dimensional letters,
  sculpted dimensional, mid-tier dimensional letter pricing (between PVC dimensional and
  premium cast acrylic). Lighter than wood or aluminum, routes cleanly, paint-finishes well.

  Bending discipline per Celtec User Manual: 30-40 seconds heat dwell per mm of thickness;
  minimum bend radius 2× sheet thickness at 4mm+.

  See `_vocabularies.md` for variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 PVC split)
division: lfg

aliases:
  - PVC dimensional letter
  - thick PVC
  - PVC routed letter blank
  - PVC dimensional sign
  - 1/2 inch PVC
  - 3/4 inch PVC
  - 1 inch PVC
  - 12mm PVC
  - 19mm PVC
  - 25mm PVC
  - sculpted PVC
  - CNC-routed PVC
  - Celtec dimensional
  - Sintra dimensional

suitable_use_contexts:
  - indoor_permanent
  - outdoor_permanent
  - dimensional_letter
  - sculpted_dimensional
  - architectural_feature
  - wayfinding_dimensional

not_suitable_for:
  - vehicle
  - floor_traffic
  - thin_flat_sign (use pvc-sign-grade)
  - backlit_face (use acrylic-backlit-face)
  - cost_sensitive_dimensional (use foam-board for indoor budget)
  - high_premium_dimensional (use acrylic-dimensional for premium cast acrylic tier)

typical_workflows:
  - prepress-file-prep
  - cnc-router-fabricate  # primary cutting path
  - flatbed-print-hp-r2000  # direct print less common at this thickness
  - mount-rigid-to-substrate  # vinyl mounted to PVC face

typical_finishes:
  - routed-edge (smooth as-routed)
  - painted (Sherwin-Williams or similar painted finish)
  - vinyl-faced (cut vinyl color applied to letter face)
  - dimensional-letter-finish (sealed + painted to architectural spec)

certifications: []
typical_widths:
  - 4ft x 8ft (standard)
  - 5ft x 10ft (specialty)
  - cut-to-size

variants:
  - id: 1-2-white
    thickness: 1/2 in
    surface: smooth
    color: white
    grade: sign_grade
    manufacturer_sku: "Celtec / Sintra"
    notes: "Workhorse dimensional letter; entry-tier dimensional"
  - id: 1-2-black
    thickness: 1/2 in
    surface: smooth
    color: black
    grade: sign_grade
    notes: "Black 1/2\" dimensional"
  - id: 12mm-white
    thickness: 12 mm
    surface: smooth
    color: white
    grade: sign_grade
    notes: "Metric-spec ~1/2\""
  - id: 3-4-white
    thickness: 3/4 in
    surface: smooth
    color: white
    grade: sign_grade
    notes: "Mid-tier dimensional"
  - id: 19mm-white
    thickness: 19 mm
    surface: smooth
    color: white
    grade: sign_grade
    notes: "Metric-spec ~3/4\""
  - id: 1-white
    thickness: 1 in
    surface: smooth
    color: white
    grade: sign_grade
    notes: "Substantial dimensional; pin-mounted standalone letters"
  - id: 25mm-white
    thickness: 25 mm
    surface: smooth
    color: white
    grade: sign_grade
    notes: "Metric-spec ~1\""
  - id: 1-5-white
    thickness: 1 1/2 in
    surface: smooth
    color: white
    grade: specialty
    notes: "Heavy dimensional; sculpted feature work"
  - id: 38mm-white
    thickness: 38 mm
    surface: smooth
    color: white
    grade: specialty
    notes: "Metric-spec ~1.5\""
  - id: 1-2-colored
    thickness: 1/2 in
    surface: smooth
    color: opaque_color_family
    grade: sign_grade
    notes: "Pre-colored dimensional (less common; usually painted post-fabrication)"

adhesive_type: N/A
removability: permanent
preferred_supplier: regional sign-supply distributors (Vycom, Piedmont, Interstate)

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - acrylic-dimensional  # premium tier
    - wood-substrate  # warm-aesthetic alternative
  emergency_substitute:
    - aluminum-composite-material  # cut letter alternative at 6mm

substitute_notes: |
  PVC dimensional is the mid-tier dimensional letter substrate — cheaper than cast acrylic,
  more dimensional-feeling than ACM-cut letters, lighter than wood. Default for budget-conscious
  dimensional letter work, hospitality / corporate dimensional ID. Step up to acrylic for premium
  architectural; step over to wood for warmth-aesthetic projects.

source_documents:
  - Material Spec Sheets/Celtec-User-Manual_Rev-D_2016.pdf

legal_implications:
  - thermal-service-temperature-disclosure
  - chlorinated-polymer-disclosure
  - dimensional-letter-mounting-disclosure  # mounting hardware spec for permanent install

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: rigid_board
legacy_sku_aliases:
  - JET0115
  - JET0116
stocking_status: stocked
---

# Expanded PVC — Dimensional (thick CNC-routed)

## What it is [industry_standard]

Thick expanded PVC (1/2" – 1.5"+ / 12mm – 38mm+) for CNC-routed dimensional letters and sculpted dimensional fabrication. The mid-tier dimensional letter substrate — lighter than wood, cheaper than cast acrylic, more dimensional than ACM-cut letters.

For thin flat-panel work see [`pvc-sign-grade`]. For premium architectural cellular grade see [`pvc-cellular`]. For premium cast dimensional see [`acrylic-dimensional`].

## When to use it [industry_standard]

- **Mid-tier dimensional letters** — when budget rules out cast acrylic but the project still needs substantial dimensional depth + paint-finishing capability
- **Sculpted dimensional / 3D feature work** — Celtec routes cleanly at thicker gauges
- **Hospitality / corporate dimensional ID** — pin-mounted standalone letters, lobby ID, ADA-adjacent dimensional
- **Painted dimensional** — PVC dimensional finishes well with Sherwin-Williams or industrial coatings
- **Vinyl-faced dimensional** — cut vinyl color applied to PVC dimensional letter face

## When not to use it [industry_standard]

- **Thin flat-panel sign** → use [`pvc-sign-grade`]
- **Premium architectural cast aesthetic** → use [`acrylic-dimensional`]
- **Backlit channel letter face** → use [`acrylic-backlit-face`]
- **Vehicle / fleet** — wrong substrate class
- **Outdoor high-wind freestanding** — PVC can flex; ACM panel-mounted is more rigid for exposed exterior

## Variants stocked (typical)

See `variants:` array. 1/2" and 1" white are workhorse stocks. Stocking by Stan (SME).

## Related entries

- For thin flat sign: [`pvc-sign-grade`]
- For premium exterior cellular: [`pvc-cellular`]
- Premium dimensional: [`acrylic-dimensional`]
- Workflows: [`cnc-router-fabricate`]
- Product: [`dimensional-letters`]

## Notes and history

Split from legacy `pvc-sheet` umbrella in sub-batch 29.
