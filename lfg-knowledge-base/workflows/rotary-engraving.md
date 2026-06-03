---
id: rotary-engraving
display_name: Rotary Engraving (engraved metal nameplates, donor wall name strips, plaques)
workflow_category: fabricate
machine: rotary_engraver
source_type: industry_standard
confidence_score: 5
confidence_notes: |
  Rotary engraving for metal nameplates, donor wall name strips, and
  plaque work where engraved letterforms are filled with paint or left
  raw. Distinct from photopolymer (ada-tactile-fabrication) and CNC
  routing (cnc-router-fabricate) — rotary engraving uses a small rotating
  cutter to incise the substrate at modest depth (0.005-0.020 inch
  typical), often paired with paint-fill or anodized-aluminum two-tone
  effect.
  GAPS to verify:
  (1) HONBLUE in-house rotary engraver presence / make / model
  (2) HONBLUE engraving capability roster (bronze, aluminum, brass,
      stainless, acrylic edge-engraving)
  (3) HONBLUE outsource partner for engraving if not in-house
  (4) Typical donor wall name strip workflow (engrave per-name vs.
      pre-engraved insert system like Vista System)
  RECOMMEND: Dave + production manager.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (sub-batch 22 — workflow surfaced from ecommerce + donor wall use case)

aliases:
  - engraving
  - rotary engrave
  - metal engraving
  - nameplate engraving
  - donor plate engraving
  - plaque engraving
  - engrave names
  - engraved letters

compatible_substrates:
  - aluminum-sheet
  - brass-sheet  # future substrate; donor wall material
  - bronze-sheet  # future substrate; donor wall material
  - stainless-steel-sheet  # future substrate
  - acrylic-sheet  # for edge engraving / surface engraving
  - engraving-laminate  # two-color engraving plastic (Rowmark / Gravoply); future substrate

typical_throughput_band: per-character / per-name; 15-60 seconds per typical donor-strip name
setup_time_band: 20-40 min for setup (artwork conversion, depth calibration, paint-fill prep if applicable)
machine_time_basis: per_character; with paint-fill add per-name

caldera_profile: N/A (engraving runs from vector files, not RIP)

typical_applications:
  - donor-recognition-wall (named donor strips on bronze / aluminum / stainless)
  - dimensional-letters (engraved logo work on premium plaque mounting)
  - ada-signage (rotary-engraved nameplates as alternative to photopolymer for non-tactile uses)
  - flat-sign (when engraved metal nameplate is the deliverable)

complexity: standard
division: lfg
---

# Rotary Engraving (engraved metal nameplates, donor wall name strips, plaques)

## What it is [industry_standard]

Rotary engraving uses a small rotating cutter (typically diamond-drag, carbide cutter, or burnishing tool) to incise text and graphics into the surface of metal, two-color plastic (engraving laminate), or acrylic at modest depth. Engraved lines are typically 0.005-0.020 inch deep. Most engraved work is paired with paint-fill (acrylic enamel or lacquer) that contrasts the engraved letterforms against the substrate, or uses two-color engraving laminate where engraving exposes a contrasting base layer.

The workflow is distinct from:

- **`cnc-router-fabricate`** — CNC router cuts through-shapes and routes dimensional cavities; rotary engraver inscribes letterforms at shallow depth
- **`ada-tactile-fabrication`** — ADA tactile uses photopolymer or raster Braille; rotary engraving is for non-tactile decorative / identification engraving
- **Laser engraving** — laser uses focused light to mark surface; rotary uses physical cutter

Primary use cases in HONBLUE LFG scope:

- **Donor wall name strips** — engraved bronze, aluminum, or stainless name plates for capital campaign donor recognition installations
- **Nameplate engraving** — office doors, premium signage, recognition plaques
- **Engraving laminate signage** — two-color engraving plastic for facility nameplates, room IDs (non-ADA), and similar work

## When to use it [industry_standard]

- Capital-campaign donor recognition walls requiring engraved metal name strips
- Premium nameplates for office, executive, or recognition use
- Memorial / dedication plaques
- Engraved facility identification (when ADA tactile is not required)
- Premium dimensional logo work where engraving is the finish
- Two-color engraving laminate work for room ID or facility signage

## When NOT to use it [industry_standard]

