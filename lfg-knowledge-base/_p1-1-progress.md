# P1-1 Progress — COMPLETE (Products refresh batch 1)

**Status: P1-1 complete (2026-05-29).** 131 KB entries total (no new substrate entries — products refresh). Validator clean: 0 errors, 33 warnings, 63 info notes (+4 from B9's 59 — 4 newly refreshed products now visible at confidence ≥8).

**Scope:** 4 high-substrate-churn product entries — `wall-graphic`, `window-graphic`, `floor-graphic`, `wallpaper-b2b` — refreshed to match B1-B9 substrate truth.

## Refreshed entries

### 1. `products/wall-graphic.md` (7 → 8)

**Added 2 new compositions:**
- **Textured Wall Graphic** — IJ8624 cast wrap film + 3M Textured Surface Applicator Tools + heat-gun activation. Common in Hawaii commercial (stucco / concrete block / brick / textured EIFS). Resolves the IJ8624 placeholder from Phase 1A.
- **Architectural Surface Wrap (DI-NOC)** — Premium interior surface conversion for columns, doors, casework, reception desks. NOT printed — selected by SKU from 3M catalog. Distinct from printed wall-graphic work because customer is converting existing surface to new material aesthetic without demo / replacement.

**Populated previously-empty fields:**
- `legal_implications` — 9 clauses (surface-condition-disclaimer, fresh-paint-cure-disclosure, textured-wall-install-scope-clause, MCS substitution, removability, Hawaii trade-wind / salt-air, DI-NOC catalog SKU substantiation, GREENGUARD / LEED substantiation)
- `value_props` — 3 axes (vs_mainland_psp, vs_local_competitor, vs_diy_or_inhouse)

### 2. `products/window-graphic.md` (7 → 8)

**Added 2 new compositions from B8:**
- **Two-Sided Right-Read Interior-Mounted (FLEXcon 6180 + DF492211)** — 9 mil PP base + 1 mil clear PE mounting film; two-pass right-read print discipline; removable from glass / permanent to print. Indoor only.
- **Retail / POP / Tradeshow Opaque (FLEXcon JETbond UVJ210)** — 2 mil white opaque PP single-part window film. Multi-printer compatible. Indoor only per FLEXcon PDS.

Window-graphic now covers FIVE non-interchangeable substrate types (vs Phase 1A's three): 3M 8170 perforated / 3M IJ8150 clear view / 3M Fasara decorative / FLEXcon 6180 two-part / FLEXcon JETbond UVJ210.

**Populated previously-empty fields:**
- `legal_implications` — 10 clauses (five-substrate-non-interchangeable, vehicle-window-jurisdictional, Fasara catalog SKU substantiation, white-ink press capability, two-part system substitution, UV varnish / drying powder mounting-film adhesion constraints, perforated film anti-reflection-coated-glass limitation, Hawaii salt-air, first-surface-only)
- `value_props` — 3 axes

### 3. `products/floor-graphic.md` (7 → 8)

**Added 4 new compositions from B8:**
- **Drytac Paired-Solution** (Polar Grip + Floortex 200) — Drytac warranty path; 12 mo outdoor; -5°F application temp (exceptional)
- **Legacy Floorguard Multi-Standard + FDA** — 4 slip standards in one product + FDA 21 CFR 177.1975 food-contact PASS
- **SEAL Print Shield Floor Guard PS UL 410 Certified** — Underwriters Laboratories slip resistance certification
- **Jessup Matador Reusable / Re-Positionable** — 40 mil reverse-print standalone mat; NO adhesive; ASTM D-2047 PASSED; reusable
- **Drytac Protac Emerytex Premium 5-Year** — 5-year outdoor durability (vs Floortex's 12 mo)

Floor-graphic now covers SIX non-interchangeable warranty paths (vs Phase 1A's 4 compositions all on 3M MCS).

**Populated previously-empty fields:**
- `legal_implications` — 6 clauses (slip-rating jurisdictional, warranty-path elicitation required, 1-year service life, FDA 21 CFR 177.1975, ASTM D-2047 no-adhesive, Hawaii tropical traffic)
- `value_props` — 3 axes

### 4. `products/wallpaper-b2b.md` (6 → 8)

**MAJOR uplift.** Phase 1A had `substrates: []` empty arrays in ALL 4 compositions (the wallcovering substrate family hadn't been built yet). P1-1 filled them with B7 substrate entries.

**Updated 4 existing compositions to reference real substrates:**
- Custom Commercial Wallcovering Install → `commercial-vinyl-wallcovering` (DreamScape 20oz Type II) + `roman-wallcovering-adhesives` (PRO-880)
- Premium Non-PVC (NEW name, was duplicate) → `non-woven-wallcovering` (DreamScape Terralon)
- Hospitality Multi-Room Program → `commercial-vinyl-wallcovering` + `textile-wallcovering` (premium hospitality grasscloth)
- Healthcare Antimicrobial → `antimicrobial-wallcovering` + optional `clearshield-wall-armor`
- Peel-and-Stick → `peel-and-stick-wallcovering` (PhotoTex)

**Added 2 NEW compositions:**
- **Koroseal Walltalkers Premium Dry-Erase / Magnetic** — Division 09 72 00 spec product; 6 sub-variants; **≥3-yr installer experience required per Spec §1.4 B**
- **ClearShield Wall Armor Type II Protective Coating Add-On** — ASTM F793 Type II Certified when applied via Marabu StarLam 1600R Roll-to-Roll; manual / HVLP application does NOT carry the certification

**Populated previously-empty fields:**
- `legal_implications` — 7 clauses (CFFA-W-101 classification, ASTM F793 Type II application method clause, WIA installer experience, Hawaii humidity install protocol, Roman cure-time, LEED VOC substantiation, fresh-paint cure)
- `value_props` — 3 axes

Wallpaper-b2b is now operationally complete at the substrate layer and SME-review-ready.

## Findings from P1-1

### 1. Products layer carries substantial composition uplift potential

Each refreshed product gained 2-4 new compositions reflecting B1-B9 substrate-family expansion. Phase 1A compositions captured the dominant patterns; B1-B9 substrate work surfaced specialty / premium / Hawaii-specific compositions that warrant their own composition rows.

Expected pattern for remaining P1 batches (17 product entries): each will gain at least 1-2 new compositions reflecting the substrate-layer truth uplift since Phase 1A.

### 2. `legal_implications` + `value_props` uniformly empty in Phase 1A

P1-1 populated these on all 4 entries using substrate-layer evidence (manufacturer warranty disclaimers, jurisdiction-specific code paths, Hawaii field conditions). Pattern applies to remaining 17 product entries.

This converts the empty placeholder fields into real T&C anchor points + sales positioning anchors — both have direct downstream value for legal review and sales script development.

### 3. Wallpaper-b2b was the biggest uplift opportunity

Phase 1A wallpaper-b2b was placeholder-grade (empty substrate arrays). P1-1 made it substrate-complete by leveraging the full B7 wallcovering family build-out. This pattern likely repeats for other products that were Phase 1A-drafted before their substrate layer was complete:
- `building-wrap` (probably blank — B5 honeycomb + lightweight construction wrap built since)
- `tradeshow-display` (probably partial — B5 Falconboard + B8 SEAL heat-set lam + B9 Polysorb graphic-wrap built since)
- `pop-retail` (probably partial — B4 acrylic + B5 foam board + B8 SEAL Polycarbonate + Deep Crystal built since)
- `dimensional-letters` (probably partial — B4 acrylic + ACM + B5 foam board + future B9 wood built since)

### 4. Six floor-graphic warranty paths require sales-script discipline

Floor-graphic documented six non-interchangeable warranty paths. Sales conversations must elicit:
- Customer warranty preference (3M MCS / Drytac / Legacy / Jessup)
- Jurisdictional slip-rating code path (UL 4R14 / UL 410 / EN 13036-4 / DIN 51130 / AS/NZS 4586 / ANSI B101.3 / ASTM D-2047)
- Food-contact requirement (Legacy FDA path)
- Reusability requirement (Jessup Matador unique class)

Pricing tier-positioning matrix flagged for P7.

### 5. Wall-graphic IJ8624 textured-wall + DI-NOC architectural surface unblock previously-gap-flagged customer scenarios

Phase 1A had IJ8624 as a placeholder; P1-1 resolved it. DI-NOC is documented as distinct from printed wall graphic — important customer-intake distinction.

## Pending-stub punch list — no changes

29 unique pending stubs unchanged. P1-1 didn't introduce new pending substrate references.

## Cross-reference impact

Heavy cross-ref uplift on the 4 entries:
- 4 entries now reference current B1-B9 substrate IDs
- 4 entries now reference current labor entries (`wallcovering-install`, `wall-window-graphic-install`)
- 4 entries now reference current workflow entries (`flatbed-print-hp-r2000` added to window-graphic FLEXcon path)
- Validator cleanly resolves all refs

## Workflow / labor punch list updates from P1-1

- `liquid-coating-application` workflow still not drafted — Wall Armor composition uses `laminate-roll-overlaminate` as closest existing (flagged for P4)
- Existing labor entries (`wallcovering-install`, `wall-window-graphic-install`) appear to be sufficient for current products; verify in P2 install discipline deep-build

## Validator state at P1-1 close

- **131 entries total** (no change — products refresh)
- **0 errors**
- **33 warnings** (pending stubs — unchanged)
- **63 info notes** (+4 from B9: 4 refreshed products now confidence ≥8 status draft — visible to SME punch list)
- **29 unique pending stubs** (unchanged)

## SME log updated

Per playbook commitment, `_sme-questions.md` updated at P1-1 close:
- P1-1 closures section above B9 closures
- Stan section gained 8 new P1-1 items (textured-wall install + DI-NOC stocking + Fasara wet-application + white-ink press + FLEXcon stocking + default floor warranty path + DreamScape family + Walltalkers variants)
- Install Lead section gained 8 new P1-1 items (CRITICAL: Marabu StarLam + Walltalkers ≥3-yr installer roster + textured-wall + DI-NOC discipline + FLEXcon two-part install + Hawaii humidity protocol + Roman primer pairing + multi-room capacity)
- Finishing Operator section gained 4 new P1-1 items (FLEXcon constraints + laminator settings by gauge + white-ink + Wall Armor application path)
- Sales / Estimating section gained 4 new P1-1 items (intake script discipline per product)

## Next: P1-2 (Products refresh batch 2 — building / barricade / construction product family)

Suggested products: `building-wrap`, `barricade-graphic`, `fleet-wrap`, `vehicle-decal`. These have B1 substrate-layer uplift (full 3M vinyl family build-out) + B5 honeycomb / lightweight construction wrap + B6 banner family.

Or alternative: `pop-retail`, `dimensional-letters`, `flat-sign`, `tradeshow-display` — these have B4 ACM / acrylic / PVC / polycarbonate substrate uplift + B5 foam board / Falconboard + B8 SEAL polycarbonate / Deep Crystal + B9 Polysorb graphic-wrap.

Henry to direct next batch.
