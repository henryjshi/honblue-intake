---
id: step-and-repeat-backdrop
display_name: Step-and-Repeat Backdrop / Event Backdrop (press conferences, photo ops, red carpets, corporate launches, weddings)
product_type:
  parent: tradeshow_and_event
  subtype: step_and_repeat_backdrop

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: hybrid
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: fabric-seg-banner
    tier: premium
    use_context: indoor_temporary
    notes: "SEG fabric (premium reusable backdrop)"
  - id: scrim-banner
    tier: budget
    use_context: indoor_temporary
    notes: "Vinyl backdrop (single-event)"

size_constraints:
  max_unsemmed_in: Per substrate roll width
  seaming_required_above: fabric_width
  max_practical_in: 8 x 16 ft typical event backdrop
  oversize_handling: Large backdrops use SEG framework with multi-panel construction.

site_survey:
  requirement: never
  conditions: Event-deployed; not installed at customer fixed site.

customization_scope:
  custom_size: yes
  custom_shape: limited
  custom_finish: yes
  custom_substrate: limited
  pricing_implication: SEG vs. vinyl drives cost. Sponsor logo coordination drives prepress scope.
source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Authored in P1-4A from existing substrate entries (fabric-seg-banner, scrim-banner, foam-board)
  + industry-standard step-and-repeat / event backdrop practice. No standalone product entry
  existed previously; could have been inferred from `tradeshow-display` but the buyer + use case
  is distinct (event planner / corporate marketing / wedding planner / press conference organizer
  vs tradeshow exhibitor).
  Use case: press conferences, photo ops at events, red carpet step-and-repeat, corporate launches,
  award shows, weddings, fundraisers, photography backdrop, podcast / interview setup.
  Confidence 7 (not 8) pending:
  (1) HONBLUE dye-sub workflow / outsourcing for SEG fabric production (recurring SME blocker)
  (2) HONBLUE retractable banner stand hardware vendor relationships (Orbus / WS Display)
  (3) HONBLUE event-coordination scope (delivery only vs setup on-site)
  Confidence 7 → 8 once Stan + Sales + Install Lead review.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P1-4A NEW from B6 fabric / scrim banner substrates + industry-standard event backdrop practice)

aliases:
  - step-and-repeat
  - step and repeat
  - step-and-repeat backdrop
  - event backdrop
  - photo backdrop
  - press conference backdrop
  - press backdrop
  - red carpet backdrop
  - red-carpet backdrop
  - media backdrop
  - media wall
  - photo wall
  - branded backdrop
  - corporate backdrop
  - corporate launch backdrop
  - awards backdrop
  - awards show backdrop
  - product launch backdrop
  - wedding backdrop
  - fundraiser backdrop
  - charity event backdrop
  - photo booth backdrop
  - selfie wall
  - selfie backdrop
  - influencer photo wall
  - branded photo wall
  - PR backdrop
  - publicity backdrop
  - sponsor wall                # event sponsor recognition backdrop
  - sponsor backdrop
  - logo wall
  - logo backdrop
  - podcast backdrop
  - interview backdrop

typical_use_contexts:
  - indoor_temporary
  - outdoor_event_short

not_suitable_for:
  - indoor_permanent
  - outdoor_permanent
  - fleet
  - marine_adjacent
  - floor_traffic
  - regulated_ada

typical_buyers:
  - Event planner (corporate events + private events + weddings)
  - PR / corporate communications director (press conferences + product launches + media events)
  - Marketing director (brand activation events + influencer events)
  - Wedding planner (wedding photo backdrop)
  - Fundraiser coordinator (charity event sponsor wall + photo backdrop)
  - Corporate event producer (annual conferences + awards shows + executive events)
  - Sports event organizer (post-game press conference backdrop + media wall)
  - Movie / entertainment production company (premiere events + red carpet)
  - Government / institutional events (press conferences + ceremonies)

typical_industries:
  - corporate
  - hospitality
  - government
  - nonprofit-education
  - retail        # brand activation events

appears_in_use_cases:
  - event-backdrop
  - fundraiser-event-package
  - brand-rollout

typical_industries_notes:
  - Corporate events (annual conferences, product launches, executive events, sales kickoffs)
  - Press conferences (media announcements, government, sports)
  - Awards shows (industry awards, charity awards, sports awards)
  - Weddings + private events (photo backdrop)
  - Fundraisers + charity events (sponsor wall + step-and-repeat)
  - Movie / entertainment premieres (red carpet)
  - Brand activations (influencer events + brand experiences)
  - Sponsorship visibility (sports + entertainment + corporate)

size_range:
  smallest: small photo booth backdrop (5'x6' or 6'x6')
  largest: large red-carpet / awards backdrop (8'x20' or 10'x30'+ multi-panel)
  most_common: 8'x8' or 8'x10' standard step-and-repeat

