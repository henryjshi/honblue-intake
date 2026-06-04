---
id: install-fulfillment-oahu
display_name: Install Delivery - O'ahu (Crew brings work to install site)
fulfillment_mode: install_fulfillment
source_type: honblue_standard
confidence_score: 5
confidence_notes: |
  Install delivery is operationally specific to HONBLUE's facility, crew vehicles, and
  scheduling workflow. Content drafted from general LFG-industry practice for bundled
  install-fulfillment workflows, but accuracy of HONBLUE-specific details (crew vehicle
  capacity, customer-site coordination protocol, site-distance handling) depends on
  dispatch and install lead SME review.
  Lower confidence (5) than substrate or print workflow entries because honblue_standard
  content dominates and SME input is unverified at first-pass.
  GAPS that need verification:
  (1) HONBLUE install vehicle capacity and configuration (cargo van? box truck? trailer?)
  (2) HONBLUE customer-site arrival window communication standard (1-hour? 2-hour? day-of?)
  (3) HONBLUE handling for jobs requiring pre-staging at customer site
  (4) HONBLUE policy on neighbor-island install delivery (does crew travel? subcontract?)
  (5) Customer-site access challenges typically encountered (gated facilities, restricted hours)
  RECOMMEND: dispatch and install lead SME review for the honblue_standard layer.
status: draft
last_verified: 2026-05-27
last_verified_by: Henry (Phase 1A revised draft — needs dispatch / install lead review)

service_area:
  - O'ahu island-wide

typical_lead_time_band:
  rush: same-day for emergencies, capacity permitting
  standard: scheduled with install crew availability, typically 3-10 business days
  scheduled: aligned to multi-vehicle fleet rollout schedules or multi-piece project timelines

typical_cost_band: low                            # bundled into install labor; not separately quoted
size_constraints:
  max_length: limited by install vehicle capacity
  max_width: 60in rolls fit standard
  max_weight: 2-person carry threshold; larger goes on separate freight or pre-staged

typical_applications:
  - fleet-wrap
  - wall-graphic
  - window-graphic
  - flat-sign
  - dimensional-letters
  - ada-signage

risk_level: low
insurance_handling: covered under HONBLUE general liability; install warranty separate
preferred_partners: in-house crew
division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []
---

# Install Delivery - O'ahu (Crew brings work to install site)

## What it is [honblue_standard]

The install crew brings the finished printed and finished work directly to the customer site as part of the install labor. No separate delivery step or third-party carrier involved. This is the default fulfillment mode for any work that includes on-site install — wraps, large wall graphics, architectural signage, fleet work.

The delivery is implicit in the install booking: when install labor is scheduled, the work arrives with the crew on install day. No separate scheduling, cost, or coordination required from the customer's side.

## When to use it [honblue_standard]

- Any job that includes on-site install labor
- Work where the customer would otherwise need to coordinate pickup and transport
- Fleet work where vehicles are staged at customer location and HONBLUE crew comes to them
- Wall graphic work in commercial interiors where HONBLUE handles install
- Window graphic install at storefront or commercial location

## When not to use it [honblue_standard]

- Customer-pickup work (use `will-call-oahu`)
- Work that ships to customer for self-install or third-party install (use appropriate freight delivery)
- Neighbor-island install (use `neighbor-island-freight` plus travel labor; HONBLUE-specific neighbor-island install workflow to be documented)
- Mainland work (use mainland freight — not yet drafted)

## Process and sequence [honblue_standard]

*(SME-review layer — dispatch and install lead to populate specifics.)*

Industry-standard install-fulfillment workflow:

1. **Production complete** — work staged in install bay or pickup area
2. **Install-day prep** — install crew loads work as part of install kit
3. **Crew transport to customer site** — typically same truck or vehicle as the install kit
4. **On-site arrival** — within scheduled window communicated to customer
5. **Direct to install** — work goes from truck to install without intermediate warehousing
6. **Crew completes install** — see `vehicle-wrap-install-full-2-person` or `wall-window-graphic-install` for install labor specifics
7. **Empty packaging and removed material returned to HONBLUE** — on the same vehicle, no separate trip

HONBLUE-specific procedures (load-out checklist, customer-site arrival communication, packaging handling) to be documented during SME review.

