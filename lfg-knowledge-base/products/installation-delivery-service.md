---
id: installation-delivery-service
display_name: Installation Delivery Service (HONBLUE delivers and installs at customer site)
product_type:
  parent: services
  subtype: installation_delivery_service

master_product: false
specialization_of:

# Production posture (sub-batch 24)
default_production_mode: in_house
default_outsource_partners: []


# Product intake fields (sub-batch 25)
eligible_substrates: []

size_constraints:
  max_unsemmed_in: N/A
  seaming_required_above: N/A
  max_practical_in: N/A
  oversize_handling: |
    Not applicable for this product type (service / non-substrate-bound deliverable).

site_survey:
  requirement: conditional
  conditions: Required when install scope is bundled; not required for delivery-only drops.

customization_scope:
  custom_size: no
  custom_shape: no
  custom_finish: no
  custom_substrate: no
  pricing_implication: Per-shipment + install crew-hour. Premium for white-glove handling.
source_type: honblue_standard
confidence_score: 6
confidence_notes: |
  Customer-facing delivery as a sellable scope where the deliverable is produced
  by HONBLUE and the install is bundled in. Different framing than the fulfillment
  atomic entry `install-fulfillment-oahu` — this is the customer-buyable PRODUCT
  that bundles delivery + install labor. The fulfillment atomic is the mechanism;
  this service is the saleable scope.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (sub-batch 20 seed services entry)

aliases:
  - installation delivery
  - install and delivery
  - white-glove delivery and install
  - turnkey install
  - delivery with install
  - on-site delivery and install

typical_use_contexts:
  - indoor_permanent
  - outdoor_permanent
  - fleet
  - wayfinding

typical_buyers:
  - Customer wanting turnkey production-to-install scope from HONBLUE
  - Customer with limited on-site capability to receive and install themselves
  - Multi-location customer wanting coordinated install at each location

typical_industries:
  - aec
  - hospitality
  - healthcare
  - corporate
  - financial-services
  - retail

appears_in_use_cases:
  - construction-launch-package
  - closeout-signage-package
  - environment-refresh
  - brand-rollout

size_range:
  smallest: single sign delivery + install
  largest: multi-property statewide rollout delivery + install

typical_lead_time_band: depends on production timeline + install crew availability
typical_price_band: medium-to-high (vs. customer pickup baseline)

certifications: []

legal_implications: []
value_props: []

division: lfg

typical_compositions:
  - name: Standard Oahu Install Delivery
    use_context: indoor_permanent
    description: HONBLUE delivers produced graphics to customer site and crew handles install.
    production_mode: in_house
    outsource_partner:
    substrates: []
    workflows: []
    labor: []  # specific install labor depends on what's being installed
    fulfillment:
      - id: install-fulfillment-oahu
        role: install delivery
    durability_expectation: long
    complexity: standard
    certifications: []

  - name: Neighbor Island Install Delivery
    use_context: indoor_permanent
    description: HONBLUE coordinates production + inter-island freight + crew install at neighbor-island customer site.
    production_mode: in_house
    outsource_partner:
    substrates: []
    workflows: []
    labor: []
    fulfillment:
      - id: neighbor-island-freight
        role: freight
      - id: install-fulfillment-oahu
        role: install (crew travels)
    durability_expectation: long
    complexity: standard
    certifications: []
---

# Installation Delivery Service (HONBLUE delivers and installs at customer site)

## What it is [honblue_standard]

The turnkey delivery + install bundle as a customer-buyable scope. Distinct from `will-call-pickup-service` (customer picks up) and `local-delivery-oahu-service` (HONBLUE drops off, customer installs). Here HONBLUE delivers AND installs.

## Who buys this and why [honblue_standard]

- Customer wanting one accountability for the full chain (production → delivery → install)
- Multi-location customer needing coordinated install at each site
- Customer with limited on-site capability to receive and install themselves

## Buyer-facing FAQs

- "Can you just drop it off without installing?" — Yes, see `local-delivery-oahu-service`.
- "Do you install on neighbor islands?" — Yes, install crew travels (see `install-fulfillment-oahu` for travel capability and crew dimensions).
- "Is this different from white-glove?" — White-glove typically implies extra-careful delivery handling; this is install-inclusive whether or not white-glove handling applies.

## Related entries

- Fulfillment: `install-fulfillment-oahu`, `neighbor-island-freight`
- Labor: varies by what's being installed
- Adjacent services: `local-delivery-oahu-service`, `white-glove-delivery-service`
