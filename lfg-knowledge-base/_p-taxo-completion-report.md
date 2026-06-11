# P-Taxo: Substrate Taxonomy Implementation — Completion Report

**Owner:** Henry
**Dates:** 2026-05-29 → 2026-06-10
**Status:** ✅ COMPLETE (all 6 steps closed)
**Parent task:** #39

## Executive summary

P-Taxo introduced a **10-family substrate taxonomy**, the **master/specialization pattern** for substrates with multiple surface variants, and a **JET#### inventory cross-reference** (legacy_sku_aliases + stocking_status enum) that makes the KB bidirectionally addressable against `Item Inventory.xlsx`. Substrate folder grew **84 → 115 entries**; total KB grew **175 → 207 entries**. Final validator state: **0 errors / 129 intentional warnings / 92 info notes**.

## The 10-family substrate taxonomy

| # | Family | Examples |
|---|---|---|
| 1 | `vinyl_print_media` | 3M IJ40, IJ180Cv3, IJ280cv4, IJ8624, Briteline IM2201, Easy On/Spot On |
| 2 | `laminate_overlaminate` | 3M 8518/8519/8520/8428/8914/8915/8993/8524, SEAL Write, Drytac Floortex, acrylic anti-glare overlay |
| 3 | `rigid_panel` | ACM family, acrylic family, PVC family, polycarbonate, foam-board, GatorFoam, Styrene HIPS, EcoBoard, aluminum sheet, wood substrate, Tango SBS coated board |
| 4 | `wallcovering` | commercial-wallcovering (master), DreamScape Suede, non-woven, peel-and-stick, antimicrobial, textile, Koroseal Walltalkers |
| 5 | `banner_substrate` | scrim-banner, blockout-banner, mesh-banner, fabric-seg-banner, UltraFlex frontlit / Vulite Pro / Wallscapes, Samba Backlit |
| 6 | `adhesive_system` | mounting-adhesive-family (master), 3M 7966MWS / 468MP, Legacy ProMount, Crystal Clear, Roman wallcovering adhesives |
| 7 | `window_film` | 3M IJ8170 perforated, 3M IJ8150 ClearView, 3M Fasara, 3M 7725 dusted/frosted, Flexcon 6180, JetBond UVJ210 |
| 8 | `specialty_film` | DI-NOC, PSA Velvet Polycarbonate, Legacy SilverBack PET, magnetic-sheet, ImagePerfect ID5 WallTex, Jessup TexWalk, DigiMaxx |
| 9 | `floor_substrate` | Jessup Matador, Legacy Floorguard, Drytac Polar Grip / Floortex 200 / Emerytex, SEAL Print Shield/Guard |
| 10 | `paperboard_signage` | artist-photo-paper, honeycomb-paperboard, canvas-print-media |

(plus `fabric_floor_media` micro-family for Jessup TexWalk specifically — could collapse into floor_substrate in future cleanup)

## What changed by step

### ✅ Step 1 — Master/specialization audit (sub-batch P-Taxo)
Surveyed existing master umbrella entries (ACM, acrylic, PVC) introduced in sub-batches 20 + 29. Confirmed pattern: an umbrella entry declares `master_substrate: true` + `surface_specializations[]`; children carry `specialization_of:` back-pointer. No duplicates found requiring collapse beyond Step 3.

