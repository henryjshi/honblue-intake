---
id: legacy-floorguard-laminate
display_name: Legacy Floor Laminate 5 mil (pressure-sensitive matte pebble-textured monomeric PVC floor laminate)
manufacturer: Legacy
substrate_category: laminate
environment: [indoor, outdoor]
durability_class: medium
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from Legacy Floor Laminate 5 mil Pressure Sensitive Technical Specification in
  HONBLUE's `Material Spec Sheets/Legacy Floorguard Lam.pdf`.
  Confidence 9. Construction is functionally equivalent to Drytac's Floortex / Emerytex
  product class — monomeric soft calendared PVC + acrylic adhesive + pebble texture +
  multi-standard slip rating.
  Spec confirmations:
   - 5 mil (100μ) monomeric soft calendared PVC laminating film
   - Matte pebble textured finish
   - Pressure sensitive acrylic adhesive
   - 2-side PE coated, 1-side siliconised kraft release liner
   - Outdoor durability: 5 Years (ink dependent)
   - Fire Ratings: Class 0 (BS 476 Part 6 and 7), Class 1 or A (ASTM E-84)
   - PASS (FDA 21 CFR 177.1975)
   - Slip ratings: Low Slip Potential (EN 13036-4), R 11 (DIN 51130:2010),
     Dry 62 / Wet 35 (HB198:2014 (AS/NZS 4586)), Acceptable (ANSI B101.3)
   - Application temperature: > 41°F (20°C — note: spec says 20°C/68°F which is unusual; 41°F = 5°C, possible TDS typo)
   - Service temperature range: -4°F to 203°F (-20°C to 95°C)
   - Peel strength (20 min, FTM1): 11 N/25mm
   - Shelf life: 1 year
   - Storage: 59°F to 72°F (15°C to 22°C); 50-55% RH
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B8 NEW from Legacy Floor Laminate 5mil TDS)

aliases:
  - Legacy Floorguard
  - Legacy Floor Laminate
  - Floorguard Lam
  - Legacy 5 mil pebble texture
  - generic-floor-laminate-pebble-texture

suitable_use_contexts:
  - floor_traffic
  - indoor_temporary
  - indoor_permanent
  - outdoor_event_short
  - outdoor_temporary
  - outdoor_permanent      # 5 year outdoor durability supports outdoor permanent
  - pop_retail
  - wayfinding

not_suitable_for:
  - fleet
  - marine_adjacent
  - regulated_ada

typical_workflows:
  - laminate-roll-overlaminate

typical_finishes:
  - none  # Floorguard IS the finish layer

certifications:
  - astm_slip_resistant   # multiple slip-rating standards documented
  - class_a_fire          # Class 1 or A per ASTM E-84

# Source: Legacy Floor Laminate TDS
manufacturer_warranty_mainland:
  outdoor_durability: 5 Years (ink dependent)
  service_temperature_range: -4°F to 203°F (-20°C to 95°C)
  application_temperature_minimum: 41°F (5°C) per TDS literal (TDS prints "20°C" which is 68°F — possible literature typo; verify)
  peel_strength_20min_ftm1: 11 N/25mm
  shelf_life: 1 year
  storage_conditions: 59°F to 72°F (15°C to 22°C); 50-55% RH
  removability: permanent

# Physical characteristics — Source: Legacy TDS
physical_characteristics:
  material: monomeric soft calendared PVC
  film_thickness: 5 mil (100μ — per spec sheet, equivalents shown)
  adhesive_thickness: 1 mil (25μ)
  total_thickness: ~5 mil (125μ)
  finish: matte pebble textured
  uv_protection: yes (film and adhesive contain UV stabilizers per TDS)
  release_liner: 2-side PE coated, 1-side siliconized kraft

# Slip resistance — Source: Legacy TDS (multi-standard)
slip_resistance:
  en_13036_4: Low Slip Potential
  din_51130_2010: R 11
  hb198_2014_as_nzs_4586_dry: 62
  hb198_2014_as_nzs_4586_wet: 35
  ansi_b101_3: Acceptable

