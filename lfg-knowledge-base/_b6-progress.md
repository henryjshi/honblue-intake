# B6 Progress — COMPLETE (Banners — UltraFlex family + 2037 + Arlon DPF 8000)

**Status: B6 complete (2026-05-29).** 113 KB entries total (+1 net: added `arlon-dpf-8000`; renamed `13oz-scrim-banner` and `18oz-blockout-banner`). Validator clean: 0 errors, 33 warnings (down from 38), 29 pending stubs (down from 34).

## Final shipped list

### Tier 1 renames

1. **`substrates/18oz-blockout-banner.md` → `substrates/blockout-banner.md`**
   - Weight (15/18 oz scrim, 8-mil polypropylene) becomes body-level variant per pick 4b
   - UltraBlockout Pro 15oz, Legacy 2037 Polypropylene, Duratex 18oz, Greenstar DB18B all folded as aliases
   - Bulk sed updated every cross-reference

2. **`substrates/13oz-scrim-banner.md` → `substrates/scrim-banner.md`**
   - Weight (7/8/10/13/15 oz) becomes body-level variant
   - **Full UltraFlex front-lit catalog folded as aliases:** Ultima Pro FL / Ultima Supreme-R FL / Normandy Pro FL / Normandy Eclipse FL / JetFlex FL / ProFlex FL / SuperPrint Smooth Banner FL / UltraBanner FL / BillBoard Plus Eclipse FL / SuperPrint Economy FL / SuperPrint Economy Eclipse FL / Vulite Pro BL
   - Bulk sed updated every cross-reference

### Updates (existing entries promoted)

3. **`substrates/blockout-banner.md`** (7 → 9) — Authored from Ultraflex UltraBlockout Banner Pro 15 oz TDS (06/2019) + Legacy 8-mil Satin Polypropylene Blockout Banner datasheet. Full spec tables (tensile, tear, flame resistance, RF weldable, widths, ink compatibility). Decision matrix in substitute_notes: 15oz PVC-scrim / 18oz PVC-scrim / 8-mil polypropylene = three distinct chemistry tiers.

4. **`substrates/scrim-banner.md`** (7 → 9) — Authored from UltraFlex Ultima Pro FL 13 oz TDS + Vulite Pro BL 15 oz TDS + Front-lit Banner Material catalog. Full spec data for Ultima Pro (440 g/m², 1100x1100 dtex, NFPA701/Title 19/CSFM, HP Latex certified) and Vulite Pro (510 g/m² backlit substrate with flow-mark-free print surface). Decision matrix by weight: 7-8oz / 10oz / 13oz / 15oz.

5. **`substrates/mesh-banner.md`** (7 → 9) — Authored from UltraFlex Strip Mesh Pro LTX TDS (08/2016) + Strip Mesh Plus TDS (7/2015). **Critical operational fact**: BOTH products have a strippable PVC backer that creates an air-tight print surface during printing (prevents ink spray-through; allows vacuum-equipped printers to hold material flat). Backer removed AFTER printing. Decision: Strip Mesh Pro LTX (9 oz / 25% air-flow / higher tensile) vs Strip Mesh Plus (8 oz / 37% air-flow / lighter) is driven by wind exposure.

### Stub → Full

6. **`substrates/arlon-dpf-8000.md`** NEW (confidence 9) — Arlon DPF 8000 Vinyl Film Product Information Bulletin (Effective 12/13) + Avery DPF 8000 White Vinyl Film PIB. The bulletins are spec-identical (Avery PIB references "applied according to Arlon recommendations" — Arlon is the originator). RESOLVES TWO PENDING STUBS simultaneously: `arlon-dpf-8000` AND `avery-dpf-8000` (the latter folded as alias on this entry).

   **DPF 8000 is the hard-to-stick-surface solution** — 3.5-mil PVC with aggressive permanent adhesive for masonry (brick / concrete / stucco — 6-MONTH vertical caveat), low-energy plastics (PE / PP / ABS / polyurethane), slightly textured surfaces, and cold-temperature application (down to 30°F).

   **Critical caveats documented:**
   - 7-year general outdoor durability DROPS to **6 months on vertical masonry** — important customer expectation-setting
   - NOT MCS-eligible — substituting from 3M MCS chain to DPF 8000 drops out of MCS warranty entirely
   - Aggressive permanent adhesive = substrate damage risk on removal

## Pending-stub punch list — cleared in B6

