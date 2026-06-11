---
id: led5-connectors-controllers
display_name: LED5 Connectors + Controllers + Power Supply (LED5 ecosystem fittings + 144W 24V power)
manufacturer: LED5
hardware_category: lighting
hardware_family: led_ecosystem

# 5-dimension schema
load_bearing_rating:
  weight_lbs: "144W 24V power supply; cable + connector ratings vary"
  notes: "see body for SKU-specific ratings"
environment: [indoor,outdoor]
removability: permanent
attachment_surface: [other]
dimensions:
  notes: "Cable: 24/36/79 in; connectors: 2-way L / 3-way T / 4-way X / end-to-end / splice"

# Master / specialization
master_hardware: false
specialization_of: led5-strip-lighting

# Inventory cross-reference
legacy_sku_aliases:
  - JET501
  - JET502
  - JET503
  - JET504
  - JET505
  - JET506
  - JET507
  - JET509
  - JET510
  - JET511
  - JET512
  - JET513
stocking_status: stocked

# Cross-references
pairs_with_products:
  - backlit-signage
  - lightbox-cabinet-sign
  - channel-letters

source_type: industry_standard
confidence_score: 6
confidence_notes: |
  Authored 2026-06-10 in P3 from `Item Inventory.xlsx` SKU cross-reference (JET#### inventory
  IDs documented in legacy_sku_aliases) per `_p-taxo-step5-routing.md`. Stub-tier entry —
  schema + family / SKU bridge in place; manufacturer spec details + HONBLUE production
  posture pending SME enrichment.
status: draft
last_verified: 2026-06-10
last_verified_by: Henry (P3 inventory cross-reference)

aliases: []
division: lfg
source_documents: []
---

# LED5 Connectors + Controllers + Power Supply

LED5 ecosystem fittings — connectors, splices, controllers, power supply. 24V RGBW controller (JET509), 144W 24V plug-in power supply (JET510). Connector cables: 24/36/79 in. Multi-way connectors: 2-way L, 3-way T, 4-way X, end-to-end. Splice connectors for field cuts. Used to assemble custom-length LED5 strip runs in sign cabinets + channel letters + custom lit displays.

## When to use [industry_standard]

- See `pairs_with_products[]` in frontmatter for product applications.

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE stocking: confirmed via Item Inventory (JET SKU listed in legacy_sku_aliases).
- HONBLUE positioning + typical use cases: TBD
- HONBLUE pricing tier: TBD

## Notes and history

Authored 2026-06-10 in P3 — hardware catalog new layer. Stub-tier entry pending SME enrichment.
