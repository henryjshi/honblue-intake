---
id: neighbor-island-freight
display_name: Neighbor Island Freight (Maui, Big Island, Kaua'i, Moloka'i, Lana'i)
fulfillment_mode: neighbor_island_freight
source_type: industry_standard
confidence_score: 6
confidence_notes: |
  Sourced from publicly accessible Hawaii inter-island freight carrier documentation: Young
  Brothers Hawaii (htbyb.com), Aloha Air Cargo, and Pasha Hawaii. General freight workflow
  and carrier service patterns confirmed; HONBLUE-specific carrier preferences, pricing
  arrangements, and customer-handoff patterns require dispatch SME review.
  Important 2024-2025 context: Young Brothers requested LCL rate increase of 35% in late 2024
  (per Kauai Now / Maui Now coverage), which affects 2025 inter-island freight cost planning.
  HONBLUE pricing of neighbor-island delivery should account for this.
  GAPS that need verification:
  (1) HONBLUE's carrier preference (Young Brothers default? air cargo for time-sensitive?)
  (2) HONBLUE's standard packaging for ocean freight (rolled, tubed, crated, palletized?)
  (3) HONBLUE customer service handoff at destination (customer pickup at port? door delivery?)
  (4) HONBLUE policy on neighbor-island install delivery (does crew travel + ship work? subcontract?)
  (5) HONBLUE-specific carrier account terms and pricing
  (6) Typical lead times for HONBLUE-shipped freight to each island (Maui, Big Island, Kauai)
  (7) HONBLUE handling of damaged-in-transit claims with carriers
  RECOMMEND: dispatch SME review for carrier preferences, packaging standards, and customer handoff.

status: draft
last_verified: 2026-05-27
last_verified_by: Henry (Phase 1A draft from Hawaii inter-island freight carrier documentation)

service_area:
  - Maui (Kahului port + Lahaina area)
  - Big Island / Hawai'i (Hilo + Kawaihae ports)
  - Kaua'i (Nawiliwili port)
  - Moloka'i (Kaunakakai port)
  - Lana'i (Manele port)

typical_lead_time_band:
  rush: air cargo same-day or next-day (Aloha Air Cargo); higher cost
  standard: Young Brothers ocean freight typically 1-4 business days depending on island and sailing schedule
  scheduled: aligned to project install date; pre-stage at destination island

typical_cost_band: medium                         # significantly higher than O'ahu local but lower than mainland freight
size_constraints:
  max_length: Young Brothers LCL handles palletized and unpalletized; containers available for larger
  max_width: rolled output (60in rolls) fits standard LCL; rigid signage may require palletization or crating
  max_weight: LCL by weight tier; container freight for heavy or bulky

typical_applications:
  - fleet-wrap (when fleet vehicles are on neighbor island)
  - wall-graphic (neighbor-island commercial install)
  - window-graphic
  - flat-sign
  - banner-vinyl
  - banner-fabric
  - banner-mesh

risk_level: medium
insurance_handling: carrier-side insurance per shipment terms; HONBLUE policy on supplemental coverage TBD
preferred_partners:
  - young_brothers (ocean freight, primary)
  - aloha_air_cargo (air freight, time-sensitive)
  - pasha (additional ocean option)

division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []
---

# Neighbor Island Freight (Maui, Big Island, Kaua'i, Moloka'i, Lana'i)

## What it is [industry_standard]

The fulfillment mode for moving finished work from HONBLUE's O'ahu facility to a neighbor island for customer pickup, third-party install, or HONBLUE crew install. Inter-island freight in Hawaii is dominated by two carrier types: ocean freight via barge service (Young Brothers, Pasha) and air freight (Aloha Air Cargo plus other air carriers).

The carrier choice is typically driven by urgency vs. cost: ocean is cheaper and slower (1-4 business days), air is faster and more expensive (same-day to next-day). For most LFG work, ocean freight is the default; air freight is reserved for time-sensitive or compact-but-urgent shipments.

## When to use it [industry_standard]

The right fulfillment mode when:

- Customer is on a neighbor island (Maui, Big Island, Kaua'i, Moloka'i, Lana'i)
- Output is being shipped for customer-side pickup, third-party install, or HONBLUE crew install on the destination island
- Travel time can be accommodated in the project timeline
- Output is appropriately packaged for ocean or air freight transit

## When not to use it [industry_standard]

- Customer is on O'ahu (use `will-call-oahu`, `local-fulfillment-oahu`, or `install-fulfillment-oahu`)
- Output is being shipped to mainland (use mainland freight — not yet drafted)
- Project requires same-day install on a neighbor island with crew also originating from O'ahu (logistics complexity may favor sourcing local install partner)

## Process and sequence [honblue_standard]

*(SME-review layer — dispatch SME to populate specifics.)*

Industry-standard inter-island freight workflow:

1. **Production complete and prepped for shipping** — work packaged per carrier requirements (rolled in tube, palletized, crated as appropriate)
2. **Booking and labeling** — book LCL shipment with carrier (Young Brothers, Aloha Air Cargo, etc.); generate shipping label, bill of lading
3. **Pickup or drop-off** — work delivered to carrier facility on O'ahu (carrier pickup from HONBLUE OR HONBLUE drives to carrier dock)
4. **Transit** — ocean freight 1-4 business days depending on island and sailing schedule; air freight same-day to next-day
5. **Destination handoff** — work picked up at destination port/airport by customer, customer's agent, or HONBLUE neighbor-island install partner
6. **Confirmation** — delivery confirmation; damage claim handling if applicable

HONBLUE-specific procedures (packaging standards, carrier preferences, destination handoff workflow, claim handling) to be documented during dispatch SME review.

## Lead time and scheduling [honblue_standard]

*(SME-review layer.)*

General inter-island freight lead times:

- **Ocean freight (Young Brothers)**: 1-4 business days depending on island and sailing schedule. Young Brothers offers twelve weekly roundtrip sailings across the neighbor island ports per their published service overview.
- **Ocean freight (Pasha)**: schedule and lead time varies by route
- **Air freight (Aloha Air Cargo)**: same-day or next-day on most routes; cutoff times for same-day shipments matter

Scheduling considerations:

- **Booking cutoff**: each carrier has same-day or next-day booking cutoffs; missing cutoff pushes the shipment to the next sailing or flight
- **Holiday and weekend impact**: limited or no service on some holidays; weekend sailings vary
- **Multi-piece projects**: stagger shipments if pieces are produced on different schedules

HONBLUE-specific lead time bands by route to be documented.

## Constraints and limits [honblue_standard]

*(SME-review layer.)*

General inter-island freight constraints:

- **Packaging requirements**: carriers require appropriate packaging — rolled output typically in tubes; flat output palletized; rigid signage in crates or on pallets. Damaged packaging in transit produces damaged goods.
- **Size and weight tiers**: LCL pricing tiered by weight and dimensions; oversize charges apply above thresholds
- **Hazmat handling**: some specialty inks or materials require hazmat documentation; verify before shipping
- **Container vs. LCL**: very large shipments may justify container freight rather than LCL

HONBLUE-specific packaging standards, oversize handling, and hazmat documentation procedures to be documented.

## Cost structure [honblue_standard]

*(SME-review layer.)*

Inter-island freight cost depends on:

- Carrier (Young Brothers / Pasha for ocean, Aloha Air Cargo for air)
- Route (some islands cost more than others; Lāna'i and Moloka'i have less frequent service and higher per-unit cost)
- Weight and dimensions (LCL tiered pricing)
- Service level (rush vs. standard)
- HONBLUE's negotiated carrier account terms

Recent context: Young Brothers requested a 35% LCL rate increase in late 2024 (verified via Kauai Now and Maui Now coverage). This affects 2025 freight cost planning; HONBLUE pricing of neighbor-island delivery should account for current rates.

HONBLUE-specific pricing approach (passthrough cost? markup? bundled into project quote?) to be documented.

## Risk and failure modes [industry_standard + honblue_standard]

Industry-standard inter-island freight risks:

- **Damage in transit**: rolled vinyl exposed to handling stress, crushed packaging, water exposure on barge transit. Industry-standard prevention: appropriate packaging (tubes for rolls, crates for rigid).
- **Delay in transit**: weather, scheduled sailing missed, port congestion. Industry-standard mitigation: build float time into project timeline; rush option available for critical shipments.
- **Wrong-island delivery or pickup error**: very rare; mitigated by clear bill-of-lading and destination labeling.
- **Damaged-in-transit claims**: carriers offer insurance per their terms; claims processing varies. Industry-standard practice: photograph packaging before shipping; document damage immediately on receipt.

HONBLUE-specific failure mode handling (claim process, customer-facing communication on delays, replacement shipping protocol) to be documented.

## Hawaii-specific notes [honblue_standard]

This fulfillment mode is uniquely Hawaii — there's no mainland equivalent. Key Hawaii-specific realities:

- **Young Brothers is the dominant inter-island ocean freight carrier** — most LFG-relevant freight flows through their service. Schedules and rates are essentially the inter-island freight market.
- **Air cargo is the time-critical option** — for jobs where ocean freight timing doesn't work, air cargo via Aloha Air Cargo or other carriers is the alternative
- **Inter-island install logistics** — HONBLUE crew traveling to neighbor island for install is a complex workflow: airfare, crew lodging, tool transport, work delivery, plus the install itself. Often combined into a single project quote.
- **Local install partner relationships** — for some neighbor-island work, HONBLUE may engage a local install partner instead of dispatching crew from O'ahu; this is more cost-effective for single-vehicle or small jobs but doesn't carry HONBLUE crew certifications
- **Customer-side coordination on destination island** — varies by customer; some have in-house staff to receive freight, others need HONBLUE to coordinate with a destination agent

## Related entries

- Applications using this delivery:
  - `fleet-wrap` — neighbor-island fleet customers
  - `wall-graphic` — neighbor-island commercial interiors
  - `window-graphic` — neighbor-island storefront
  - `flat-sign` — neighbor-island signage projects
  - `banner-vinyl`, `banner-fabric`, `banner-mesh` — neighbor-island event and signage banners
- Substitute fulfillment modes:
  - `will-call-oahu` — when customer self-transports from O'ahu (customer drives or flies to O'ahu)
  - `install-fulfillment-oahu` — for O'ahu customers
- Preferred carriers (HONBLUE-specific carrier preferences TBD):
  - `young_brothers` — primary ocean freight
  - `aloha_air_cargo` — time-sensitive air freight
  - `pasha` — additional ocean option

## Notes and history

Inter-island freight is one of the structural cost components of doing LFG business in Hawaii — there is no equivalent in mainland operations. The decision to absorb, mark up, or pass through inter-island freight costs is a sales-pricing decision that affects neighbor-island competitiveness.

For neighbor-island install jobs, the total cost is meaningfully higher than equivalent O'ahu install due to freight + crew travel + lodging. HONBLUE's positioning vs. neighbor-island-local install shops should be documented during sales-strategy review.

**Action items before this entry supports customer-facing operations:**

1. Confirm HONBLUE's primary carrier preference and account relationships
2. Document HONBLUE standard packaging for ocean and air freight by output type
3. Document HONBLUE destination handoff procedure by island
4. Document HONBLUE neighbor-island install policy (crew travel vs. local partner)
5. Document HONBLUE pricing approach (passthrough? markup? bundled?)
6. Document HONBLUE typical lead times to each island
7. Doc