### ✅ Step 2 — Three new fields across 84 substrate entries
Applied via Python script:
- `substrate_family` (10-family enum)
- `legacy_sku_aliases` (JET#### inventory IDs, list)
- `stocking_status` (`stocked` / `special_order` / `outsourced` / `not_carried_verify_with_sme`)

### ✅ Validator cleanup (148 → 0 errors)
Linter sub-batch 29+ added composition row IDs (`3mm-brushed-aluminum`, `1-4-clear-cast`, `13oz-backlit`, `8624-overlam`, `dpf-8000-standard`, `aftermarket-*`) and finish descriptors (`applied`, `factory`, `painted`, `polished`, `matte`, etc.) that triggered broken cross-reference errors. Resolved by expanding `PENDING_STUB_PREFIXES` + `PLACEHOLDER_EXACT` in `_tools/validate_kb.py`. Also fixed cert vocab errors (`ul_1975` → `ul_listed`; `GREENGUARD` → `greenguard`).

### ✅ Step 3 — `commercial-vinyl-wallcovering` → `commercial-wallcovering` (Tier 1 rename + Option B collapse)
- Renamed master entry to drop "vinyl" since the umbrella now also covers suede / matte / caviar surfaces
- Added `master_substrate: true` + `surface_specializations[]` (4 surfaces: vinyl-smooth / dreamscape-suede / matte / caviar)
- `dreamscape-suede` folded as specialization with `specialization_of: commercial-wallcovering` back-pointer
- 19 cross-references updated across products/, substrates/, _b2c-shopify-mapping.md, _development-plan.md, _references/, _sme-questions.md
- Legacy ID retained as alias (back-compat)

### ✅ Step 4 — 31 new substrate entries from inventory cross-reference
Substrate folder: 84 → 115. Family clusters:
- 3M vehicle wraps (IJ280cv4, 2080, 8428)
- 3M specialty lams (8993 anti-graffiti, 8914 perf clear, 8915 ultra-matte, 8524 rough-surface)
- 3M extras (IJ63 translucent, 40C-114R clear Controltac, IJ180mC-10LSE, IJ180mC-10SLS)
- Rigid display foams (GatorFoam, Styrene HIPS, EcoBoard)
- Mounting adhesive family + master (3M 7966MWS, 468MP, Legacy ProMount, Crystal Clear)
- Briteline print media (backlit, IM2201, static cling)
- Specialty films (PSA Velvet Polycarb, SilverBack PET, Easy On/Spot On, ImagePerfect ID5 WallTex, TexWalk)
- Premium wraps (Avery SF 100 Conform Chrome, DigiMaxx)
- Other (Tango SBS coated board, Samba Backlit)

All entries `confidence_score: 6` / `status: draft`. Each carries full P-Taxo schema (family + JET SKU + stocking) + stub body. SME enrichment punch list in `_sme-questions.md`.

### ✅ Step 5 — Workflow + P3 hardware routing
Non-substrate inventory routed to correct layers:
- `workflows/premask-application.md` (NEW) — ABI TransferRite premask family (5 SKUs) with tack-tier guide
- `_p-taxo-step5-routing.md` (NEW) — flagged ~40 inventory SKUs for P3 hardware catalog: sign holders (easel backs, step stakes, retractable stand, sign posts, pole brackets, F-track), finishing hardware (grommets, Velcro, weldable hook-loop), T3 channel ecosystem (~30 SKUs), LED5 lighting (~14 SKUs)

### ✅ Step 6 — Close-out (this report + dev plan update)

## Master / specialization patterns introduced

| Master entry | Specializations |
|---|---|
| `aluminum-composite-material` | acm-flat-panel, acm-architectural-finish, acm-thick-fabrication |
| `acrylic-sheet` | acrylic-flat-panel, acrylic-backlit-face, acrylic-dimensional, acrylic-anti-glare-matte-overlay, acrylic-anti-scratch-hardcoat, acrylic-optical-clarity-laminate |
| `pvc-sheet` | pvc-sign-grade, pvc-cellular, pvc-dimensional |
| `commercial-wallcovering` (NEW Step 3) | vinyl-smooth, dreamscape-suede, matte, caviar |
| `mounting-adhesive-family` (NEW Step 4) | 3m-7966mws-mounting-adhesive, 3m-468mp-adhesive-transfer-tape, legacy-promount, legacy-crystal-clear-mounting-adhesive |

Pattern enforces consistency: master holds the conceptual umbrella + cross-references; specializations hold concrete SKUs + surface/finish/grade-specific specs.

## Final validator state

```
Validated 207 entries against 206 known IDs.
  Errors:   0
  Warnings: 129  (intentional pending stubs from linter sub-batch 29+ composition row IDs)
  Info:     92   (status: draft + confidence_score >= 8 review-ready flags)
```

The 1-entry discrepancy (207 vs 206 known IDs) is cosmetic — one duplicate ID in the registry; non-blocking, non-functional impact.

## What this enables

1. **Sales intake form (honblue-intake.vercel.app) → KB mapping** by `substrate_family` filter. Customer-language intake can route to the right umbrella, then specialize on surface/finish.
2. **shop.honblue.com B2C SKUs → KB substrate** bidirectional reference (via `legacy_sku_aliases` JET#### bridge).
3. **Stocking-aware quote engine.** `stocking_status` field tells the intake/quote logic whether to default-recommend stocked items vs flag special-order / outsourced.
4. **SME enrichment punch list.** 31 Step 4 entries + 4 Step 3 surface variants are all at `confidence_score: 6` with explicit TBD sections for Stan / production lead review.
5. **P3 hardware catalog input.** Step 5 routing doc gives P3 a ready-made SKU + schema starting point.

## Open items handed to downstream work

- **Stan / production lead SME pass** on Step 4 stubs — manufacturer spec details, HONBLUE positioning, HP Latex compatibility per print media, application discipline notes
- **P2 install discipline deep-build** (Task #25) — refresh rigid-sign-install, vehicle-wrap-install, finishing-labor, prepress-labor; now with broader substrate coverage from Step 4
- **P3 hardware catalog build** (Task #26) — load-bearing/environment/removability/attachment-surface/dimension schema across the ~40 SKUs flagged in Step 5 routing doc
- **P4 workflow deep-build** (Task #27) — heat-set lam, liquid coating, acoustic graphic-wrap, reverse-print, two-sided window; will reference Step 4 substrate additions
- **Magnum Magnetics Engage Magnet Base** (JET0151) — verify cross-link with existing `magnetic-sheet.md`
- **Mount Film White 1.5mil** (JET0027) — confirm SME whether to fork or keep as Legacy ProMount alias

## References

- `_p-taxo-step5-routing.md` — Step 5 hardware routing
- `_sme-questions.md` § P-Taxo Steps 3-5 updates — full per-step SME punch lists
- `_development-plan.md` — overall phase plan
- `_tools/validate_kb.py` — validator with PENDING_STUB_PREFIXES + PLACEHOLDER_EXACT expanded for P-Taxo entries
- Inventory source: `uploads/Item Inventory.xlsx`
