---
# ===== Required fields (★) =====
id: ★ slug-form-name
display_name: ★ Workflow Display Name
workflow_category: ★ category                     # from workflow_category enum: prepress / print / finish / cut / fabricate / mount / assemble / install_prep
machine: ★ machine_id                             # from machine enum
source_type: ★ source                             # manufacturer_stated / industry_standard / honblue_standard
confidence_score: ★ N                             # 1-10, see vocabularies for rubric
confidence_notes:                                 # brief explanation: what sources accessed, gaps, what needs SME verification
status: ★ draft
last_verified: ★ YYYY-MM-DD
last_verified_by: ★ Name

# ===== Optional structured fields =====
aliases:                                          # alternative names that map to this entry (customer language, vendor jargon, common abbreviations); see _vocabularies.md "Aliases and canonical naming"
  - 
runs_substrates:                                  # ids of substrates this workflow runs/uses
  - 
not_for_substrates:                               # ids of substrates this workflow should not be used with
  - 
typical_input:                                    # what comes IN to this workflow step
  - 
typical_output:                                   # what comes OUT
  - 
upstream_workflows:                               # ids of workflows that typically feed this one
  - 
downstream_workflows:                             # ids of workflows that typically follow this one
  - 
typical_run_time_band:                            # operator-level estimate, not authoritative quote
  small_job: 
  medium_job: 
  large_job: 
operator_skill_required: standard                 # standard / advanced / specialist-only
complexity: standard                              # from complexity enum
caldera_profile:                                  # RIP/profile name in Caldera (the actual driver of what the press does for this workflow); leave as placeholder for SME review
caldera_profile_notes:                            # additional notes on profile selection, version, substrate-specific variants
division: lfg

# ===== Legal implications =====
# Names of T&C clauses this workflow's operational reality implies. Populated by SME/legal review.
# Workflow-level examples: color-match-tolerance (prepress / print), proof-cycle-policy (prepress),
#   mcs-eligibility-disclosure (print + laminate workflows), ink-dwell-disclosure (print → laminate),
#   customer-supplied-art-warranty (prepress), hazmat-disclosure (white-ink, primers)
legal_implications: []
---

# Display Name

## What it is [source_type]

(2-3 sentences. What this workflow does, what machine runs it, where it sits in the production flow.)

## When to use it [source_type]

(Which substrates, which applications, which output requirements call for this workflow. Decision logic for choosing this vs. an alternative.)

## When not to use it [source_type]

(Substrates it shouldn't run. Quality requirements it can't meet. Volume thresholds where a different workflow is more efficient.)

## Equipment specifications [manufacturer_stated]

(What the machine is rated to do: max print width, resolution, speed by mode, ink chemistry, substrate compatibility list. Cite the equipment manual.)

## Industry-standard production sequence [industry_standard]

(Step-by-step what happens in a typical implementation of this workflow at any LFG shop. Pre-flight, setup, run, tear-down. The consensus practice.)

## HONBLUE production sequence [honblue_standard]

*(SME-review layer — populated when press operator reviews. Default state: placeholder.)*

(How HONBLUE specifically runs this workflow. Our profile names, our quality checks, our timing. This is the SOP-feeding content — write it like the operator is reading it.)

## Machine settings [honblue_standard]

*(SME-review layer — populated when press operator reviews. Default state: placeholder noting industry-standard starting points.)*

(Profile names, print modes, speed/quality trade-offs. Color profiles by substrate. Pass counts, ink density observations.)

## Run-time observations [honblue_standard]

*(SME-review layer.)*

(How long does this actually take? Setup time vs. run time. What slows it down.)

## Failure modes [industry_standard + honblue_standard]

(What goes wrong on this workflow. Industry-standard failure modes from the start; HONBLUE-specific failures added in SME review.)

## Hawaii / environmental notes [honblue_standard]

*(SME-review layer.)*

(Climate effects on the workflow itself — humidity, temperature, ink behavior.)

## Related entries

- Substrates this runs: (ids with one-line note)
- Upstream workflows: (ids)
- Downstream workflows: (ids)
- Labor associated: (ids)

## Notes and history

(Operator notes, jobs where we learned something, machine service history relevant to output.)