typical_lead_time_band: 1-2 weeks standard; 3-5 days rush for time-sensitive press events
typical_price_band: medium to high

certifications:
  - class_a_fire   # most SEG + scrim fabric materials carry fire ratings for venue compliance

division: lfg

typical_compositions:
  - name: Standard SEG Fabric Step-and-Repeat Backdrop
    use_context: indoor_temporary
    description: Standard premium step-and-repeat / event backdrop on SEG fabric. Polyester knit with silicone-edge-sewn gasket; mounted in aluminum-extrusion frame system. 8'x8' or 8'x10' typical size. Repeating sponsor logos / brand mark pattern. Reusable + laundering-tolerant per SEG product positioning. Ships rolled between events; sets up in minutes via frame insertion.
    production_mode: hybrid                          # dye-sub may be in-house or outsourced
    outsource_partner:                              # frame vendor (orbus / ws_display / testrite); SEG dye-sub if outsourced
    substrates:
      - id: fabric-seg-banner
        role: print_substrate (polyester knit with silicone-edge gasket)
    workflows:
      - id: prepress-file-prep
        role: prepress (repeating pattern layout for step-and-repeat aesthetic)
      # dye-sub-print workflow NOT YET DRAFTED — flagged for P4
    labor:
      - id: prepress-labor
        role: prepress
    fulfillment:
      - id: will-call-oahu
      - id: install-fulfillment-oahu
        role: when HONBLUE delivers + sets up on-site at venue
    durability_expectation: long
    complexity: standard
    certifications:
      - class_a_fire

  - name: Entry-Tier Vinyl Banner Backdrop
    use_context: indoor_temporary
    description: Entry-tier event backdrop on scrim banner (vinyl) with pole-pocket mounting or grommets. Lower-cost alternative to SEG fabric — appropriate for short-term / single-use events, budget-constrained events, fundraisers / charity events where cost matters. Less premium-looking than SEG; cannot ship rolled without creasing risk.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: scrim-banner
        role: print_substrate
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: zund-contour-cut
        role: cut (grommet placement + pole-pocket hemming)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: medium
    complexity: standard
    certifications: []

  - name: Multi-Panel Red Carpet / Awards Show Backdrop
    use_context: indoor_temporary
    description: Large-format multi-panel red carpet / awards show backdrop. Multiple SEG fabric panels sequenced across a single visual — sponsor logos + brand-of-event repeated across full width. Typical 10'x30' or larger; multi-panel construction with frame system extending across panel seams. Premium event-production scope.
    production_mode: hybrid
    outsource_partner:
    substrates:
      - id: fabric-seg-banner
        role: primary_print_substrate (multi-panel coordinated sequence)
    workflows:
      - id: prepress-file-prep
        role: prepress (multi-panel sequenced graphic + sponsor logo coordination)
      # dye-sub-print workflow flagged for P4
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: install-fulfillment-oahu
        role: on-site frame assembly + panel insertion at venue
    durability_expectation: long
    complexity: custom
    certifications:
      - class_a_fire

  - name: Photo Booth / Selfie Wall (small format)
    use_context: indoor_temporary
    description: Small-format photo booth / selfie wall backdrop. 5'x6' or 6'x6' typical size; common for weddings, branded activations, influencer events, conference photo booths, social media moments. SEG fabric for premium reusable OR scrim banner for single-event budget tier. Often paired with retractable banner stand hardware for tool-less setup.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: fabric-seg-banner
        role: premium_substrate (SEG for reusable / multi-event use)
      - id: scrim-banner
        role: budget_alternative (vinyl for single-event use)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print (scrim banner variant)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: medium
    complexity: standard
    certifications: []

# ===== Legal implications =====
legal_implications:
  - venue-fire-compliance-clause                # Most convention centers + hospitality venues require Class A / B fire-rated fabric per venue
  - sponsor-logo-substantiation-clause          # Sponsor logo placement: customer-substantiated sponsor approval + logo files required
  - customer-art-ip-indemnification             # Customer-supplied logos / sponsor marks require IP indemnification
  - frame-hardware-vendor-coordination-clause   # SEG frame hardware typically vendor-sourced (Orbus / WS Display / Testrite)
  - dye-sub-color-tolerance-disclosure          # Dye-sub color profile + fabric lot variation: batch-to-batch color match very close but not perfect
  - on-site-setup-scope-clause                  # On-site setup at venue is separate scope from production / delivery; documented at intake
  - event-venue-load-in-coordination-clause     # Venue load-in window + AV / event production coordination — separate scope
  - reusable-fabric-laundering-clause           # SEG fabric is reusable + laundering-tolerant per documented care; multiple-event customer base
  - press-event-time-sensitivity-clause         # Press conference / time-sensitive events: rush turnaround scope documented

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Local production turnaround (1-2 weeks standard; 3-5 day rush) for time-sensitive press / media
      / event scope. Mainland PSPs ship completed backdrops with extended freight delay — Hawaii events
      with press conferences / corporate launches / awards / time-sensitive media moments benefit
      materially from local fast turnaround. On-site setup coordination with HONBLUE install team.
  - axis: vs_local_competitor
    position: |
      Four-tier event backdrop range (standard SEG / entry-tier vinyl / multi-panel red carpet /
      photo booth) covers full event-production budget spectrum. SEG reusable fabric + frame system
      vendor coordination + multi-panel sequencing capability for premium event scope.
  - axis: vs_diy_or_inhouse
    position: |
      Event backdrop is multi-substrate (SEG vs vinyl) + frame hardware coordination + venue load-in
      + on-site setup integrated scope. DIY / single-discipline shops typically miss frame system
      compatibility or venue fire-rating compliance; HONBLUE handles all dimensions as integrated
      event-production scope.
