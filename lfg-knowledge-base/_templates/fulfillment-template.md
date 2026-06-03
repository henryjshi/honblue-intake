---
# ===== Required fields (★) =====
id: ★ slug-form-name
display_name: ★ Fulfillment Display Name
fulfillment_mode: ★ mode                             # will_call / local_fulfillment / install_fulfillment / neighbor_island_freight / mainland_freight / courier
source_type: ★ source                             # manufacturer_stated / industry_standard / honblue_standard
confidence_score: ★ N                             # 1-10, see vocabularies for rubric
confidence_notes:                                 # brief explanation: what sources accessed, gaps, what needs SME verification
status: ★ draft
last_verified: ★ YYYY-MM-DD
last_verified_by: ★ Name

# ===== Optional structured fields =====
aliases:                                          # alternative names that map to this entry (customer language, vendor jargon, common abbreviations); see _vocabularies.md "Aliases and canonical naming"
  - 
service_area:                                     # geographic scope
  - 
typical_lead_time_band:                           # standard turnaround for this mode
  rush: 
  standard: 
  scheduled: 
typical_cost_band: medium                         # low / medium / high relative to other modes
size_constraints:                                 # max dimensions, weight, what this mode can/can't carry
  max_length: 
  max_width: 
  max_weight: 
typical_applications:                             # ids of application entries that commonly use this fulfillment
  - 
risk_level: low                                   # low / medium / high — damage/loss/delay risk
insurance_handling:                               # how insurance/claims are managed
preferred_partners:                               # carriers, vendors, third parties
  - 
division: lfg

# ===== Legal implications =====
# Names of T&C clauses this fulfillment mode's operational reality implies. Populated by SME/legal review.
# Fulfillment-level examples: carrier-liability-passthrough (Young Brothers tariff caps,
#   Carmack Amendment limits), damage-claim-window-clause, force-majeure-hawaii (hurricane/tsunami/
#   port closure), site-readiness-clause, customer-receiving-responsibility, storage-demurrage-clause
legal_implications: []
---

# Display Name

## What it is [source_type]

(2-3 sentences. What fulfillment mode this is. Who executes it. When it's used.)

## When to use it [source_type]

(Which applications, which customer types, which size/urgency profiles call for this mode.)

## When not to use it [source_type]

(Where it fails — wrong size, wrong distance, wrong cost profile for the job value.)

## Process and sequence [honblue_standard]

*(Most delivery content is honblue_standard since logistics are operationally specific.)*

(How it actually works. Pickup/dropoff scheduling. Pack-out requirements. Tracking. Customer-side coordination.)

## Lead time and scheduling [honblue_standard]

(How early it needs to be booked. Rush options. Cutoff times. Day-of-week constraints.)

## Constraints and limits [honblue_standard]

(Size, weight, hazmat, fragile handling. When this mode can't handle the job.)

## Cost structure [honblue_standard]

(How cost is calculated. Per-mile, flat-rate, weight-based, distance-based. Hawaii-specific costs.)

## Risk and failure modes [industry_standard + honblue_standard]

(What can go wrong — damage in transit, delays, mis-delivery, weather. How HONBLUE absorbs vs. surfaces these risks.)

## Hawaii-specific notes [honblue_standard]

(Inter-island logistics realities. Young Brothers schedules. Air vs. ocean freight trade-offs. Weather windows.)

## Related entries

- Applications using this delivery: (ids)
- Substitute fulfillment modes: (ids)

## Notes and history

(Vendor performance notes, recurring problems with specific routes/partners, contract terms.)
