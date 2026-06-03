---
id: TEMPLATE-USE-CASE
display_name: TEMPLATE — Use Case Display Name
use_case_type:
  parent: parent_category_id
  subtype: subtype_id
  subtype_variant: optional_l3_variant_id   # L3 optional; omit if not needed
source_type: honblue_standard
confidence_score: 6
confidence_notes: |
  Use case entries describe the buying *occasion* — a project, program, event,
  or cycle that drives a customer to buy multiple products in coordination.
  Use cases reference products (in `products/`) and industries (in `industries/`)
  but do not duplicate their content. Gotchas captured here are specific to the
  USE CASE; product-level and industry-level gotchas live in those entries.
status: draft
last_verified: YYYY-MM-DD
last_verified_by: Henry (Phase 1A draft)

aliases:
  - customer-language variations
  - alternate names sales reps use

scope: project | recurring_program | one_time | event   # the nature of the buying occasion
typical_duration: |
  Time range for the use case (buildout duration, in-service duration, recurring cadence).

typical_industries:
  - industry_id_1
  - industry_id_2

typical_buyers:
  - Role 1 (industry context)
  - Role 2 (industry context)

trigger_moments:
  - What signal fires this use case
  - Another trigger

typical_products:
  - product_id_1
  - product_id_2

related_use_cases:
  - other_use_case_id_with_overlap

division: lfg

# ===== Legal implications =====
# Names of T&C clauses this use case's operational reality implies. Populated by SME/legal review.
# Use-case-level examples: event-date-fixed-clause (specialty events), unveiling-window-clause
#   (donor walls / capital campaigns), donor-list-reconciliation-responsibility, campaign-confidentiality,
#   change-order-process (multi-product bundles), publicity-release-required
legal_implications: []

# ===== Value propositions =====
# Sales/marketing-facing competitive position, scoped to this buying occasion.
# Standard axes:
#   - vs_mainland_psp     — vs mainland print service providers
#   - vs_local_competitor — vs other Hawaii LFG / sign shops
#   - vs_diy_or_inhouse   — vs customer doing it themselves or using in-house facilities team
value_props: []
# Example shape:
#   - axis: vs_local_competitor
#     claim: "Multi-material in-house fabrication (letters + panel + illumination) — no sub coordination"
#     proof_points: []
#     source_type: honblue_standard
---

# Use Case Display Name

## What this use case is [honblue_standard]

One-paragraph framing of the buying occasion. What the customer is trying to accomplish. Why this is a distinct use case rather than a product.

## When this fires [honblue_standard]

The triggers that mean "this customer is in this use case." Often phrased as customer-side events: a developer announcing a presale, a hospital closing a capital campaign, an organization booking a gala venue.

## The bundle of products [honblue_standard]

How products come together to deliver this use case. Each product cross-referenced. Note which are typically required vs. optional. Note any industry-specific composition tendencies.

## Sequencing and timeline [honblue_standard]

Order of operations across products. What gets specified first, what depends on what, where the typical bottlenecks are. The intake assistant uses this to ask the right questions in the right order.

## Buyers and decision flow [honblue_standard]

Who has authority. Where the budget sits. Common decision-maker patterns in this use case (e.g., capital campaign donor walls involve development director + named donor + facility lead).

## Use-case-specific gotchas [honblue_standard]

Items that catch crews and reps off-guard specifically in this use case. Not product-level gotchas (those live on the product entries). Examples: rendering color drift across print runs for sales centers, capital campaign date dependency for donor walls, customer-side furniture coordination for event backdrops.

## Pricing and scoping pattern [honblue_standard]

How HONBLUE typically prices and scopes this use case. Multi-product bundling logic. Common scope-edge confusions.

## Related use cases

Other use cases that overlap, follow, or precede this one in a customer's lifecycle.

## Notes and history

When this entry was created, what triggered it, what's still open.

**Action items:**

1. SME items to verify.
