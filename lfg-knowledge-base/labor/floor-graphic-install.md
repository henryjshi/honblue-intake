---
id: floor-graphic-install
display_name: Floor Graphic Install (six-path warranty discipline — 3M MCS / Drytac paired / Legacy / Drytac premium / Jessup reusable / SEAL UL 410)
labor_category: install
crew_size: 2
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Authored in P2-1 from manufacturer install bulletins gathered across B2 + B8 substrate work:
  - 3M Product Bulletin 3645/3647 Release A (August 2015) + standalone 3645 UK-B (November
    2007) — UL ® 4R14 slip resistance + indoor floor install protocol
  - Drytac Polar Grip + Protac Floortex 200 Paired Solution Technical Specifications (2020) —
    paired-solution install discipline + EN 13036-4 Low Slip Potential
  - Drytac Protac Emerytex NA Technical Specification (2020) — R11 DIN 51130 + 5-yr outdoor
  - Legacy Floor Laminate 5 mil Pressure Sensitive Technical Specification — 4-standard
    slip rating + FDA 21 CFR 177.1975 PASS food-contact compliance
  - SEAL Pressure-Sensitive Laminating Films product sheet 340143/05/2012 — Print Shield
    Floor Guard PS UL 410 Standard for Slip Resistance of Floor Surface Materials
  - Jessup Matador Sell Sheet (Jessup 2018 / JMC MAT6500 0918) — ASTM D-2047 PASSED slip
    rating; no-adhesive reverse-print mat install discipline
  Previously rolled up into `wall-window-graphic-install` "Some floor-graphic work shares
  this skill set" note. Surfaced as standalone labor entry because the SIX non-interchangeable
  warranty paths require distinct install discipline + customer expectation setting + post-
  install care guidance per path.
  HONBLUE-specific operational truth (crew capacity, equipment availability, Hawaii field
  observations) remains in honblue_standard section for SME review.

status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P2-1 NEW from B2 + B8 floor laminate manufacturer install bulletins)

aliases:
  - floor decal install
  - floor graphic installation
  - floor signage install
  - slip-rated floor install
  - UL 4R14 floor install
  - UL 410 floor install
  - EN 13036-4 floor install
  - ASTM D-2047 floor install
  - retail floor decal install
  - restaurant floor graphic install
  - event floor mat install
  - tradeshow floor mat install
  - reusable floor mat placement

typical_duration_band:
  small_job: 1-3 hours (small directional decal, single floor sign, counter mat)
  medium_job: 4-8 hours (retail / restaurant promotional floor graphic, branded floor environment)
  large_job: 1-3 days (full-floor branded environment, multi-mat car dealer showroom, hotel lobby program)

location: customer_site_oahu

certifications:
  - astm_slip_resistant
  # ASTM E-84 fire compliance per substrate; UL 4R14 / UL 410 per certified composition

required_skills:
  - Floor surface assessment (wax / polish / oil residue affects adhesion)
  - Floor-specific squeegee technique (more aggressive than wall — horizontal surface stress)
  - Edge sealing for high-traffic doorways and corners
  - Six-path warranty / certification awareness (which composition was specified; which install discipline applies)
  - Slip-rating jurisdictional code awareness (UL 4R14 vs UL 410 vs EN 13036-4 vs DIN 51130 vs AS/NZS 4586 vs ANSI B101.3 vs ASTM D-2047)
  - Customer education on care + expected service life + replacement cycle
  - Reverse-print orientation discipline (Jessup Matador)
  - No-adhesive placement discipline (Jessup Matador — gauge weight, not adhesive)

required_tools:
  - Floor-rated squeegees (felt + hard for floor pressure)
  - Heat gun for cast film edge-set
  - IPA + floor degreaser for surface prep
  - Floor cleaner verification before install (no silicone residue)
  - Edge-tape and floor-graphic-specific application tape
  - Floor protection during install (no other foot traffic during install dwell)
  - Photo documentation kit
  - Customer care-document handoff materials

typical_workflows:
  - laminate-roll-overlaminate
  - zund-contour-cut

typical_applications:
  - floor-graphic
  - event-floor-mat

complexity: standard
division: lfg

# ===== Install labor dimensions =====
install_type:
  - vinyl
install_complexity: standard      # standard for adhesive-backed; high_touch for no-adhesive Matador placement
travel_capability: neighbor_island_capable
security_clearance: controlled_access

