---
id: 3m-8520-laminate
display_name: 3M Scotchcal Matte Overlaminate 8520
manufacturer: 3M
substrate_category: laminate
environment: [indoor, outdoor, fleet, marine_adjacent]
durability_class: long
source_type: manufacturer_stated
confidence_score: 7
confidence_notes: |
  Promoted from pending-stub to full entry in B2. Primary source available in HONBLUE's folder
  is the 3M 8520 Safety Data Sheet (`Material Spec Sheets/3M 8520 SDS.pdf`) — the SDS gives
  health/safety/hazmat detail but is NOT a Product Bulletin and does not document warranty
  periods, application temperatures, or performance specifications.
  Confidence 7 reflects partial coverage: 8520 is documented as part of the same Product
  Bulletin family as 8518 (gloss) and 8519 (luster) — Product Bulletin 8518/8519/8520/8914/8915/8528
  Revision D (February 2022). Construction and performance characteristics are essentially
  IDENTICAL to 8518 and 8519 except for finish (matte vs. gloss / luster).
  This entry inherits spec content from `3m-8518-laminate` and `3m-8519-laminate` by reference;
  obtaining the full standalone Product Bulletin from 3M rep would raise confidence to 9.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B2 STUB → FULL from 3M 8520 SDS + family-bulletin reference)

aliases:
  - 8520
  - 3M 8520
  - 3M Scotchcal matte 8520
  - Scotchcal Matte Overlaminate
  - matte cast overlaminate
  - 3M matte overlam

suitable_use_contexts:
  - fleet
  - outdoor_permanent
  - outdoor_temporary
  - marine_adjacent
  - indoor_permanent

not_suitable_for:
  - floor_traffic  # NOT UL-classified for slip resistance

typical_workflows:
  - laminate-roll-overlaminate

typical_finishes:
  - none

certifications:
  - 3m_mcs

# Source: 3M Product Bulletin 8518/8519/8520/8914/8915/8528 Revision D (February 2022) — family bulletin
# 8520-specific specs inherited from family bulletin; SDS in HONBLUE folder provides health/safety only.
manufacturer_warranty_mainland:
  outdoor_years_unprinted: 8 (flat vertical outdoor, unwarranted period per family bulletin — same as 8518/8519)
  outdoor_years_mcs_warranted: governed by paired base film and MCS Warranty Matrix
  removability: permanent pressure-sensitive

# Physical characteristics — Source: Family Bulletin Revision D (Feb 2022); construction identical to 8518/8519
physical_characteristics:
  material: 2-mil cast vinyl
  finish: matte
  color: clear
  thickness_film_plus_adhesive: 0.003-0.004 inch (0.08-0.10 mm)
  adhesive_type: clear, pressure-sensitive, permanent
  cold_temperature_lamination_capable: yes
  uv_protection: yes
  conformability: highly conformable
  warranty_period_when_paired_with_mcs_base_film: per MCS Warranty Matrix; see _references/3m-mcs-hp-latex-components

# Application — inherited from family bulletin (same as 8518/8519)
application:
  approved_base_films: per MCS Warranty Matrix — IJ180, IJ180Cv3, IJ40C, IJ8150, IJ8170, LX480, others
  application_method: lamination via roll laminator at recommended dwell post-print
  finish_choice_rationale: matte chosen for low-glare premium aesthetic (architectural, hospitality, healthcare)

typical_widths:
  - 48.5in
  - 54in
  - 60in
  - 30in
  - 36in

adhesive_type: permanent pressure-sensitive, clear; allows cold-temperature lamination
removability: permanent (designed for permanent installation; not a removable overlaminate)
preferred_supplier: Fellers, Grimco, Sonoma Graphics

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - 3m-8519-laminate  # luster (slight glare; closer to matte than gloss is)
    - 3m-8518-laminate  # gloss (max glare; opposite end of finish spectrum)
substitute_notes: |
  8520 is the matte variant of the 8518/8519/8520 family. Construction and performance are
  identical; finish is the only difference. Choose 8520 when low-glare premium aesthetic is
  required (architectural interiors, hospitality, healthcare, photography backdrops).
  Substituting AWAY from matte to luster (8519) or gloss (8518) is a finish change, not a
  warranty change — all three are MCS-eligible per the family bulletin.
  3M also markets Ultra-Matte 8915 for extreme low-glare requirements; verify with rep if
  customer specifies "ultra matte" rather than "matte."

# Source documents
source_documents:
  - Material Spec Sheets/3M 8520 SDS.pdf  # Safety Data Sheet only (full Product Bulletin not in HONBLUE folder)
# Family-bulletin reference (3M Product Bulletin 8518/8519/8520/8914/8915/8528 Revision D Feb 2022) cited from 8518/8519 entries

division: lfg

# ===== Legal implications =====
legal_implications:
  - mcs-eligibility-disclosure
  - mcs-substitution-disclosure
  - matte-finish-disclaimer              # matte appearance varies under different light conditions; customer expectation-setting
  - floor-graphic-substitution-warning   # 8520 is NOT slip-rated — never substitute into floor compositions

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: laminate_overlaminate
legacy_sku_aliases:
  - JET1203
  - JET1213
stocking_status: stocked
---

# 3M Scotchcal Matte Overlaminate 8520

## What it is [manufacturer_stated]

