---
id: avery-dpf-8000
display_name: Avery DPF 8000 (digital print film — vehicle vinyl alternative to 3M IJ-series)
manufacturer: Avery Dennison
substrate_category: vinyl_calendered
environment: [indoor, outdoor]
durability_class: medium
source_type: manufacturer_stated
confidence_score: 6
confidence_notes: |
  Authored in sub-batch 29 from `Material Spec Sheets/Avery DPF 8000.pdf`. Avery DPF 8000 is a
  digital print film positioned as a vehicle / signage vinyl alternative to 3M's IJ-series.
  Calendered film with 5-7 year service life; alternative supply chain for shops with Avery
  Dennison distributor relationships.

  GAPS for SME (Stan):
  (1) HONBLUE Avery DPF 8000 stocking
  (2) Positioning vs. 3M IJ-series (primary distributor relationship suggests 3M is workhorse;
      Avery is secondary)

  See `_vocabularies.md` for variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 deferred substrate authoring)
division: lfg

aliases:
  - Avery DPF 8000
  - Avery Digital Print Film 8000
  - DPF 8000
  - Avery vehicle vinyl

suitable_use_contexts:
  - vehicle
  - fleet
  - indoor_permanent
  - outdoor_permanent
  - wall_graphic
  - signage_general

not_suitable_for:
  - floor_traffic
  - 3m_mcs_warranted_use_case (3M cast required for MCS)

typical_workflows:
  - prepress-file-prep
  - latex-print-hp-latex
  - laminate-roll-overlaminate

typical_finishes:
  - cold-roll overlam (paired Avery laminate)

certifications: []
typical_widths:
  - 54 in
  - 60 in

variants:
  - id: dpf-8000-standard
    surface: gloss
    color: white
    cast_or_extruded: calendered
    grade: standard
    manufacturer_sku: "Avery DPF 8000"
    notes: "Workhorse Avery DPF; 5-7 year service"

adhesive_type: pressure-sensitive
removability: permanent
preferred_supplier: Avery Dennison direct, Arlon Graphics (co-branded variant), regional vehicle vinyl distributors

substitute_substrates:
  direct_equivalent:
    - arlon-dpf-8000  # co-branded variant
  acceptable_substitute:
    - 3m-ij40  # workhorse 3M alternative
    - 3m-ij35  # short-term 3M alternative
  emergency_substitute: []

substitute_notes: |
  Avery and Arlon DPF 8000 are co-branded equivalents. Use 3M IJ-series when MCS warranty is
  required.

source_documents:
  - Material Spec Sheets/Avery DPF 8000.pdf

legal_implications:
  - brand-specification-disclosure
  - mcs-substitution-disclosure

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: banner_substrate
legacy_sku_aliases: []
stocking_status: not_carried_verify_with_sme
---

# Avery DPF 8000

Vehicle / signage vinyl alternative from Avery Dennison. Calendered film with 5-7 year service. Co-branded with Arlon Graphics. Used when shop has Avery Dennison distributor relationship or as 3M IJ-series alternative.

## Related entries

- Co-branded: [`arlon-dpf-8000`]
- 3M alternatives: [`3m-ij40`], [`3m-ij35`], [`3m-ij180cv3`]
- Product: [`fleet-wrap`], [`vehicle-decal`], [`wall-graphic`]
