---
id: koroseal-walltalkers-wallcovering
display_name: Koroseal Walltalkers Dry-Erase Wallcovering (presentation surface wallcovering with sub-product variants)
manufacturer: Koroseal Interior Products / RJF International (Walltalkers Division)
substrate_category: wallcovering
environment: [indoor]
durability_class: long
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from Koroseal Walltalkers Presentation Dry-Erase Wallcovering Specification
  (October 2020) in HONBLUE's `Material Spec Sheets/Koroseal/Walltalkers-Specification-October-2020.pdf`
  (Division 09 72 00 architectural specification, 439 lines) plus Walltalkers Wallcovering
  Installation Instructions (`WALLTALKERS-WALLCOVERING-INSTALLATION-INSTRUCTIONS_11_2020.pdf`).
  Confidence 9.
  Walltalkers is a SPECIALTY wallcovering category distinct from standard commercial vinyl —
  presentation surface (dry-erase) wallcovering with multiple sub-product variants for
  different combinations of dry-erase + projectable + magnetic-receptive + adhesive-backed.
  Justified as separate entry from `commercial-wallcovering` because the use case
  (presentation surface) is fundamentally different from standard interior wallcovering.
  Sub-products documented in the specification §1.4.C Composition:
   - **Nu-Vu-Rite™**: non-woven backing, pigmented vinyl capped with matte, projectable,
     dry-erase film, embossed with bi-directional lenticular pattern. CA IAQ 01350 compliant.
   - **Project-Rite™**: non-woven backing, pigmented vinyl capped with matte, projectable,
     dry-erase film, slight emboss. CA IAQ 01350 compliant. Colors: 00 white / 03 white sand /
     05 off-white / 20 light beige.
   - **Matte-Rite™**: non-woven OR adhesive backing, white pigmented vinyl capped with matte,
     projectable, dry-erase film. CA IAQ 01350 compliant.
   - **Projectable Mag-Rite™**: woven backing, ferrous sheet bonded with white pigmented vinyl
     capped with matte, projectable, dry-erase film. Magnetic-receptive.
   - **Mag-Rite®**: woven backing, ferrous sheet bonded with white pigmented vinyl capped with
     semi-gloss, dry-erase film. CA IAQ 01350 compliant. Magnetic-receptive.
   - **Mag-Rite® 59**: woven backing variant of Mag-Rite®.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B7 NEW from Koroseal Walltalkers Specification October 2020 + Installation Instructions)

aliases:
  - Walltalkers
  - Koroseal Walltalkers
  - dry-erase wallcovering
  - dry erase wallcovering
  - presentation surface wallcovering
  - projectable wallcovering
  - writable wallcovering
  - magnetic dry-erase wallcovering
  - magnetic-receptive wallcovering
  # Sub-product variants
  - Nu-Vu-Rite
  - Project-Rite
  - Matte-Rite
  - Projectable Mag-Rite
  - Mag-Rite
  - Mag-Rite 59
  - Pigmented Dry Erase Wallcovering
  - Adhesive Backed Dry Erase Wallcovering

suitable_use_contexts:
  - indoor_permanent  # presentation surfaces in commercial / education
  - office            # conference rooms, brainstorm rooms, executive floors
  - hospitality       # event center pre-function space; conference space
  - retail            # employee training / huddle areas

not_suitable_for:
  - outdoor_permanent
  - outdoor_temporary
  - outdoor_event_short
  - fleet
  - marine_adjacent
  - floor_traffic
  - regulated_ada

typical_workflows:
  - prepress-file-prep
  - wallcovering-install  # see labor/wallcovering-install

typical_finishes:
  - none  # Walltalkers IS the finish layer; selected from catalog

certifications:
  - class_a_fire  # ASTM E84 fire rating per Walltalkers specification §1.2 A; specific class per product variant
  - greenguard    # most Walltalkers variants meet California Indoor Air Quality Specification 01350

# Source: Koroseal Walltalkers Specification October 2020 (Division 09 72 00)
manufacturer_warranty_mainland:
  warranty_period: per Koroseal Walltalkers division standard warranty (5-year industry-standard for commercial wallcovering; verify per variant)
  removability: paste-applied removable (Adhesive Backed variant has separate handling)

