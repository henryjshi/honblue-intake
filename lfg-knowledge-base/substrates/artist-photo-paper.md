---
id: artist-photo-paper
display_name: Artist Photo Paper 230g (Eco-Sol / Latex Compatible Photo-Realistic Paper Print Media — Gloss and Matte variants)
manufacturer: multiple (data sheets 2063 / 2064 are unbranded by source — typical SAV Korean / Asian eco-sol paper supplier)
substrate_category: paper_print_media
environment: [indoor]
durability_class: short
source_type: manufacturer_stated
confidence_score: 8
confidence_notes: |
  Authored from two data sheets in HONBLUE's `Material Spec Sheets/`:
  - 2063_datasheet - Artist Photo Paper Gloss
  - 2064_datasheet - Artist Photo Paper Matte
  Confidence 8 (not 9). The data sheets are unbranded — they describe "Eco-Sol Artist Paper
  Glossy 230g" and "Eco-Sol Artist Paper Matte 230g" but don't name the specific manufacturer
  in the extracted text. The "2063 / 2064" item numbers suggest a LexJet-style distributor
  catalog SKU, not a manufacturer part number. Verify with Stan whether HONBLUE sources via
  LexJet, Sihl, MagicInkjet, FDC, or another distributor — confidence raises to 9 once
  manufacturer attribution is confirmed.
  Spec confirmations from both data sheets:
   - 230g paper-based print media (poster + fine-art grade)
   - 195 micron / 7.8 mil caliper (per spec); 192 micron measured (ASTM D645)
   - Gloss variant (2063): 60° gloss 87.7 / 85° gloss 92.1 (ASTM D2457); L.a.b 85 / 0 / -6 (ANSI T D50/2°/Abs/No)
   - Matte variant (2064): identical caliper / weight / L.a.b values per data sheet
     (NOTE: matte data sheet replicates the gloss spec table — verify matte-specific gloss values with supplier)
   - 36" / 50" / 54" / 60" widths; 50m (165 ft) length; 3" core
   - Ink compatibility: ECO Solvent (excellent), Solvent (very good), UV-Curable (good per ratings table)
   - Printer compatibility: HP / Epson / Roland / Mimaki / Mutoh / Seiko / Oce — Eco Solvent + LATEX
     (NOTE: matte data sheet headline says "LATEX PRINTING MEDIA (NEW PRINTER APPLICATION)" —
     latex compatibility confirmed for matte; gloss data sheet has the same headline)
   - Printing conditions: 15-30°C (59-86°F), 30-60% RH
   - Recommended pre/post heaters around 30°C (86°F)
   - Don't overlap printed material before drying
   - Lamination optional but recommended for image protection / fade reduction
   - Storage: 10-25°C (50-77°F), 50% RH
   - Shelf life: 1 year in original package
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B9 NEW from 2063 / 2064 Artist Photo Paper data sheets)

aliases:
  - Artist Photo Paper
  - Artist Photo Paper Gloss
  - Artist Photo Paper Matte
  - Eco-Sol Artist Paper
  - 230g photo paper
  - eco-sol paper 230g
  - latex photo paper
  - poster paper 230g
  - fine art photo paper
  - 2063 Photo Paper
  - 2064 Photo Paper

suitable_use_contexts:
  - indoor_temporary
  - indoor_permanent     # "long term display" per data sheet
  - pop_retail
  - wayfinding           # poster-scale wayfinding

not_suitable_for:
  - outdoor_temporary    # paper-based; outdoor durability claim in data sheet is qualified ("indoor/outdoor installation") but PAPER MEDIA is not standard outdoor signage
  - outdoor_event_short
  - outdoor_permanent
  - fleet
  - marine_adjacent
  - floor_traffic
  - regulated_ada

typical_workflows:
  - prepress-file-prep
  - latex-print-hp-latex   # latex compatibility confirmed in both data sheets
  # eco-solvent print path (not yet drafted — most common ink chemistry for this media)
  # solvent print path (not yet drafted)
  - laminate-roll-overlaminate  # optional; recommended per data sheets

typical_finishes:
  - none   # IS the print media; overlam optional
  - 3m-8519-laminate   # if customer wants luster lamination for image protection
  - 3m-8520-laminate   # if customer wants matte lamination

certifications: []

# Source: 2063 / 2064 Artist Photo Paper data sheets
manufacturer_warranty_mainland:
  product_positioning: |
    Photo-realistic prints, fine art reproduction, display (posters, billboards, kiosks),
    point-of-purchase printing — designed for long-term display with brilliant colors and
    high image resolution; cost-effective multi-purpose photo-quality printing.
  storage_conditions: 10-25°C (50-77°F), 50% RH
  shelf_life: 1 year (original package, recommended conditions)
  removability: N/A (paper print media, not adhesive-backed; mounting per customer install)
  warranty_disclaimer: |
    "Information provided here is subject to our test criteria and subject to change without
    prior notice. No media warranty is implied. All material should be tested by purchaser to
    determine final suitability."

