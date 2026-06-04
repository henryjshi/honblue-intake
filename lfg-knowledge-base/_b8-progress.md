# B8 Progress — COMPLETE (Floor laminates non-3M + other laminates)

**Status: B8 complete (2026-05-29).** 128 KB entries total (+12 from B7's 116). Validator clean: 0 errors, 33 warnings, 56 info notes (SME-review-ready), 29 unique pending stubs (unchanged from B7).

## Final shipped list

### Tier 1 renames

NONE in B8. All entries created as new brand-prefixed substrate entries per the meta-principle:
- Specialty brand-specific chemistries (Drytac PVC + grey acrylic, Legacy multi-standard slip, SEAL heat-set vs PS family, FLEXcon two-part system, Jessup unique 40-mil reverse-print) justify brand-prefixed IDs
- Categorical concepts (which would warrant generic naming) are not present in this batch — every product in B8 has a meaningful brand-specific chemistry or system design

### 12 NEW substrate entries

1. **`substrates/drytac-polar-grip.md`** (confidence 9) — 3.2 mil polymeric PVC floor/wall print film with GREY high-coat-weight acrylic adhesive. -5°F application temp (exceptional). 12 mo outdoor. Eco-solvent / latex / UV ink compatible.

2. **`substrates/drytac-protac-floortex-200.md`** (confidence 9) — 8 mil scuff-resistant matte textured PVC floor laminate. EN 13036-4 Low Slip Potential (PTV 72 Dry / 41 Wet). Class 0 fire. Drytac paired-solution partner for Polar Grip.

3. **`substrates/drytac-protac-emerytex.md`** (confidence 9) — 4 mil embossed PVC laminate, matte pebble texture. **5-year outdoor durability**. R11 DIN 51130 + Low Slip Potential EN/ASTM (Dry 64 / Wet 36). Class 0 fire.

4. **`substrates/legacy-floorguard-laminate.md`** (confidence 9) — 5 mil PVC with **4 slip rating standards in one product** (EN/DIN/AS-NZS/ANSI) + **FDA 21 CFR 177.1975 PASS** (food-contact). ASTM E-84 Class 1 or A.

5. **`substrates/legacy-polycarb-laminate.md`** (confidence 9) — 10 mil polycarbonate velvet display laminate. -30°F to +225°F service. Non-glare GU 15. 2 yr outdoor. Documented chemical resistance.

6. **`substrates/seal-print-guard-heat-set-laminate.md`** (confidence 9) — SEAL Print Guard family + heat-set Floor Guard. 5 finish variants in body. **Requires heated roller laminator capable of 185-215°F activation.**

7. **`substrates/seal-print-shield-pressure-sensitive-laminate.md`** (confidence 9) — SEAL Print Shield PS family with 12 variant rows: Standard UV Gloss/Luster/Matte, Base Gloss/Luster/Matte/Textured Matte, **Anti-Graffiti** (PCTFE — fluoropolymer chemistry), **Floor Guard PS** (UL 410 compliant), Polycarbonate 5/10 mil, **Deep Crystal** (NO UV absorbers).

8. **`substrates/seal-write-dry-erase-laminate.md`** (confidence 9) — 2 mil PP dry-erase laminate. Converts any print to write-on/wipe-off. NO UV absorbers (indoor only).

9. **`substrates/hb-dry-erase-vinyl.md`** (confidence 9) — FDC HB Dry Erase Film. 4 mil calendered vinyl PROMOTIONAL grade for direct-wall application. Distinct from Walltalkers and SEAL Write tiers.

10. **`substrates/flexcon-6180-window-system.md`** (confidence 9) — FLEXcon two-part system: 9 mil white opaque PP base film + 1 mil double-faced clear polyester mounting film. **Two-sided right-read INTERIOR-MOUNTED window graphics.** Permanent-to-print + removable-from-glass adhesive. Critical workflow constraints documented.

11. **`substrates/flexcon-jetbond-uvj210.md`** (confidence 9) — FLEXcon JETbond UVJ210. 2 mil (1.65 mil measured) white opaque PP single-part film. Indoor retail / POP / tradeshow. UV/solvent screen + UV inkjet + UV lithographic.

12. **`substrates/jessup-matador-floor-mat.md`** (confidence 9) — Jessup Matador. **UNIQUE PRODUCT CLASS**: 40 mil reverse-print standalone floor / counter mat. **LAYS FLAT without adhesive.** ASTM D-2047 PASSED. Reusable / re-positionable. White backer eliminates 2nd-pass white ink. Justifies new `floor_mat` substrate_category value.

## Findings from B8

### 1. Three-tier dry-erase product class fully documented

| Tier | Product | Form factor | Use case |
|---|---|---|---|
| Promotional grade | HB Dry Erase Film (`hb-dry-erase-vinyl`) | 4 mil calendered vinyl direct-wall film | Retail / POP / interior write-on |
| Conversion laminate | SEAL Write (`seal-write-dry-erase-laminate`) | 2 mil PP laminate | Converts existing print to dry-erase surface |
| Premium commercial | Koroseal Walltalkers (`koroseal-walltalkers-wallcovering`) | Division 09 72 00 wallcovering with 6 sub-variants | Commercial-grade conference / training / corporate |

Customer intake conversations now have a documented elicitation path: "what tier of dry-erase do you need?" → maps to specific entry.

### 2. Heat-set vs pressure-sensitive lamination is an EQUIPMENT-CAPABILITY question

SEAL Print Guard family (5 variants) requires a **heated roller laminator capable of 185-215°F activation**. If HONBLUE doesn't have heat-set capability, only the cold-roll SEAL Print Shield PS family (12 variants) is operationally viable. This is the same kind of capability-determines-product question we documented for ClearShield Wall Armor + Marabu StarLam 1600R in B7.

### 3. Floor-graphic warranty paths are NON-INTERCHANGEABLE

Three documented warranty paths after B8:

| Path | Composition | Warranty | Slip rating | Outdoor life |
|---|---|---|---|---|
| 3M MCS | IJ40 base + 3645 laminate | 3M MCS | UL 4R14 | 1 yr indoor only |
| Drytac paired | Polar Grip + Floortex 200 | Drytac paired solution | EN 13036-4 Low Slip Potential | 12 mo |
| Legacy | Legacy Floorguard 5 mil + base film | Legacy | EN + DIN + AS/NZS + ANSI (all 4) + FDA 21 CFR 177.1975 | 5 yr (ink dependent) |
| Premium long-life | (any base) + Drytac Emerytex 4 mil | Drytac | EN + DIN R11 | 5 yr |
| Reusable mat | Jessup Matador only | Jessup | ASTM D-2047 | Indoor reusable |
| SEAL UL 410 | (any base) + Print Shield Floor Guard PS | SEAL | UL 410 | Indoor/outdoor PS |

Sales conversations must elicit customer warranty preference AND jurisdictional code path BEFORE specifying. Documented this in the sales-conversation SME punch list.

### 4. Polycarbonate display laminate class is distinct from PVC

Polycarbonate-based laminates (Legacy Polycarb, SEAL Print Shield Polycarbonate 5/10 mil) have meaningfully different attributes from PVC laminates (3M 8519/8520, Drytac, Legacy Floorguard, SEAL Print Shield Standard UV):
- Higher service temperature ceiling (~225°F vs ~203°F PVC)
- Different chemical resistance profile (gasoline, ammonium hydroxide 10%, HCl 10% explicitly documented)
- Higher impact resistance
- Non-glare velvet finish (Legacy) / textured velvet luster (SEAL)
PVC is NOT a functional substitute when polycarbonate-grade attributes are needed.

### 5. FLEXcon two-part window system has critical workflow constraints

- **UV offset path**: do NOT UV varnish or clear-coat the print side that the mounting film's permanent adhesive will bond to — causes adhesion failure
- **Conventional offset path**: limit (or eliminate) drying powder — powder compromises permanent adhesion AND may show on glass aesthetically
- **Two-pass drying discipline**: print → rack and dry thoroughly → print → rack and dry thoroughly
Prepress / press operator training implication; flagged for finishing operator SME review.

### 6. Jessup Matador is the only adhesive-free floor graphic class

40 mil gauge weight holds the mat in place. **REUSABLE / RE-POSITIONABLE** — well-aligned with Hawaii event venue and tourist retail rotation cycle. The white backer (item 6025) eliminates the need for a second-pass white ink masking layer — major workflow win for shops without white-ink capability. Justifies adding `floor_mat` to the `substrate_category` vocab (currently the validator doesn't enforce the enum, so no validator error).

### 7. Legacy Floorguard FDA 21 CFR 177.1975 PASS is a differentiator

Food-contact compliance is uncommon for floor laminates. Relevant for food-service installations (restaurants, commercial kitchens, food retail) where food-contact compatibility may be required by health code or insurance carrier. HONBLUE food-service customer base targeting opportunity.

### 8. Multi-jurisdiction slip rating coverage varies by product

| Product | EN 13036-4 | DIN 51130 | AS/NZS 4586 | ANSI B101.3 | UL | ASTM D-2047 |
|---|---|---|---|---|---|---|
| Drytac Floortex 200 | ✓ Low Slip | — | — | — | — | — |
| Drytac Emerytex | ✓ Low Slip | ✓ R11 | — | — | — | — |
| Legacy Floorguard | ✓ Low Slip | ✓ R11 | ✓ Dry 62 / Wet 35 | ✓ Acceptable | — | — |
| SEAL Floor Guard PS | — | — | — | — | ✓ UL 410 | — |
| 3M 3645 | — | — | — | — | ✓ UL 4R14 | — |
| Jessup Matador | — | — | — | — | — | ✓ PASS |

Pick per project jurisdiction. Legacy Floorguard's 4-standard coverage gives it the widest export / cross-jurisdiction applicability.

## Pending-stub punch list — no changes

29 unique pending stubs unchanged from B7. B8 didn't introduce new pending substrate references — all referenced substrates either exist or are valid placeholder-prefix entries already on the list (avery-*, orafol-* mainland vinyl alternatives; 3m-180mc, 3m-edge-sealer, 3m-ij35c, 8171-perforated-window-laminate, 3m-8509-skid-resistant for 3M skid-resistant variant pending).

## Cross-reference impact

NO Tier 1 renames in B8 — NO cross-reference bulk updates needed. New entries are forward-references-only at the substrate layer; product-level entries (B10) will reference these.

## Workflow / labor punch list updates from B8

- **`laminate-heat-set-overlaminate` workflow needed** — referenced as commented context by SEAL Print Guard heat-set family; flagged for B10 workflow updates. Currently substrates point to `laminate-roll-overlaminate` as closest existing workflow.
- **Direct-application install discipline** — HB Dry Erase Film, Polar Grip wall installations, Matador floor-mat placement all use existing labor entries (`wall-window-graphic-install`, `wallcovering-install`) rather than separate workflow entries. Verify with Install Lead whether dedicated workflow entries are needed.

## Substrate category vocab gap

`floor_mat` value used in Jessup Matador — flag for `_vocabularies.md` update. The validator currently doesn't enforce the substrate_category enum (no validator error), but the vocab list should be expanded for consistency.

## Validator state at B8 close

- **128 entries total** (+12 from B7's 116)
- **0 errors**
- **33 warnings** (pending stubs — unchanged from B7)
- **56 info notes** (confidence ≥8 + status draft — SME-review punch list grew from B7's 44)
- **29 unique pending stubs** (unchanged from B7)

## SME log updated

Per playbook commitment, `_sme-questions.md` updated at B8 close:
- B8 closures section above B7 closures
- Stan section gained 12 new B8 items (most critical: heat-set laminator availability for SEAL Print Guard)
- Install Lead section gained 7 new B8 items (most critical: floor-graphic warranty path discipline at sales conversation)
- Finishing Operator section gained 6 new B8 items (most critical: heat-set capability inventory)
- Sales / Estimating section gained 5 new B8 items (sales-conversation warranty-path script update)
- Last-updated marker bumped to B8

## Next: B9 (Specialty — Polysorb acoustic panel + Plasticade A-frame + photo paper)

Per the pre-B1 decision 7a, `acoustic_panel` becomes a new `substrate_category` value when B9 introduces Polysorb. Specialty batch covers products that don't fit cleanly into vinyl / laminate / banner / wallcovering families.
