---
id: flexcon-jetbond-uvj210
display_name: FLEXcon JETbond UVJ210 (2.0 mil white opaque polypropylene film for retail / POP / tradeshow window graphics)
manufacturer: FLEXcon
substrate_category: film_window
environment: [indoor]
durability_class: short
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from JETbond UVJ210 product literature (Last Modified Jun 20 2006) in HONBLUE's
  `Material Spec Sheets/Flexcon JETbond_UVJ210.pdf`.
  Confidence 9. JETbond UVJ210 is a SINGLE-PART film (vs the two-part 6180 system) for
  retail / POP / tradeshow window graphics — push/pull, store hours, simple promotional
  signage applications.
  Spec confirmations from the FLEXcon PDS:
   - 2.0 mil white opaque polypropylene film (actual measured 1.65 mil per PDS)
   - Permanent pressure-sensitive acrylic adhesive
   - Excellent printability via UV and solvent screen, UV inkjet, UV lithographic inks
   - Adhesive offers excellent tack, clarity, wet-out
   - Ultra-smooth polyester release liner for optimum adhesive wetout
   - Film thickness: 1.65 mil (42μ) +/- 10%
   - Adhesive thickness: 1.0-1.1 mil (25-28μ) +/- 0.1 (3)
   - Liner thickness: 1.0 mil (25μ) +/- 5%
   - Service temp range: -20°F to 176°F (-29°C to 80°C)
   - Min application temp: 50°F (10°C)
   - Storage stability: 2 years at 70°F / 50% RH
   - Indoor use only
   - No shrinkage observed (Applied 24hr dwell on aluminum then 24hr at 160°F)
   - Adhesion peel: Polyester 56 oz/in (616 N/m); Vinyl 51 oz/in (561 N/m)
   - Expected shear at room temp: 80 hours
   - Tack: 530 gm/sq cm
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B8 NEW from FLEXcon JETbond UVJ210 PDS 2006)

aliases:
  - JETbond UVJ210
  - FLEXcon JETbond
  - UVJ210
  - white opaque PP window film
  - retail window graphic film
  - POP window film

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
  # interior window install — see `wall-window-graphic-install` labor entry

typical_finishes:
  - none

certifications: []

# Source: FLEXcon JETbond UVJ210 PDS
manufacturer_warranty_mainland:
  warranty_positioning: |
    FLEXcon PDS notes "all descriptive information ... shall be used only as a guide and do not
    reflect the specification or specification range for any particular property of the product.
    Furnishing such information is merely an attempt to assist you after you have indicated your
    contemplated use and shall in no event constitute a warranty of any kind by FLEXcon."
  expected_exterior_life: indoor use only
  storage_stability: 2 years (70°F / 50% RH)
  removability: permanent

# Physical characteristics — Source: FLEXcon PDS
physical_characteristics:
  material: white opaque polypropylene
  film_thickness_marketed: 2.0 mil
  film_thickness_measured: 1.65 mil (42μ) +/- 10%
  opacity: excellent (per PDS)
  adhesive_thickness: 1.0-1.1 mil (25-28μ)
  release_liner: ultra-smooth polyester, 1.0 mil (25μ)

# Adhesion — Source: FLEXcon PDS
adhesion_ultimate_peel_72hr_dwell:
  polyester: 56 oz/in (616 N/m)
  vinyl: 51 oz/in (561 N/m)
expected_shear:
  room_temp_hours: 80
tack: 530 gm/sq cm
dimensional_stability: no shrinkage observed (Applied 24hr dwell on aluminum panel then 24hr at 160°F / 71°C)

# Application — Source: FLEXcon PDS
application:
  primary_use_context: retail / POP / tradeshow window graphics — push/pull decals, store hours, debit/credit, event promotion, novelty signage, promotional window signage
  ink_systems:
    - UV screen
    - Solvent screen
    - UV inkjet
    - UV lithographic
  service_temperature_range: -20°F to 176°F (-29°C to 80°C)
  minimum_application_temperature: 50°F (10°C)

typical_widths: []

adhesive_type: permanent pressure-sensitive acrylic
removability: permanent
preferred_supplier: FLEXcon direct, LexJet, Fellers

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - flexcon-6180-window-system   # FLEXcon two-part interior-mounted system (different use case: two-sided right-read)
  emergency_substitute: []
