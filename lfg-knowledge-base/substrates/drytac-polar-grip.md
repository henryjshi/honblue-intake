---
id: drytac-polar-grip
display_name: Drytac Polar Grip (3.2 mil polymeric PVC floor/wall print film with aggressive grey acrylic adhesive)
manufacturer: Drytac Corporation
substrate_category: film_wall_floor  # specialty floor-graphic print film (not a wrap film, not a window film)
environment: [indoor, outdoor]
durability_class: short
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from Drytac Polar Grip + Protac Floortex 200 Paired Solution Technical Specifications
  literature (2020) in HONBLUE's `Material Spec Sheets/Drytac-Polar-Grip-Protac-Floortex-200-Paired-Solution-Literature.pdf`.
  Confidence 9. Polar Grip is the BASE PRINT FILM (analogous to 3M IJ40 in the floor-graphic
  composition); Protac Floortex 200 is the COMPANION LAMINATE — separate entry
  `drytac-protac-floortex-200`.
  Spec confirmations from the paired-solution literature:
   - Polar Grip is 3.2 mil (80μ) premium white polymeric self-adhesive PVC film
   - High coat weight, permanent, pressure sensitive grey acrylic adhesive
   - Gloss or Matte White Polymeric PVC face
   - 143 gsm Poly Coated Kraft release liner
   - Aggressive adhesive: suitable for graphic applications where flexibility and high bond
     adhesion are desired (floor and wall applications including textured surfaces)
   - Compatible ink systems: (Eco) Solvent, Latex, UV
   - Widths up to 1524mm
   - Fire ratings: Class C -s1,d0 (EN 13501-1) / Class A or 0 (ASTM E-84) / PASS (CAN/ULC-S102)
   - Application temperature: > -5°F (-20°C)
   - Service temperature range: -49°F to 230°F (-45°C to 110°C)
   - Up to 12 months outdoor durability (floor-traffic and correct installation dependent)
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B8 NEW from Drytac Polar Grip + Protac Floortex 200 Paired Solution Literature 2020)

aliases:
  - Polar Grip
  - Drytac Polar
  - Polar Grip Gloss
  - Polar Grip Matte
  - Drytac floor film
  - aggressive-adhesive floor print film
  - textured-surface floor graphic film
  - grey acrylic adhesive PVC film

suitable_use_contexts:
  - indoor_temporary
  - indoor_permanent
  - outdoor_event_short
  - outdoor_temporary
  - floor_traffic
  - pop_retail
  - wayfinding

not_suitable_for:
  - fleet
  - marine_adjacent
  - regulated_ada
  - outdoor_permanent  # 12-month max outdoor durability

typical_workflows:
  - prepress-file-prep
  - latex-print-hp-latex  # latex compatible per spec
  - flatbed-print-hp-r2000  # UV inkjet path
  # eco-solvent printing path if HONBLUE has that press (not yet drafted)
  - laminate-roll-overlaminate  # pairs with drytac-protac-floortex-200 or other Protac laminate
  - zund-contour-cut

typical_finishes:
  - drytac-protac-floortex-200  # the documented paired laminate
  - drytac-protac-emerytex      # alternative Drytac laminate for general matte protection

certifications:
  - class_a_fire   # ASTM E-84 Class A or 0
  # EN 13501-1 Class C -s1,d0 — not in current cert vocab
  # CAN/ULC-S102 PASS — not in current cert vocab

# Source: Drytac Paired Solution Technical Specifications 2020
manufacturer_warranty_mainland:
  outdoor_durability: up to 12 months (floor-traffic and correct installation dependent)
  service_temperature_range: -49°F to 230°F (-45°C to 110°C)
  application_temperature_minimum: -5°F (-20°C)  # exceptional — most films are 41°F+
  removability: permanent

# Physical characteristics — Source: paired solution literature
physical_characteristics:
  material: polymeric PVC, self-adhesive
  film_thickness: 3.2 mil (80μ)
  adhesive_thickness: 1.4 mil (35μ)
  total_thickness: 4.6 mil (116.8μ)
  finish_options:
    - Gloss
    - Matte
  color: white
  adhesive: high coat weight grey permanent acrylic (pressure sensitive)
  release_liner: 143 gsm poly-coated kraft
  unique_feature: grey adhesive (vs typical clear) — helps with bond visibility on translucent / textured substrates

# Application — Source: paired solution literature
application:
  primary_use_context: floor graphics (paired with Protac Floortex 200 laminate); textured-surface wall graphics where aggressive adhesion is needed
  ink_compatibility:
    - eco-solvent
    - solvent
    - latex
    - UV
  paired_laminate: Protac Floortex 200 (Drytac documented paired solution; see `drytac-protac-floortex-200`)
  fire_ratings:
    en_13501_1: Class C -s1,d0
    astm_e_84: Class A or 0
    can_ulc_s102: PASS

typical_widths:
  - up to 60in (1524mm)

adhesive_type: high coat weight permanent grey acrylic, pressure sensitive
removability: permanent
preferred_supplier: Drytac direct, Fellers, Grimco

substitute_substrates:
  direct_equivalent:
    - 3m-ij40            # closest 3M equivalent — also a floor-graphic base film
  acceptable_substitute:
    - 3m-ij35            # if MCS matrix doesn't require floor-specific film and budget is constrained
  emergency_substitute: []
substitute_notes: |
  Polar Grip's distinctive feature is the high-coat-weight GREY acrylic adhesive — engineered
  for aggressive bond on textured or low-energy floor and wall substrates where standard clear
  acrylic adhesives may fail. The 3M analog is IJ40 (also floor-targeted), but the chemistries
  and warranties differ:
  - 3M IJ40 + 3M 3645 laminate = MCS-warranted floor-graphic composition (3M warranty)
  - Drytac Polar Grip + Protac Floortex 200 = Drytac paired solution (Drytac warranty)
  These are NOT interchangeable warranty-wise — substituting between them voids the original
  manufacturer's MCS / paired-solution coverage. Specify per customer requirements.

