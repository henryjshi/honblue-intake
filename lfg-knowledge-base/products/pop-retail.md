---
id: pop-retail
display_name: POP / Retail Graphics (point-of-purchase, shelf, endcap, aisle, hang-tag)
product_type:
  parent: pop_and_retail
  subtype: pop_retail

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: hybrid
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: corrugated-polypropylene
    tier: budget
    use_context: indoor_temporary
    notes: "Cheapest POP / shelf talker / hang tag"
  - id: foam-board
    tier: budget
    use_context: indoor_temporary
    notes: "Lightweight aisle / endcap"
  - id: pvc-sign-grade
    tier: standard
    use_context: indoor_permanent
    notes: "Premium POP panel"
  - id: 3m-ij40
    tier: standard
    use_context: indoor_temporary
    notes: "Window cling / floor decal POP"
  - id: acm-flat-panel
    tier: specialty
    use_context: indoor_permanent
    notes: "Premium endcap / magnetic POP"
  - id: tango-sbs-coated-board
    tier: budget
    use_context: indoor_temporary
    notes: "24pt coated paperboard for shelf talkers / hangtags / counter signs / dump bin wraps"
  - id: briteline-im2201-calendered-matte-vinyl
    tier: budget
    use_context: indoor_temporary
    notes: "Promo-grade calendered matte adhesive vinyl for short-cycle POP decals"
  - id: gatorfoam
    tier: standard
    use_context: indoor_permanent
    notes: "Warp-resistant extruded polystyrene rigid board for counter risers / endcap displays / dump bin sides"
size_constraints:
  max_unsemmed_in: 48 x 96 (R2000 flatbed bed)
  seaming_required_above: 48_or_96
  max_practical_in: 120 x 240 (multi-panel mount)
  oversize_handling: |
    Above R2000 bed: produced in panels and mounted as multi-piece assembly. Match alignment at install.

site_survey:
  requirement: never
  conditions: Production-only; retailer mounts in-store.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: limited
  custom_substrate: yes
  pricing_implication: Variable-data printing for multi-location chain POP. Bulk volume drives pricing.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from honblue.com retail page (extensive examples) and the pop_and_retail_displays
  parent + pop_retail subtype already in the application_type vocabulary. This entry fills
  the no-entry gap for the entire POP retail parent category.
  Note: this entry covers GENERAL POP retail. Specific sub-applications (endcap_display,
  hang_tag_signage) in the same parent could become separate entries if HONBLUE handles
  them as distinct programs; for now they're folded into this entry's compositions.
  GAPS that need verification:
  (1) HONBLUE typical POP customer segmentation (chain retail? small-business retail?
      promotional agencies? brand activation?)
  (2) HONBLUE high-volume POP capability (some POP work is high-volume short-run like
      shelf talkers; competes with mainland online printers)
  (3) HONBLUE A-frame / sidewalk sign capability (Sanzo Specialties vendor relationship
      from LFG Logins suggests this; verify scope)
  RECOMMEND: Stan + sales lead.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (Phase 1A draft from honblue.com retail page + vocab parent gap)

aliases:
  - POP signage
  - point-of-purchase
  - point-of-purchase display
  - retail graphics
  - retail signage
  - shelf talker
  - endcap display
  - aisle sign
  - hang tag
  - hang tag signage
  - retail display
  - in-store signage
  - promotional retail signage
  - sandwich-board sign
  - A-frame sign

typical_use_contexts:
  - indoor_temporary
  - indoor_permanent
  - pop_retail
  - outdoor_temporary (sidewalk signs, A-frames)

typical_buyers:
  - Retail operator (in-store signage, promotional displays)
  - Visual merchandiser (display planning and execution)
  - Marketing manager (campaign rollouts, seasonal promotion)
  - Brand activation agency (in-store brand activations)
  - Promotional / event agency (pop-up retail, brand activations)
  - Restaurant operator (sidewalk A-frame signs, menu signage)
  - Property manager / mall operator (mall directional, promotional)
  - Chain retail operations (multi-location program rollouts)

typical_industries:
  - retail
  - hospitality

appears_in_use_cases:
  - seasonal-retail-refresh
  - brand-rollout
typical_industries_notes:
  - Retail (every segment — supermarkets, apparel, electronics, furniture, beauty, etc.)
  - Restaurant and food service (in-store menus, sidewalk A-frames, branded merchandiser)
  - Hospitality (gift shops, hotel retail)
  - Tourism (visitor center retail, souvenir shop signage)
  - Consumer products (retail brand activation through POP programs)
  - Promotional agencies (campaign execution)

size_range:
  smallest: small shelf talker (3x5 in)
  largest: full endcap or aisle wrap (8x10 ft surface area)

typical_lead_time_band: 3-10 business days standard; rush available for high-volume promotional
typical_price_band: low (shelf talkers, signs) to medium (endcap, premium displays)

