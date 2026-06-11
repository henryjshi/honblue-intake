---
id: premask-application
display_name: Premask / Application Tape Application (transfer-tape workflow consumable family)
workflow_category: install_prep
machine: hand-application (no dedicated machine)
source_type: industry_standard
confidence_score: 6
confidence_notes: |
  Authored 2026-06-10 in P-Taxo Step 5 to capture the premask / application-tape family at
  the workflow consumable layer (NOT a substrate). Premask is the transfer medium that
  holds cut vinyl graphics during installation — it's consumed during transfer + discarded.
  Belongs at the workflow layer because: (1) it isn't part of the finished product,
  (2) tack tier (low / medium / high) is selected per substrate + application surface,
  (3) it interfaces with the install labor entries (wall-window-graphic-install,
  vehicle-wrap-install).
  HONBLUE Item Inventory carries the ABI TransferRite family — SKUs documented below.
  GAPS pending SME enrichment (Stan / install lead):
  (1) HONBLUE tack-tier selection guide per substrate (which premask for which vinyl)
  (2) Hawaii humidity adjustment for application tape adhesion
  (3) Wet-vs-dry application method per HONBLUE standard
status: draft
last_verified: 2026-06-10
last_verified_by: Henry (P-Taxo Step 5 — workflow layer routing of inventory consumables)

runs_substrates:
  - 3m-ij35
  - 3m-ij40
  - 3m-ij180cv3
  - 3m-ij280cv4
  - briteline-im2201-calendered-matte-vinyl
  - easy-on-spot-on-repositionable

not_for_substrates:
  - commercial-wallcovering
  - blockout-banner
  - scrim-banner

typical_input:
  - cut vinyl graphic on liner (post-zund-contour-cut)
  - matched premask tack tier per substrate + surface

typical_output:
  - graphic transferred to premask
  - liner removed
  - ready for surface install

complexity: standard
division: lfg

# ===== Workflow consumable inventory cross-reference (P-Taxo Step 5) =====
consumable_family: premask_transfer_tape
inventory_skus:
  - id: JET1170
    sku_name: ABI TransferRite 510U AirMask 54"x300'
    tack_tier: medium
    notes: "Standard medium-tack premask"
  - id: JET1171-48
    sku_name: ABI TransferRite 582U Paper 48"x300'
    tack_tier: low
    notes: "Paper premask, low tack"
  - id: JET1172-48
    sku_name: ABI TransferRite 1310 GRID Clear 48"x300'
    tack_tier: medium
    notes: "Clear grid (alignment guide) premask"
  - id: JET1175-48
    sku_name: ABI TransferRite 592U Premask Etched 48"x300'
    tack_tier: high
    notes: "High-tack premask for etched glass / textured surfaces"
  - id: JET1176-24
    sku_name: ABI TransferRite 794U Paper Premask 24"x300'
    tack_tier: medium
    notes: "Etched glass mask"
---

# Premask / Application Tape

Workflow consumable. Premask (also "transfer tape" / "application tape") is the temporary carrier film that holds cut vinyl graphics during transfer from liner → premask → final substrate surface. It is **consumed during the install workflow** — not part of the finished assembly — and the tack tier is selected to match the vinyl + application surface.

## When to use [industry_standard]

- Post-`zund-contour-cut` cut-vinyl graphics need to be transferred to a wall, window, vehicle, or rigid sign — premask is the carrier.
- Letter-style cut graphics (multi-element layouts) need to retain spacing during transfer.
- Anywhere the install workflow involves "weed → mask → transfer → squeegee → remove premask".

## Tack tier selection [industry_standard]

- **Low tack** (ABI 582U, 794U) — for delicate / small / fragile graphics; doesn't lift vinyl off the liner before transfer.
- **Medium tack** (ABI 510U AirMask, 1310 GRID Clear) — default for most calendered + cast vinyl applications on standard surfaces.
- **High tack** (ABI 592U Etched) — for textured / etched glass / rough surfaces where vinyl release from premask is the failure mode.

## HONBLUE inventory [honblue_standard]

Stocked premask SKUs (see frontmatter `inventory_skus[]`):

- JET1170 — ABI 510U AirMask 54"×300' (medium)
- JET1171-48 — ABI 582U Paper 48"×300' (low)
- JET1172-48 — ABI 1310 GRID Clear 48"×300' (medium)
- JET1175-48 — ABI 592U Etched 48"×300' (high)
- JET1176-24 — ABI 794U Paper 24"×300' (medium)

## Related entries

- Upstream: `zund-contour-cut`, `latex-print-hp-latex`
- Downstream (install labor): `wall-window-graphic-install`, `vehicle-wrap-install`
- Substrates this applies TO (via `runs_substrates`): 3M vinyl print films + Briteline IM2201 + Easy On/Spot On family

## Notes and history

Authored 2026-06-10 in P-Taxo Step 5 — workflow layer routing of inventory consumables. Premask family lives at workflow layer (not substrate layer) per LFG-expert classification: it's the transfer medium, not the deliverable.
