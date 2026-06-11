---
id: velcro-family
display_name: Velcro Family (hook + loop + weldable hook-loop for banner / fabric SEG / removable display)
manufacturer: Velcro brand / generic
hardware_category: finishing_fastener
hardware_family: finishing_hardware

# 5-dimension schema
load_bearing_rating:
  weight_lbs: "0.5-2 lbs per linear inch (peel strength)"
  notes: "see body for SKU-specific ratings"
environment: [indoor,outdoor]
removability: removable
attachment_surface: [wall,rigid_substrate,other]
dimensions:
  notes: "1/2 in / 3/4 in / 1 in widths; 25-27.5 yd rolls"

# Master / specialization
master_hardware: true
specialization_of: 

# Inventory cross-reference
legacy_sku_aliases:
  - JET1127
  - JET1128
  - JET1129
  - JET1130
  - JET1131
  - JET1132
stocking_status: stocked

# Cross-references
pairs_with_products:
  - fabric-seg-banner
  - tradeshow-display
  - step-and-repeat-backdrop
  - banner-fabric
pairs_with_substrates:
  - fabric-seg-banner
  - 3m-ij40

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

# Velcro Family

Velcro hook + loop + weldable hook-loop family for banner finishing + fabric SEG attachment + removable display work. Standard widths: 1/2 in / 3/4 in / 1 in. Weldable variants (JET1129/30) bond to fabric without sewing — ideal for fabric SEG installs. Volume stocking reflects routine consumption.

## When to use [industry_standard]

- See `pairs_with_products[]` in frontmatter for product applications.

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE stocking: confirmed via Item Inventory (JET SKU listed in legacy_sku_aliases).
- HONBLUE positioning + typical use cases: TBD
- HONBLUE pricing tier: TBD

## Notes and history

Authored 2026-06-10 in P3 — hardware catalog new layer. Stub-tier entry pending SME enrichment.
