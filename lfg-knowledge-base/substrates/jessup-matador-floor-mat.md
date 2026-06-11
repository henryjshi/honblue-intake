---
id: jessup-matador-floor-mat
display_name: Jessup Matador Reverse-Print Floor / Counter Mat (40 mil embossed slip-resistant vinyl — no adhesive required)
manufacturer: Jessup Manufacturing Company
substrate_category: floor_mat
environment: [indoor]
durability_class: medium
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from Jessup Matador Sell Sheet (Jessup 2018 / JMC MAT6500 0918) in HONBLUE's
  `Material Spec Sheets/Jessup Matador_sell_sheet.pdf`.
  Confidence 9. Matador is a UNIQUE PRODUCT CLASS — not a floor laminate, not a print
  substrate-and-laminate composition; it's a 40-mil REVERSE-PRINTED standalone floor mat
  that lays flat without adhesive. Its weight (40 mil ≈ 1mm thick rubber-mat-like body) is
  the physical attribute that keeps it in place.
  This justifies a new substrate_category value — `floor_mat` — distinct from `laminate`
  used for floor laminate overlams.
  Spec confirmations:
   - 40 mil embossed, slip-resistant printable vinyl
   - REVERSE PRINT (back side printed — protects printed surface from wear)
   - LAYS FLAT without adhesive (gauge thickness keeps mat positioned)
   - Slip resistant ASTM D-2047 PASSED
   - Optional non-slip backers (clear 6015 or white 6025)
   - White backer eliminates need for second masking layer of white ink
   - High durability for high traffic areas
   - Reusable / re-positionable
   - Print methods: Latex, UV inks
   - Available parts:
     • 6511 — 40 mil vinyl fine texture
     • 6512 — 40 mil vinyl coarse texture
     • 6015 — Clear Backer
     • 6025 — White Backer
   - Sample roll: 30"x10'
   - Stock rolls: 60"x50' (textured grades AND backer grades)
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B8 NEW from Jessup Matador Sell Sheet 2018)

aliases:
  - Jessup Matador
  - Matador
  - reverse print floor mat
  - reverse print counter mat
  - reusable floor graphic mat
  - re-positionable floor graphic
  - adhesive-free floor mat
  - heavy gauge floor graphic vinyl

suitable_use_contexts:
  - indoor_temporary
  - indoor_permanent
  - pop_retail
  - wayfinding
  - floor_traffic

not_suitable_for:
  - outdoor_temporary
  - outdoor_event_short
  - outdoor_permanent
  - fleet
  - marine_adjacent
  - regulated_ada

typical_workflows:
  - prepress-file-prep
  - flatbed-print-hp-r2000   # Latex print path
  # UV ink print path (not yet drafted)
  - zund-contour-cut         # 40 mil is within Zünd cutting capability for many tools

typical_finishes:
  - none  # Matador IS the finish layer (printed on the reverse, viewing the protected surface)

certifications:
  - astm_slip_resistant   # ASTM D-2047 PASSED

# Source: Jessup Matador Sell Sheet
manufacturer_warranty_mainland:
  expected_service_life: |
    Designed for high-traffic areas; reusable / re-positionable per Jessup positioning.
    Specific warranty duration not in the sell sheet — verify with Jessup rep.
  removability: NO ADHESIVE — mat is repositionable / movable; lay-flat by weight (40 mil gauge)

# Physical characteristics — Source: Jessup Matador Sell Sheet
physical_characteristics:
  material: embossed printable vinyl
  thickness: 40 mil (~1mm)
  print_method: REVERSE printed (printed on back side; viewing surface is the protected face)
  texture_options:
    - fine texture (item 6511)
    - coarse texture (item 6512)
  backer_options:
    - none (mat lays flat by weight alone)
    - clear non-slip backer (item 6015)
    - white non-slip backer (item 6025 — eliminates second-pass white ink requirement)
  slip_resistance: ASTM D-2047 PASSED
  installation_attribute: NO ADHESIVE — lays flat without adhesives