certifications: []

division: lfg

typical_compositions:
  - name: Standard POP Signage (shelf talkers, aisle signs, point-of-purchase)
    use_context: indoor_temporary
    description: Standard in-store POP signage — shelf talkers, aisle endcap signs, point-of-purchase displays. Short-to-medium-term promotional duration; replaced with seasonal/campaign refresh. Volume work for chain retail; one-off for small-business.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: corrugated-polypropylene
        role: substrate (4mm corrugated-polypropylene — entry-tier for high-volume short-term)
      - id: pvc-sign-grade
        role: alternative_substrate (3mm Sintra — mid-tier for longer-duration POP)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print
      - id: zund-contour-cut
        role: cut (shaped POP cuts, grommet placement)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: short
    complexity: standard
    certifications: []

  - name: Endcap Display Wrap
    use_context: indoor_temporary
    description: Full endcap or aisle endpiece wrap with branded graphic. Larger-scale POP for product launches, seasonal merchandising, brand activations. Adheres to existing retail fixture OR mounted as freestanding display.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij40
        role: print_film (calendered for indoor short-to-medium-term)
      - id: 3m-8519-laminate
        role: overlaminate (optional — protects from in-store wear)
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
      - id: wall-window-graphic-install
        role: install (when applied to existing retail fixture; customer-side install common too)
    fulfillment:
      - id: will-call-oahu
    durability_expectation: medium
    complexity: standard
    certifications: []

  - name: Sidewalk A-Frame Sign (sandwich board — Plasticade)
    use_context: outdoor_temporary
    description: Outdoor sidewalk A-frame ("sandwich board") signage for restaurant daily specials, retail storefront promotion, event directional. Plasticade hardware (Signicade Deluxe 24x36 / Signicade MDX 18x24 / Simpo II 22x28) holds rigid sign blanks up to 3/16" thick. Customer changes inserts per promotion via Quick-Change slot design. Frame is reusable; blank rotates with content.
    production_mode: hybrid                          # HONBLUE produces graphic inserts; A-frame hardware supplied separately
    outsource_partner:                              # Plasticade direct or sign-supply distributors for hardware
    substrates:
      - id: plasticade-a-frame-sign-holder
        role: sign_hardware (3 variant sizes — Signicade Deluxe 24x36 / Signicade MDX 18x24 / Simpo II 22x28; Quick-Change slot accepts blanks up to 3/16" thick)
      - id: corrugated-polypropylene
        role: substrate (4mm typical sign blank for A-frame insert — most common rotating event signage)
      - id: foam-board
        role: substrate_alternative (3/16" foamboard for POP / event interior A-frame use)
      - id: aluminum-sheet
        role: substrate_alternative (0.040" aluminum for premium long-life A-frame insert)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print
      - id: zund-contour-cut
        role: cut (cut to A-frame insert dimensions)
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

  - name: Premium In-Store Brand Activation Display
    use_context: indoor_temporary
    description: Premium in-store brand activation — large-format coordinated POP across multiple touchpoints (endcap + shelf + aisle + ceiling-hung). Multi-substrate, multi-component campaign for product launches and brand experiences. Often paired with T3VersaFrame for the structural display side.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij40
        role: print_film (for film-based components)
      - id: acm-flat-panel
        role: substrate (for rigid premium components)
      - id: pvc-sign-grade
        role: substrate (for cost-efficient rigid components)
      - id: fabric-seg-banner
        role: alternative (for fabric tradeshow-style retail activations)
    workflows:
      - id: prepress-file-prep
        role: prepress (coordinated across multiple components)
      - id: latex-print-hp-latex
        role: print (film components)
      - id: flatbed-print-hp-r2000
        role: print (rigid components)
      - id: cnc-router-fabricate
        role: fabricate (dimensional brand elements)
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: custom
    certifications: []

  - name: Multi-Location Chain POP Program
    use_context: indoor_temporary
    description: Multi-location chain retail POP program — same graphic produced at scale for distribution across multiple store locations. Volume production, consistent fulfillment, sometimes scheduled refresh cycles for seasonal/promotional campaigns.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: corrugated-polypropylene
        role: substrate (high-volume entry-tier)
      - id: pvc-sign-grade
        role: alternative_substrate
    workflows:
      - id: prepress-file-prep
        role: prepress (single design, multi-location production)
      - id: flatbed-print-hp-r2000
        role: print (high-volume production)
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: neighbor-island-freight
        role: distribution to multiple Hawaii locations
      - id: will-call-oahu
        role: alternative when customer picks up centrally
    durability_expectation: short
    complexity: standard
    certifications: []

  - name: Premium Handling-Heavy POP Display (SEAL Print Shield Polycarbonate / Deep Crystal)
    use_context: indoor_temporary
    description: Premium POP display for handling-heavy retail environments — interactive POP, customer-touched displays, tradeshow-style retail activations where rolled storage between deployments + repeated handling are realities. Print Shield Polycarbonate 5/10 mil OR Print Shield Deep Crystal 6 mil polyester satin both handle the wear. Deep Crystal's crystal-textured satin finish hides fingerprints — exceptional for POP that gets repeatedly touched (interactive product display, sample stations).
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij40
        role: print_film
      - id: seal-print-shield-pressure-sensitive-laminate
        role: overlaminate (Polycarbonate 5/10 mil variant for premium durability OR Deep Crystal for fingerprint-masking)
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
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: medium
    complexity: standard
    certifications: []

# ===== Legal implications =====
  - name: Shelf Talker / Shelf Strip
    use_context: pop_retail
    description: Coated paperboard or thin vinyl strip mounted to retail shelf edge — typically 1.25" × 7" to 12". Includes pricing callouts, "new", "sale", "as seen on TV" badges. High-volume, short-cycle, multi-SKU per program.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: tango-sbs-coated-board
        role: print_substrate (24pt SBS)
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
    durability_expectation: short
    complexity: standard
    certifications: []

  - name: Hangtag / Product Tag
    use_context: pop_retail
    description: Coated paperboard product hangtag — 2" × 3" to 4" × 6" common. Hole-punched for string / fastener. Brand + price + product info. Common for boutique retail, gift shops, apparel.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: tango-sbs-coated-board
        role: print_substrate
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print
      - id: zund-contour-cut
        role: cut (contour + hole-punch)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: short
    complexity: standard
    certifications: []

  - name: Dump Bin / Counter Display
    use_context: pop_retail
    description: Freestanding floor dump bin or counter-top display — rigid foam sides + printed wrap. Used for impulse-buy seasonal product staging at end-aisle or checkout. Custom sized to product.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: gatorfoam
        role: structural_panel (warp-resistant; routable for tabs/slots)
      - id: briteline-im2201-calendered-matte-vinyl
        role: print_wrap (adhesive vinyl applied to foam sides)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: cnc-router-fabricate
        role: fabricate (foam sides + bottom)
      - id: mount-rigid-to-substrate
        role: mount (vinyl wrap to foam)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: short
    complexity: standard
    certifications: []

  - name: Counter Mat / Register Topper
    use_context: pop_retail
    description: Printed counter mat for retail checkout — branded background, price callouts, loyalty program promotion. Wipe-clean surface.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: briteline-im2201-calendered-matte-vinyl
        role: print_film (laminated for wipe-clean)
      - id: 3m-8520-laminate
        role: overlaminate (matte, wipe-clean)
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
    fulfillment:
      - id: will-call-oahu
    durability_expectation: short
    complexity: standard
    certifications: []

legal_implications:
  - high-volume-color-tolerance-disclosure      # Multi-location chain POP: color match across batches will be very close but not perfect; brand-critical campaign requires physical proofing
  - customer-art-ip-indemnification             # Customer-supplied content for POP requires IP indemnification from customer (especially licensed character / sponsorship content)
  - retailer-fixture-compatibility-disclosure   # Endcap / aisle wrap fit varies by retailer fixture standards; customer-confirmed fixture dimensions required
  - a-frame-hardware-sourcing-clause            # Plasticade A-frame hardware sourced separately from sign blank; bundle vs hardware-only pricing varies
  - sidewalk-permit-customer-clause             # Sidewalk A-frame deployment: business permit / sidewalk-use permit is customer-side scope
  - hawaii-trade-wind-a-frame-ballast-clause    # Outdoor A-frame placement: sand ballast at recommended MAX for outdoor placement in Hawaii trade winds
  - multi-location-fulfillment-scope-clause     # Multi-location chain POP: per-location delivery / will-call distribution scope varies; documented per project

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Local production turnaround (3-10 day standard, rush available) on high-volume seasonal /
      promotional POP eliminates mainland freight delay for time-sensitive retail campaigns. Multi-
      location Hawaii distribution via neighbor-island freight. Tier flexibility (entry Coroplast →
      mid-tier Foam Board → premium Acrylic / Polycarbonate).
  - axis: vs_local_competitor
    position: |
      Five-tier POP product range (Coroplast / PVC / Foam Board / ACM / Acrylic) plus specialty
      premium tiers (SEAL Polycarbonate handling-heavy, Deep Crystal fingerprint-masking) plus
      Plasticade A-frame hardware bundling. Plasticade Simpo II Sign Rider compatibility covers
      real estate / open-house use case.
  - axis: vs_diy_or_inhouse
    position: |
      Chain retail POP requires multi-location consistency (color match + dimensional consistency
      + fulfillment coordination). DIY / single-location operations typically can't match the
      consistency at multi-store scale; HONBLUE handles design-once + produce-multi-location +
      distribute-coordinated as one scope.
---

# POP / Retail Graphics (point-of-purchase, shelf, endcap, aisle, hang-tag)

## What it is [industry_standard]

The broad category of point-of-purchase (POP) signage and retail in-store graphics — shelf talkers, aisle signs, endcap displays, hang-tag signage, sidewalk A-frame signs, in-store promotional displays. Distinct from `flat-sign` (permanent rigid signage) by the short-to-medium-term promotional nature, and distinct from `tradeshow-display` by the in-store retail context rather than event/tradeshow setting.

POP retail is one of the highest-VOLUME LFG categories — high unit count, lower per-unit revenue, often multi-location chain programs. Production efficiency and turnaround matter more than premium tier; lots of work happens at the entry-substrate tier (corrugated-polypropylene, PVC).

The pop_and_retail_displays parent category exists in the vocab; this entry covers the primary `pop_retail` subtype. Additional subtypes (`endcap_display`, `hang_tag_signage`) in the same parent could become separate entries if HONBLUE handles them as distinct programs.

## Who buys this and why [industry_standard]

POP retail buyers span the entire retail industry:

- **Retail operators** at every scale — supermarkets, apparel, electronics, furniture, beauty
- **Visual merchandisers** for in-store display planning
- **Marketing managers** for campaign rollouts and seasonal promotion
- **Brand activation agencies** for in-store brand experiences
- **Promotional / event agencies** for pop-up retail
- **Restaurant operators** for sidewalk A-frames, menu signage
- **Property managers / mall operators** for directional and promotional
- **Chain retail operations** for multi-location program rollouts

The buyer's job-to-be-done varies:

- "We need shelf talkers for the holiday promotion" → standard POP signage composition
- "Our endcap needs branded for the product launch" → endcap display composition
- "Restaurant needs sidewalk A-frame for daily specials" → sidewalk A-frame composition
- "Coordinated in-store brand activation across multiple touchpoints" → premium in-store activation composition
- "Same POP signage at 12 locations" → multi-location chain composition

## Use contexts [industry_standard]

Three primary use contexts:

1. **`indoor_temporary`** — most common; promotional POP refreshes seasonally or per campaign
2. **`indoor_permanent`** — less common; permanent in-store signage (e.g., store identification, permanent wayfinding)
3. **`outdoor_temporary`** — sidewalk A-frames, exterior promotional during operating hours

The `pop_retail` use_context in the vocab specifically describes the buyer situation rather than the install context — POP work happens in retail environments where in-store presentation matters.

## Composition decision logic [industry_standard]

Decision logic driven by scale + duration + substrate tier:

**Question 1: Single-piece signage or multi-component display?**

- Single piece (shelf talker, aisle sign, hang tag) → Standard POP Signage composition
- Endcap or wrap-style display → Endcap Display Wrap composition
- Multi-touchpoint activation → Premium In-Store Brand Activation composition

**Question 2: Indoor permanent / temporary, or outdoor sidewalk?**

- Outdoor sidewalk (A-frame, sandwich board) → Sidewalk A-Frame composition
- Indoor temporary (campaign duration) → Standard or Endcap composition
- Indoor permanent (store identification) → flat-sign application instead (this is POP's distinct from flat-sign)

**Question 3: Single location or multi-location chain?**

- Single location → standard composition with normal fulfillment
- Multi-location → Multi-Location Chain POP Program composition with neighbor-island freight or central distribution

**Question 4: Volume?**

- Low volume (under 50 units per design) → standard production
- High volume (chain retail with multiple locations) → optimize for production efficiency; potentially route to specialty mainland printer if HONBLUE volume capacity is constrained

## Industry-standard composition [industry_standard]

The volume composition is Standard POP Signage with corrugated-polypropylene substrate:

- **Substrate**: 4mm corrugated-polypropylene (entry-tier for short-term promotional)
- **Print**: HP Latex R2000 flatbed direct print
- **Finishing**: contour cut on Zund, grommet placement if appropriate
- **Fulfillment**: will-call most common; freight for multi-location

Service life: matches campaign duration (1-12 weeks typical).

For premium activations, the composition shifts to multi-substrate coordinated production with cast vinyl, ACM rigid elements, and (sometimes) T3VersaFrame structural display.

## What HONBLUE does well on this [honblue_standard]

*(SME-review layer.)*

Likely HONBLUE differentiators:

- Hawaii-local production for chain retail programs at multi-location scale
- Direct flatbed (R2000) high-volume corrugated-polypropylene / PVC production
- Coordinated multi-component activations (drawing on full LFG capability)
- T3VersaFrame for modular reusable retail display hardware
- Sanzo Specialties relationship for A-frame hardware (per LFG vendor list)
- Bundling with adjacent applications (wall graphics, window graphics, signage for t