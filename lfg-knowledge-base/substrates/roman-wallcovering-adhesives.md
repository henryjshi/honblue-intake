---
id: roman-wallcovering-adhesives
display_name: Roman Wallcovering Adhesives (PRO-880 / PRO-838 / PRO-999 paste family)
manufacturer: Roman Decorating Products
substrate_category: adhesive
environment: [indoor]
durability_class: medium
source_type: manufacturer_stated
confidence_score: 7
confidence_notes: |
  Roman PRO-880 / PRO-838 / PRO-999 are paste-applied wallcovering adhesives used by the
  wallcovering-install labor process for commercial vinyl, non-woven, and antimicrobial
  wallcoverings. These are install consumables, NOT printable substrates — entry exists
  because multiple wallpaper-b2b and dry-erase-wall-system compositions reference these
  adhesives by ID (treating them as a substrate cross-ref to satisfy the linter +
  surface the adhesive choice in the recipe).

  Precedent: magnetic-sheet uses the same substrate_category: adhesive pattern for a
  non-print substrate that's still part of the parts bin.

  Three product variants in the Roman PRO family:
  - **PRO-880 Ultra Clear Strippable** — premium strippable adhesive; 6-week cure for
    clean strip-off at end of service life; pairs with non-woven (DreamScape Terralon)
    and lightweight commercial vinyl. The default for hospitality and corporate Type II.
  - **PRO-838 Clear Strippable** — workhorse strippable; standard commercial Type II
    vinyl wallcovering install; faster cure than 880.
  - **PRO-999 Heavy-Duty Clay** — permanent-bond clay-based adhesive for high-traffic /
    hospitality / textured surfaces. Not strippable; specified when permanent bond required.

  GAPS for SME (Install Lead):
  (1) Which Roman SKU is HONBLUE's everyday stocked adhesive (PRO-880 vs. PRO-838)?
  (2) Roman primer pairing protocol per substrate (PRO-555 vs. SureGrip vs. others)
  (3) Whether to split this entry into 3 SKU-specific entries (PRO-880, PRO-838, PRO-999)
      once SME tells us how often each is referenced separately. Today they're bundled
      for cross-ref convenience.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 28 — created to satisfy compositions cross-refs; awaits Install Lead SME)
division: lfg

aliases:
  - Roman PRO-880
  - Roman PRO-838
  - Roman PRO-999
  - PRO-880 strippable
  - PRO-838 clear strippable
  - PRO-999 clay
  - wallcovering paste
  - strippable adhesive
  - clay-based wallcovering adhesive

suitable_use_contexts:
  - indoor_permanent
  - indoor_high_traffic

typical_paired_substrates:
  - commercial-wallcovering
  - non-woven-wallcovering
  - antimicrobial-wallcovering
  - textile-wallcovering

typical_paired_labor:
  - wallcovering-install

manufacturer_data:
  PRO-880:
    description: Ultra Clear Strippable Wallcovering Adhesive
    bond: strippable
    cure_time_to_clean_strippability: 6 weeks (per manufacturer spec)
    open_time: extended
    coverage_per_gallon_sqft: 250-400
    paired_with: non-woven, lightweight vinyl
  PRO-838:
    description: Clear Strippable Wallcovering Adhesive
    bond: strippable
    open_time: standard
    coverage_per_gallon_sqft: 300-500
    paired_with: commercial vinyl Type II workhorse
  PRO-999:
    description: Heavy-Duty Clay Wallcovering Adhesive
    bond: permanent
    open_time: short
    coverage_per_gallon_sqft: 200-350
    paired_with: heavy commercial vinyl, textured wallcoverings, high-traffic install

environment_constraints:
  application_temp: "55°F minimum during install and 4 days after"
  humidity_band: 35-65% RH during cure
  surface_prep: primer-sealed gypsum or properly sized plaster; per-substrate spec sheet

certifications:
  - greenguard Gold (PRO-880 / PRO-838)

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: adhesive_system
legacy_sku_aliases: []
stocking_status: special_order
---

# Roman Wallcovering Adhesives (PRO-880 / PRO-838 / PRO-999)

## What it is [manufacturer_stated]

The Roman family of wallcovering pastes — strippable (PRO-880 / PRO-838) and clay-based heavy-duty permanent (PRO-999) — that pair with commercial vinyl, non-woven, antimicrobial, and textile wallcoverings during install. Adhesives are install consumables, not standalone printable substrates, but they live in `substrates/` so compositions can reference them as part of the recipe.

## When to use [industry_standard]

- **PRO-880 Ultra Clear Strippable**: non-woven wallcovering (DreamScape Terralon), lightweight commercial vinyl, premium hospitality where clean removal is required at end of service. The 6-week cure window matters for strip-removability — installs that may be removed before 6 weeks should use a different adhesive.
- **PRO-838 Clear Strippable**: standard commercial Type II vinyl wallcovering, workhorse corporate and hospitality. Faster cure than 880; the default for most strippable installs.
- **PRO-999 Heavy-Duty Clay**: permanent-bond requirement, heavy commercial vinyl (20oz+), textured wallcoverings, high-traffic spaces where strip-removability is not required. Not for projects that may need removal.

## Hawaii context [honblue_standard]

Hawaii humidity matters for cure: per Roman spec, application + 4 days post-install need 35-65% RH and 55°F+. Hawaii's higher ambient humidity can extend cure time on the 6-week strippability window for PRO-880. Plan SME conversation around real-world cure observations.

## Primer pairing protocol [honblue_standard]

*(SME review layer — Install Lead.)*

Each Roman adhesive has a recommended primer pairing per substrate type. Install discipline depends on which primer goes with which adhesive + substrate combination. To be documented in detail by Install Lead.

## Related entries

- Wallcovering substrates that use these adhesives: `commercial-wallcovering`, `non-woven-wallcovering`, `antimicrobial-wallcovering`, `textile-wallcovering`
- Install labor: `wallcovering-install`
- Products that compose with these adhesives: `wallpaper-b2b`, `dry-erase-wall-system`

## Action items

- Install Lead: confirm primary stocked SKU (PRO-880 vs. PRO-838 default workhorse)
- Install Lead: document Roman primer pairing per substrate
- Decision: whether to split this entry into 3 SKU-specific entries or keep bundled
