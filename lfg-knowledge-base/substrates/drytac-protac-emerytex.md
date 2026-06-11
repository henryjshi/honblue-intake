---
id: drytac-protac-emerytex
display_name: Drytac Protac Emerytex (4 mil embossed monomeric calendared PVC laminate — R11 DIN slip-rated, 5-year outdoor)
manufacturer: Drytac Corporation
substrate_category: laminate
environment: [indoor, outdoor]
durability_class: medium
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from Drytac Protac Emerytex NA Technical Specification (2020) in HONBLUE's
  `Material Spec Sheets/Drytac-Protac-Emerytex-NA-TDS-1.pdf`.
  Confidence 9. Emerytex is Drytac's premium tier general-purpose laminate — distinct from
  Floortex 200 in that it offers 5-year outdoor durability vs 12 months, and carries the
  R11 DIN 51130 slip rating + EN 13036-4 / ASTM E303 Low Slip Potential.
  Spec confirmations:
   - 4 mil (100μ) embossed monomeric calendared PVC laminating film
   - Matte pebble textured finish
   - Pressure sensitive solvent acrylic adhesive (1 mil / 25μ)
   - 2-side PE coated, 1-side siliconized kraft release paper
   - UV protection: Yes
   - Outdoor durability: 5 Years
   - Slip rating EN 13036-4 / ASTM E303: PTV/BPN Low Slip Potential; Dry 64; Wet 36
   - Slip rating DIN 51130: R11
   - Fire Rating: Class 0
   - Service temperature range: -4°F to 203°F (-20°C to 95°C)
   - Application temperature: > 41°F (5°C)
   - Shelf Life: 2 Years
   - Storage: 59°F to 72°F (15°C to 22°C), 50-55% RH
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B8 NEW from Drytac Protac Emerytex NA TDS 2020)

aliases:
  - Protac Emerytex
  - Drytac Emerytex
  - Emerytex
  - emery-textured laminate
  - pebble-textured PVC laminate
  - R11 slip-rated laminate
  - 5-year outdoor laminate

suitable_use_contexts:
  - floor_traffic
  - indoor_temporary
  - indoor_permanent
  - outdoor_event_short
  - outdoor_temporary
  - outdoor_permanent     # 5 year outdoor durability supports outdoor permanent
  - pop_retail
  - wayfinding

not_suitable_for:
  - fleet
  - marine_adjacent
  - regulated_ada    # R11 + Low Slip Potential is good but verify ADA-specific compliance per project

typical_workflows:
  - laminate-roll-overlaminate

typical_finishes:
  - none  # Emerytex IS the finish layer

certifications:
  - astm_slip_resistant   # Low Slip Potential per ASTM E303 + R11 per DIN 51130
  - class_a_fire          # Class 0

# Source: Drytac Protac Emerytex NA TDS 2020
manufacturer_warranty_mainland:
  outdoor_durability: 5 Years
  service_temperature_range: -4°F to 203°F (-20°C to 95°C)
  application_temperature_minimum: 41°F (5°C)
  shelf_life: 2 Years
  storage_conditions: 59°F to 72°F (15°C to 22°C); 50-55% RH
  removability: permanent

# Physical characteristics — Source: Emerytex TDS
physical_characteristics:
  material: embossed monomeric calendared PVC
  film_thickness: 4 mil (100μ)
  adhesive_thickness: 1 mil (25μ)
  finish: matte pebble textured (embossed)
  uv_protection: yes
  release_liner: 2-side PE coated kraft; 1-side siliconized

# Slip resistance — Source: Emerytex TDS
slip_resistance:
  en_13036_4_astm_e303:
    classification: Low Slip Potential (PTV/BPN)
    dry_value: 64
    wet_value: 36
  din_51130: R11

# Application — Source: Emerytex TDS
application:
  primary_use_context: laminating mounted prints placed in high-traffic indoor and outdoor display areas
  marketed_use_cases:
    - tradeshow graphics
    - POP displays
    - mouse pads
    - counter mats
    - event signage
    - floor graphics
    - other signage where scuff-resistant finish is required
  fire_compliance_positioning: |
    Class 0 fire rating per UK standards for surface spread of flame — marketed as suitable for
    applications in public areas with strict fire regulations (airports, hotels, hospitals).
  process_settings:
    equipment: Roller Laminator
    temperature: Room temperature to 104°F (40°C)
    speed: 1 ft to 8 ft (0.3m to 2.5m) per minute
    press: NOT recommended

typical_widths: []
# Width not specified in NA TDS — confirm per supplier

adhesive_type: pressure sensitive solvent acrylic
removability: permanent
preferred_supplier: Drytac direct, Fellers, Grimco

substitute_substrates:
  direct_equivalent:
    - drytac-protac-floortex-200   # similar floor-graphic family; thicker (8 mil vs 4 mil) but shorter outdoor life (12 mo vs 5 yr)
  acceptable_substitute:
    - legacy-floorguard-laminate   # 5 mil pebble-textured Legacy alternative
    - 3m-3647-matte-floor-laminate # 3M matte floor laminate (sidewalk-rated; different warranty)
  emergency_substitute: []
