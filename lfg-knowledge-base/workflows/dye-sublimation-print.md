---
id: dye-sublimation-print
display_name: Dye-Sublimation Print (heat-transfer print onto polyester fabric for SEG)
workflow_category: print
machine: dye_sub_printer
source_type: industry_standard
confidence_score: 5
confidence_notes: |
  Dye-sublimation printing for polyester / poly-blend fabric — the standard
  workflow for SEG (silicone-edge graphic) fabric banners and trade-show
  fabric. Distinct from latex / UVgel / flatbed: dye-sub uses heat to
  transfer disperse dyes from transfer paper (or directly) into polyester
  fibers, producing a soft-hand, wash-stable, deep-color image embedded in
  the fabric rather than printed on top.
  CRITICAL SME GAP: HONBLUE in-house vs. outsourced status for dye-sub is
  not confirmed. Banner-fabric product has carried `production_mode: TBD`
  for this reason. Two paths:
  (1) In-house: requires dye-sub printer + heat press / calender + transfer
      paper inventory. Confirm equipment if present.
  (2) Outsourced: HONBLUE specifies and finishes; production by partner
      (Indy Imaging, Fabric Sign Guys, or similar mainland trade printer).
  This entry exists to make the workflow visible in the schema. SME review
  resolves in-house / outsource path and updates confidence to 7.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (sub-batch 22 — workflow surfaced from ecommerce survey)

aliases:
  - dye sublimation
  - dye sub print
  - sublimation print
  - dye-sub
  - sublimation
  - fabric print
  - SEG fabric print
  - heat transfer print

compatible_substrates:
  - fabric-seg-banner
  # other polyester / poly-blend fabric substrates as added

typical_throughput_band: TBD — depends on in-house vs. outsourced path
setup_time_band: 30-60 min for new file / new fabric (transfer paper print + calibration)
machine_time_basis: per_sqft for transfer; per_minute for heat press cycle

caldera_profile: TBD (SME — profile name if in-house)

typical_applications:
  - banner-fabric (SEG step-and-repeat backdrops, hospitality fabric environmental, trade show fabric panels)
  - tradeshow-display (fabric pop-up booth components)
  - step-and-repeat-backdrop (SEG fabric step-and-repeat)

complexity: standard
division: lfg
---

# Dye-Sublimation Print (heat-transfer print onto polyester fabric for SEG)

## What it is [industry_standard]

Dye-sublimation printing transfers disperse dyes from transfer paper (or directly) into polyester or poly-blend fabric via heat and pressure. The dyes sublimate (gas-phase) and bond to the polyester fiber, producing a soft-hand image that is part of the fabric rather than a coating on top. Result: vibrant deep colors, wash-stable, no surface to crack or peel, ideal for SEG (silicone-edge graphic) fabric installations.

Distinct from latex / UVgel / flatbed print in three structural ways:

1. **Substrate must be polyester or poly-blend** — natural fibers (cotton, linen) don't accept dye-sub
2. **Heat is the binding mechanism** — no curing required; the dye is the fabric
3. **Soft-hand result** — no ink film on the surface; fabric retains its drape and feel

Industry-standard workflow for SEG fabric banners, hospitality interior fabric, trade-show fabric panels, fabric tablecloths, and other applications where fabric drape and soft-hand matter.

## When to use it [industry_standard]

- SEG (silicone-edge graphic) banner production — primary use case
- Trade-show fabric pop-up booths and modular fabric panels
- Step-and-repeat backdrops on premium fabric (vs. vinyl)
- Hospitality interior fabric environmental graphics (lobby, ballroom, premium F&B)
- Event tablecloths and event fabric signage
- Soft-signage applications where fabric drape and weight matter

## What it does NOT do [industry_standard]

- Print on non-polyester substrates (vinyl, paper, rigid) — use latex / UVgel / flatbed instead
- Print on naturally colored or pre-dyed fabric — sublimation requires white polyester base
- Outdoor permanent applications — dye-sub fabric typically rated 1-3 years outdoor; latex on vinyl banner outperforms for outdoor permanent
- Substrates with low polyester content (less than ~65% poly typically) — dye uptake degrades

## Industry-standard workflow [industry_standard]

Two production paths in industry practice:

### Path 1: Transfer-paper dye-sub

