---
id: acrylic-backlit-face
display_name: Acrylic Sheet — Backlit Face (3/16"–1/4" translucent white for channel letters + light boxes)
manufacturer: multiple (Plaskolite Sign White; ACRYLITE 030-2; Plexiglas WT 7328; others)
substrate_category: rigid_acrylic
environment: [indoor, outdoor]
durability_class: long
source_type: manufacturer_stated
confidence_score: 8
confidence_notes: |
  Authored from Plaskolite Sign Selector Guide (`Plaskolite msc189_sign-selector-guide.pdf`),
  ACRYLITE white diffusion datasheets, and industry-standard backlit channel letter face spec.
  Split from legacy `acrylic-sheet` umbrella in sub-batch 29.

  Translucent white acrylic specifically formulated for backlit LED-illuminated signage —
  channel letter faces, light box panels, edge-lit signage. Diffusion + light transmission
  tuned for even illumination without LED hot-spots. NOT the same as clear acrylic painted
  white (which would not diffuse properly).

  Standard spec: 3/16" or 1/4" white translucent cast (or extruded for budget). 7328
  Plexiglas, 030-2 ACRYLITE, and Sign White Plaskolite are the manufacturer-spec translucent
  light-transmission acrylics for this use case.

  See `_vocabularies.md` for variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 acrylic split)
division: lfg

aliases:
  - backlit acrylic face
  - translucent white acrylic
  - channel letter face acrylic
  - light box face acrylic
  - sign white acrylic
  - Plaskolite Sign White
  - ACRYLITE 030-2
  - Plexiglas WT 7328
  - LED diffuser acrylic
  - 7328 white
  - white translucent acrylic
  - LED face material

suitable_use_contexts:
  - backlit_channel_letter
  - light_box
  - illuminated_signage
  - edge_lit
  - indoor_permanent
  - outdoor_permanent

not_suitable_for:
  - vehicle
  - floor_traffic
  - dimensional_letter_non_backlit (use acrylic-dimensional for cast clear)
  - generic_flat_sign (use acrylic-flat-panel)
  - clear_optical (use acrylic-flat-panel or acrylic-dimensional clear cast)

typical_workflows:
  - prepress-file-prep
  - cnc-router-fabricate  # cutting to letter outline
  - laser-cut  # alternative for clean diffusion-grade cut
  - flatbed-print-hp-r2000  # surface print less common; usually face vinyl applied
  - mount-rigid-to-substrate  # cut vinyl color applied to face

typical_finishes:
  - none (raw cut edge; backlit face usually surrounded by aluminum can return)
  - edge-painted (color-matched if edge is visible)

certifications: []
typical_widths:
  - 4ft x 8ft (standard sheet)
  - 5ft x 10ft (specialty)
  - cut-to-size from larger sheets

variants:
  - id: 3-16-white-translucent-cast
    thickness: 3/16 in
    surface: gloss
    color: white_translucent
    cast_or_extruded: cast
    grade: sign_grade
    manufacturer_sku: "Plaskolite Sign White / ACRYLITE 030-2 / Plexiglas WT 7328"
    notes: "Workhorse channel letter face; LED-diffusion-tuned"
  - id: 1-4-white-translucent-cast
    thickness: 1/4 in
    surface: gloss
    color: white_translucent
    cast_or_extruded: cast
    grade: sign_grade
    manufacturer_sku: "Plaskolite Sign White / ACRYLITE 030-2 / Plexiglas WT 7328"
    notes: "Heavy-duty channel letter face; larger letters; reduced flex"
  - id: 3-16-white-translucent-extruded
    thickness: 3/16 in
    surface: gloss
    color: white_translucent
    cast_or_extruded: extruded
    grade: general_purpose
    notes: "Budget channel letter face; smaller letters; lower-cost projects"
  - id: 1-4-white-translucent-extruded
    thickness: 1/4 in
    surface: gloss
    color: white_translucent
    cast_or_extruded: extruded
    grade: general_purpose
    notes: "Budget heavier face stock"

adhesive_type: N/A
removability: permanent
preferred_supplier: TAP Plastics, Piedmont Plastics, Glantz Sign Supply (specialty channel letter face supplier), regional distributors

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - 3m-3635  # 3M Scotchcal translucent vinyl applied to clear acrylic — film-based backlit face alternative
    - polycarbonate  # impact-resistant alternative for vandalism-prone exterior backlit
  emergency_substitute:
    - acrylic-flat-panel  # clear with painted white face is a poor substitute — doesn't diffuse evenly; use only as emergency

