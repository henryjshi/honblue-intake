---
id: kiosk-wrap
display_name: Kiosk Wrap (info kiosks, ATMs, telecom, retail kiosks, equipment)
product_type:
  parent: vehicle_graphics
  subtype: kiosk_wrap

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

size_constraints:
  max_unsemmed_in: 54 x roll-length per panel
  seaming_required_above: panel_joints_per_vehicle
  max_practical_in: vehicle-dependent
  oversize_handling: |
    Vehicle wraps are inherently panel-segmented per body surface. Standard install practice handles seaming.

site_survey:
  requirement: conditional
  conditions: |
    Required for unusual kiosk geometry, ATM compliance constraints, electrical-adjacent install. Not required for standard rectangular kiosk wraps.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: limited
  pricing_implication: |
    Similar to fleet wrap; kiosk panels typically simpler geometry than vehicle bodies.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from honblue.com retail page (multiple kiosk wrap examples: Beachcomber Cirque
  information kiosk, ATM wraps, telecom kiosk wraps, KMC sweeper-bot wraps as equipment-wrap
  edge case) and the kiosk_wrap subtype already existing in the application_type vocabulary
  under wraps_and_vehicle_graphics. This entry fills the vocab-subtype-no-entry gap.
  Composition refs resolve cleanly to existing substrate, workflow, labor, fulfillment entries.
  GAPS that need verification:
  (1) HONBLUE typical kiosk-wrap customer types (info kiosks at malls? ATMs at banks?
      telecom retail? hospitality property kiosks? equipment-side branded?)
  (2) HONBLUE kiosk-wrap pricing approach (per-kiosk? per-square-foot? volume programs?)
  (3) HONBLUE equipment-wrap capability scope (non-kiosk equipment wraps like sweeper bots —
      is this within kiosk_wrap or its own category?)
  (4) Removable vs. permanent kiosk wrap composition mix
  RECOMMEND: Stan + sales lead.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (Phase 1A draft from honblue.com retail page + vocab subtype gap)

aliases:
  - ATM wrap
  - information kiosk wrap
  - kiosk graphics
  - kiosk vinyl
  - equipment wrap (when small-equipment branding similar to kiosk)
  - sweeper bot wrap (specific equipment example)
  - telecom kiosk wrap
  - retail kiosk wrap
  - branded kiosk

typical_use_contexts:
  - indoor_permanent
  - indoor_temporary
  - outdoor_permanent
  - outdoor_temporary
  - pop_retail
  - wayfinding

typical_buyers:
  - Retail operator (in-store information kiosks, branded kiosks)
  - Marketing manager (promotional kiosk branding, campaign rotation)
  - Bank / financial institution (ATM branding, ATM identification)
  - Telecom operator (in-mall telecom retail kiosks)
  - Hospitality general manager (hotel property kiosks, concierge stations, information stations)
  - Property manager / mall operator (mall information kiosks, directional kiosks)
  - Facilities manager (institutional information kiosks, identification)
  - Equipment fleet manager (branded automated equipment — robots, vending, dispensers)

typical_industries:
  - financial-services
  - hospitality
  - retail
  - government

appears_in_use_cases: []

typical_industries_notes:
  - Retail (in-store kiosks, mall kiosks)
  - Banking and financial services (ATM branding)
  - Telecom (retail kiosks)
  - Hospitality (property information kiosks)
  - Real estate / property management (mall information, directory kiosks)
  - Healthcare (information kiosks, check-in stations)
  - Tourism (visitor information kiosks)
  - Manufacturing (branded equipment, automated cleaning equipment)

size_range:
  smallest: small ATM or single-side branding (4-8 sq ft)
  largest: full information kiosk multi-side wrap (30-50 sq ft total surface)

typical_lead_time_band: 1-3 weeks from artwork approval
typical_price_band: medium

certifications:
  - 3m_mcs (when MCS-warranted composition appropriate)

division: lfg

