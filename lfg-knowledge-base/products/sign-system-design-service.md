---
id: sign-system-design-service
display_name: Sign-System Design Service (wayfinding planning, ADA program design, sign family layout)
product_type:
  parent: services
  subtype: sign_system_design_service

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
  conditions: |
    Required for wayfinding design for unfamiliar facility; floor plan from customer often sufficient when available.

customization_scope:
  custom_size: no
  custom_shape: no
  custom_finish: no
  custom_substrate: no
  pricing_implication: Per-project pricing. ADA-aware design adds specialty depth.
source_type: honblue_standard
confidence_score: 5
confidence_notes: |
  Pre-production design service specifically for sign systems (wayfinding, ADA
  programs, multi-building sign families). Composes design-labor with sign-system
  / wayfinding / ADA-aware design discipline. Typically precedes wayfinding-system
  or ada-signage production.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (sub-batch 20 seed services entry; SME review needed)

aliases:
  - sign system design
  - wayfinding design
  - wayfinding planning
  - ada program design
  - sign program design
  - sign family layout
  - signage layout

typical_use_contexts:
  - wayfinding
  - regulated_ada

typical_buyers:
  - AEC firm specifying signage for a new building
  - Facility lead planning a wayfinding rollout
  - Hospitality / healthcare / education campus planner
  - Customer with built environment needing wayfinding-only design (no fabrication yet)

typical_industries:
  - aec
  - healthcare
  - hospitality
  - government
  - nonprofit-education
  - corporate

appears_in_use_cases:
  - closeout-signage-package
  - environment-refresh
  - brand-rollout

size_range:
  smallest: single-floor wayfinding plan
  largest: multi-building campus sign program with ADA program

typical_lead_time_band: 2-8 weeks depending on scope and approval cycles
typical_price_band: medium-to-high

certifications: []

legal_implications: []
value_props: []

division: lfg

typical_compositions:
  - name: Standard Wayfinding Plan
    use_context: wayfinding
    description: Floor plan-based wayfinding layout with sign family identification and placement; ADA-aware.
    production_mode: in_house
    outsource_partner:
    substrates: []
    workflows: []
    labor:
      - id: design-labor
        role: sign-system design
    fulfillment:
      - id: will-call-oahu
        role: deliverable (plan / spec document)
    durability_expectation: long
    complexity: standard
    certifications: []

  - name: Full ADA Program Design
    use_context: regulated_ada
    description: ADA-compliant sign program design for a full facility; tactile + Braille spec, mounting heights, code compliance documentation.
    production_mode: in_house
    outsource_partner:
    substrates: []
    workflows: []
    labor:
      - id: design-labor
        role: ADA program design (senior / specialist)
    fulfillment:
      - id: will-call-oahu
        role: deliverable
    durability_expectation: long
    complexity: complex
    certifications: []
---

# Sign-System Design Service

## What it is [honblue_standard]

Pre-production design for sign systems — wayfinding plans, ADA program design, multi-building sign family layouts. Different discipline from logo / brand design: requires ADA awareness, sign code knowledge, mounting/visibility constraints, and floor-plan-based planning.

## Who buys this and why [honblue_standard]

- AEC firm specifying signage as part of a building's design package
- Facility lead planning wayfinding rollout (sometimes ahead of fabrication contract)
- Multi-building campus planner (healthcare, education, hospitality)
- Customer who wants the design done by HONBLUE with fabrication decided separately

## Buyer-facing FAQs

- "Will the design be ADA-compliant?" — Yes, ADA-aware design is core to the service.
- "Can you design without us committing to production?" — Yes, design is standalone-saleable.
- "Will you provide the brand-standard sign documentation?" — Yes, included in full-scope deliverables.

## Related entries

- Labor: `design-labor`
- Use cases: `closeout-signage-package`, `environment-refresh`, `brand-rollout`
- Adjacent products: `wayfinding-system`, `ada-signage` (downstream production)
- Adjacent services: `logo-brand-design-service`, `permit-research-consultation`, `ada-compliance-review`