# Sub-products with use-case differentiation — Source: Walltalkers Spec §1.4.C Composition
sub_products:
  - variant_id: Nu-Vu-Rite
    composition: non-woven backing + pigmented vinyl + matte projectable dry-erase film
    surface_pattern: embossed bi-directional lenticular pattern
    projectable: yes
    magnetic: no
    backing: non-woven
    ca_iaq_01350: compliant
  - variant_id: Project-Rite
    composition: non-woven backing + pigmented vinyl + matte projectable dry-erase film
    surface_pattern: slight emboss
    projectable: yes
    magnetic: no
    backing: non-woven
    colors_specified: ["00 white", "03 white sand", "05 off-white", "20 light beige"]
    ca_iaq_01350: compliant
  - variant_id: Matte-Rite
    composition: white pigmented vinyl + matte projectable dry-erase film
    backing: non-woven OR adhesive backing (specify per project)
    projectable: yes
    magnetic: no
    ca_iaq_01350: compliant
  - variant_id: Projectable Mag-Rite
    composition: woven backing + ferrous sheet + white pigmented vinyl + matte projectable dry-erase film
    projectable: yes
    magnetic: yes (ferrous sheet receptive to magnets)
    backing: woven
  - variant_id: Mag-Rite
    composition: woven backing + ferrous sheet + white pigmented vinyl + semi-gloss dry-erase film
    projectable: no  # semi-gloss not optimal for projection
    magnetic: yes
    backing: woven
    ca_iaq_01350: compliant
  - variant_id: Mag-Rite 59
    composition: woven backing + ferrous sheet + white pigmented vinyl + semi-gloss dry-erase film
    projectable: no
    magnetic: yes
    backing: woven
    ca_iaq_01350: compliant

# Related accessories per spec §1.1 A
related_accessories:
  - Tray, Trim, and Presentation Rails  # §1.1 A.8
  - End caps and trim hardware

application:
  primary_use_context: presentation surfaces — conference rooms, training rooms, classrooms, brainstorm rooms, executive offices
  secondary_use_context: indoor display surfaces requiring dry-erase capability
  install_discipline: skilled commercial wallcovering contractor with no less than 3 years documented experience installing dry-erase wallcovering (per spec §1.4 B)
  install_reference_standards:
    - ASTM E84 (surface burning characteristics)
    - GA-214-M-97 (Gypsum Association recommended levels of gypsum board finish)
  install_substrate_prep: Division 09 91 23 (interior painting — priming for vinyl wall coverings)
  related_divisions:
    - Division 26 51 00 (Interior Lighting — affects projection performance)
    - Division 09 20 00 (Plaster and Gypsum Board — wall substrate)
    - Division 09 91 23 (Interior Painting — primer for vinyl wallcoverings)
    - Division 09 72 16.13 (Flexible Vinyl Wall Coverings — related category)
    - Division 10 11 00 (Visual Display Surfaces — chalk and markerboards alternative)

typical_widths:
  - per Koroseal Walltalkers product catalog; consult per variant

adhesive_type: paste-applied for non-woven backed variants; adhesive backing for Matte-Rite adhesive variant
removability: paste-applied removable
preferred_supplier: Koroseal Interior Products / RJF International direct, koroseal.com/walltalkers

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - commercial-wallcovering   # standard commercial vinyl wallcovering — loses dry-erase capability
substitute_notes: |
  Walltalkers is a SPECIALTY presentation-surface wallcovering category — the dry-erase /
  projectable / magnetic-receptive capabilities are the defining product features. No direct
  cross-vendor equivalent exists at the full sub-product matrix.
  Substituting AWAY to standard commercial vinyl wallcovering (Type II / Dreamscape) loses
  dry-erase and projection capability entirely — appropriate only if the customer accepts
  losing the presentation-surface use case.
  When customer needs magnetic + dry-erase: Projectable Mag-Rite or Mag-Rite variants.
  When customer needs projection + dry-erase (no magnetic): Nu-Vu-Rite, Project-Rite, or
  Matte-Rite variants.
  When customer needs dry-erase only (no projection, no magnetic): Matte-Rite or related.

# Source documents
source_documents:
  - Material Spec Sheets/Koroseal/Walltalkers-Specification-October-2020.pdf
  - Material Spec Sheets/Koroseal/WALLTALKERS-WALLCOVERING-INSTALLATION-INSTRUCTIONS_11_2020.pdf

division: lfg

# ===== Legal implications =====
legal_implications:
  - install-experience-requirement-disclosure   # spec §1.4 B: installer must have ≥3 years documented experience installing dry-erase wallcovering
  - magnetic-vs-non-magnetic-disclosure         # sub-product selection: magnetic variants require ferrous sheet; non-magnetic variants do not
  - projection-vs-non-projection-disclosure     # matte projectable variants vs semi-gloss non-projectable variants
  - fire-rating-jurisdiction-disclosure         # ASTM E84 fire rating per variant; specific class confirmation per project
  - ca-iaq-01350-substantiation-disclosure      # CA Indoor Air Quality Specification 01350 compliance varies by sub-product variant
  - wall-prep-priming-disclosure                # Division 09 91 23 priming for vinyl wallcoverings required per spec

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: wallcovering
legacy_sku_aliases: []
stocking_status: special_order
---

# Koroseal Walltalkers Dry-Erase Wallcovering

## What it is [manufacturer_stated]

Per Koroseal Walltalkers Presentation Dry-Erase Wallcovering Specification (Division 09 72 00, October 2020, in `Material Spec Sheets/Koroseal/Walltalkers-Specification-October-2020.pdf`), Walltalkers is a SPECIALTY family of dry-erase / projectable / magnetic-receptive wallcoverings designed specifically for presentation surfaces — conference rooms, training rooms, brainstorm spaces, classrooms, and executive offices where the wall doubles as a writable / projection surface.

