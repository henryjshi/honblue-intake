# P3 Hardware Catalog — Schema

**Layer:** Product Hardware (Layer 3 of LFG four-layer model — substrate / substrate-adjacent finishing / **product hardware** / workflow consumable).
**Folder:** `hardware/`
**Author:** Henry (P3, 2026-06-10)

## What this layer is for

Hardware items that are part of the finished deliverable but are NOT printable / mountable substrates themselves. Sign holders, display hardware, mounting fixtures, finishing hardware (grommets, Velcro), modular framing ecosystems (T3 channel), lighting (LED5).

Distinct from:

- **Substrate layer** (`substrates/`) — the printable / mountable / installable material that becomes the face of the finished deliverable
- **Workflow consumable** (e.g., `workflows/premask-application.md`) — application tapes / masks consumed during production + discarded
- **Labor** (`labor/`) — install crew + install discipline

## 5-dimension hardware schema

Each hardware entry carries the following YAML frontmatter fields:

```yaml
id: <hardware-id>
display_name: <descriptive name>
manufacturer: <brand / supplier>
hardware_category: <enum below>
hardware_family: <enum below>

# 5-dimension schema
load_bearing_rating:
  weight_lbs: <numeric or range>
  notes: <prose>
environment:
  - <indoor | outdoor | fleet | marine_adjacent>
removability: <permanent | semi-permanent | removable | reusable>
attachment_surface:
  - <wall | ceiling | floor | pole | freestanding | rigid_substrate | window | other>
dimensions:
  width_in: <numeric>
  height_in: <numeric>
  depth_in: <numeric>
  notes: <prose>

# Inventory cross-reference (same pattern as substrates)
legacy_sku_aliases: [JET####, ...]
stocking_status: <stocked | special_order | outsourced | not_carried_verify_with_sme>

# Master / specialization (same pattern as substrates)
master_hardware: <true | false>
specialization_of: <hardware-id back-pointer>
specializations: [<hardware-id>, ...]

# Cross-references
pairs_with_products: [<product-id>, ...]
pairs_with_substrates: [<substrate-id>, ...]
pairs_with_workflows: [<workflow-id>, ...]
```

## Hardware categories (enum)

1. `display_holder` — easel backs, retractable banner stands, sign post mounts, A-frame holders (existing plasticade-a-frame-sign-holder also fits)
2. `finishing_fastener` — grommets, Velcro, hook-loop, weldable hardware
3. `modular_framing` — T3 channel ecosystem (channel, fittings, connectors, supports, feet)
4. `lighting` — LED5 ecosystem (strip, connectors, controllers, power supplies, clips)
5. `mounting_extrusion` — F-track, edge extrusions, finishing extrusions
6. `yard_sign_stake` — H-wire stake, step stake, ground stake hardware

## Hardware families (enum)

These cluster categories by buyer / production-flow:

1. `display_hardware` — display_holder + mounting_extrusion (display-side hardware)
2. `finishing_hardware` — finishing_fastener (banner finishing + Velcro hookup)
3. `t3_ecosystem` — modular_framing + integrated T3 LED (T3 channel + LED + supports)
4. `led_ecosystem` — lighting (independent LED5 strip lighting separate from T3)
5. `yard_sign_hardware` — yard_sign_stake + Plasticade A-frame holders

## Master/specialization pattern (mirrors substrates)

Where a family has many SKU variants (T3 ecosystem has ~30 SKUs; LED5 ~14 SKUs), a master entry declares the family + the SKU list. Each SKU is a stub specialization with the 5-dimension schema populated.

## Inventory cross-reference

`legacy_sku_aliases: [JET####]` ties each hardware entry back to the `Item Inventory.xlsx` SKU. The P-Taxo Step 5 routing doc (`_p-taxo-step5-routing.md`) flagged ~63 SKUs for this layer. P3 entries built per that routing.

## What's in this folder (initial P3 build)

12 master/family entries covering the ~63 SKUs flagged in routing doc:

- `easel-back-family` — JET0200/01/02/03/04/05 (6 SKUs)
- `yard-sign-stake` — JET0206 step stake (+ existing plasticade entry)
- `retractable-banner-stand` — JET338
- `rock-it-sign-post` — JET1651-18, JET1651-24
- `pole-bracket` — JET1656
- `f-track-extrusion` — JET1660
- `grommet-family` — JET0226
- `velcro-family` — JET1127-32, JET1129-30 (7 SKUs)
- `t3-channel-system` (MASTER) — JET600 + JET611 + JET620-624 + JET630-633 + JET641 + JET601 + JET602 + JET610 + JET612-14 + JET654-58 + JET640-45 + JET650-53 + JET659-60 (~30 SKUs)
- `t3-integrated-lighting` (CHILD of t3-channel-system) — JET634, JET635, JET636
- `led5-strip-lighting` (MASTER) — JET500 + JET508 (strip + clips)
- `led5-connectors-controllers` (CHILD of led5-strip-lighting) — JET501-507, JET509-513 (~14 SKUs)

Each entry is stub-tier (`confidence_score: 6` / `status: draft`) — schema + SKU bridge in place; full product spec pending SME enrichment.