---

# Step-and-Repeat Backdrop / Event Backdrop

## What it is [industry_standard]

Reusable or single-use event backdrop with repeating sponsor logos / brand mark pattern — the classic "step-and-repeat" photo backdrop seen at press conferences, red carpet events, awards shows, corporate launches, fundraisers, weddings, and brand activations. SEG fabric construction for premium reusable + multi-event use; scrim banner construction for single-event budget tier.

Distinct from `tradeshow-display` because the use case is event-driven (press / photo / media / awards / wedding) rather than tradeshow booth exhibitor. Buyer is event planner / corporate communications director / wedding planner / event producer.

## Who buys this and why [industry_standard]

- **Event planner** — corporate events, weddings, private events, brand activations
- **PR / corporate communications director** — press conferences, product launches, media events
- **Marketing director** — brand activation events, influencer events, awards
- **Wedding planner** — wedding photo backdrop
- **Fundraiser coordinator** — charity event sponsor wall + photo backdrop
- **Sports event organizer** — post-game press conference backdrop
- **Movie / entertainment production** — premiere events + red carpet
- **Government / institutional events** — press conferences, ceremonies

## Composition decision logic [industry_standard]

**Question 1: Reusable across multiple events OR single-use?**
- Reusable / multi-event → SEG Fabric composition (premium)
- Single-use → Vinyl Banner Backdrop composition (budget)

**Question 2: What's the scale?**
- Small photo booth / selfie wall → 5'x6' or 6'x6' single-panel
- Standard step-and-repeat → 8'x8' or 8'x10' single-panel
- Premium red carpet / awards → 10'x30'+ multi-panel sequenced

**Question 3: Venue setup scope?**
- Customer-self-deploy → will-call delivery
- HONBLUE on-site setup at venue → install-fulfillment-oahu (additional scope)

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE dye-sub print path for SEG fabric — in-house OR outsourced (recurring SME blocker)
- HONBLUE SEG frame vendor relationships (Orbus / WS Display / Testrite) + retractable banner stand hardware
- HONBLUE on-site event setup capacity + venue load-in coordination experience
- HONBLUE event customer base (corporate / weddings / press / fundraisers): TBD
- HONBLUE rush turnaround capacity for press-event time-sensitive scope: TBD

## Hawaii context [honblue_standard]

Hawaii event production market includes:
- Hawaii Convention Center + hotel ballroom event circuit
- Press conferences for sports + government + corporate Hawaii media
- Wedding photo backdrop (Hawaii destination weddings are significant volume)
- Brand activation events tied to tourism
- Awards shows + fundraisers + nonprofit galas

Hawaii event customer base is meaningful + recurring + relationship-driven.

## Related entries

- Substrates:
  - `fabric-seg-banner` — premium SEG fabric for reusable backdrops
  - `scrim-banner` — entry-tier vinyl alternative
  - `foam-board` — alternative for small rigid backdrop (not yet documented in compositions; could add)
- Workflows:
  - `prepress-file-prep`, `latex-print-hp-latex`
  - `dye-sub-print` workflow NOT YET DRAFTED (flagged for P4)
- Related products:
  - `tradeshow-display` — adjacent event signage (different buyer; tradeshow exhibitor)
  - `banner-fabric` — substrate-level alternative

## Notes and history

Authored 2026-05-29 in P1-4A from industry-standard step-and-repeat / event backdrop practice + B6 fabric / scrim banner substrates. Surfaced as standalone product after Henry's audit — buyer + use case + sales motion distinct from tradeshow exhibitor work.

**Action items:**

1. Stan: confirm SEG frame vendor relationships + dye-sub print path resolution (recurring SME blocker)
2. Sales: document event customer-segment intake (corporate / press / wedding / fundraiser / awards)
3. Install Lead: document on-site event setup capacity + venue load-in coordination
4. Marketing: position as event-specific product vs tradeshow exhibitor product (distinct customer)
