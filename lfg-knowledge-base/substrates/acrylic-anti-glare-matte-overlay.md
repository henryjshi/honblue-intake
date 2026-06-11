---
id: acrylic-anti-glare-matte-overlay
display_name: Acrylic Anti-Glare Matte Overlay (Plaskolite OPTIX NG + aftermarket matte film)
manufacturer: multiple (Plaskolite — OPTIX NG factory matte; aftermarket matte hardcoat film)
substrate_category: laminate
environment: [indoor]
durability_class: long
source_type: manufacturer_stated
confidence_score: 7
confidence_notes: |
  Authored in sub-batch 29 — acrylic protective coatings family. Plaskolite OPTIX NG is the
  factory-applied non-glare heavy-matte coating; aftermarket matte hardcoat film delivers
  similar non-glare aesthetic when applied over standard clear acrylic.

  Use case: lighting-sensitive interiors (galleries, conference rooms, museums, photography
  spaces) where direct light would create glare on standard gloss acrylic.

  Note: OPTIX NG matte surface degrades under abrasion per ASTM D-1044 — haze accumulates with
  cleaning cycles (11.2% @ 10 cycles, 24% @ 50 cycles, 24.9% @ 200 cycles per Plaskolite
  datasheet). This is a trade-off vs. anti-scratch hardcoat which prioritizes durability over
  the matte aesthetic.

  See `_vocabularies.md` for variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 acrylic coatings)
division: lfg

aliases:
  - OPTIX NG
  - OPTIX Non-Glare
  - non-glare acrylic
  - matte acrylic overlay
  - anti-glare hardcoat
  - matte coating acrylic
  - heavy matte acrylic
  - museum glass alternative

suitable_use_contexts:
  - indoor_permanent
  - gallery
  - museum
  - conference_room
  - photography_space
  - lighting_sensitive_interior

not_suitable_for:
  - vehicle
  - floor_traffic
  - outdoor_permanent (matte surface haze accumulation accelerates outdoor)
  - high_touch_clean_cycle_heavy (matte degrades with cleaning per OPTIX NG datasheet)
  - backlit_face (defeats LED diffusion intent)

typical_workflows:
  - prepress-file-prep
  - mount-rigid-to-substrate
  - laminate-roll-overlaminate  # aftermarket matte film application

typical_finishes:
  - factory-matte (Plaskolite OPTIX NG)
  - aftermarket-matte-overlay

certifications: []
typical_widths: see paired acrylic-flat-panel / acrylic-dimensional widths

variants:
  - id: 1-8-ng-factory
    thickness: 1/8 in
    surface: non_glare
    color: clear
    cast_or_extruded: extruded
    grade: specialty
    manufacturer_sku: "Plaskolite OPTIX NG"
    notes: "Factory non-glare heavy matte; honblue.com lists for lighting-sensitive interiors"
  - id: 1-4-ng-factory
    thickness: 1/4 in
    surface: non_glare
    color: clear
    cast_or_extruded: extruded
    grade: specialty
    manufacturer_sku: "Plaskolite OPTIX NG"
    notes: "Heavier non-glare for premium gallery / museum installations"
  - id: matte-overlay-aftermarket
    surface: matte
    color: clear
    grade: specialty
    notes: "Aftermarket matte hardcoat film via laminate-roll-overlaminate; for substrates needing matte conversion"

adhesive_type: N/A (factory) or pressure-sensitive (aftermarket film)
removability: permanent
preferred_supplier: Plaskolite (OPTIX NG), aftermarket matte film distributors

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - acrylic-anti-scratch-hardcoat  # if matte not strictly required + scratch resistance preferred
  emergency_substitute: []

substitute_notes: |
  Anti-glare matte is purpose-tuned for visual diffraction of incident light. The trade-off
  vs. anti-scratch hardcoat is durability — OPTIX NG haze increases with cleaning cycles.
  For installations where cleaning is infrequent and aesthetic matters (galleries, museums)
  OPTIX NG is the spec; for cleaning-heavy installations use anti-scratch hardcoat instead.

source_documents:
  - Material Spec Sheets/Plaskolite Optix-NG.pdf
  - Material Spec Sheets/Plaskolite OPTIX NG  Non-Glare Acrylic Heavy Matte.pdf

legal_implications:
  - non-glare-coating-disclaimer  # surface haze increases with abrasion/cleaning over service life
  - cleaning-protocol-disclosure

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: laminate_overlaminate
legacy_sku_aliases: []
stocking_status: special_order
---

# Acrylic Anti-Glare Matte Overlay

Factory or aftermarket non-glare matte coating on acrylic for lighting-sensitive interiors. Plaskolite OPTIX NG is the spec'd factory variant; aftermarket matte hardcoat films apply similar aesthetic over standard clear acrylic.

## When to use [industry_standard]

- **Gallery / museum** — diffracts gallery lighting to prevent visible reflection of fixtures
- **Conference rooms** — projection-friendly surface without glare on integrated AV
- **Photography spaces** — eliminates direct-light reflections on framed work
- **Hospitality lobbies with lighting design** — when architect specs non-glare finish

## When not to use [industry_standard]

- **Outdoor** — matte haze accumulates accelerated outdoor
- **Cleaning-heavy environments** — OPTIX NG datasheet shows haze increase with abrasion cycles
- **Backlit signage** — defeats the LED diffusion intent

## Related entries

- Paired with: [`acrylic-flat-panel`], [`acrylic-dimensional`]
- Alternative: [`acrylic-anti-scratch-hardcoat`] when durability > matte aesthetic
- Workflow: [`laminate-roll-overlaminate`] for aftermarket application
