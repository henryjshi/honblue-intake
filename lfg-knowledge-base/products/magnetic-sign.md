---
id: magnetic-sign
display_name: Magnetic Sign (non-vehicle — branded magnetic signs, promotional magnets, business card magnets, fridge magnets)
product_type:
  parent: stickers_and_labels
  subtype: magnetic_sign

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: in_house
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: magnetic-sheet
    tier: standard
    use_context: outdoor_temporary
    notes: "Printable magnetic sheet; standard non-vehicle magnetic"

size_constraints:
  max_unsemmed_in: 24 x roll-length (standard magnetic roll width)
  seaming_required_above: 24_width
  max_practical_in: Multi-piece magnetic assembly
  oversize_handling: Magnetic above roll width is unusual; typically rescope.

site_survey:
  requirement: never
  conditions: Customer-side install.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: no
  custom_substrate: no
  pricing_implication: Magnetic substrate fixed. Cut to size / shape via Zund.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Authored in P1-4B from `magnetic-sheet` substrate entry + B1 3M IJ40 (face print) +
  B2 3M 8519 (optional overlaminate).
  Previously only `vehicle-decal` Magnetic Vehicle Sign composition referenced magnetic-sheet
  substrate. No standalone product entry covered non-vehicle magnetic signs (promotional
  magnets, business card magnets, fridge magnets, locker magnets, branded asset tags on
  magnetic backing).
  Confidence 8. Substrate ref (magnetic-sheet) resolves cleanly.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P1-4B NEW from magnetic-sheet substrate)

aliases:
  - magnetic sign
  - magnet
  - branded magnet
  - promotional magnet
  - business card magnet
  - refrigerator magnet
  - fridge magnet
  - locker magnet
  - magnetic decal
  - magnetic ID
  - magnetic asset tag
  - magnetic banner
  - magnetic display
  - removable magnetic sign
  - magnetic name tag
  - magnetic shelf talker
  - magnetic POS sign
  - magnetic identification sign
  - magnetic safety sign
  - magnetic instructional sign
  # Customer-language aliases
  - branded fridge magnet
  - real estate magnet
  - real estate business card magnet
  - service business magnet
  - household services magnet
  - emergency contact magnet
  - sports team magnet
  - school team magnet

typical_use_contexts:
  - indoor_temporary
  - indoor_permanent
  - pop_retail
  - wayfinding

not_suitable_for:
  - fleet           # use vehicle-decal for vehicle-specific magnetic signs
  - marine_adjacent
  - floor_traffic
  - regulated_ada
  - outdoor_permanent  # standard magnetic-sheet not weather-rated for outdoor permanent

typical_buyers:
  - Marketing director (promotional giveaway + brand recognition)
  - Real estate agent (business card magnets — high-volume distribution)
  - Service business owner (household-services magnets — plumber / electrician / HVAC / handyman)
  - School / sports team (team magnet + spirit magnets)
  - Retail operator (magnetic POS + asset tag + shelf talker)
  - Event organizer (event-tied giveaway magnet)
  - Nonprofit (donor recognition + event giveaway)
  - Small business owner (branded refrigerator magnet for customer retention)
  - Facility manager (magnetic safety sign + instructional sign for industrial environment)

typical_industries:
  - retail
  - financial-services  # real estate
  - corporate
  - nonprofit-education

appears_in_use_cases:
  - seasonal-retail-refresh
  - brand-rollout

size_range:
  smallest: small business card magnet (2"x3.5")
  largest: large magnetic banner (24"x36"+)
  most_common: 4"x6" promotional magnet OR 2"x3.5" business card magnet

typical_lead_time_band: 3-7 business days standard; same-day rush for small jobs
typical_price_band: low (high-volume promotional) to medium (large branded magnetic signs)

certifications: []

division: lfg

typical_compositions:
  - name: Business Card Magnet (real estate / service business high-volume)
    use_context: indoor_permanent
    description: Business card-style magnet (2"x3.5" standard) for real estate agent + household services + small business customer retention. High-volume per-unit promotional category — real estate agents commonly distribute hundreds per neighborhood. Magnetic substrate + IJ40 vinyl print face + Zünd contour cut. Customer keeps magnet on fridge / file cabinet for ongoing brand visibility.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: magnetic-sheet
        role: magnetic_substrate
      - id: 3m-ij40
        role: print_film (calendered vinyl applied to magnetic substrate face)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: zund-contour-cut
        role: cut (to standard business card size or custom shape)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: long
    complexity: standard
    certifications: []

  - name: Promotional Branded Magnet (small format giveaway)
    use_context: indoor_permanent
    description: Branded promotional magnet for event giveaway, retail loyalty, school team spirit, nonprofit donor recognition. Typically 3"x4" or 4"x6" with brand graphic. Magnetic substrate + IJ40 vinyl print face. High-volume per-unit production.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: magnetic-sheet
        role: magnetic_substrate
      - id: 3m-ij40
        role: print_film
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: long
    complexity: standard
    certifications: []

  - name: Large Magnetic Sign / Magnetic Banner (POS / asset tag / safety)
    use_context: indoor_permanent
    description: Larger magnetic sign / magnetic banner — typically 12"x18" up to 24"x36"+ — for magnetic POS sign, asset tag on metal equipment, safety / instructional sign on industrial metal surfaces, locker decoration, retail magnetic shelf talker. Magnetic substrate + IJ40 print + optional 8519 overlaminate.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: magnetic-sheet
        role: magnetic_substrate
      - id: 3m-ij40
        role: print_film
      - id: 3m-8519-laminate
        role: overlaminate (optional — protects from wear on heavy-handling applications)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish (optional)
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: long
    complexity: standard
    certifications: []