# Application — Source: Jessup Matador Sell Sheet
application:
  primary_use_context: durable printed counter-top mats and floor mats; reusable / re-positionable
  use_case_distribution:
    - car dealerships
    - auto parts stores
    - movie theater counters
    - sporting venues
    - museums / educational facilities
    - grocery store
    - directional signage
    - event signage
    - retail flooring
    - indoor floor graphics
    - tradeshow / special events
  ink_systems:
    - Latex
    - UV inks
  white_ink_workflow_note: |
    The white backer (item 6025) eliminates the need for a second masking layer of white ink
    behind the reverse print — major workflow advantage for shops without white-ink capability
    or wanting to reduce print time/cost.

# Available SKUs — Source: Jessup Matador Sell Sheet
available_parts:
  - part: 6511
    description: 40 mil vinyl fine texture
  - part: 6512
    description: 40 mil vinyl coarse texture
  - part: 6015
    description: Clear Backer
  - part: 6025
    description: White Backer

# Roll sizes — Source: Jessup Matador Sell Sheet
roll_sizes:
  sample_rolls:
    - 30" x 10'
  stock_rolls:
    - 60" x 50' (textured grades)
    - 60" x 50' (backer grades)

typical_widths:
  - 30in (sample roll)
  - 60in (stock roll)

adhesive_type: NONE — mat lays flat by 40 mil gauge weight
removability: fully repositionable / reusable (no adhesive)
preferred_supplier: Jessup direct, regional sign-supply distributors

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - drytac-polar-grip          # adhesive-backed alternative for fixed installation
    - 3m-ij40                    # 3M MCS-warranted floor base film (different adhesive-backed system)
  emergency_substitute: []
substitute_notes: |
  Jessup Matador is a UNIQUE PRODUCT CLASS — 40 mil reverse-print standalone floor mat that
  lays flat without adhesive. There is no direct equivalent. The defining attributes:
  - REVERSE PRINT (image on back; viewing surface is protected vinyl face)
  - NO ADHESIVE (mat is repositionable / moveable)
  - 40 mil gauge (physical weight holds in place; substantial vs floor laminate ~5-10 mil)
  - ASTM D-2047 SLIP RESISTANT (PASSED)
  Adhesive-backed floor graphics (Drytac Polar Grip + Floortex 200, 3M IJ40 + 3645, Legacy
  Floorguard) are DIFFERENT product class — permanent installation, lower service life
  per traffic, NOT reusable.
  Use Matador when:
  - Customer wants reusable / re-positionable floor mat (events; tradeshows; rotating retail)
  - Counter-top mats / mouse pad applications
  - White-ink-eliminated workflow via white backer (6025)
  - Substrate that doesn't permanently mark the floor

source_documents:
  - Material Spec Sheets/Jessup Matador_sell_sheet.pdf

division: lfg

# ===== Legal implications =====
legal_implications:
  - astm-d-2047-slip-rating-disclosure       # ASTM D-2047 is the US slip resistance standard for floor surface materials
  - no-adhesive-mat-positioning-disclosure   # Mat lays flat by gauge weight; under aggressive traffic mat may shift — verify customer placement expectations
  - reverse-print-protection-disclosure      # Reverse-print protects image from wear; print-side-up application defeats the design
  - reusable-repositionable-warranty-clause  # Mat is positioned as reusable — Jessup warranty terms TBD with rep

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: specialty
legacy_sku_aliases: []
stocking_status: not_carried_verify_with_sme
---

# Jessup Matador Reverse-Print Floor / Counter Mat

## What it is [manufacturer_stated]

Per Jessup Matador Sell Sheet (Jessup 2018 / JMC MAT6500 0918, in `Material Spec Sheets/Jessup Matador_sell_sheet.pdf`), Matador is **the newest addition to Jessup's specialty graphics media line — a 40 mil embossed, slip-resistant printable vinyl for creating durable printed counter-top mats and floor mats**.

The defining product features:

- **40 mil gauge** (~1mm thick) — substantially heavier than floor laminates
- **REVERSE PRINT** — printed on the back side; the viewing surface is the protected vinyl face (image is sandwiched between the wear surface above and the backer below)
- **LAYS FLAT without adhesive** — gauge weight keeps the mat positioned
- **ASTM D-2047 PASSED** — US slip resistance certification
- **REUSABLE / RE-POSITIONABLE** — moveable across applications

This is a UNIQUE PRODUCT CLASS — distinct from floor laminates (overlams applied to printed substrate-and-laminate composition) and from adhesive-backed floor films (Drytac Polar Grip, 3M IJ40). Matador is a standalone printed mat.

## When to use it [industry_standard]

The right product when:

- Customer needs a REUSABLE / MOVEABLE floor or counter graphic (events, tradeshows, rotating retail displays)
- No adhesive residue is acceptable on the underlying floor
- Customer wants a premium counter-top mat (auto parts counter, dealer service counter, mouse pad)
- White-ink workflow elimination via white backer (item 6025) is a workflow win
- Indoor application

Common use cases (per Jessup sell sheet):

- Car dealerships
- Auto parts stores
- Movie theater counters
- Sporting venues
- Museums / educational facilities
- Grocery stores
- Directional signage
- Event signage
- Retail flooring
- Indoor floor graphics
- Tradeshow / special events

## When not to use it [industry_standard]

- **Permanent fixed-position floor graphic** — use adhesive-backed Drytac Polar Grip / 3M IJ40 system
- **High-shear traffic** (industrial cart wheels, slipping forces) — mat may shift without adhesive
- **Outdoor application** — not positioned for outdoor use
- **Fleet / marine_adjacent** — wrong substrate class
- **Regulated ADA-specific** — ASTM D-2047 PASS is good; verify project-specific ADA compliance

## Manufacturer specifications [manufacturer_stated]

| Spec | Value |
|---|---|
| Material | Embossed printable vinyl |
| Thickness | 40 mil (~1mm) |
| Texture options | Fine (item 6511) / Coarse (item 6512) |
| Backer options | None / Clear (6015) / White (6025) |
| Slip resistance | ASTM D-2047 PASSED |
| Installation | No adhesive — lays flat by gauge weight |
| Print methods | Latex, UV inks |
| Print orientation | REVERSE (printed on back side) |
| Sample roll | 30" x 10' |
| Stock rolls | 60" x 50' (textured + backer grades) |

## Available SKUs [manufacturer_stated]

| Part | Description |
|---|---|
| 6511 | 40 mil vinyl fine texture |
| 6512 | 40 mil vinyl coarse texture |
| 6015 | Clear Backer |
| 6025 | White Backer (eliminates 2nd-pass white ink) |

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE Matador stocking pattern (texture + backer combinations): TBD
- HONBLUE reverse-print workflow on HP Latex L360: TBD
- White-ink workflow path — does HONBLUE use the white backer (6025) to eliminate white ink pass?: TBD
- Customer base for reusable floor mat product: TBD (event venues? car dealers? museums?)
- Whether HONBLUE has Zünd-cut Matador shape capability for custom mat shapes: TBD

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

- Indoor service environment generally mild; Matador's heavy gauge should perform consistently
- Reusable / re-positionable positioning is well-aligned with Hawaii event venue and tourist retail rotation cycle

## Related entries

- Adhesive-backed floor graphic alternatives (different product class):
  - `drytac-polar-grip` + `drytac-protac-floortex-200` — Drytac paired solution
  - `3m-ij40` + `3m-3645-floor-laminate` — 3M MCS-warranted floor graphic system
  - `legacy-floorguard-laminate` — Legacy adhesive-backed
- Workflows:
  - `prepress-file-prep`, `flatbed-print-hp-r2000`, `zund-contour-cut`

## Notes and history

Authored 2026-05-29 in B8 from Jessup Matador Sell Sheet 2018 (JMC MAT6500 0918).

**Action items:**

1. Confirm HONBLUE Matador stocking (which textures? which backers?).
2. Document HONBLUE reverse-print workflow / setup.
3. Document customer base for reusable mat product.
4. Add `floor_mat` to `substrate_category` vocab if validator enforces enum (currently not enforced).
