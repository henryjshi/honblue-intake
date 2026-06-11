---
id: canvas-print-media
display_name: Canvas Print Media (gallery wrap canvas for fine art + photographic print)
manufacturer: multiple (Breathing Color Lyve / Crystalline; HP Universal Canvas; LexJet Sunset Select Matte Canvas; others)
substrate_category: paper_print_media
environment: [indoor]
durability_class: long
source_type: industry_standard
confidence_score: 6
confidence_notes: |
  Authored in sub-batch 29 as part of the deferred-substrate authoring pass. Canvas print
  media is a Latex / pigment-printable woven substrate (cotton / poly blend) for gallery wrap,
  stretched canvas, and premium photographic print mount.

  GAPS for SME (Stan):
  (1) Which canvas brand is HONBLUE-stocked (Breathing Color / LexJet / HP / other)
  (2) Whether canvas is direct-printed or sourced pre-printed for stretch / mount
  (3) Canvas finishing workflow — stretcher bars, gallery wrap, framed
  (4) Whether HONBLUE produces canvas in-house or outsources to a fine-art print partner

  Surfaced in sub-batch 25 LFG-expert review as a true authoring gap (vs. alias-rename problems
  for most other "missing" substrates).

  See `_vocabularies.md` for variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 deferred substrate authoring)
division: lfg

aliases:
  - canvas
  - gallery wrap canvas
  - stretched canvas
  - art canvas
  - print canvas
  - photo canvas
  - giclée canvas
  - Lyve canvas
  - Breathing Color canvas

suitable_use_contexts:
  - indoor_permanent
  - fine_art
  - gallery_print
  - photographic_print
  - hospitality_decor
  - residential_premium_decor

not_suitable_for:
  - vehicle
  - floor_traffic
  - outdoor (canvas is moisture-sensitive)
  - exterior_signage

typical_workflows:
  - prepress-file-prep
  - latex-print-hp-latex  # primary canvas print path
  - uvgel-print-canon-colorado  # alternative (less common)
  - mount-rigid-to-substrate  # for stretched / mounted canvas

typical_finishes:
  - gallery-wrap (canvas stretched over wood frame; wrap-around image on edges)
  - museum-mount (canvas mounted flat with frame border)
  - framed-print (canvas in traditional matted frame)
  - laminate-overcoat (specialty for high-touch protection)

certifications: []
typical_widths:
  - 36 in roll
  - 44 in roll
  - 50 in roll
  - 60 in roll

variants:
  - id: matte-cotton-poly
    surface: matte
    color: white
    grade: standard
    manufacturer_sku: "LexJet Sunset Select Matte / Breathing Color Crystalline"
    notes: "Matte cotton/poly blend; standard fine-art canvas"
  - id: satin-cotton-poly
    surface: satin
    color: white
    grade: standard
    notes: "Satin finish; balance between matte + gloss"
  - id: gloss-canvas
    surface: gloss
    color: white
    grade: standard
    notes: "Gloss canvas; vibrant color saturation; photographic"
  - id: bright-white-poly
    surface: matte
    color: bright_white
    grade: specialty
    manufacturer_sku: "Breathing Color Lyve"
    notes: "Brighter white poly; highest color gamut"

adhesive_type: N/A
removability: permanent
preferred_supplier: Breathing Color, LexJet, HP supplies, regional fine-art distributors

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - artist-photo-paper  # paper-based alternative for fine-art print
  emergency_substitute: []

substitute_notes: |
  Canvas is purpose-bonded for gallery wrap aesthetic. Paper-based artist photo paper is the
  flat-mount alternative when the wrapped-edge aesthetic isn't required.

source_documents: []

legal_implications:
  - moisture-disclosure  # canvas is moisture-sensitive; not for humid / outdoor
  - print-fade-disclosure  # canvas print longevity per ink + lamination choice

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: paper_media
legacy_sku_aliases:
  - JET0252
  - JET1201-1
stocking_status: stocked
---

# Canvas Print Media

Latex / pigment-printable woven canvas (cotton / poly blend) for gallery wrap, stretched canvas, and premium fine-art / photographic print mount. Distinct from paper-based fine-art print (which mounts flat); canvas wraps around stretcher bars for the gallery-wrap aesthetic with image continuing onto the edges.

## When to use [industry_standard]

- **Gallery wrap fine art** — canvas stretched over wood stretcher bars; image wraps onto edges
- **Hospitality decor** — large-scale canvas wall art for hotel / restaurant / corporate
- **Photographic print premium** — gallery-grade photographic prints
- **Premium residential decor** — high-end home art

## Related entries

- Alternative paper-based: [`artist-photo-paper`]
- Product: [`wall-art-poster-print`] gallery wrap composition
- Workflows: [`latex-print-hp-latex`], [`mount-rigid-to-substrate`]
