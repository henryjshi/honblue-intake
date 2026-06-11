---
id: t3-channel-system
display_name: T3 Channel System (MASTER — modular framing ecosystem for lit / fabric / SEG signage)
manufacturer: T3 Systems
hardware_category: modular_framing
hardware_family: t3_ecosystem

# 5-dimension schema
load_bearing_rating:
  weight_lbs: "Modular — varies by configuration"
  notes: "see body for SKU-specific ratings"
environment: [indoor,outdoor]
removability: semi-permanent
attachment_surface: [wall,ceiling,freestanding]
dimensions:
  notes: "Modular profile system; standard 2400 mm channel lengths"

# Master / specialization
master_hardware: true
specialization_of: 
specializations:
  - t3-integrated-lighting

# Inventory cross-reference
legacy_sku_aliases:
  - JET600
  - JET611
  - JET620
  - JET622
  - JET623
  - JET624
  - JET630
  - JET631
  - JET632
  - JET633
  - JET641
  - JET601
  - JET602
  - JET610
  - JET612-B
  - JET612-G
  - JET613
  - JET614
  - JET654
  - JET655
  - JET656
  - JET657
  - JET658
  - JET640
  - JET642
  - JET643
  - JET644
  - JET645
  - JET650
  - JET651
  - JET652
  - JET653
  - JET659
  - JET660
stocking_status: stocked

# Cross-references
pairs_with_products:
  - t3versaframe
  - backlit-signage
  - lightbox-cabinet-sign
  - fabric-seg-banner
  - tradeshow-display
pairs_with_substrates:
  - samba-backlit
  - 3m-ij63-translucent-vinyl
  - briteline-backlit-film
  - fabric-seg-banner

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

# T3 Channel System

T3 is HONBLUE's modular framing ecosystem for lit + fabric SEG + light box + framed-print signage. ~30 SKUs across: core channels (litebox + SEG + fabric profiles), fittings + connectors (end caps + joiners + shelf supports + twist locks), support clamps (Flat I/T/L/X + connector), wheels + feet + studs + bayonets. Standard 2400 mm channel lengths. Modular — same channel + fittings used across multiple product applications. Volume stocking reflects core operational ecosystem.

## When to use [industry_standard]

- See `pairs_with_products[]` in frontmatter for product applications.

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE stocking: confirmed via Item Inventory (JET SKU listed in legacy_sku_aliases).
- HONBLUE positioning + typical use cases: TBD
- HONBLUE pricing tier: TBD

## Notes and history

Authored 2026-06-10 in P3 — hardware catalog new layer. Stub-tier entry pending SME enrichment.
