---
id: TEMPLATE-INDUSTRY
display_name: TEMPLATE — Industry Display Name (ICP NN)
industry_type: TEMPLATE
icp_id: NN
seed_source: HONBLUE_ICPs_2026_04_30
last_aligned_with_icp: YYYY-MM-DD
source_type: honblue_standard
confidence_score: 7
confidence_notes: |
  Industry entries are backfilled from the HONBLUE ICP cheat sheets and evolve
  with operational practice. The ICPs are marketing-positioning sources;
  industry entries here are the OPERATIONAL reference used by intake, sales
  triage, and SOPs. After the initial seed, industry entries and ICPs are
  ALLOWED to diverge — they answer different questions for different audiences.
  Track `last_aligned_with_icp` to know when this was last reconciled against
  the canonical ICP cheat sheet.
status: draft
last_verified: YYYY-MM-DD
last_verified_by: Henry (Phase 1A draft from ICP backfill)

aliases:
  - customer-language variations
  - vendor jargon
  - common abbreviations

scale_description: |
  One-line description of who's in this industry segment.

primary_decision_makers:
  - Role 1 (context)
  - Role 2 (context)
  - Role 3 (context)

trigger_moments:
  - When to call this segment, trigger 1
  - When to call this segment, trigger 2
  - When to call this segment, trigger 3

typical_use_cases:
  - id-of-use-case-1
  - id-of-use-case-2

typical_products:
  - id-of-product-1
  - id-of-product-2

key_pricing_program:
  - key_accounts
  - honblue_for_good

division: lfg

# ===== Legal implications =====
# Names of T&C clauses this industry's operational reality implies. Populated by SME/legal review.
# Industry-level examples: regulated-facility-clearance-clause (government/military), HIPAA-adjacent-disclaimer
#   (healthcare), brand-standard-compliance-clause (luxury hospitality), procurement-terms-passthrough
#   (government), nonprofit-tax-status-handling (nonprofit-education), publicity-release-required
legal_implications: []

# ===== Value propositions =====
# Sales/marketing-facing competitive position, scoped to this industry.
# Standard axes:
#   - vs_mainland_psp     — vs mainland print service providers
#   - vs_local_competitor — vs other Hawaii LFG / sign shops
#   - vs_diy_or_inhouse   — vs customer's in-house facilities team or DIY
value_props: []
# Example shape:
#   - axis: vs_local_competitor
#     claim: "Statewide consistency across O'ahu + Maui + neighbor islands"
#     proof_points: [marriott-waikiki-complex, royal-hawaiian]
#     source_type: honblue_standard
---

# Industry Display Name (ICP NN)

## What this segment is [honblue_standard]

One-paragraph operational framing of who's in this industry segment. Drawn from the ICP "scale" and "lead opener" but adapted for ops use rather than marketing positioning.

## When to call this segment [honblue_standard]

Trigger moments paraphrased from the ICP. These are the operational signals that mean "this customer fits this industry, route accordingly."

## Who the buyer is [honblue_standard]

Decision-maker roles, what they care about, what they have authority to approve.

## What they typically buy [honblue_standard]

Product mix observed across this segment. Cross-references to product entries. Note industry-specific composition tendencies (e.g., healthcare wallcovering defaults to antimicrobial, hospitality wallcovering favors premium non-woven).

## Use cases that fire in this industry [honblue_standard]

Cross-references to use case entries that recur in this industry, with brief context on when each one applies.

## Gotchas and industry-specific context [honblue_standard]

Operational items that change how HONBLUE approaches work for this industry: regulatory framework, brand standards expected, certification requirements, customer-side coordination patterns, common scope-edge confusions.

## Pricing program fit [honblue_standard]

Which HONBLUE pricing programs typically apply (Key Accounts tiers, HONBLUE for Good, neither). Eligibility patterns.

## One-liners that resonate

Selected quotes from the ICP cheat sheet, preserved for sales reference. Internal use.

## Source ICP

Reference back to the canonical ICP cheat sheet PDF: `HONBLUE_ICP_Cheat_Sheet_NN_industryname.pdf`. Marketing owns the ICP; ops owns this entry.

## Notes and history

Why this entry exists in its current form, when it was seeded, when last reconciled with the source ICP.

**Action items:**

1. SME items to verify against actual HONBLUE practice for this industry.