typical_compositions:
  - name: Standard Kiosk Wrap (multi-year permanent identification)
    use_context: indoor_permanent
    description: Permanent indoor kiosk wrap — information kiosks, ATMs, telecom retail kiosks, hotel concierge stations. Cast vinyl for premium adhesion to curved kiosk surfaces; laminated for durability against touch wear. Beachcomber Cirque information kiosk example on honblue.com fits this composition.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180cv3
        role: print_film (cast for conformability to kiosk curves)
      - id: 3m-8519-laminate
        role: overlaminate (luster — protects from touch wear)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
      - id: zund-contour-cut
        role: cut (panel cuts for multi-surface kiosk)
    labor:
      - id: prepress-labor
        role: prepress
      - id: vehicle-wrap-install-full-2-person
        role: install (kiosk wrap shares technique with vehicle wrap — compound surfaces, panel-by-panel install)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - 3m_mcs

  - name: Short-Term Promotional Kiosk Wrap (campaign rotation)
    use_context: indoor_temporary
    description: Short-term promotional kiosk wrap for retail campaigns, seasonal promotion, telecom in-mall activations. Ultra-removable substrate for clean removal at campaign end. Common for telecom kiosk rotation, retail seasonal promotions.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180mc-10ur
        role: print_film (ultra-removable cast — clean removal without heat or chemicals)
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
    complexity: standard
    certifications:
      - 3m_mcs

  - name: ATM Wrap (banking / financial services)
    use_context: outdoor_permanent
    description: ATM-specific kiosk wrap — bank branding, ATM identification, regulatory information. Outdoor exposure common (bank exterior ATMs); some indoor (bank lobby ATMs). Removable for ATM service access and brand refresh cycles.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180cv3
        role: print_film (cast for outdoor durability + conformability)
      - id: 3m-8519-laminate
        role: overlaminate (required for outdoor MCS coverage)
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

  - name: Equipment Wrap (non-kiosk branded equipment)
    use_context: indoor_permanent
    description: Branded equipment wrap for automated equipment — cleaning robots, vending machines, dispensers, kitchen equipment. The KMC sweeper-bot wraps shown on honblue.com fit this composition. Stretches the kiosk_wrap subtype since the equipment isn't a kiosk — but the production and install workflow is identical.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180cv3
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

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications:
  - surface-prep-customer-side-scope-clause     # Pre-wrap kiosk surface cleaning + decontamination is customer-side scope unless explicitly contracted
  - mcs-substitution-disclosure                 # MCS warranty requires all 3M components
  - customer-art-ip-indemnification             # Customer-supplied content for kiosk wrap requires IP indemnification (financial / telecom branding)
  - banking-security-access-clause              # ATM wrap install requires bank-coordinated access + security protocol; documented at intake
  - removability-disclaimer                     # Standard kiosk wrap removable with heat after multi-year service; ultra-removable IJ180mC-10UR for campaign rotation
  - equipment-wrap-warranty-impact-clause       # Wrapping OEM equipment (sweeper bot / vending / commercial equipment) may affect OEM warranty; customer to verify with OEM
  - color-match-multi-location-clause           # Multi-location chain kiosk programs: color match across batches very close but not perfect
  - hawaii-trade-wind-outdoor-kiosk-clause      # Outdoor kiosk install: trade-wind / salt-air exposure documented per project

# ===== Value propositions =====
# Sales/marketing-facing competitive position. Populated by sales lead / marketing during SME review.
# Standard axes: vs_mainland_psp / vs_local_competitor / vs_diy_or_inhouse
value_props:
  - axis: vs_mainland_psp
    position: |
      Local production + install + customer-coordination (bank security access for ATM wraps, telecom
      site access for telecom kiosks, equipment OEM warranty verification for equipment wraps) under
      one roof. Mainland PSPs ship completed wrap; HONBLUE handles design + production + install +
      coordination as integrated scope.
  - axis: vs_local_competitor
    position: |
      Tier flexibility from standard multi-year (IJ40 calendered) through premium cast (IJ180Cv3) to
      ultra-removable (IJ180mC-10UR). Four-product range (standard kiosk / promotional / ATM / equipment)
      handles full customer-segment spectrum.
  - axis: vs_diy_or_inhouse
    position: |
      Kiosk + ATM + equipment wraps are compound-curve install + customer-coordination integrated
      scope. DIY / single-discipline shops typically miss bank-security access or OEM-warranty
      verification scope; HONBLUE handles as one scope.
---

# Kiosk Wrap (info kiosks, ATMs, telecom, retail kiosks, equipment)

## What it is [industry_standard]

Vinyl wrap applied to stationary equipment — information kiosks, ATMs, telecom retail kiosks, hospitality concierge stations, mall information kiosks, branded automated equipment (cleaning robots, vending machines). The application is positioned as a wrap (vinyl applied to compound surfaces) but the substrate is a stationary structure, not a vehicle.

The category sits between vehicle wraps (mobile substrate, similar install technique) and flat signage (stationary substrate, different install technique). Production and install workflows are closer to vehicle wrap than to signage — compound-curve substrate, panel-by-panel application, cast vinyl for conformability.

