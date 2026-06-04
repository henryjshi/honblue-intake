---
id: banner-vinyl
display_name: Vinyl Banner
product_type:
  parent: banners
  subtype: banner_vinyl

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: in_house
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: scrim-banner
    tier: standard
    use_context: outdoor_temporary
    notes: "Industry workhorse outdoor banner"
  - id: blockout-banner
    tier: premium
    use_context: outdoor_permanent
    notes: "Heavy-duty double-sided opaque"

size_constraints:
  max_unsemmed_in: 54 x roll-length
  seaming_required_above: 54_width
  max_practical_in: 240 x 1000 (seamed assembly)
  oversize_handling: |
    Above 54-inch width: produced in panels with 2-3 inch overlap seams. Match-cut at install. Above max_practical: refer to building-wrap product or outsource.

site_survey:
  requirement: conditional
  conditions: |
    Required for large building-mounted banner, structural mounting verification, high-elevation install. Not required for standard hung banner.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: limited
  pricing_implication: |
    Hardware (grommets / pole pocket / hems) adds finishing-labor scope. Custom size within roll width; seamed above.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from industry-standard vinyl-banner composition logic and the substrate entries
  built in sub-batch 5 (`scrim-banner`, `blockout-banner`).
  Composition refs resolve cleanly to existing entries.
  GAPS that need verification:
  (1) HONBLUE-specific vinyl-banner buyer types and customer segmentation
  (2) HONBLUE typical banner project size distribution (small retail vs. large outdoor)
  (3) HONBLUE finishing capabilities (in-house grommet, hemming, pole pocket)
  (4) HONBLUE pricing approach for banner work (per-square-foot? per-banner? bundled?)
  (5) HONBLUE field experience with Hawaii outdoor banner longevity
  RECOMMEND: Stan + finishing operator + sales lead review for honblue_standard layer.
status: draft
last_verified: 2026-05-27
last_verified_by: Henry (Phase 1A draft from industry-standard composition logic + sub-batch 5 substrate refs)

typical_use_contexts:
  - outdoor_event_short
  - outdoor_temporary
  - outdoor_permanent
  - indoor_temporary
  - indoor_permanent
  - wayfinding

typical_buyers:
  - Retail store owner / operator (storefront promotion, sale announcements)
  - Event organizer / coordinator (festival, conference, sports event)
  - Marketing manager (campaign promotion, brand awareness)
  - Construction project manager (jobsite signage)
  - Property manager (building branding, signage)
  - Real estate agent / broker (yard signs, property identification)
  - School / institution administrator (event banners, identification)
  - Restaurant / hospitality operator (front-of-house promotional)

typical_industries:
  - aec
  - hospitality
  - nonprofit-education
  - corporate
  - agencies
  - retail
  - healthcare

appears_in_use_cases:
  - sales-center-buildout
  - event-backdrop
  - construction-launch-package
  - seasonal-retail-refresh
  - brand-rollout
  - fundraiser-event-package

typical_industries_notes:
  - Retail (storefront, in-store promotion)
  - Events and conferences
  - Sports and recreation
  - Construction (jobsite signage)
  - Real estate
  - Education (schools, athletics)
  - Restaurant / hospitality
  - Religious / community organizations
  - Political / advocacy campaigns

size_range:
  smallest: small retail banner (2x4 ft or smaller)
  largest: large outdoor permanent banner (20x60 ft for stadium or building exterior)

typical_lead_time_band: 3-7 business days standard; rush available
typical_price_band: low

certifications: []

division: lfg

