---
id: wall-protection-coating
display_name: Wall Protection / Anti-Graffiti Coating (ASTM F793 Type II Certified Solution + film alternatives)
product_type:
  parent: wall_graphics_and_coverings
  subtype: wall_protection

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: in_house
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: clearshield-wall-armor
    tier: standard
    use_context: indoor_permanent
    notes: "ASTM F793 Type II certified protective coating"
  - id: 3m-8991-protection-film
    tier: standard
    use_context: indoor_permanent
    notes: "3M anti-graffiti / protective laminate film"

size_constraints:
  max_unsemmed_in: 54 x roll-length
  seaming_required_above: 54_width
  max_practical_in: 240 x 1000 (seamed assembly)
  oversize_handling: |
    Above 54-inch width: produced in panels with 2-3 inch overlap seams. Match-cut at install. Above max_practical: refer to building-wrap product or outsource.

site_survey:
  requirement: conditional
  conditions: |
    Required for high-traffic public-space applications, graffiti-recovery context, complex wall geometry. Not required for standard retrofit on prepared surfaces.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: limited
  custom_substrate: limited
  pricing_implication: |
    Coating substrate fixed by spec. Coverage area drives cost. Marabu StarLam laminate availability affects certification.
source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Authored in P1-4B from B7 `clearshield-wall-armor` + B3 `3m-8991-protection-film` substrates.
  Previously a composition row inside `wallpaper-b2b`; surfaced as standalone product because
  the customer + use case is facility-management-focused (heavy-traffic public space protection,
  graffiti / vandalism prevention, stain / scratch / abrasion resistance) — distinct from
  aesthetic wallcovering buyer.
  Confidence 7 (not 8) pending HONBLUE Marabu StarLam 1600R Roll-to-Roll availability
  (CRITICAL — determines Wall Armor Type II Certification viability) + Stan stocking of
  ClearShield Wall Armor + 3M 8991.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P1-4B NEW from B7 ClearShield Wall Armor + B3 3M 8991 protection film)

aliases:
  - wall protection
  - wall protection coating
  - wall protection system
  - wall coating
  - protective coating
  - wall armor
  - anti-graffiti coating
  - anti-graffiti film
  - anti-graffiti
  - graffiti-resistant coating
  - graffiti protection
  - stain-resistant coating
  - stain resistant coating
  - scratch-resistant coating
  - abrasion-resistant coating
  - fire-retardant wall coating
  - ClearShield Wall Armor
  - ClearShield
  - 3M 8991
  - 3M 8991 anti-graffiti film
  - 3M 8993 anti-graffiti
  - PCTFE protection film
  - ASTM F793 Type II Certified Solution
  - Type II protection
  - commercial wall protection
  - high-traffic wall protection
  - heavy-use wall protection
  - public area wall coating
  - institutional wall coating
  - school wall protection
  - hospital wall protection
  - transit wall protection

typical_use_contexts:
  - indoor_permanent
  - pop_retail
  - wayfinding

not_suitable_for:
  - outdoor_temporary
  - outdoor_event_short
  - outdoor_permanent     # ClearShield is indoor only per product info
  - fleet
  - marine_adjacent
  - floor_traffic
  - regulated_ada

typical_buyers:
  - Facilities manager (heavy-traffic commercial / public area protection)
  - Property manager (high-use building common area protection)
  - Hospitality general manager (hotel public area + restroom + corridor protection)
  - Healthcare facility manager (clinical area protection + infection control)
  - Education facility manager (school + university high-traffic area protection)
  - Government / municipal facility manager (transit + public building protection)
  - Retail operator (high-touch retail interior protection)
  - Corporate facilities (high-use lobby + corridor protection)

typical_industries:
  - hospitality
  - healthcare
  - government
  - nonprofit-education
  - retail
  - corporate

appears_in_use_cases:
  - environment-refresh

size_range:
  smallest: single wall protective coating application (under 50 sq ft)
  largest: full-building corridor / public area program (1000+ sq ft)

typical_lead_time_band: 2-4 weeks standard (substrate stocking + application); longer for StarLam-applied Type II Certified projects
typical_price_band: high

certifications:
  - class_a_fire
  # ASTM F793 Type II Certified Solution — separately formal classification per ClearShield product info

division: lfg