- ADA tactile signage (use `ada-tactile-fabrication` — photopolymer / raster Braille)
- Dimensional letters where the letter is fabricated 3D from cut material (use `cnc-router-fabricate`)
- Printed identification (use latex / UVgel / flatbed print)
- Acrylic interior engraving where laser engraving is the spec

## Industry-standard workflow [industry_standard]

1. **Artwork prep** — vector artwork in engraving-machine-compatible format (typically CorelDRAW, Adobe Illustrator with engraving plugin, or machine-native software)
2. **Substrate setup** — mount substrate to engraving machine bed; verify flatness and clamping
3. **Cutter selection** — diamond-drag for soft metals and engraving laminate, carbide cutter for aluminum and harder metals, burnishing for some anodized finishes
4. **Depth calibration** — set engraving depth (0.005-0.020 inch typical)
5. **Run engrave** — machine traces vector paths at set depth
6. **Paint-fill (if applicable)** — apply acrylic enamel or lacquer paint into engraved cuts; wipe surface clean leaving paint in cuts
7. **Final cleanup and inspection** — solvent wipe, visual QC

For donor wall name strips, the workflow runs per-name: each name engraved individually, paint-filled, mounted into the wall structure as a replaceable strip.

## HONBLUE sequence and standards [honblue_standard]

*(SME-review layer — Dave + production manager.)*

CRITICAL items needed from SME:

- HONBLUE rotary engraver: present in shop or outsourced?
- If in-house: machine make/model (Trotec, Vision, Roland Metaza, Gravograph typical), workable area, substrate capabilities
- If outsourced: partner identification, turnaround, file-handoff protocol
- Substrate engraving roster: which metals HONBLUE engraves (bronze, aluminum, stainless, brass), which are outsourced
- Donor wall name-strip workflow standards: per-name engraving cadence, paint-fill standards, mounting integration

## Gotchas and field reality [industry_standard]

- **Substrate hardness affects cutter selection** — wrong cutter on hard metal damages cutter or substrate
- **Anodized aluminum two-tone** — engraving through the anodized layer exposes raw aluminum below; depth and cutter choice control the visual effect
- **Paint-fill cleanup** — over-application leaves paint on substrate surface; wipe technique and solvent matter for clean result
- **Late name additions on donor walls** — donor walls are often designed with provision for future name strips; the engraving workflow must accommodate adding new strips that match the original engraving style and depth
- **Color match on paint-fill across batches** — when engraving runs over time (years for donor walls), the paint fill must color-match the original; track paint specification
- **Substrate sourcing for donor walls** — bronze, brass, stainless name strip stock has long lead times from specialty suppliers; plan inventory

## Prerequisites [industry_standard]

- Vector artwork in engraving-machine format
- Substrate clamping and alignment capability
- Appropriate cutter for the substrate
- Paint-fill capability if specified (acrylic enamel, lacquer, or specialty paint matched to substrate)

## Tools and consumables [industry_standard]

- Rotary engraving machine (in-house) OR outsource partner
- Cutter inventory (diamond-drag, carbide, burnishing) for different substrates
- Paint-fill stock (acrylic enamel, lacquer, color-matched per project)
- Solvent for cleanup
- Substrate clamping fixtures

## Safety and compliance [industry_standard]

- Cutter speed and chip ejection — eye protection during engraving
- Paint-fill solvents — adequate ventilation
- Substrate edge handling — engraved metal has sharp edges

## Related entries

- Workflows adjacent:
  - `cnc-router-fabricate` — when the engraving is dimensional cut rather than surface incision
  - `ada-tactile-fabrication` — when the engraving requires ADA tactile Braille / characters
- Products that consume this workflow:
  - Donor wall installations (composes into `dimensional-letters` and `flat-sign` for donor wall builds; see use-cases/donor-recognition-wall)
- Substrates compatible:
  - `aluminum-sheet`
  - Future substrates: brass, bronze, stainless, engraving laminate

## Notes and history

Added in sub-batch 22 as a workflow surfaced from the ecommerce survey and the donor-recognition-wall use case. Donor walls are HONBLUE's clearest application for rotary engraving — capital-campaign-tied installations with engraved name strips on bronze or aluminum.

**Action items:**

1. Confirm HONBLUE in-house engraving capability or outsource partner
2. Document engraver equipment and substrate roster
3. Document donor wall name-strip standard workflow
4. Add bronze, brass, stainless substrate entries if HONBLUE inventories them
5. Develop pricing approach for per-name engraving (per-character vs. per-name vs. per-batch)
