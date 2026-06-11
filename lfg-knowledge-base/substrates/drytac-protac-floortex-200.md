---
id: drytac-protac-floortex-200
display_name: Drytac Protac Floortex 200 (8 mil scuff-resistant matte textured PVC floor laminate — EN 13036-4 Low Slip Potential)
manufacturer: Drytac Corporation
substrate_category: laminate
environment: [indoor, outdoor]
durability_class: short
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from Drytac Polar Grip + Protac Floortex 200 Paired Solution Technical Specifications
  literature (2020) in HONBLUE's `Material Spec Sheets/Drytac-Polar-Grip-Protac-Floortex-200-Paired-Solution-Literature.pdf`.
  Confidence 9. Protac Floortex 200 is the COMPANION LAMINATE in Drytac's paired floor-graphic
  solution; partner with Polar Grip base film (separate entry `drytac-polar-grip`).
  Spec confirmations:
   - 8 mil (200μ) monomeric PVC protective laminating film
   - Scuff-resistant, textured matte finish
   - Permanent solvent acrylic adhesive
   - 135 gsm 1-side siliconised PE-coated kraft release liner
   - Film contains UV stabilisers (UV protection to underlying image)
   - 12 months outdoor durability
   - Slip rating EN 13036-4: Low Slip Potential
   - Pendulum Test Value (PTV): 72 Dry / 41 Wet
   - Fire Rating: Class 0 (BS 476 Part 6 and 7)
   - Service temperature range: -4°F to 203°F (-20°C to 95°C)
   - Application temperature: > 41°F (5°C)
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B8 NEW from Drytac Paired Solution Literature 2020)

aliases:
  - Protac Floortex 200
  - Drytac Floortex
  - Floortex 200
  - Drytac floor laminate
  - PVC floor laminate
  - low slip potential floor laminate

suitable_use_contexts:
  - floor_traffic
  - indoor_temporary
  - indoor_permanent
  - outdoor_event_short
  - outdoor_temporary
  - pop_retail
  - wayfinding

not_suitable_for:
  - fleet
  - marine_adjacent
  - regulated_ada  # Low Slip Potential is good but verify ADA-specific compliance per project
  - outdoor_permanent  # 12-month outdoor durability max

typical_workflows:
  - laminate-roll-overlaminate

typical_finishes:
  - none  # Floortex 200 IS the finish layer

certifications:
  - astm_slip_resistant   # Low Slip Potential per EN 13036-4 — slip-resistance certified
  - class_a_fire          # Class 0 per BS 476 Part 6 and 7

# Source: paired solution literature
manufacturer_warranty_mainland:
  outdoor_durability: 12 months (when paired with Polar Grip per Drytac paired solution)
  service_temperature_range: -4°F to 203°F (-20°C to 95°C)
  application_temperature_minimum: 41°F (5°C)
  removability: permanent

# Physical characteristics — Source: paired solution literature
physical_characteristics:
  material: monomeric PVC
  film_thickness: 8 mil (200μ)
  adhesive_thickness: 0.8 mil (20μ)
  total_thickness: 8.8 mil (220μ)
  finish: matte textured
  scuff_resistance: yes (per literature)
  uv_protection: yes (film contains UV stabilisers)
  release_liner: 135 gsm 1-side siliconised PE coated kraft

# Slip resistance — Source: paired solution literature
slip_resistance:
  en_13036_4_rating: Low Slip Potential
  pendulum_test_value_dry: 72
  pendulum_test_value_wet: 41
  classification_use: floor-traffic safety for foot-traffic graphic surfaces

# Application — Source: paired solution literature
application:
  primary_use_context: floor graphics (paired with Polar Grip base film); high-traffic indoor/outdoor mounted prints
  paired_base_film: Polar Grip (see `drytac-polar-grip`)
  fire_rating:
    bs_476_parts_6_and_7: Class 0

typical_widths:
  - up to 60in (1524mm — paired solution literature notes Polar Grip is 1524mm; Floortex 200 typically matches)

adhesive_type: permanent solvent acrylic, pressure sensitive
removability: permanent
preferred_supplier: Drytac direct, Fellers, Grimco

substitute_substrates:
  direct_equivalent:
    - 3m-3645-floor-laminate   # 3M MCS-warranted floor laminate (UL 4R14, different warranty path)
    - legacy-floorguard-laminate # 5-mil Legacy floor laminate (different slip rating standards)
  acceptable_substitute:
    - drytac-protac-emerytex   # Drytac's premium 4-mil emery-textured laminate (5-yr outdoor)
  emergency_substitute: []
substitute_notes: |
  Protac Floortex 200 is part of Drytac's documented paired floor-graphic solution with Polar
  Grip. Substituting AWAY to a non-Drytac laminate voids the Drytac paired-solution warranty.
  Substitutes:
  - 3M 3645 + 3M IJ40 = MCS-warranted alternative (3M warranty)
  - Legacy Floorguard 5 mil + matching base film = Legacy warranty path
  - Drytac Protac Emerytex 4 mil = sibling Drytac laminate with 5-yr outdoor durability and
    R11 DIN slip rating
  Choose based on customer warranty preference, slip-rating jurisdictional requirement, and
  indoor vs outdoor longevity expectation.

