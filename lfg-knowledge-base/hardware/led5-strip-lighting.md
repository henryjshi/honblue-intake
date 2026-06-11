---
id: led5-strip-lighting
display_name: LED5 Strip Lighting (MASTER — independent 12mm RGBW LED strip lighting for sign cabinets + custom lit display)
manufacturer: LED5
hardware_category: lighting
hardware_family: led_ecosystem

# 5-dimension schema
load_bearing_rating:
  weight_lbs: "LED 24V RGBW; 16.5 ft strip lengths"
  notes: "see body for SKU-specific ratings"
environment: [indoor,outdoor]
removability: permanent
attachment_surface: [rigid_substrate,other]
dimensions:
  notes: "12 mm strip width; 16.5 ft strip length"

# Master / specialization
master_hardware: true
specialization_of: 
specializations:
  - led5-connectors-controllers

# Inventory cross-reference
legacy_sku_aliases:
  - JET500
  - JET508
stocking_status: stocked

# Cross-references
pairs_with_products:
  - backlit-signage
  - lightbox-cabinet-sign
  - channel-letters
  - dimensional-letters
pairs_with_substrates:
  - 3m-ij63-translucent-vinyl
  - briteline-backlit-film
  - samba-backlit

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

# LED5 Strip Lighting

LED5 is the INDEPENDENT (non-T3) LED strip lighting ecosystem at HONBLUE. 12mm RGBW (red/green/blue/white) strip lighting in 16.5 ft strips with 4-in-1 ribbon controller. Used for sign cabinet illumination + channel letter halo + custom lit displays. IP20 (indoor-rated) and outdoor variants. JET508 IP20 mounting clip standard mount. Distinct from T3-integrated lighting (which lives inside T3 channel profiles).

## When to use [industry_standard]

- See `pairs_with_products[]` in frontmatter for product applications.

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE stocking: confirmed via Item Inventory (JET SKU listed in legacy_sku_aliases).
- HONBLUE positioning + typical use cases: TBD
- HONBLUE pricing tier: TBD

## Notes and history

Authored 2026-06-10 in P3 — hardware catalog new layer. Stub-tier entry pending SME enrichment.
