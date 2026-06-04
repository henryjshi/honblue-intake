---
# ===== Required fields (★) =====
id: ★ slug-form-name                              # filename without .md; lowercase, hyphenated
display_name: ★ Full Product Name                 # human-readable (e.g., "3M IJ180Cv3 Cast Vinyl")
manufacturer: ★ Manufacturer                      # 3M, Avery, Orafol, etc.
substrate_category: ★ category                    # vinyl_cast, vinyl_calendered, laminate, banner_scrim, rigid_acm, rigid_pvc, rigid_coroplast, rigid_acrylic, rigid_dibond, fabric, paper, film_window, film_floor, adhesive, primer, dimensional_letter_blank, wood, metal
environment: ★ [list]                             # from environment enum
durability_class: ★ class                         # HONBLUE Hawaii field expectation; from durability_class enum
source_type: ★ source                             # primary source of content; manufacturer_stated / industry_standard / honblue_standard
confidence_score: ★ N                             # 1-10, see vocabularies for rubric; reflects strength of sourcing for this entry
confidence_notes:                                 # brief explanation: what sources accessed, what gaps, what needs SME verification
status: ★ draft                                   # draft / sme-reviewed / verified
last_verified: ★ YYYY-MM-DD
last_verified_by: ★ Name

# ===== Optional structured fields =====
aliases:                                          # alternative names that map to this entry (customer language, vendor jargon, common abbreviations); see _vocabularies.md "Aliases and canonical naming"
  - 
suitable_use_contexts:                            # from use_context enum
  - 
not_suitable_for:                                 # use contexts where this substrate is wrong
  - 
typical_workflows:                                # ids of workflow entries that commonly run this substrate
  - 
typical_finishes:                                 # ids of workflow entries (laminates, sealants) typically paired
  - 
certifications:                                   # from certifications enum; warranty/standard eligibility
  - 
manufacturer_warranty_mainland:                   # what the manufacturer says (mainland conditions)
  outdoor_years: 
  fleet_years: 
honblue_field_expectation:                        # what we actually see in Hawaii (honblue_standard layer)
  outdoor_years: 
  fleet_years: 
typical_widths:                                   # in inches; what we stock or order
  - 
adhesive_type:                                    # permanent, removable, repositionable, air-egress, etc.
removability: permanent                           # permanent / removable / repositionable
preferred_supplier:                               # where we buy it (e.g., Fellers, Grimco, Spicers)
substitute_substrates:
  direct_equivalent:                              # functionally identical, same warranty tier; ids
    - 
  acceptable_substitute:                          # slightly different spec, still appropriate for the use case; ids
    - 
  emergency_substitute:                           # downgrade tier, acceptable when nothing else available; ids
    - 
substitute_notes:                                 # warranty implications, mixing rules, supplier availability notes
division: lfg

# ===== Legal implications =====
# Names of T&C clauses this substrate's operational reality implies. Populated by SME/legal review.
# Substrate-level examples: substitution-disclosure (when substituting breaks MCS/ICS warranty),
#   shelf-life-disclaimer (3-year max from manufacture for cast vinyl), customer-supplied-substrate-warranty,
#   hazmat-handling-disclosure (primers, edge sealers), sds-availability-clause
legal_implications: []
---

# Display Name

## What it is [source_type]

(2-3 sentences. Plain language. What is this material, what is it used for, what makes it the right choice when it's the right choice.)

## When to use it [source_type]

(The decision logic. Which use contexts, which applications. What conditions favor this substrate over alternatives.)

## When not to use it [source_type]

(Where it fails or is wrong. Cheaper alternatives that work for less demanding contexts. More durable alternatives for more demanding contexts.)

## Manufacturer specifications [manufacturer_stated]

(What the manufacturer's datasheet says: warranty period (mainland), durability class, recommended use, primary applications. Cite the document where possible.)

## Industry-standard usage [industry_standard]

(Generally accepted use cases, sequencing with other materials, typical recipes from PRINTING United Alliance / 3M MCS / PDAA curriculum. The consensus practice across the LFG industry.)

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when Stan / press operator reviews. Default state: placeholder.)*

(Press settings, profiles, run-time observations, common gotchas. What the press operator knows that's not in the manufacturer doc. Roll handling, storage, shelf-life observations in our climate.)

## Hawaii field reality [honblue_standard]

*(SME-review layer — populated when Stan / install lead reviews. Default state: industry-standard adjustment heuristic.)*

(How this substrate performs in Hawaii vs. mainland claims. UV behavior, salt exposure behavior, trade wind abrasion, observed failure modes. Hawaii-adjustment heuristic: assume manufacturer durability drops one tier in unprotected outdoor + UV + salt conditions until verified otherwise.)

## Failure modes [industry_standard + honblue_standard]

(What goes wrong, why, and how to prevent it. Adhesion failures, edge lifting, color shift, surface damage. Industry-standard failure modes from the start; HONBLUE-specific failures added in SME review.)

## Cost and lead time band [honblue_standard]

(Rough cost tier — low/medium/high relative to alternatives. Typical lead time if not stocked. Not authoritative pricing.)

## Related entries

- Workflows that run this substrate: (list ids with one-line context)
- Substrates that pair with this: (list ids with one-line context — laminates, primers)
- Direct-equivalent substitutes: (ids — same warranty tier, drop-in replacement)
- Acceptable substitutes: (ids — slightly different but appropriate)
- Emergency substitutes: (ids — downgrade but workable when stuck)

## Notes and history

(Anything else worth recording. Conversations with the rep, jobs where we learned something, supplier changes, version changes from the manufacturer.)
