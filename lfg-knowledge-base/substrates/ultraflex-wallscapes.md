---
id: ultraflex-wallscapes
display_name: UltraFlex Wallscapes (wall-application banner substrate)
manufacturer: Ultraflex Systems
substrate_category: banner_scrim
environment: [indoor, outdoor]
durability_class: medium
source_type: manufacturer_stated
confidence_score: 6
confidence_notes: |
  Authored in sub-batch 29 from `Material Spec Sheets/Ultraflex Wallscapes-Application.pdf`.
  Wallscapes is UltraFlex's wall-application banner substrate — engineered for wall mount
  with banner-grade durability. Overlaps with wall-graphic vinyl in use case but at a
  cheaper price point with banner-style aesthetic.

  GAPS for SME (Stan / Install Lead):
  (1) HONBLUE stocking
  (2) Whether positioned for budget wall-graphic alternative or specialty banner application
  (3) Install discipline — different from rigid wall vinyl

  See `_vocabularies.md` for variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 deferred substrate authoring)
division: lfg

aliases:
  - UltraFlex Wallscapes
  - Wallscapes
  - wall application banner
  - banner wall graphic

suitable_use_contexts:
  - indoor_permanent
  - indoor_temporary
  - outdoor_temporary
  - construction_period
  - event_wall_graphic

not_suitable_for:
  - vehicle
  - floor_traffic
  - premium_wall_graphic (use 3m-ij180cv3 or similar premium wall vinyl)

typical_workflows:
  - prepress-file-prep
  - latex-print-hp-latex
  - laminate-roll-overlaminate  # optional protective overlam

typical_finishes:
  - none
  - cold-roll overlam (optional)

certifications: []
typical_widths:
  - 54 in roll
  - 63 in roll

variants:
  - id: standard-wallscape
    surface: matte
    color: white
    grade: standard
    manufacturer_sku: "UltraFlex Wallscapes"
    notes: "Wall-application banner standard"

adhesive_type: N/A (banner format; mechanical or adhesive mount per install)
removability: temporary
preferred_supplier: UltraFlex Systems direct

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - 3m-ij40  # printable wall vinyl alternative — workhorse wall graphic
    - 3m-ij35  # short-term removable
    - scrim-banner  # generic banner alternative
  emergency_substitute: []

substitute_notes: |
  Wallscapes is the banner-grade wall alternative — cheaper than premium wall vinyl but with
  banner aesthetic. Use 3M IJ40 / IJ180Cv3 for premium wall vinyl applications.

source_documents:
  - Material Spec Sheets/Ultraflex Wallscapes-Application.pdf

legal_implications: []

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: banner_substrate
legacy_sku_aliases:
  - JET1201-1
  - JET1201-02
  - JET1201-2
stocking_status: stocked
---

# UltraFlex Wallscapes

Wall-application banner substrate — banner-grade durability at banner-price for wall graphic applications. Distinct from premium wall vinyl (3M IJ-series) by aesthetic and price tier.

## Related entries

- Adjacent banners: [`scrim-banner`], [`ultraflex-frontlit`], [`ultraflex-vulite-pro`]
- Premium wall vinyl alternatives: [`3m-ij40`], [`3m-ij180cv3`], [`3m-ij35`]
- Product: [`wall-graphic`], [`barricade-graphic`]
