---
id: f-track-extrusion
display_name: F-Track Extrusion (edge / finishing extrusion for flat-sign panel edges)
manufacturer: multiple
hardware_category: mounting_extrusion
hardware_family: display_hardware

# 5-dimension schema
load_bearing_rating:
  weight_lbs: "Trim-only (negligible structural load)"
  notes: "see body for SKU-specific ratings"
environment: [indoor,outdoor]
removability: permanent
attachment_surface: [rigid_substrate]
dimensions:
  notes: "1/2 in x 120 in standard length"

# Master / specialization
master_hardware: false
specialization_of: 

# Inventory cross-reference
legacy_sku_aliases:
  - JET1660
stocking_status: stocked

# Cross-references
pairs_with_products:
  - flat-sign
  - ada-signage
  - wayfinding-system
pairs_with_substrates:
  - aluminum-composite-material
  - aluminum-sheet
  - acrylic-flat-panel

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

# F-Track Extrusion

F-Track edge extrusion — 1/2 in profile, 120 in lengths. Finishing trim for flat-sign panel edges (clean professional appearance vs. raw cut edge). Common on ACM + aluminum + acrylic flat-mount signage.

## When to use [industry_standard]

- See `pairs_with_products[]` in frontmatter for product applications.

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE stocking: confirmed via Item Inventory (JET SKU listed in legacy_sku_aliases).
- HONBLUE positioning + typical use cases: TBD
- HONBLUE pricing tier: TBD

## Notes and history

Authored 2026-06-10 in P3 — hardware catalog new layer. Stub-tier entry pending SME enrichment.
