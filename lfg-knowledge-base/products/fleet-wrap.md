---
id: fleet-wrap
display_name: Fleet Wrap
product_type:
  parent: vehicle_graphics
  subtype: fleet_wrap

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
  - id: 3m-ij180mc-10ur
    tier: premium
    use_context: outdoor_permanent
    notes: "Ultra-removable cast; premium for short-term promotional and re-skin work"
  - id: 3m-envision-lx480mc
    tier: specialty
    use_context: outdoor_permanent
    notes: "Non-PVC cast; GREENGUARD Gold; sustainability-driven buyers"
  - id: 3m-ij280cv4
    tier: premium
    use_context: fleet
    notes: "Premium 4-mil cast — newer-gen successor to IJ180Cv3 with improved conformability"
  - id: 3m-8428
    tier: premium
    use_context: fleet
    notes: "Premium gloss cast lam — paired with IJ280cv4 / IJ180Cv3 per 3M MCS warranty matrix"
size_constraints:
  max_unsemmed_in: 54 x roll-length per panel
  seaming_required_above: panel_joints_per_vehicle
  max_practical_in: vehicle-dependent
  oversize_handling: |
    Vehicle wraps are inherently panel-segmented per body surface. Standard install practice handles seaming.

site_survey:
  requirement: conditional
  conditions: |
    Required for unusual vehicle surfaces (corrugated, deep curves, painted-textured), partial wraps with body-line matching. Not required for standard sedans / vans on flat panels with standard wrap.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: limited
  pricing_implication: |
    Substrate tier drives cost (calendered < cast < ultra-removable). Custom design + per-vehicle install. Premium finish via laminate sub-mode.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from industry-standard fleet-wrap composition logic, the 3M MCS warranty framework
  (documented in `3m-mcs-warranty-bulletin`), PDAA installer practice, and the substrate
  entries built in sub-batches 1 and 2 (`3m-ij180cv3`, `3m-8519-laminate`, `3m-8518-laminate`,
  `3m-primer-94`, `3m-envision-lx480mc`, `3m-ij180mc-10ur`).
  Composition refs in this entry resolve to existing entries — fleet-wrap is the application
  with the most complete component resolution in the KB as of sub-batch 4. This is the
  through-line that demonstrates the schema works end-to-end.
  Cross-system substitute compositions (Avery, Orafol) are referenced but the substitute
  substrate entries do not exist yet — flagged for future batches.
  GAPS that need verification:
  (1) HONBLUE-specific buyer types and customer segmentation
  (2) HONBLUE-specific fleet sequencing patterns (single vehicle vs. multi-vehicle rollouts)
  (3) HONBLUE field-observed lifespans on standard fleet vs. marine-adjacent fleet
  (4) HONBLUE-specific buyer FAQ from sales conversations
  (5) HONBLUE-specific upsell patterns and recurring revenue from fleet customers
  (6) HONBLUE certification claims (PDAA Master, 3M MCS manufacturing, 3M install) — verify current
  RECOMMEND: Stan + sales lead + install lead review for honblue_standard layer.
status: draft
last_verified: 2026-05-27
last_verified_by: Henry (Phase 1A revised draft — composition refs now resolve to drafted entries)

aliases:
  - car wrap
  - vehicle wrap
  - full vehicle wrap
  - full wrap
  - fleet graphics
  - vehicle graphics (when customer means full wrap)
  - vinyl wrap
  - truck wrap
  - bus wrap
  - van wrap

typical_use_contexts:
  - fleet
  - marine_adjacent

typical_buyers:
  - Fleet manager
  - Operations director
  - Marketing/brand director (for primary brand vehicles)
  - Owner-operator (single-vehicle small business)

typical_industries:
  - corporate
  - retail
  - government
  - aec

appears_in_use_cases: []

typical_industries_notes:
  - Logistics / delivery
  - Construction / trades
  - Services (HVAC, plumbing, landscaping)
  - Tourism (shuttle and tour operators)
  - Marine (harbor operations, fishing fleets)
  - Food and beverage (delivery, food trucks)

