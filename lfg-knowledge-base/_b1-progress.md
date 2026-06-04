# B1 Progress — COMPLETE (3M vinyl films + 3M reference docs)

**Status: B1 complete (2026-05-29).** 17 deliverables shipped. 108 KB entries total (was 88 at B1 start = 20 net new entries). Validator clean: 0 errors, 55 warnings (pending stubs as expected), 20 info notes (confidence ≥8 + status draft = SME-review-ready candidates).

## Final shipped list

**Updates (existing entries promoted, confidence raised):**

1. `substrates/3m-ij180cv3.md` — 7 → 9; Hawaii Zone 2 correction; ASTM E84 Class I (A) confirmed
2. `substrates/3m-ij40.md` — 7 → 9; rewritten from 40C Revision D (Feb 2016); display name corrected per the actual bulletin
3. `substrates/3m-ij35.md` — 7 → 9 + **MAJOR PHASE 1A CORRECTION**: IJ35C carries 3M Basic Product Warranty ONLY (NOT MCS, NOT Performance Guarantee). Phase 1A had listed it as MCS-eligible.
4. `_references/3m-mcs-warranty-bulletin.md` — 6 → 9; cites actual Release F (Sept 2016) in HONBLUE folder; missing overlaminate 8549L added to horizontal-warranty list

**Net-new substrates (confidence 8-9):**

5. `substrates/3m-1080.md` — pre-colored cast wrap film (100+ colors, 6 finishes); MCS-eligible with 8900 overlam
6. `substrates/3m-ij48c.md` — Envision Series 48 / 48C non-PVC polymer intermediate print film; matched with 8048G / 8050M overlams
7. `substrates/3m-ij39.md` — Scotchcal High Tack — designed for low-energy surfaces (PE/PP/powder-coat); Basic Warranty only
8. `substrates/3m-680cr.md` — Scotchlite engineer-grade retroreflective vinyl with ASTM E810 retroreflection coefficients per color
9. `substrates/3m-7125.md` — Scotchcal ElectroCut 2-mil cast cut vinyl, 61 colors, kraft liner; for electronic cutting / lettering / dimensional letter overlays
10. `substrates/3m-7725.md` — companion to 7125 with transparent synthetic liner (resists moisture / static; lays flat)
11. `substrates/3m-3635.md` — Light Management Film family for backlit signage (block-out, diffuser, day/night, LEF, dual-colour)
12. `substrates/3m-3662.md` — Scotchprint Pavement Graphics Film; outdoor unsealed pedestrian surfaces; matched with 3647 overlam

**Net-new reference docs:**

13. `_references/3m-mcs-hp-latex-components.md` — combined ref for all 3 HP Latex MCS Component bulletins (831/871, 881, 872/882/886) including Component 1 and Component 3 full Zone 3 warranty matrices; Hawaii Zone 2 callout
14. `_references/3m-ib-6-5-cleaning-maintenance.md` — IB 6.5 Rev F (Nov 2019) storage / handling / maintenance / removal reference
15. `_references/3m-textured-wall-guide.md` — smooth and textured wall graphics guide
16. `_references/3m-floor-graphics-guide.md` — Series 162 floor graphics bulletin (historical context for 3645 overlaminate design intent)
17. `_references/3m-laminates-overview.md` — Product Bulletin GP-1 Release M (Feb 2015) — master 3M overlaminate / clear catalog

---

## Three major findings unlocked by B1

1. **Hawaii is MCS Zone 2, not Zone 3.** Phase 1A heuristic was wrong. HONBLUE has been understating mainland-equivalent warranty in customer conversations if the Phase 1A assumption was used. Propagate the correction across customer-facing collateral.
2. **IJ35C is NOT MCS-eligible.** Phase 1A entry claimed `3m_mcs` cert. The actual Product Bulletin explicitly states 3M Basic Product Warranty only with "test-and-approve basis" and no fitness-for-use assurance. Any sales conversation that pitched IJ35C as MCS-warranted was incorrect.
3. **HONBLUE press confirmed as HP Latex L360.** Closes Stan's #1 critical SME question. Component 1 (HP 831/871) of the MCS chain applies. Documented in `3m-ij180cv3` and `3m-mcs-hp-latex-components`.

