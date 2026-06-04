# Spec Sheet Inventory & Action Map

Map of every PDF / JPG in `C:\Users\Henry Honblue\OneDrive - HONBLUE\Sales\Collateral\Products and Services\LFG\Material Spec Sheets\` (163 files) to the HONBLUE KB (LFG division). Generated 2026-05-29 to scope the substrate-update push.

**Action codes:**

- `UPDATE` — spec sheet matches an existing KB substrate entry; full rewrite to confidence 8+ using the official manufacturer doc
- `NEW` — net-new substrate / material HONBLUE uses, no KB entry yet; draft a full entry
- `STUB→FULL` — the spec sheet matches one of the 42 pending-reference IDs from the validator punch list; promote to a full entry
- `REFERENCE` — not a substrate; an MCS doc, instruction bulletin, color chart, SDS, etc.; lives in `_references/` (or is informational and cited by other entries)
- `MERGE` — content folds into an existing entry as a brand variant / configuration variant rather than its own entry
- `OUT-OF-SCOPE` — adhesives, paints, tooling, hardware — track existence but don't create KB entries

**Priority tiers:**

- **P1** — high-frequency, foundational (everything in fleet-wrap composition, the laminates that pair with vinyl, the ACM/PVC/acrylic that drive rigid signage)
- **P2** — common but not foundational (specialty films, alternate finishes, premium variants)
- **P3** — niche / aspirational (one-off products, color charts, specialty references)
- **P0** — reference docs and out-of-scope items (process at end if useful)

---

## Section 1 — 3M Vinyl Films & Wrap Films

### Existing entries to UPDATE

| File | Target ID | Priority | Notes |
|---|---|---|---|
| `3M 180.pdf` + `3M 180 SDS.pdf` + `3M 180 cV3 MSDS.pdf` + `3M IJ180Cv3-10 - Flammability Test Report per ASTM E84.pdf` | `3m-ij180cv3` | P1 | The Product Bulletin Henry was missing in Phase 1A. Closes the ASTM E84 gap. Promote confidence 7 → 9. |
| `3M 40C.pdf` | `3m-ij40` | P1 | The 40C Comply variant; current entry covers the family but with 2017 UK revision. Update with current US Product Bulletin. |
| `3M IJ35C.pdf` | `3m-ij35` | P1 | Adds the IJ35C variant detail. Existing entry covers IJ35 family; absorb 35C as primary stocked variant. |

### Net-new 3M vinyl entries (P1–P2)

| File | Proposed ID | Priority | Notes |
|---|---|---|---|
| `3M 1080.pdf` | `3m-1080` | P2 | 3M Wrap Film Series 1080 — color wrap (consumer/aftermarket but appears on HONBLUE retail page). |
| `3M 48C.pdf` + `3M 48C Flyer.pdf` | `3m-ij48c` | P2 | Controltac 48C — premium calendered, mid-tier between IJ40 and IJ180. |
| `3M IJ39.pdf` | `3m-ij39` | P2 | Print Wrap Film 39 — specialty wrap variant. |
| `3M 680CR Product Bulletin.pdf` | `3m-680cr` | P2 | Reflective vinyl — high-visibility signage, school zones, emergency. |
| `3M 7125.pdf` + `3m Opaque-7125-all-colors.jpg` | `3m-7125` | P2 | Scotchcal opaque cut vinyl — solid-color lettering, banner reinforcement. |
| `3M 7725.pdf` + `3M 7725SE300_PC_EU.pdf` | `3m-7725` | P2 | Scotchcal opaque variant — different gauge / application from 7125. |
| `3M 3635_PC.pdf` | `3m-3635` | P2 | Scotchcal translucent vinyl — backlit channel letter face. **Important for backlit-signage compositions.** |
| `3M Translucent-3630-all-colors.jpg` | `3m-3630` | P2 | Scotchcal Translucent 3630 — color chart only; pairs with channel letter face stock. Could MERGE into a 3M-translucent-family entry. |
| `3M 3662_10_ExtFGbase.pdf` | `3m-3662` | P3 | Envision exterior translucent film — backlit signage exterior face. |

---

## Section 2 — 3M Laminates

### Existing entries to UPDATE

| File | Target ID | Priority | Notes |
|---|---|---|---|
| `3M 8518 Article Information Letter.pdf` + `3M 8518 MSDS.pdf` | `3m-8518-laminate` | P1 | Confidence already 8; promote to sme-reviewed with article info letter cited. |
| `3M 3645 3647 Product Bulletin.pdf` + `3M 3645_Scotchcal Floor Overlam.pdf` | `3m-3645-floor-laminate` | P1 | Joint bulletin with 3647 — update entry, plus stub 3647 separately (below). |

### Pending stubs to STUB→FULL

| File | Target ID | Priority | Notes |
|---|---|---|---|
| `3M 8520 SDS.pdf` | `3m-8520-laminate` | P1 | SDS only — 3M matte overlaminate. Referenced as substitute in IJ180Cv3 and IJ40. Need full Product Bulletin from 3M rep for complete entry; SDS gets us partial coverage. |
| `3M 3645 3647 Product Bulletin.pdf` | `3m-3647-matte-floor-laminate` | P1 | Joint bulletin covers it; matte variant of 3645. |

### Net-new 3M laminate entries

| File | Proposed ID | Priority | Notes |
|---|---|---|---|
| `3M 8624 Brochure.pdf` + `3M 8624 SDS.pdf` + `3M 8624.pdf` | `3m-8624` | P2 | Scotchcal Print Protect overlaminate or edge sealer — needs PDF inspection to classify exactly. |
| `3M 8991.pdf` | `3m-8991` | P3 | Laminate variant — verify category in PDF. |
| `3M 8993.pdf` | `3m-8993` | P3 | Laminate variant — verify category in PDF. |

---

## Section 3 — 3M Window & Architectural Films

### Existing entries to UPDATE

| File | Target ID | Priority | Notes |
|---|---|---|---|
| `3M 8150 Brochure.pdf` + `3M 8150.pdf` | `3m-ij8150-clearview` | P1 | Updates current entry; both pieces are 3M-authoritative. |
| `3M 8170 Product Bulletin.pdf` + `3M 8170-P40 Paper Flyer.pdf` + `3M 8170-P50 Paper Flyer.pdf` + `Film 8170 P40 sample LowRes.pdf` | `3m-8170-perforated-window` | P1 | P40 and P50 variant details — current entry references both but with stock unconfirmed. |
| `3M Fasara Glass Finishes.pdf` | `3m-fasara-glass-finishes` | P2 | Current entry has January 2025 bulletin cited but unfetched; this PDF closes that gap. |
| `3M_DINOC 01.pdf` + `DiNoc from Fellers/*.jpg` (5 color samples) | `3m-di-noc` | P2 | PDF is product overview; JPG samples (240, 335, 777, 796, 940) are color references. Color refs MERGE into entry as documentation. |

---

## Section 4 — 3M Reference Documents (no substrate entry)

These become entries in `_references/` (parallel to existing `3m-mcs-warranty-bulletin`).

| File | Target ID | Priority | Notes |
|---|---|---|---|
| `3M MCS Warranty.pdf` + `3M Commercial Graphics Warranty Brochure.pdf` + `3m Warranty Latex Master.pdf` + `3m WarrantyBrochure_06.pdf` | `3m-mcs-warranty-bulletin` | P1 | UPDATE existing reference entry with the actual PDFs (current entry confidence 6 — promotable to 9 with these). |
| `3M MCS-HP Latex 1500 - HP 881 Latex Inks*.pdf` | `3m-mcs-hp-latex-881` | P1 | The actual MCS Component doc for HP 881 inks. **This is the verification the entire IJ180Cv3 entry has been waiting for** — locks MCS eligibility for HONBLUE's likely ink set. |
| `3M MCS-HP Latex 570 560 375 370 365 360 - HP 831 871 Latex Inks*.pdf` | `3m-mcs-hp-latex-831-871` | P1 | MCS Component for older 300/500 series with 831/871 inks — covers older HP Latex models if HONBLUE has one. |
| `3M MCS-HP Latex R1000 Plus R2000 Plus - HP 872 882 886 Latex Inks*.pdf` | `3m-mcs-hp-latex-872-882-886` | P1 | **MCS Component for R1000/R2000 — directly applicable to `flatbed-print-hp-r2000` workflow.** |
| `3M Cleaning and Maintenance 6-5-Instruction-Bulletin.pdf` | `3m-ib-6-5-cleaning-maintenance` | P2 | Instruction Bulletin 6.5 — feeds customer-care collateral derivation. |
| `3M GuideSmoothTexturedWallS.pdf` | `3m-textured-wall-guide` | P2 | Textured wall install guide; feeds `wall-window-graphic-install` labor entry. |
| `3M 162_Floor Graphics.pdf` | `3m-floor-graphics-guide` | P2 | Floor graphics application guide; pairs with `floor-graphic` product. |
| `3M Laminates.pdf` | `3m-laminates-overview` | P3 | Catalog overview; informational, low priority. |
| `3M High Performance Acrylic Adhesive 200MP Brochure.pdf` | `3m-200mp-mounting-adhesive` | P2 | Mounting tape used in dimensional-letters and channel-letter fabrication. Could MERGE as referenced product in those entries. |
| `3M Certifications.jpg` | `3m-certifications-image` | P3 | Useful as proof-point asset for the cert claims; not a structured entry. |

---

## Section 5 — ACM / Dibond / Solid Aluminum

### Existing entries to UPDATE

| File | Target ID | Priority | Notes |
|---|---|---|---|
| `3AComposites-DIBOND-Data-Sheet-201307.pdf` + `3A_SalesSheet_DIBOND_122019.pdf` | `acm-dibond` | P1 | Manufacturer-direct datasheet; update primary spec. |

### Net-new entries (acceptable substitutes / brand variants)

| File | Proposed ID | Priority | Notes |
|---|---|---|---|
| `MAXmetalSpecSheet.pdf` | `maxmetal-acm` | P2 | ACM brand variant — Laminators Inc / similar; adds to `acm-dibond` substitute list. |
| `compbond-acm-brochure.pdf` + `Compbond-ACM-Color-Chart-NEW.pdf` | `compbond-acm` | P2 | ACM brand variant — adds substitute option. |

---

## Section 6 — Acrylic Sheet

### Existing entry to UPDATE

The current `acrylic-sheet` entry is generic; Plaskolite and Acrylite documentation lets us promote it to confidence 8+ and add brand-variant substitutes.

| File | Target ID | Priority | Notes |
|---|---|---|---|
| `Plaskolite acrylic-sheet-fabrication-guide.pdf` + `Plaskolite capabilities-brochure.pdf` + `Plaskolite msc189_sign-selector-guide.pdf` | `acrylic-sheet` | P1 | Manufacturer-direct fabrication guide and sign selector — closes generic-spec gaps. |

### Pending stubs to STUB→FULL

| File | Target ID | Priority | Notes |
|---|---|---|---|
| `ACRYLITE Cast and Extruded_Acrylic Sheet Rod and Tube_US v2.0.pdf` + `ACRYLITE-digital-print-technical-information.pdf` | `acrylite-acrylic` | P2 | Acrylite (Roehm / Evonik) brand; on punch list. |
| `Plaskolite Extruded Acrylic Spec Sheet.pdf` + `Plaskolite OPTIX NG Non-Glare Acrylic Heavy Matte.pdf` + `Plaskolite Optix-NG.pdf` | `optix-acrylic` + `optix-ng-non-glare-acrylic` | P2 | Optix is the standard; Optix NG is the non-glare premium variant called out in honblue.com signage page. Two entries warranted. |

---

## Section 7 — PVC Sheet (Sintra / Celtec / Komatex / Palight)

### Existing entry to UPDATE

| File | Target ID | Priority | Notes |
|---|---|---|---|
| `Celtec MSDS Foamed PVC Sheets.pdf` + `Celtec-User-Manual_Rev-D_2016.pdf` + `Celtec-User-Manual_Rev-D_FIRE.pdf` | `pvc-sintra` | P1 | Celtec is the HONBLUE stocked PVC sheet brand (per spec sheet folder). Existing entry generic; update with Celtec specifics. **Or restructure**: rename existing entry to `celtec-pvc-sheet` and keep `pvc-sintra` as alias. |

### Pending stubs to STUB→FULL

| File | Target ID | Priority | Notes |
|---|---|---|---|
| (same Celtec PDFs above) | `celtec-pvc-sheet` | P1 | On punch list. **Decision needed**: is Celtec the canonical entry (with Sintra as alias), or is Sintra the canonical with Celtec as alias? Henry's call. |

No spec sheets for Komatex or Palight in folder → those punch-list items can be left as deferred-stub entries (informational only).

---

## Section 8 — Coroplast / Corrugated Plastic

No corrugated-plastic-specific spec sheets in folder (Cor-X, Signflute, etc. all stub-pending). Current `coroplast` entry stays.

**Decision needed**: do you want me to drop the `cor-x-corrugated-plastic` and `signflute-corrugated-plastic` punch-list refs, or keep them as deferred-stub placeholders?

---

## Section 9 — Foam Board / Lightweight Rigid

### Existing entry to UPDATE

| File | Target ID | Priority | Notes |
|---|---|---|---|
| `3A_FOMECOR.pdf` + `Encore Extreme-White-Foamboard.pdf` + `FalconboardFULLLINEbrochure.pdf` + `FalconboardR-all-white.pdf` + `FiberMark_DuoBoard_Eclipse_011.pdf` + `EcoBoard 539_datasheet.pdf` + `InteFoam_GraphicArt.pdf` | `foam-board` | P2 | Multiple brand spec sheets; current entry is generic. Either update existing as a family entry with brand variants in body, OR split into per-brand entries. **Recommendation**: keep `foam-board` as family entry with brand-variant detail; add new entries only if a brand has materially different spec (e.g., Falconboard is corrugated honeycomb, not foam — likely warrants its own entry as `falconboard-honeycomb`). |

### Net-new entry candidate

| File | Proposed ID | Priority | Notes |
|---|---|---|---|
| `FalconboardFULLLINEbrochure.pdf` + `FalconboardR-all-white.pdf` | `falconboard-honeycomb` | P2 | Honeycomb structure — distinct from foam-core; deserves separate entry. |
| `EcoBoard 539_datasheet.pdf` | (merge into `foam-board`) | P3 | Sustainable foam variant; merge as composition note. |

---

## Section 10 — Banners (Vinyl / Mesh / Fabric / Blockout)

### Existing entries to UPDATE

| File | Target ID | Priority | Notes |
|---|---|---|---|
| `Ultraflex UltimaPro 13oz.pdf` | `13oz-scrim-banner` | P1 | UltraFlex UltimaPro is a 13oz scrim variant; updates current generic entry. Resolves `ultraflex-jetflex-13oz` pending stub. |
| `UltraBlockout-Banner-Pro-15-oz.-TDS.pdf` | `18oz-blockout-banner` | P1 | UltraBlockout Pro is 15oz (not 18oz). **Decision needed**: rename the entry to `15oz-blockout-banner` or treat 15oz and 18oz as variants of a `blockout-banner` family. |
| `UlltraFlexStrip-Mesh-Pro-LTX-TDS.pdf` + `Ultraflex Strip-Mesh-Plus.pdf` | `mesh-banner` | P1 | Strip Mesh Pro and Strip Mesh Plus — UltraFlex variants; closes the mesh-banner spec gap. |
| `2037_datasheet - Polypropylene Blockout Banner.pdf` | (merge into `18oz-blockout-banner` or NEW `2037-polypropylene-blockout`) | P2 | Different chemistry (polypropylene vs PVC). May warrant separate entry. |

### Net-new entries

| File | Proposed ID | Priority | Notes |
|---|---|---|---|
| `UltraFlex Vulite-Pro.pdf` | `ultraflex-vulite-pro` | P2 | Premium banner — typically backlit-capable. |
| `Ultraflex Frontlit Sell Sheet.pdf` | `ultraflex-frontlit` | P2 | Frontlit banner — illuminated signage face. |
| `Ultraflex Wallscapes-Application.pdf` | `ultraflex-wallscapes` | P2 | Wall application banner — overlaps with wall-graphic substrate. |
| `Arlon DPF 8000.pdf` | `arlon-dpf-8000` | P2 | Arlon digital print film. |

### Reference docs

| File | Action | Notes |
|---|---|---|
| `Ultraflex MillerWeldmaster Specs.pdf` | REFERENCE | Banner welding equipment — supports `finishing-labor` entry. |
| `Webbing.pdf` | REFERENCE / OUT-OF-SCOPE | Banner reinforcement accessory. |

---

## Section 11 — Fabric / SEG

No new fabric-SEG-specific spec sheets that resolve `fabric-seg-banner` cleanly. WS Display folder (FabricFrames.pdf, ResortInstructions.pdf) is partner-side, not material-side. **Outsourced print routing through WS Display still unresolved.**

---

## Section 12 — Wallcovering

### Existing entries to UPDATE (and possibly split / rename)

The wallcovering layer is the most under-specified in current KB. Spec sheets enable major upgrades.

| File | Target ID | Priority | Notes |
|---|---|---|---|
| `Dreamscape Wallcovering.pdf` + `Dreamscape Wallcovering Arch Spec.pdf` + `Dreamscape_Vinyl_Wallcovering_SalesFlyer.pdf` | `type-ii-vinyl-wallcovering` | P1 | Dreamscape is the HONBLUE-stocked Type II brand. Current entry generic; update with Dreamscape specifics OR split: keep `type-ii-vinyl-wallcovering` generic and add `dreamscape-vinyl-wallcovering` as specific entry. |
| `DreamScape Terralon Architect's Specs.pdf` + `DreamScape Terralon Specs.pdf` | `non-woven-wallcovering` | P1 | Terralon is the non-woven product; same decision — generic vs branded entry. |
| `Dreamscape 20oz Wallcovering/*` (5 files inc. install instr, SDS) | `dreamscape-20oz-wallcovering` | P2 | Heavy commercial Type II; deserves its own entry — distinct durability tier from standard Dreamscape. |
| `InVinci Shanghai Grass.pdf` | `textile-wallcovering` | P2 | Shanghai Grass = grasscloth variant; updates generic textile entry. |

### Net-new entries

| File | Proposed ID | Priority | Notes |
|---|---|---|---|
| `Koroseal/WALLTALKERS-WALLCOVERING-INSTALLATION-INSTRUCTIONS_11_2020.pdf` + `Walltalkers-Specification-October-2020.pdf` | `koroseal-walltalkers-wallcovering` | P2 | Commercial vinyl wallcovering — dry-erase / writable wall variant. Distinct from Type II. |
| `ClearShield Wall Armor Product Info 7.6.17.pdf` | `clearshield-wall-armor` | P3 | Wall-protection overlaminate. |

### Reference / out-of-scope (adhesives)

| File | Action | Notes |
|---|---|---|
| `ROMAN PRO-880_TDS_011618.pdf` + `ROMAN PRO-880_Ultra_Clear_Strippable_Wallcovering_Adhesive_GHS_SDS_English.pdf` + `Roman/PRO-838_TDS.pdf` + `Roman/PRO-880_TDS.pdf` + `Roman/PRO-999_TDS.pdf` | REFERENCE: `roman-wallcovering-adhesives` | Paste-applied adhesives for `wallcovering-install` labor entry. Reference doc, not substrate. |

---

## Section 13 — Floor Laminates / Floor Graphics (non-3M)

### Net-new substrate entries

| File | Proposed ID | Priority | Notes |
|---|---|---|---|
| `Drytac-Polar-Grip-Protac-Floortex-200-Paired-Solution-Literature.pdf` | `drytac-polar-grip` + `drytac-protac-floortex-200` | P2 | Paired solution — print film + floor laminate. Two entries warranted. |
| `Drytac-Protac-Emerytex-NA-TDS-1.pdf` | `drytac-protac-emerytex` | P2 | Premium emery-textured floor laminate; alternative to 3M 3645. |
| `Jessup Matador_sell_sheet.pdf` | `jessup-matador-floor` | P3 | Floor laminate sell sheet — verify category. |

---

## Section 14 — Other Laminates / Specialty Films

### Net-new entries

| File | Proposed ID | Priority | Notes |
|---|---|---|---|
| `Legacy Floorguard Lam.pdf` | `legacy-floorguard-laminate` | P3 | Floor laminate variant. |
| `Legacy Polycarb 10mil Laminate.pdf` | `legacy-polycarb-10mil-laminate` | P2 | Polycarb overlaminate — durable wall and floor option. |
| `SEAL Heat Set Lams.pdf` | `seal-heat-set-laminate` | P3 | Heat-set lamination film — different process from cold-roll laminate. |
| `SEAL Pressure Sensative Lams.pdf` | `seal-pressure-sensitive-laminate` | P3 | Pressure-sensitive variant. |
| `HB dry-erase-vinyl.pdf` | `hb-dry-erase-vinyl` | P2 | HONBLUE-stocked dry erase substrate; specialty wall product. |
| `Flexcon 6180.pdf` | `flexcon-6180` | P3 | Specialty film — verify category. |
| `Flexcon JETbond_UVJ210.pdf` | `flexcon-jetbond-uvj210` | P3 | UV-curable bond film. |

### Pending stub to STUB→FULL

| File | Target ID | Priority | Notes |
|---|---|---|---|
| `Avery DPF 8000.pdf` | `avery-dpf-8000` | P2 | One of the Avery pending stubs has a real spec sheet — promote this one even if the wider Avery / Orafol stubs stay pending. |

---

## Section 15 — Wood

### Existing entry to UPDATE

| File | Target ID | Priority | Notes |
|---|---|---|---|
| `Baltic Birch Sveza Plywood.pdf` + `Sveza Plywood SDS.pdf` | `wood-substrate` | P2 | Sveza Baltic Birch is the HONBLUE-stocked wood substrate; closes the generic-wood gap. Could optionally split into `baltic-birch-sveza-plywood` if you want brand-specific tracking. |

---

## Section 16 — Polycarbonate

### Existing entry to UPDATE

| File | Target ID | Priority | Notes |
|---|---|---|---|
| `Polycarb/Lexan 9034 Data Sheet.pdf` + `Polycarb/9034 UL Card.pdf` + `Polycarb/9034 UL Yellow Card.pdf` + `Polycarb/9034v UL.PDF` + `Polycarb/IBC_Publlication[1].pdf` + `Polycarb Lamination.pdf` | `polycarbonate` | P2 | Lexan 9034 is the standard polycarbonate sheet; current entry generic — confirm with Lexan spec. |
| `Sabic Materials.pdf` | REFERENCE | Sabic = Lexan parent; catalog reference. |

---

## Section 17 — Specialty Substrates (new product entries possible)

### Acoustic panels (new category)

| File | Proposed ID | Priority | Notes |
|---|---|---|---|
| `Polysorb/0.5-PolySorb-Data-Sheet-05.03.2019.pdf` + `Polysorb/1-inch-A-Mount-06.14.2019.pdf` + `Polysorb/Images/*.jpg` + `Polysorb/Polysorb Colors *.jpg` | `polysorb-acoustic-panel` | P2 | Acoustic wall panels — a NEW substrate category. Not currently in vocab (substrate_category enum). **Vocab extension required**: add `acoustic_panel` to `substrate_category`. |

### A-frame / sandwich-board

| File | Proposed ID | Priority | Notes |
|---|---|---|---|
| `Plasticade Signicade Deluxe 24x36.pdf` + `Plasticade Signicade MDX 18x24.pdf` + `Plasticade Simpo II 22x28.pdf` | `plasticade-signicade-aframe` | P2 | Sidewalk A-frame sign hardware — **flagged in gap analysis as missing product**. Creates new `a-frame-sign` product entry. |

### Giclée / photo-paper substrates

| File | Proposed ID | Priority | Notes |
|---|---|---|---|
| `2063_datasheet - Artist Photo Paper Gloss.pdf` | `artist-photo-paper-gloss` | P3 | Fine-art / giclée print substrate — specialty. |
| `2064_datasheet - Artist Photo Paper Matte.pdf` | `artist-photo-paper-matte` | P3 | Matte variant. |

### Backdrops

| File | Action / ID | Priority | Notes |
|---|---|---|---|
| `CB Backdrop Template.pdf` + `CB Backdrop.pdf` | REFERENCE or NEW `cb-backdrop` | P3 | Step-and-repeat / event backdrop product — overlaps with `tradeshow-display` and `event-backdrop` use case. |

---

## Section 18 — Equipment / Workflow References

These update workflow entries, not substrate entries.

| File | Target | Notes |
|---|---|---|
| `HP Latex L360.pdf` | `latex-print-hp-latex` | Confirms model is HP Latex 360 — closes one of Stan's critical SME questions! Updates ink set to 831/871 family. |
| `zund_knife_material_spreadsheet.pdf` | `zund-contour-cut` | Knife matrix — adds operator reference to workflow entry. |
| `Digitel Instructions 100409.pdf` | REFERENCE or workflow | Verify what Digitel is — may be display fabrication system. |

---

## Section 19 — Partner / Outsource References

| File | Target | Notes |
|---|---|---|
| `Vista/VRS catalog 2026.pdf` + `Vista/VRS -Architectural Frames.pdf` | `wayfinding-system` product entry | Vista is HONBLUE's wayfinding partner; current entry references "Vista System Partner" but no spec backing. |
| `WS Displays/FabricFrames.pdf` + `WS Displays/ResortInstructions.pdf` | (partner ref doc) | WS Display flagged in gap analysis as outsource print partner; this is hardware side. |
| `OC sign_brochure_2017.pdf` | REFERENCE | OC sign brochure — verify partner. |
| `Testrite Mightee Mounts.pdf` | REFERENCE / `tradeshow-display` | Testrite is a tradeshow display outsource partner. |
| `exhibitors-handbook_catalog.pdf` | REFERENCE | Trade show / exhibitor reference. |

---

## Section 20 — Out-of-Scope / Hardware / Adhesives / Paints

Not substrates; tracked for completeness but no KB entry.

| File | Why excluded |
|---|---|
| `Loctite MSDS.pdf` + `Loctite Tech Data Sheet.pdf` | Fabrication adhesive — supports dimensional-letters / ADA fabrication; reference only. |
| `PPG 70-150 -00401545.pdf` + `PPG 70-510 documentSearchInnerFrame.aspx.pdf` + `PPG 70-510.pdf` | Industrial coatings / paints — signage finishing; reference only. |
| `SW SuperPaint Exterior.pdf` + `SW SuperPaint Interior.pdf` + `SW-SUPERPAINT-EXT.pdf` + `SW-SUPERPAINT-INT.pdf` | Sherwin-Williams paints — signage / dimensional letter finishing; reference only. Duplicate files. |
| `Toggler Alligator Anchors.pdf` | Install hardware — supports rigid-sign-install labor; reference only. |
| `UL-TCAEC-2014-Fall-v3.pdf` | UL trade publication — reference. |
| `korographics_early_warn_effect.pdf` | Color shift / wear notes — reference for failure-mode docs. |

---

## Headline counts

| Category | Count |
|---|---|
| Existing entries to UPDATE | **17** (raises most P1 substrate entries to confidence 8+) |
| Pending stubs to STUB→FULL | **6** (closes 6 of 42 punch-list refs with real specs) |
| New substrate entries to draft | **~32** (32 NEW + variant decisions) |
| New reference docs | **~14** |
| Vocab extension required | 1 (substrate_category: add `acoustic_panel`) |
| Out-of-scope (tracked, no entry) | ~12 |
| **Total entries impacted** | **~69 KB changes** |

The 42-item punch list shrinks to ~25 still-deferred refs after this pass (mostly the brand-substitute substrates with no spec sheet in the folder: Komatex, Palight, Cor-X, Signflute, some Avery/Orafol variants, 4star, Greenstar, Duratex, etc.).

---

## Recommended batch order

| Batch | Scope | Why this order |
|---|---|---|
| **B1: 3M vinyl films + MCS docs** | Sections 1, 4 (HP Latex MCS components) | Highest-leverage. Closes IJ180Cv3 confidence gap, locks MCS chain. Resolves Stan's #1 critical SME question (HP Latex model + ink set). |
| **B2: 3M laminates** | Section 2 | Pairs with B1 — fleet-wrap and floor-graphic compositions both need it. |
| **B3: 3M window films + DI-NOC + Fasara** | Section 3 | Closes window-graphic and Fasara update. |
| **B4: ACM + acrylic + PVC + polycarbonate** | Sections 5, 6, 7, 16 | The rigid signage tier. |
| **B5: Foam board family + Falconboard split** | Section 9 | Decide split vs single-entry approach. |
| **B6: Banners (UltraFlex family + 2037)** | Section 10 | Banner-vinyl / mesh / blockout updates. |
| **B7: Wallcovering (Dreamscape / Terralon / Koroseal / Shanghai Grass)** | Section 12 | Biggest substrate-tier upgrade — currently lowest-confidence layer. |
| **B8: Floor laminates non-3M + other laminates** | Sections 13, 14 | Drytac / Legacy / SEAL specifics. |
| **B9: Specialty substrates (Polysorb, Plasticade, photo paper)** | Section 17 | Includes vocab extension for acoustic_panel + new a-frame product. |
| **B10: Wood + reference docs cleanup** | Sections 15, 4 (remaining), 18, 19 | Workflow/equipment updates, partner refs. |

---

## Decisions you need to make before B1

1. **Celtec vs Sintra canonical** — current entry is `pvc-sintra`; HONBLUE stocks Celtec. Canonical entry name should be?
2. **Foam board family vs split** — keep `foam-board` as family entry with brand variants in body, OR split into per-brand entries (FOMECOR, Encore, EcoBoard, FiberMark, InteFoam). Falconboard is honeycomb (different structure) — separate entry recommended either way.
3. **Wallcovering generic vs branded** — keep generic `type-ii-vinyl-wallcovering` + add branded `dreamscape-vinyl-wallcovering`, OR collapse generic and let Dreamscape BE the Type II entry?
4. **15oz vs 18oz blockout banner** — current entry is `18oz-blockout-banner`; UltraBlockout Pro is 15oz. Rename, or treat as variants of a `blockout-banner` family?
5. **Drop deferred stubs for substrates with no spec sheet** (Komatex, Palight, Cor-X, Signflute, etc.) or keep as informational placeholders?
6. **MCS Component docs as their own reference entries** (3 separate entries per ink set) or one combined `3m-mcs-hp-latex-components` reference?
7. **Acoustic panel — add to vocab** as `substrate_category: acoustic_panel`?

Each decision is small but each shapes a batch's output. Confirm before B1.

Last updated: 2026-05-29 (Phase 1A inventory complete; awaiting batch-start approval)
