---
id: permit-research-consultation
display_name: Permit Research Consultation (sign code, jurisdiction-specific permitting support)
product_type:
  parent: services
  subtype: permit_research_consultation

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
  requirement: never
  conditions: Research / consultation; deliverable is a permit feasibility report.

customization_scope:
  custom_size: no
  custom_shape: no
  custom_finish: no
  custom_substrate: no
  pricing_implication: Per-jurisdiction research. Multi-jurisdiction rollout adds scope.
source_type: honblue_standard
confidence_score: 5
confidence_notes: |
  Pre-production consultation service to research sign code, permit requirements,
  illumination restrictions, historic-district overlays, and jurisdiction-specific
  signage regulations before committing to fabrication. Currently bundled into
  AEC and CIP projects; surfacing as standalone product because customers
  sometimes need permit research before they know if a project is feasible.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (sub-batch 20 seed services entry; SME review needed)

aliases:
  - permit research
  - permit consultation
  - sign code research
  - permitting support
  - permit feasibility
  - jurisdiction research
  - signage permit help

typical_use_contexts:
  - outdoor_permanent
  - wayfinding

typical_buyers:
  - AEC firm scoping signage for a new project
  - Customer planning exterior identification signage
  - Customer in a historic district or special zoning area
  - Customer with illuminated signage requiring permits

typical_industries:
  - aec
  - government
  - corporate
  - retail
  - financial-services
  - hospitality

appears_in_use_cases:
  - construction-launch-package
  - closeout-signage-package
  - brand-rollout

size_range:
  smallest: single jurisdiction, single sign type research
  largest: multi-jurisdiction multi-property rollout permit research

typical_lead_time_band: 1-3 weeks depending on jurisdiction responsiveness
typical_price_band: low-to-medium

certifications: []

legal_implications: []
value_props: []

division: lfg

typical_compositions:
  - name: Single-Jurisdiction Permit Research
    use_context: outdoor_permanent
    description: Research sign code, permit requirements, illumination rules, historic-district overlays for a single jurisdiction (Honolulu / Maui / Big Island / Kauai).
    production_mode: in_house
    outsource_partner:
    substrates: []
    workflows: []
    labor:
      - id: design-labor
        role: research (sign-system / permitting awareness)
    fulfillment:
      - id: will-call-oahu
        role: deliverable (permit feasibility report)
    durability_expectation: short
    complexity: simple
    certifications: []

  - name: Multi-Jurisdiction Rollout Permit Research
    use_context: outdoor_permanent
    description: Permit research across multiple Hawaii jurisdictions for a multi-location rollout; deliverable identifies per-location permit requirements and timelines.
    production_mode: in_house
    outsource_partner:
    substrates: []
    workflows: []
    labor:
      - id: design-labor
        role: research
    fulfillment:
      - id: will-call-oahu
        role: deliverable
    durability_expectation: short
    complexity: standard
    certifications: []
---

# Permit Research Consultation

## What it is [honblue_standard]

A pre-fabrication consultation service to research sign code, permitting requirements, illumination restrictions, historic-district overlays, and jurisdiction-specific signage regulations. Customer engages this BEFORE committing to fabrication so they know what's feasible, what permits are needed, what the timeline is.

HONBLUE provides permitting support as part of larger projects (mentioned in AEC, government, corporate ICPs). Surfacing as a standalone product because customers sometimes need the research BEFORE deciding to proceed with the larger project.

## Who buys this and why [honblue_standard]

- AEC firm scoping exterior signage for a new building (early-design-phase research)
- Customer planning illuminated exterior signage requiring permits
- Customer in a historic district or special overlay zone
- Multi-location customer needing to research permits across multiple Hawaii jurisdictions

## Buyer-facing FAQs

- "Can you research permits BEFORE we commit to production?" — Yes, that's the standalone scope.
- "Will you pull permits for us?" — Permit-pulling is typically customer responsibility; HONBLUE provides research and supports the customer's application.
- "How long does research take?" — 1-3 weeks depending on jurisdiction responsiveness; some jurisdictions have faster lookup than others.

## Related entries

- Labor: `design-labor` (research scope)
- Use cases: `construction-launch-package`, `closeout-signage-package`, `brand-rollout`
- Adjacent services: `ada-compliance-review`, `substrate-spec-consultation`