# Fire ratings — Source: Legacy TDS
fire_ratings:
  bs_476_parts_6_and_7: Class 0
  astm_e_84: Class 1 or A
  fda_21_cfr_177_1975: PASS  # food-contact compliance — relevant for food-service floor graphics

# Application — Source: Legacy TDS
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
  process_settings:
    equipment: Roller Laminator
    temperature: Room temperature to 104°F (40°C)
    speed: 1 ft to 8 ft (0.3m to 2.5m) per minute
    press: NOT recommended

typical_widths: []
# Width not specified in TDS — confirm per supplier

adhesive_type: pressure sensitive acrylic
removability: permanent
preferred_supplier: Legacy direct, regional sign-supply distributors

substitute_substrates:
  direct_equivalent:
    - drytac-protac-emerytex     # 4 mil Drytac equivalent — similar slip rating + outdoor durability
  acceptable_substitute:
    - drytac-protac-floortex-200 # 8 mil Drytac alternative (12 mo outdoor — shorter life)
    - 3m-3645-floor-laminate     # 3M UL 4R14 alternative (1 yr indoor — shortest life, MCS warranty)
    - 3m-3647-matte-floor-laminate # 3M 19mil sidewalk laminate (matte, exterior pedestrian)
  emergency_substitute: []
substitute_notes: |
  Legacy Floorguard 5 mil and Drytac Emerytex 4 mil are functionally equivalent — both are
  monomeric calendared PVC + pebble texture + R11 DIN slip + 5-year outdoor. Choose per
  customer warranty preference, supplier relationship, and stocking pattern.
  Legacy has the unique FDA 21 CFR 177.1975 PASS — relevant for food-service floor graphic
  applications where food-contact compatibility is required.

source_documents:
  - Material Spec Sheets/Legacy Floorguard Lam.pdf

division: lfg

# ===== Legal implications =====
legal_implications:
  - multi-standard-slip-rating-disclosure        # Legacy carries 4 different slip rating standards — clarify which applies per jurisdiction
  - astm-e-84-fire-rating-disclosure            # Class 1 or A per ASTM E-84 — US code path
  - fda-21-cfr-177-1975-disclosure              # food-contact compliance — relevant for food-service installations
  - five-year-outdoor-durability-disclosure     # 5-year outdoor durability is INK DEPENDENT — customer expectation matters
  - permanent-adhesive-removal-disclosure
  - application-temp-tds-typo-flag              # TDS prints "20°C" application temp; metric likely is 5°C — verify with Legacy

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: laminate_overlaminate
legacy_sku_aliases:
  - JET0781-54
stocking_status: stocked
---

# Legacy Floor Laminate 5 mil (Floorguard)

## What it is [manufacturer_stated]

Per the Legacy Floor Laminate 5 mil Pressure Sensitive Technical Specification (in `Material Spec Sheets/Legacy Floorguard Lam.pdf`), Legacy Floor Laminate is a **5 mil (100μ) monomeric soft calendared PVC laminating film with a matte pebble textured finish**, coated with a pressure sensitive acrylic adhesive and protected by a bleached kraft release paper coated on both sides with PE and siliconized on the release side.

The product carries an exceptionally broad slip-rating certification matrix — **Low Slip Potential (EN 13036-4), R 11 (DIN 51130:2010), Dry 62 / Wet 35 (HB198:2014 AS/NZS 4586), Acceptable (ANSI B101.3)** — covering EU, German, Australian/New Zealand, and US slip-resistance standards. Fire ratings include Class 0 (BS 476 Parts 6 & 7), Class 1 or A (ASTM E-84), and **FDA 21 CFR 177.1975 PASS** (food-contact compliance — uncommon for floor laminates and relevant for food-service applications).

## When to use it [industry_standard]

The right floor / display laminate when:

- Customer's jurisdiction requires a specific slip-rating standard outside the EN 13036-4-only path — Legacy covers EN, DIN, AS/NZS, and ANSI in one product
- ASTM E-84 fire rating documentation is required (US code path)
- Food-service installations where FDA 21 CFR 177.1975 compliance matters
- Customer accepts 5-year outdoor durability with ink-dependent caveat

