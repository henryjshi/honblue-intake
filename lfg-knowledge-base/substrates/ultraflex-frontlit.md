---
id: ultraflex-frontlit
display_name: UltraFlex Frontlit (frontlit illuminated banner)
manufacturer: Ultraflex Systems
substrate_category: banner_scrim
environment: [indoor, outdoor]
durability_class: long
source_type: manufacturer_stated
confidence_score: 7
confidence_notes: |
  Authored in sub-batch 29 from `Material Spec Sheets/Ultraflex Frontlit Sell Sheet.pdf`.
  UltraFlex Frontlit is a frontlit (front-illuminated) banner substrate — distinct from
  Vulite Pro backlit; used where lighting illuminates from the front rather than from behind
  the banner face.

  GAPS for SME (Stan): stocking + typical project profile.

  See `_vocabularies.md` for variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 deferred substrate authoring)
division: lfg

aliases:
  - UltraFlex Frontlit
  - Frontlit banner
  - front-illuminated banner
  - illuminated outdoor banner

suitable_use_contexts:
  - outdoor_permanent
  - illuminated_signage
  - frontlit_banner_sign

not_suitable_for:
  - vehicle
  - floor_traffic
  - backlit_face (use ultraflex-vulite-pro)

typical_workflows:
  - prepress-file-prep
  - latex-print-hp-latex
  - laminate-roll-overlaminate

typical_finishes:
  - none
  - cold-roll overlam

certifications: []
typical_widths:
  - 54 in roll
  - 63 in roll

variants:
  - id: standard-frontlit
    surface: matte
    color: white
    grade: specialty
    manufacturer_sku: "UltraFlex Frontlit"
    notes: "Frontlit-spec'd banner; outdoor illuminated"

adhesive_type: N/A
removability: permanent
preferred_supplier: UltraFlex Systems direct

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - scrim-banner  # generic banner alternative when frontlit-spec isn't required
    - ultraflex-vulite-pro  # if backlit instead
  emergency_substitute: []

substitute_notes: ""

source_documents:
  - Material Spec Sheets/Ultraflex Frontlit Sell Sheet.pdf

legal_implications: []

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: banner_substrate
legacy_sku_aliases: []
stocking_status: stocked
---

# UltraFlex Frontlit

Frontlit illuminated banner substrate from UltraFlex — front-illuminated applications. Adjacent to Vulite Pro (backlit). 

## Related entries

- Backlit alternative: [`ultraflex-vulite-pro`]
- Generic alternative: [`scrim-banner`]
- Products: [`building-wrap`], [`backlit-signage`]