typical_compositions:
  - name: ClearShield Wall Armor Type II Certified Application (StarLam Roll-to-Roll)
    use_context: indoor_permanent
    description: "ASTM F793 Type II Certified wall protection — liquid coating applied via Marabu StarLam 1600R Roll-to-Roll. **Type II Certification REQUIRES StarLam application — confirm HONBLUE equipment availability (CRITICAL SME blocker).** Coating provides stain, scratch, abrasion resistance + fire retardancy. Compatible substrates per product info: DreamScape Matte / DreamScape Suede / DreamScape Terralon / KoroGraphics Abaco Beach / PhotoTex / UltraFlex Wallscapes Suede. Compatible inks: latex / eco-solvent / UV-curable."
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: clearshield-wall-armor
        role: liquid_protective_coating (applied via Marabu StarLam 1600R for Type II Certified Solution)
      - id: commercial-vinyl-wallcovering
        role: compatible_underlying_substrate (DreamScape Matte / Suede)
      - id: non-woven-wallcovering
        role: compatible_underlying_substrate (DreamScape Terralon)
      - id: peel-and-stick-wallcovering
        role: compatible_underlying_substrate (PhotoTex)
    workflows:
      - id: prepress-file-prep
        role: prepress (project-spec verification of compatible substrate)
      - id: laminate-roll-overlaminate
        role: finish (closest existing workflow; liquid-coating-application workflow flagged for P4)
    labor:
      - id: prepress-labor
        role: prepress
      - id: wallcovering-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: high_touch
    certifications:
      - class_a_fire

  - name: ClearShield Manual / HVLP Application (no Type II Certification)
    use_context: indoor_permanent
    description: ClearShield Wall Armor applied via hand-roller (two coats with drying between) OR HVLP spray gun (1.3-1.6mm tip, 45-55 psi). **Does NOT carry Type II Certification** — only StarLam Roll-to-Roll application carries the certification. Use when customer accepts protection without certification, when StarLam equipment is unavailable, or when project doesn't require the Type II spec.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: clearshield-wall-armor
        role: liquid_protective_coating (hand-roller two coats OR HVLP spray)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: laminate-roll-overlaminate
        role: finish (closest existing workflow)
    labor:
      - id: prepress-labor
        role: prepress
      - id: wallcovering-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: high_touch
    certifications: []

  - name: 3M Polyester Hardcoat Anti-Graffiti Film (substrate-agnostic)
    use_context: indoor_permanent
    description: Film-based anti-graffiti protection using 3M 8991 / 8993 polyester hardcoat overlaminate. Distinct chemistry from ClearShield — film vs liquid. Substrate-agnostic alternative when underlying substrate is OUTSIDE the ClearShield compatible list, OR when customer prefers film aesthetic / no liquid coating. Common for printed vinyl wall graphics + transit interior surfaces + heavy-handling commercial areas. Removable with standard household cleaners per 3M positioning.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-8991-protection-film
        role: anti_graffiti_overlaminate (polyester hardcoat film alternative)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: laminate-roll-overlaminate
        role: finish
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications: []

# ===== Legal implications =====
legal_implications:
  - astm-f793-type-ii-application-method-clause # Wall Armor Type II Cert REQUIRES Marabu StarLam Roll-to-Roll application; manual / HVLP application does NOT carry the certification
  - compatible-substrate-list-clause            # Wall Armor compatibility limited to documented substrate list; off-list substitution voids product info claims
  - hp-latex-generation-disclosure              # Wall Armor Type II Cert basis includes HP Latex Gen I/II/III; other ink systems uncertified
  - fire-retardancy-substantiation-disclosure   # Fire retardancy claim per ClearShield product info; specific jurisdictional code compliance per project
  - liquid-coating-cure-time-disclosure         # Two-coat manual application: complete drying between coats required; install schedule implication
  - graffiti-removal-chemical-compatibility-clause # 3M 8991: removal with standard household cleaners; specific chemical compatibility per product
  - heavy-use-environment-substantiation        # Performance under heavy commercial / public area use: customer-environment-specific
  - removability-end-of-life-disclosure         # Liquid coating cures in place (ClearShield permanent); film (3M 8991) removable but may take wall surface

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Local production + install + (subject to SME confirmation) Marabu StarLam 1600R Roll-to-Roll
      equipment for Type II Certified Wall Armor application. Mainland PSPs ship substrate + customer
      coordinates application separately — HONBLUE handles substrate + application + Type II Certified
      delivery as integrated scope.
  - axis: vs_local_competitor
    position: |
      Three-tier wall protection product range (ClearShield Type II Certified / ClearShield manual /
      3M 8991 anti-graffiti film). ClearShield + StarLam Roll-to-Roll capability is rare; gives HONBLUE
      Type II Certified delivery for healthcare / hospitality / public-area projects requiring formal
      certification.
  - axis: vs_diy_or_inhouse
    position: |
      Wall protection is substrate-spec verification + application method discipline + certification
      compliance + customer expectation setting integrated scope. DIY / general-wallcovering shops
      typically can't deliver Type II Certification via StarLam; HONBLUE Type II Certified delivery
      is differentiated.
