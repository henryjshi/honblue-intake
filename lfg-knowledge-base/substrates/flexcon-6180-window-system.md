---
id: flexcon-6180-window-system
display_name: FLEXcon FLEXmark 6180 + FLEXmount SELECT DF492211 (Two-Part Interior Window Advertising System)
manufacturer: FLEXcon
substrate_category: film_window
environment: [indoor]
durability_class: short
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from FLEXcon Two-Part Window Advertising System literature (FLEXmark 6180 Last
  Modified 8/26/14; FLEXmount SELECT DF492211 Last Modified 11/20/14) in HONBLUE's
  `Material Spec Sheets/Flexcon 6180.pdf`.
  Confidence 9. The 6180 + DF492211 combination is sold as a documented two-part system —
  this single entry covers both products together because they're operationally inseparable
  (the system is designed to be installed as a pair for interior-mounted window graphics).
  Spec confirmations from the FLEXcon PDS:
   - FLEXmark 6180 base film: 9.0 mil white opaque polypropylene; primed both sides for ink
     adhesion; printable via UV/conventional offset, UV screen, UV inkjet
   - Two-sided right-read interior window graphic created by printing 6180 both sides + applying
     DF492211 mounting film
   - DF492211 mounting film: 1.0 mil double-faced optically clear polyester
   - DF492211 permanent adhesive bonds to printed base film
   - DF492211 removable adhesive bonds to glass, metal, high-surface-energy plastics
   - Blue polyester release liner identifies the removable adhesive side (operator aid)
   - 6180 expected exterior life: up to 1 year (but system is positioned for INTERIOR mounting)
   - DF492211 service temp range: -20°F to 302°F (-29°C to 150°C)
   - DF492211 ultimate peel from glass (72 hr dwell): 20 oz/in (220 N/m)
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B8 NEW from FLEXcon Two-Part Window Advertising System PDS 2014)

aliases:
  - FLEXmark 6180
  - FLEXcon 6180
  - FLEXmark 6180 base film
  - FLEXmount SELECT DF492211
  - FLEXcon DF492211
  - DF492211 mounting film
  - FLEXcon Two-Part Window System
  - interior mounted window graphic system
  - white opaque PP window film with clear mounting film
  - push/pull window graphic system

suitable_use_contexts:
  - indoor_temporary
  - indoor_permanent
  - pop_retail
  - wayfinding

not_suitable_for:
  - outdoor_temporary
  - outdoor_event_short
  - outdoor_permanent
  - fleet
  - marine_adjacent
  - floor_traffic
  - regulated_ada

typical_workflows:
  - prepress-file-prep
  - flatbed-print-hp-r2000   # UV inkjet path
  - laminate-roll-overlaminate  # apply DF492211 mounting film to printed 6180
  # interior window install — see `wall-window-graphic-install` labor entry

typical_finishes:
  - none  # this is a base film + mounting film system, not a finish layer over print substrate

certifications: []

# Source: FLEXcon two-part system PDS
manufacturer_warranty_mainland:
  warranty_positioning: |
    FLEXcon PDS notes "all descriptive information, typical performance data, and recommendations
    shall be used only as a guide and do not reflect specification or specification range for any
    particular property of the product. Furnishing such information is merely an attempt to assist
    you after you have indicated your contemplated use and shall in no event constitute a warranty
    of any kind by FLEXcon."
  expected_exterior_life_6180: up to 1 year
  storage_stability_6180: 6 months (stored at 70°F / 50% RH)
  storage_stability_df492211: 2 years (stored at 70°F / 50% RH)
  removability: mounting film is REMOVABLE from glass; base film is PERMANENT to mounting film

