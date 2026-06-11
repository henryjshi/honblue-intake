---
id: blockout-banner
display_name: Blockout Banner (UltraBlockout Pro 15oz, Legacy 2037 Polypropylene, Duratex, Greenstar and other opaque-core double-sided printable banner variants)
manufacturer: multiple (Ultraflex Systems — UltraBlockout Pro; Legacy — 2037 Polypropylene Blockout; Duratex; Greenstar; 4 Star; others)
substrate_category: banner_scrim
environment: [indoor, outdoor]
durability_class: medium
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from Ultraflex UltraBlockout Banner Pro 15 oz. TDS in HONBLUE's
  `Material Spec Sheets/UltraBlockout-Banner-Pro-15-oz.-TDS.pdf` (UltraFlex Systems Inc. dated
  06/2019) and Legacy 8-mil Satin Polypropylene Blockout Banner datasheet
  (`Material Spec Sheets/2037_datasheet - Polypropylene Blockout Banner.pdf`).
  Confidence raised from 7 → 9.
  **B6 RENAME PER META-PRINCIPLE**: entry was previously `18oz-blockout-banner`. Renamed to
  `blockout-banner` per Henry's pick 4b in `_batch-playbook.md` — weight is a body-level variant,
  not an ID component. Industry "blockout banner" category covers multiple weights and chemistries
  (15oz UltraBlockout Pro PVC-scrim, 18oz Duratex/Greenstar, 8-mil Legacy polypropylene). All
  share the defining characteristic: an opaque core/blockout layer enabling two-sided printing
  without bleed-through.
  Spec confirmations:
   - **UltraBlockout Banner Pro 15 oz.** (Ultraflex Systems Inc., TDS 06/2019): 510 g/m² total
     weight; polyester support cloth; 275 x 550 dtex (250 x 500 denier); PVC coating; tensile
     770 x 906 N/5cm (88 x 103.5 lbs/in); tear 23.5 x 39.2 N (5.28 x 8.81 lbs); flame NFPA701,
     Title 19, CSFM, ASTM E84, B1; RF weldable; fungus-treated; widths 54", 63", 80", 98", 126"
     (1.37, 1.60, 2.03, 2.50, 3.20 m); HP Latex certified; applications include backlit,
     banner, billboard, blockout, building wrap, display systems, truckside.
   - **Legacy 2037 Polypropylene Blockout** (8 mil ±1, 120 GSM ±10%): satin finish, 100% opaque,
     polypropylene base; ISO Blue Whiteness 90; CIE Ganz 97; gloss 13 @ 60° ±10%; print-side-out
     on 3" core; 100 ft rolls in 36" or 60" widths; latex / ecosolvent / UV compatible; 2-year
     indoor shelf life at 50-80°F; designed for trade show display, durable posters, window
     application with mounting adhesive, low-cost roll-up.
   - Different chemistry / construction tiers — UltraBlockout Pro is PVC-coated polyester scrim
     (heavy-duty), Legacy 2037 is polypropylene paper-tier (instant-dry posters/displays).
     Both serve the "two-sided printing without bleed-through" requirement.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B6 rename + rewrite from UltraBlockout Pro 15oz TDS + Legacy 2037 Polypropylene Blockout)

aliases:
  - 18oz blockout
  - 18oz blockout banner       # Phase 1A canonical naming
  - 15oz blockout
  - UltraBlockout Pro          # Ultraflex brand
  - UltraBlockout Banner Pro
  - Duratex 18oz Blockout
  - Greenstar DB18B
  - Legacy 2037
  - 2037 Polypropylene Blockout
  - Legacy Polypropylene Blockout
  - double-sided banner
  - opaque banner
  - blockout vinyl banner
  - two-sided print banner

suitable_use_contexts:
  - outdoor_event_short
  - outdoor_temporary
  - outdoor_permanent
  - indoor_temporary
  - indoor_permanent
  - wayfinding

not_suitable_for:
  - fleet
  - marine_adjacent (use specialty marine banner)
  - floor_traffic

typical_workflows:
  - latex-print-hp-latex
  - uvgel-print-canon-colorado
  - zund-contour-cut

typical_finishes:
  - none (banner finished with grommets, hems, pole pockets — not laminated)

certifications: []

manufacturer_warranty_mainland:
  outdoor_years_unprinted: 3 (fade-resistant outdoor per vendor claims; verify)
  indoor_years_unprinted: 20 (some vendor claim; treat as optimistic upper bound)
  removability: temporary (banner is hung, not adhered)

typical_widths:
  - 38in
  - 50in
  - 54in
  - 63in
  - 84in
  - 120in (10ft)
  - 196in (16+ft) — seamless for very large pole-banner sequences