1. **File prep** — color managed via Caldera or equivalent RIP
2. **Transfer paper print** — pigment-dye inks printed in mirror image onto transfer paper
3. **Calender / heat press** — transfer paper + fabric run through heat press (typically 380-420°F, dwell ~30-60 sec); dye sublimates into fabric
4. **Cooling and inspection** — fabric cools; visual QC for color match and defects
5. **Trim and finish** — SEG-edge sewn finish, hem, or other fabric finishing (see `finishing-labor` fabric sub-modes)

### Path 2: Direct dye-sub (less common; specialty)

1. File prep
2. Direct print to fabric (specialty printer)
3. Heat fix in calender / heat press
4. Trim and finish

Most trade printers use Path 1 (transfer paper); direct dye-sub printers exist but are less common.

## HONBLUE sequence and standards [honblue_standard]

*(SME-review layer — Stan + production manager. CRITICAL GAP.)*

CRITICAL items needed from SME:

- HONBLUE in-house vs. outsourced status for dye-sub (the long-standing TBD on `banner-fabric` product)
- If in-house: equipment make/model, dye-sub printer details, heat press / calender specs, throughput band
- If outsourced: partner identification (Indy Imaging, Fabric Sign Guys, mainland trade printer alternatives), turnaround standards, file-handoff protocol, finishing-on-HONBLUE-side vs. partner-side scope
- Caldera profile names (if in-house) or partner RIP / ICC profile (if outsourced)
- Customer-facing lead time band

## Gotchas and field reality [industry_standard]

- **Polyester content matters** — sublimation requires 65%+ polyester content typically; lower polyester content shows muddy / faded color
- **White base** — fabric must be white to accept color accurately; pre-dyed fabric cannot be sublimated
- **Color shift on heat** — colors may shift slightly between transfer paper preview and final fabric; profile must compensate
- **Press marks** — improper heat press technique leaves visible press lines; calender vs. flat press technique differs
- **Fabric ghosting** — improper transfer-paper alignment or insufficient pressure produces shadow image
- **SEG silicone edge** — must be sewn correctly into fabric edge for SEG frame fit; mis-sized fabric won't tension correctly in frame
- **Wash stability** — dye-sub is wash-stable but customer expectations vary; some hospitality F&B fabric requires laundering durability beyond standard sublimation

## Prerequisites [industry_standard]

- Polyester or poly-blend fabric (white base, 65%+ polyester)
- File prepared at fabric-print color-managed profile (dye-sub profile differs from latex/UV profiles)
- Heat press or calender equipment (in-house) OR partner relationship (outsourced)
- SEG-edge sewing capability or outsource partner (see `finishing-labor` fabric sewn sub-mode)

## Tools and consumables [industry_standard]

- Dye-sub printer (in-house path) — Mimaki TS / Roland Texart / Mutoh dye-sub / Epson F-series typical
- Heat press or calender — flatbed press for sheet work, calender for roll work
- Transfer paper — sublimation transfer paper inventory
- Dye-sub inks — pigment-sublimation ink family
- Polyester fabric inventory or per-job sourcing
- SEG silicone edge tape (for SEG products)

## Safety and compliance [industry_standard]

- High-temperature equipment (380-420°F) — burn risk on heat press surface
- Dye fumes during sublimation — adequate ventilation; some shops use enclosed press cabinet
- Transfer paper waste handling — paper with residual dye

## Related entries

- Substrate: `fabric-seg-banner`
- Workflows downstream: `finishing-labor` (fabric sewn finishing sub-mode for SEG edge, pole pocket, hemming)
- Products that consume this workflow: `banner-fabric`, `step-and-repeat-backdrop`, `tradeshow-display` (fabric variants), `t3versaframe` (when paired with SEG fabric inserts)

## Notes and history

Added in sub-batch 22 to surface the dye-sub workflow that was previously implicit / TBD. The in-house vs. outsourced status remains a long-standing SME gap flagged on `banner-fabric` since Phase 1A. This entry exists to make the workflow visible in the schema so downstream consumers (intake UI, estimator) can route fabric work without guessing whether HONBLUE produces or outsources.

**Action items:**

1. **CRITICAL** — Confirm HONBLUE in-house vs. outsourced status for dye-sub. Updates this entry, banner-fabric product, and any other fabric-dependent compositions.
2. If in-house: document equipment, Caldera profile, throughput, typical lead time
3. If outsourced: document partner, turnaround SLA, file-handoff protocol
4. Document SEG-edge sewing capability (in-house vs. outsourced)
5. Update `banner-fabric` product `production_mode` field once resolved