source_documents:
  - Material Spec Sheets/Drytac-Polar-Grip-Protac-Floortex-200-Paired-Solution-Literature.pdf

division: lfg

# ===== Legal implications =====
legal_implications:
  - en-13036-4-slip-rating-disclosure         # Low Slip Potential is a specific EN classification; not equivalent to UL 4R14
  - paired-solution-warranty-clause            # Drytac warranty applies when paired with Polar Grip specifically
  - bs-476-fire-rating-disclosure              # Class 0 per BS 476 — UK/EU standard; cross-reference to ASTM E-84 if US code applies
  - twelve-month-outdoor-durability-disclosure # 12-month outdoor durability is floor-traffic and installation dependent
  - permanent-adhesive-removal-disclosure      # solvent acrylic permanent adhesive; floor surface damage on removal possible

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: laminate_overlaminate
legacy_sku_aliases:
  - JET1149-01F
stocking_status: stocked
---

# Drytac Protac Floortex 200

## What it is [manufacturer_stated]

Per Drytac's Paired Floor Graphic Solution Technical Specifications literature (2020, in `Material Spec Sheets/Drytac-Polar-Grip-Protac-Floortex-200-Paired-Solution-Literature.pdf`), Protac Floortex 200 is an **8 mil (200μ) monomeric PVC protective laminating film with a scuff-resistant, textured matte finish**, coated on one side with a pressure sensitive solvent acrylic adhesive and protected by a single-side siliconised PE-coated kraft release liner.

The defining product feature is the **EN 13036-4 Low Slip Potential** rating with documented Pendulum Test Values of **72 Dry / 41 Wet** — confirming foot-traffic safety for indoor and outdoor floor-graphic applications. The film also contains UV stabilisers to protect the underlying printed image.

## When to use it [industry_standard]

The right laminate when ALL of the following apply:

- Customer needs a floor graphic with documented slip-resistance certification (EN 13036-4 Low Slip Potential)
- Service life expectation is up to 12 months
- Project jurisdictional code accepts BS 476 Class 0 fire rating (or there's an equivalent ASTM E-84 path documented)
- HONBLUE's Drytac warranty path is preferred over 3M MCS

Common use cases:

- **Retail floor graphics**: aisle directional, promotional, brand
- **Hospitality / event floor graphics**: hotel lobby, conference floor wayfinding, tradeshow booth floors
- **Outdoor short-term floor graphics**: event entrances, festival walkways (up to 12 months)
- **Tradeshow graphics, POP displays, mouse pads, counter mats, event signage, floor graphics, and other signage where a scuff-resistant finish is required** (per Drytac product positioning)

## When not to use it [industry_standard]

- **Outdoor permanent applications** — 12-month outdoor durability max
- **MCS-warranted system requirements** — use 3M 3645 + IJ40
- **Fleet / marine_adjacent** — wrong substrate class
- **Regulated ADA-specific projects** — verify EN 13036-4 Low Slip Potential satisfies project ADA compliance requirements (may require additional certification)

## Manufacturer specifications [manufacturer_stated]

| Spec | Value |
|---|---|
| Film thickness | 8 mil (200μ) |
| Adhesive thickness | 0.8 mil (20μ) |
| Total thickness | 8.8 mil (220μ) |
| Finish | Matte textured, scuff-resistant |
| Adhesive | Permanent Solvent Acrylic (PS) |
| Release liner | 135 gsm 1-side siliconised PE coated kraft |
| Application temp | > 41°F (5°C) |
| Service temp range | -4°F to 203°F (-20°C to 95°C) |
| Outdoor durability | 12 months |
| Slip rating (EN 13036-4) | Low Slip Potential |
| PTV Dry / Wet | 72 / 41 |
| Fire rating (BS 476 Parts 6 & 7) | Class 0 |
| UV protection | Yes (UV stabilisers in film) |

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE stocking of Floortex 200: TBD
- Standard roller laminator settings for the 8-mil construction: TBD
- Whether HONBLUE keeps the 60" wide stocked vs orders to job: TBD
- Documentation of customer's jurisdictional acceptance of EN 13036-4 / BS 476 fire rating: TBD

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

- Hawaii floor-graphic outdoor durability typically tracks Drytac's 12-month claim for indoor; outdoor tropical exposure in high-traffic tourist areas may shorten the rating
- Hawaii regulatory environment may require ASTM E-84 (US standard) verification beyond the BS 476 Class 0 rating

## Related entries

- Paired base film (Drytac paired solution):
  - `drytac-polar-grip` — 3.2 mil PVC base film; documented paired warranty
- Workflows:
  - `laminate-roll-overlaminate` — primary workflow
- Alternative floor laminates:
  - `3m-3645-floor-laminate` — UL 4R14 classified, MCS-warranted alternative
  - `legacy-floorguard-laminate` — 5-mil Legacy alternative
  - `drytac-protac-emerytex` — Drytac premium 4-mil emery-textured (5-yr outdoor)

## Notes and history

Authored 2026-05-29 in B8 from Drytac Paired Solution Technical Specifications 2020.

**Action items:**

1. Confirm HONBLUE Floortex 200 stocking.
2. Document HONBLUE Drytac vs 3M warranty path preference per project type.
3. Document jurisdictional code path (BS 476 vs ASTM E-84) per customer base.