---

# Wall Protection / Anti-Graffiti Coating

## What it is [industry_standard]

Protective coating / film system for heavy-traffic indoor commercial walls — stain / scratch / abrasion resistance + fire retardancy + (in some products) anti-graffiti chemical resistance. Three product paths documented:

1. **ClearShield Wall Armor Type II Certified** — liquid coating applied via Marabu StarLam 1600R Roll-to-Roll (specific equipment required for certification); ASTM F793 Type II Certified Solution
2. **ClearShield Wall Armor manual / HVLP** — same coating applied via hand-roller or HVLP spray; protection provided but NOT Type II Certified
3. **3M 8991 polyester hardcoat anti-graffiti film** — film alternative; substrate-agnostic; chemical-resistant per 3M positioning

## Who buys this and why [industry_standard]

- **Facilities manager** — heavy-traffic commercial / public area protection
- **Property manager** — high-use building common area protection
- **Hospitality general manager** — hotel public area / restroom / corridor protection
- **Healthcare facility manager** — clinical area + infection control
- **Education facility manager** — school + university high-traffic area protection
- **Government / municipal facility manager** — transit / public building protection
- **Retail operator** — high-touch retail interior protection

## Composition decision logic [industry_standard]

**Question 1: Is ASTM F793 Type II Certification required?**
- Yes → ClearShield Wall Armor Type II Certified (Marabu StarLam Roll-to-Roll application required)
- No → continue to Q2

**Question 2: Liquid coating or film overlay?**
- Liquid (cures in place; underlying substrate on ClearShield compatible list) → ClearShield manual / HVLP
- Film (substrate-agnostic; anti-graffiti chemical resistance) → 3M 8991 polyester hardcoat

**Question 3: Underlying substrate on ClearShield compatible list?**
- Yes (DreamScape Matte / Suede / Terralon / KoroGraphics Abaco Beach / PhotoTex / UltraFlex Wallscapes Suede) → ClearShield path viable
- No → 3M 8991 substrate-agnostic film path

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE Marabu StarLam 1600R Roll-to-Roll availability: **CRITICAL TBD** (carryover from B7)
- HONBLUE ClearShield Wall Armor stocking + cure-time management
- HONBLUE 3M 8991 / 8993 stocking + customer base for anti-graffiti applications
- HONBLUE liquid-coating-application workflow capability (flagged for P4)

## Related entries

- Substrates:
  - `clearshield-wall-armor` — liquid Type II Certified coating
  - `3m-8991-protection-film` — polyester hardcoat film alternative
  - `commercial-vinyl-wallcovering` / `non-woven-wallcovering` / `peel-and-stick-wallcovering` — compatible underlying substrates per Wall Armor product info
- Workflows:
  - `prepress-file-prep`, `laminate-roll-overlaminate`
  - `liquid-coating-application` workflow NOT YET DRAFTED (flagged for P4)
- Labor:
  - `wallcovering-install` (when underlying is wallcovering)
  - `wall-window-graphic-install` (when underlying is printed wall graphic)
- Related products:
  - `wallpaper-b2b` — adjacent aesthetic wallcovering (different buyer; interior designer)
  - `wall-graphic` — adjacent printed wall graphic (potential underlying for 3M 8991)

## Notes and history

Authored 2026-05-29 in P1-4B. Surfaced as standalone product after Henry's audit — buyer + use case (facility management / heavy-traffic protection) distinct from aesthetic wallcovering buyer.

**Action items:**

1. Install Lead / Finishing Operator: confirm Marabu StarLam 1600R availability (CRITICAL — determines Type II Certified viability)
2. Stan: confirm ClearShield Wall Armor + 3M 8991 stocking
3. Finishing Operator: document liquid-coating-application workflow (flagged for P4 separately)
4. Sales: document 3-tier wall protection intake script + Type II Certification path requirement question
