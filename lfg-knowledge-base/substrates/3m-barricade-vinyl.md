---
id: 3m-barricade-vinyl
display_name: '"3M Barricade Vinyl" — HONBLUE term; specific 3M product TBD'
manufacturer: '3M (verify specific product line)'
substrate_category: vinyl_calendered
environment: [outdoor]
durability_class: medium
source_type: honblue_standard
confidence_score: 4
confidence_notes: |
  Sourced from honblue.com retail page Beachcomber Cirque Barricade Wrap example which
  describes "3M Barricade Vinyl (with no lamination)" applied along Kalakaua Avenue in
  Waikiki. The phrase "3M Barricade Vinyl" appears to be a HONBLUE-internal description
  rather than a specific 3M product line — web research did not find a 3M product line
  called "Barricade Vinyl."
  Confidence is low (4) because the specific 3M product code is UNKNOWN. Likely candidates:
  - 3M IJ35 calendered (most likely — entry-tier, "with no lamination" matches IJ35 use case)
  - 3M IJ40 calendered (workhorse calendered; less likely "with no lamination")
  - 3M-branded barricade-specific product (not surfaced in web research)
  This entry exists as a placeholder/flag — the actual substrate used should be one of the
  existing entries (3m-ij35 most likely) once SME confirms.
  GAPS that need verification:
  (1) CRITICAL: which specific 3M product code does HONBLUE use for barricade wraps?
  (2) If it's IJ35, this entry should be deleted and barricade-graphic compositions should
      reference `3m-ij35` directly
  (3) If it's a specific 3M barricade product, this entry should be updated with the actual
      product code and specs
  RECOMMEND: Stan confirms which 3M product HONBLUE uses for the Beachcomber Cirque-style
  barricade work. Likely outcome: this entry merges into `3m-ij35`.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (Phase 1A placeholder — needs SME clarification)

aliases:
  - 3M barricade vinyl (honblue.com internal term)
  - barricade wrap vinyl

suitable_use_contexts:
  - outdoor_temporary
  - outdoor_event_short

not_suitable_for:
  - outdoor_permanent
  - fleet
  - marine_adjacent
  - floor_traffic

substitute_substrates:
  direct_equivalent:
    - 3m-ij35 (LIKELY THE SAME PRODUCT)
    - 3m-ij40 (alternative workhorse calendered)
substitute_notes: |
  Placeholder pending SME confirmation. Resolution likely: this entry merges into `3m-ij35`.

division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: print_film
legacy_sku_aliases: []
stocking_status: not_carried_verify_with_sme
---

# "3M Barricade Vinyl" — HONBLUE term; specific 3M product TBD

## What it is [honblue_standard]

The phrase "3M Barricade Vinyl" appears on honblue.com (Retail Graphics page, Beachcomber Cirque Barricade Wrap example) referring to vinyl wrap applied to a construction barricade along Kalakaua Avenue in Waikiki. The notation "with no lamination" suggests an entry-tier calendered vinyl used unlaminated for short-to-medium-term barricade applications.

**However**, no specific 3M product called "Barricade Vinyl" was found in web research. The descriptor likely refers to one of 3M's existing calendered vinyl products — most likely 3M IJ35 — used in a barricade application.

This entry is a placeholder. Action: Stan confirms which specific 3M product HONBLUE uses; this entry likely merges into `3m-ij35`.

## Related entries

- Likely actual substrate: `3m-ij35` (entry-tier 3M calendered) — pending SME confirmation
- Alternative: `3m-ij40` (workhorse 3M calendered)
- Application: `barricade-graphic`

## Notes and history

**Action items:**

1. CRITICAL: Stan confirms which specific 3M product HONBLUE uses
2. Update `barricade-graphic` compositions to reference the correct substrate
3. Delete this placeholder entry once the actual product is identified
