# P1-2 Progress — COMPLETE (Products refresh batch 2 — combined A + B family)

**Status: P1-2 complete (2026-05-29).** 131 KB entries total (no new substrate entries — products refresh). Validator clean: **0 errors, 33 warnings, 71 info notes (+8 from P1-1's 63 — 8 newly refreshed products now visible at confidence 8).**

**Scope:** 8 products from two families — vehicle + building + construction (A) and rigid signage (B) — refreshed to match B1-B9 substrate truth.

## Refreshed entries

### A-family (4 entries)

**1. `products/fleet-wrap.md` (7 → 8)**
- Added 3M 1080 color-change wrap composition (catalog-selected solid-color wrap; not printed)
- Added 3M 680CR engineer-grade reflective composition (emergency / utility / commercial vehicle nighttime conspicuity)
- Populated 8 legal_implications + 3 value_props axes
- Substrate refs: 3m-ij180cv3, 3m-envision-lx480mc, 3m-ij180mc-10ur, 3m-1080, 3m-680cr, 3m-primer-94, 3m-8519-laminate (all resolve)

**2. `products/vehicle-decal.md` (7 → 8)**
- Cut Vinyl Lettering refreshed — explicit 3m-7125 / 3m-7725 / 3m-ij40 substrate refs (was placeholder for "Scotchcal Series 50/100")
- Magnetic Vehicle Sign now references magnetic-sheet substrate (was placeholder)
- Populated 6 legal_implications + 3 value_props axes

**3. `products/building-wrap.md` (7 → 8)**
- Substrate refs (mesh-banner, scrim-banner) confirmed clean
- Populated 9 legal_implications (permits + wind-load engineering + mesh required + scaffold + OSHA + Hawaii + jurisdictional) + 3 value_props axes

**4. `products/barricade-graphic.md` (7 → 8)**
- Added Premium Removable Barricade Vinyl composition (3M Barricade Vinyl — engineered for plywood / OSB construction barricades typical at retail / hospitality buildouts; clean removal at end of construction without damaging barricade material)
- Populated 7 legal_implications + 3 value_props axes
- Substrate refs: mesh-banner, corrugated-polypropylene, pvc-sheet, aluminum-composite-material, 3m-barricade-vinyl, 3m-8519-laminate (all resolve)

### B-family (4 entries)

**5. `products/pop-retail.md` (7 → 8)**
- Sidewalk A-Frame Sign refreshed — replaced placeholder "Sanzo Specialties" with B9 plasticade-a-frame-sign-holder substrate ref + multi-tier blank options (corrugated-polypropylene / foam-board / aluminum-sheet)
- Added Premium Handling-Heavy POP Display composition (SEAL Print Shield Polycarbonate + Deep Crystal — fingerprint-masking for interactive POP; rolled-storage tunneling-resistance)
- Populated 7 legal_implications + 3 value_props axes

**6. `products/dimensional-letters.md` (7 → 8)**
- Backlit Channel Letter composition expanded to reference 3M 3635 Light Management Film series (LEF / Day-Night / Dual Colour effects — substantial functional uplift)
- Added Premium Wood Dimensional Letters composition (Baltic Birch Sveza / hardwood for hospitality / restaurant / craft-brand / cultural environments — Hawaii humidity consideration)
- Populated 8 legal_implications + 3 value_props axes

**7. `products/flat-sign.md` (7 → 8)**
- Added Foam Board / Falconboard Interior POP / Display composition (B5 substrates — Falconboard eco-positioning + SFI-certified premium alternative to cellular foam board)
- Populated 9 legal_implications + 3 value_props axes
- Substrate refs: aluminum-composite-material, acrylic-sheet, pvc-sheet, corrugated-polypropylene, foam-board, honeycomb-paperboard, 3m-ij40, 3m-8519-laminate (all resolve)

**8. `products/tradeshow-display.md` (6 → 8) — LARGEST CONFIDENCE JUMP**
- Added Premium Heat-Set Laminated Tradeshow Graphics composition (SEAL Print Guard family — UV Gloss / Luster / Satin Matte / Ultra Matte; heat-set prevents rolled-storage "tunneling")
- Added Branded Acoustic Tradeshow Backwall composition (Polysorb graphic-wrap — acoustic treatment + branding in one product)
- Populated 8 legal_implications + 3 value_props axes

## Findings from P1-2

### 1. Phase 1A products consistently drafted BEFORE their substrate layer was complete

Pattern from P1-1 (wallpaper-b2b empty substrate arrays) repeats across B-family in P1-2: every product had at least one composition reflecting a substrate that didn't exist in Phase 1A. Tradeshow-display had the deepest gap (confidence 6 → 8) — B5 foam board / Falconboard, B8 SEAL Print Guard heat-set, B9 Polysorb acoustic were all unavailable when first drafted.

Implication for remaining P1 batches: each remaining product refresh likely gains 1-2 new compositions reflecting the B-batch substrate uplift since Phase 1A.

### 2. Pre-existing placeholder substrate references resolved cleanly

P1-2 substituted three placeholder refs with concrete B-batch substrate IDs:
- `vehicle-decal` cut vinyl: "3M Scotchcal Series 50/100" placeholder → `3m-7125` / `3m-7725` / `3m-ij40` explicit
- `pop-retail` A-frame: "Sanzo Specialties" hardware placeholder → `plasticade-a-frame-sign-holder` (B9)
- `dimensional-letters` channel letter: "aluminum coil-stock" placeholder → `3m-3635` Light Management Film series

### 3. Two new SME-critical capability gates surfaced in product compositions

- **HONBLUE heated roller laminator at 185-215°F** (SEAL Print Guard heat-set composition viability) — carryover from B8; now embedded in `tradeshow-display` Premium Heat-Set Laminated composition AND blocks viability of corresponding pop-retail / wall-graphic / flat-sign heat-set premium compositions in future P1 batches
- **HONBLUE acoustic-panel graphic-wrap workflow on PET fiber** — embedded in `tradeshow-display` Branded Acoustic Backwall composition; depends on P4 workflow drafting

### 4. Cumulative value_props axes pattern consistent across P1-1 + P1-2

Across 12 refreshed products (P1-1 + P1-2), every value_props block follows the standard 3-axis pattern:
- `vs_mainland_psp` — typically emphasizes local production turnaround + integrated install + Hawaii-specific expertise
- `vs_local_competitor` — typically emphasizes tier-breadth + specialty capability (heat-set / acoustic / DI-NOC / etc.)
- `vs_diy_or_inhouse` — typically emphasizes integrated multi-discipline scope vs single-discipline shops

Useful pattern for downstream P7 pricing / tier-positioning synthesis.

### 5. Cumulative legal_implications pattern emerging

5-7 universal clauses appear across most products:
- customer-art-ip-indemnification (when customer supplies content)
- color-match-batch-tolerance (multi-vehicle / multi-location / multi-panel)
- surface-prep-customer-side-scope-clause
- hawaii-trade-wind / salt-air variations
- mcs-substitution-disclosure (when 3M components involved)
- permit-responsibility-clause (exterior signage)

3-5 product-specific clauses per product:
- electrical-scope-split (backlit signs)
- wind-load engineering (building wraps)
- slip-rating jurisdictional (floor graphics)
- ≥3-yr installer (Walltalkers)
- heat-set laminator capability (SEAL Print Guard family)
- two-part system substitution (FLEXcon 6180)

Useful pattern for downstream legal review.

## Pending-stub punch list — no changes

29 unique pending stubs unchanged. P1-2 didn't introduce new pending substrate references.

## Cross-reference impact

Heavy cross-ref uplift on the 8 entries:
- 8 entries now reference current B1-B9 substrate IDs
- 8 entries now reference current labor entries
- 8 entries now reference current workflow entries
- Validator cleanly resolves all refs

## Workflow / labor punch list updates from P1-2

- Heat-set lamination workflow still not drafted — SEAL Print Guard composition in tradeshow-display uses `laminate-roll-overlaminate` as closest existing (flagged for P4)
- Acoustic-panel graphic-wrap workflow still not drafted — Polysorb composition in tradeshow-display uses `mount-rigid-to-substrate` as closest existing (flagged for P4)
- `dye-sub-print` workflow still not drafted — SEG composition flagged in tradeshow-display

## Validator state at P1-2 close

- **131 entries total** (no change — products refresh)
- **0 errors**
- **33 warnings** (pending stubs — unchanged)
- **71 info notes** (+8 from P1-1: 8 refreshed products now confidence ≥8 status draft — visible to SME punch list)
- **29 unique pending stubs** (unchanged)

## SME log updated

Per playbook commitment, `_sme-questions.md` updated at P1-2 close:
- P1-2 closures section above P1-1
- Stan section gained 9 new P1-2 items (3M 1080 / 680CR / 7125 / 7725 / magnetic / Barricade / foam-board / Falconboard / wood / channel letter electrical contractor)
- Install Lead section gained 9 new P1-2 items (Hawaii trade-wind A-frame / marine-adjacent fasteners / wood humidity protocol / Barricade removal / building-wrap scaffold + wind-load + OSHA + Plasticade placement guidance + Polysorb mount discipline)
- Finishing Operator section gained 10 new P1-2 items (3M 1080 install / reflective print / Zünd cut vinyl / acrylic edge polish / CNC wood routing / channel letter assembly / heat-set capability / Polysorb wrap / foam board R2000 + dye-sub SEG path)
- Sales / Estimating section gained 6 new P1-2 items (color-change wrap intake / reflective intake / dimensional letter material tier intake / tradeshow tier positioning + intake / building wrap scope clarification / A-frame bundle pricing)

## Cumulative P1 progress (P1-1 + P1-2 combined)

**12 of 21 product entries refreshed (57%):**
- ✅ wall-graphic (7 → 8)
- ✅ window-graphic (7 → 8)
- ✅ floor-graphic (7 → 8)
- ✅ wallpaper-b2b (6 → 8)
- ✅ fleet-wrap (7 → 8)
- ✅ vehicle-decal (7 → 8)
- ✅ building-wrap (7 → 8)
- ✅ barricade-graphic (7 → 8)
- ✅ pop-retail (7 → 8)
- ✅ dimensional-letters (7 → 8)
- ✅ flat-sign (7 → 8)
- ✅ tradeshow-display (6 → 8)

**9 product entries remaining (43%):**
- 🟡 ada-signage
- 🟡 backlit-signage
- 🟡 banner-fabric
- 🟡 banner-mesh
- 🟡 banner-vinyl
- 🟡 kiosk-wrap
- 🟡 pos-menu-signage
- 🟡 t3versaframe
- 🟡 wayfinding-system

## Next: P1-3 (remaining 9 products)

Suggested groupings:
- **P1-3A: Banner family (3 entries)** — banner-vinyl, banner-mesh, banner-fabric. Heavy B6 substrate uplift (UltraFlex family + Arlon DPF 8000 + 2037).
- **P1-3B: Signage extension (3 entries)** — ada-signage, backlit-signage, pos-menu-signage. Various B1-B9 uplifts.
- **P1-3C: Specialty (3 entries)** — kiosk-wrap, t3versaframe, wayfinding-system.

Henry to direct next batch grouping or run all 9 as P1-3.
