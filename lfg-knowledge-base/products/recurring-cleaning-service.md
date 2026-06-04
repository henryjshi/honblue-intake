---
id: recurring-cleaning-service
display_name: Recurring Cleaning Service (scheduled cleaning and maintenance for installed graphics)
product_type:
  parent: services
  subtype: recurring_cleaning_service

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
  conditions: |
    Recurring service requires initial site survey to establish protocol, cadence, access, surface inventory.

customization_scope:
  custom_size: no
  custom_shape: no
  custom_finish: no
  custom_substrate: no
  pricing_implication: Per-visit recurring program. Multi-property aggregates to annual contract.
source_type: honblue_standard
confidence_score: 5
confidence_notes: |
  Recurring program-based service for cleaning and light maintenance of installed
  graphics. Especially relevant in Hawaii where UV / salt / humidity accelerate
  surface degradation and where regular cleaning extends service life meaningfully.
  Forward-looking entry — confirms a maintenance-program direction that Henry
  flagged as a growing service category. Currently rare as standalone offering;
  more common bundled into multi-year facility contracts.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (sub-batch 20 seed services entry; SME review needed)

aliases:
  - cleaning service
  - graphics cleaning
  - sign cleaning
  - maintenance program
  - recurring cleaning
  - annual cleaning
  - quarterly cleaning
  - facility graphics maintenance

typical_use_contexts:
  - outdoor_permanent
  - indoor_permanent
  - fleet

typical_buyers:
  - Facility lead at a hospitality / healthcare / corporate property
  - Fleet operator with branded vehicles requiring scheduled cleaning
  - Multi-property hospitality group with brand-consistency requirements
  - Customer with high-value installation wanting to extend service life

typical_industries:
  - hospitality
  - healthcare
  - corporate
  - financial-services
  - retail

appears_in_use_cases: []

size_range:
  smallest: single fleet vehicle quarterly cleaning
  largest: multi-property hospitality cleaning program

typical_lead_time_band: scheduled per program cadence (monthly / quarterly / annual)
typical_price_band: low-to-medium per visit; recurring revenue value

certifications: []

legal_implications: []
value_props: []

division: lfg

typical_compositions:
  - name: Fleet Cleaning Program
    use_context: fleet
    description: Quarterly cleaning of branded fleet vehicles to extend wrap service life. Includes vehicle-specific cleaning products that don't degrade 3M cast vinyl.
    production_mode: in_house
    outsource_partner:
    substrates: []
    workflows: []
    labor:
      - id: finishing-labor
        role: cleaning (specialty)
    fulfillment:
      - id: install-fulfillment-oahu
        role: on-site crew
    durability_expectation: long
    complexity: standard
    certifications: []

  - name: Facility Graphics Cleaning Program
    use_context: indoor_permanent
    description: Recurring cleaning of installed wall graphics, environmental graphics, signage. Hospitality / healthcare focus.
    production_mode: in_house
    outsource_partner:
    substrates: []
    workflows: []
    labor:
      - id: finishing-labor
        role: cleaning
    fulfillment:
      - id: install-fulfillment-oahu
        role: on-site crew
    durability_expectation: long
    complexity: standard
    certifications: []
---

# Recurring Cleaning Service

## What it is [honblue_standard]

A maintenance-program service: HONBLUE crew handles scheduled cleaning of installed graphics on a recurring cadence (monthly, quarterly, annual). Especially valuable in Hawaii where UV, salt air, and humidity accelerate surface degradation; regular cleaning extends service life meaningfully and protects warranty conditions for MCS-certified installations.

Currently rare as a standalone offering; more common bundled into multi-year facility contracts. Surfacing as a product entry confirms the maintenance-program direction Henry flagged as a growing service category.

## Who buys this and why [honblue_standard]

- Facility lead at hospitality / healthcare / corporate property maintaining brand-consistent appearance
- Fleet operator extending wrap service life and protecting MCS warranty
- Multi-property hospitality group wanting brand consistency over time
- Customer with high-value installation (donor wall, premium environmental) wanting to protect investment

## Buyer-facing FAQs

- "How often is cleaning recommended?" — Depends on environment: marine-adjacent / high-UV exterior every 1-3 months; interior every 6-12 months; fleet quarterly.
- "Will cleaning protect my warranty?" — Yes, for MCS-warranted installations, regular cleaning per manufacturer spec is part of warranty conditions.
- "Can I just clean it myself?" — Possible; HONBLUE crew uses substrate-appropriate cleaners and trained technique. DIY cleaning with wrong product can void warranty or degrade surface.

## Related entries

- Labor: `finishing-labor` (cleaning scope)
- Fulfillment: `install-fulfillment-oahu` (on-site crew)
- Adjacent services: `refresh-cadence-program`, `ongoing-brand-compliance-monitoring`
