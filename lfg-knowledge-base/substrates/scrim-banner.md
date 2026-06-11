---
id: scrim-banner
display_name: Scrim Vinyl Banner (UltraFlex UltimaPro / Normandy / JetFlex / Vulite Pro and other PVC-coated polyester-scrim banner variants)
manufacturer: multiple (UltraFlex Systems — UltimaPro / Normandy / JetFlex / Vulite Pro / SuperPrint / UltraBanner / ProFlex / Billboard Plus families; 4 Star; others)
substrate_category: banner_scrim
environment: [indoor, outdoor]
durability_class: medium
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from UltraFlex Ultima Pro FL 13 oz. TDS (`Material Spec Sheets/Ultraflex UltimaPro 13oz.pdf`,
  06/2019), UltraFlex Vulite Pro BL 15 oz. TDS (`UltraFlex Vulite-Pro.pdf`, 7/2015), and
  UltraFlex Front-lit Banner Material catalog (`Ultraflex Frontlit Sell Sheet.pdf`) covering the
  full UltraFlex front-lit product line.
  Confidence raised from 7 → 9.
  **B6 RENAME PER META-PRINCIPLE**: entry was previously `13oz-scrim-banner`. Renamed to
  `scrim-banner` per Henry's pick 4b in `_batch-playbook.md` — weight (8/10/13/15oz) is a
  body-level variant, not an ID component. The UltraFlex catalog covers 7-15oz scrim banner
  products under multiple sub-brands; all fold as aliases.
  Spec confirmations from the PDFs:
   - **UltraFlex Ultima Pro FL 13 oz. Matte** (TDS 06/2019): 100% PES support cloth; 1100x1100
     dtex (1000x1000 denier); PVC coating; 440 g/m² total weight; tensile 2000x1800 N/5cm
     (228.4x205.6 lbs/in); tear 270x230 N (60.7x51.7 lbs); NFPA701 / Title 19 / CSFM flame
     resistance; -20°C low-temp no-crack; RF-weldable; widths 38"/54"/63"/98"/126"/196"
     (0.965-5.00m); HP Latex certified; applications: boulevard, banner, billboard, tradeshow,
     building, display, truckside (clip-in).
   - **UltraFlex Vulite Pro BL 15 oz.** (TDS 7/2015): 15 oz BACK-LIT substrate for illuminated
     indoor / short-term outdoor; smooth print surface engineered to avoid flow marks when
     back-lit; matte AND gloss finishes; 510 g/m² total weight; tensile 2065x1773 N/5cm;
     tear 206x167 N; NFPA701 / Title 19 / CSFM / B1; RF-weldable; fungus-treated; widths 54",
     98", 126", 196"; applications: backlit, banner, billboard, display.
   - **UltraFlex Front-lit catalog**: includes Ultima Supreme-R FL (15 oz, REACH-compliant,
     fire-resistant), Ultima Pro FL (13 oz matte), Normandy Pro FL (13 oz, 1000x1000 high-tenacity
     yarn — strongest 13oz on market), Normandy Eclipse FL (black-back variant for hanging signs
     with opacity), JetFlex FL (13 oz premium; widths 30-80"; same face film as Normandy Pro;
     called Normandy Pro at 98"+), ProFlex FL (13 oz economical alternative to JetFlex /
     Normandy), SuperPrint Smooth Banner FL (10 oz indoor smooth-face; 750ft rolls for
     screen-print machines), UltraBanner FL (10 oz indoor smooth; 30-80" widths; 64" matte
     328' rolls), BillBoard Plus Eclipse FL (8.5 oz black-backed billboard; 150-196" / 328'),
     SuperPrint Economy FL (8 oz; low-cost short-term; 38-126"), SuperPrint Economy Eclipse FL
     (7 oz black-backed billboard; 150" / 196" / 328'-roll).
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B6 rename + rewrite from UltraFlex Ultima Pro 13oz / Vulite Pro 15oz / Front-lit catalog)

aliases:
  - 13oz scrim
  - 13oz scrim banner          # Phase 1A canonical naming
  - 10oz scrim
  - 15oz scrim
  # UltraFlex front-lit family
  - Ultima Pro FL              # 13 oz matte (the document referenced)
  - Ultima Pro
  - UltimaPro
  - Ultima Supreme-R FL        # 15 oz premium REACH-compliant
  - Normandy Pro FL            # 13 oz; 1000x1000 high-tenacity; 98"+ widths
  - Normandy Eclipse FL        # 13 oz black-backed
  - JetFlex FL                 # 13 oz; same face as Normandy Pro at 30-80" widths
  - ProFlex FL                 # 13 oz economical
  - SuperPrint Smooth Banner FL # 10 oz indoor smooth
  - UltraBanner FL             # 10 oz indoor smooth
  - BillBoard Plus Eclipse FL  # 8.5 oz black-backed billboard
  - SuperPrint Economy FL      # 8 oz light short-term
  - SuperPrint Economy Eclipse FL # 7 oz black-backed billboard
  - Billboard 520 Eclipse FL
  - Vulite Pro                 # 15 oz BACKLIT (BL — different sub-category but same scrim family)
  - Vulite Pro BL
  # Other brand variants
  - 4 Star Banner
  - 4Star 13oz Banner
  - JetFlex
  - Normandy
  - banner vinyl
  - PVC banner
  - polyester-scrim banner

suitable_use_contexts:
  - outdoor_event_short
  - outdoor_temporary
  - outdoor_permanent
  - indoor_temporary
  - indoor_permanent

not_suitable_for:
  - fleet
  - marine_adjacent (use specialty marine banner or expect short life)
  - floor_traffic

typical_workflows:
  - latex-print-hp-latex
  - uvgel-print-canon-colorado
  - zund-contour-cut

typical_finishes:
  - none (banner is typically finished with grommets, hems, pole pockets — not laminated)
  - 3m-8519-laminate (rare; used only for specialty high-abrasion banner applications)

certifications: []

manufacturer_warranty_mainland:
  outdoor_years_unprinted: 2-5 years depending on placement and care (industry-general claim)
  removability: temporary (banner is removable; hung not adhered)

typical_widths:
  - 38in
  - 50in
  - 54in
  - 63in
  - 84in
  - 120in (10ft) - for seamless large banner
  - 180in (15ft) - for seamless oversized

adhesive_type: N/A (banner is hung, grommeted, or tensioned — no adhesive)
removability: temporary (hung; not adhered)
preferred_supplier: Sun Supply, Grimco, Fellers (industry-standard banner distribution); brand options include Ultraflex JetFlex, 4 Star, Sun Supply SuperPrint

substitute_substrates:
  direct_equivalent: []
  # All scrim-banner brand variants (UltraFlex full front-lit family, 4 Star, Sun Supply) are
  # folded as aliases on this entry per meta-principle. Weight (8/10/13/15 oz) is a body-level
  # variant; sub-brand naming (Normandy / JetFlex / ProFlex / Ultima / SuperPrint / Vulite Pro)
  # captures the specific product but the category is single.
  acceptable_substitute:
    - blockout-banner   # heavier; double-sided capable
    - mesh-banner       # wind-permeable alternative for high-wind exterior
  emergency_substitute: []
substitute_notes: |
  Scrim banner is a commodity category at the macroscale — most 13 oz scrim banner products
  are functionally equivalent across vendors at the spec level. UltraFlex sub-brand naming
  reflects price / quality / volume tiers within the category. The decision logic by weight:

  - **7-8 oz (SuperPrint Economy / BillBoard Plus Eclipse 8.5)**: short-term promotional;
    cost-driven; billboard one-pass printing
  - **10 oz (SuperPrint Smooth / UltraBanner FL)**: indoor smooth-face POP / display
  - **13 oz (Ultima Pro FL / Normandy Pro / JetFlex / ProFlex)**: industry-default outdoor
    banner; 1000x1000 high-tenacity yarn (Normandy / JetFlex) for strongest 13oz
  - **15 oz (Ultima Supreme-R / Vulite Pro BL)**: heavy-duty (Supreme-R) or backlit (Vulite
    Pro BL) — 15oz tier where weight / illumination justifies premium

  Substitution UP-tier (to `blockout-banner` 15-18 oz) appropriate when customer needs
  double-sided printing OR more weight / wind resistance.
  Substitution to `mesh-banner` appropriate for high-wind exterior (fence wrap, building wrap,
  outdoor in trade-wind conditions).
  No MCS warranty considerations (banners are outside the 3M MCS system).

source_documents:
  - Material Spec Sheets/Ultraflex UltimaPro 13oz.pdf          # Ultraflex Ultima Pro FL 13 oz TDS 06/2019
  - Material Spec Sheets/UltraFlex Vulite-Pro.pdf              # Ultraflex Vulite Pro BL 15 oz TDS 7/2015
  - Material Spec Sheets/Ultraflex Frontlit Sell Sheet.pdf     # Front-lit Banner Material full catalog
  - Material Spec Sheets/Ultraflex MillerWeldmaster Specs.pdf  # Banner welding equipment (finishing reference)

division: lfg

legal_implications:
  - weight-tier-substitution-disclosure          # 7/8/10/13/15 oz tiers materially different per use case
  - flame-resistance-jurisdiction-disclosure     # NFPA701 / Title 19 / CSFM may be required per venue / jurisdiction
  - banner-finishing-scope-clause                # grommets / hemming / pole pocket fabrication is separate scope
  - hp-latex-certified-disclosure                # all UltraFlex front-lit products are HP Latex certified (relevant to MCS-adjacent claims)
  - sub-brand-tier-disclosure                    # Normandy / JetFlex (1000x1000 yarn) is the strength tier; ProFlex is the economical alternative; customer expectation-setting matters

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: banner_substrate
legacy_sku_aliases:
  - JET1210
  - JET1225
  - JET1245
  - JET1246
stocking_status: stocked
---

# 13oz Scrim Vinyl Banner (industry-standard outdoor banner material)

## What it is [industry_standard]

The workhorse banner substrate of the LFG industry — fiber-reinforced PVC vinyl banner material at 13 mil thickness with a 500D x 500D weave pattern. The fiber scrim reinforcement gives the banner tear resistance and dimensional stability while keeping the substrate light enough to hang and ship efficiently. Industry-standard outdoor durability is 2-5 years depending on placement, exposure, and care.

13oz scrim is the most-commonly-used banner material across the LFG industry — used for outdoor event banners, retail storefront banners, construction site signage, indoor hanging banners, trade-show vinyl backdrops, and most other "I need a banner" use cases. The substrate is sold by multiple vendors under brand names (Ultraflex JetFlex, 4 Star Banner, Sun Supply SuperPrint, and others) with essentially equivalent technical specifications.

## When to use it [industry_standard]

The default banner substrate for:

- **Outdoor event banners** — concerts, festivals, weekend promotions, short-term outdoor branding
- **Outdoor temporary banners** — construction site signage (months-duration), seasonal retail promotion, real estate signs
- **Outdoor permanent banners** — long-term outdoor brand banners on building exteriors, pole-mounted banners
- **Indoor hanging banners** — retail interior, conference centers, lobbies, atriums
- **Indoor trade-show banners** — booth backdrops where SEG/fabric isn't required
- **Sports field banners** — outfield signage, sideline branding
- **Real estate signage** — yard signs, property identification

Standard finishing options: grommets at corners and/or every 24-36 inches; hemmed edges for tear resistance; pole pockets for pole-mount installation; D-rings or web loops for tension-mount.

## When not to use it [industry_standard]

- **Fleet vehicle applications** — banner is not an adhesive vinyl; use vehicle wrap film instead
- **Marine-adjacent permanent installation** — banner degrades faster than spec in salt exposure
- **Floor graphics** — wrong substrate class entirely
- **High-wind exterior** — use mesh banner (perforations let wind pass through; reduces wind load on structure)
- **Backlit or illuminated applications** — use specialty backlit banner material
- **Premium-quality tradeshow display** — use SEG fabric for the tensioned-frame premium look
- **Indoor architectural permanent installations** where wall graphic would look more professional — banner reads as "temporary"

## Manufacturer specifications [industry_standard]

Industry-standard 13oz scrim banner specifications (consistent across major vendors):

- **Construction**: PVC vinyl with polyester scrim reinforcement
- **Weight**: 13 ounces per square yard
- **Thickness**: 13 mil
- **Weave pattern**: 500D x 500D (500 denier polyester scrim)
- **Finish options**: gloss or matte (vendor-dependent)
- **Tear strength**: high (scrim-reinforced)
- **Waterproofing**: water-resistant (PVC base)
- **UV stability**: 2-5 year mainland outdoor durability (industry-general claim)
- **Compatible ink types**: solvent, eco-solvent, UV, latex, screen printing
- **Compatible printers**: any wide-format LFG roll-to-roll press (HP Latex, Canon Colorado, eco-solvent, solvent)

Brand-specific variations may include:

- Coating treatments for improved print quality on some vendors
- Specific grommet/hem reinforcement
- Anti-curl additives for flatness during install

References: Ultraflex JetFlex 13oz datasheet (Grant Graphics, Sun Supply); 4 Star Banner specifications; Primoprint and We The Printers commerce listings; Laird Plastics general banner-material overview.

## Industry-standard usage [industry_standard]

The LFG-industry approach to 13oz scrim banner production:

1. **Print on roll-to-roll press** — latex (HP Latex) or UVgel (Canon Colorado) most common; eco-solvent and solvent also work
2. **Visual QC at unload** — banner is print-mostly-uniform substrate; banding and color drift are the main QC concerns
3. **Finishing per customer specification**:
   - Grommets at corners (minimum) and additional grommets every 24-36 inches around perimeter for larger banners
   - Hemmed edges for tear resistance (typically 1" hem with sewn or heat-welded edge)
   - Pole pockets for pole-mount installations
   - D-rings or web loops for tension-mount
4. **Roll or fold for shipping/handoff** — large banners typically rolled on tube; smaller banners may fold

Industry-standard banner production is HIGH VOLUME and LOW COST — banners are the entry-level LFG product for many customers. Production efficiency matters more than premium finishing quality.

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when finishing operator / Stan reviews.)*

- HONBLUE's primary 13oz scrim vendor: TBD (Ultraflex? 4 Star? Sun Supply?)
- HONBLUE-stocked widths and finishes (gloss/matte): TBD
- Standard Caldera profile for 13oz scrim: TBD
- HONBLUE grommet placement standard: TBD (typically corners + every 24-36 inches)
- HONBLUE hemming standard: TBD (sewn or heat-welded; 1" typical)
- Common HONBLUE customer banner sizes (typical job profile): TBD

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

13oz scrim banner durability in Hawaii conditions is generally consistent with mainland — the substrate handles UV and humidity reasonably well, though edge frays accelerate in salt-air environments. Heuristic-based starting estimates pending HONBLUE field data:

- **Outdoor event (under 30 days)**: full quality through use
- **Outdoor temporary (1-12 months)**: maintains quality through expected duration
- **Outdoor permanent (multi-year)**: ~2-3 years in Hawaii vs. 3-5 years mainland; UV fading and edge wear are the dominant failure modes
- **Marine-adjacent / harbor area**: ~1-2 years before noticeable degradation

Hawaii-specific install considera