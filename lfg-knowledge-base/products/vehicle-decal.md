---
id: vehicle-decal
display_name: Vehicle Decal (partial wraps, spot graphics, cut vinyl lettering)
product_type:
  parent: vehicle_graphics
  subtype: vehicle_decal

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: in_house
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: 3m-ij35
    tier: budget
    use_context: outdoor_temporary
    notes: "Calendered economy vinyl; short-to-medium term"
  - id: 3m-ij40
    tier: standard
    use_context: outdoor_permanent
    notes: "Polymeric calendered; mid-tier workhorse fleet film"
  - id: 3m-ij180cv3
    tier: premium
    use_context: outdoor_permanent
    notes: "Cast vinyl; full-vehicle wrap standard; MCS-paired"

size_constraints:
  max_unsemmed_in: 54 x roll-length
  seaming_required_above: 54_width
  max_practical_in: Per-decal; multi-piece for full-vehicle
  oversize_handling: |
    Most decals fit within roll width; full-vehicle decals seam at body panel joints.

site_survey:
  requirement: never
  conditions: |
    Most decals are customer-side install or simple HONBLUE install; no site visit needed.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: yes
  pricing_implication: Standard cut decals priced per-piece. Custom shape via Zund contour cut.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from honblue.com vehicle page which explicitly lists Partial Vehicle Wraps,
  Perforated Window Vinyl, Spot Graphics, and Cut Vinyl Lettering as distinct vehicle
  graphic variants below the full Fleet Wrap. The vehicle_decal subtype already exists
  in the application_type vocabulary; this entry fills the no-entry gap.
  Composition refs resolve cleanly to existing entries.
  GAPS that need verification:
  (1) HONBLUE typical customer segmentation for partial wraps vs. spot graphics vs. cut vinyl
  (2) HONBLUE pricing tier structure (vehicle decals are typically 25-50% of fleet wrap cost)
  (3) Local Hawaii vehicle window perforated regulations (driver-vision area restrictions)
  RECOMMEND: install lead + sales lead.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (Phase 1A draft from honblue.com vehicle page + vocab subtype gap)

aliases:
  - vehicle graphics (when partial)
  - partial wrap
  - partial vehicle wrap
  - vehicle decals
  - vehicle lettering
  - cut vinyl lettering
  - spot graphics
  - vehicle spot graphics
  - vehicle window perf
  - perforated vehicle window vinyl
  - vehicle window decal
  - door decal (vehicle door)
  - vehicle logo
  - fleet decal

typical_use_contexts:
  - fleet

typical_buyers:
  - Fleet manager (lower-cost alternative to full wraps)
  - Operations director (consistent brand across fleet without full-wrap budget)
  - Owner-operator (small business vehicle branding — most affordable option)
  - Marketing manager (vehicle as brand touchpoint at entry-tier cost)
  - Service business operator (HVAC, plumbing, landscaping — work van branding)
  - Bus / transit operator (window perf and door decals)

typical_industries:
  - corporate
  - retail
  - aec

appears_in_use_cases: []

typical_industries_notes:
  - Service businesses (HVAC, plumbing, landscaping, cleaning, pest control)
  - Logistics / delivery (small fleet operators)
  - Transportation (transit, taxi, tour operators with window perf)
  - Construction (work truck identification)
  - Real estate (agent vehicle branding)
  - Professional services (consultant/contractor vehicles)
  - Tourism (tour bus window perf, tourism shuttle decals)

size_range:
  smallest: small door logo or contact-info decal (single 12x18 inch piece)
  largest: 75% partial wrap covering most non-door body panels

typical_lead_time_band: 1-2 weeks standard; rush available
typical_price_band: low (cut vinyl) to medium (partial wraps)

certifications:
  - 3m_mcs
  - uasg
  - pdaa_master (when premium partial wrap composition)

division: lfg