# ===== Six-path warranty install protocols =====
manufacturer_install_protocols:

  three_m_mcs_floor_path:
    source: 3M Product Bulletin 3645/3647 Release A (August 2015) + standalone 3645 UK-B (November 2007)
    composition: 3M IJ40 base film + 3M 3645 (luster) or 3647 (matte) overlaminate
    warranty: 3M MCS warranty path
    slip_rating: UL ® 4R14 - Floor Coating and Finishing Material Classified by Underwriters Laboratories as to Slip Resistance Only
    bs_7976_2_2002_trrl_4s: Dry 118 / Wet 25
    service_life: 1 year indoor unwarranted vertical; 6 months to 1 year floor traffic per UK-B
    application_temp_range: 50-100°F (10-38°C)
    install_discipline:
      - sealed smooth floor surfaces only (waxed vinyl / sealed concrete / marble / terrazzo / ceramic / finished wood floors)
      - floor surface prep critical — wax / polish / oil residue prevents adhesion
      - heat-set discipline at doorways + corners (highest traffic = highest lift risk)
      - customer education: 1-year replacement cycle expected

  drytac_paired_solution_floor_path:
    source: Drytac Polar Grip + Protac Floortex 200 Paired Solution Technical Specifications (2020)
    composition: Drytac Polar Grip 3.2 mil base film + Drytac Protac Floortex 200 8 mil laminate
    warranty: Drytac paired-solution warranty path
    slip_rating: EN 13036-4 Low Slip Potential; Pendulum Test Value Dry 72 / Wet 41
    fire_rating: Class 0 (BS 476 Part 6 and 7) [film] / Class A or 0 (ASTM E-84) [Polar Grip]
    service_life: 12 months outdoor (floor-traffic and correct installation dependent)
    application_temp: "> 41°F (5°C) for Floortex 200; > -5°F (-20°C) for Polar Grip"
    install_discipline:
      - GREY adhesive on Polar Grip provides aggressive bond on textured / low-energy surfaces
      - Heavy 8-mil laminator settings for Floortex 200 lamination
      - Outdoor floor application: 12-month max + Hawaii tropical traffic compression

  legacy_floorguard_path:
    source: Legacy Floor Laminate 5 mil Pressure Sensitive Technical Specification
    composition: customer-supplied base film (often 3M IJ40 equivalent) + Legacy Floorguard 5 mil laminate
    warranty: Legacy warranty path
    slip_rating_matrix:
      en_13036_4: Low Slip Potential
      din_51130_2010: R 11
      hb198_2014_as_nzs_4586: Dry 62 / Wet 35
      ansi_b101_3: Acceptable
    fire_rating: Class 0 (BS 476 Parts 6 & 7) + Class 1 or A (ASTM E-84)
    food_contact: FDA 21 CFR 177.1975 PASS (uncommon differentiator — relevant for food-service)
    service_life: 5 yr outdoor (ink dependent)
    install_discipline:
      - 4-jurisdiction slip rating coverage — widest cross-jurisdictional applicability
      - Food-service installations: FDA compliance differentiator
      - 1-year shelf life @ 50-55% RH storage discipline required in Hawaii

  drytac_emerytex_premium_path:
    source: Drytac Protac Emerytex NA Technical Specification (2020)
    composition: customer-supplied base film + Drytac Protac Emerytex 4 mil laminate
    warranty: Drytac warranty path (Emerytex tier)
    slip_rating: EN 13036-4 / ASTM E303 Low Slip Potential (Dry 64 / Wet 36) + DIN 51130 R11
    fire_rating: Class 0
    service_life: 5 yr outdoor
    application_temp: "> 41°F (5°C)"
    install_discipline:
      - 5-year outdoor durability (premium long-life vs 12-month Floortex 200)
      - General-purpose laminate — also serves wall / display / tradeshow applications

  seal_ul_410_path:
    source: SEAL Pressure-Sensitive Laminating Films product sheet 340143/05/2012
    composition: customer-supplied base film + SEAL Print Shield Floor Guard PS variant
    warranty: SEAL warranty path
    slip_rating: UL 410 Standard for Slip Resistance of Floor Surface Materials per Underwriters Laboratories investigation
    construction: 6.0 mil textured vinyl + water-based acrylic adhesive (ultra-aggressive)
    install_discipline:
      - UL 410 specifically (distinct from UL 4R14 — verify project specifies which)
      - Ultra-aggressive adhesive engineered for tough-to-stick polyester white films

  jessup_matador_reusable_path:
    source: Jessup Matador Sell Sheet (Jessup 2018 / JMC MAT6500 0918)
    composition: Jessup Matador 40 mil reverse-print standalone mat (NO base film + laminate)
    warranty: Jessup warranty path (reusable / re-positionable)
    slip_rating: ASTM D-2047 PASSED
    install_discipline:
      - "**NO ADHESIVE** — mat lays flat by 40 mil gauge weight"
      - REVERSE-PRINT orientation discipline (image on back; viewing surface is protected vinyl face)
      - Reusable / re-positionable — customer-facing placement guidance critical
      - High-shear traffic (cart wheels) may cause mat to shift; placement guidance per project
      - White backer (item 6025) eliminates 2nd-pass white ink — workflow win

