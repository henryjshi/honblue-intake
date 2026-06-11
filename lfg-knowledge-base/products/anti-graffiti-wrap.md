---
id: anti-graffiti-wrap
display_name: Anti-Graffiti Wrap (transit shelter / utility box / dumpster / fixed civic asset anti-vandalism wrap)
product_type:
  parent: exterior_signage
  subtype: anti_graffiti_wrap

# Master / specialization
master_product: false
specialization_of:

# Production posture
default_production_mode: in_house
default_outsource_partners: []

# Product intake fields
eligible_substrates:
  - id: 3m-ij180cv3
    tier: standard
    use_context: outdoor_permanent
    notes: "Standard cast vinyl base for smooth surfaces (utility boxes, metal cabinets)"
  - id: 3m-ij280cv4
    tier: premium
    use_context: outdoor_permanent
    notes: "Premium 4-mil cast for highest-spec contracts"
  - id: 3m-ij40
    tier: budget
    use_context: outdoor_temporary
    notes: "Calendered vinyl for shorter-cycle / lower-budget transit applications"
  - id: 3m-ij180mc-10lse
    tier: specialty
    use_context: outdoor_permanent
    notes: "High-tack low-surface-energy variant for textured exterior surfaces (concrete masonry, painted concrete block)"
  - id: 3m-8993-scotchgard-anti-graffiti
    tier: specialty
    use_context: outdoor_permanent
    notes: "REQUIRED overlaminate — the anti-graffiti chemistry layer; paired with any of the print films above"
  - id: 3m-8524-rough-surface-lam
    tier: specialty
    use_context: outdoor_permanent
    notes: "Rough-surface lam for masonry assets where 8993 over IJ8624 is the appropriate stack"

size_constraints:
  max_unsemmed_in: 60 x roll-length
  seaming_required_above: 60_width
  max_practical_in: 240 x 1000
  oversize_handling: |
    Above 60-inch width: produced in panels with overlap seams. Most transit shelter / utility box assets are well under seaming threshold. Bus exterior wraps may seam.

site_survey:
  requirement: yes
  conditions: |
    Required for fixed civic assets — substrate type (metal vs. concrete vs. plastic), surface condition (rust, prior paint, prior wrap residue), access (electrical clearance, traffic control), permit / facility owner approval workflow.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: yes
  pricing_implication: |
    Pricing per-asset (transit shelter, single utility box) or per-program (multi-asset civic campaign). Substrate tier + lam tier + install access drive cost. Multi-year service contracts common for transit / utility programs.

source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Authored in P8-2 from P-Taxo Step 4 substrate enablement. Anti-graffiti wrap is forked
  from vehicle-decal / wall-graphic / window-graphic because the customer journey is
  distinct: civic, utility, transit, and public works buyers contact us with anti-vandalism
  framing ("we keep losing our shelter graphics to taggers") rather than substrate or
  application framing. The 3M 8993 Scotchgard overlaminate is the chemistry that defines
  this product — paint / marker / sticker residue wipe-clean without damaging the
  underlying graphic.
  GAPS pending SME enrichment:
  (1) HONBLUE existing civic / transit / utility customer roster + sales lead-in
  (2) Hawaii city/county procurement vehicles for transit shelter wrap programs
  (3) Permit + facility-owner approval workflow per asset type
  (4) Multi-year service contract structure (replacement cycle, refresh cadence)
  (5) Install access requirements (boom truck for sign poles, traffic control for transit)
  (6) Anti-graffiti maintenance kit (cleaning supplies + customer handoff materials)

status: draft
last_verified: 2026-06-10
last_verified_by: Henry (P8-2 NEW — civic/transit/utility anti-vandalism wrap product)

aliases:
  - anti-graffiti wrap
  - anti-vandalism wrap
  - transit shelter wrap
  - utility box wrap
  - dumpster wrap
  - civic asset wrap
  - bus stop wrap
  - bollard wrap
  - traffic cabinet wrap
  - electrical box wrap
  - public works wrap
  - city wrap program
  - county wrap program
  - transit graphics
  - graffiti-resistant wrap
  - cleanable wrap
  - sticker-resistant wrap

typical_use_contexts:
  - outdoor_permanent
  - outdoor_temporary