typical_compositions:
  - name: Partial Vehicle Wrap (25-75% coverage)
    use_context: fleet
    description: Partial vehicle wrap covering specific panels (rear, sides, hood) rather than full vehicle. Multi-year service life. Bridge tier between full fleet wrap and spot graphics — substantial brand visibility at meaningfully lower cost than full wrap.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180cv3
        role: print_film (cast for conformability)
      - id: 3m-8519-laminate
        role: overlaminate
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
      - id: zund-contour-cut
        role: cut (panel sizing and contour cut for partial coverage)
    labor:
      - id: prepress-labor
        role: prepress
      - id: vehicle-wrap-install-full-2-person
        role: install (full vehicle install crew handles partial too)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - 3m_mcs
      - pdaa_master

  - name: Spot Graphics (door logos, body decals, identification)
    use_context: fleet
    description: Strategically-placed branded decals on vehicle body — door logos, side body brand identification, rear window contact info. Most affordable vehicle graphic option. Common for service business owner-operators and small fleets.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180cv3
        role: print_film (cast for compound-curve door panels)
      - id: 3m-ij40
        role: print_film (calendered alternative for flat door surfaces; cost-saving option)
      - id: 3m-8519-laminate
        role: overlaminate
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
      - id: zund-contour-cut
        role: cut (precision contour cut around logo and text shapes)
    labor:
      - id: prepress-labor
        role: prepress
      - id: vehicle-wrap-install-full-2-person
        role: install (smaller job typically; full crew but shorter duration)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications:
      - 3m_mcs

  - name: Cut Vinyl Lettering (text-only identification)
    use_context: fleet
    description: Most affordable vehicle graphic — cut vinyl letters and contact information applied directly to vehicle. No printed graphic; substrate is solid color vinyl cut to letter/logo shapes. Standard for owner-operators and service businesses.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-7125
        role: cut_vinyl (3M Scotchcal 7125 — premium solid-color cut vinyl; outdoor permanent service life)
      - id: 3m-7725
        role: cut_vinyl_alternative (3M Scotchcal 7725 — premium intermediate-tier cut vinyl)
      - id: 3m-ij40
        role: cut_vinyl_economy (calendered alternative for budget-tier cut vinyl applications)
    workflows:
      - id: prepress-file-prep
        role: prepress (vector outline preparation)
      - id: zund-contour-cut
        role: cut (precision cut from solid color vinyl)
    labor:
      - id: prepress-labor
        role: prepress
      - id: vehicle-wrap-install-full-2-person
        role: install (alignment-critical; smaller crew possible)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications: []

  - name: Vehicle Window Perforated (rear / side window branding)
    use_context: fleet
    description: Perforated window vinyl on vehicle rear and side windows — branding from outside, see-through visibility from inside. Common for buses, transit vehicles, taxis, tour vehicles. Verify local jurisdiction regulations on driver-vision area windows.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-8170-perforated-window
        role: print_film (P40 for more opaque graphic; P50 for more interior visibility)
      - id: 3m-8519-laminate
        role: overlaminate (optional; fleet durability)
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
      - id: vehicle-wrap-install-full-2-person
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications:
      - 3m_mcs

  - name: Magnetic Vehicle Sign (removable, temp-and-go)
    use_context: fleet
    description: Magnetic vehicle signs — removable, no adhesive, temporary branding. Common for owner-operators using personal vehicle for business, sales reps in shared fleet vehicles, short-term promotional. Lower durability than adhesive vinyl but reusable across vehicles.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: magnetic-sheet
        role: magnetic_base_substrate (printable magnetic substrate)
      - id: 3m-ij40
        role: print_film (calendered vinyl applied to magnetic substrate face when print quality matters)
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
      # No install labor — customer self-applies (magnetic just sticks to vehicle body)
    fulfillment:
      - id: will-call-oahu
    durability_expectation: short
    complexity: standard
    certifications: []