size_range:
  smallest: single sedan (partial wrap — see vehicle-decal application for spot work)
  largest: full bus or trailer wrap, multi-vehicle fleet (10+ vehicles)

typical_lead_time_band: 2-4 weeks from artwork approval; longer for multi-vehicle rollouts
typical_price_band: high

certifications:
  - 3m_mcs
  - uasg
  - pdaa_master

division: lfg

typical_compositions:
  - name: Standard Full Vehicle Wrap - Long-Term Fleet
    use_context: fleet
    description: Full-vehicle wrap for multi-year fleet service. The default composition for most fleet work. 8519 luster is the industry-default finish; 8518 gloss for high-saturation contrast; 8520 matte for low-glare premium-brand work.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180cv3
        role: print_film
      - id: 3m-8519-laminate
        role: overlaminate (luster — default; substitute 8518 gloss or 8520 matte per customer aesthetic)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print (primary path)
      - id: laminate-roll-overlaminate
        role: finish
    labor:
      - id: prepress-labor
        role: prepress
      - id: vehicle-wrap-install-full-2-person
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - 3m_mcs
      - pdaa_master

  - name: Premium Sustainability Fleet Wrap (non-PVC)
    use_context: fleet
    description: Same long-term-fleet recipe but with Envision LX480mC non-PVC cast film. For customers with corporate sustainability requirements, EV/green-fleet branding, or LEED-aligned facility programs where the wrap is part of the spec. Premium pricing.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-envision-lx480mc
        role: print_film
      - id: 3m-8519-laminate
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
      - id: vehicle-wrap-install-full-2-person
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - 3m_mcs
      - pdaa_master

  - name: Marine-Adjacent Fleet Wrap
    use_context: marine_adjacent
    description: Same physical recipe as standard fleet but with enhanced edge sealing, Primer 94 application emphasis, and customer expectations set for accelerated wear (3-4 year replacement cycle rather than 5).
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180cv3
        role: print_film
      - id: 3m-8519-laminate
        role: overlaminate
      - id: 3m-primer-94
        role: edge-zone surface prep for low-energy and salt-exposed surfaces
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
      - id: vehicle-wrap-install-full-2-person
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: custom
    certifications:
      - 3m_mcs
      - pdaa_master

  - name: Short-Term Promotional Fleet Wrap (removable)
    use_context: fleet
    description: Ultra-removable cast film for short-term promotional campaigns, sports team activations, seasonal sponsorships. Clean removal without heat or chemicals at end of campaign. Premium pricing reflects the ultra-removable formulation.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180mc-10ur
        role: print_film
      - id: 3m-8519-laminate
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
      - id: vehicle-wrap-install-full-2-person
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: custom
    certifications:
      - 3m_mcs
      - pdaa_master

  - name: Color-Change Wrap (3M 1080 — no custom print)
    use_context: fleet
    description: Solid-color vehicle wrap using 3M 1080 wrap film series. Customer selects color from 3M 1080 catalog (gloss / matte / satin / brushed / carbon fiber / chrome finishes); NOT a custom-printed graphic. Common for owner-operator brand-vehicle refresh, sports car / luxury vehicle aesthetic changes, fleet color-coding without graphic content. Color is captured in the film itself — no print or laminate required.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-1080
        role: color_change_film (catalog-selected; not printed)
    workflows:
      - id: prepress-file-prep
        role: prepress (panel layout; no print step)
    labor:
      - id: vehicle-wrap-install-full-2-person
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - 3m_mcs

  - name: Reflective Safety / Emergency Vehicle Wrap (3M 680CR)
    use_context: fleet
    description: Engineer-grade reflective wrap for emergency / commercial vehicles requiring nighttime conspicuity — fire trucks, ambulances, utility vehicles, school buses, government / fleet vehicles in safety-regulated environments. Reflective base substrate with optional printed graphics on top. Specific code compliance varies by jurisdiction; verify project requirement.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-680cr
        role: reflective_film (engineer-grade reflective; printable variant available for branded reflective work)
      - id: 3m-8519-laminate
        role: overlaminate (when printed branded reflective is required)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print (when printed graphics on top of reflective base)
      - id: laminate-roll-overlaminate
        role: finish
    labor:
      - id: prepress-labor
        role: prepress
      - id: vehicle-wrap-install-full-2-person
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - 3m_mcs