adhesive_type: N/A (banner is hung; no adhesive)
removability: temporary (hung)
preferred_supplier: Grimco (Duratex), Ultraflex, Sun Supply, others depending on HONBLUE relationship

substitute_substrates:
  direct_equivalent:
  direct_equivalent: []
  # All blockout banner brand variants (Ultraflex UltraBlockout Pro, Legacy 2037 Polypropylene,
  # Duratex 18oz, Greenstar DB18B) are folded as aliases on this entry per meta-principle.
  # Weight (15oz / 18oz) and chemistry (PVC-coated scrim vs polypropylene) are body-level variants.
  acceptable_substitute:
    - scrim-banner   # single-sided only; lighter; lower cost
  emergency_substitute: []
substitute_notes: |
  Blockout banner is differentiated from single-sided scrim banner by THREE features:
  1. Opaque blockout middle layer (or polypropylene base with blockout coating) — enables
     true double-sided printing with zero show-through
  2. Higher weight (15-18 oz PVC-scrim, vs ~13 oz single-side scrim) OR distinct polypropylene
     base chemistry (Legacy 2037)
  3. Better long-term durability for outdoor and permanent applications (scrim variants)
  Substituting DOWN to single-sided scrim banner loses double-sided capability — acceptable
  only when the customer doesn't need double-sided AND budget is constrained.
  Weight / chemistry decision logic:
  - **15 oz PVC-scrim (UltraBlockout Pro)**: heavy-duty outdoor / longer-life pole banner;
    PVC chemistry; widths 54-126"
  - **18 oz PVC-scrim (Duratex, Greenstar)**: heaviest tier; longest outdoor life; premium
    pole banner / building wrap
  - **8 mil polypropylene (Legacy 2037)**: light-tier instant-dry posters / window applications
    with mounting adhesive / low-cost roll-up; trade-show displays; not for outdoor permanent

source_documents:
  - Material Spec Sheets/UltraBlockout-Banner-Pro-15-oz.-TDS.pdf
  - Material Spec Sheets/2037_datasheet - Polypropylene Blockout Banner.pdf

division: lfg

# ===== Legal implications =====
legal_implications:
  - weight-tier-substitution-disclosure       # 15 vs 18 vs 8-mil polypropylene materially different — customer expectation per spec
  - chemistry-substitution-disclosure         # PVC-coated scrim vs polypropylene base behaves differently in printing / handling
  - flame-resistance-jurisdiction-disclosure  # NFPA701 / Title 19 / CSFM / ASTM E84 / B1 may be required per venue / jurisdiction
  - blockout-opacity-warranty-clause          # opacity claim (100% for Legacy 2037) is the defining product spec
  - banner-finishing-scope-clause             # grommets / hemming / pole-pocket fabrication is separate scope from substrate

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: banner_substrate
legacy_sku_aliases:
  - JET1230
  - JET1235
stocking_status: stocked
---

# 18oz Blockout Banner (heavy-duty double-sided opaque vinyl banner)

## What it is [industry_standard]

The premium banner substrate for double-sided printing. Per industry distributor documentation, 18oz blockout is a heavy-weight PVC vinyl banner at 1000D x 1000D denier weave with an opaque blockout middle layer that prevents light from passing through. This blockout layer enables true double-sided printing — graphics on both sides remain crisp and saturated without showing through to the other side.

The product is the de facto industry standard for pole banners, double-sided hanging banners, and any banner application where two faces of the banner are visible and each needs its own graphic.

## When to use it [industry_standard]

The right banner substrate when ANY of the following apply:

- **Double-sided printing required** — pole banners (visible from both sides of the street), hanging banners between buildings, banners suspended in atriums with viewers from multiple angles
- **Heavy weight required** — large outdoor banners where weight contributes to wind resistance; pole banners where the additional weight produces a cleaner hang
- **Multi-year outdoor durability** — 18oz outperforms 13oz scrim on long-term outdoor service life by a meaningful margin
- **Premium presentation matters** — the heavier substrate has a more substantial visual presence and is positioned as the "professional" banner tier
- **Pole banner systems** — purpose-built pole banner brackets typically specify blockout banner for proper appearance and durability

Common buyer scenarios:

- City/municipality pole banner programs (welcome banners, event promotion)
- Outdoor stadium and arena banners
- Long-term outdoor building branding
- Hanging banners in retail and hospitality
- Convention center and hotel atrium banners
- Festival and event banners visible from multiple viewing angles

## When not to use it [industry_standard]