---

## Push 1 (2026-05-29 morning)



## Shipped this turn

### `substrates/3m-ij180cv3.md` — confidence 7 → 9 (REWRITE)

Rewritten from authoritative manufacturer sources in `Material Spec Sheets/`:

- 3M Product Bulletin PIJ180/180C, Release O (October 2013)
- 3M Flammability Information letter (ASTM E-84)
- 3M MCS-HP Latex 831/871 Component Bulletin (February 2020)
- 3M Graphics Warranty Bulletin Release F (September 2016)
- HP Latex L360 datasheet (confirms HONBLUE's specific press)

**Two material findings from the rewrite:**

1. **Hawaii is MCS Zone 2, not Zone 3.** The Phase 1A heuristic placed Hawaii in Zone 3 (most demanding); the Feb 2020 MCS-HP Latex Component bulletin explicitly defines Zone 3 as USA "desert south west area only". All other USA (including Hawaii) is Zone 2. Zone 2 warranty periods are longer than Zone 3. **HONBLUE has been understating mainland-equivalent warranty in customer conversations** if the Phase 1A assumption was used. Propagate this correction across customer-facing collateral.
2. **ASTM E84 Class I (A) confirmed** for the IJ180C-10 family (IJ180Cv3-10 expected comparable per 3M). Flame spread 0-25, smoke developed ≤450. Entry now carries the `class_a_fire` certification.

Also captured:
- IJ180 family variants (IJ180, IJ180C, IJ180Cv3, FN180C, FN180Cv3, RG180 / RG180C — the RG variants are NOT MCS-eligible)
- Full adhesion-by-substrate matrix
- Application temperature ranges
- Total ink coverage limits (270% solvent / 280% UV-latex / 250% Mimaki JV5 HS)
- Comply v3 prespacing tape limitation
- Gasoline-exposure exclusion (legal_implications anchor)
- Watercraft edge-seal requirement
- Removability conditions

`legal_implications:` populated with 7 anchors. `aliases:` expanded.

### `_references/3m-mcs-hp-latex-components.md` — confidence 9 (NEW)

Combined reference (per your pick 6b) covering all three Feb 2020 MCS-HP Latex Component bulletins:

- Component 1: HP 831 / 871 → HP Latex 360/365/370/375/560/570 (HONBLUE's L360 falls here)
- Component 2: HP 881 → HP Latex 1500, 3000
- Component 3: HP 872 / 882 / 886 → HP Latex R1000 Plus, R2000 Plus (white-ink warranty INCLUDED)

Full Zone 3 warranty matrices for Components 1 and 3 transcribed; Component 2 noted as structurally parallel (matrix details available in the source PDF when needed). Geographic zone definitions documented with explicit Hawaii = Zone 2 callout. Cross-referenced from `3m-ij180cv3` and queued cross-refs from other 3M film entries as they're rewritten in B1.

## Validator state

Validator now sees 95 entries (was 94); 0 errors, 51 warnings (pending stubs as expected), 5 info notes (the two new B1 entries trip the "confidence ≥8 + status draft = SME-ready" check, which is correct).

## Shipped in push 2 (2026-05-29)

### `substrates/3m-ij40.md` — confidence 7 → 9 (UPDATE)

Rewritten frontmatter from 3M Product Bulletin 40C, Revision D (Feb 2016) in `Material Spec Sheets/3M 40C.pdf`. Three sub-variants documented (40C-10R gloss, 40C-20R matte, 40C-114R transparent luster — all removable, all Comply air-release). Compatible overlaminate list expanded with 8508/8509/8510 in addition to existing 8518/8519/3645 refs. Hawaii Zone 2 correction applied. Display name simplified to match the bulletin in HONBLUE's folder (was generic "Series 40/40C"). 5 legal_implications anchors. Note: the older non-Comply IJ40 family (`IJ40-10`, `-20`, `-114`, etc.) is acknowledged in body but the entry is now Comply-40C-focused per the actual bulletin.

### `substrates/3m-ij35.md` — confidence 7 → 9 + MAJOR CORRECTION (UPDATE)

**Phase 1A error corrected:** the entry previously asserted MCS eligibility (`3m_mcs` cert, "stays in MCS system" substitute language). Per 3M Product Bulletin PIJ35C, Release C (April 2013) in `Material Spec Sheets/3M IJ35C.pdf` §4.A, **IJ35C is covered by 3M Basic Product Warranty ONLY** — NOT MCS, NOT Performance Guarantee. The bulletin explicitly states "test-and-approve basis" with "no assurance or guarantee for printability, visual appearance, fitness for use, removability or changeability, damage to the substrate, or durability." 5-year vertical "expected performance life" is unwarranted.

**Implications:**
- Any sales conversation that pitched IJ35C as MCS-eligible was incorrect
- Substituting from IJ40C → IJ35C drops out of MCS coverage entirely (now correctly documented)
- The Skechers barricade use case (per honblue.com retail page) is still appropriate for IJ35C — barricade work doesn't typically require MCS

Entry display name simplified to "IJ35C" (matches the bulletin). 4 legal_implications anchors including `basic-warranty-only-disclosure` and `test-and-approve-basis-clause`.

### `substrates/3m-1080.md` — confidence 9 (NEW)

3M Wrap Film Series 1080 — pre-colored cast vinyl for color-change wraps. Authored from Product Bulletin 1080 Release T (May 2016). Six finishes (matte / satin / gloss / carbon fiber / straight fiber / brushed metal) across 100+ catalog colors. Full physical characteristics, adhesion matrix, color catalog notes. MCS-eligible with 3M 8900 Wrap Overlaminate. **Distinction from IJ180Cv3 documented:** 1080 is NOT a print substrate — installed as-is in catalog color. Different use case from printed wraps. Application temperature window 60-90°F (narrower than IJ180Cv3's 40-100°F flat range). 5 legal_implications anchors.

### `substrates/3m-680cr.md` — confidence 9 (NEW)

3M Scotchlite Removable Reflective Graphic Film, Series 680CR — engineer-grade retroreflective vinyl. Authored from Product Bulletin 680CR Release T (April 2016). 11 colors with documented retroreflection coefficients per ASTM E810 (white at 100 cd/lux/m², black uniquely at 30 — reflects WHITE under headlights). 7-mil enclosed-lens construction, Comply adhesive, removable. 9-year vehicle / 7-year rail expected performance life (unwarranted). **Critical operational note:** 680CR is screen-print only, NOT inkjet. 3M Screen Printing Ink Series 1900 (solvent) or 9800 (UV). For DOT-regulated conspicuity (FMVSS 108 / DOT C2 / C3), upgrade to 3M 4090 diamond-grade prismatic (separate substrate, not yet drafted). 4 legal_implications anchors including `non-dot-disclosure` and `reflectivity-degradation-disclaimer`. Bulletin warns explicitly against use on stainless steel.

### `substrates/3m-7125.md` — confidence 9 (NEW)

3M Scotchcal ElectroCut Graphic Film, Series 7125 — 2-mil cast cut vinyl in 61 catalog colors. Authored from Product Bulletin 7125 Release J (September 2013). For electronic cutting, thermal transfer, and screen printing. 8-year vertical outdoor expected performance life (unwarranted); 6-year MCS warranty period for printed white film on vehicles with best protection. Same color on both sides — supports two-way window markings. Blue paper liner on 7125-10 / 7125-20 for weeding visibility on white / matte white. Full 61-color catalog noted in body. **Bulletin §4.A exclusions documented:** NOT for non-vertical, NOT for compound curves, NOT for stainless steel fleet, NOT for backlit (use 3M Translucent Series 3630 instead — see `3m-3635` for the related Light Management Film family). Companion entry `3m-7725` (parallel synthetic-liner series) queued. 4 legal_implications anchors.

### `substrates/3m-3635.md` — confidence 8 (NEW)

3M Light Management Film Series 3635 — specialty films used INSIDE backlit sign assemblies. Authored from the Series 3635 product-line brochure in HONBLUE's folder (`3M 3635_PC.pdf`). Confidence 8 (not 9) because the brochure covers the family at the line level; per-variant Product Bulletins (each at confidence 9) live with the 3M rep and can be added when needed.

**Family variants documented (9):**

- Block-Out Films (3635-20, 3635-22): opaque, block light in selected areas, screen-printable
- Diffuser Films (3635-30, 3635-70): neutral-density translucent for light uniformity; second-surface only
- Day/Night Film (3635-91): matte grey by day, white when illuminated
- Light Enhancement Film (3635-100): up to 2x brighter, up to 50% fewer fluorescent tubes
- Dual Colour Film Series (3635-200, -210, -222): 15% perforation pattern produces one colour by day, different colour by night

Reference stacks documented for 3635-210 (white by day / blue by night) and 3635-222 (black by day / white by night). The 9-story Day/Night Backlit Koi installation (flagged in `_gap-analysis-honblue-reality.md`) is the HONBLUE proof point that likely uses this family. Cross-referenced from `backlit-signage` product. 4 legal_implications anchors including `electrical-scope-split` and `light-output-disclaimer`.

### `_references/3m-mcs-warranty-bulletin.md` — confidence 6 → 9 (UPDATE)

Updated to cite the actual document in HONBLUE's folder: **3M Graphics Warranty Bulletin Release F, September 2016 (replaces E May 2016)**. Phase 1A entry had cited "Revision I, December 2024" from web search — that newer revision exists but isn't in HONBLUE's folder. Release F is operative for HONBLUE customer-facing claims.

Confidence-raising findings from the actual PDF:
- TOC structure confirmed (Warranty Info / Definitions / Stipulations A-L / MCS / Performance Guarantee / Basic / Claims / Resources)
- Section 3.B horizontal-warranty overlaminates corrected: **8528, 8548G, AND 8549L** (Phase 1A was missing 8549L)
- Hawaii Zone 2 confirmation propagated (per companion MCS-HP Latex Component bulletins)

5 legal_implications anchors including `certificate-of-mcs-required` and `horizontal-warranty-restriction`.

---

## Queued for the rest of B1

**Net-new 3M vinyl entries remaining:**

| Entry | Source PDF | Notes |
|---|---|---|
| `3m-ij48c` | `3M 48C.pdf` + `3M 48C Flyer.pdf` | Envision Print Film Series 48/48C — European, non-PVC alternative to IJ40 |
| `3m-ij39` | `3M IJ39.pdf` | Scotchcal High Tack Graphic Film — specialty high-adhesion variant |
| `3m-7725` | `3M 7725.pdf` + `3M 7725SE300_PC_EU.pdf` | Parallel to 7125 with transparent synthetic liner |
| `3m-3662` | `3M 3662_10_ExtFGbase.pdf` | UK 2007 release — opaque vinyl for unsealed exterior pedestrian surfaces |
| 3m-3630 (color chart) | translucent color JPG | MERGE candidate into 3635 family — defer |

**Reference docs remaining:**

| Entry | Source PDF |
|---|---|
| `3m-ib-6-5-cleaning-maintenance` | `3M Cleaning and Maintenance 6-5-Instruction-Bulletin.pdf` |
| `3m-textured-wall-guide` | `3M GuideSmoothTexturedWallS.pdf` |
| `3m-floor-graphics-guide` | `3M 162_Floor Graphics.pdf` |
| `3m-laminates-overview` | `3M  Laminates.pdf` |
| `3m-200mp-mounting-adhesive` | `3M High Performance Acrylic Adhesive 200MP Brochure.pdf` |

## Next-turn options

1. **Push through the rest of B1** (~15 more entries; mix of updates, net-new, and reference docs). All from PDFs already in the folder. Estimated ~1 full turn.
2. **Spot-check shipped work first.** Read `3m-ij180cv3.md` (especially the Hawaii Zone 2 finding and the warranty matrix) and `_references/3m-mcs-hp-latex-components.md` — confirm the level of detail and the framing land for HONBLUE-facing use. Then push the rest of B1.
3. **Start B2 (3M laminates) in parallel.** The 3M 8518/8519/3645/3647 bulletins are tightly tied to IJ180Cv3 (overlaminate pairings); doing them now while the MCS matrix context is fresh has efficiency value.

Recommendation: **option 2.** The Hawaii Zone 2 correction is non-trivial; if you want the framing tweaked (e.g., more aggressive Hawaii-specific caveats in the body) it's much cheaper to adjust now than after 15 more entries inherit the same pattern.
