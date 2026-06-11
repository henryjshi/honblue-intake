# P-Taxo Step 5 — Inventory Routing to Workflow + P3 Hardware Layers

**Date:** 2026-06-10
**Author:** Henry (P-Taxo Step 5)
**Purpose:** Document every non-substrate inventory item from `Item Inventory.xlsx` and route it to its correct KB layer. P-Taxo Step 4 created substrate entries for printable / mountable / installable materials. Step 5 routes the **rest** — workflow consumables (premask) and physical hardware (sign mounts, lighting, T3 channel, finishing hardware).

## Layer routing rules (LFG four-layer model)

1. **Substrate layer** — the printable / mountable / installable material that becomes part of the finished deliverable. *(Handled in P-Taxo Step 1-4 — 115 entries.)*
2. **Substrate-adjacent finishing** — laminates / overlaminates / mounting adhesives that bond to substrates. *(Folded into substrate layer in P-Taxo Step 4 with `substrate_family: laminate_overlaminate` / `adhesive_system`.)*
3. **Product hardware** — sign holders, mounts, channels, lighting, fasteners, finishing hardware. *(→ P3 Hardware Catalog — new layer pending.)*
4. **Workflow consumable** — application tapes, masks, transfer media that are consumed during a workflow step and discarded. *(→ workflow layer, e.g., `workflows/premask-application.md`.)*

## What got routed where in Step 5

### ✅ Workflow consumable layer (created in Step 5)

- **`workflows/premask-application.md`** (NEW) — captures the ABI TransferRite premask family with tack-tier selection guide. Inventory SKUs: JET1170 / JET1171-48 / JET1172-48 / JET1175-48 / JET1176-24.

### 🟡 Flagged for P3 Hardware Catalog (pending; not built in Step 5)

