---
id: lightbox-cabinet-sign
display_name: Lightbox / Cabinet Sign (backlit illuminated cabinet for storefront, mall directory, exterior business sign)
product_type:
  parent: exterior_signage
  subtype: lightbox_cabinet

master_product: false
specialization_of:

# Production posture — cabinet fab outsourced; face print is in-house
default_production_mode: outsourced
default_outsource_partners:
  - TBD-Hawaii-cabinet-fab-SME-blocker

eligible_substrates:
  - id: 3m-ij63-translucent-vinyl
    tier: standard
    use_context: outdoor_permanent
    notes: "Translucent face vinyl applied to acrylic / polycarbonate cabinet face (HONBLUE-supplied)"
  - id: briteline-backlit-film
    tier: standard
    use_context: outdoor_permanent
    notes: "Briteline backlit film alternate"
  - id: samba-backlit
    tier: premium
    use_context: outdoor_permanent
    notes: "Heavyweight banner-class backlit for large cabinet faces"
  - id: legacy-silverback-pet
    tier: specialty
    use_context: outdoor_permanent
    notes: "Blockout sections within face (dual-zone face design)"

size_constraints:
  max_unsemmed_in: 60 x roll-length
  seaming_required_above: 60_width
  max_practical_in: typical 3 x 8 ft to 8 x 16 ft cabinet face
  oversize_handling: "Large cabinets seam at panel joins per fab spec"

site_survey:
  requirement: yes
  conditions: "Site survey REQUIRED — mounting location, electrical access, permit jurisdiction, sun-load + glare study, ADA setback compliance"

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: no
  pricing_implication: |
    Cabinet fab + LED + power + electrical install dominate cost. Face print is a small line item.

source_type: industry_standard
confidence_score: 6
confidence_notes: |
  Authored in P8-3 as a Tier 2 outsourced product. Lightbox / cabinet signs require:
  aluminum or formed-polycarbonate cabinet, LED array, power supply, UL listing, electrical
  contractor install. HONBLUE LFG prints the FACE; fab + electrical outsourced.
  Distinct from backlit-signage product which now has a face-only composition for this
  outsourced path. This product entry exists so sales can quote the FULL cabinet build
  (vs. just face print) and customer expectations are clear about outsourced scope.
  GAPS pending SME enrichment:
  (1) Hawaii cabinet fab partner (mainland? Local?)
  (2) Electrical contractor partnership
  (3) Permit + UL listing path (AHJ)
  (4) Lead time + cost markup
  (5) HONBLUE installer capability for outdoor cabinet mount (boom truck? scaffolding?)
status: draft
last_verified: 2026-06-10
last_verified_by: Henry (P8-3 NEW — Tier 2 outsourced)

aliases:
  - lightbox sign
  - lightbox cabinet
  - illuminated cabinet sign
  - cabinet sign
  - backlit cabinet
  - exterior lightbox
  - storefront lightbox
  - mall directory cabinet
  - illuminated business sign
  - LED lightbox
  - sign cabinet
  - face-lit cabinet
  - illuminated exterior sign

typical_use_contexts:
  - outdoor_permanent

not_suitable_for:
  - indoor_permanent (use backlit-signage interior face-only composition)
  - fleet
  - marine_adjacent

typical_buyers:
  - Property owner / property manager (commercial building exterior identification)
  - Retail tenant (storefront mall + power-center signage)
  - Restaurant / QSR operator (exterior backlit menu / brand sign)
  - Franchise operator (brand-spec cabinet sign)
  - Real estate developer (multi-tenant directory + monument cabinet)
  - Architect (façade signage spec)

typical_industries:
  - retail
  - hospitality
  - corporate
  - financial-services

appears_in_use_cases:
  - environment-refresh
  - brand-rollout
  - restaurant-opening

size_range:
  smallest: 24"x36" small storefront cabinet
  largest: 8'x16' multi-tenant directory cabinet
  most_common: 4'x8' standard storefront cabinet

typical_lead_time_band: 8-12 weeks (mainland fab + permit + electrical + install)
typical_price_band: high

certifications: []

division: lfg

typical_compositions:
  - name: Standard Storefront Lightbox (single-face or double-face)
    use_context: outdoor_permanent
    description: Standard storefront illuminated cabinet sign — aluminum frame, formed polycarbonate or acrylic face, LED illumination, single-face wall-mount or double-face projecting. HONBLUE prints + applies face vinyl for brand graphic; fab + electrical outsourced.
    production_mode: outsourced
    outsource_partner: TBD-Hawaii-cabinet-fab-SME-blocker
    substrates:
      - id: 3m-ij63-translucent-vinyl
        role: face_vinyl (HONBLUE-supplied)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: high_touch
    certifications: []

  - name: Multi-Tenant Directory Cabinet (multi-name lightbox)
    use_context: outdoor_permanent
    description: Multi-name directory cabinet for office buildings, medical buildings, multi-tenant retail. Modular tenant name panels — replaceable as tenants change. HONBLUE prints replaceable name panels on translucent face vinyl; fab outsourced.
    production_mode: outsourced
    outsource_partner: TBD-Hawaii-cabinet-fab-SME-blocker
    substrates:
      - id: 3m-ij63-translucent-vinyl
        role: face_vinyl
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications: []

legal_implications:
  - electrical-permit-disclosure
  - hurricane-wind-rating-disclosure
  - tenant-replacement-cycle-clause
  - outsourced-fab-leadtime-clause
---

# Lightbox / Cabinet Sign

Outsourced Tier 2 product. HONBLUE prints the face vinyl; cabinet fab + LED + power + electrical install outsourced to fab partner (TBD). For face-only quotes (where customer / partner is providing the cabinet), use the face-only composition in `backlit-signage` instead.

## When to use [industry_standard]

- Storefront illuminated cabinet signs
- Multi-tenant directory cabinets (office, medical, retail)
- Restaurant exterior backlit menu / brand sign
- Mall storefront identification
- Exterior wayfinding cabinets (illuminated)

## HONBLUE production posture [honblue_standard]

**HONBLUE in-house scope:** translucent face vinyl print + application, replaceable tenant name panels, brand-color match.

**Outsourced scope:** cabinet fab, LED array + power supply, UL listing, electrical contractor install.

## Notes and history

Authored 2026-06-10 in P8-3 as a Tier 2 outsourced product. Pairs with `backlit-signage` (face-only composition for partner-provided cabinet) — this entry is the full-cabinet outsourced path.

**Action items:**

1. Identify Hawaii cabinet fab partner
2. Document permit + electrical contractor workflow
3. Document mainland-fab vs local-fab cost + lead time