# Family variants — Source: 2063 / 2064 data sheets
family_variants:
  - variant_id: Artist Photo Paper Gloss (item 2063)
    surface: High Glossy
    finish: gloss
    weight: 230g
    caliper: 195 micron (7.8 mil); 192 micron measured (ASTM D645)
    gloss_60_degrees: 87.7
    gloss_85_degrees: 92.1
    lab_value: 85 / 0 / -6 (ANSI T D50/2°/Abs/No)
    ink_compatibility: Eco Solvent (Excellent); Solvent (Very Good); UV-Curable (Good)
    printer_compatibility: Most Solvent / Eco Solvent + LATEX (HP, Epson, Roland, Mimaki, Mutoh, Seiko, Oce)
    use_case_positioning: |
      Photo-realistic prints, fine art reproduction, posters / billboards / kiosks,
      point-of-purchase. Elegant gloss + high ink absorption. Unique textured base surface
      enables graphic art applications.

  - variant_id: Artist Photo Paper Matte (item 2064)
    surface: Matte
    finish: matte
    weight: 230g
    caliper: 195 micron (7.8 mil); 192 micron measured (ASTM D645)
    ink_compatibility: Eco Solvent (Excellent); Solvent (Very Good); UV-Curable (Good)
    printer_compatibility: Most Solvent / Eco Solvent + LATEX (HP, Epson, Roland, Mimaki, Mutoh, Seiko, Oce)
    use_case_positioning: |
      Same use cases as Gloss; matte finish for non-reflective display applications, fine
      art reproduction where glare control matters. Elegant matte + high ink absorption.
      Unique textured base surface enables graphic art applications.

# Application — Source: 2063 / 2064 data sheets + industry-standard photo paper usage
application:
  primary_use_context: |
    Indoor poster + fine-art reproduction + photo-realistic prints. Specialized coating layer
    for eco-sol ink (latex also compatible per data sheets). 230g paper weight provides body
    for poster-scale displays.
  marketed_use_cases:
    - photo-realistic prints
    - fine art reproduction
    - posters
    - billboards (indoor billboard / large-format display only)
    - kiosks
    - point-of-purchase printing
  printing_setup:
    temperature_range: 15-30°C (59-86°F)
    humidity_range: 30-60% RH
    recommended_heaters: pre and post heaters around 30°C (86°F)
    drying_discipline: don't overlap printed material before drying up
  lamination_guidance: |
    Lamination is OPTIONAL but RECOMMENDED for image protection and fade reduction.
    Choose 3M 8519 (luster) or 8520 (matte) per customer aesthetic preference.

typical_widths:
  - 36 in
  - 50 in
  - 54 in
  - 60 in

typical_lengths:
  - 50 m (165 ft)

core: 3 inch

adhesive_type: N/A (paper print media; not adhesive-backed)
removability: N/A
preferred_supplier: LexJet (suspected based on 2063/2064 SKU pattern); Sihl; MagicInkjet; FDC — verify with Stan

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute: []
  emergency_substitute: []
substitute_notes: |
  Eco-sol / latex photo paper is a commodity print media category — equivalent products are
  available from numerous distributors (LexJet, Sihl, MagicInkjet, FDC Films, Image One Impact)
  at similar 230g weight and gloss / matte finish options.
  HONBLUE's specific sourcing path for this product (2063 / 2064 SKUs) is the open question
  for the SME punch list — identifies which distributor to maintain the supplier relationship
  with and what the exact unit-economics path is.

source_documents:
  - Material Spec Sheets/2063_datasheet - Artist Photo Paper Gloss.pdf
  - Material Spec Sheets/2064_datasheet - Artist Photo Paper Matte.pdf

division: lfg

# ===== Legal implications =====
legal_implications:
  - no-media-warranty-disclosure                # Data sheet explicitly states "No media warranty is implied"
  - purchaser-testing-required-clause           # Data sheet requires purchaser to test for final suitability
  - one-year-shelf-life-storage-condition       # 1-year shelf life conditional on 50% RH / 50-77°F storage
  - climate-controlled-storage-disclosure       # Hawaii ambient may exceed 50% RH — climate-controlled storage required to preserve shelf life
  - lamination-optional-disclosure              # Lamination is optional but customer expectation should set on bare paper service life

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: paper_media
legacy_sku_aliases: []
stocking_status: not_carried_verify_with_sme
---

# Artist Photo Paper 230g

## What it is [manufacturer_stated]

Per Artist Photo Paper data sheets (items 2063 Gloss / 2064 Matte, in `Material Spec Sheets/`), Artist Photo Paper is a **230g paper print media with specialized coating layer for eco-sol ink** (latex compatibility also confirmed per data sheets — both note "LATEX PRINTING MEDIA (NEW PRINTER APPLICATION)"). Designed for photo-realistic prints, fine art reproduction, posters, billboards, kiosks, and point-of-purchase printing.

The product is part of a two-variant family — Gloss (item 2063) and Matte (item 2064) — at the same 230g weight, same 195 micron caliper (192 micron ASTM D645), and same ink / printer compatibility profile. The variants differ in surface finish only.

