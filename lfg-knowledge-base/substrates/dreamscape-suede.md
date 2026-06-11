---
id: dreamscape-suede
display_name: DreamScape Suede (specialty suede surface specialization of commercial-wallcovering — peel-and-stick + paste-the-wall variants)
manufacturer: DreamScape
substrate_category: wallcovering

# Master / specialization (P-Taxo Step 3 — folded under commercial-wallcovering Option B)
master_substrate: false
specialization_of: commercial-wallcovering
environment: [indoor]
durability_class: long
source_type: manufacturer_stated
confidence_score: 6
confidence_notes: |
  Authored in sub-batch 29. DreamScape Suede is a peel-and-stick wallcovering variant with
  suede texture — distinct enough from the DreamScape commercial vinyl line to warrant its
  own entry per LFG-expert review.

  Use case: hospitality / spa / boutique retail where suede texture is the aesthetic spec.
  Cross-listed with `peel-and-stick-wallcovering` family for trade / B2B routing.

  GAPS for SME (Stan / Install Lead):
  (1) HONBLUE stocking — DreamScape Suede SKU + color palette
  (2) Whether installed by HONBLUE wallcovering install team or specialty install
  (3) shop.honblue.com mapping — Suede variant is one of the 4 B2C variants (Peel & Stick
      Suede + Paste the Wall Suede) per Sub-batch 25 SME blocker

  See `_vocabularies.md` for variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 deferred substrate authoring)
division: lfg

aliases:
  - DreamScape Suede
  - Suede wallcovering
  - peel-and-stick suede
  - paste-the-wall suede
  - hospitality suede wallpaper
  - B2C suede variant
  - shop.honblue.com Suede

suitable_use_contexts:
  - indoor_permanent
  - hospitality
  - spa
  - boutique_retail
  - residential_premium

not_suitable_for:
  - outdoor
  - vehicle
  - floor_traffic
  - high_touch_clean_cycle_heavy (suede texture vulnerable to abrasion + staining)

typical_workflows:
  - prepress-file-prep
  - latex-print-hp-latex
  - mount-rigid-to-substrate  # for sample boards / display mockups

typical_finishes:
  - matte suede (factory)
  - none (no overlam applied)

certifications: []
typical_widths:
  - 54 in roll

variants:
  - id: peel-stick-suede
    surface: matte_suede
    color: factory_options
    grade: specialty
    manufacturer_sku: "DreamScape Peel & Stick Suede"
    notes: "Self-adhesive peel-and-stick variant; shop.honblue.com B2C SKU"
  - id: paste-wall-suede
    surface: matte_suede
    color: factory_options
    grade: specialty
    manufacturer_sku: "DreamScape Paste the Wall Suede"
    notes: "Paste-applied trade variant; pairs with Roman PRO-880 strippable"

adhesive_type: pressure-sensitive (peel-and-stick variant) or paste-applied (trade variant)
removability: strippable
preferred_supplier: DreamScape direct, regional wallcovering distributors

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - peel-and-stick-wallcovering  # generic peel-and-stick family
    - commercial-wallcovering  # master entry — if vinyl-smooth Type II is acceptable substitute
    - textile-wallcovering  # premium textile-aesthetic alternative
  emergency_substitute: []

substitute_notes: |
  DreamScape Suede is the suede-texture spec. Substitution to standard peel-and-stick or vinyl
  loses the texture spec; substitution to textile-wallcovering is the closest premium
  texture alternative.

source_documents:
  - Material Spec Sheets/  # DreamScape Suede spec sheet (if in HONBLUE folder)

legal_implications:
  - texture-substitution-disclosure
  - cleaning-protocol-disclosure  # suede is vulnerable to abrasion + staining

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: wallcovering
legacy_sku_aliases: []
stocking_status: not_carried_verify_with_sme
---

# DreamScape Suede

Specialty suede-texture peel-and-stick (and paste-the-wall) wallcovering variant from DreamScape. Suede aesthetic for hospitality lobbies, spa interiors, boutique retail. Distinct from DreamScape's commercial vinyl Type II + Terralon non-woven lines.

## When to use [industry_standard]

- **Hospitality lobby accent walls** — suede texture is the design spec
- **Spa / boutique retail interiors** — soft tactile aesthetic
- **Residential premium decor** — high-end home accent walls
- **B2C shop.honblue.com Suede SKUs** — Peel & Stick Suede / Paste the Wall Suede

## Related entries

- Adjacent: [`peel-and-stick-wallcovering`], [`commercial-vinyl-wallcovering`], [`non-woven-wallcovering`], [`textile-wallcovering`]
- Adhesives (for paste-the-wall): [`roman-wallcovering-adhesives`]
- Product: [`wallpaper-b2b`], [`wall-art-poster-print`] (decor application)