# ===== Legal implications =====
legal_implications:
  - magnetic-surface-paint-clause               # Magnetic signs on freshly-painted surfaces can leave moisture marks (trapped condensation); customer education needed
  - magnetic-strength-substrate-disclosure      # Magnetic strength depends on substrate ferrous content; not all "metal" surfaces are magnetic (aluminum / stainless not magnetic)
  - color-tolerance-multi-batch-clause          # Multi-batch promotional magnet runs: color match across batches very close but not perfect
  - customer-art-ip-indemnification             # Customer-supplied content for branded magnets requires IP indemnification
  - high-volume-fulfillment-scope-clause        # High-volume promotional magnet orders: bulk pack + distribution scope documented per project
  - indoor-use-disclosure                       # Standard magnetic-sheet not weather-rated for outdoor permanent; vehicle magnetic is separate (vehicle-decal product)
  - removability-customer-self-apply-clause     # Magnetic signs are customer-self-apply; no install labor included (unless contracted)

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Local production turnaround (3-7 day standard, rush available) on high-volume promotional magnet
      work eliminates mainland freight delay. Three-tier magnet product range (business card / promotional /
      large magnetic sign) covers full magnet-business spectrum.
  - axis: vs_local_competitor
    position: |
      Magnetic substrate + IJ40 vinyl print + 8519 overlaminate (optional) + Zünd precision contour
      cut for custom shapes. High-volume production capability for real estate / service business
      mass distribution promotional category.
  - axis: vs_diy_or_inhouse
    position: |
      Magnet production is print + contour cut + bulk pack at scale. DIY / single-piece shops typically
      can't deliver high-volume promotional magnet runs at competitive per-unit cost. HONBLUE handles
      bulk production + per-unit pricing for high-volume distributors.
---

# Magnetic Sign

## What it is [industry_standard]

Non-vehicle magnetic signs — branded promotional magnets, business card magnets, refrigerator magnets, locker magnets, magnetic POS signs, magnetic asset tags, safety / instructional signs on magnetic surfaces. Built on magnetic-sheet substrate with IJ40 vinyl face print + optional 8519 overlaminate for protection.

Distinct from `vehicle-decal` Magnetic Vehicle Sign composition — vehicle magnetic signs are vehicle-specific (different substrate + different use case).

## Who buys this and why [industry_standard]

- **Real estate agent** — business card magnets (high-volume per-neighborhood distribution)
- **Service business owner** — household services magnet (plumber / electrician / HVAC) for customer retention
- **Marketing director** — promotional giveaway, brand recognition
- **School / sports team** — team magnet + spirit magnets
- **Retail operator** — magnetic POS + asset tag + shelf talker
- **Event organizer** — event-tied giveaway magnet
- **Nonprofit** — donor recognition + event giveaway
- **Facility manager** — magnetic safety sign + instructional sign

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE magnetic-sheet stocking
- HONBLUE high-volume magnet production capacity per shift
- HONBLUE real estate agent + service business customer base for business card magnets
- HONBLUE typical magnet order profile (business card high-volume vs promotional vs large POS)

## Related entries

- Substrate:
  - `magnetic-sheet` — magnetic substrate
- Print substrate:
  - `3m-ij40` — vinyl face print
- Optional overlaminate:
  - `3m-8519-laminate` — protection for heavy-handling applications
- Workflows:
  - `prepress-file-prep`, `latex-print-hp-latex`, `laminate-roll-overlaminate`, `zund-contour-cut`
- Related products:
  - `vehicle-decal` — vehicle-specific magnetic signs (parallel category)
  - `custom-sticker` — adjacent promotional product category

## Notes and history

Authored 2026-05-29 in P1-4B. Surfaced as standalone product after Henry's audit — no existing product entry covered non-vehicle magnetic signs despite real customer base in real estate / service businesses / promotional / retail.

**Action items:**

1. Stan: confirm magnetic-sheet stocking + bulk-pack pricing for high-volume
2. Sales: document real estate + service business customer base for business card magnet category
3. Marketing: position non-vehicle magnetic sign as separate product from vehicle-decal Magnetic Vehicle Sign
