---
id: arlon-dpf-8000
display_name: Arlon DPF 8000 White Vinyl Film (Hard-to-Stick Surface Solution — also sold as Avery DPF 8000)
manufacturer: Arlon Graphics (Avery Dennison distributes a co-branded variant)
substrate_category: vinyl_calendered
environment: [indoor, outdoor]
durability_class: medium
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from Arlon DPF 8000 Vinyl Film Product Information Bulletin in HONBLUE's
  `Material Spec Sheets/Arlon DPF 8000.pdf` (Effective 12/13) and Avery DPF 8000 White Vinyl
  Film Product Information Bulletin (`Material Spec Sheets/Avery DPF 8000.pdf`).
  Confidence 9. Promoted from pending-stub punch list.
  **B6 NOTE**: Arlon DPF 8000 and Avery DPF 8000 are SPEC-EQUIVALENT products. Per the Avery
  bulletin: "DPF 8000 White is applied according to Arlon recommendations" — Arlon appears to
  be the manufacturer/originator with Avery distributing a co-branded variant. Both bulletins
  list identical: 3.5-mil (90 micron) satin white PVC, aggressive permanent pressure-sensitive
  adhesive, polycoated lay-flat liner, 7-year unprinted outdoor durability (6 months on
  vertical masonry surfaces), same 5 compatible overlaminate series (3210, 3220, 3420, 3590).
  Per Henry's meta-principle, brand-specific product entries are appropriate when the SKU IS
  the entry. DPF 8000 IS such a SKU — entry kept brand-prefixed (`arlon-dpf-8000`) with Avery
  variant as alias. This resolves BOTH pending-stub IDs (`arlon-dpf-8000` and `avery-dpf-8000`).
  Spec confirmations from the Arlon bulletin:
   - 3.5-mil (90 micron) satin white high-tensile PVC film
   - 100% engineering-grade face stock
   - Polycoated lay-flat liner
   - Aggressive PERMANENT pressure-sensitive adhesive
   - Tensile strength 13.0 lb/in width (2.3 kg/cm)
   - Elongation 100%
   - Shelf life 1 year from factory shipment
   - Application temperature range 30-80°F (-1 to 27°C) optimum on clean dry substrate
   - Service temperature range -65 to +225°F (-54 to +107°C)
   - Dimensional stability ≥50 mil at 158°F / 48 hrs
   - Peel adhesion 5.0 lbs/in (0.89 kg/cm) per PSTC-1 at 15 min, RT 70°F
   - Liner release 30 g/2 in per TLMI at 90°, 300 in/min
   - Gloss 40-60% per gloss meter 60° reflection
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B6 STUB → FULL from Arlon DPF 8000 + Avery DPF 8000 Product Information Bulletins)

aliases:
  - DPF 8000
  - DPF 8000 Vinyl Film
  - DPF 8000 White
  - DPF 8000 White Vinyl Film
  - Arlon DPF 8000
  - Avery DPF 8000              # spec-equivalent co-branded variant
  - Avery DPF 8000 White
  - hard-to-stick surface vinyl
  - low-energy surface vinyl
  - masonry-compatible vinyl
  - brick / concrete / stucco vinyl
  - polyolefin-compatible vinyl

suitable_use_contexts:
  - outdoor_permanent          # 7 years unprinted outdoor (6 months vertical masonry)
  - outdoor_temporary
  - indoor_permanent
  - fleet                      # transportation, vending, automotive industry marking
  - pop_retail

not_suitable_for:
  - floor_traffic
  - regulated_ada
  - marine_adjacent            # not specifically rated; aggressive adhesive may be challenging in salt-air for removal

typical_workflows:
  - latex-print-hp-latex
  - uvgel-print-canon-colorado
  - laminate-roll-overlaminate

typical_finishes:
  # Compatible overlaminates per the bulletin — Series 3210, 3220 (wall graphics / rough surfaces /
  # large graphics), Series 3420 (decals / general signage), Series 3590 (motorcycles / motorbikes)
  - none  # bulletin recommends but doesn't require overlaminate for all use cases

certifications: []
# No specific certifications cited in the bulletin

# Source: Arlon DPF 8000 Product Information Bulletin (Effective 12/13)
manufacturer_warranty_mainland:
  expected_performance_life_outdoor_unprinted_vertical: 7 years
  expected_performance_life_outdoor_unprinted_vertical_masonry: 6 months  # critical caveat — masonry surfaces have shorter rating
  printed_durability: dependent on ink system used
  shelf_life: 1 year from factory shipment (free from excessive moisture, temperature, direct sunlight)
  removability: permanent (aggressive permanent adhesive)

# Physical characteristics — Source: Arlon DPF 8000 PIB
physical_characteristics:
  material: PVC, high-tensile
  film_color: satin white
  thickness: 3.5 mil (90 micron)
  surface_finish: gloss 40-60% per 60° reflection (satin)
  face_stock: 100% engineering-grade
  adhesive_type: aggressive permanent pressure-sensitive
  liner: polycoated lay-flat
  tensile_strength: 13.0 lb/in width (2.3 kg/cm) per tensile tester with 2-in jaw separation, 12 in/min crosshead speed, web direction
  elongation: 100%
  dimensional_stability: ≥50 mil at 158°F / 48 hours
  peel_adhesion: 5.0 lbs/in (0.89 kg/cm) per PSTC-1 at 15 min, RT 70°F
  liner_release: 30 g/2 in per TLMI at 90° / 300 in/min

