---
id: acrylic-optical-clarity-laminate
display_name: Acrylic Optical Clarity Laminate (face-mount overlay for photo + art mount)
manufacturer: multiple (3M optical-clarity laminates; Drytac optical clear; specialty face-mount overlay films)
substrate_category: laminate
environment: [indoor]
durability_class: long
source_type: industry_standard
confidence_score: 6
confidence_notes: |
  Authored in sub-batch 29 — acrylic protective coatings family. Optical clarity laminate is
  the premium face-mount overlay used to mount fine-art photographic prints to the back of
  clear cast acrylic for premium "behind glass" aesthetic without visible adhesive interference.

  Key requirement: optically clear without bubble formation, no yellowing over years, refractive
  index match with cast acrylic for invisible bond. 3M and Drytac both produce optical-clear
  pressure-sensitive face-mount overlays purpose-built for this application.

  GAPS for SME (Dave / Stan):
  (1) HONBLUE face-mount workflow standardization
  (2) Optical clarity laminate stocking — which 3M / Drytac SKU is workhorse
  (3) Premium photo / art face-mount production scale

  See `_vocabularies.md` for variants[] field convention.
status: draft
last_verified: 2026-06-01
last_verified_by: Henry (sub-batch 29 acrylic coatings)
division: lfg

aliases:
  - optical clear laminate
  - face-mount laminate
  - acrylic face-mount overlay
  - clear bond laminate
  - photo face-mount film
  - art mount laminate
  - bubble-free mount laminate

suitable_use_contexts:
  - indoor_permanent
  - face_mount
  - fine_art_photo
  - gallery_print
  - premium_wall_art
  - residential_premium_decor

not_suitable_for:
  - vehicle
  - floor_traffic
  - outdoor (UV degrades optical clarity over years)
  - cost_sensitive_art (use standard mount-rigid-to-substrate path)

typical_workflows:
  - prepress-file-prep
  - subsurface-print  # for direct-print face-mount
  - mount-rigid-to-substrate  # for printed-then-mounted path
  - laminate-roll-overlaminate  # if used as overlay before mount

typical_finishes:
  - optical-clear (gloss face)
  - matte-clear (specialty)

certifications: []
typical_widths: per face-mount workflow; cut-to-print

variants:
  - id: 3m-optical-clear-aftermarket
    surface: gloss
    color: clear
    grade: specialty
    manufacturer_sku: "3M optical-clear face-mount adhesive"
    notes: "3M-branded optical clear; workhorse face-mount overlay"
  - id: drytac-optical-clear
    surface: gloss
    color: clear
    grade: specialty
    manufacturer_sku: "Drytac MountCote / similar optical clear"
    notes: "Drytac-branded optical clear; alternative source"

adhesive_type: pressure-sensitive (optical clear)
removability: permanent
preferred_supplier: 3M direct, Drytac direct, premium-art-mount specialty distributors

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute: []
  emergency_substitute: []

substitute_notes: |
  Optical clarity laminates are the only acceptable mounting media for premium face-mount
  fine-art photo / wall-art production. Substituting standard pressure-sensitive adhesives
  produces visible bubbles, optical interference, or yellowing.

source_documents:
  - Material Spec Sheets/  # 3M optical-clear face-mount datasheet (if available)

legal_implications:
  - face-mount-workflow-disclosure  # face-mount path differs from standard mount; warranty differs
  - optical-clarity-disclosure  # bubble / clarity expectations setting

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: laminate_overlaminate
legacy_sku_aliases: []
stocking_status: special_order
---

# Acrylic Optical Clarity Laminate (face-mount overlay)

Premium optically clear pressure-sensitive overlay for face-mounting fine-art photographs and prints to the back of clear cast acrylic. The acrylic acts as the visible face; the print is mounted to the back via the optical clarity laminate; the assembled piece has the "behind glass" premium aesthetic without visible adhesive interference.

## When to use [industry_standard]

- **Face-mount fine-art photography** — gallery / museum / collector-grade photo mount
- **Premium wall art** — hospitality / residential premium decor where face-mount aesthetic is the spec
- **Custom photographic print mounts** — DIY-impossible aesthetic that justifies premium pricing
- **Backlit photo mount** — when paired with backlit acrylic for illuminated photo display

## When not to use [industry_standard]

- **Outdoor** — UV degrades optical clarity over years
- **Standard art mount** — cheaper standard pressure-sensitive adhesives suffice when face-mount aesthetic isn't required
- **Vehicle / floor traffic** — wrong substrate class

## Related entries

- Paired with: [`acrylic-flat-panel`] (1/4" cast for face-mount), [`acrylic-dimensional`] (premium thicker face-mount)
- Product: [`wall-art-poster-print`] face-mount compositions
- Workflows: [`subsurface-print`], [`mount-rigid-to-substrate`]
