---
id: 3m-8518-laminate
display_name: 3M Scotchcal Gloss Overlaminate 8518
manufacturer: 3M
substrate_category: laminate
environment: [indoor, outdoor, fleet, marine_adjacent]
durability_class: long
source_type: manufacturer_stated
confidence_score: 8
confidence_notes: |
  Authored from web-sourced 3M Product Bulletin 8518/8519/8520/8914/8915/8528 Revision D
  (February 2022) plus the 3M Article Information Letter for 8518 (Document Group 24-1071-0,
  Version 1.00, 12/02/14) and 3M 8518 MSDS in HONBLUE's `Material Spec Sheets/` folder.
  The Article Information Letter confirms 8518 is classified as an "article" under OSHA HazCom
  29 CFR 1910.1200(b)(6)(v) — no Safety Data Sheet required because the product is a formed
  film with end-use dependent on shape/design.
  Confidence stays at 8 — the full Product Bulletin with current revision is referenced in
  `_references/3m-laminates-overview` (GP-1) and `_references/3m-mcs-warranty-bulletin`
  (Release F September 2016), but the standalone 8518-specific Product Bulletin is not directly
  in HONBLUE's folder. Obtain from 3M rep for confidence-9 spec detail.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B2 update — Article Information Letter and MSDS cited from HONBLUE folder)

suitable_use_contexts:
  - fleet
  - outdoor_permanent
  - outdoor_temporary
  - marine_adjacent
  - indoor_permanent

not_suitable_for:
  - floor_traffic

typical_workflows:
  - laminate-roll-overlaminate

certifications:
  - 3m_mcs

manufacturer_warranty_mainland:
  outdoor_years_unprinted: 8 (flat vertical outdoor, unwarranted period per bulletin)
  outdoor_years_mcs_warranted: governed by paired base film and MCS Warranty Matrix
  removability: permanent pressure-sensitive

typical_widths:
  - 48.5in
  - 54in
  - 60in
  - 30in
  - 36in

adhesive_type: permanent pressure-sensitive, clear; allows cold-temperature lamination
removability: permanent (not designed for removal)
preferred_supplier: Fellers, Grimco, Sonoma Graphics

substitute_substrates:
  direct_equivalent:
    - 3m-8519-laminate
    - 3m-8520-laminate
  acceptable_substitute:
    - avery-1460-laminate-gloss
    - orafol-290g-laminate
  emergency_substitute:
    - generic-cast-laminate-5yr
substitute_notes: |
  Same-family substitutes (8519 luster, 8520 matte) change finish only — same warranty, same construction.
  Non-3M substitutes break MCS warranty. Only use as full-system substitute (Avery base film + Avery laminate).

division: lfg

# ===== Legal implications =====
legal_implications:
  - mcs-eligibility-disclosure
  - mcs-substitution-disclosure         # mixing 8518 with non-3M base film breaks MCS warranty
  - article-classification-disclosure   # OSHA article classification (no SDS required) per 8518 Article Info Letter
  - floor-graphic-substitution-warning  # 8518 is NOT slip-rated — substitution into floor compositions is a safety hazard

source_documents:
  - Material Spec Sheets/3M 8518 Article Infomration Letter.pdf  # 12/02/14 — OSHA article classification
  - Material Spec Sheets/3M 8518 MSDS.pdf

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: laminate_overlaminate
legacy_sku_aliases:
  - JET0757
  - JET1214
stocking_status: stocked
---

# 3M Scotchcal Gloss Overlaminate 8518

## What it is [manufacturer_stated]

3M's premium 2-mil cast vinyl overlaminate with a gloss finish. Documented in the same 3M Product Bulletin as 8519 (luster) and 8520 (matte) — see Product Bulletin 8518/8519/8520/8914/8915/8528, Revision D, February 2022.

Construction and performance characteristics are identical to 8519 — the difference is finish only. Gloss provides maximum color saturation and contrast, but with corresponding glare in high-light conditions.

## When to use it [industry_standard]

- Fleet wraps where the customer wants maximum color pop and contrast — typically commercial fleet with high-saturation brand graphics
- Outdoor signage where the visual impact of gloss is desired
- Wall graphics where the install location won't suffer from glare issues
- Customer specifically requests gloss finish
- Watercraft applications (gloss is the most common choice for marine/recreational watercraft graphics)

## When not to use it [industry_standard]

- **Glare-sensitive environments** — hospital lobbies, conference centers, photography backdrops, anywhere high-light + gloss combine to create reading or visibility problems. Use 8519 luster or 8520 matte instead.
- **Floor graphics** — 8518 is NOT UL-classified for slip resistance. Use `3m-3645-floor-laminate` (indoor floor luster) or `3m-3647-matte-floor-laminate` (outdoor pavement matte).
- **Architectural / hospitality interior** — gloss often reads as "commercial" and clashes with premium interior aesthetics. Most architectural specs call for matte or luster.

## Manufacturer specifications [manufacturer_stated]

Identical to 8519 except for finish. From 3M Product Bulletin 8518/8519/8520/8914/8915/8528, Revision D, February 2022:

- **Construction**: 2-mil cast vinyl overlaminate
- **Finish**: gloss
- **Color**: clear
- **Thickness (film plus adhesive)**: 0.003 to 0.004 inch (0.08 to 0.10 mm)
- **Adhesive**: clear, pressure-sensitive, permanent; cold-temperature lamination capable
- **UV protection**: yes
- **Moisture, abrasion, fuel vapor resistance**: yes
- **Conformability**: highly conformable
- **Expected Performance Life**: 8 years (unwarranted period, flat vertical outdoor)
- **MCS Warranty eligibility**: yes, when paired with approved 3M base film and approved ink/printer

References: same as 8519. See `3m-8519-laminate` for full bulletin reference and corroborating sources.

## Industry-standard usage [industry_standard]

Industry's choice when the design intent calls for gloss specifically. In fleet work, gloss finish is more common in transit, taxi, and high-volume delivery applications where graphics are intended to read at distance. In architectural and luxury-brand fleet work, luster (8519) or matte (8520) is more common.

The pairing logic and outgassing requirements are identical to 8519.

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

Production specifics identical to 8519 — same laminator settings, same dwell times. HONBLUE-specific notes during SME review should distinguish finish-specific differences (if any) in:

- Visible defect tolerance (gloss shows defects more readily than luster or matte)
- Operator handling — gloss laminate is more sensitive to scratches during handling
- QC pass rates by finish — if HONBLUE sees higher reject rates on gloss work, document the cause

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

Same heuristic-based starting estimate as 8519 (8-year mainland → ~6-7 years Hawaii outdoor, ~5-6 fleet). Document any finish-specific Hawaii observations during SME review — some shops report gloss yellows more visibly than luster under tropical UV, but this needs HONBLUE field verification.

## Failure modes [industry_standard]

Same failure mode set as 8519 — see `3m-8519-laminate`. Gloss-specific notes:

- **Visible scratches**: gloss shows handling scratches more than luster or matte. Operator care during finishing and install matters more on gloss.
- **Glare-induced visibility issues**: not a failure of the laminate but an application-misfit. Surfaces in direct sun (vehicle hoods, south-facing exterior walls) can produce glare that obscures the graph