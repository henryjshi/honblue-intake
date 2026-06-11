---
id: floor-graphic
display_name: Floor Graphic
product_type:
  parent: floor_graphics
  subtype: floor_graphic

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: in_house
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: 3m-ij40
    tier: standard
    use_context: indoor_permanent
    notes: "Standard floor graphic film"
  - id: 3m-ij180cv3
    tier: premium
    use_context: indoor_permanent
    notes: "Premium floor film; longer service life"
  - id: 3m-3645-floor-laminate
    tier: standard
    use_context: indoor_permanent
    notes: "REQUIRED — UL410-rated luster floor laminate"
  - id: jessup-texwalk-floor-graphic
    tier: standard
    use_context: indoor_temporary
    notes: "No-adhesive printable fabric floor graphic — reverse-print discipline; tradeshow / event"
size_constraints:
  max_unsemmed_in: 54 x roll-length
  seaming_required_above: 54_width
  max_practical_in: 240 x 1000 (seamed assembly)
  oversize_handling: |
    Above 54-inch width: produced in panels with 2-3 inch overlap seams. Match-cut at install. Above max_practical: refer to building-wrap product or outsource.

site_survey:
  requirement: conditional
  conditions: |
    Required for unusual floor surfaces (tile grout lines, polished concrete with sealer compatibility issues), high-traffic specs. Not required for standard prepared interior floor.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: limited
  custom_substrate: limited
  pricing_implication: |
    UL410 laminate is required (non-optional). Custom shape via Zund. Premium substrate for longer service.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from industry-standard floor-graphic composition logic and the full floor-laminate
  family built in B2 (`3m-3645-floor-laminate`, `3m-3647-matte-floor-laminate`, `3m-ij40`,
  `3m-envision-lx480mc`) AND B8 (`drytac-polar-grip`, `drytac-protac-floortex-200`,
  `drytac-protac-emerytex`, `legacy-floorguard-laminate`, `seal-print-shield-pressure-sensitive-laminate`
  Floor Guard PS variant, `jessup-matador-floor-mat`).
  Confidence raised from 7 → 8 in P1-1 refresh. B8 introduced SIX non-interchangeable
  warranty paths for floor graphics, documented as separate compositions in this entry.
  Critical safety / regulatory context: floor graphics require slip-rated laminate or
  certified slip-resistant base film for code-compliant indoor commercial installation.
  Substituting non-rated laminate for cost savings is NOT acceptable for floor traffic.
  Six distinct floor-graphic warranty paths documented in B8 — sales conversations MUST
  elicit customer warranty preference AND jurisdictional slip-rating code path before
  specifying. Final raise to 9 pending SME confirmation of HONBLUE's preferred default
  warranty path + stocking pattern.
  GAPS that need verification:
  (1) HONBLUE-specific floor-graphic buyer types and customer segmentation
  (2) HONBLUE typical floor-graphic project profile and average size
  (3) HONBLUE pricing approach and 1-year replacement cycle handling
  (4) HONBLUE Hawaii-specific floor-graphic field observations (sand traffic, humidity, etc.)
  (5) HONBLUE outdoor floor graphic capability (specialty composition, not in this entry's scope)
  RECOMMEND: Stan + install lead + sales lead review for honblue_standard layer.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P1-1 refresh with B8 floor-laminate family — Drytac paired / Legacy multi-standard / SEAL UL 410 / Jessup reusable warranty paths)

typical_use_contexts:
  - floor_traffic
  - indoor_temporary
  - indoor_permanent

typical_buyers:
  - Retail store designer / visual merchandiser
  - Marketing manager (in-store promotion, brand environment)
  - Tradeshow / event producer (booth floor graphics)
  - Facilities manager (wayfinding, directional)
  - Restaurant / hospitality operator (brand environment)
  - Healthcare facility manager (wayfinding strips, directional callouts)
  - Corporate office facilities (brand environment, wayfinding)
  - Real estate / property manager (lobby identification, wayfinding)

typical_industries:
  - hospitality
  - retail
  - corporate

appears_in_use_cases:
  - environment-refresh
  - seasonal-retail-refresh
