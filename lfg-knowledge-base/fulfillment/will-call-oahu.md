---
id: will-call-oahu
display_name: Will Call - Customer Pickup at HONBLUE O'ahu
fulfillment_mode: will_call
source_type: honblue_standard
confidence_score: 5
confidence_notes: |
  Will-call is operationally specific to HONBLUE's facility, customer service workflow, and
  pickup hours. Content drafted from general LFG-industry practice for shop-pickup workflows,
  but accuracy of HONBLUE-specific details (pickup hours, customer notification process,
  packaging standards, special handling for fragile/rigid output) depends on dispatch and
  customer service SME review.
  Lower confidence (5) than substrate or print workflow entries because honblue_standard
  content dominates and SME input is unverified at first-pass.
  GAPS that need verification:
  (1) HONBLUE will-call pickup hours and any after-hours or appointment options
  (2) HONBLUE customer notification process (call, email, text) when work is ready
  (3) HONBLUE packaging standards for will-call pickup (rolled? tubed? boxed?)
  (4) HONBLUE handling for unusually large or fragile output requiring special transport
  (5) HONBLUE policy on customer storage if pickup is delayed past readiness
  (6) HONBLUE handling for customer-side pickup vehicle limitations (small cars vs. trucks)
  RECOMMEND: dispatch / customer service SME review for the honblue_standard layer.
status: draft
last_verified: 2026-05-27
last_verified_by: Henry (Phase 1A draft — placeholder content pending dispatch SME review)

service_area:
  - O'ahu (HONBLUE facility location)

typical_lead_time_band:
  rush: same-day pickup when work is complete; capacity-permitting
  standard: scheduled pickup once production complete; typical 1-3 business days from order
  scheduled: pickup aligned to customer's project timeline

typical_cost_band: low                            # no incremental cost; customer absorbs transport
size_constraints:
  max_length: customer vehicle dependent — HONBLUE staff loads with customer assistance
  max_width: 60in rolls fit most customer vehicles; some larger output may not
  max_weight: customer responsibility — HONBLUE staff helps load reasonable weight

typical_applications:
  - vehicle-decal
  - banner-vinyl
  - banner-fabric
  - banner-mesh
  - flat-sign  # small to medium rigid signage suitable for customer pickup
  - pop-retail  # small-format POP / retail signage

risk_level: low
insurance_handling: customer takes possession at pickup; HONBLUE liability ends at handoff
preferred_partners: customer-self-transport
division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []
---

# Will Call - Customer Pickup at HONBLUE O'ahu

## What it is [honblue_standard]

Customer-self-pickup of finished work from HONBLUE's facility. The customer or their designated representative collects the finished output at HONBLUE's facility and transports it themselves. This is the simplest and lowest-cost fulfillment mode in the catalog, but only suitable for customers with the vehicle capacity and willingness to handle their own transport.

## When to use it [honblue_standard]

The right fulfillment mode when:

- Customer is on O'ahu and has a vehicle capable of carrying the output
- Output is small enough to fit in a standard customer vehicle (banners, decals, small rigid signs, single-vehicle wraps before install)
- Customer prefers self-pickup for cost or scheduling reasons
- Customer is installing the work themselves (DIY install, third-party install, in-house customer install crew)
- Rush turnaround where customer transport is faster than scheduled delivery

## When not to use it [honblue_standard]

- Customer is on a neighbor island (use `neighbor-island-freight`)
- Output is too large for typical customer vehicle (use `install-fulfillment-oahu` or `local-fulfillment-oahu`)
- Customer expects HONBLUE-managed transport as part of the deal
- Work includes on-site install (use `install-fulfillment-oahu` — crew brings work to install site)
- Time-sensitive multi-piece projects where customer-side transport coordination would slow the project

## Process and sequence [honblue_standard]

*(SME-review layer — dispatch / customer service to populate specifics.)*

Industry-standard will-call workflow:

1. **Production complete** — work moves to will-call staging area
2. **Customer notification** — HONBLUE notifies customer that work is ready for pickup; communication method varies (call, email, text)
3. **Customer arrival and verification** — customer arrives during pickup hours; identifies order, signs for receipt
4. **Output verification** — HONBLUE staff and customer jointly verify output matches order
5. **Loading** — HONBLUE staff assists with loading; customer takes responsibility once loaded
6. **Handoff documentation** — receipt signed; warranty registration if applicable; care instructions provided