typical_compositions:
  - name: Standard Outdoor Vinyl Banner (single-sided)
    use_context: outdoor_temporary
    description: Single-sided vinyl banner for outdoor event, retail promotion, construction site, or short-term branding. The default vinyl banner composition — covers the majority of banner work. Grommets at corners and around perimeter; hemmed edges for tear resistance.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: scrim-banner
        role: print_film
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: zund-contour-cut
        role: cut (for grommet placement and trim)
    labor:
      - id: prepress-labor
        role: prepress
    fulfillment:
      - id: will-call-oahu
    durability_expectation: medium
    complexity: standard
    certifications: []

  - name: Double-Sided Pole Banner (blockout)
    use_context: outdoor_permanent
    description: Pole banner or hanging banner with both sides visible. 18oz blockout substrate provides opacity for true double-sided printing without show-through. Pole pockets sewn top and bottom for pole-mount; or grommets for hanging banner.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: blockout-banner
        role: print_film
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print (both sides; sequential or registered)
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications: []

  - name: Indoor Hanging or Display Banner
    use_context: indoor_temporary
    description: Indoor banner for retail interior, conference center, lobby, atrium. Lower-grade substrate adequate for indoor low-UV use. Grommets or D-rings for tension-mount.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: scrim-banner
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
    fulfillment:
      - id: will-call-oahu
    durability_expectation: long
    complexity: standard
    certifications: []

  - name: Short-Term Outdoor Event Banner
    use_context: outdoor_event_short
    description: 1-7 day outdoor event — festival, concert, sports event, weekend promotion. Standard 13oz scrim adequate for the duration; grommets at corners minimum.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: scrim-banner
        role: print_film
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
    labor:
      - id: prepress-labor
        role: prepress
    fulfillment:
      - id: will-call-oahu
    durability_expectation: ephemeral
    complexity: standard
    certifications: []

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications:
  - wind-slit-disclosure                        # Outdoor vinyl banners over a documented size require wind slits OR mesh substitution; failure mode if not specified
  - banner-weight-tier-disclosure               # Scrim vs blockout vs heavyweight blockout weight tier matters for double-sided / pole banner / multi-month outdoor durability
  - grommet-pole-pocket-finishing-clause        # Grommet placement + hem + pole pocket sizing per project specification; documented finishing scope
  - permit-responsibility-clause                # Large-format / building-mounted banner installations may require permits per jurisdiction
  - hawaii-trade-wind-banner-mounting-clause    # Outdoor vinyl banner mounting hardware rated for design wind speed in Hawaii trade-wind exposure
  - mcs-substitution-disclosure                 # If MCS path required (3M base + 3M laminate + 3M ink): substituting components voids MCS
  - blockout-banner-double-sided-print-clause   # Blockout banner: dual-side independent graphics require dual print pass + drying discipline
  - color-match-multi-batch-clause              # Multi-banner project / multi-section seamed banner: color match across batches very close but not perfect

# ===== Value propositions =====
# Sales/marketing-facing competitive position. Populated by sales lead / marketing during SME review.
# Standard axes: vs_mainland_psp / vs_local_competitor / vs_diy_or_inhouse
value_props:
  - axis: vs_mainland_psp
    position: |
      Local production turnaround (3-7 day standard) on volume banner work eliminates mainland freight
      delay. Multi-weight-tier banner family (scrim / blockout / heavyweight blockout / Arlon DPF 8000
      premium B6 substrate uplift) covers full event / outdoor / pole banner price spectrum.
  - axis: vs_local_competitor
    position: |
      B6 banner family stocking depth (UltraFlex scrim / blockout / mesh + Arlon DPF 8000 + 2037
      heavyweight) — full weight tier matrix. Finishing capability (hemming, grommet, pole pocket,
      wind slit) under one roof. Hawaii outdoor mounting hardware discipline (trade-wind / salt-air).
  - axis: vs_diy_or_inhouse
    position: |
      Vinyl banner production includes weight-tier substrate selection + print + finishing (hem /
      grommet / pole pocket) + mounting hardware selection. DIY banner work typically misses one or
      more dimensions; HONBLUE handles all as integrated production scope.

# Sub-batch 30 — SME questions
sme_questions:
  - id: q-banner-intake-script-13oz-vs-18oz
    question: "What's the intake script question that distinguishes 13oz scrim from 18oz blockout for a customer who just says 'banner'?"
    context: |
      Reps need a one-sentence intake question that surfaces whether the customer needs single-sided
      or double-sided / blockout. Today this is rep judgment; standardizing it speeds quoting and
      catches the upsell when blockout is warranted.
    owner: sales
    priority: high
    answer_format: free_text
    estimated_time_min: 3
    status: open

  - id: q-hawaii-trade-wind-banner-tab-locks
    question: "When does HONBLUE add tab-locks or wind clips to outdoor banners in Hawaii?"
    context: |
      Trade-wind discipline is a Hawaii-specific advantage. Looking for the threshold (sustained
      wind / project location / size) at which HONBLUE upgrades from standard grommets to wind clips.
    owner: install_lead
    priority: medium
    answer_format: free_text
    estimated_time_min: 3
    status: open
---

# Vinyl Banner

## What it is [industry_standard]

The most common LFG product category by volume — printed vinyl banner material, finished with grommets, hems, pole pockets, or other mounting hardware, hung or tensioned at the install location. Vinyl banners span everything from small retail storefront promotions to large outdoor stadium banners.