application:
  approved_substrates:
    - polyolefin plastic surfaces (polyethylene, polypropylene, polyurethane)
    - masonry: brick, concrete, stucco (with 6-month vertical-masonry durability caveat)
    - ABS plastic
    - slightly textured surfaces
    - low-energy surfaces generally
  application_temperature_range: 30-80°F (-1 to 27°C) optimum on clean dry substrate
  service_temperature_range: -65 to +225°F (-54 to +107°C)
  cold_temperature_application: capability included per bulletin Applications & Features
  application_method: dry; substrate must be clean and dry

# Compatible overlaminates per Arlon bulletin
compatible_overlaminates:
  - Arlon Series 3210  # wall graphics / rough surfaces / large graphics
  - Arlon Series 3220  # wall graphics / rough surfaces / large graphics
  - Arlon Series 3420  # decals / general signage
  - Arlon Series 3590  # motorcycles / motorbikes

# Target industries per bulletin
target_industries:
  - transportation
  - vending
  - automotive

typical_widths:
  - per supplier; bulletin does not standardize on US widths

adhesive_type: aggressive permanent pressure-sensitive
removability: permanent (NOT a removable variant)
preferred_supplier: Arlon Graphics direct, Avery Dennison (co-branded), regional sign-supply distributors

substitute_substrates:
  direct_equivalent:
    - 3m-ij39  # 3M's high-tack film for low-energy surfaces — alternative chemistry, Basic Warranty only
  acceptable_substitute:
    - 3m-ij180cv3  # premium cast for standard surfaces; DPF 8000 is the niche for hard-to-stick
substitute_notes: |
  DPF 8000 occupies a specific niche: hard-to-stick / low-energy / masonry surfaces where
  standard pressure-sensitive vinyls fail to bond. The primary alternative in the 3M ecosystem
  is `3m-ij39` (High Tack — also designed for PE / PP / powder-coat). Decision logic:

  - Customer surface is masonry (brick / concrete / stucco) AND short-term durability acceptable
    (6 months vertical masonry) → DPF 8000
  - Customer surface is low-energy plastic (PE / PP / ABS) → either DPF 8000 OR 3M IJ39 + Primer 94
  - Customer needs MCS warranty AND surface is low-energy → 3M IJ180Cv3 + Primer 94 (NOT DPF 8000;
    DPF 8000 is outside MCS system)
  - Customer surface is standard automotive paint / metal → DPF 8000 is overkill; use IJ180Cv3 or
    IJ40C

  Important: DPF 8000 is NOT MCS-eligible — substituting from a 3M MCS-warranted job to DPF 8000
  drops out of the MCS warranty system entirely. Disclose to customer in writing.

# Source documents
source_documents:
  - Material Spec Sheets/Arlon DPF 8000.pdf   # Arlon DPF 8000 Vinyl Film Product Information Bulletin (Effective 12/13)
  - Material Spec Sheets/Avery DPF 8000.pdf   # Avery DPF 8000 White Vinyl Film PIB (co-branded variant)

division: lfg

# ===== Legal implications =====
legal_implications:
  - permanent-adhesive-substrate-damage-disclosure  # aggressive permanent adhesive may damage substrate paint on removal
  - masonry-six-month-duration-disclosure           # 7-year outdoor rating drops to 6 months on vertical masonry
  - mcs-warranty-incompatibility-disclosure         # DPF 8000 is NOT MCS-eligible; substituting from 3M MCS chain drops coverage
  - surface-condition-disclaimer                    # approved on PE / PP / ABS / masonry / textured — outside this list not warranted
  - cold-temperature-application-capability         # cold-temperature application is in scope per bulletin — distinct from most premium vinyl

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: banner_substrate
legacy_sku_aliases: []
stocking_status: not_carried_verify_with_sme
---

# Arlon DPF 8000 / Avery DPF 8000 — Hard-to-Stick Surface Vinyl

## What it is [manufacturer_stated]

Per Arlon DPF 8000 Vinyl Film Product Information Bulletin (Effective 12/13, in `Material Spec Sheets/Arlon DPF 8000.pdf`) and the spec-equivalent Avery DPF 8000 White Vinyl Film PIB (in `Material Spec Sheets/Avery DPF 8000.pdf`), DPF 8000 is a 3.5-mil (90 micron) satin white high-tensile PVC film with aggressive permanent pressure-sensitive adhesive engineered specifically for surfaces where standard pressure-sensitive vinyls fail to bond — masonry (brick, concrete, stucco), low-energy plastics (polyethylene, polypropylene, polyurethane, ABS), slightly textured surfaces, and cold-temperature application environments. 100% engineering-grade face stock; polycoated lay-flat liner.