- **Single-sided budget banner work** — overkill; use 13oz scrim for cost savings
- **Short-term promotional banner** — overkill; 13oz handles 30-day to 6-month applications well
- **Lightweight indoor hanging banner** — the additional weight may stress hanging hardware unnecessarily
- **Mesh required (high wind)** — use mesh banner instead
- **Fabric look required** — use SEG fabric instead
- **Fleet vehicle applications** — wrong substrate class; use vehicle wrap film

## Manufacturer specifications [industry_standard]

Industry-standard 18oz blockout banner specifications (consistent across major vendors):

- **Construction**: PVC vinyl, double-coated with opaque blockout middle layer, polyester scrim reinforcement
- **Weight**: 18 ounces per square yard
- **Weave**: 1000D x 1000D (1000 denier polyester scrim, heavier than 13oz)
- **Finish**: matte on both sides (most common); some gloss variants available
- **Opacity**: 100% — opaque blockout layer prevents light show-through
- **Double-sided printability**: yes — both sides print independently with no show-through
- **Tear strength**: high; heavier scrim provides better tear resistance than 13oz
- **UV durability (outdoor unprinted)**: typically 3 years (vendor claims; verify per specific vendor)
- **Indoor durability**: up to 20 years (vendor claims; optimistic upper bound for indoor low-UV use)
- **Compatible ink types**: solvent, eco-solvent, UV, latex, screen printing
- **Compatible printers**: any wide-format LFG roll-to-roll press

References: Grimco Duratex 18oz Double-Sided Banner specifications; Greenstar DB18B specifications; Ultraflex Pole Banner Blockout; Power Graphics 18oz Blockout Scrim; 4over 18oz Double Sided Blockout Banner; multiple corroborating commerce listings.

## Industry-standard usage [industry_standard]

The LFG-industry approach to 18oz blockout banner production:

1. **Print one side on roll-to-roll press** — latex (HP Latex) or UVgel (Canon Colorado) most common
2. **Re-feed or roll-handle for second side print** — workflow varies; some presses register both sides in one pass with dual-side capability; most shops print sides sequentially
3. **Allow appropriate dwell between sides if same-roll workflow**
4. **Visual QC at unload** — check both sides for banding, color drift, registration
5. **Finishing per customer specification**:
   - Grommets at corners and around perimeter (every 24-36 inches for larger banners)
   - Pole pockets sewn or welded (top and bottom for pole banners)
   - Hemmed edges for tear resistance
   - Reinforcement at high-stress points (corners, mounting hardware contact)
6. **Roll for shipping/handoff** — large banners on tube; smaller can fold but blockout banner is heavy enough that creases are visible

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when finishing operator / Stan reviews.)*

- HONBLUE primary 18oz blockout vendor: TBD
- HONBLUE-stocked widths and finish variants: TBD
- Standard Caldera profile for 18oz blockout (heavier weight may require different feed tension and curing profile): TBD
- HONBLUE double-sided print workflow — sequential or registered? Operator process? TBD
- HONBLUE pole-pocket fabrication method (sewn vs. welded) and quality standard: TBD
- Common HONBLUE customer job profiles (pole banner programs? stadium? hotel atrium?): TBD

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

18oz blockout banner durability in Hawaii is generally similar to mainland for indoor use; outdoor applications show similar UV-driven fade pattern as 13oz scrim but the heavier substrate holds physical structure better through trade winds and tropical conditions.

Heuristic-based starting estimates pending HONBLUE field data:

- **Outdoor pole banner program (typical 3-6 month rotations)**: full life through use cycle
- **Outdoor permanent (multi-year)**: ~2-3 years in Hawaii vs. 3+ years mainland; fade is the dominant degradation
- **Indoor permanent (atrium, hotel)**: 10+ years (low UV environment; substrate is durable enough)
- **Marine-adjacent outdoor**: ~1-2 years before edge degradation

Hawaii-specific install considerations:

- **Trade winds + double-sided weight**: 18oz handles trade winds better than 13oz due to weight, but mounting structure must be appropriately rated
- **Salt air**: same edge-degradation issue as 13oz; hemmed edges help
- **UV**: heavier substrate fades roughly comparable to 13oz; not dramatically more UV-resistant

HONBLUE-specific Hawaii lifespan observations to be documented.

## Failure modes [industry_standard]

- **Banner-to-bracket failure on pole banner installs**: heavy 18oz banner can stress pole banner brackets; specify appropriately-rated hardware. Prevention: bracket capacity matched to banner weight.
- **Tearing at grommets under wind**: still possible despite heavier weight; reinforced grommets and corner reinforcement matter on outdoor permanent installs.
- **Edge fraying**: same as 13oz; hemmed edges help significantly.
- **UV color fading**: tropical UV produces visible fade in 6-12 months; matte finish typically holds slightly better visually than gloss.
- **Vi