# ===== Legal implications =====
  - name: Premium Fleet Wrap (brand-standard upgrade)
    use_context: fleet
    description: Premium tier fleet wrap using newer-generation 3M cast vinyl (IJ280cv4) + matched lam (8428). For fleet customers with brand-standard upgrade programs requiring the highest spec — improved conformability over rivets / channels, 8-10 year outdoor service life under 3M MCS warranty. Material cost premium over standard IJ180Cv3 — quote separately.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij280cv4
        role: print_film
      - id: 3m-8428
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
      - id: vehicle-wrap-install-full-2-person
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: high_touch
    certifications:
      - 3m_mcs

legal_implications:
  - mcs-warranty-substitution-disclosure        # MCS warranty requires all 3M components; substituting laminate / ink voids MCS
  - mcs-zone-2-hawaii-warranty-disclosure       # Hawaii is MCS Zone 2 per Feb 2020 bulletin (Phase 1A correction); warranty period adjustment vs Zone 1 mainland
  - color-match-tolerance-disclosure            # Multi-vehicle fleet color match across batches will be very close but not perfect; brand-critical fleet rollouts require physical proofing
  - surface-prep-customer-side-scope-clause     # Pre-wrap surface prep (cleaning / decontamination / 70% IPA wipe) is customer-side scope unless explicitly contracted
  - primer-94-low-energy-substrate-clause       # Low-energy plastics + salt-exposed surfaces require Primer 94 application; without primer install warranty is reduced
  - removability-disclaimer                     # IJ180Cv3 / Envision remove with heat after multi-year service; ultra-removable IJ180mC-10UR for short-term campaigns; surface damage on improperly-removed older wraps possible
  - reflective-jurisdictional-code-clause       # 680CR engineer-grade reflective: project jurisdictional code compliance varies; specifier confirms code path
  - color-change-1080-not-mcs-warranted-clause  # 3M 1080 catalog-selected color-change films carry 3M warranty separately from MCS — verify per project

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      In-house production + 3M MCS warranty + PDAA-certified install + on-site Hawaii install team
      eliminates the mainland-PSP ship-and-find-installer workflow. Fleet sequencing capability for
      multi-vehicle rollouts (logistics customer base typical 5-20 vehicle simultaneous).
  - axis: vs_local_competitor
    position: |
      Full 3M family stocking — IJ180Cv3 standard / Envision non-PVC sustainability / IJ180mC-10UR
      ultra-removable / 1080 color-change / 680CR reflective. Marine-adjacent Primer 94 protocol for
      Hawaii harbor / coastal fleet customers. Hawaii MCS Zone 2 documented (not Zone 3 heuristic).
  - axis: vs_diy_or_inhouse
    position: |
      PDAA install discipline is what determines service life — edge sealing / heat-set discipline /
      panel sequencing / pre-install vehicle decontamination. DIY fleet wrap install typically shows
      edge lift / panel curl / accelerated failure within months. Hawaii UV + salt exposure compounds
      the failure mode.
---

# Fleet Wrap

## What it is [industry_standard]

Full-vehicle vinyl wrap converting the vehicle's exterior into a printed brand surface. Cast vinyl over the entire body, laminated for durability, installed on-site by a certified crew. Fleet wraps turn vehicles into rolling brand assets and are typically purchased as part of a larger fleet branding program.

## Who buys this and why [industry_standard]

Fleet managers and operations directors who run vehicle fleets and need consistent brand presentation across the fleet. Marketing directors who want vehicles as mobile media. Owner-operators of small service businesses who use their vehicle as their primary brand touchpoint.