# Physical characteristics — Source: FLEXcon PDS
physical_characteristics:
  base_film_6180:
    material: white opaque polypropylene
    thickness: 9.0 mil (229μ) +/- 10%
    weight: 6.6 oz/sq yd
    primer: both sides (excellent ink adhesion)
    elongation_md: 600 +/- 150 %
    elongation_td: 400 +/- 150 %
    tensile_strength_md: 4400 +/- 700 psi
    tensile_strength_td: 3800 +/- 700 psi
    gloss_level_60: 10 +/- 4
    optical_density: totally opaque
    block_out_quality: excellent
    tear_resistance: yes
  mounting_film_df492211:
    material: double-faced optically clear polyester
    film_thickness: 1.0 mil (25μ) +/- 10%
    permanent_adhesive_thickness: 1.0-1.1 mil (25-28μ) +/- 0.1 (3)
    removable_adhesive_thickness: 0.8-0.9 mil (20-23μ) +/- 0.1 (3)
    polyester_release_liner_first_side: 1.0 mil (25μ) +/- 5%
    blue_polyester_release_liner_second_side: 1.4 mil (36μ) +/- 5%
    optical_quality: ultra-smooth liner for excellent adhesive wetout / optimum clarity
    operator_aid: blue polyester liner identifies removable adhesive side
  service_temperature_range_df492211: -20°F to 302°F (-29°C to 150°C)
  minimum_application_temperature_df492211: 50°F (10°C)

# Adhesion DF492211 — Source: FLEXcon PDS
adhesion_df492211_ultimate_peel_72hr_dwell:
  abs: 19 oz/in (209 N/m)
  acrylic: 28 oz/in (308 N/m)
  glass: 20 oz/in (220 N/m)
  hdpe: 2 oz/in (22 N/m)
  painted_metal: 22 oz/in (242 N/m)
  polycarbonate: 25 oz/in (275 N/m)
  polyester: 21 oz/in (231 N/m)
  polypropylene: 8 oz/in (88 N/m)
  pvc: 21 oz/in (231 N/m)
  stainless_steel: 20 oz/in (220 N/m)
adhesion_df492211_expected_shear:
  room_temp_permanent_adhesive: 100+ hours
  room_temp_removable_adhesive: 75 hours
tack_df492211:
  permanent_adhesive: 150 gm/sq cm
  removable_adhesive: 450 gm/sq cm

# Application — Source: FLEXcon PDS
application:
  primary_use_context: interior-mounted window advertising graphics (push/pull, store hours, debit/credit, POP, event promotion, novelty signage, large-format promotional window signage)
  installation_method: |
    1. Print FLEXmark 6180 base film on BOTH SIDES in right-read position (two-sided graphic)
    2. Laminate the clear PERMANENT side of FLEXmount SELECT DF492211 to the printed graphic
    3. The blue REMOVABLE side of DF492211 is adhered to the inside of the window
    4. Result: two-sided right-read interior-mounted window graphic that's removable from glass
  ink_systems:
    - UV offset
    - Conventional offset (two-pass with drying)
    - UV screen
    - UV inkjet
  uv_offset_specific_recommendation: |
    Do NOT UV varnish or clear-coat the printed side of the graphic that the double-faced mounting
    film (permanent-adhesive side) will be laminated to — this could cause adhesion failure.
  conventional_offset_specific_recommendation: |
    Print one pass → rack and dry thoroughly → print second pass → rack and dry thoroughly.
    Limit (or eliminate) drying powder — powder compromises the double-faced mounting film's
    permanent adhesion AND may show on the window aesthetically.

typical_widths: []
# Width not specified in PDS — confirm per FLEXcon supplier

adhesive_type: |
  Base film (6180): NO adhesive — base film is mounted to mounting film
  Mounting film (DF492211): double-faced — permanent acrylic side (to print) + removable acrylic side (to glass)
removability: |
  Base film + mounting film as a unit IS removable from the window glass (removable acrylic
  adhesive on the blue-liner side); the base-film-to-mounting-film bond is PERMANENT.
preferred_supplier: FLEXcon direct, LexJet, Fellers

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - flexcon-jetbond-uvj210     # single-part FLEXcon window film — different use case but same category
  emergency_substitute: []