**Confidence 8** (not 9) because the data sheets are unbranded — the "2063 / 2064" SKU pattern suggests a LexJet-style distributor catalog SKU rather than a manufacturer part number. Verify HONBLUE sourcing path (which distributor) for manufacturer attribution.

## When to use it [industry_standard]

The right print media when:

- Customer needs photo-realistic image quality on poster / display scale
- Print media is indoor with optional lamination for longer service life
- HONBLUE's print path is eco-solvent / latex / solvent / UV-curable (all compatible per data sheets)
- Customer wants gloss (high reflective) or matte (low reflective) finish

Common use cases (per data sheets):

- Photo-realistic prints (fine art reproduction)
- Posters / billboards / kiosks (indoor billboard scale, not outdoor signage)
- Point-of-purchase printing
- Display / marketing collateral with photo-grade image quality

## When not to use it [industry_standard]

- **Outdoor signage** — paper-based; outdoor durability not standard
- **Adhesive-backed wallcovering applications** — use peel-and-stick or commercial vinyl wallcovering instead
- **Floor / fleet / marine_adjacent** — wrong substrate class
- **Long-term unprotected display** — lamination strongly recommended for service life beyond short-term

## Variant comparison [manufacturer_stated]

| Spec | Gloss (item 2063) | Matte (item 2064) |
|---|---|---|
| Surface | High Glossy | Matte |
| Weight | 230g | 230g |
| Caliper | 195 micron (7.8 mil) | 195 micron (7.8 mil) |
| Caliper (ASTM D645) | 192 micron | 192 micron |
| Gloss 60° / 85° | 87.7 / 92.1 (gloss values) | (data sheet replicates gloss values — verify matte-specific values with supplier) |
| L.a.b | 85 / 0 / -6 | 85 / 0 / -6 |
| Widths | 36" / 50" / 54" / 60" | 36" / 50" / 54" / 60" |
| Length | 50m (165 ft) | 50m (165 ft) |
| Core | 3" | 3" |

**SME data sheet flag**: the Matte data sheet (2064) replicates the gloss values from the Gloss data sheet (2063). Verify with supplier whether matte has documented matte-specific gloss values, or whether the matte data sheet has a typo/copy-paste error.

## Ink compatibility [manufacturer_stated]

| Ink | Compatibility |
|---|---|
| Eco Solvent | ★ Excellent |
| Solvent | ◎ Very good |
| UV-Curable | ○ Good |
| Latex | Confirmed compatible (per data sheet headline "LATEX PRINTING MEDIA") |

Printer compatibility: HP, Epson, Roland, Mimaki, Mutoh, Seiko, Oce — Eco Solvent + Latex.

## Printing setup [manufacturer_stated]

| Parameter | Setting |
|---|---|
| Temperature range | 15-30°C (59-86°F) |
| Humidity range | 30-60% RH |
| Pre/post heater | ~30°C (86°F) |
| Drying discipline | Don't overlap printed material before drying up |

## Storage [manufacturer_stated]

- Temperature: 10-25°C (50-77°F)
- Humidity: 50% RH
- Shelf life: 1 year in original package

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- **HONBLUE distributor / sourcing path for 2063 / 2064 SKUs** — LexJet? Sihl? MagicInkjet? FDC? Image One Impact?
- HONBLUE photo paper stocking pattern (gloss vs matte; width vs custom): TBD
- HONBLUE print path for this media — HP Latex L360? Eco-solvent press? Customer-routed via vendor print path?: TBD
- Standard HONBLUE poster-grade customer offer — is photo paper the volume product or a specialty option?: TBD
- Whether HONBLUE positions this as fine-art-grade reproduction or commodity poster paper: TBD

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

- Hawaii ambient humidity (60-85% typical) exceeds the 50% RH storage condition — **climate-controlled storage required** to preserve 1-year shelf life
- High humidity may also affect printing quality — pre/post heater setup discipline matters more in Hawaii
- Outdoor durability per data sheet is qualified ("indoor/outdoor installation"); Hawaii outdoor exposure (UV + humidity + salt) is more aggressive than mainland — treat as indoor-only product unless customer accepts heavy lamination protection

## Related entries

- Workflows:
  - `prepress-file-prep` — file prep for photo-realistic image quality
  - `latex-print-hp-latex` — confirmed compatible per data sheet
- Optional finishing:
  - `laminate-roll-overlaminate` — recommended for image protection / fade reduction
  - `3m-8519-laminate` (luster) or `3m-8520-laminate` (matte) for customer aesthetic preference

## Notes and history

Authored 2026-05-29 in B9 from Artist Photo Paper Gloss (2063) / Matte (2064) data sheets. Confidence 8 pending manufacturer attribution verification with Stan.

**Action items:**

1. **Confirm HONBLUE distributor / sourcing path for items 2063 / 2064** — manufacturer attribution unclear from data sheets.
2. Verify matte (2064) data sheet gloss values with supplier — appears to replicate gloss (2063) values; possible data sheet typo.
3. Document HONBLUE photo paper stocking and print path.
4. Document HONBLUE positioning as fine-art reproduction vs commodity poster paper.
5. Document Hawaii climate-controlled storage discipline.