source_documents:
  - Material Spec Sheets/Drytac-Polar-Grip-Protac-Floortex-200-Paired-Solution-Literature.pdf

division: lfg

# ===== Legal implications =====
legal_implications:
  - twelve-month-outdoor-durability-disclosure  # 12-month outdoor durability is floor-traffic and correct-installation dependent
  - paired-solution-warranty-clause             # Drytac warranty applies when paired with Protac Floortex 200 specifically
  - aggressive-adhesive-removability-disclosure # high coat weight grey acrylic is permanent; surface damage on removal possible
  - fire-rating-jurisdictional-disclosure       # ASTM E-84 Class A or 0 + EN 13501-1 Class C s1,d0 — verify per project code

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: specialty
legacy_sku_aliases: []
stocking_status: not_carried_verify_with_sme
---

# Drytac Polar Grip

## What it is [manufacturer_stated]

Per Drytac's Paired Floor Graphic Solution Technical Specifications literature (2020, in `Material Spec Sheets/Drytac-Polar-Grip-Protac-Floortex-200-Paired-Solution-Literature.pdf`), Polar Grip is a **3.2 mil (80μ) premium white polymeric self-adhesive PVC film** with a high coat weight, permanent, pressure sensitive **grey acrylic adhesive** protected by a 143gsm poly coated kraft release liner.

The film's unique aggressive adhesive makes it suitable for graphic applications where flexibility and high bond adhesion are desired — primary use case is floor graphics, but the aggressive bond also enables textured-surface wall applications where standard clear acrylic adhesives may fail.

## When to use it [industry_standard]

The right floor-graphic base film when:

- Customer needs an indoor or short-term outdoor floor graphic (up to 12 months outdoor)
- Surface texture or substrate type requires aggressive adhesion beyond standard clear acrylic
- Drytac warranty path is preferred over 3M MCS warranty path
- Customer wants both gloss and matte white face options on a single product family
- Cold-weather installation is a factor (Polar Grip's -5°F (-20°C) minimum application temperature is exceptional)

Common use cases (extends Drytac literature claims):

- **Retail floor graphics**: directional, brand callouts, promotional
- **Event venue floor graphics**: tradeshow booth floors, conference floor wayfinding
- **Cold-environment installations**: refrigerated retail, ice-rink-adjacent applications (rare in Hawaii but applicable for mainland customers)
- **Textured-surface wall graphics**: where aggressive adhesion is needed for textured / low-energy walls

## When not to use it [industry_standard]

- **Long-term outdoor applications** — 12-month outdoor durability max
- **Fleet / marine_adjacent** — wrong substrate class
- **MCS-warranted system requirements** — use 3M IJ40 + 3645 composition for 3M MCS coverage
- **Easy-removal projects** — the aggressive grey acrylic adhesive is engineered for permanent bond; removal may damage surface

## Manufacturer specifications [manufacturer_stated]

| Spec | Value |
|---|---|
| Film thickness | 3.2 mil (80μ) |
| Adhesive thickness | 1.4 mil (35μ) |
| Total thickness | 4.6 mil (116.8μ) |
| Face | Gloss or Matte White Polymeric PVC |
| Adhesive | High Coat Weight Grey Permanent Acrylic (PS) |
| Release liner | 143 gsm Poly Coated Kraft |
| Application temp | > -5°F (-20°C) |
| Service temp range | -49°F to 230°F (-45°C to 110°C) |
| Outdoor durability | Up to 12 months (floor-traffic dependent) |
| Width | Up to 1524mm (60in) |
| Ink compatibility | (Eco) Solvent, Latex, UV |
| Fire — EN 13501-1 | Class C -s1,d0 |
| Fire — ASTM E-84 | Class A or 0 |
| Fire — CAN/ULC-S102 | PASS |

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when finishing operator / Stan reviews.)*

- HONBLUE stocking of Polar Grip: TBD
- Whether HONBLUE pairs with Protac Floortex 200 vs other laminates: TBD
- Print parameters on HP Latex L360: TBD
- Standard outgassing / dwell time: TBD
- Hawaii high-humidity bond observations: TBD

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

- Hawaii floor-graphic durability typically tracks mainland for indoor applications
- Outdoor floor-traffic in tourist-heavy areas (Waikiki sidewalks, beach-adjacent retail) may reduce the 12-month outdoor durability rating significantly
- Application temperature minimum of -5°F is irrelevant in Hawaii (always installable)

## Related entries

- Companion laminate (Drytac paired solution):
  - `drytac-protac-floortex-200` — 8 mil PVC matte textured laminate; carries Drytac slip rating
- Alternative laminates compatible with Polar Grip:
  - `drytac-protac-emerytex` — 4 mil pebble-textured laminate; 5-yr outdoor durability
- 3M MCS-equivalent composition:
  - `3m-ij40` + `3m-3645-floor-laminate` — 3M MCS-warranted floor graphic system
- Workflows:
  - `laminate-roll-overlaminate` — pairs with Protac Floortex 200 or other laminate

## Notes and history

Authored 2026-05-29 in B8 from Drytac Paired Solution Technical Specifications 2020.

**Action items:**

1. Confirm HONBLUE Polar Grip stocking with Stan.
2. Document HONBLUE's preferred Drytac vs 3M floor-graphic composition (warranty path matters).
3. Document Hawaii high-humidity adhesion observations.