HONBLUE-specific procedures (pickup hours, customer notification standard, loading assistance protocol, handoff documentation) to be documented during dispatch SME review.

## Lead time and scheduling [honblue_standard]

*(SME-review layer.)*

General will-call scheduling considerations:

- **Standard turnaround**: pickup available once production complete; typical 1-3 business days from order acceptance for standard work
- **Rush option**: same-day pickup possible when production completes within the day; capacity-permitting
- **Scheduled pickup**: customer can specify pickup date if they need to coordinate with their downstream plans

HONBLUE-specific lead time bands by job type to be documented.

## Constraints and limits [honblue_standard]

*(SME-review layer.)*

General will-call constraints:

- **Vehicle capacity**: customer pickup is constrained by what their vehicle can carry. 60-inch rolls fit in most pickup trucks and large SUVs but not in sedans. Large rigid signs (4x8 panels and larger) typically require pickup truck or trailer.
- **Loading help**: HONBLUE staff assists with loading; customer should be prepared to help on heavier items
- **Time-of-day**: pickup during HONBLUE business hours; after-hours pickup typically not available without prior arrangement
- **Pickup window**: customers should pick up within a reasonable window of notification; long-delayed pickups may take floor space

HONBLUE-specific constraint details to be documented.

## Cost structure [honblue_standard]

No incremental delivery charge for will-call. Cost is absorbed by HONBLUE as part of standard production; customer bears their own transport cost.

This is the lowest-cost delivery option in the catalog. Customer cost difference between will-call and other fulfillment modes is the value comparison reps should be aware of when presenting options.

## Risk and failure modes [industry_standard + honblue_standard]

Industry-standard will-call risk profile:

- **Damage during customer transport**: customer's responsibility once loaded; HONBLUE's responsibility ends at handoff
- **Customer fails to pick up**: storage burden falls on HONBLUE; long-uncollected work occupies space
- **Wrong item picked up or pickup verification mistake**: rare but possible; mitigated by order verification at pickup
- **Customer transport mishap**: customer's responsibility; HONBLUE has no liability post-handoff

HONBLUE-specific failure mode handling (storage policy, abandoned-work policy, transport-mishap customer service) to be documented during dispatch SME review.

## Hawaii-specific notes [honblue_standard]

*(SME-review layer.)*

Will-call is the simplest Hawaii fulfillment mode — no inter-island freight, no install coordination. The only Hawaii-specific consideration is customer vehicle capacity, which varies more in Hawaii than mainland metros (compact-car ownership is more common in Honolulu's urban areas than in mainland suburban markets).

HONBLUE-specific Hawaii context:

- Whether HONBLUE will-call pickup hours align with Hawaii business hours (HST timezone reality matters for mainland customers coordinating)
- Whether HONBLUE has after-hours pickup options for commercial customers with restricted access during business hours
- Any island-specific cultural or scheduling considerations (kamaʻāina customer relationships, kuleana to local customers)

## Related entries

- Applications using this delivery:
  - `vehicle-decal` — partial-wrap and spot graphics often picked up before customer/third-party install
  - `banner-vinyl`, `banner-fabric`, `banner-mesh` — banners commonly picked up for customer-side install
  - `flat-sign` — small rigid signage picked up for customer-side install
  - `pop-retail` — point-of-purchase materials picked up for customer-side deployment
- Substitute fulfillment modes:
  - `local-fulfillment-oahu` — when HONBLUE delivers but customer or third party installs (not yet drafted)
  - `install-fulfillment-oahu` — when HONBLUE crew brings work to install site as part of install labor

## Notes and history

Will-call is the original fulfillment mode in any LFG shop — it predates HONBLUE-managed delivery and remains useful for customers who prefer it. The decision between will-call and other fulfillment modes is almost always customer-driven; will-call should be offered as a cost-savings option for customers with appropriate vehicle capacity.

**Action items before this entry supports customer-facing operations:**

1. Document HONBLUE will-call pickup hours and after-hours options
2. Document HONBLUE customer notification process when work is ready
3. Document HONBLUE packaging standards for will-call pickup
4. Document HONBLUE handling for unusually large or fragile output
5. Docume