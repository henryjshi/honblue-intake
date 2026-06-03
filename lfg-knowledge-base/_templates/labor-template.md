---
# ===== Required fields (★) =====
id: ★ slug-form-name
display_name: ★ Labor Display Name
labor_category: ★ category                        # prepress / production / finishing / install / fabrication / project_management / consultation
crew_size: ★ N
source_type: ★ source                             # manufacturer_stated / industry_standard / honblue_standard
confidence_score: ★ N                             # 1-10, see vocabularies for rubric
confidence_notes:                                 # brief explanation: what sources accessed, gaps, what needs SME verification
status: ★ draft
last_verified: ★ YYYY-MM-DD
last_verified_by: ★ Name

# ===== Optional structured fields =====
aliases:                                          # alternative names that map to this entry (customer language, vendor jargon, common abbreviations); see _vocabularies.md "Aliases and canonical naming"
  - 
typical_duration_band:                            # rough labor-hour estimate, operator-level
  small_job: 
  medium_job: 
  large_job: 
location:                                         # in_shop / customer_site / customer_site_oahu / customer_site_neighbor_island
certifications:                                   # from certifications enum; installer/labor certifications relevant
  - 
required_skills:                                  # certifications, experience tiers
  - 
required_tools:                                   # what the crew needs
  - 
typical_workflows:                                # ids of workflow entries this labor pairs with
  - 
typical_applications:                             # ids of application entries this labor commonly serves
  - 

# ===== Install labor dimensions (when labor_category: install) =====
# Sub-batch 17 dimensions:
install_type:                                     # vinyl / mechanical / electrical / wallcovering / hybrid (multiple values allowed)
  - 
install_complexity:                               # simple / standard / complex / high_touch
travel_capability:                                # oahu_only / neighbor_island_capable / mainland_capable
security_clearance:                               # none / controlled_access / security_cleared

# Sub-batch 22 dimensions:
install_environment:                              # interior / exterior_standard / exterior_high_elevation / exterior_marine_adjacent / active_business / active_clinical / active_jobsite (multiple values allowed)
  - 
mounting_method:                                  # adhesive_mount / vhb_tape / through_bolt / stand_off / french_cleat / pad_mount / magnetic / flag_mount / post_mount / direct_print (default mounting method when entry has one)

# Note: `install_scope_modifiers` is a COMPOSITION-LEVEL field, not a labor-entry field.
# It lives inside products[].typical_compositions[].labor[].install_scope_modifiers[]
# and tags optional add-ons that apply to a specific use case (e.g., night_install,
# existing_removal, permit_pulling, infection_control). See _vocabularies.md.

complexity: standard
division: lfg

# ===== Legal implications =====
# Names of T&C clauses this labor entry's operational reality implies. Populated by SME/legal review.
# Labor-level examples (especially install): surface-condition-disclaimer, site-readiness-clause,
#   weather-window-clause, customer-access-clause, removability-disclaimer, certified-installer-warranty,
#   structural-engineering-disclaimer (building-wrap install), electrical-scope-split (backlit install),
#   permit-responsibility, fall-protection-scope, after-hours-coordination-charge
legal_implications: []
---

# Display Name

## What it is [source_type]

(2-3 sentences. What this labor step actually is. Where it happens. What output it produces.)

## When to use it [source_type]

(Which applications, which use contexts call for this labor. Crew size and skill rationale.)

## What it covers [industry_standard]

(Specific tasks included in this labor step. The industry-standard scope of work for this labor type.)

## What it does NOT cover [industry_standard]

(Common scope confusion. What's NOT included, which is critical for scoping and quoting.)

## Industry-standard sequence [industry_standard]

(Step-by-step what a competent crew does on this labor type, per industry practice (3M PCAW curriculum, PDAA standards, etc.).)

## HONBLUE sequence and standards [honblue_standard]

*(SME-review layer — populated when install lead reviews. Default state: placeholder.)*

(HONBLUE's specific approach. Our checklists, our customer-facing standards, our handoff procedures.)

## Prerequisites [industry_standard + honblue_standard]

(What has to be true before this labor starts. Customer-side prep, site conditions, material ready and on-site.)

## Gotchas and field reality [honblue_standard]

*(SME-review layer — populated when install lead reviews.)*

(What goes wrong on-site. Surfaces that look ready but aren't. Weather windows in Hawaii. Customer-side access issues. Trade wind effects.)

## Crew requirements [industry_standard + honblue_standard]

(Skill level required. Certifications. Experience floor. When a senior crew is needed vs. when standard crew is fine.)

## Tools and consumables [industry_standard]

(What the crew brings. Industry-standard tool list for this labor type, HONBLUE-specific items called out where applicable.)

## Safety and compliance [industry_standard]

(Working at height, traffic control, customer-site safety briefings, OSHA-relevant items. Hawaii-specific compliance.)

## Related entries

- Workflows this pairs with: (ids)
- Applications this commonly serves: (ids)
- Other labor steps sequenced with this: (ids)

## Notes and history

(Field notes from real jobs. Crew lead observations. Recurring issues with specific customer types or sites.)