substitute_notes: |
  Protac Emerytex's defining differentiator vs Floortex 200 is:
  - Thinner (4 mil vs 8 mil) — less bulk, easier roll lamination
  - Longer outdoor durability (5 years vs 12 months) — substantial gap; pick per customer
    longevity expectation
  - Carries R11 DIN 51130 slip rating in addition to EN 13036-4 Low Slip Potential —
    EU-regulated environments may specifically require R-rating
  Use Emerytex when customer wants premium 5-year outdoor durability with slip-resistance
  certification on a general-purpose laminate. Use Floortex 200 when paired with Polar Grip
  for documented Drytac paired-solution floor warranty.

source_documents:
  - Material Spec Sheets/Drytac-Protac-Emerytex-NA-TDS-1.pdf

division: lfg

# ===== Legal implications =====
legal_implications:
  - din-r11-slip-rating-disclosure              # R11 per DIN 51130 — EU-specific classification; verify project jurisdiction
  - five-year-outdoor-durability-disclosure     # 5-year outdoor durability is conditional on correct installation and exposure
  - class-0-fire-rating-jurisdictional-disclosure # Class 0 per UK standards; cross-reference to ASTM E-84 if US code applies
  - permanent-adhesive-removal-disclosure       # solvent acrylic permanent adhesive

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: laminate_overlaminate
legacy_sku_aliases: []
stocking_status: not_carried_verify_with_sme
---

# Drytac Protac Emerytex

## What it is [manufacturer_stated]

Per Drytac Protac Emerytex NA Technical Specification (2020, in `Material Spec Sheets/Drytac-Protac-Emerytex-NA-TDS-1.pdf`), Protac Emerytex is a **4 mil (100μ) embossed monomeric calendared PVC laminating film with a matte pebble textured finish**, coated with a pressure sensitive solvent acrylic adhesive and protected by a bleached kraft release paper coated on both sides with PE and siliconized on the release side.

The product carries **5-year outdoor durability**, **R11 slip rating per DIN 51130**, **Low Slip Potential per EN 13036-4 / ASTM E303** (Dry 64 / Wet 36), and **Class 0 fire rating** — making it Drytac's premium-tier general-purpose protective laminate for high-traffic indoor and outdoor display applications.

## When to use it [industry_standard]

The right protective laminate when ALL of the following apply:

- Customer needs medium-to-long outdoor durability (up to 5 years)
- Scuff resistance and slip resistance are both required
- Project is in a fire-regulated public area (airports, hotels, hospitals) where Class 0 / R11 rated finishes are specified
- General-purpose protection across floor + wall + display surfaces — Emerytex is not floor-exclusive (unlike Floortex 200's paired-solution positioning)

Common use cases (per Drytac TDS):

- Tradeshow graphics
- POP displays
- Mouse pads / counter mats
- Event signage
- Floor graphics (high traffic)
- Other signage where a scuff-resistant finish is required

## When not to use it [industry_standard]

- **Drytac paired-solution Floor warranty needed** — use Floortex 200 + Polar Grip
- **Fleet / marine_adjacent** — wrong substrate class
- **MCS-warranted system** — use 3M MCS-eligible laminate
- **Smooth gloss finish required** — Emerytex is pebble textured matte

## Manufacturer specifications [manufacturer_stated]

| Spec | Value |
|---|---|
| Film thickness | 4 mil (100μ) |
| Adhesive thickness | 1 mil (25μ) |
| Finish | Matte pebble textured (embossed) |
| Adhesive | Solvent Acrylic (PS) |
| Release liner | 2-side PE coated, 1-side siliconized kraft |
| UV protection | Yes |
| Outdoor durability | 5 Years |
| Slip — EN 13036-4 / ASTM E303 | Low Slip Potential; Dry 64 / Wet 36 |
| Slip — DIN 51130 | R11 |
| Fire rating | Class 0 |
| Service temp range | -4°F to 203°F (-20°C to 95°C) |
| Application temp | > 41°F (5°C) |
| Shelf life | 2 Years |
| Storage | 59-72°F, 50-55% RH |

## Process settings [manufacturer_stated]

Per Drytac TDS:

| Equipment | Temperature | Speed |
|---|---|---|
| Roller Laminator | Room temp to 104°F (40°C) | 1 ft to 8 ft (0.3m to 2.5m) per minute |
| Press | Not recommended | — |

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE stocking of Emerytex: TBD
- Standard roller-laminator settings: TBD
- Whether HONBLUE positions Emerytex as premium wall + floor multi-use laminate: TBD
- Documentation of which customer projects benefit from R11 DIN classification: TBD

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

- Hawaii 5-year outdoor durability claim should be tracked; high UV + tropical exposure may compress the rating
- Storage condition 50-55% RH is below Hawaii ambient — climate-controlled storage required to preserve shelf life

## Related entries

- Sibling Drytac laminates:
  - `drytac-protac-floortex-200` — 8-mil floor laminate (paired with Polar Grip)
- Workflows:
  - `laminate-roll-overlaminate` — primary workflow
- Alternatives:
  - `legacy-floorguard-laminate` — Legacy 5-mil pebble-textured
  - `3m-3647-matte-floor-laminate` — 3M matte sidewalk laminate (different warranty)

## Notes and history

Authored 2026-05-29 in B8 from Drytac Protac Emerytex NA TDS 2020.

**Action items:**

1. Confirm HONBLUE Emerytex stocking.
2. Document HONBLUE positioning vs Floortex 200 / 3M floor laminates.
3. Document Hawaii outdoor 5-year durability observations as projects accumulate.