substitute_notes: |
  Translucent white acrylic is purpose-formulated for LED diffusion. Substituting clear
  acrylic painted white produces visible LED hot-spots and uneven illumination — never use as
  a quality substitute. The 3M 3635 Light Management Film series is a film-based alternative
  for projects that want graphic detail beyond what cut vinyl on translucent face can provide.

source_documents:
  - Material Spec Sheets/Plaskolite msc189_sign-selector-guide.pdf
  - Material Spec Sheets/Plaskolite capabilities-brochure.pdf

legal_implications:
  - cast-vs-extruded-substitution-disclosure
  - brand-specification-disclosure
  - led-hot-spot-disclaimer  # LED placement + acrylic thickness combination affects diffusion quality
  - color-shift-over-time-disclosure  # LED color temperature shifts over service life; affects "white" face appearance

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: rigid_board
legacy_sku_aliases: []
stocking_status: stocked
---

# Acrylic Sheet — Backlit Face (translucent white channel letter + light box)

## What it is [industry_standard]

Translucent white cast acrylic specifically engineered for LED-illuminated signage — channel letter faces, light box panels, edge-lit signage. The diffusion + light transmission balance is tuned to deliver even face illumination without visible LED hot-spots.

Standard manufacturer SKUs: Plaskolite Sign White, ACRYLITE 030-2, Plexiglas WT 7328. These are the LED-spec translucents — distinct from generic white acrylic (which is opaque) and clear acrylic painted white (which doesn't diffuse evenly).

## When to use it [industry_standard]

- **Channel letter faces** — backlit storefront channel letters with LED modules inside aluminum returns
- **Light box panels** — illuminated cabinet signage with face panel + LED + diffuser stack
- **Edge-lit signage** — premium edge-lit dimensional where light enters through the edge and diffuses through the face
- **Drum signage** — illuminated cylindrical / curved signage
- **Backlit menu boards / pos signage** — restaurant menus with LED illumination behind translucent face with vinyl graphics
- **Halo-lit dimensional** — when the dimensional letter wants face illumination instead of or in addition to halo (rare; more common is clear cast for halo + opaque returns)

## When not to use it [industry_standard]

- **Non-illuminated dimensional letters** — use `acrylic-dimensional` cast clear (or colored)
- **Generic flat sign / POP** — use `acrylic-flat-panel`
- **Backlit applications wanting graphic detail** — translucent face + cut vinyl color is the cheap approach; 3M 3635 Light Management Film is the premium approach for complex backlit graphics
- **Outdoor with vandalism risk** — polycarbonate is the impact-resistant alternative for storefront-level channel letter face stock

## Variants stocked (typical)

See `variants:` in frontmatter. Stocking confirmation by Stan (SME). Standard channel letter face is 3/16" or 1/4" white translucent cast in 4×8 sheets.

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- Stan: confirm channel letter face stocking (which thickness is workhorse — 3/16" or 1/4"?)
- Stan: confirm specialty diffusion variants stocked (Day-Night / colored translucents) vs. cut-to-order
- Dave: confirm CNC routing of translucent face — cuts cleanly without yellowing
- Dave: confirm channel letter fabrication capability in-house (face cut + aluminum returns + LED modules + back panel) — this is the highest-value acrylic application but a known SME blocker (sub-batch 21 / 25 captured this)
- Install: confirm channel letter mounting standards (raceway / flush / halo) — already in [`backlit-signage`] product entry

## Hawaii context [industry_standard + honblue_standard]

Translucent white acrylic in tropical outdoor service: cast performs well over multi-decade exposure with very minor yellowing over years. LED color temperature drift over service life is a larger visual factor than acrylic yellowing for most channel letter installations. Salt-air-adjacent: acrylic itself is impervious; LED module reliability and aluminum return corrosion are the real failure modes.

## Related entries

- For non-backlit dimensional: [`acrylic-dimensional`]
- For thin flat-panel work: [`acrylic-flat-panel`]
- Film-based backlit alternative: [`3m-3635`] Light Management Film series + [`3m-3630`] Scotchcal Translucent cut vinyl
- Product: [`backlit-signage`] (the parent product entry)

## Notes and history

Split from the legacy `acrylic-sheet` umbrella in sub-batch 29 to surface the channel-letter-face use case as a distinct intake routing path.
