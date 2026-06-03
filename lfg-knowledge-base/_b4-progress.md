# B4 Progress — COMPLETE (ACM + acrylic + PVC + polycarbonate)

**Status: B4 complete (2026-05-29).** Big batch with three Tier 1 renames per the meta-principle. 111 KB entries total (was 112 at B4 start — deleted `e-panel`, renamed 2 files, updated 2 more). Validator clean: 0 errors, 40 warnings (down from 47 in B3), 32 info notes (up from 28 — 4 new confidence-9 B4 entries SME-review-ready). Pending-stub punch list shrank 43 → 36.

## Tier 1 renames executed

1. **`substrates/acm-dibond.md` → `substrates/aluminum-composite-material.md`**
   - id field updated; display_name updated
   - Aliases now include: ACM, Dibond, Brushed Dibond, E-Panel, MAXmetal, Compbond, Compbond Valuepanel, Compbond X12, Alumalite, ACMlite, ACP
   - Bulk sed updated every cross-reference across the KB (54 entries touched)

2. **`substrates/pvc-sintra.md` → `substrates/pvc-sheet.md`**
   - id field updated; display_name updated
   - Aliases now include: PVC, expanded PVC, foamed PVC, Sintra, Celtec, Komatex, Palight, Versacel
   - Bulk sed updated every cross-reference

3. **`substrates/e-panel.md` DELETED**
   - E-Panel folded as alias on `aluminum-composite-material`
   - All cross-refs to `e-panel` redirected via sed pass
   - File-delete permission requested and granted

## Updates (existing entries with spec data + confidence raised)

| Entry | Confidence | Headline |
|---|---|---|
| `aluminum-composite-material` (renamed) | 7 → 9 | Authored from 3A Composites Dibond datasheet (July 2013), Dibond Sales Sheet (Dec 2019), MAXmetal spec data, Compbond brochure + color chart. Full per-brand spec table in body covering facer thickness, sheet sizes, finishes. |
| `pvc-sheet` (renamed) | 7 → 9 | Authored from Vycom Celtec User Manual Rev D (2016, 2804 lines), Celtec MSDS, Celtec FIRE variant manual. UL 1975 fire-test compliance confirmed. Bend radius (2× thickness), heat-conform dwell (30-40 sec/mm at 340°F), die-cut thickness limits all from the source. |
| `acrylic-sheet` | 7 → 9 | Authored from Plaskolite Capabilities, Fabrication Guide (1472 lines), OPTIX NG Non-Glare datasheet, MSC189 Sign Selector, plus ACRYLITE Cast and Extruded SDS + digital print info. Full OPTIX NG spec table (tensile 11,030 psi, Rockwell M-95, abrasion change-in-haze per ASTM D-1044, service temp 170-190°F). |
| `polycarbonate` | 6 → 9 | Authored from SABIC Lexan 9034 Datasheet + UL Cards + IBC publication + Polycarb Lamination guide. Full Lexan 9034 spec table (tensile 9000 psi, Rockwell M70, impact 12-16 ft-lb/in, heat deflection 270-280°F, brittle temp 211°F). |

## Pending-stub punch list — net cleared in B4

| Pending stub | Resolution |
|---|---|
| `alumalite-acm` | folded as alias on `aluminum-composite-material` |
| `acmlite-acm` | folded as alias |
| `epanel-acm` | folded as alias (entry deleted; redirected) |
| `celtec-pvc-sheet` | folded as alias on `pvc-sheet` |
| `komatex-pvc-sheet` | folded as alias |
| `palight-pvc-sheet` | folded as alias |
| `optix-acrylic` | folded as alias on `acrylic-sheet` |
| `acrylite-acrylic` | folded as alias |
| `lucite-acrylic` | folded as alias |

Validator's `PENDING_STUB_PREFIXES` list updated to drop these. Net: 7 stubs cleared (43 → 36).

## Findings from B4

1. **The meta-principle works at scale.** Three categorical entries absorbed nine brand-variant pending-stubs cleanly. Per Henry's playbook, brand-specific entries don't proliferate; the category entry carries the spec, the brands carry aliases. Future buyer language (customer says "I want Dibond") still resolves to the right entry via alias.

2. **Per-brand spec differentiation matters for ACM, not for PVC/acrylic.** ACM facer thickness varies meaningfully (0.005-0.012") across brands and affects routing/bending/dent-resistance behavior. PVC and acrylic brands are spec-equivalent at the signage level. The ACM entry now carries a per-brand spec table; PVC and acrylic entries treat brand as alias-only with a single spec layer.

3. **Celtec User Manual is a gold mine.** 2804 lines of fabrication technique (cutting / routing / bending / painting / printing / die-cutting / water jet). Useful beyond the substrate entry — feeds into `cnc-router-fabricate` workflow, Dave's fabrication SOPs, customer-facing PVC-vs-ACM-vs-coroplast decision guide.

4. **Plaskolite Acrylic Sheet Fabrication Guide is similarly substantial.** 1472 lines covering acrylic-specific fabrication (cutting, routing, polishing, bending, cementing, drilling, machining). Should feed Dave / fabrication-operator training.

5. **Lexan 9034 is uncoated standard grade.** UV-stabilized Margard (abrasion-resistant), XL10 (long-life UV), and other grades exist with different specs. Customer expectations for outdoor permanent polycarbonate signage need grade-specific disclosure.

## Cross-reference impact

The bulk sed pass updated cross-refs across substrates, products, workflows, labor, fulfillment folders. No errors after the pass — all references resolve cleanly. Specific entries touched include all the rigid-signage products (`flat-sign`, `dimensional-letters`, `ada-signage`, `backlit-signage`, `wayfinding-system`, `t3versaframe`, `pop-retail`, `pos-menu-signage`, `tradeshow-display`, `barricade-graphic`) plus workflows that run rigid substrates (`flatbed-print-hp-r2000`, `cnc-router-fabricate`, `mount-rigid-to-substrate`, `subsurface-print`).

## Deferred from B4

- ACM brand variants Alumalite (Laminators Inc.) and ACMlite (generic) — folded as aliases but no per-brand spec data in HONBLUE folder. Document as aliases only; flag as "obtain spec sheet from supplier" in SME log if HONBLUE actively quotes either.
- Polycarbonate UV-stabilized grade entries (Lexan Margard, XL10) — alternative grades flagged but not separate entries.
- Sabic Materials catalog reference — could become its own reference doc parallel to GP-1; deferred to B10 (reference docs cleanup).

## Validator state at B4 close

- **111 entries total** (was 112; net -1 = e-panel deletion - 0 new entries + 0 from rename)
- **0 errors**
- **40 warnings** (pending stubs, down from 47)
- **32 info notes** (confidence ≥8 + status draft — the SME-review punch list)
- **36 unique pending stubs** (down from 43)

## SME log updated

Per the playbook commitment, `_sme-questions.md` updated at B4 close:
- B4 closures section added at top
- Dave's section now has B4 additions: ACM brand stocking, ACM thicknesses, FR-core stocking, PVC brand confirmation, PVC thicknesses, acrylic brand stocking, cast vs extruded, OPTIX NG verification, polycarbonate stocking, edge-finishing capability, CNC routing parameters per substrate
- Last-updated marker bumped to B4

## Next: B5 (foam board family + Falconboard fork to `honeycomb-paperboard`) — includes `coroplast → corrugated-polypropylene` rename.