The substrate is typically 13oz scrim PVC for standard work or 18oz blockout for double-sided pole banner applications. Print is latex (HP Latex) or UVgel (Canon Colorado) on roll-to-roll press. Finishing is the differentiator — grommet placement, hemming, pole pockets, reinforced corners — much of the quality differential between banner shops is in the finishing details.

## Who buys this and why [industry_standard]

Vinyl banner is the entry-level LFG product for many buyers — the most price-accessible way to get a custom branded outdoor signage product. Buyer segments span:

- **Retail operators** for storefront promotions, sale announcements, opening-soon banners
- **Event organizers** for festivals, conferences, sports events, fundraisers
- **Construction project managers** for jobsite signage, project identification
- **Real estate agents** for yard signs, property identification
- **Marketing managers** for campaign promotion, brand awareness
- **Schools and institutions** for event banners, athletics, recognition
- **Restaurants and hospitality** for front-of-house promotion, grand opening, special events
- **Religious and community organizations** for community-event signage
- **Political campaigns** for yard signs, rally banners, candidate identification

The buyer's job-to-be-done varies significantly:

- "I need a banner for this weekend's event" (short-term, low-price-sensitivity, fast-turn)
- "I need to advertise our sale for the next 30 days" (short-term, price-sensitive)
- "I need to promote our brand on the construction fence for 18 months" (medium-term, durability matters)
- "I need pole banners for the city's summer festival program" (specialty, double-sided, multi-banner)
- "I need a permanent banner for the building exterior" (long-term, durability-critical)

## Use contexts [industry_standard]

Five primary use contexts driving substrate and composition decisions:

1. **`outdoor_event_short`** — 1-7 day outdoor event; Short-Term Outdoor Event Banner composition
2. **`outdoor_temporary`** — weeks-to-months outdoor (construction signage, seasonal promotion, real estate); Standard Outdoor Vinyl Banner composition
3. **`outdoor_permanent`** — multi-year outdoor (building exteriors, pole banners, stadium permanent); Double-Sided Pole Banner (blockout) composition when pole/double-sided; Standard composition with 18oz upgrade option when long-term single-sided
4. **`indoor_temporary`** — rotating retail, lobby, conference, atrium banners; Indoor Hanging or Display Banner composition
5. **`indoor_permanent`** — permanent indoor banner displays; Indoor Hanging composition with potential upgrade to 18oz for premium presentation

## Composition decision logic [industry_standard + honblue_standard]

The vinyl-banner decision tree is simpler than wraps or wall graphics because the substrate options are fewer:

**Question 1: Indoor or outdoor?**

- Outdoor → Question 2
- Indoor → Indoor Hanging or Display Banner composition (13oz scrim default; upgrade to 18oz if premium presentation matters)

**Question 2 (outdoor): Single-sided or double-sided?**

- Double-sided (pole banner, hanging banner with both faces visible) → Double-Sided Pole Banner (blockout) composition with 18oz
- Single-sided → Question 3

**Question 3 (outdoor single-sided): Duration?**

- 1-7 days → Short-Term Outdoor Event Banner composition (basic finishing)
- Weeks to permanent → Standard Outdoor Vinyl Banner composition

**Question 4 (outdoor, any duration): Wind exposure?**

- High-wind exposure (coastal, ridge, large banner) → mesh banner (different application: `banner_mesh`)
- Standard wind → vinyl banner composition is appropriate

For very large outdoor applications (20+ feet width or stadium-scale), seamless-width substrate may be required (vinyl banner is available up to 15-16 feet seamless; larger requires sewn seams which are visible).

HONBLUE-specific decision factors (customer history, pricing-tier patterns, common project profiles) to be added during SME review.

## Industry-standard composition [industry_standard]

The consensus LFG-industry recipe for standard vinyl banner work (the Standard Outdoor Vinyl Banner composition above is canonical):