not_suitable_for:
  - indoor_permanent
  - fleet
  - marine_adjacent (anti-graffiti lam not rated for salt exposure long-term)
  - regulated_ada

typical_buyers:
  - City / county procurement (transit, public works, parks)
  - Utility companies (electrical, water, telecom — utility box / cabinet asset programs)
  - Transit agencies (bus shelter wrap programs)
  - Waste management (dumpster wrap programs)
  - BIDs / downtown improvement districts (civic beautification programs)
  - Property management (high-vandalism commercial property exterior)
  - Sign program managers (multi-asset civic contracts)

typical_industries:
  - government
  - corporate

appears_in_use_cases:
  - civic-place-making
  - transit-shelter-graphics
  - park-trail-interpretive

size_range:
  smallest: utility box / electrical cabinet (24"x36" to 36"x48")
  largest: bus shelter (full multi-panel wrap, 100+ sq ft)
  most_common: utility box (36"x48") + transit shelter side panels (48"x96")

typical_lead_time_band: 2-4 weeks (substrate + lam stocking + permit + install scheduling)
typical_price_band: medium to high

certifications:
  - 3m_mcs

division: lfg

typical_compositions:
  - name: Transit Shelter Wrap (anti-graffiti, multi-panel)
    use_context: outdoor_permanent
    description: Multi-panel wrap of transit shelter side panels + bench-back + roof underside (depending on shelter spec). 3M IJ180Cv3 or IJ280cv4 cast print film + 3M 8993 anti-graffiti overlaminate. Customer can wipe-clean paint / marker / sticker residue. Multi-year service contracts typical — annual refresh + ad-hoc damage replacement.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180cv3
        role: print_film
      - id: 3m-8993-scotchgard-anti-graffiti
        role: overlaminate (anti-graffiti chemistry)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: vehicle-wrap-install-full-2-person
        role: install (similar discipline to vehicle wrap — multi-panel align + heat-set)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: high_touch
    certifications:
      - 3m_mcs

  - name: Utility Box / Electrical Cabinet Wrap
    use_context: outdoor_permanent
    description: Wrap of utility box / electrical cabinet — common asset for city beautification programs that turn drab cabinets into mini-canvases (artist-licensed designs, public art programs). 3M IJ180Cv3 + 8993 anti-graffiti. Access coordination with utility owner.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180cv3
        role: print_film
      - id: 3m-8993-scotchgard-anti-graffiti
        role: overlaminate
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications:
      - 3m_mcs

  - name: Masonry Surface Anti-Graffiti Wrap (concrete block, painted concrete)
    use_context: outdoor_permanent
    description: Anti-graffiti wrap on textured masonry — rough-surface print film + rough-surface lam paired for IJ8624 / 8524 stack, OR IJ180mC-10LSE high-tack base for painted concrete block. Distinct install discipline (rivet-roller, heat-set, extended dwell) per the rough-surface install guidance.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij8624
        role: print_film (rough-surface cast)
      - id: 3m-8524-rough-surface-lam
        role: overlaminate (rough-surface matched)
      - id: 3m-8993-scotchgard-anti-graffiti
        role: optional_outer_lam (where chemistry-only protection needed over rough-surface stack)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install (rivet-roller + heat-set)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: high_touch
    certifications:
      - 3m_mcs

legal_implications:
  - anti-graffiti-warranty-disclosure         # 8993 chemistry effectiveness varies by graffiti medium (paint type, marker type, sticker adhesive)
  - utility-asset-access-permit-disclosure    # access to utility-owned assets requires permission
  - transit-agency-procurement-disclosure     # transit contracts often require sole-source justification / bid process
  - multi-year-service-contract-clause        # refresh cycle + damage replacement scope
  - removal-method-disclosure                 # 3M MCS removal techniques per warranty
---

# Anti-Graffiti Wrap

Wrap product for fixed civic, utility, and transit assets where vandalism resistance is the primary spec driver. 3M Scotchgard 8993 overlaminate is the chemistry layer — paint, marker, and sticker residue can be wiped clean from the laminate face without damaging the underlying printed graphic.

## When to use [industry_standard]