Designed to meet the marking requirements and specifications of the transportation, vending, and automotive industries. 7-year outdoor durability rating for unprinted film — BUT only 6 months on vertical masonry surfaces (a critical caveat for customer expectation-setting).

The Arlon and Avery products are co-branded (Avery PIB references "applied according to Arlon recommendations"). Same specs, same overlaminate compatibility, same warranty profile. Brand choice is distributor-driven.

## When to use it [industry_standard]

The right substrate when ALL of the following apply:

- Surface is hard-to-stick / low-energy: PE, PP, polyurethane, ABS, masonry (brick/concrete/stucco), slightly textured
- Customer accepts the substrate-specific durability (7 years general; 6 months vertical masonry)
- Customer accepts Basic Warranty only (DPF 8000 is NOT in any MCS system)
- Cold-temperature application may be required (DPF 8000 specifically rated for it)
- Aggressive permanent adhesive is acceptable (substrate damage on removal possible)

Common buyer scenarios:

- Construction wraps on concrete / brick / stucco surfaces (vertical masonry — 6 month service life)
- Transportation industry markings on low-energy plastic vehicle components
- Vending machine identification on plastic / powder-coat surfaces
- Automotive component marking on ABS plastic
- Cold-storage / freezer environment graphics where standard adhesives fail

## When not to use it [manufacturer_stated]

- **Standard signage on standard surfaces** — IJ40C or IJ180Cv3 is appropriate; DPF 8000's aggressive adhesive is overkill
- **MCS warranty required** — DPF 8000 is outside the 3M MCS system; use 3M IJ180Cv3 + Primer 94 for MCS coverage on low-energy surfaces
- **Removable applications** — DPF 8000 is permanent only; aggressive adhesive likely damages substrate on removal
- **Long-term vertical masonry (beyond 6 months)** — 7-year general rating drops to 6 months on vertical masonry per the bulletin caveat
- **Floor traffic** — wrong substrate class
- **Marine-adjacent** — not specifically rated for salt-air exposure

## Manufacturer specifications [manufacturer_stated]

See frontmatter `physical_characteristics` and `application` blocks for full values. Highlights:

- 3.5-mil (90 micron) PVC, satin white, 40-60% gloss
- 100% engineering-grade face stock
- Aggressive permanent pressure-sensitive adhesive (peel 5.0 lbs/in per PSTC-1)
- Tensile 13.0 lb/in width; elongation 100%
- Service temperature -65 to +225°F (-54 to +107°C)
- Application temperature 30-80°F (-1 to 27°C) optimum — cold-temperature application in scope
- Shelf life 1 year from factory shipment (no excessive moisture, temperature, sunlight)
- Dimensional stability ≥50 mil at 158°F / 48 hrs

## Compatible overlaminates [manufacturer_stated]

Per the Arlon bulletin, DPF 8000 compatible overlaminates:

- **Arlon Series 3210 / 3220** — wall graphics, rough surfaces, large graphics
- **Arlon Series 3420** — decals, general signage
- **Arlon Series 3590** — motorcycles, motorbikes

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when Stan reviews.)*

- HONBLUE DPF 8000 stocking: TBD (Arlon vs Avery distribution; HONBLUE brand preference)
- HONBLUE typical use cases: masonry construction wraps? low-energy plastic identification? transit/vending?
- HONBLUE customer-facing disclosure on aggressive adhesive + substrate damage potential
- HONBLUE customer-facing disclosure on 6-month vertical masonry caveat (vs 7-year general)

## Hawaii field reality [honblue_standard]

Tropical UV + humidity may shorten the 7-year general outdoor rating. The 6-month vertical masonry rating is short to begin with; Hawaii conditions likely keep it at the lower end of that band. Salt-air exposure on coastal masonry installations is not specifically rated by the bulletin — HONBLUE field data needed.

PLACEHOLDER pending HONBLUE field data.

## Related entries

- Workflows: `latex-print-hp-latex`, `uvgel-print-canon-colorado`, `laminate-roll-overlaminate`
- 3M alternative for low-energy surfaces:
  - `3m-ij39` — 3M High Tack (Basic Warranty only; specifically for PE / PP / powder-coat)
  - `3m-ij180cv3` + `3m-primer-94` — for MCS warranty coverage on low-energy surfaces
- Reference documents:
  - `3m-mcs-warranty-bulletin` — for understanding why DPF 8000 is outside MCS

## Notes and history

Authored 2026-05-29 in B6 from the Arlon DPF 8000 and Avery DPF 8000 Product Information Bulletins. Promoted from pending-stub punch list. Both pending-stub IDs (`arlon-dpf-8000` and `avery-dpf-8000`) resolved by this entry — Avery DPF 8000 is folded as alias on this Arlon-primary entry given the bulletin language indicating Arlon is the originator.

**Action items:**

1. Confirm HONBLUE DPF 8000 stocking with Stan (Arlon or Avery distribution; which sub-grade).
2. Document HONBLUE typical DPF 8000 use cases (masonry construction wraps? low-energy plastic ID?).
3. Develop customer-facing disclosure document for the 6-month vertical-masonry caveat and aggressive-adhesive substrate-damage risk.