The Walltalkers product line covers six distinct sub-product variants (per spec §1.4.C):

- **Nu-Vu-Rite™** — projectable dry-erase with lenticular emboss; non-woven backing; CA IAQ 01350 compliant
- **Project-Rite™** — projectable dry-erase with slight emboss; non-woven backing; available in 4 colors (white / white sand / off-white / light beige); CA IAQ 01350 compliant
- **Matte-Rite™** — projectable dry-erase; non-woven OR adhesive backing; CA IAQ 01350 compliant
- **Projectable Mag-Rite™** — magnetic-receptive (ferrous sheet) + projectable dry-erase; woven backing
- **Mag-Rite®** — magnetic-receptive + semi-gloss dry-erase (NOT optimal for projection); woven backing; CA IAQ 01350 compliant
- **Mag-Rite® 59** — woven backing variant of Mag-Rite®

The product family also includes presentation accessories: trays, trim, presentation rails, end caps.

## When to use it [industry_standard]

The right substrate when ALL of the following apply:

- Application is a presentation / collaboration / writable wall surface
- Customer needs dry-erase capability (and possibly projection AND/OR magnetic-receptive)
- Install is in a permanent indoor commercial space (conference room, training room, classroom, executive office)
- Installer has ≥3 years documented experience installing dry-erase wallcovering (per spec §1.4 B)

Common buyer scenarios:

- "We need a conference room wall that doubles as a whiteboard" → Nu-Vu-Rite or Matte-Rite
- "Training room with projection + whiteboard" → Project-Rite (specify color) or Matte-Rite
- "Brainstorm room — wall must accept magnets for sticky-note-style work" → Projectable Mag-Rite
- "Executive office — clean writable surface, no projection needed" → Mag-Rite® (semi-gloss)
- "Classroom — large-format dry-erase + magnetic capability" → Mag-Rite® 59 or Projectable Mag-Rite

## When not to use it [manufacturer_stated]

- Standard interior wallcovering (no presentation surface requirement) → use `commercial-wallcovering`
- Outdoor — wrong substrate class
- Floor traffic — wrong substrate class
- Wet rooms — wrong substrate class
- Customer wants traditional whiteboard (separate Division 10 11 00 product) — not wallcovering

## Manufacturer specifications [manufacturer_stated]

See frontmatter `sub_products` block for variant-by-variant detail. Highlights from spec §1.1 A "Division Includes":

- Dry Erase Wallcovering
- Magnetic Receptive Dry Erase Wallcovering
- Projection Dry Erase Wallcovering
- Dry Erase Wallcovering with Grid (specified per project)
- Dry Erase Wallcovering with Lines (specified per project)
- Adhesive Backed Dry Erase Wallcovering
- Pigmented Dry Erase Wallcovering
- Tray, Trim, and Presentation Rails accessories

## Install requirements [manufacturer_stated]

Per spec §1.4 Quality Assurance:

- Manufacturer: single source per product type
- Installer: ≥3 years documented experience installing dry-erase wallcovering of the types and extent required

Per spec §1.1 B Related Divisions, integration with:

- Division 26 51 00 (Interior Lighting — affects projection performance)
- Division 09 20 00 (Plaster and Gypsum Board — wall substrate)
- Division 09 91 23 (Interior Painting — primer for vinyl wallcoverings)
- Division 09 72 16.13 (Flexible Vinyl Wall Coverings — related category)
- Division 10 11 00 (Visual Display Surfaces — chalk and markerboards alternative)

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when Stan / install lead reviews.)*

- HONBLUE Walltalkers stocking: TBD (likely special-order per project; not inventoried)
- HONBLUE installer ≥3-year experience tracking: HONBLUE WIA-aligned installer roster review against the experience requirement
- HONBLUE customer base requesting Walltalkers: TBD (corporate TI? hospitality conference space? Hawaii schools? state offices?)
- HONBLUE pricing approach: TBD (premium specialty substrate)

## Related entries

- Workflows:
  - `prepress-file-prep` — for grid / lines / pigmented custom configurations
  - `wallcovering-install` — install discipline (with ≥3-year experience requirement)
- Substrates that pair / substitute:
  - `commercial-wallcovering` — standard commercial vinyl alternative (loses dry-erase capability)

## Notes and history

Authored 2026-05-29 in B7 from Koroseal Walltalkers Specification October 2020 (Division 09 72 00, 439 lines) and Walltalkers Wallcovering Installation Instructions November 2020.

**Action items:**

1. Confirm HONBLUE Koroseal Walltalkers stocking / supplier relationship with Stan.
2. Document HONBLUE installer roster against ≥3-year Walltalkers-specific experience requirement.
3. Identify HONBLUE customer base for presentation-surface wallcovering (Hawaii corporate, education, hospitality conference / event space).