## Lead time and scheduling [honblue_standard]

Lead time is gated by install crew availability, not delivery logistics. The crew schedule sets when the work arrives on-site; once install is booked, delivery is implicit in that booking.

Day-of: crew typically arrives at customer site within a 1-2 hour window communicated the day before. (HONBLUE-specific communication standard — arrival window, contact protocol — to be confirmed in SME review.)

## Constraints and limits [honblue_standard]

Constrained by what the install crew vehicle can carry:

- For most full-vehicle wraps, the rolled and laminated wrap, install kit, and crew fit in a single vehicle
- For very large jobs (full bus wraps, complex architectural signage with multiple substrate types), a second vehicle or pre-staging delivery may be required
- For multi-piece commercial interior installs (wall + window + signage), staging may require separate trips or larger vehicle

HONBLUE-specific install vehicle capacity and configuration to be documented during SME review.

## Cost structure [honblue_standard]

Bundled into install labor. Not separately quoted in standard jobs. Site-distance considerations (windward, North Shore, west side) factor into install labor time, not delivery cost.

This is operationally invisible to the customer — they see install labor cost, not a separate delivery line.

## Risk and failure modes [industry_standard + honblue_standard]

Lowest-risk fulfillment mode in the catalog — single touch from production to install, no third-party handling, work never leaves HONBLUE control until it's adhered to the customer's surface. This is standard across LFG shops that operate their own install crews and is one of the structural advantages of an in-house-install model vs. mainland PSPs that ship work for third-party install.

Failure modes:

- **Weather** — already factored into install scheduling; rain or high trade winds will delay both delivery and install simultaneously, but the customer sees one delay not two
- **Customer-site access** — gated facilities, restricted hours, parking restrictions — surfaced at scoping; HONBLUE-specific recurring access challenges to be documented
- **Vehicle breakdown** — extremely rare; mitigated by crew vehicle maintenance
- **Wrong work loaded** — production handoff verification at load-out

## Hawaii-specific notes [honblue_standard]

This fulfillment mode is uniquely valuable in Hawaii because the alternatives are worse than mainland equivalents. Mainland-style "we'll ship it to you and you find an installer" doesn't work here at the same quality bar — mainland-shipped wraps arrive after multi-day transit with potential damage, install windows are weather-dependent in ways mainland installers don't anticipate, and post-install warranty support across the Pacific is impractical.

Local production + local install + local warranty support is a meaningfully different product than what mainland PSPs can offer. Install delivery is a key part of the value structure that justifies HONBLUE pricing vs. mainland alternatives.

HONBLUE-specific Hawaii context to be documented:

- Common customer-site access patterns by industry (hotels, hospitals, military, port facilities)
- Trade-wind and weather-window considerations for outdoor installs
- Distance variation across O'ahu (Honolulu vs. North Shore vs. windward vs. west side) and any cost or time implications

## Related entries

- Applications using this delivery:
  - `fleet-wrap` — primary application
  - `wall-graphic` — wall install delivery
  - `window-graphic` — window install delivery
  - `flat-sign` — rigid signage install
  - `dimensional-letters` — fabricated signage install
  - `ada-signage` — ADA-compliant signage install
- Substitute fulfillment modes:
  - `will-call-oahu` — when customer self-installs or arranges own pickup
  - `local-fulfillment-oahu` — when HONBLUE delivers but customer or third party installs (not yet drafted)
  - `neighbor-island-freight` — when install is on neighbor island

## Notes and history

The bundled install-fulfillment model is a structural feature of LFG shops with in-house install crews. The decision to NOT separate it into a customer-facing line item is deliberate — it presents to the customer as "install" not "install + delivery," which is simpler and more honest about how the cost actually works.

For sales conversations, this is the answer to "do you deliver?" for any install-inclusive work: yes, delivery is included with install at no separate cost.

**Action items before this entry supports customer-facing operations:**

1. Document HONBLUE install vehicle capacity and configuration
2. Document HONBLUE customer-site arrival window communication standard
3. Document HONBLUE handling for jobs requiring pre-staging
4. Document HONBLUE neighbor-island install delivery policy
5. Document HONBLUE common customer-site access challenges and handling
6. Document HONBLUE site-distance considerations (Honolulu vs. neighbor parts of O'ahu)
