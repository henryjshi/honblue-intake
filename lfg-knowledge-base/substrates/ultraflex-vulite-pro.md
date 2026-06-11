---
id: ultraflex-vulite-pro
display_name: UltraFlex Vulite Pro (premium backlit-capable banner)
manufacturer: Ultraflex Systems
substrate_category: banner_scrim
environment: [indoor, outdoor]
durability_class: long
source_type: manufacturer_stated
confidence_score: 7
confidence_notes: |
  Authored in sub-batch 29 from `Material Spec Sheets/UltraFlex Vulite-Pro.pdf`. UltraFlex
  Vulite Pro is a premium banner substrate engineered for backlit-capable applications —
  light boxes that use banner-style flexible substrates rather than rigid acrylic faces.

  Use case: large-format backlit signage at scale that would be cost-prohibitive in rigid
  acrylic; illuminated tradeshow displays; backlit storefront signage.

  GAPS for SME (Stan / Dave):
  (1) HONBLUE stocking
  (2) Workflow validation — backlit Vulite Pro print + light box assembly path
  (3) Whether HONBLUE produces or outsources backlit light box assembly with Vulite Pro

  See `_vocabularies.md` for variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 deferred substrate authoring)
division: lfg

aliases:
  - UltraFlex Vulite Pro
  - Vulite Pro banner
  - backlit banner
  - illuminated banner substrate
  - premium backlit-capable banner

suitable_use_contexts:
  - indoor_permanent
  - outdoor_permanent
  - illuminated_signage
  - backlit_signage
  - light_box
  - tradeshow_backlit

not_suitable_for:
  - vehicle
  - floor_traffic
  - cost_sensitive_banner (use scrim-banner)
  - rigid_face_required (use acrylic-backlit-face)

typical_workflows:
  - prepress-file-prep
  - latex-print-hp-latex
  - laminate-roll-overlaminate  # for protective overcoat as needed

typical_finishes:
  - none (raw banner)
  - cold-roll overlam (outdoor service)

certifications: []
typical_widths:
  - 54 in roll
  - 63 in roll
  - 98 in roll

variants:
  - id: 13oz-backlit
    surface: matte
    color: white_translucent_diffusion
    grade: specialty
    manufacturer_sku: "UltraFlex Vulite Pro 13oz"
    notes: "Backlit-capable 13oz; light box face stock"

adhesive_type: N/A
removability: permanent
preferred_supplier: UltraFlex Systems direct, regional banner distributors

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - ultraflex-frontlit  # frontlit alternative
    - acrylic-backlit-face  # rigid backlit alternative for permanent installations
  emergency_substitute:
    - scrim-banner  # not backlit-spec'd; emergency only

substitute_notes: |
  Vulite Pro is purpose-built for backlit light box applications. Substituting standard banner
  loses the diffusion + light-transmission tuning that prevents visible LED hot-spots.

source_documents:
  - Material Spec Sheets/UltraFlex Vulite-Pro.pdf

legal_implications:
  - backlit-spec-disclosure

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: banner_substrate
legacy_sku_aliases:
  - JET1169
stocking_status: stocked
---

# UltraFlex Vulite Pro

Premium UltraFlex banner substrate engineered for backlit light box applications — diffusion + light-transmission characteristics deliver even face illumination at banner-substrate cost vs. rigid acrylic face stock.

## Related entries

- Frontlit alternative: [`ultraflex-frontlit`]
- Rigid backlit alternative: [`acrylic-backlit-face`]
- Adjacent banners: [`scrim-banner`], [`blockout-banner`]
- Product: [`backlit-signage`], [`tradeshow-display`] backlit variants