- **Substrate**: 13oz scrim vinyl banner (commodity category — Ultraflex, 4 Star, Sun Supply, others functionally equivalent)
- **Print**: latex (HP Latex) or UVgel (Canon Colorado) on roll-to-roll press
- **Finishing**: grommets at corners and around perimeter (every 24-36 inches for larger banners); hemmed edges (sewn or heat-welded, 1" typical); pole pockets for pole-mount applications
- **No lamination** as default (banner is not part of MCS warranty system; lamination is rare on banners)

For double-sided pole banner work:

- **Substrate**: 18oz blockout (opaque middle layer enables true double-sided printing)
- **Print**: both sides; sequential or registered depending on press capability
- **Finishing**: pole pockets sewn top and bottom; reinforced corners

## What HONBLUE does well on this [honblue_standard]

*(SME-review layer — populated when sales lead / Stan reviews.)*

Likely HONBLUE differentiators on banner work (verify with SME):

- Local Hawaii production and turnaround (vs. mainland-ship-and-wait alternatives)
- In-house finishing (grommet, hemming, pole pocket) without subcontracting
- Multi-banner volume pricing for retail chains, event programs, real estate brokerages
- Same-vendor benefit for customers who also use HONBLUE for wraps, signage, wall graphics
- Local customer service for sizing, design tweaks, rush turnarounds

## What's harder for us / limits [honblue_standard]

*(SME-review layer.)*

- Banner is the most price-competitive category in LFG — online banner printers (Banners on the Cheap, 4over, VistaPrint, etc.) compete on price with mainland-shipped product; HONBLUE positioning emphasizes turnaround and finishing quality rather than competing on banner-shop price
- Very large banners (16+ ft) may require special-order substrate and longer lead times
- Banner finishing quality variation across operators — finishing consistency requires discipline
- High-volume customer banner programs (retail chains with weekly new promotion) need workflow streamlining

## Hawaii context [industry_standard + honblue_standard]

Vinyl banner work in Hawaii has several distinctive characteristics:

- **Trade winds**: routine moderate-to-high winds stress banner installations; reinforced grommets and corner stitching matter more here than in mainland low-wind markets; mesh banner is the alternative for very high-wind exposure
- **Tropical UV**: visible fade in 6-12 months on direct-sun outdoor; customer expectations should be set for this
- **Hurricane / storm preparedness**: outdoor banners typically removed before major storms; commercial customers with permanent banner installations need removal-and-storage planning
- **Tourist economy retail**: high reliance on storefront promotional banner; banner is a high-leverage retail investment
- **Salt-air storefront**: harbor / coastal storefront banners show accelerated edge wear; hemmed edges materially help
- **Local event economy**: festivals, sports events, fundraisers generate steady banner demand year-round

## Common upsell / cross-sell [industry_standard]

Banner work commonly extends to:

- **Repeat banner refresh cycles** — promotional banners refresh monthly/quarterly for active retail customers
- **Banner programs across multiple customer locations** — chain retail, multi-property hospitality
- **Other LFG work** — banner customers often need vehicle decals, wall graphics, signage for the same brand system
- **Banner stands and hardware** — retractable banner stands, A-frame sign holders (different product category but typical bundle)
- **Mesh banner upgrade** — when outdoor exposure or wind suggests mesh is more appropriate
- **Fabric SEG upgrade** — when tradeshow or premium presentation suggests SEG fabric

## Buyer-facing FAQs [industry_standard + honblue_standard]

**Q: How long will my banner last outdoors?**

A: Industry-standard mainland reference is 2-5 years with proper care for 13oz scrim. Hawaii outdoor exposure typically reduces this:

- **Short-term event (under 30 days)**: full quality through use
- **Outdoor 6-12 months**: full quality with normal use
- **Outdoor 1-2 years**: visible fade and edge wear begins
- **Outdoor 3+ years**: meaningful degradation; replacement recommended

Banner placement matters significantly — partial shade extends life vs. direct-sun all-day exposure.

**Q: Can I leave my banner up during a storm or high winds?**

A: Industry-standard practice: banners should be removed before major storms. Routine trade winds are typically fine for properly-installed banners with adequate grommets and reinforcement. For high-wind exposure, mesh banner is more appropriate than solid vinyl banner.

**Q: Can the banner be printed on both sides?**

A: Yes — but the substrate has to be 18oz blockout, not standard 13oz scrim. Standard 13oz scrim allows print to show through to the back side; 18oz blockout has an opaque middle layer that prevents show-through. Price differential is typically 1.5-2x for the heavier substrate.

**Q: How quickly can you make a banner?**

A: Industry-standard 3-7 business days for standard work; rush turnaround available (1-3 business days) for emergencies. HONBLUE-specific lead times to be documented per job size.

**Q: Do you handle install?**

A: For small banners, customer install with grommets is common (customer ties or zip-ties to fence, pole, or wall). For larger banners or commercial installations, HONBLUE crew install via the `wall-window-graphic-install` labor entry is the right approach. Pole banner installations require pole-banner-bracket hardware that's typically customer-supplied or specified separately.

**Q: What sizes can you do?**

A: Industry-standard widths up to 60 inches seamless; larger requires sewn or welded seams (visible). Some specialty 10ft+ seamless widths available for premium pole banner programs. HONBLUE typical project sizes and seam-limit policies to be documented.

## Related entries

- Substrates commonly used:
  - `