HONBLUE's honblue.com retail page shows multiple examples: Beachcomber Cirque information kiosk wrap (3M Premium Vinyl with Gloss Lamination), ATM wraps for branding, telecom kiosk wraps for short-term campaign use, and KMC sweeper-bot wraps as the equipment-wrap edge case.

## Who buys this and why [industry_standard]

Kiosk wrap buyers want one or more of three things:

1. **Brand visibility on stationary equipment** — the equipment is a brand touchpoint; wrap it accordingly
2. **Campaign agility on retail kiosks** — telecom and retail kiosks rotate promotional graphics with seasonal campaigns; ultra-removable wrap enables this
3. **Regulatory or identification compliance** — ATMs have required signage and branding; some kiosk wraps satisfy regulatory requirements

Common buyer segments:

- **Retail operators** for in-store information kiosks, mall kiosks, food court kiosks
- **Marketing managers** for promotional kiosk campaigns, seasonal rotation
- **Banks and financial institutions** for ATM branding and identification
- **Telecom operators** for in-mall retail kiosks (carrier rotations are common)
- **Hospitality operators** for property kiosks, concierge stations
- **Property managers / mall operators** for directional and information kiosks
- **Equipment fleet managers** for branded automated equipment

The buyer's job-to-be-done typically involves:

- "Our information kiosk needs to look branded and current" → standard kiosk wrap composition
- "We're rotating telecom carriers in the mall kiosk" → short-term promotional removable composition
- "All our ATMs need consistent branding across the network" → ATM wrap composition
- "Our cleaning robots should look on-brand in the lobby" → equipment wrap composition

## Use contexts [industry_standard]

Multiple use contexts (kiosks live in varied environments):

1. **`indoor_permanent`** — most common; permanent identification on indoor kiosks
2. **`indoor_temporary`** — promotional rotation on retail/telecom kiosks
3. **`outdoor_permanent`** — exterior ATMs, outdoor information kiosks
4. **`outdoor_temporary`** — short-term outdoor kiosk wraps for events
5. **`pop_retail`** — overlaps with POP retail when kiosk is a retail brand touchpoint
6. **`wayfinding`** — when kiosk includes directional / wayfinding function

## Composition decision logic [industry_standard]

Decision logic is driven by duration + install context:

**Question 1: Permanent identification or rotating promotional?**

- Permanent (multi-year service) → Standard Kiosk Wrap composition (IJ180Cv3 + laminate)
- Rotating (quarterly / seasonal campaigns) → Short-Term Promotional Kiosk Wrap composition (IJ180mC-10UR ultra-removable)

**Question 2: Outdoor or indoor?**

- Outdoor (exterior ATMs, outdoor kiosks) → ATM Wrap composition with full lamination
- Indoor → standard composition (lamination still recommended for touch-wear protection)

**Question 3: Kiosk or equipment?**

- True kiosk (stationary structure, customer-facing) → standard kiosk composition
- Non-kiosk equipment (robots, machines, dispensers) → Equipment Wrap composition (same technique)

## Industry-standard composition [industry_standard]

The Standard Kiosk Wrap recipe:

- **Substrate**: 3M IJ180Cv3 cast vinyl (compound-curve conformability matters for kiosk shapes)
- **Laminate**: 3M 8519 luster overlaminate (touch wear is the main durability concern)
- **Print**: HP Latex or Canon Colorado on MCS-approved press
- **Install**: 2-person vehicle-wrap-style crew; compound-surface technique

Industry-standard service life: 5-7 years mainland; 4-5 years Hawaii outdoor; 7+ years Hawaii indoor.

## What HONBLUE does well on this [honblue_standard]

*(SME-review layer.)*

Likely HONBLUE differentiators:

- 3M certified install + UASG certifications cover kiosk wraps (the UASG cert specifically lists "trailers and vehicles" but also surfaces broadly)
- Vehicle-wrap install crew handles kiosk wraps with the same skill set
- Hawaii-local production + install with no mainland-ship coordination
- Same-vendor benefit for retail/hospitality customers with adjacent LFG needs

## What's harder for us / limits [honblue_standard]

*(SME-review layer.)*

- Kiosk install at customer site may require coordination with kiosk owner for power-down or service window
- Some kiosks have curved or glass elements that require specialty technique
- ATM wraps may require coordination with bank security and ATM service technician
- Equipment wraps on automated equipment (robots) may require coordination with equipment operator for safety

## Hawaii context [industry_standard + honblue_standard]

Hawaii-specific kiosk wrap considerations:

- **Tourist economy retail**: Waikiki, Ala Moana, premium hotels create steady demand