substitute_notes: |
  The FLEXcon Two-Part System is a documented system — substituting at the component level
  (base film without paired mounting film, or vice versa) defeats the system design.
  Alternative single-part window films (e.g., `flexcon-jetbond-uvj210`) do NOT provide the
  two-sided right-read interior-mounted graphic capability — they're standard surface-applied
  window films.
  For exterior window applications use a 3M perforated window film (`3m-8170-perforated-window`)
  or 3M IJ8150 ClearView (`3m-ij8150-clearview`).

source_documents:
  - Material Spec Sheets/Flexcon 6180.pdf

division: lfg

# ===== Legal implications =====
legal_implications:
  - two-part-system-substitution-clause       # System is designed as a paired solution; component substitution defeats the design
  - flexcon-no-warranty-clause                # FLEXcon explicitly disclaims warranty per PDS; descriptive info is guidance only
  - interior-mounting-only-disclosure         # System is positioned for INTERIOR-MOUNTED graphics; exterior application not specified
  - drying-powder-adhesion-disclosure         # Drying powder compromises mounting-film adhesion — conventional offset workflow constraint
  - uv-varnish-adhesion-disclosure            # UV varnish on printed side prevents mounting-film bond — UV offset workflow constraint
  - one-year-exterior-life-disclosure         # 6180 base film: up to 1 year exterior expected life

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: specialty
legacy_sku_aliases: []
stocking_status: not_carried_verify_with_sme
---

# FLEXcon FLEXmark 6180 + FLEXmount SELECT DF492211 (Two-Part Window System)

## What it is [manufacturer_stated]

Per FLEXcon Two-Part Window Advertising System literature (FLEXmark 6180 Last Modified 8/26/14; FLEXmount SELECT DF492211 Last Modified 11/20/14, in `Material Spec Sheets/Flexcon 6180.pdf`), this is a **two-part interior-mounted window graphic system** consisting of:

1. **FLEXmark 6180** — 9.0 mil white opaque polypropylene base film, primed both sides for ink adhesion, printable via UV offset / conventional offset / UV screen / UV inkjet
2. **FLEXmount SELECT DF492211** — 1.0 mil double-faced optically clear polyester mounting film with permanent acrylic adhesive on one side and removable acrylic adhesive on the other

The system produces a **two-sided right-read interior-mounted window graphic**: the 6180 is printed on both sides, then the permanent-adhesive side of DF492211 is laminated to the printed graphic, and the removable-adhesive side (identified by the blue polyester release liner) is applied to the inside of the window. The result is a window graphic that's readable from both sides yet fully removable from the glass without residue.

## When to use it [industry_standard]

The right system when ALL of the following apply:

- Customer needs a two-sided right-read window graphic (visible from outside AND inside)
- Application is interior-mounted (system positioned for indoor side of window)
- Customer wants removability without residue
- Service life expectation is up to 1 year exterior visibility (6180 base film exterior life)

Common use cases (per FLEXcon PDS):

- Retail debit/credit, store hours, push-pull decals (interior side of glass)
- Interior/exterior P-O-P advertising visible from both sides of glass
- Event promotion / novelty signage
- Large-format promotional window signage
- Fast food / amusement / retail window advertising

## When not to use it [industry_standard]

- **Single-sided window graphic** — use FLEXcon JETbond UVJ210 (`flexcon-jetbond-uvj210`) or 3M IJ8150 ClearView (`3m-ij8150-clearview`)
- **Exterior-mounted application** — use 3M IJ8150 ClearView or perforated window film (`3m-8170-perforated-window`)
- **Long-term outdoor durability** — base film 1-year exterior life max
- **Fleet / marine_adjacent / floor_traffic** — wrong substrate class

## Manufacturer specifications [manufacturer_stated]

### FLEXmark 6180 (Base Film)

