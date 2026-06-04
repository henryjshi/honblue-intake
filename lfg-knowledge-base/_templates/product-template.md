---
# ===== Required fields (★) =====
id: ★ slug-form-name
display_name: ★ Product Display Name
product_type:                                 # two-level taxonomy from product_type enum
  parent: ★ parent_category                       # e.g., rigid_signs, banners, ada_and_wayfinding, services
  subtype: ★ subtype                              # e.g., yard_sign, banner_vinyl, lamination_service
source_type: ★ source                             # manufacturer_stated / industry_standard / honblue_standard
confidence_score: ★ N                             # 1-10, see vocabularies for rubric
confidence_notes:                                 # brief explanation: what sources accessed, gaps, what needs SME verification
status: ★ draft
last_verified: ★ YYYY-MM-DD
last_verified_by: ★ Name

# ===== Product intake fields (sub-batch 25) =====
# Four fields surface intake-routing data the rep / intake UI / estimator needs.
# See _vocabularies.md "Product intake fields" for the full schema.

eligible_substrates:           # flat list of dicts with tier tag
  - id: substrate-id
    tier: budget               # budget / standard / premium / specialty
    use_context: indoor_temporary  # from use_context enum
    notes: "One-line tradeoff / positioning"

size_constraints:
  max_unsemmed_in: ""          # before seaming required (e.g., "54 x 250" for HP Latex roll print)
  seaming_required_above: ""   # what triggers seaming (e.g., "54_width")
  max_practical_in: ""         # multi-panel assembly upper bound (e.g., "120 x 500")
  oversize_handling: |
    What happens for jobs exceeding the limits above.

site_survey:
  requirement: never           # never / conditional / always
  conditions: |
    (When conditional) — what triggers site visit; what doesn't.

customization_scope:
  custom_size: yes             # yes / no / limited
  custom_shape: yes            # yes / no / limited
  custom_finish: yes           # yes / no / limited
  custom_substrate: limited    # yes / no / limited
  pricing_implication: |
    How customization affects pricing.

# ===== Production posture (sub-batch 24) =====
# Product-entry-level summary of HONBLUE's in-house vs. outsource posture for this product.
# Composition-level production_mode (inside typical_compositions[].production_mode) is the
# operational source of truth per recipe; this field gives the portfolio-roll-up answer.
#
# default_production_mode: enum
#   - in_house     — HONBLUE produces end-to-end (most LFG core products)
#   - outsourced   — HONBLUE sources end-to-end; reseller / broker margin model
#   - hybrid       — Mixed model; HONBLUE does some scope + partner does some scope
#
# default_outsource_partners: array of partner names / IDs. Empty when in_house.
#   Multiple partners are common (different specialties, capacity overflow, supplier alternatives).
default_production_mode: in_house
default_outsource_partners: []

# ===== Master / specialization (optional) =====
# Within each L1 parent, products fall into one of three roles. Most products are
# standalone (set neither flag). Masters and specializations have explicit relationships.
#
# - Master product (substrate-and-workflow-centered, handles "any X" intake):
#     master_product: true
#     specialization_of:            # leave empty for masters
#
# - Specialization (use-case-tuned, inherits master defaults):
#     master_product: false
#     specialization_of: <master-id>   # e.g., rigid-board-print, custom-sticker
#
# - Standalone (most products):
#     master_product: false
#     specialization_of:
#
# See _vocabularies.md "Master / specialization pattern" for the full discipline.
master_product: false
specialization_of:

# ===== Optional structured fields =====
aliases:                                          # alternative names that map to this entry (customer language, vendor jargon, common abbreviations); see _vocabularies.md "Aliases and canonical naming"
  - 
typical_use_contexts:                             # from use_context enum
  - 
typical_buyers:                                   # buyer roles
  - 
typical_industries:                               # which industries commission this most
  - 
size_range:                                       # rough scope
  smallest: 
  largest: 
typical_lead_time_band: 
typical_price_band: medium                        # low / medium / high relative to other products
certifications:                                   # from certifications enum; applicable cert programs
  - 