| Pending stub | Resolution |
|---|---|
| `4star-13oz-banner` | folded as alias on `scrim-banner` |
| `greenstar-db18b` | folded as alias on `blockout-banner` |
| `duratex-18oz-blockout` | folded as alias on `blockout-banner` |
| `ultraflex-18oz-blockout` | folded as alias on `blockout-banner` (UltraBlockout Pro is the spec-aligned entry) |
| `ultraflex-jetflex-13oz` | folded as alias on `scrim-banner` (JetFlex FL is part of the UltraFlex front-lit catalog) |
| `arlon-dpf-8000` | promoted to full entry |
| `avery-dpf-8000` | folded as alias on `arlon-dpf-8000` |

Validator's `PENDING_STUB_PREFIXES` list updated. Net: 7 stubs cleared (34 → 27 then +2 add from new authoring = 29 net).

## Findings from B6

1. **UltraFlex dominates the banner spec sheets in HONBLUE's folder.** Every banner-category PDF I extracted is UltraFlex Systems Inc. (Randolph NJ / Riverview FL / Tampa FL). Strong signal that UltraFlex is HONBLUE's primary banner supplier — but Stan needs to confirm. If accurate, HONBLUE pricing and lead times should reflect that single-supplier relationship.

2. **The UltraFlex sub-brand naming is a price/quality ladder, not random.** Normandy Pro FL (1000x1000 high-tenacity yarn — "strongest 13oz on market"), JetFlex FL (same face film as Normandy Pro at 30-80" widths; called Normandy Pro at 98"+), ProFlex FL ("economical alternative to JetFlex and Normandy") — these are intentional product-line tiers. Sales/customer-facing collateral should reflect the ladder.

3. **Vulite Pro BL is a separate category** — 15oz BACKLIT banner with flow-mark-free print surface. Folded as alias on `scrim-banner` but functionally it's a backlit-specific substrate (similar relationship as 3M 3635 Light Management Film has to standard backlit signage construction). May warrant its own entry in the future if HONBLUE's illuminated-banner customer base is substantial.

4. **DPF 8000 is the right answer to a specific customer problem** — "we want to put a banner on brick / concrete / stucco." Standard banner vinyl won't bond; DPF 8000 will. The 6-month vertical masonry caveat is the critical disclosure — customer must understand they're getting a 6-month service life on masonry, not 7-year.

5. **Both UltraFlex Strip Mesh products require post-print backer removal.** Operationally significant: HONBLUE's banner finishing workflow must account for the backer-strip step before mesh banner installation. May not be obvious to a new operator.

## Cross-reference impact

The bulk sed pass updated cross-refs from `18oz-blockout-banner` → `blockout-banner` and `13oz-scrim-banner` → `scrim-banner` across substrates / products / workflows / labor folders. Banner cross-refs are common (banner products, banner-vinyl product entry, install-fulfillment-oahu, neighbor-island-freight, will-call-oahu all reference banners). No errors after the pass.

## Deferred from B6

- **UltraFlex Wallscapes** — not a banner; it's a wallcovering install spec. Deferred to B7 (Wallcovering) where it'll fold as alias on `commercial-vinyl-wallcovering` (the planned rename target).
- **Vulite Pro as its own entry** — currently folded as alias on `scrim-banner`. If HONBLUE has a substantial illuminated-banner / light-box customer base, may warrant its own entry. Deferred for SME input.
- **UltraFlex MillerWeldmaster specs** — banner welding equipment (banner finishing reference). Referenced from `scrim-banner` source documents but not fully integrated into `finishing-labor` workflow. Flagged for B10 (workflow updates).

## Validator state at B6 close

- **113 entries total** (+2: arlon-dpf-8000 NEW, scrim-banner + blockout-banner renamed — net +1; mesh-banner updated in place)
- **0 errors**
- **33 warnings** (pending stubs, down from 38)
- **38 info notes** (confidence ≥8 + status draft — SME-review punch list now stands at 38)
- **29 unique pending stubs** (down from 34)

## SME log updated

Per the playbook commitment, `_sme-questions.md` updated at B6 close:
- B6 closures section at top (above B5 closures)
- Stan's section gained 7 new B6 items (banner supplier, scrim sub-brand stocking, blockout weight/chemistry, mesh airflow tier, Vulite Pro backlit, DPF 8000 stocking, banner finishing capability)
- Last-updated marker bumped to B6

## Next: B7 (Wallcovering — `type-ii-vinyl-wallcovering` → `commercial-vinyl-wallcovering` rename per playbook + Dreamscape + Terralon + Koroseal + InVinci Shanghai Grass + UltraFlex Wallscapes)
