---
id: install-only-service
display_name: Install-Only Service (HONBLUE crew installs work HONBLUE didn't produce)
product_type:
  parent: services
  subtype: install_only_service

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
  requirement: always
  conditions: Install scope requires site assessment regardless of who produced the work.

customization_scope:
  custom_size: no
  custom_shape: no
  custom_finish: no
  custom_substrate: no
  pricing_implication: |
    Install labor priced by crew-hour + complexity. Customer brings produced graphics.
source_type: honblue_standard
confidence_score: 6
confidence_notes: |
  Customer brings already-produced graphics (vinyl wrap kit, printed wall graphic,
  rigid panel, channel letters from another fabricator) and HONBLUE crew handles
  the install only. HONBLUE's certified install crew (3M MCS, PDAA Master,
  UASG) is the value — even when HONBLUE didn't produce the work.
  Common buyer: mainland printer who won the production but needs Hawaii-local
  certified install. Also: agency or out-of-state vendor needing Hawaii install.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (sub-batch 20 seed services entry)

aliases:
  - install only
  - install service
  - install-only
  - just install
  - graphics install
  - certified install only
  - hire install crew

typical_use_contexts:
  - indoor_permanent
  - outdoor_permanent
  - fleet

typical_buyers:
  - Mainland printer who won production but needs Hawaii install
  - Out-of-state vendor needing Hawaii install crew
  - Agency that produced elsewhere
  - Customer with channel letters from a fabricator that doesn't install

typical_industries:
  - agencies
  - corporate
  - government
  - retail

appears_in_use_cases: []

size_range:
  smallest: single decal or sign
  largest: full vehicle / multi-story building

typical_lead_time_band: 3-10 business days for scheduling
typical_price_band: medium

certifications:
  - pdaa_master
  - 3m_mcs
  - uasg

legal_implications: []
value_props: []

division: lfg

typical_compositions:
  - name: Standard Vehicle Wrap Install (customer-supplied kit)
    use_context: fleet
    description: Customer brings printed wrap kit (3M MCS-certified or equivalent); HONBLUE installs with certified 2-person crew.
    production_mode: in_house
    outsource_partner:
    substrates: []
    workflows: []
    labor:
      - id: vehicle-wrap-install-full-2-person
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
        role: install delivery
    durability_expectation: long
    complexity: standard
    certifications:
      - pdaa_master
      - 3m_mcs

  - name: Wall / Window Graphic Install Only
    use_context: indoor_permanent
    description: Customer brings printed wall or window graphic; HONBLUE crew installs.
    production_mode: in_house
    outsource_partner:
    substrates: []
    workflows: []
    labor:
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
        role: install delivery
    durability_expectation: long
    complexity: standard
    certifications: []

  - name: Rigid Sign / Channel Letter Install
    use_context: outdoor_permanent
    description: Customer brings fabricated rigid sign or channel letters; HONBLUE crew installs with appropriate mounting and electrical coordination.
    production_mode: in_house
    outsource_partner:
    substrates: []
    workflows: []
    labor:
      - id: rigid-sign-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
        role: install delivery
    durability_expectation: long
    complexity: standard
    certifications: []
---

# Install-Only Service (HONBLUE crew installs work HONBLUE didn't produce)

## What it is [honblue_standard]

A pure-install service. Customer brings already-produced graphics (vinyl wrap kit, printed wall/window graphic, rigid signage, channel letters, ADA signage from a fabricator); HONBLUE's certified crew handles the install. HONBLUE's value is the install certification stack — 3M MCS, PDAA Master, UASG — and Hawaii-local crew. Common buyer: mainland printer who won production but needs local certified install; agency or out-of-state vendor needing Hawaii install crew.

## Who buys this and why [honblue_standard]

- Mainland printer who won production scope but needs Hawaii install for the deliverable
- Out-of-state vendor with no Hawaii crew
- Agency that produced through another vendor
- Customer with channel letters from a fabricator that doesn't include install
- Customer with self-produced vinyl wrap kit (rare, but possible)

## Buyer-facing FAQs

- "Can you install graphics I produced elsewhere?" — Yes, as long as the production meets install standards. We verify the kit before scheduling.
- "Do you warranty install on non-HONBLUE production?" — Install warranty applies to install workmanship; production warranty stays with the producer.
- "What's the lead time?" — 3-10 business days for scheduling depending on complexity and crew availability.

## Related entries

- Labor: `vehicle-wrap-install-full-2-person`, `wall-window-graphic-install`, `rigid-sign-install`
- Fulfillment: `install-fulfillment-oahu`
- Adjacent services: `removal-decommission-service` (when paired with replacement)
