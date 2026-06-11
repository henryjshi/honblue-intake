---
id: acrylic-dimensional
display_name: Acrylic Sheet — Dimensional (1/4"–3" cast for routed letters + premium architectural + awards)
manufacturer: multiple (Plaskolite OPTIX; Roehm/Evonik ACRYLITE; Lucite L; Plexiglas G; others — cast preferred)
substrate_category: rigid_acrylic
environment: [indoor, outdoor]
durability_class: permanent
source_type: manufacturer_stated
confidence_score: 8
confidence_notes: |
  Authored from Plaskolite Capabilities Brochure, Acrylic Sheet Fabrication Guide,
  ACRYLITE Cast + Extruded datasheet, and industry-standard dimensional letter fabrication
  practice. Split from the legacy `acrylic-sheet` umbrella in sub-batch 29.

  Covers thick-format cast acrylic (1/4" – 3") for dimensional letters, premium architectural
  signage, donor recognition walls, awards / trophy bases, halo-lit standalone letters, and
  architectural feature pieces. Cast is the default — extruded leaves stress lines on routed
  edges and laser cuts; sign-grade cast is the spec.

  Sign Grade acrylic (subcategory) claimed 10x stronger than general-purpose; preferred for
  dimensional letter fabrication where edge integrity matters across the polishing step.

  See `_vocabularies.md` for the variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 acrylic split)
division: lfg

aliases:
  - dimensional acrylic
  - cast acrylic thick
  - cast acrylic dimensional letter
  - sign grade acrylic
  - Plexiglas G
  - ACRYLITE GP
  - OPTIX cast
  - Lucite L
  - thick acrylic
  - 1/4 inch dimensional
  - 1/2 inch dimensional
  - 3/4 inch dimensional
  - 1 inch dimensional
  - donor wall acrylic
  - award plaque acrylic
  - architectural acrylic
  - laser cut acrylic
  - CNC routed acrylic

suitable_use_contexts:
  - indoor_permanent
  - outdoor_permanent
  - donor_recognition
  - award_plaque
  - architectural_feature
  - halo_lit_dimensional

not_suitable_for:
  - vehicle
  - floor_traffic
  - thin_flat_sign (use acrylic-flat-panel for 1/8"-1/4" generic)
  - backlit_channel_letter_face (use acrylic-backlit-face)
  - extruded_substitution_at_premium_tier (cast is the spec for dimensional)

typical_workflows:
  - prepress-file-prep
  - cnc-router-fabricate  # primary cutting path for thick acrylic
  - laser-cut  # alternative for clean edge on cast (not yet drafted)
  - flatbed-print-hp-r2000  # less common; surface print rarely on dimensional
  - subsurface-print  # premium 2nd-surface (reverse print onto back)
  - rotary-engraving  # awards / nameplates

typical_finishes:
  - flame-polished (premium edge — cast only; produces glass-clear polished edge)
  - buff-polished (matte / satin edge)
  - sandblasted (frosted dimensional)
  - edge-painted (color-matched to face for high-contrast)
  - raw (budget; rarely on premium dimensional)

certifications: []
typical_widths:
  - 4ft x 8ft (standard sheet)
  - 5ft x 10ft (specialty)
  - cut-to-size