substitute_notes: |
  JETbond UVJ210 is a single-part surface-applied window film for retail / POP / tradeshow
  applications. The FLEXcon two-part 6180 + DF492211 system is for two-sided right-read
  interior-mounted graphics — different use case.
  For exterior window applications use 3M IJ8150 ClearView (`3m-ij8150-clearview`) or 3M
  perforated window film (`3m-8170-perforated-window`).

source_documents:
  - Material Spec Sheets/Flexcon JETbond_UVJ210.pdf

division: lfg

# ===== Legal implications =====
legal_implications:
  - flexcon-no-warranty-clause              # FLEXcon explicitly disclaims warranty per PDS
  - indoor-use-only-disclosure              # Indoor use only per PDS
  - thickness-measured-vs-marketed-disclosure # marketed "2 mil"; measured 1.65 mil — be honest with customers about actual gauge
  - permanent-adhesive-removal-disclosure

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: specialty
legacy_sku_aliases: []
stocking_status: not_carried_verify_with_sme
---

# FLEXcon JETbond UVJ210

## What it is [manufacturer_stated]

Per JETbond UVJ210 product literature (Last Modified Jun 20 2006, in `Material Spec Sheets/Flexcon JETbond_UVJ210.pdf`), JETbond UVJ210 is a **2.0 mil white opaque polypropylene film** with permanent pressure-sensitive acrylic adhesive for retail / POP / tradeshow window graphics applications. Actual measured film thickness per the PDS is 1.65 mil ±10% — marketed thickness 2.0 mil reflects total construction.

The film features excellent opacity, ink adhesion via UV/solvent screen / UV inkjet / UV lithographic inks, and an ultra-smooth polyester release liner for optimum adhesive wetout.

## When to use it [industry_standard]

The right window film when:

- Customer needs a simple surface-applied opaque white window graphic
- Application is indoor (push/pull, store hours, simple promotional)
- Single-sided graphic is fine (vs the two-part 6180 system for two-sided)
- HONBLUE has UV inkjet print path

Common use cases (per FLEXcon PDS):

- Retail debit/credit decals
- Store hours / push-pull window signage
- POP advertising
- Event promotion
- Novelty signage
- Promotional window signage

## When not to use it [industry_standard]

- **Two-sided right-read graphic** — use FLEXcon 6180 two-part system (`flexcon-6180-window-system`)
- **Outdoor application** — indoor use only per PDS
- **Long-term exterior visibility** — film is opaque and indoor-rated; for see-through one-way exterior use perforated window film
- **Fleet / marine_adjacent / floor_traffic** — wrong substrate class

## Manufacturer specifications [manufacturer_stated]

| Spec | Value |
|---|---|
| Film | White opaque polypropylene |
| Marketed thickness | 2.0 mil |
| Measured film thickness | 1.65 mil (42μ) ±10% |
| Adhesive | Permanent PS acrylic, 1.0-1.1 mil |
| Liner | Ultra-smooth polyester, 1.0 mil |
| Print methods | UV screen, solvent screen, UV inkjet, UV lithographic |
| Adhesion (Polyester, 72hr) | 56 oz/in (616 N/m) |
| Adhesion (Vinyl, 72hr) | 51 oz/in (561 N/m) |
| Shear (room temp) | 80 hours |
| Tack | 530 gm/sq cm |
| Dimensional stability | No shrinkage observed |
| Service temp range | -20°F to 176°F (-29°C to 80°C) |
| Min app temp | 50°F (10°C) |
| Storage stability | 2 years (70°F / 50% RH) |
| Exterior life | Indoor use only |

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE JETbond UVJ210 stocking: TBD
- HONBLUE UV inkjet print path for this film: TBD
- HONBLUE positioning of single-part JETbond vs two-part FLEXcon 6180 system: TBD
- Whether HONBLUE distinguishes "JETbond" branding in customer-facing materials: TBD

## Related entries

- Sibling FLEXcon system (different use case):
  - `flexcon-6180-window-system` — two-part interior-mounted two-sided right-read system
- 3M window film alternatives:
  - `3m-ij8150-clearview` — perforated window vinyl
  - `3m-8170-perforated-window` — one-way-vision perforated film
- Workflows:
  - `prepress-file-prep`, `flatbed-print-hp-r2000`, `vinyl-install`

## Notes and history

Authored 2026-05-29 in B8 from FLEXcon JETbond UVJ210 PDS (Last Modified 2006).

**Action items:**

1. Confirm HONBLUE JETbond UVJ210 stocking.
2. Document HONBLUE positioning of JETbond vs 6180 two-part system by use case.
3. Confirm HONBLUE UV inkjet print path compatibility.