The P3 hardware catalog is a separate layer (per agreed development plan Task #26). These inventory items are documented here so P3 can pick them up directly:

#### Sign holder / display hardware

| JET SKU | Description | P3 family | Notes |
|---|---|---|---|
| JET0200 | Easel Back Single Wing 6" | display-easel-back | Chipboard easel back, 6" |
| JET0201 | Easel Back Single Wing 8" | display-easel-back | 8" |
| JET0202 | Easel Back Single Wing 10" | display-easel-back | 10" |
| JET0203 | Easel Back Single Wing 12" | display-easel-back | 12" |
| JET0204 | Easel Back Single Wing 18" | display-easel-back | 18" |
| JET0205 | Easel Back Single Wing 24" | display-easel-back | 24" |
| JET0206 | Step Stake 2 Wire 10x30 metal | yard-sign-stake | For corrugated yard signs (sub of `yard-sign` product) |
| JET338 | Display Retractable Stand BF BDM-21 | retractable-banner-stand | Portable retractable banner stand |
| JET1651-18 | Rock-It Sign Posts 18" Black | sign-post-mount | Pole-mount sign post |
| JET1651-24 | Rock-It Sign Posts 24" Black | sign-post-mount | Pole-mount sign post |
| JET1656 | Pole Brackets 24" | pole-bracket | Pole-mount bracket |
| JET1660 | F-Track Extrusions 1/2"×120" | finishing-extrusion | Edge / finishing extrusion |

Plasticade A-frames (JET1652 / JET1653 / JET1654) already exist as a **substrate entry** (`plasticade-a-frame-sign-holder.md`) — they sit at the substrate/hardware boundary because the A-frame body is itself the printable surface. Acceptable as-is; cross-link from P3 hardware catalog when built.

#### Finishing hardware

| JET SKU | Description | P3 family |
|---|---|---|
| JET0226 | Grommets #2 Nickel Long | finishing-grommet |
| JET1127 | Velcro Hook 1"×25 yds White | finishing-velcro |
| JET1128 | Velcro Loop 1"×25 yds White | finishing-velcro |
| JET1129 | Weldable Loop 1"×27.5 yds White | finishing-velcro-weldable |
| JET1130 | Weldable Hook 1"×27.5 yds White | finishing-velcro-weldable |
| JET1131 | Velcro Loop 1/2"×25 yds White | finishing-velcro |
| JET1132 | Velcro Hook 3/4"×25 yds White | finishing-velcro |

#### T3 channel ecosystem

T3 is HONBLUE's modular framing / lit-signage / fabric SEG ecosystem. Used for backlit banners, fabric channel signs, light boxes, framed prints. The T3 family is large (~30 inventory SKUs across channel, fittings, connectors, lighting, supports) and warrants its own dedicated P3 sub-catalog when P3 is built.

| JET SKU range | Family | Description |
|---|---|---|
| JET600 / JET611 / JET620 / JET622 / JET623 / JET624 / JET630-633 / JET641 | T3 Channel + Profile + SEG / Fabric / Litebox | Core channel + profile + slot / corner / edge infill components |
| JET601 / JET602 / JET610 / JET612 / JET613 / JET614 / JET654 / JET655 / JET656 / JET657 / JET658 | T3 Fittings + Connectors + End Caps | Joinery + end caps + shelf supports |
| JET634 / JET635 / JET636 | T3 LED + Driver + M-clip | T3-integrated LED light strip + power supply + mounting clip |
| JET640 / JET642 / JET643 / JET644 / JET645 | T3 Support Clamps (Flat I / Flat T / Corner L / Flat X / Connector) | Cross-member support clamps |
| JET650 / JET651 / JET652 / JET653 / JET659 / JET660 | T3 Wheels + Feet + Studs + Bayonets | Floor-stand + mobility hardware |

**Suggested P3 schema for T3:** load-bearing rating / environment / removability / attachment surface / dimension extrusion length. Same 5-dimension hardware schema as agreed for P3 generally.

**Related substrate cross-link:** `samba-backlit` (JET1169-SBA-53 / -102) is the backlit print media that lives INSIDE T3 light boxes — substrate entry exists; hardware (the box itself) belongs in P3.

#### LED5 lighting ecosystem

LED5 is the independent LED strip lighting ecosystem (separate from T3-integrated LEDs). Used for sign cabinet illumination + channel letter + custom lit display work.

| JET SKU range | Family | Description |
|---|---|---|
| JET500 | LED5 12mm Strip RGBW 16.5' | LED-strip-light |
| JET501-507 | LED5 Connectors + Cables + Splices | LED-strip-fitting (24"/36"/79" connectors, end-to-end, 2-way L, 4-way X, 3-way T) |
| JET508 | LED5 12mm Mounting Clip IP20 | LED-strip-clip |
| JET509-510 | LED5 RGBW Controller + Plug-In Power Supply | LED-controller / LED-power-supply |
| JET511-513 | LED5 Spin Cable + Connector Splice | LED-strip-fitting |

**Suggested P3 schema for LED5:** voltage (12V / 24V) / color temp / RGBW vs single channel / IP rating / per-foot output (lumens). Sign-shop lighting selection layer.

## What's still TBD

- **Magnum Magnetics Engage Magnet Base 30 mil** (JET0151) — magnetic base substrate; sits at substrate boundary. The existing `magnetic-sheet.md` substrate likely covers this. Verify cross-link.
- **Mount Film White 1.5mil 51×150 Perm** (JET0027) — currently aliased as sub for `legacy-promount` (JET0024); confirm with SME whether to fork or keep as alias.

## Closeout

- 31 new substrate entries (Step 4) + 1 new workflow consumable (Step 5) = 32 new KB artifacts produced from inventory cross-reference.
- ~40 inventory SKUs flagged for P3 hardware catalog (sign hardware + finishing hardware + T3 channel + LED5 lighting) — captured in this routing doc; ready for P3 build.
- Validator state: 207 entries / 0 errors / 129 warnings (intentional pending stubs) / 92 info notes.

## References

- Item Inventory: `uploads/Item Inventory.xlsx`
- P-Taxo Step 4 entries: see `_sme-questions.md` § P-Taxo Step 4 update
- Development plan: `_development-plan.md` (Task #26 = P3 hardware catalog)