# ===== Legal implications =====
legal_implications:
  - six-warranty-path-non-interchangeable-clause  # Six NON-INTERCHANGEABLE warranty paths (3M MCS / Drytac paired / Legacy / Drytac premium / Jessup reusable / SEAL UL 410) — sales-conversation discipline before specifying
  - jurisdictional-slip-rating-code-clause        # Slip rating standard varies by jurisdiction (UL 4R14 / UL 410 / EN 13036-4 / DIN 51130 / AS-NZS 4586 / ANSI B101.3 / ASTM D-2047) — verify before specifying
  - one-year-service-life-disclosure              # 3M MCS path: 1-year indoor; non-3M paths vary 12 months to 5 years; customer expectation matters
  - fda-21-cfr-177-1975-food-contact-disclosure   # Legacy Floorguard food-contact PASS — relevant for food-service installations
  - astm-d-2047-no-adhesive-disclosure            # Jessup Matador: mat lays flat by gauge weight; high-shear traffic may shift
  - reverse-print-orientation-discipline-clause   # Matador reverse-print: image on back; print-side-up application defeats the design
  - floor-surface-prep-customer-side-clause       # Wax / polish / oil residue prevents adhesion; customer-side prep unless contracted
  - hawaii-tropical-floor-traffic-clause          # Outdoor floor traffic in tourist-heavy areas (Waikiki sidewalks, beach-adjacent retail) may reduce documented outdoor durability
  - edge-lift-doorway-corner-clause               # Doorways + corners are highest-lift-risk locations; heat-set discipline + customer expectation on edge lift over time
  - end-of-life-removal-residue-clause            # 1-year rated; if left installed 2+ years, removal may leave residue requiring solvent cleanup
  - slip-incident-liability-clause                # Improperly installed graphic creates trip/slip hazard liability; rigorous install QC required
  - replacement-cycle-customer-care-clause        # 12-month / 5-year service life per path; customer-facing care document + replacement scheduling
---

# Floor Graphic Install (six-path warranty discipline)

## What it is [industry_standard]

On-site install of floor graphics with discipline matched to the specified warranty path. Six non-interchangeable warranty paths documented per B2 + B8 substrate work — each path has distinct install protocol, slip-rating certification, service life expectation, and customer-care guidance.

Distinct labor entry from `wall-window-graphic-install` because:
- Floor surface prep is more critical (wax / polish / oil residue prevents adhesion)
- Floor traffic stress is fundamentally different from wall installs (horizontal-surface foot traffic vs vertical)
- Slip-rating certification compliance requires install-method discipline per warranty path
- Customer-care + replacement-cycle expectations are specific to floor graphics
- Reusable Matador placement is a unique product class (no adhesive)

## When to use it [industry_standard]

Floor graphic install for:

- **3M MCS-warranted floor graphic** (IJ40 + 3645/3647 — UL 4R14 indoor)
- **Drytac paired-solution floor graphic** (Polar Grip + Floortex 200 — 12 mo outdoor; EN 13036-4)
- **Legacy Floorguard floor graphic** (multi-standard slip rating + FDA food-contact)
- **Drytac Emerytex premium long-life** (5-yr outdoor; R11 DIN)
- **SEAL Floor Guard PS UL 410** floor graphic
- **Jessup Matador reusable mat** placement (NO adhesive; ASTM D-2047)

## What it covers [industry_standard]

Standard scope:

- Floor surface assessment + photo documentation
- Floor surface prep (cleaning + degreasing + IPA wipe; verification of no silicone / wax / polish residue)
- Layout + registration for multi-panel installs
- Adhesive application per path-specific protocol (see manufacturer_install_protocols)
- Edge sealing for high-traffic doorways and corners
- Heat-set discipline per laminate gauge (heavier laminates require pressure adjustment)
- Customer walk-through + care document handoff
- Post-install photo documentation

## What it does NOT cover [industry_standard]

- Floor surface repair (chip / crack / patch / sealant) — customer scope
- Wax / polish removal beyond install-zone cleaning — customer scope
- Daily cleaning or maintenance after install — customer scope
- Removal of prior floor graphics — separate scope unless explicitly included
- Floor traffic shutdown during install dwell — customer coordination

## Sales-conversation discipline [industry_standard]

**Critical:** Six warranty paths are NON-INTERCHANGEABLE. Sales conversations MUST elicit before specifying:

1. **Customer warranty preference**: 3M MCS / Drytac paired / Legacy / Drytac premium / Jessup reusable / SEAL UL 410
2. **Jurisdictional slip-rating code path**: UL 4R14 / UL 410 / EN 13036-4 / DIN 51130 / AS-NZS 4586 / ANSI B101.3 / ASTM D-2047
3. **Indoor vs outdoor + expected service life**: 1 yr 3M / 12 mo Drytac / 5 yr Legacy or Drytac Emerytex
4. **Food-contact requirement**: Legacy FDA 21 CFR 177.1975 PASS path
5. **Reusability requirement**: Jessup Matador unique class (no adhesive)

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when install lead reviews.)*

- HONBLUE preferred default floor-graphic warranty path when customer doesn't specify
- HONBLUE Hawaii tropical floor-traffic durability compression observations
- HONBLUE crew capacity for multi-mat car dealer showroom / hotel lobby programs
- HONBLUE customer-care document standard per warranty path
- HONBLUE Matador reverse-print install training discipline
- HONBLUE Matador customer-facing no-adhesive placement guidance document

## Hawaii context [industry_standard + honblue_standard]

Hawaii-specific floor-graphic install considerations:

- **High-humidity hospitality interiors** (some hotels with open-to-outdoor common areas) may show edge curl earlier than fully-climate-controlled mainland equivalents
- **Sand and grit traffic** (beach-adjacent properties, tourist-heavy retail): floor graphics in sandy-traffic areas wear faster than rated; expect compressed replacement cycles
- **Cleaning practices**: some Hawaii commercial cleaning services use aggressive cleaners that accelerate wear; customer education matters
- **Outdoor floor traffic** in tourist-heavy areas (Waikiki sidewalks, beach-adjacent retail) may reduce documented outdoor durability ratings

HONBLUE-specific Hawaii field observations to be documented during SME review.

## Related entries

- Substrates (B2 + B8 floor-laminate family):
  - `3m-3645-floor-laminate`, `3m-3647-matte-floor-laminate` — UL 4R14
  - `drytac-polar-grip` + `drytac-protac-floortex-200` — paired solution
  - `drytac-protac-emerytex` — premium 5-yr
  - `legacy-floorguard-laminate` — multi-standard + FDA
  - `seal-print-shield-pressure-sensitive-laminate` (Floor Guard PS variant) — UL 410
  - `jessup-matador-floor-mat` — reusable no-adhesive
- Workflows:
  - `laminate-roll-overlaminate` — primary
  - `zund-contour-cut` — for shaped floor graphics + Matador custom shapes
  - `reverse-print-rigid-substrate` — Matador reverse-print workflow (NOT YET DRAFTED — flagged for P4)
- Products:
  - `floor-graphic` — primary product
  - `event-floor-mat` — Matador reusable mat product

## Notes and history

Authored 2026-05-29 in P2-1 from B2 + B8 floor-laminate manufacturer install bulletins. Surfaces the six-warranty-path discipline that was previously rolled up as a single-line note in `wall-window-graphic-install`.

**Action items for SME review:**

1. Install Lead: document HONBLUE preferred default floor-graphic warranty path
2. Install Lead: document Hawaii tropical floor-traffic durability observations per path
3. Sales: customer-facing intake script for six-path elicitation
4. Marketing: customer-care document standard per warranty path
5. Finishing Operator: laminator settings by laminate gauge (Drytac Floortex 200 8 mil / Drytac Emerytex 4 mil / Legacy Floorguard 5 mil / SEAL Floor Guard PS 6 mil / 3M 3645 8 mil)