# ===== Legal implications =====
legal_implications:
  - mcs-warranty-substitution-disclosure        # MCS warranty requires all 3M components
  - vehicle-window-jurisdictional-disclosure    # Local jurisdiction restrictions on driver-vision area window film
  - cut-vinyl-color-tolerance-disclosure        # Solid-color cut vinyl varies by lot; brand-critical multi-vehicle deployment requires lot-match documentation
  - magnetic-sign-surface-paint-clause          # Magnetic signs on freshly-painted surfaces can leave moisture marks (trapped condensation); customer education needed
  - magnetic-sign-no-install-labor-clause       # Magnetic signs are customer-self-applied; no install labor included
  - surface-prep-customer-side-scope-clause     # Door / panel cleaning required before install; customer-side scope unless contracted

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Five-tier vehicle decal product range (partial wrap / spot graphics / cut vinyl / window perforated /
      magnetic) covers full small-business and owner-operator price spectrum. Local install eliminates
      ship-and-find-installer coordination for service-business owner-operators.
  - axis: vs_local_competitor
    position: |
      Full 3M cut vinyl family (7125 / 7725 / IJ40 economy tier) — premium cut vinyl with documented
      outdoor service life. Magnetic vehicle sign + cut vinyl pricing pair as upsell path for
      owner-operators starting at cut vinyl who progress to partial wrap.
  - axis: vs_diy_or_inhouse
    position: |
      Cut vinyl alignment (door letters, side identification) is install-critical; DIY tends to crooked /
      bubbled application. Quality printed spot graphics + zund precision contour cut + on-site install
      delivers professional appearance vs. DIY adhesive-vinyl outcomes.
---

# Vehicle Decal (partial wraps, spot graphics, cut vinyl lettering)

## What it is [industry_standard]

The "everything below full vehicle wrap" category — partial wraps (25-75% coverage), spot graphics (door logos, body decals), cut vinyl lettering (text-only identification), vehicle window perforated film, and magnetic vehicle signs. Distinct from `fleet-wrap` (full vehicle coverage); the volume LFG-industry category for small-business and owner-operator vehicle branding.

Per honblue.com vehicle page, HONBLUE markets these explicitly as separate options below full wrap, with affordability progression: cut vinyl lettering (cheapest) → spot graphics → partial wraps (most expensive within decal category, still below full wrap).

## Who buys this and why [industry_standard]

Vehicle decal buyers want vehicle branding without full-wrap budget:

- **Owner-operators** of small service businesses — vehicle as primary brand touchpoint, budget-constrained
- **Service businesses** (HVAC, plumbing, landscaping, cleaning) — work van/truck identification
- **Small fleet operators** — consistent fleet identification at lower per-vehicle cost
- **Real estate agents** — vehicle branding as marketing
- **Professional services** — consultant and contractor vehicle identification
- **Bus / transit operators** — perforated window branding without full vehicle wrap
- **Marketing managers** — vehicle as brand touchpoint where full wrap is unjustified

The buyer's job-to-be-done:

- "I need our company name on the work truck" → cut vinyl lettering
- "We want our logo and contact info visible on the fleet" → spot graphics
- "We can't afford full wraps but want substantial brand visibility" → partial wraps
- "Our tour bus needs branded rear window" → vehicle window perf
- "I use my personal car for business sometimes" → magnetic signs

The decision logic is almost always budget-driven within the vehicle-graphics category.

## Use contexts [industry_standard]

Single primary use context:

1. **`fleet`** — all vehicle decal work falls in the fleet use context, even when applied to a single owner-operator vehicle

## Composition decision logic [industry_standard]

Vehicle decal decision logic is driven by coverage scope + budget:

**Question 1: How much vehicle coverage does the customer want?**