division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Each item points to an entry in _terms/ (parallel folder, future) that owns the actual clause language.
# Example values: surface-condition-disclaimer, removability-disclaimer, color-match-tolerance,
#   mcs-substitution-disclosure, weather-window-clause, permit-responsibility, ada-compliance-disclaimer,
#   electrical-scope-split, structural-engineering-disclaimer, customer-art-ip-indemnification
legal_implications: []

# ===== Value propositions =====
# Sales/marketing-facing competitive position. Structured by competitive axis so reps have named
# ammunition for specific buyer comparisons. Empty axes are fine — they signal "no answer yet"
# which is itself useful. Populated by sales lead / marketing during SME review.
# Standard axes:
#   - vs_mainland_psp     — vs mainland print service providers shipping into Hawaii
#   - vs_local_competitor — vs other Hawaii LFG / sign shops
#   - vs_diy_or_inhouse   — vs customer doing it themselves or using in-house facilities team
value_props: []
# Example shape (populate during SME / sales review):
#   - axis: vs_mainland_psp
#     claim: "Local production + local install + local warranty in one shop"
#     proof_points: [marriott-waikiki, royal-hawaiian]  # account IDs or short references
#     source_type: honblue_standard

# ===== Typical compositions — the recipes =====
# Each composition is a named recipe keyed by use context.
# A single product may have multiple compositions.

typical_compositions:
  - name: Composition Name (e.g., "Standard Full Vehicle Wrap")
    use_context: outdoor_permanent
    description: One-line summary of what makes this recipe right for this context
    production_mode: in_house                     # in_house / outsourced / hybrid
    outsource_partner:                            # only if outsourced or hybrid; e.g., orbus, ws_display, testrite
    substrates:
      - id: substrate-id
        role: print_film
      - id: laminate-id
        role: overlaminate
    workflows:
      - id: workflow-id
        role: print
    labor:
      - id: labor-id
    fulfillment:
      - id: delivery-id
    durability_expectation: long
    complexity: standard
    certifications:                               # which certifications apply when composed this way
      - 

  - name: (second composition if applicable)
    use_context: 
    description: 
    production_mode: 
    outsource_partner: 
    substrates: []
    workflows: []
    labor: []
    delivery: []
    durability_expectation: 
    complexity: 
    certifications: []
---

# Display Name

## What it is [source_type]

(2-3 sentences. What this product is in buyer terms. What problem it solves. Who buys it.)

## Who buys this and why [industry_standard]

(Buyer roles, decision-maker profile, what they're trying to accomplish. Buyer-need-forward, not capability-forward.)

## Use contexts [industry_standard]

(The range of situations where this product appears. Reference the typical_compositions block for the recipes per context.)

## Composition decision logic [industry_standard + honblue_standard]

(How to choose between the typical_compositions above. What signal tells the rep "this is the long-term outdoor composition" vs. "this is the short-term event composition." Industry-standard logic from the start; HONBLUE-specific decision factors added in SME review.)

## Industry-standard composition [industry_standard]

(The consensus recipe for this product across the LFG industry. Substrates, workflows, labor sequence as a typical shop would build it. The starting-point reference.)

## What HONBLUE does well on this [honblue_standard]

*(SME-review layer — populated when Stan / Dave / sales lead reviews.)*

(Where we're strong on this product. Equipment fit, install crew capability, in-house finishing, speed-to-market.)

## What's harder for us / limits [honblue_standard]

*(SME-review layer.)*

(Where we struggle or are constrained. Size limits, color matching constraints, lead time floors.)

## Hawaii context [industry_standard + honblue_standard]

(Why this product looks different here than mainland. Neighbor island logistics impact. Salt/UV impact. Local buyer expectations.)

## Common upsell / cross-sell [industry_standard]

(What naturally accompanies this product. Adjacent products, recurring refresh cycles.)

## Buyer-facing FAQs [industry_standard + honblue_standard]

(Questions buyers actually ask. Lifespan, install, maintenance, removal, color matching, lead time. These feed collateral and chatbot directly. 3-6 entries.)

## Related entries

- Substrates commonly used: (ids — see compositions above for which recipes)
- Workflows commonly used: (ids)
- Labor commonly used: (ids)
- Fulfillment commonly used: (ids)
- Related products: (ids — adjacent things buyers often need)

## Notes and history

(Industry shifts on this product, vendor changes, post-mortem notes from notable jobs.)
