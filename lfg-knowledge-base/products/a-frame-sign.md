---
id: a-frame-sign
display_name: A-Frame / Sandwich Board Sign (sidewalk signage with reusable hardware + rotating sign blank)
product_type:
  parent: rigid_signs
  subtype: a_frame_sign

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: rigid-board-print

# Production posture (sub-batch 24)
default_production_mode: hybrid
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: corrugated-polypropylene
    tier: budget
    use_context: outdoor_temporary
    notes: "Standard A-frame insert; 4mm or 6mm"
  - id: pvc-sign-grade
    tier: standard
    use_context: outdoor_permanent
    notes: "Premium insert; longer service life"

size_constraints:
  max_unsemmed_in: 24 x 36 standard insert
  seaming_required_above: N/A
  max_practical_in: Limited by A-frame hardware spec
  oversize_handling: Insert sized to A-frame hardware; larger sizes require custom frame.

site_survey:
  requirement: never
  conditions: Standalone product; customer picks up.

customization_scope:
  custom_size: limited
  custom_shape: no
  custom_finish: no
  custom_substrate: limited
  pricing_implication: |
    Insert dimensions match A-frame hardware. Customer often has frame; HONBLUE produces insert only.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Authored in P1-4A from the B9 `plasticade-a-frame-sign-holder` substrate entry plus B5
  `corrugated-polypropylene` + B5 `foam-board` + B4 `aluminum-sheet` (sign blank substrates).
  Previously a single composition row inside `pop-retail`; surfaced as a standalone product
  because the buyer + intake pattern is distinct from chain retail POP work.
  Buyer is typically restaurant operator / retail storefront owner / real estate agent / event
  organizer — distinct sales motion (hardware + blank bundle pricing; recurring blank refresh
  vs one-time POP campaign).
  Confidence 8. Substrate refs (plasticade-a-frame-sign-holder, corrugated-polypropylene,
  foam-board, aluminum-sheet) all resolve cleanly.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P1-4A NEW from B9 Plasticade A-frame substrate)

aliases:
  - A-frame sign
  - A-frame
  - sandwich board sign
  - sandwich board
  - sidewalk sign
  - sidewalk A-frame
  - swing sign
  - swing-out sign
  - portable sidewalk sign
  - Plasticade A-frame
  - Signicade
  - Signicade Deluxe
  - Signicade MDX
  - Simpo II
  - daily specials sign
  - restaurant sidewalk sign
  - retail storefront A-frame
  - real estate open house A-frame
  - real estate open house sign
  - event directional A-frame
  - rotating content sign
  # Customer-language aliases
  - chalkboard A-frame             # customer often associates with chalkboard aesthetic
  - menu A-frame
  - happy hour sign
  - hours of operation sign
  - storefront promotion sign
  - sidewalk advertising

typical_use_contexts:
  - indoor_temporary
  - indoor_permanent
  - outdoor_event_short
  - outdoor_temporary
  - outdoor_permanent
  - pop_retail
  - wayfinding

not_suitable_for:
  - fleet
  - marine_adjacent
  - floor_traffic
  - regulated_ada

typical_buyers:
  - Restaurant operator (daily specials + happy hour + menu signage)
  - Retail storefront owner (sidewalk promotion + event marketing)
  - Real estate agent (open house + listing signage — Simpo II Sign Rider use case)
  - Event organizer (perimeter directional + event marketing)
  - Hotel / hospitality operator (wayfinding + event signage)
  - Small business owner (sidewalk visibility on Main Street)
  - Property manager (visitor wayfinding + temporary directional)

typical_industries:
  - retail
  - hospitality

appears_in_use_cases:
  - seasonal-retail-refresh
  - event-backdrop  # event-related signage often pairs with backdrops

typical_industries_notes:
  - Restaurants (daily specials boards, happy hour signage, daily menu)
  - Retail (storefront promotion, sidewalk advertising, event marketing)
  - Real estate (open house signs, listing visibility)
  - Event venues (perimeter directional, event identification)
  - Hospitality (visitor wayfinding, hotel events)
  - Education (campus event signage, recruiting events)

size_range:
  smallest: Signicade MDX 18"x24" insert
  largest: Signicade Deluxe 24"x36" insert
  most_common: Signicade Deluxe 24"x36" + Simpo II 22"x28"

typical_lead_time_band: 1-3 business days for sign blank (Coroplast / foam / aluminum); A-frame hardware stocked or 5-7 day order lead
typical_price_band: low to medium (hardware bundle is one-time + blank refresh recurring)

certifications: []

division: lfg

