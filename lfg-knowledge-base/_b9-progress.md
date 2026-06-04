# B9 Progress — COMPLETE (Specialty — Polysorb acoustic + Plasticade A-frame + photo paper)

**Status: B9 complete (2026-05-29).** 131 KB entries total (+3 from B8's 128). Validator clean: 0 errors, 33 warnings, 59 info notes (SME-review-ready), 29 unique pending stubs (unchanged from B8).

## Final shipped list

### Tier 1 renames

NONE in B9. All entries created as new substrate entries:
- `polysorb-acoustic-panel`: brand-prefixed because Polysorb is the documented HONBLUE-sourced acoustic panel brand; competitor brands (EchoPanel, Quietspace, Whisper Walls, BAUX) not in HONBLUE inventory
- `plasticade-a-frame-sign-holder`: brand-prefixed because Plasticade is the documented HONBLUE A-frame brand; defines its own product class (sign hardware vs printable substrate)
- `artist-photo-paper`: generic name because the product is a categorical eco-sol / latex paper print media; manufacturer attribution unclear (2063/2064 distributor catalog SKUs)

### NEW substrate_category vocab values

Three new `substrate_category` values introduced in B9 (validator doesn't enforce the enum so no validator error; flag for `_vocabularies.md` update):

1. **`acoustic_panel`** — per pre-B1 decision 7a; for Polysorb and future polyester-fiber / PET-felt acoustic panels (EchoPanel, Quietspace, etc. if HONBLUE expands)
2. **`sign_hardware`** — for Plasticade A-frame and future signage hardware that holds rigid sign blanks
3. **`paper_print_media`** — for Artist Photo Paper and future paper-based print media (banner papers, point-of-sale papers, fine-art papers)

Combined with B8's `floor_mat` (Jessup Matador), the vocab gap punch list now has 4 new substrate_category values to add.

### 3 NEW substrate entries

1. **`substrates/polysorb-acoustic-panel.md`** (confidence 9) — Polyester-fiber acoustic absorption panel family. Two thickness variants documented in body per meta-principle:
   - 1/2" smooth-face: NRC 0.45 / Class D / SAA 0.45 / 4 colors / 4'x8' or 5'x12'
   - 1" ironed-face: NRC 0.85 / Class A / SAA 0.82 / 8 colors / 4'x9' or 4'x10'
   Class A FSI both variants. ISO 354 / ISO 11654 / ASTM C423 tested.

2. **`substrates/plasticade-a-frame-sign-holder.md`** (confidence 9) — Plasticade A-frame / sandwich-board SIGN HARDWARE family. Three variants documented in body:
   - Signicade Deluxe (24x36): 20 lbs, 10 lbs ballast, 4 sand fill holes, hinges lock open
   - Signicade MDX (18x24): 8 lbs, 4 lbs ballast, 2 sand fill holes — compact
   - Simpo II (22x28): 10 lbs, 6 lbs max ballast, Grabber Hinges + stabilizing brace + textured feet + Sign Rider compatible
   Quick-Change slot design accepts rigid sign blanks up to 3/16" thick.

3. **`substrates/artist-photo-paper.md`** (**confidence 8**, not 9) — Eco-sol / latex photo paper. Gloss (item 2063) + Matte (item 2064) variants at 230g, 195 micron caliper (192 micron measured ASTM D645). Multi-printer compatible. Confidence 8 pending HONBLUE distributor / manufacturer attribution. SME flag: matte data sheet appears to replicate gloss values.

## Findings from B9

### 1. Polysorb 1/2" has higher LOW-FREQUENCY absorption than 1"

Inverse of intuition:

| Hz | 1/2" αp | 1" αp |
|---|---|---|
| 125 | 0.44 | 0.07 |
| 250 | 0.80 | 0.28 |
| 500 | 0.73 | 0.63 |
| 1000 | 0.99 | 0.87 |
| 2000 | 1.05 | 0.99 |
| 4000 | 1.01 | 0.98 |

The 1/2" variant has substantially higher LOW-frequency absorption (αp 0.80 at 250 Hz vs 0.28 for 1") — useful when low-frequency speech / mechanical noise control is the primary need. The 1" variant has higher absorption across the broader mid-high frequency range and a much higher single-number NRC (0.85 vs 0.45).

**Implication**: variant selection for tuned acoustic applications should be Hz-band-specific, not NRC-single-number-based. Acoustic consultant engagement recommended for tuned projects.

### 2. Plasticade is HARDWARE, not substrate

HONBLUE's role in the A-frame product class:
- **Supply the A-frame hardware** to customer (resale or stocked)
- **Produce the rigid sign blank** that goes IN the frame (printed Coroplast, foamboard, or aluminum)

The frame is a long-life capital purchase; the sign blank rotates with the customer's marketing content. Quick-Change slot design eliminates tape/screws/fasteners — Plasticade's positioning is the speed of content rotation.

Sign blank substrate paths: Coroplast 4mm (most common — `corrugated-polypropylene`), foamboard 3/16" (`foam-board`), aluminum 0.040" (`aluminum-sheet`).

### 3. Simpo II Sign Rider = real estate / open-house use case

Simpo II's Grabber Hinges + Sign Rider compatibility specifically targets real estate signage (main sign + "OPEN HOUSE" rider on top). If HONBLUE has real estate customer base, Simpo II is the variant of choice.

### 4. Artist Photo Paper manufacturer attribution unclear

The "2063 / 2064" SKU pattern suggests a LexJet-style distributor catalog SKU rather than a manufacturer part number. Confidence 8 pending Stan confirmation of HONBLUE distributor / sourcing path. Verify which distributor sources HONBLUE's Eco-Sol Artist Paper:
- LexJet (most common — 2063/2064 align with LexJet SKU numbering pattern)
- Sihl
- MagicInkjet
- FDC Films
- Image One Impact
Other

### 5. Matte (2064) data sheet appears to replicate gloss (2063) values

The Matte data sheet (2064) replicates the gloss values from the Gloss data sheet (2063) — possibly a copy-paste error in the data sheet. Verify with supplier whether matte has documented matte-specific gloss values. Flagged in entry as SME data sheet item.

### 6. Hawaii climate-controlled storage discipline is a cross-batch pattern

B9 reinforces what B8 documented (Legacy Floorguard, HB Dry Erase Film, FLEXcon 6180): HONBLUE storage room humidity discipline below 50-55% RH is a baseline requirement for media shelf-life preservation in Hawaii ambient (typically 60-85% RH). Polysorb (PET fiber moisture-sensitive) and Artist Photo Paper (1-yr @ 50% RH) both reinforce this.

### 7. Acoustic + branded environment is a HONBLUE upsell opportunity

Polysorb's graphic-wrap variant enables branded acoustic environments — printed face graphic on absorbent core. Sales opportunity: customers with sound treatment needs AND branding needs (corporate lobbies, retail flagship spaces, hospitality lobbies, conference rooms) can get both in one product. Requires HONBLUE prepress + print workflow on PET fiber face — operational SME item.

## Pending-stub punch list — no changes

29 unique pending stubs unchanged from B8. B9 didn't introduce new pending substrate references.

## Cross-reference impact

NO Tier 1 renames in B9 — NO cross-reference bulk updates needed. New entries are substrate-layer; product / industry entries will reference these in B10 and beyond.

## Workflow / labor punch list updates from B9

- **Polysorb graphic-wrap workflow** — not yet drafted; flagged for B10. Current entry uses `prepress-file-prep`, `cnc-router-fabricate`, `mount-rigid-to-substrate` as closest existing workflows.
- **Photo paper print workflow on HP Latex** — verifies HONBLUE has documented compatible workflow on `latex-print-hp-latex`; confirms with Stan / Finishing Operator on Caldera profile if applicable.
- **A-frame product class** is hardware-only; no print workflow on the frame itself. Print workflow is on the sign blank substrate (Coroplast / foamboard / aluminum).

## Substrate category vocab gap (cumulative)

Add to `_vocabularies.md` substrate_category enum:
- B8: `floor_mat` (Jessup Matador)
- B9: `acoustic_panel` (Polysorb), `sign_hardware` (Plasticade), `paper_print_media` (Artist Photo Paper)

## Validator state at B9 close

- **131 entries total** (+3 from B8's 128)
- **0 errors**
- **33 warnings** (pending stubs — unchanged from B8)
- **59 info notes** (confidence ≥8 + status draft — SME-review punch list grew from B8's 56)
- **29 unique pending stubs** (unchanged from B8)

## SME log updated

Per playbook commitment, `_sme-questions.md` updated at B9 close:
- B9 closures section above B8 closures
- Stan section gained 5 new B9 items (most critical: Artist Photo Paper distributor / manufacturer attribution)
- Install Lead section gained 4 new B9 items (Polysorb mounting + graphic wrap; A-frame Hawaii wind discipline)
- Finishing Operator section gained 3 new B9 items (photo paper print parameters; Polysorb CNC; white-ink workflow)
- Sales / Estimating section gained 3 new B9 items (intake question discipline)
- Vocab gap punch list added: `acoustic_panel` + `sign_hardware` + `paper_print_media` for `_vocabularies.md`

## Next: B10 (Wood — Baltic Birch Sveza + reference docs cleanup + workflow updates)

Final batch covers:
- Wood substrate (Baltic Birch Sveza) — closes the wood substrate entry
- Reference docs cleanup (3M MCS bulletins consolidation, Roman adhesives, etc.)
- Workflow updates (heat-set lamination, liquid-coating application, Polysorb graphic-wrap)
- Vocabularies file update for new substrate_category values from B8/B9
- Final validator state cleanup