Common use cases (per Legacy TDS):

- Tradeshow graphics
- POP displays
- Mouse pads / counter mats
- Event signage
- Floor graphics (high traffic)
- Other signage where a scuff-resistant finish is required

## When not to use it [industry_standard]

- **Fleet / marine_adjacent** — wrong substrate class
- **MCS-warranted system requirements** — use 3M MCS-eligible laminate
- **Drytac paired-solution Floor warranty** — use Drytac Floortex 200 + Polar Grip
- **Storage condition can't be controlled** — 1-year shelf life with strict 59-72°F / 50-55% RH storage is more restrictive than Drytac Emerytex (2-year shelf life)

## Manufacturer specifications [manufacturer_stated]

| Spec | Value |
|---|---|
| Film thickness | 5 mil (100μ; spec shows equivalents to 4 mil construction + adhesive) |
| Adhesive thickness | 1 mil (25μ) |
| Finish | Matte pebble textured |
| Adhesive | Pressure Sensitive Acrylic |
| Release liner | 2-side PE coated, 1-side siliconised kraft |
| UV protection | Yes (film and adhesive UV stabilizers) |
| Outdoor durability | 5 Years (ink dependent) |
| Slip — EN 13036-4 | Low Slip Potential |
| Slip — DIN 51130:2010 | R 11 |
| Slip — HB198:2014 (AS/NZS 4586) | Dry 62 / Wet 35 |
| Slip — ANSI B101.3 | Acceptable |
| Fire — BS 476 Parts 6 & 7 | Class 0 |
| Fire — ASTM E-84 | Class 1 or A |
| FDA 21 CFR 177.1975 | PASS (food-contact) |
| Peel strength (20 min, FTM1) | 11 N/25mm |
| Service temp range | -4°F to 203°F (-20°C to 95°C) |
| Application temp | > 41°F per °F literal (note: TDS metric "20°C" is 68°F — verify; common spec is 5°C/41°F) |
| Shelf life | 1 year |
| Storage | 59-72°F, 50-55% RH |

## Process settings [manufacturer_stated]

| Equipment | Temperature | Speed |
|---|---|---|
| Roller Laminator | Room temp to 104°F (40°C) | 1 ft to 8 ft (0.3m to 2.5m) per minute |
| Press | Not recommended | — |

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE stocking of Legacy Floorguard: TBD
- HONBLUE positioning vs Drytac Emerytex (functional equivalent): TBD
- Whether HONBLUE leverages FDA 21 CFR 177.1975 for food-service customer base: TBD
- TDS application-temperature discrepancy clarification with Legacy supplier: TBD

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

- Hawaii ambient humidity typically exceeds 55% RH — climate-controlled storage required to preserve 1-year shelf life
- ASTM E-84 Class 1 or A is the US code path — applicable for Hawaii commercial fire compliance

## Related entries

- Functional equivalents:
  - `drytac-protac-emerytex` — Drytac equivalent (4 mil; 2-year shelf life vs Legacy's 1 year)
- Floor-laminate alternatives:
  - `drytac-protac-floortex-200` — Drytac paired-solution floor laminate (12 month outdoor)
  - `3m-3645-floor-laminate` — 3M MCS-warranted floor laminate (1 year indoor only)
  - `3m-3647-matte-floor-laminate` — 3M matte sidewalk laminate
- Workflows:
  - `laminate-roll-overlaminate` — primary workflow

## Notes and history

Authored 2026-05-29 in B8 from Legacy Floor Laminate 5 mil TDS.

**Action items:**

1. Confirm HONBLUE Legacy Floorguard stocking.
2. Clarify TDS application-temperature discrepancy with Legacy supplier (TDS shows ">41°F (20°C)" — 41°F is 5°C, not 20°C).
3. Document whether HONBLUE specifically leverages FDA 21 CFR 177.1975 compliance for food-service customers.