typical_compositions:
  - name: Restaurant Sidewalk A-Frame (Signicade Deluxe + Coroplast insert)
    use_context: outdoor_temporary
    description: Restaurant daily-specials A-frame. Plasticade Signicade Deluxe (24"x36" insert size) with 4mm Coroplast printed insert. Customer changes blank per promotion via Quick-Change slot — typically weekly or per-special. Outdoor sand ballast (10 lbs recommended for Hawaii trade-wind exposure). Standard restaurant / café front-of-house signage.
    production_mode: hybrid                          # hardware supplied separately; HONBLUE produces blank insert
    outsource_partner:                              # Plasticade direct or sign-supply distributors for hardware
    substrates:
      - id: plasticade-a-frame-sign-holder
        role: sign_hardware (Signicade Deluxe variant — 20 lbs, 10 lbs ballast, hinges lock open)
      - id: corrugated-polypropylene
        role: sign_blank (4mm; up to 3/16" thick per Plasticade spec)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (direct flatbed on Coroplast)
      - id: zund-contour-cut
        role: cut (to A-frame insert dimensions — 24" x 35.125" visible area)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
      - id: install-fulfillment-oahu
        role: when HONBLUE delivers hardware + blank assembled
    durability_expectation: medium
    complexity: standard
    certifications: []

  - name: Compact A-Frame (Signicade MDX + Coroplast insert)
    use_context: outdoor_temporary
    description: Compact A-frame for smaller signage needs — counter-side / café / boutique retail. Plasticade Signicade MDX (18"x24" insert size; 8 lbs / 4 lbs ballast). Lower-profile, lighter for indoor / sheltered outdoor placement.
    production_mode: hybrid
    outsource_partner:
    substrates:
      - id: plasticade-a-frame-sign-holder
        role: sign_hardware (Signicade MDX variant — 8 lbs, 4 lbs ballast)
      - id: corrugated-polypropylene
        role: sign_blank (4mm; 18" x 24" cut to 23.25" x 18.25" visible)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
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
    durability_expectation: medium
    complexity: standard
    certifications: []

  - name: Real Estate Open House (Simpo II + Sign Rider)
    use_context: outdoor_event_short
    description: Real estate A-frame with Sign Rider compatibility. Simpo II (22"x28" insert) with Grabber Hinges that hold a top-mounted Sign Rider — typically "OPEN HOUSE" or "JUST LISTED" callout. Used by real estate agents for open house weekend deployment. Textured feet for grass / driveway / sidewalk surface adhesion. Stabilizing brace prevents accidental closing in wind.
    production_mode: hybrid
    outsource_partner:
    substrates:
      - id: plasticade-a-frame-sign-holder
        role: sign_hardware (Simpo II variant — 10 lbs, 6 lbs max ballast, Grabber Hinges + Sign Rider compatible)
      - id: corrugated-polypropylene
        role: main_sign_blank (4mm; 22"x28" cut to 22" x 27" visible)
      # Sign Rider is typically smaller blank — also Coroplast
    workflows:
      - id: prepress-file-prep
        role: prepress (main sign + rider design coordination)
      - id: flatbed-print-hp-r2000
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
    durability_expectation: medium
    complexity: standard
    certifications: []

  - name: Premium Long-Life A-Frame (Aluminum insert)
    use_context: outdoor_permanent
    description: Premium A-frame with aluminum sign blank for multi-year service life vs Coroplast's 1-2 year. Used when customer wants permanent storefront A-frame (recurring brand presence vs rotating promotion). Aluminum 0.040" insert + Signicade Deluxe hardware.
    production_mode: hybrid
    outsource_partner:
    substrates:
      - id: plasticade-a-frame-sign-holder
        role: sign_hardware
      - id: aluminum-sheet
        role: sign_blank (0.040" aluminum for premium long-life — multi-year service)
      - id: 3m-ij40
        role: optional_face_vinyl (mounted vinyl print on aluminum for graphic flexibility)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (direct on aluminum) OR latex print + mount on aluminum
      - id: laminate-roll-overlaminate
        role: finish (optional)
      - id: mount-rigid-to-substrate
        role: mount (when vinyl + aluminum composition)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
      - id: install-fulfillment-oahu
        role: when HONBLUE delivers hardware + blank
    durability_expectation: long
    complexity: standard
    certifications: []

# ===== Legal implications =====
legal_implications:
  - rigid-sign-thickness-limit-disclosure       # Plasticade frames accept signs up to 3/16" thick
  - sand-ballast-recommended-disclosure         # Outdoor placement: sand ballast at recommended quantity per variant
  - hawaii-trade-wind-a-frame-clause            # Hawaii trade-wind outdoor placement: ballast at MAX recommended; placement on lee side of buildings when possible
  - sidewalk-permit-customer-clause             # Sidewalk A-frame deployment: business permit / sidewalk-use permit is customer-side scope
  - rotating-content-substantiation-clause      # Customer-supplied content (daily specials / real estate listing) substantiated by customer
  - hardware-blank-bundle-pricing-clause        # Hardware + blank can be bundled or hardware-only sold (hardware is long-life capital; blank rotates with content)
  - color-tolerance-multi-batch-clause          # Multi-blank refresh over time: color match across batches very close but not perfect

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Local production + Plasticade hardware stocking enables 1-3 day turnaround on blank refresh.
      Mainland PSPs ship blanks via freight with 5-10 day delivery. Restaurant / retail daily-promotion
      cycle benefits materially from local fast turnaround.
  - axis: vs_local_competitor
    position: |
      Four-tier A-frame product range (Signicade Deluxe / Signicade MDX / Simpo II Sign Rider / premium
      aluminum) covers full small-business + real estate use case spectrum. Plasticade Quick-Change slot
      design + Stay Tabs for tool-less blank swap. Hawaii trade-wind ballast discipline.
  - axis: vs_diy_or_inhouse
    position: |
      A-frame hardware + custom-printed blank in one bundle eliminates customer DIY sourcing of hardware
      vs separate blank vendor coordination. Recurring blank refresh + HONBLUE production capacity
      supports customer's promotional rotation cycle.
---

# A-Frame / Sandwich Board Sign

## What it is [industry_standard]

A-frame (sandwich board) signage for outdoor sidewalk / event / wayfinding placement. Two-component product: (1) reusable Plasticade hardware with Quick-Change slot design + (2) custom-printed sign blank (Coroplast 4mm typical, foam board for indoor, aluminum 0.040" for premium long-life). Customer changes blank per promotion via tool-less Quick-Change slot.

Plasticade family (Signicade Deluxe 24"x36" / Signicade MDX 18"x24" / Simpo II 22"x28") covers full size range. Simpo II adds Sign Rider compatibility for real estate "OPEN HOUSE" / "JUST LISTED" callouts.

## Who buys this and why [industry_standard]

- **Restaurant operators** — daily specials, happy hour, daily menu, weekly promotion
- **Retail storefront owners** — sidewalk advertising, event marketing, holiday promotion
- **Real estate agents** — open house weekend, listing visibility (Simpo II Sign Rider)
- **Event organizers** — perimeter directional, event marketing
- **Hospitality operators** — visitor wayfinding, hotel event signage
- **Small business owners** — sidewalk visibility, Main Street presence

## Composition decision logic [industry_standard]

**Question 1: What size?**
- Compact / counter-side / boutique → Signicade MDX 18"x24"
- Standard restaurant / retail → Signicade Deluxe 24"x36" OR Simpo II 22"x28"
- Real estate with Sign Rider → Simpo II

**Question 2: How long does it need to last?**
- Short-term promotion (rotating weekly/monthly content) → Coroplast 4mm blank (1-2 year)
- Indoor / sheltered outdoor → Foam board 3/16" blank
- Multi-year permanent → Aluminum 0.040" blank

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE Plasticade hardware stocking (Deluxe / MDX / Simpo II quantities and colors): TBD
- HONBLUE A-frame + sign-blank bundle pricing: TBD
- HONBLUE customer base for Simpo II Sign Rider real estate use case: TBD
- Hawaii outdoor placement / wind discipline customer-facing guidance: TBD

## Related entries

- Substrate (hardware):
  - `plasticade-a-frame-sign-holder` — A-frame hardware family (3 variants)
- Substrate (sign blank):
  - `corrugated-polypropylene` — most common rotating event signage
  - `foam-board` — POP / event interior alternative
  - `aluminum-sheet` — premium long-life
- Workflows:
  - `prepress-file-prep`, `flatbed-print-hp-r2000`, `zund-contour-cut`
- Related products:
  - `pop-retail` — adjacent in-store POP
  - `yard-sign` — adjacent outdoor short-term signage
  - `flat-sign` — adjacent rigid signage category

## Notes and history

Authored 2026-05-29 in P1-4A from B9 plasticade-a-frame-sign-holder substrate. Surfaced as standalone product after Henry's audit — buyer + intake pattern distinct from chain retail POP work.

**Action items:**

1. Stan: confirm Plasticade hardware stocking pattern + bundle pricing
2. Sales: document A-frame customer intake (size + duration + Sign Rider yes/no + ballast for outdoor placement)
3. Install Lead: document Hawaii outdoor placement customer-facing guidance