typical_industries_notes:
  - Retail (promotional, brand environment, wayfinding)
  - Restaurant and hospitality (brand environment, directional)
  - Tradeshow and events (booth floor graphics, conference wayfinding)
  - Healthcare (wayfinding, directional)
  - Education (sports court branding indoors, identification)
  - Corporate / professional services (brand environment)
  - Entertainment venues (cinemas, theaters, casinos)

size_range:
  smallest: small directional decal (1-2 sq ft — directional arrow, hours-of-operation, brand element)
  largest: full-floor branded environment (100+ sq ft sequenced graphics)

typical_lead_time_band: 3-7 business days standard
typical_price_band: medium

certifications:
  - 3m_mcs (when properly composed with MCS-approved components)
  - astm_slip_resistant (REQUIRED for code-compliant indoor commercial floor installations)

division: lfg

typical_compositions:
  - name: Standard Indoor Floor Graphic
    use_context: floor_traffic
    description: Standard indoor commercial floor graphic. IJ40 calendered film paired with 3M 3645 UL-rated luster floor laminate. 1-year service life. The default composition for retail, restaurant, hospitality, healthcare, and corporate floor graphic work.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij40
        role: print_film (IJ40C-10 variant most common for floor work — Comply adhesive eases install)
      - id: 3m-3645-floor-laminate
        role: overlaminate (UL-classified slip-resistant; required for code-compliant floor installation)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish (with attention to 8-mil laminator settings — heavier than standard cast laminate)
      - id: zund-contour-cut
        role: cut (for shaped or sectioned floor graphics)
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install (floor install shares skill set with wall install — surface prep, squeegee technique)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: short
    complexity: standard
    certifications:
      - 3m_mcs
      - astm_slip_resistant

  - name: Premium Sustainability Floor Graphic (GREENGUARD Gold)
    use_context: floor_traffic
    description: For commercial floor graphic installations where non-PVC, GREENGUARD Gold-certified material matters — healthcare facilities, schools, LEED-pursuing commercial spaces. Envision LX480mC non-PVC base film paired with 3M 3645 UL-rated floor laminate. Premium pricing reflects the sustainability spec.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-envision-lx480mc
        role: print_film (non-PVC, GREENGUARD Gold; UL slip-resistance retained when paired with 3645)
      - id: 3m-3645-floor-laminate
        role: overlaminate
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: short
    complexity: standard
    certifications:
      - 3m_mcs
      - astm_slip_resistant

  - name: Short-Term Event Floor Graphic
    use_context: indoor_temporary
    description: Short-duration floor graphic for tradeshow booth, conference, pop-up retail activation, or seasonal event. 1-30 day expected duration; full 1-year laminate rating is overkill but UL slip resistance is still required for safety. Standard composition used; replacement at end of event.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij40
        role: print_film
      - id: 3m-3645-floor-laminate
        role: overlaminate (UL slip-resistance still required for safety even on short events)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: ephemeral
    complexity: standard
    certifications:
      - 3m_mcs
      - astm_slip_resistant

  - name: Drytac Paired-Solution Floor Graphic (12-month outdoor capable)
    use_context: floor_traffic
    description: Drytac paired-solution floor graphic — Polar Grip 3.2 mil PVC print film + Protac Floortex 200 8 mil scuff-resistant textured PVC laminate. EN 13036-4 Low Slip Potential (PTV 72 Dry / 41 Wet) + Class 0 fire (BS 476 Parts 6 & 7). 12-month outdoor durability (floor-traffic dependent). **Drytac warranty path** (NOT interchangeable with 3M MCS warranty). Documented compatible with eco-solvent, solvent, latex, UV ink. -5°F (-20°C) application temp (exceptional — Hawaii irrelevant).
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: drytac-polar-grip
        role: print_film (3.2 mil PVC with high-coat-weight GREY acrylic adhesive — aggressive bond for textured / low-energy floor and wall substrates)
      - id: drytac-protac-floortex-200
        role: overlaminate (Drytac documented paired solution)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print (latex compatible per Drytac spec)
      - id: laminate-roll-overlaminate
        role: finish (8 mil construction; heavier than typical 3-4 mil laminates)
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications:
      - astm_slip_resistant
      - class_a_fire

  - name: Legacy Floorguard Multi-Standard Slip + FDA Food-Contact Floor Graphic
    use_context: floor_traffic
    description: Legacy floor graphic for projects requiring (a) multi-jurisdiction slip rating coverage (EN 13036-4 Low Slip Potential + R 11 DIN 51130:2010 + AS/NZS 4586 Dry 62 / Wet 35 + ANSI B101.3 Acceptable — all 4 standards in one product), OR (b) food-contact compliance (FDA 21 CFR 177.1975 PASS — uncommon for floor laminates, relevant for food-service / restaurant / commercial kitchen installations). 5-year outdoor durability (ink dependent). ASTM E-84 Class 1 or A. Legacy warranty path.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij40
        role: print_film (or Legacy-equivalent base film; verify with Stan)
      - id: legacy-floorguard-laminate
        role: overlaminate (5 mil monomeric soft calendared PVC; pebble texture)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications:
      - astm_slip_resistant
      - class_a_fire

  - name: SEAL Print Shield Floor Guard PS (UL 410 Certified)
    use_context: floor_traffic
    description: SEAL Print Shield Floor Guard pressure-sensitive variant — UL 410 compliant per Underwriters Laboratories investigation and testing. 6 mil textured vinyl with ultra-aggressive adhesive (engineered for tough-to-stick-to media such as polyester-based white films). Premium pressure-sensitive floor laminate for indoor commercial floor graphics where UL 410 certification is specifically required by project spec.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij40
        role: print_film (or HONBLUE-stocked equivalent — Print Shield Floor Guard PS pairs with multiple base films)
      - id: seal-print-shield-pressure-sensitive-laminate
        role: overlaminate (Floor Guard PS variant — 6 mil textured vinyl; UL 410)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications:
      - astm_slip_resistant
      - ul_listed

  - name: Jessup Matador Reusable / Re-Positionable Floor Mat (NO adhesive)
    use_context: floor_traffic
    description: Jessup Matador 40 mil reverse-print standalone floor / counter mat — **lays flat WITHOUT adhesive** (gauge weight holds in place). ASTM D-2047 PASSED slip rating. REUSABLE / RE-POSITIONABLE — well-aligned with event venue rotation, tradeshow, rotating retail displays, car dealerships, restaurant counter mats. White backer (item 6025) eliminates 2nd-pass white ink — workflow win for printers without white-ink capability or wanting to reduce print time/cost. Unique product class — no adhesive residue on floor; mat moves with the customer.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: jessup-matador-floor-mat
        role: standalone_mat (40 mil reverse-print vinyl — NO base film + laminate composition; the mat IS the product)
    workflows:
      - id: prepress-file-prep
        role: prepress (REVERSE print orientation — image on back, viewing surface is the protected face)
      - id: latex-print-hp-latex
        role: print
      - id: zund-contour-cut
        role: cut (custom mat shapes possible)
    labor:
      - id: prepress-labor
        role: prepress
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications:
      - astm_slip_resistant

  - name: Drytac Protac Emerytex Premium 5-Year Floor Laminate
    use_context: floor_traffic
    description: Drytac Protac Emerytex 4 mil embossed monomeric calendared PVC laminate, matte pebble texture. **5-year outdoor durability** (vs Floortex 200's 12 months) — substantial gap; pick for projects with multi-year outdoor expectation. R11 DIN 51130 + Low Slip Potential EN 13036-4 / ASTM E303 (Dry 64 / Wet 36). Class 0 fire. Drytac's premium general-purpose laminate — also serves wall / display / tradeshow applications.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij40
        role: print_film
      - id: drytac-protac-emerytex
        role: overlaminate (4 mil pebble-textured; 5-yr outdoor)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications:
      - astm_slip_resistant
      - class_a_fire

  - name: Staircase Riser Wrap
    use_context: floor_traffic
    description: Vinyl-wrapped staircase risers (the vertical face of each step). Per honblue.com retail page examples (AMC Stairs, rainbow gradient staircase), HONBLUE wraps stair risers as a brand-environment graphic. Some compositions also wrap the staircase landing with slip-resistant lamination. The vertical riser surface doesn't get foot traffic; the landing does. Mixed substrate composition.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180cv3
        role: print_film_risers (cast vinyl for compound surfaces; risers may be uneven tile or stone)
      - id: 3m-ij40
        role: print_film_alternative (calendered for flat painted risers)
      - id: 3m-3645-floor-laminate
        role: landing_overlaminate (UL slip-resistant; required for landing surfaces that take foot traffic)
      - id: 3m-8519-laminate
        role: riser_overlaminate (standard luster lam for risers — no slip resistance needed on vertical surface)
    workflows:
      - id: prepress-file-prep
        role: prepress (riser geometry; pattern alignment up the staircase)
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
      - id: zund-contour-cut
        role: cut (per-riser sizing)
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install (mixed wall + floor technique; risers are like small wall graphics)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: custom
    certifications:
      - 3m_mcs
      - astm_slip_resistant (for landing surfaces only)

# ===== Legal implications =====
  - name: No-Adhesive Fabric Floor Graphic (TexWalk)
    use_context: indoor_temporary
    description: Printable fabric floor graphic with no adhesive — uses gauge weight + texture for placement. Reverse-print at prepress (image is on the underside; readable through fabric). Common for tradeshow booths, event floors, retail temporary directional. Removable + reusable. Distinct from adhesive-back floor decals.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: jessup-texwalk-floor-graphic
        role: print_substrate (no-adhesive fabric)
    workflows:
      - id: prepress-file-prep
        role: prepress (reverse-print orientation)
      - id: latex-print-hp-latex
        role: print
    labor:
      - id: prepress-labor
        role: prepress
      - id: floor-graphic-install
        role: install (no-adhesive placement discipline)
    fulfillment:
      - id: install-fulfillment-oahu
      - id: will-call-oahu
    durability_expectation: short
    complexity: standard
    certifications: []

legal_implications:
  - slip-rating-jurisdictional-disclosure       # Six different slip rating standards available (UL 4R14 / UL 410 / EN 13036-4 / DIN 51130 / AS/NZS 4586 / ANSI B101.3 / ASTM D-2047) — verify project jurisdiction code path BEFORE specifying
  - warranty-path-elicitation-required-clause   # Six NON-INTERCHANGEABLE warranty paths (3M MCS / Drytac paired / Legacy multi-standard / Drytac premium long-life / Jessup reusable / SEAL UL 410) — sales conversation must elicit customer preference + jurisdiction code path
  - one-year-service-life-disclosure            # 3M MCS path: 1-year indoor; non-3M paths vary 12 months to 5 years; customer expectation matters
  - fda-21-cfr-177-1975-disclosure              # Legacy Floorguard: food-contact PASS — relevant for food-service / commercial kitchen installations
  - astm-d-2047-no-adhesive-disclosure          # Jessup Matador: ASTM D-2047 PASS; mat lays flat by gauge weight, not adhesive; high-shear traffic may shift mat
  - hawaii-tropical-traffic-disclosure          # Outdoor floor-traffic in tourist-heavy areas (Waikiki sidewalks, beach-adjacent retail) may reduce documented outdoor durability ratings

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Six warranty-path floor-graphic capability (3M MCS / Drytac paired / Legacy multi-standard /
      Drytac premium / Jessup reusable / SEAL UL 410) — mainland PSPs typically commit to one warranty
      path and don't offer the breadth. HONBLUE's documented multi-path capability lets sales meet
      customer's specific code/warranty/jurisdiction requirement.
  - axis: vs_local_competitor
    position: |
      Jessup Matador reusable / re-positionable floor mat is a unique product class (no-adhesive,
      40 mil reverse-print, ASTM D-2047 PASSED) well-aligned with Hawaii event venue / tourist
      retail rotation cycle. Legacy Floorguard food-contact FDA 21 CFR 177.1975 PASS is a
      differentiated capability for Hawaii's restaurant / food-service customer base.
  - axis: vs_diy_or_inhouse
    position: |
      Slip-rating compliance is the safety / liability anchor — customers attempting DIY floor graphics
      with non-rated laminate create slip-incident liability. HONBLUE's six-path matrix maps customer's
      jurisdictional code requirement to the appropriate certified composition.
---

# Floor Graphic

## What it is [industry_standard]

Printed vinyl film applied to interior floor surfaces — retail, restaurant, hospitality, healthcare, event, and corporate environments. Floor graphics turn the horizontal floor surface into a branded, directional, or informational surface that pedestrians literally walk on. The category is technically narrow (indoor commercial floor) but operationally important because it requires specific UL-classified slip-resistant laminate to be code-compliant and safe.

The defining feature of floor-graphic work vs. wall or window: foot traffic. Pedestrians walking on the graphic creates wear, scuff, slip-risk, and adhesive stress that no other LFG application experiences. The 1-year mainland service life rating reflects realistic horizontal-surface degradation under foot traffic.

## Who buys this and why [industry_standard]

Floor-graphic buyers are concentrated in retail and commercial environments where floor visibility matters:

- **Retail store designers** for in-store promotional graphics, aisle directional, brand-environment graphics
- **Marketing managers** for in-store campaign launches, seasonal promotions, brand activations
- **Tradeshow and event producers** for booth floor graphics — branded boundaries, directional, sponsor logos
- **Facilities managers** for wayfinding strips, directional callouts in office buildings, healthcare facilities
- **Restaurant and hospitality operators** for brand environment, hours, directional information
- **Healthcare facility managers** for wayfinding (the colored-line directional strips found in many hospitals)
- **Corporate office facilities** for brand environment, directional graphics in lobbies
- **Entertainment venue operators** for theater, cinema, casino floor branding

The buyer's job-to-be-done varies by segment:

- "I need to direct customers to our sale aisle for the next 30 days" (retail short-term promotion)
- "We want our hotel lobby floor to feel like our brand environment" (hospitality permanent)
- "I need wayfinding strips through our hospital" (healthcare directional)
- "Our trade show booth needs a branded floor" (event short-term)
- "We're launching a new campaign and need in-store floor visibility for the campaign period" (retail campaign)

The decision to specify floor graphic is typically driven by brand-experience or directional requirements; the safety/code-compliance requirements (UL-rated laminate) are a constraint that the LFG shop handles automatically.

## Use contexts [industry_standard]

Three primary use contexts (all indoor — outdoor floor graphics are a different category):

1. **`floor_traffic`** — primary use context for all indoor commercial floor graphics; covers retail, restaurant, hospitality, healthcare, corporate, event venue applications
2. **`indoor_temporary`** — short-term event floor graphics; 1-30 day duration; uses Short-Term Event Floor Graphic composition
3. **`indoor_permanent`** — long-term floor graphic installations; 6-12 month service expected; covered by Standard Indoor Floor Graphic composition

Notably, floor graphic durability is fundamentally limited by foot traffic — even "permanent" indoor floor graphics are 1-year products. Customers expecting multi-year service life need to be educated on the realistic replacement cycle.

## Composition decision logic [industry_standard + honblue_standard]

Floor-graphic decision logic is simpler than wall or fleet because the substrate stack is largely standardized:

**Question 1: Is the install indoor or outdoor?**

- Indoor → continue (this entry covers indoor)
- Outdoor → this is a specialty category outside the standard floor-graphic recipe; outdoor floor graphics (event venue walkways, outdoor festival floors) require specialty outdoor floor-rated films and laminates not covered here

**Question 2: Is non-PVC / GREENGUARD certification a customer requirement?**

- Yes (healthcare, schools, LEED-pursuing buildings) → Premium Sustainability Floor Graphic composition (Envision LX480mC + 3645)
- No → Standard Indoor Floor Graphic composition (IJ40 + 3645)

**Question 3: Duration?**

- 1-30 days (event, pop-up) → Short-Term Event Floor Graphic composition (same substrates, customer expectation set differently)
- Standard 6-12 months → Standard Indoor Floor Graphic composition
- Note: even "long-term" floor graphics are 12-month-rated products; longer-duration expectations need to be reset

**Critical safety consideration that overrides all other logic:**

UL-classified slip-resistant laminate (3M 3645 luster or 3647 matte) is REQUIRED for code-compliant indoor commercial floor graphic installation. Substituting non-UL-rated laminate for cost savings creates a safety and liability problem regardless of customer preference. This is non-negotiable.

HONBLUE-specific decision factors (HONBLUE laminate stock variants — luster vs. matte; common customer segments; pricing-tier approaches) to be added during SME review.

## Industry-standard composition [industry_standard]

The consensus LFG-industry recipe for standard indoor floor graphic (the Standard Indoor Floor Graphic composition above):

- **Substrate**: 3M IJ40 polymeric calendered (I