The buyer's job-to-be-done is rarely "I want a wrap." It's typically:

- "I want our brand to look the same on every vehicle, look new for years, and survive Hawaii conditions"
- "I want our vehicles to be a recruiting and sales tool, not just transportation"
- "I want a campaign vehicle for the next 6 months without permanent commitment" (removable composition)
- "I want my sustainability program to extend to fleet graphics" (Envision composition)
- "Our trucks operate in harbor areas; we need wrap that holds up to salt exposure" (marine-adjacent composition)

The four typical compositions above reflect these distinct buyer needs.

## Use contexts [industry_standard]

Two primary `use_context` values, four compositions:

1. **`use_context: fleet`** — multi-year vehicle service life expected. Three compositions:
   - Standard full vehicle wrap with IJ180Cv3 (the default for most fleet work)
   - Premium sustainability composition with Envision LX480mC for non-PVC / GREENGUARD-aligned customers
   - Short-term promotional composition with IJ180mC-10UR for campaign work needing clean removal
2. **`use_context: marine_adjacent`** — vehicles in harbor areas, near-shore service routes, fishing/marine operations. Same physical recipe as standard but with enhanced edge sealing and shorter customer-expected service life.

## Composition decision logic [industry_standard + honblue_standard]

The fleet-wrap recipe is largely standardized — cast vinyl + matched cast laminate + Latex print on MCS-approved press + 2-person certified install. The variation is in substrate choice (IJ180Cv3 vs. Envision LX480mC vs. IJ180mC-10UR) and edge-prep emphasis. Decision logic:

**Question 1: Is the customer asking for non-PVC, GREENGUARD, or sustainability-positioned material?**

- Yes → Premium Sustainability Fleet Wrap (Envision LX480mC)
- No → continue

**Question 2: Is the install intended to be removed cleanly within 1-3 years?** (promotional campaign, seasonal sponsorship, sports activation, short-term lease vehicle)

- Yes → Short-Term Promotional Fleet Wrap (IJ180mC-10UR ultra-removable)
- No → continue

**Question 3: Is the vehicle operating in marine-adjacent conditions?** (harbor, near-shore, fishing/marine fleet, salt-exposed routes)

- Yes → Marine-Adjacent Fleet Wrap (standard recipe + enhanced edge sealing + accelerated wear expectation)
- No → Standard Full Vehicle Wrap (IJ180Cv3 default)

Substitute outside 3M MCS system (Avery ICS, Orafol) only when 3M is on backorder. Don't downgrade to calendered vinyl for fleet — cost savings disappear in shortened service life.

HONBLUE-specific decision factors (customer history, sales rep preference, stocking realities) to be added during SME review.

## Industry-standard composition [industry_standard]

The consensus LFG-industry recipe for fleet wrap (the Standard composition above is the canonical example):

- **Substrate**: 3M Controltac IJ180Cv3 cast vinyl (or 3M Envision LX480mC for non-PVC; or direct equivalent in cross-system substitute: Avery MPI 1105, Orafol 3951)
- **Laminate**: matching 3M overlaminate (8518 gloss / 8519 luster / 8520 matte), or matching Avery/Orafol laminate for cross-system substitutes
- **Print**: latex or UVgel ink on MCS-approved press (HP Latex 871/881 on 300/500/3000 series; HP Latex 872/873/882 on 700/800/R-series; Canon UVgel 460 on Colorado 1650 or M-series)
- **Install**: 3M Preferred Installer or PDAA Certified Installer (PDAA Master preferred), 2-person crew, indoor or sheltered install location
- **Certification path**: 3M MCS warranty when all components are MCS-approved and installed by certified installer

Industry-standard expectations: 5-7 years vertical outdoor (mainland), 5 years fleet (mainland), with manufacturer warranty support per the 3M MCS Warranty Matrix.

## What HONBLUE does well on this [honblue_standard]