variants:
  - id: 1-4-clear-cast
    thickness: 1/4 in
    surface: gloss
    color: clear
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Workhorse dimensional letter; flame-polished edge"
  - id: 3-8-clear-cast
    thickness: 3/8 in
    surface: gloss
    color: clear
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Mid-tier dimensional; premium architectural"
  - id: 1-2-clear-cast
    thickness: 1/2 in
    surface: gloss
    color: clear
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Premium dimensional letter; CNC routed"
  - id: 3-4-clear-cast
    thickness: 3/4 in
    surface: gloss
    color: clear
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Halo-lit standalone dimensional; substantial visual depth"
  - id: 1-clear-cast
    thickness: 1 in
    surface: gloss
    color: clear
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Architectural feature; donor walls; awards"
  - id: 1-25-clear-cast
    thickness: 1 1/4 in
    surface: gloss
    color: clear
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Specialty thick dimensional; longer lead time"
  - id: 1-5-clear-cast
    thickness: 1 1/2 in
    surface: gloss
    color: clear
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Heavy dimensional; awards bases; trophy work"
  - id: 2-clear-cast
    thickness: 2 in
    surface: gloss
    color: clear
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Specialty thick; cut-to-order"
  - id: 3-clear-cast
    thickness: 3 in
    surface: gloss
    color: clear
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Maximum standard thickness; specialty awards / sculptural"
  - id: 1-4-white-translucent-cast
    thickness: 1/4 in
    surface: gloss
    color: white_translucent
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Diffusion-grade dimensional; halo-lit applications"
  - id: 1-2-colored-cast
    thickness: 1/2 in
    surface: gloss
    color: opaque_color_family
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Branded color dimensional; P95 colored series"
  - id: 1-2-black-cast
    thickness: 1/2 in
    surface: gloss
    color: black_opaque
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Black dimensional letter; common"
  - id: 1-4-frosted-cast
    thickness: 1/4 in
    surface: frosted
    color: clear
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Privacy / diffusion / architectural feature"
  - id: 1-4-mirror-silver-cast
    thickness: 1/4 in
    surface: mirror
    color: mirror_silver
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Mirrored dimensional letter; awards face; donor recognition accent"
  - id: 1-2-mirror-silver-cast
    thickness: 1/2 in
    surface: mirror
    color: mirror_silver
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Premium mirrored dimensional; awards bases / trophy work"
  - id: 1-4-mirror-gold-cast
    thickness: 1/4 in
    surface: mirror
    color: mirror_gold
    cast_or_extruded: cast
    grade: specialty
    notes: "Gold-toned mirror dimensional; hospitality / premium awards"
  - id: 1-4-mirror-rose-gold-cast
    thickness: 1/4 in
    surface: mirror
    color: mirror_rose_gold
    cast_or_extruded: cast
    grade: specialty
    notes: "Rose-gold mirror specialty; trending hospitality / boutique retail"

adhesive_type: N/A
removability: permanent
preferred_supplier: TAP Plastics, Piedmont Plastics, Commercial Plastics Depot, Interstate Plastics, regional sign-supply distributors

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - acrylic-flat-panel  # for thinner / less premium needs
    - polycarbonate  # higher impact resistance; awards-grade alternatives
  emergency_substitute:
    - pvc-sheet  # opaque dimensional only; budget tier; use pvc-dimensional once authored
    - wood-substrate  # warm-aesthetic alternative for hospitality dimensional

substitute_notes: |
  Sign-grade cast is the spec for dimensional letters. Extruded acrylic at 1/4"+ is NOT a
  substitute — extruded leaves stress lines visible on routed edges and laser cuts. Use
  acrylic-flat-panel for non-dimensional thin work.

  Cast vs. extruded discipline for dimensional fabrication:
  - Cast: routes cleanly, flame-polishes to glass-clear edge, laser-cuts cleanly
  - Extruded: stress lines on cuts, poor flame-polish results, micro-fracturing risk

source_documents:
  - Material Spec Sheets/Plaskolite capabilities-brochure.pdf
  - Material Spec Sheets/Plaskolite acrylic-sheet-fabrication-guide.pdf
  - Material Spec Sheets/ACRYLITE Cast and Extruded_Acrylic Sheet Rod and Tube_US v2.0.pdf

legal_implications:
  - cast-vs-extruded-substitution-disclosure
  - brand-specification-disclosure
  - solvent-crazing-disclosure
  - thermal-service-temperature-disclosure
  - edge-finishing-disclosure

# Sub-batch 30 — SME questions
sme_questions:
  - id: q-flame-polish-capability
    question: "Does HONBLUE flame-polish premium cast acrylic edges in-house?"
    context: |
      Entry lists flame-polish as the premium-tier edge finish for cast dimensional letters.
      Need: is there in-house equipment + operator skill, or does premium polish work get
      outsourced to a specialty fabricator?
    owner: dave
    priority: high
    answer_format: structured
    answer_schema:
      in_house_capability: yes_no_partial
      equipment_type: free_text
      typical_volume_per_month: free_text
      outsource_partner_if_any: free_text
    estimated_time_min: 3
    status: open

  - id: q-cnc-routing-cast-acrylic
    question: "What CNC router feed rates does HONBLUE use for 1/2\"+ cast acrylic to prevent chipping?"
    context: |
      Cast acrylic at 1/2"+ chips at high feed rates. Need HONBLUE's standard parameters
      (feed rate, spindle speed, bit type) so the workflow entry can document discipline.
    owner: dave
    priority: medium
    answer_format: free_text
    estimated_time_min: 5
    status: open

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: rigid_board
legacy_sku_aliases:
  - JET0144