3M's premium 2-mil cast vinyl overlaminate with matte finish. Documented in the same 3M Product Bulletin family as 8518 (gloss) and 8519 (luster) — see Product Bulletin 8518/8519/8520/8914/8915/8528, Revision D (February 2022). HONBLUE's folder contains the 8520 SDS (`Material Spec Sheets/3M 8520 SDS.pdf`); the full standalone Product Bulletin is referenced via the GP-1 master laminate catalog (`_references/3m-laminates-overview`) and via the MCS Warranty Bulletin (`_references/3m-mcs-warranty-bulletin`).

Construction and performance characteristics are essentially identical to 8518 and 8519 — the difference is finish only:

- **8518** = gloss (maximum saturation; high glare)
- **8519** = luster (most common balance; some glare; default for fleet)
- **8520** = matte (lowest glare; architectural / premium-interior choice)
- **8915** = ultra-matte (extreme low-glare specialty)

## When to use it [industry_standard]

The right overlaminate when ALL of the following apply:

- Customer specifies matte finish (architectural, hospitality interior, healthcare, photography backdrop)
- Base film is MCS-eligible cast vinyl (IJ180Cv3, IJ180, IJ40C, similar)
- Installation is wall, window, fleet, or signage — NOT floor traffic
- Glare reduction is contractually required or aesthetically prioritized

Common use cases:

- **Premium architectural wall graphics** — matte minimizes reflection in lobby / corridor lighting
- **Hospitality interior fleet / shuttle graphics** — matte luxury aesthetic
- **Healthcare facility graphics** — matte reads as professional rather than commercial
- **Conference center / event space backdrops** — matte controls glare in stage lighting
- **Photo-backdrop installations** — matte eliminates flash reflection in photography

## When not to use it [industry_standard]

- **Maximum color pop required** — gloss (8518) is the right choice
- **Standard fleet vehicle** — luster (8519) is the industry default; matte 8520 is overkill for most fleet
- **Floor graphics** — 8520 is NOT UL-classified for slip resistance; use `3m-3645-floor-laminate` (indoor) or `3m-3647-matte-floor-laminate` (pavement)
- **Customer expects deeper / wetter color appearance** — matte de-saturates the visual perception of color depth

## Manufacturer specifications [manufacturer_stated]

See frontmatter `physical_characteristics` block. Construction is identical to 8518 / 8519:

- 2-mil cast vinyl
- Clear, pressure-sensitive permanent adhesive
- Cold-temperature lamination capable
- UV-protective; moisture / abrasion / fuel-vapor resistant per family bulletin
- 8-year vertical outdoor expected performance life unwarranted (per family bulletin)

The 8520 SDS in HONBLUE's folder documents OSHA hazcom classification, health/safety considerations, and disposal guidance. Not a performance-spec doc.

## Industry-standard usage [industry_standard]

8520 is the industry-standard matte cast overlaminate within the 3M MCS system. Used wherever a customer's finish specification calls for matte and MCS coverage is required.

Matched-laminate pairings per 3M Product Bulletin matrices (MCS Warranty when properly composed):

- IJ180Cv3 + 8520 — premium cast matte fleet / outdoor; non-glare premium aesthetic
- IJ40C + 8520 — calendered intermediate matte signage
- IJ8150 + 8520 — window graphic matte (less common; gloss/luster usually preferred for clarity)
- IJ180mC-10UR + 8520 — ultra-removable matte (short-term campaign)

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when finishing operator reviews.)*

- HONBLUE stocking of 8520: TBD (8519 luster is the volume product; 8520 likely stocked at lower volume for specific premium-aesthetic jobs)
- HONBLUE customer education on matte vs. luster vs. gloss decision: TBD
- Hawaii-specific matte cleanability and appearance retention: TBD

## Hawaii field reality [honblue_standard]

Matte surfaces collect tropical dust and trade-wind particulate more visibly than gloss or luster. Customer expectation-setting on cleanability matters more for matte than for other finishes. PLACEHOLDER pending HONBLUE field data.

## Related entries

- Companion overlaminates (same Product Bulletin family):
  - `3m-8518-laminate` — gloss
  - `3m-8519-laminate` — luster (industry default)
  - 8915 ultra-matte (NOT YET DRAFTED — specialty)
- Cast vinyl base films that pair with 8520:
  - `3m-ij180cv3`, `3m-ij180mc-10ur`, `3m-envision-lx480mc`
- Calendered base films:
  - `3m-ij40` (40C)
- Window film base:
  - `3m-ij8150-clearview`
- Reference documents:
  - `3m-mcs-warranty-bulletin`
  - `3m-mcs-hp-latex-components`
  - `3m-laminates-overview` (GP-1 master catalog)

## Notes and history

Promoted 2026-05-29 in B2 from pending-stub to full entry. Primary source in HONBLUE folder is the SDS; full Product Bulletin (family bulletin 8518/8519/8520/8914/8915/8528 Revision D February 2022) referenced via GP-1 and MCS Warranty Bulletin.

**Action items:**

1. Obtain the full family Product Bulletin from 3M rep for confidence-9 spec detail.
2. Confirm HONBLUE 8520 stocking with Stan.
3. Document HONBLUE customer-facing finish-decision document (gloss vs. luster vs. matte vs. ultra-matte).