*(SME-review layer — populated when sales lead / install lead reviews.)*

Per company materials (verify current with leadership):

- Full in-house production from file prep through install — no handoffs, no scope confusion between vendors
- Certified install crews based in Hawaii; mainland PSPs ship the print and the customer has to find their own installer
- Hawaii-specific install knowledge (trade wind, surface temp, marine prep) that mainland shops don't have
- Multi-vehicle fleet sequencing — staging 5-10 vehicle installs across weeks while customer maintains operations
- PDAA Master Certified status (only HONBLUE in Hawaii per published company claims)
- Both 3M MCS manufacturing certified AND 3M install certified (only HONBLUE in Hawaii holds both per published company claims)

## What's harder for us / limits [honblue_standard]

*(SME-review layer.)*

- Very large vehicle wraps (full buses, semi-trailers) push the limits of HONBLUE's install bay and may require off-site install at customer facility
- Color matching to existing fleet vehicles is harder than buyers think; wraps printed years apart will show subtle differences (HP Latex ink batches, substrate batches, and laminate batches all introduce small color drift over time)
- Customer-side surface condition is a recurring source of post-install issues (bondo on bodywork, repainted panels, aftermarket plastic)
- Neighbor-island fleet install adds logistics complexity (see `neighbor-island-freight` plus crew travel cost)

## Hawaii context [industry_standard + honblue_standard]

Fleet wrap is one of the strongest cases for buying local rather than mainland. The shipping math alone — rolled and laminated wraps don't survive multi-day mainland transit gracefully, install windows are weather-dependent in ways mainland installers don't anticipate, and post-install warranty support across the Pacific is impractical. Local production plus local install plus local warranty support is a meaningfully different product than what mainland PSPs can offer.

Hawaii-specific durability adjustments to the mainland MCS Warranty Matrix:

- Standard fleet (urban O'ahu, low salt exposure): HONBLUE field expectation ~4-5 years vs. 6-year mainland warranty (heuristic-based pending field data documentation)
- Marine-adjacent fleet: ~3-4 years before noticeable degradation; enhanced edge sealing extends this
- High-altitude / high-UV fleet (Mauna Kea, mountain routes): more aggressive UV than coastal; document field observations during SME review

## Common upsell / cross-sell [industry_standard]

Natural extensions from fleet-wrap work:

- **Multi-vehicle fleet expansion** — customer wraps one truck, sees results, adds 3-4 more, then refresh cycle in year 4-5
- **Vehicle decals and spot graphics** (`vehicle-decal` application) — support vehicles in same brand system at lower cost
- **Architectural signage and interior graphics** — same brand system, different applications (`wall-graphic`, `window-graphic`, `flat-sign`)
- **Window graphics** for customer's storefront or office (`window-graphic`)
- **Annual or biennial wash-and-care service** — extends wrap life, opportunity for recurring revenue and visibility into wrap condition for proactive refresh discussions

HONBLUE-specific upsell patterns from sales lead review.

## Buyer-facing FAQs [industry_standard + honblue_standard]

These feed directly into customer-facing collateral. Industry-standard answers with HONBLUE-specific Hawaii layer to be added during SME review:

**Q: How long does a fleet wrap last in Hawaii?**

A: Industry-standard manufacturer warranty is 5-7 years (vertical outdoor, mainland). Hawaii's UV, humidity, and salt exposure typically reduce this by roughly one tier — practical Hawaii fleet service life is approximately 4-5 years on standard urban routes, 3-4 years on marine-adjacent fleets. Edge sealing and proper care extend the upper end of this range.

**Q: What happens to the paint underneath?**

A: With proper substrate (3M IJ180Cv3 or equivalent cast vinyl) and proper install, the wrap protects the underlying paint — when the wrap is removed, the paint is typically in better condition than equivalent unwrapped panels because it has been protected from UV and weather. Caveat: wraps installed on aftermarket-painted panels (bondo work, low-quality repaints) may lift the paint on removal because the underlying paint 