stocking_status: stocked
---

# Acrylic Sheet — Dimensional (cast premium for routed letters + architectural)

## What it is [industry_standard]

Premium cast acrylic in 1/4" to 3" thicknesses for dimensional letter fabrication, architectural feature work, donor recognition walls, awards/trophy bases, halo-lit standalone signage, and any application where the substrate's optical depth and polished-edge aesthetic IS the design.

Cast (not extruded) is the spec — extruded leaves stress lines on routed cuts and laser-cut edges. Sign Grade cast (Plaskolite OPTIX cast, ACRYLITE GP, Plexiglas G, Lucite L) is engineered for signage durability with claimed 10x strength vs. general-purpose.

## When to use it [industry_standard]

- **Dimensional letters** — CNC routed or laser cut from cast acrylic, edge-finished (flame or buff polished). Standalone, pin-mounted, or stand-off mounted.
- **Halo-lit dimensional** — clear or translucent white cast acrylic with rear LED illumination, 1.5–2" standoff
- **Architectural feature pieces** — premium lobby signage, conference room ID, monument-style interior wayfinding
- **Donor recognition walls** — laser-etched or vinyl-applied names on premium-edge cast acrylic panels
- **Awards / trophy bases** — clear cast bases, rotary-engraved or laser-engraved
- **Sculptural / 3D dimensional** — thick cast (1.5"+) for sculpted or feature work
- **Premium edge-lit applications** — LED-edge-lit displays where light travels through the acrylic edge to illuminate the face

## When not to use it [industry_standard]

- **Thin flat sign / POP** — use `acrylic-flat-panel` for 1/8"–1/4" generic work
- **Backlit channel letter face** — use `acrylic-backlit-face` (specifically translucent diffusion grade)
- **Cost-sensitive opaque dimensional** — `pvc-dimensional` is cheaper; ACM at 1/2" routes for budget dimensional
- **Floor or pedestrian traffic** — too brittle
- **Vehicle / fleet** — wrong substrate class
- **Stress-prone mounting** — high mechanical stress + temperature cycling can crack thick cast acrylic over years

## Variants stocked (typical)

See `variants:` array in frontmatter. Stocking confirmation by Stan (SME).

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- Dave: confirm CNC router cutting parameters for thick cast acrylic (feed rate / spindle speed per thickness; chipping at high feed)
- Dave: confirm flame-polish capability — temperature, equipment, operator skill (premium dimensional letter edges are the visible quality marker)
- Dave: confirm laser-cut capability if any — acrylic-edge-perfect on laser is the high-end alternative to flame-polish
- Dave: confirm rotary engraving capability for awards / nameplates (already in sub-batch 22)
- Stan: confirm primary supplier for sign-grade cast (TAP Plastics vs. Piedmont vs. Commercial Plastics)
- Stan: confirm Sign Grade premium stocking vs. cut-to-order from local supplier

## Hawaii context [industry_standard + honblue_standard]

Cast acrylic outdoor permanent service life in Hawaii is excellent — naturally non-yellowing under tropical UV, multi-decade service life. The failure modes are mechanical: thermal expansion stress on thick dimensional letters can craze or crack if mounting hardware doesn't allow for expansion. Halo-lit standalone dimensional in exposed exterior locations is a Hurricane-zone risk — large thick acrylic letters become hazard projectiles in wind-borne debris scenarios.

## Related entries

- For thin flat sign and POP: [`acrylic-flat-panel`]
- For backlit channel letter face stock: [`acrylic-backlit-face`]
- For protective coatings (anti-scratch overlay, anti-glare matte, optical-clarity laminate): [`acrylic-anti-scratch-hardcoat`], [`acrylic-anti-glare-matte-overlay`], [`acrylic-optical-clarity-laminate`]
- Workflows: [`cnc-router-fabricate`], [`rotary-engraving`]
- Products: [`dimensional-letters`], [`backlit-signage`] (halo-lit variant), [`wayfinding-system`] (premium architectural)

## Notes and history

Split from the legacy `acrylic-sheet` umbrella in sub-batch 29 to capture dimensional / premium use case distinct from flat-panel and backlit-face.