- Transit shelters, bus stops, transit benches (multi-asset agency programs)
- Utility boxes, electrical cabinets, traffic signal cabinets (city beautification + utility asset programs)
- Dumpster wraps (waste management contracts, BID programs)
- Bollard wraps, traffic-furniture wraps (civic place-making programs)
- Park / trail interpretive panels at high-vandalism locations
- Storefront windows in high-vandalism commercial districts (overlap with `window-graphic` anti-graffiti composition)
- High-touch property exterior signage where chemical / sticker damage is a recurring cost

## When not to use [industry_standard]

- Indoor signage (8993 is over-spec; standard wall graphic is appropriate)
- Vehicle wraps (8993 is not the correct lam for fleet — use 8428 / 8519 / 8520 per MCS)
- Marine / saltwater-adjacent assets (8993 not rated for long-term salt exposure)
- Short-cycle promotional work (the anti-graffiti premium is not justified)

## Industry-standard composition logic [industry_standard]

Anti-graffiti chemistry sits in the LAM layer (3M 8993). The PRINT FILM underneath is selected by surface:

- **Smooth metal / fiberglass / plastic** (utility boxes, shelter panels): IJ180Cv3 (standard) or IJ280cv4 (premium)
- **Painted concrete block / low-surface-energy** (some bollard / masonry): IJ180mC-10LSE high-tack
- **Textured masonry** (brick, stucco, rough concrete): IJ8624 + 8524 rough-surface lam stack (8993 as optional outer chemistry layer)

The 8993 lam DOES NOT make a graphic graffiti-PROOF. It makes it graffiti-RESISTANT and CLEANABLE. Customer expectation setting is critical.

## HONBLUE production + supply notes [honblue_standard]

*(SME-review layer — Stan + sales lead.)*

- HONBLUE 3M 8993 stocking: confirmed via Item Inventory (JET1327)
- HONBLUE existing civic / transit / utility customer roster: TBD
- Hawaii city/county procurement vehicles for transit shelter programs: TBD
- Multi-year service contract structure (refresh cadence, ad-hoc damage replacement): TBD

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

- Hawaii sun + UV degrades vinyl + lam faster than mainland — service life expectation ~4-6 years vs. mainland 5-7
- Salt-air exposure in coastal civic areas (Waikīkī, harbor districts, marine bases) limits anti-graffiti effectiveness
- Volcanic ash exposure in Big Island districts is a less-documented degradation mode worth tracking

## Failure modes [industry_standard]

- **Sticker adhesive transfer** — some stickers leave aggressive adhesive residue that 8993 chemistry can't fully clean; manual peel + IPA may be required
- **Etching / scratching** — physical damage (key scratching, blade tagging) bypasses chemistry protection
- **Heat / heat gun attacks** — vandals using heat guns can degrade lam locally
- **UV degradation** — outer lam degrades with UV; service life replacement cycle assumed

## Cost and lead time band [honblue_standard]

Cost tier: medium per square foot (smooth surface IJ180Cv3 + 8993). High per square foot (rough-surface masonry stack). Multi-asset programs price on per-asset volume.

Lead time: 2-4 weeks (substrate + lam stocking + permit + install scheduling).

## Related entries

- Substrate alternates: `3m-ij180cv3`, `3m-ij280cv4`, `3m-ij180mc-10lse`, `3m-ij8624`, `3m-8993-scotchgard-anti-graffiti`, `3m-8524-rough-surface-lam`
- Labor: `vehicle-wrap-install-full-2-person`, `wall-window-graphic-install`
- Related products: `vehicle-decal` (mobile asset wrap), `wall-graphic` (interior wall graphic), `window-graphic` (anti-graffiti window composition)
- Use cases: `civic-place-making`, `transit-shelter-graphics`, `park-trail-interpretive`

## Notes and history

Authored 2026-06-10 in P8-2 as a Tier 1 net-new product unlocked by P-Taxo Step 4 substrate additions (3M 8993 Scotchgard, 3M 8524 rough-surface lam, 3M IJ180mC-10LSE). Forked from existing vehicle-decal / wall-graphic / window-graphic because the buyer (civic / utility / transit) frames the conversation around vandalism, not surface or substrate.

**Action items:**

1. Confirm HONBLUE existing civic / transit / utility customer roster + sales contacts
2. Document Hawaii procurement vehicles for transit shelter wrap programs (HART? City of Honolulu DTS?)
3. Document multi-year service contract structure (refresh cadence, replacement cycle)
4. Capture anti-graffiti maintenance kit + customer handoff materials