| Spec | Value |
|---|---|
| Material | White opaque polypropylene |
| Thickness | 9.0 mil (229μ) ±10% |
| Weight | 6.6 oz/sq yd |
| Primer | Both sides |
| Elongation MD/TD | 600/400% ±150 |
| Tensile MD/TD | 4400/3800 psi ±700 |
| Gloss (60°) | 10 ±4 |
| Optical density | Totally opaque |
| Exterior life | Up to 1 year |
| Storage stability | 6 months (70°F / 50% RH) |
| Print methods | UV offset, conventional offset, UV screen, UV inkjet |

### FLEXmount SELECT DF492211 (Mounting Film)

| Spec | Value |
|---|---|
| Film | 1.0 mil (25μ) optically clear polyester |
| Permanent adhesive | 1.0-1.1 mil (25-28μ) |
| Removable adhesive | 0.8-0.9 mil (20-23μ) |
| Polyester liner | 1.0 mil (25μ) |
| Blue polyester liner | 1.4 mil (36μ) — identifies removable side |
| Service temp range | -20°F to 302°F (-29°C to 150°C) |
| Min app temp | 50°F (10°C) |
| Storage stability | 2 years (70°F / 50% RH) |

### DF492211 Ultimate Peel (72 hr dwell, ASTM D 903)

| Surface | oz/in | N/m |
|---|---|---|
| ABS | 19 | 209 |
| Acrylic | 28 | 308 |
| Glass | 20 | 220 |
| HDPE | 2 | 22 |
| Painted Metal | 22 | 242 |
| Polycarbonate | 25 | 275 |
| Polyester | 21 | 231 |
| Polypropylene | 8 | 88 |
| PVC | 21 | 231 |
| Stainless Steel | 20 | 220 |

## Installation method [manufacturer_stated]

1. Print FLEXmark 6180 base film on BOTH SIDES in right-read position (two-sided graphic)
2. Laminate the clear PERMANENT side of FLEXmount SELECT DF492211 to the printed graphic
3. The blue REMOVABLE side of DF492211 is adhered to the inside of the window
4. Result: two-sided right-read interior-mounted window graphic, removable from glass

### Critical workflow constraints

- **UV offset**: do NOT UV varnish or clear-coat the side that the mounting film's permanent adhesive will bond to — this causes adhesion failure
- **Conventional offset**: limit (or eliminate) drying powder — powder compromises permanent adhesion AND may show on glass aesthetically
- **Two-pass drying discipline**: print one pass → rack and dry thoroughly → print second pass → rack and dry thoroughly (consult ink supplier for optimal drying time)

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE FLEXcon 6180 + DF492211 stocking pattern: TBD
- HONBLUE print path for this system (UV inkjet on HP Latex compatible? UV offset?): TBD
- Standard lamination protocol for the two-part assembly: TBD
- Customer base for two-sided window graphics: TBD

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

- Interior service environment is generally mild — two-part system should track mainland service life for interior installations
- Hawaii ambient humidity slightly above 50% RH may compress the 6180's 6-month storage stability — climate-controlled storage recommended

## Related entries

- Single-part FLEXcon window film alternative:
  - `flexcon-jetbond-uvj210` — 2 mil white opaque PP film for surface-applied window graphics
- 3M window film alternatives:
  - `3m-ij8150-clearview` — perforated window vinyl with optical clarity
  - `3m-8170-perforated-window` — perforated one-way-vision window film
- Workflows:
  - `prepress-file-prep`, `flatbed-print-hp-r2000`, `laminate-roll-overlaminate`, `vinyl-install`

## Notes and history

Authored 2026-05-29 in B8 from FLEXcon Two-Part Window Advertising System PDS 2014.

**Action items:**

1. Confirm HONBLUE FLEXcon 6180 + DF492211 stocking.
2. Document HONBLUE's print path for this system (which press does HONBLUE use for two-sided printing?).
3. Document customer base for two-sided right-read window graphics.