- Most/all of the vehicle → `fleet-wrap` (different application; use fleet-wrap)
- 25-75% of vehicle (rear panels, sides, hood) → Partial Vehicle Wrap composition
- Specific brand elements only (door logos, side branding) → Spot Graphics composition
- Text/lettering only → Cut Vinyl Lettering composition
- Window branding (rear, sides) → Vehicle Window Perforated composition
- Removable / temporary → Magnetic Vehicle Sign composition

**Question 2: Permanent vs. removable?**

- Permanent → adhesive vinyl composition (Partial / Spot / Cut Vinyl Lettering)
- Removable / shared vehicle → Magnetic Vehicle Sign composition

**Question 3: Substrate tier?**

- Premium / multi-year service / compound curves → IJ180Cv3 cast
- Flat panels / cost-sensitive → IJ40 calendered acceptable
- Window perf → IJ8170 specifically

## Industry-standard composition [industry_standard]

The most-volume composition is Spot Graphics — door logos + contact info on service vehicles. Industry-standard recipe:

- **Substrate**: 3M IJ180Cv3 cast (or IJ40 calendered for flat panels and budget-sensitive)
- **Laminate**: 3M 8519 luster
- **Print**: HP Latex
- **Install**: 2-person crew (full install crew; smaller job than full wrap)
- **Service life**: 5-7 years (cast) or 3-5 years (calendered) in Hawaii outdoor

For cut vinyl lettering specifically: solid-color vinyl is cut directly from a roll (no print step); application transfer tape used for install. The cheapest vehicle graphic option at scale.

## What HONBLUE does well on this [honblue_standard]

*(SME-review layer.)*

Same install crew and certifications as fleet-wrap — PDAA Master + 3M MCS + UASG. Local Hawaii install with same trade-wind and tropical UV expertise.

Vehicle decal work likely outpaces full fleet wrap in unit volume but at lower per-job revenue. The service-business owner-operator market is steady recurring demand.

## What's harder for us / limits [honblue_standard]

*(SME-review layer.)*

- Vehicle decal pricing is competitive — online vendors compete on cut vinyl lettering price; HONBLUE positioning emphasizes Hawaii-local quality and install
- Magnetic signs are a different production approach (substrate not in current KB)
- Local Hawaii vehicle-window perf regulations on driver-vision areas

## Hawaii context [industry_standard + honblue_standard]

- **Service business market**: substantial owner-operator service businesses in Hawaii (HVAC, plumbing, landscaping, cleaning) drive steady cut-vinyl-lettering and spot-graphic demand
- **Tour and transit market**: tour buses, transit, tour vans use vehicle window perf extensively
- **Tropical UV**: same as fleet-wrap — Hawaii UV reduces mainland warranty by ~1 tier
- **Salt-air marine adjacent**: fleet decals on harbor-area work trucks show accelerated wear
- **Pricing tier vs. mainland competitors**: cut vinyl lettering competes against online mainland vendors; HONBLUE positioning emphasizes quality and Hawaii-local install

## Common upsell / cross-sell

- **Cut vinyl lettering → spot graphics → partial wrap → full wrap**: natural progression as customer's brand investment grows
- **Multi-vehicle programs**: single owner-operator becomes small fleet; vehicle decal customer becomes fleet-wrap customer over time
- **Adjacent applications**: vehicle decal customers often also need yard signs, banners, business cards (commercial print side)

## Buyer-facing FAQs

**Q: What's the cheapest way to brand my work truck?**

A: Cut vinyl lettering — solid-color vinyl cut to your company name, phone, and basic info, applied to door panels. Lowest cost per vehicle.

**Q: How long does spot graphics last?**

A: Same substrate as full fleet wrap. 5-7 years mainland; 4-5 years Hawaii outdoor with cast vinyl; less for calendered.

**Q: Can I move the magnetic signs between cars?**

A: Yes — magnetic signs stick to ferrous body panels and can be transferred between vehicles. Lower durability than adhesive vinyl (1-2 year typical with regular use) but reusable.

**Q: Can window pe