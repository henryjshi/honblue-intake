---
id: acrylic-anti-scratch-hardcoat
display_name: Acrylic Anti-Scratch Hardcoat (ACRYLITE AR + aftermarket scratch-resistant overlay)
manufacturer: multiple (Evonik / Roehm — ACRYLITE AR; aftermarket hardcoat film distributors)
substrate_category: laminate
environment: [indoor, outdoor]
durability_class: long
source_type: manufacturer_stated
confidence_score: 6
confidence_notes: |
  Authored in sub-batch 29 as part of the acrylic protective coatings family. ACRYLITE AR is the
  factory-applied abrasion-resistant variant of ACRYLITE cast acrylic — distinct chemistry from
  generic acrylic surfaces. Aftermarket hardcoat films from specialty distributors serve the
  same use case for substrates that didn't ship with factory AR coating.

  Use case: high-traffic surfaces where scratch accumulation degrades the substrate over years
  of cleaning + handling (museum cases, retail displays, ADA signs in heavy-use corridors,
  premium dimensional letters in retail flagships).

  GAPS for SME (Stan / Dave):
  (1) Whether HONBLUE stocks ACRYLITE AR variants or orders cut-to-spec
  (2) Aftermarket hardcoat film source — distributor identification needed
  (3) Whether hardcoat is applied in-house (rare workflow) or sourced pre-coated

  See `_vocabularies.md` for variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 — acrylic protective coatings family)
division: lfg

aliases:
  - ACRYLITE AR
  - abrasion-resistant acrylic
  - hardcoat acrylic
  - scratch-resistant acrylic
  - AR hardcoat
  - museum-grade acrylic
  - anti-mar coating

suitable_use_contexts:
  - indoor_permanent
  - outdoor_permanent
  - high_traffic
  - museum_case
  - retail_flagship

not_suitable_for:
  - vehicle
  - floor_traffic
  - cost_sensitive (factory AR is 2-3x cost of standard acrylic)

typical_workflows:
  - prepress-file-prep
  - mount-rigid-to-substrate
  - cnc-router-fabricate  # AR coating handles routing; aftermarket film may need post-route application
  - laminate-roll-overlaminate  # for aftermarket hardcoat film application

typical_finishes:
  - factory-AR (pre-coated)
  - aftermarket-applied (overlam path)

certifications: []
typical_widths: see paired acrylic-flat-panel / acrylic-dimensional / acrylic-backlit-face widths

variants:
  - id: 1-8-ar-factory
    thickness: 1/8 in
    surface: gloss_ar
    color: clear
    cast_or_extruded: cast
    grade: specialty
    manufacturer_sku: "ACRYLITE AR"
    notes: "Factory-applied abrasion-resistant; museum / retail flagship grade"
  - id: 1-4-ar-factory
    thickness: 1/4 in
    surface: gloss_ar
    color: clear
    cast_or_extruded: cast
    grade: specialty
    manufacturer_sku: "ACRYLITE AR"
    notes: "Heavier factory-AR; durable high-traffic"
  - id: hardcoat-film-aftermarket
    surface: gloss_or_matte
    color: clear
    grade: specialty
    notes: "Aftermarket hardcoat film applied via laminate-roll-overlaminate; for substrates not factory-AR-coated"

adhesive_type: N/A (factory-bonded) or pressure-sensitive (aftermarket film)
removability: permanent
preferred_supplier: Evonik / Roehm direct (ACRYLITE AR), specialty hardcoat film distributors

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - acrylic-anti-glare-matte-overlay  # if non-glare matte is acceptable + matches scratch goals
    - 3m-8991-protection-film  # anti-graffiti hardcoat — also scratch-resistant
  emergency_substitute: []

substitute_notes: |
  Anti-scratch hardcoat is specifically tuned for abrasion resistance over years of cleaning + handling.
  Anti-glare matte (acrylic-anti-glare-matte-overlay) is the alternative when matte aesthetic +
  scratch resistance can both be satisfied. 3M 8991 is the most-common protective film alternative
  with overlapping anti-scratch performance.

source_documents:
  - Material Spec Sheets/  # ACRYLITE AR datasheet, if available

legal_implications:
  - factory-coating-disclosure  # factory-AR is the warranty path; aftermarket may not match factory durability
  - cleaning-protocol-disclosure  # AR coating cleaning protocols vary from standard acrylic

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: laminate_overlaminate
legacy_sku_aliases: []
stocking_status: special_order
---

# Acrylic Anti-Scratch Hardcoat

Premium scratch-resistant overlay or factory-applied abrasion-resistant coating on acrylic substrate. For high-traffic environments where standard acrylic would accumulate visible scratches over years of cleaning and handling.

ACRYLITE AR is the factory-applied variant; aftermarket hardcoat films serve the same use case applied post-fabrication via the laminate-roll-overlaminate workflow.

## When to use [industry_standard]

- **Museum / gallery display cases** — high-touch, frequent cleaning
- **Retail flagship signage** — premium spaces where scratch accumulation degrades brand
- **ADA signs in heavy-traffic corridors** — schools, hospitals, transit
- **Premium dimensional letters in retail / hospitality** — where scratch-free face matters

## Related entries

- Paired with: [`acrylic-flat-panel`], [`acrylic-dimensional`]
- Alternatives: [`acrylic-anti-glare-matte-overlay`], [`3m-8991-protection-film`]
- Workflow: [`laminate-roll-overlaminate`] for aftermarket film application
