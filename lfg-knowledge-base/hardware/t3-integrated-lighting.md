---
id: t3-integrated-lighting
display_name: T3 Integrated Lighting (LED + power supply + M-clip — T3-internal lighting for lit channel signage)
manufacturer: T3 Systems
hardware_category: lighting
hardware_family: t3_ecosystem

# 5-dimension schema
load_bearing_rating:
  weight_lbs: "LED 24V; standard low-voltage"
  notes: "see body for SKU-specific ratings"
environment: [indoor,outdoor]
removability: permanent
attachment_surface: [rigid_substrate,other]
dimensions:
  notes: "LED 9-lamp strip; 200W power supply; steel M-clip"

# Master / specialization
master_hardware: false
specialization_of: t3-channel-system

# Inventory cross-reference
legacy_sku_aliases:
  - JET634
  - JET635
  - JET636
stocking_status: stocked

# Cross-references
pairs_with_products:
  - t3versaframe
  - backlit-signage
  - lightbox-cabinet-sign
pairs_with_substrates:
  - samba-backlit
  - 3m-ij63-translucent-vinyl
  - briteline-backlit-film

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

# T3 Integrated Lighting

T3-integrated LED lighting — designed to install INSIDE T3 channel profiles for backlit signage + light box + framed-print illumination. 24V LED strip (9-lamp), 200W power supply, M-clip mounting hardware. Distinct from standalone LED5 strip lighting which is the independent (non-T3) LED ecosystem.

## When to use [industry_standard]

- See `pairs_with_products[]` in frontmatter for product applications.

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE stocking: confirmed via Item Inventory (JET SKU listed in legacy_sku_aliases).
- HONBLUE positioning + typical use cases: TBD
- HONBLUE pricing tier: TBD

## Notes and history

Authored 2026-06-10 in P3 — hardware catalog new layer. Stub-tier entry pending SME enrichment.
