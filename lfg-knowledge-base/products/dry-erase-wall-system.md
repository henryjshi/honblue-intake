---
id: dry-erase-wall-system
display_name: Dry-Erase Wall System (writable / magnetic / projectable wallcovering — corporate L&D / education / training)
product_type:
  parent: wall_graphics_and_coverings
  subtype: dry_erase_wall_system

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: in_house
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: koroseal-walltalkers-wallcovering
    tier: standard
    use_context: indoor_permanent
    notes: "Walltalkers dry-erase wallcovering"
  - id: seal-write-dry-erase-laminate
    tier: specialty
    use_context: indoor_permanent
    notes: "SEAL Write laminate for branded-background dry-erase"
  - id: magnum-magnetics-digimaxx-engage
    tier: specialty
    use_context: indoor_permanent
    notes: "Magnetic-receptive printable film — pair with magnetic base for write + magnet wall"
size_constraints:
  max_unsemmed_in: 54 x roll-length (per Walltalkers roll)
  seaming_required_above: panel_widths
  max_practical_in: Multi-panel up to room-scale
  oversize_handling: |
    Panel-based install with seam-matching; pattern repeats minimal on dry-erase substrates.

site_survey:
  requirement: always
  conditions: |
    Wall prep verification, projection-system integration (when applicable), magnetic-backing structural assessment.

customization_scope:
  custom_size: yes
  custom_shape: no
  custom_finish: limited
  custom_substrate: limited
  pricing_implication: |
    Substrate tier drives cost. Magnetic / projectable add features. Branded-background option via SEAL Write.
source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Authored in P1-4B from B7 `koroseal-walltalkers-wallcovering` + B8 `hb-dry-erase-vinyl` +
  B8 `seal-write-dry-erase-laminate` substrates. Previously surfaced as compositions in
  `wallpaper-b2b` (Walltalkers premium) + `pos-menu-signage` (dry-erase menu board); now
  consolidated as standalone product because the customer + use case is materially distinct
  from aesthetic wallcovering work.
  Buyer is corporate L&D / education facility / training facility / healthcare collaboration
  space — focused on the FUNCTIONAL writable surface AND in some cases magnetic / projectable
  capability AS A SYSTEM.
  Confidence 7 (not 8) pending HONBLUE Walltalkers installer roster ≥3-yr compliance + Stan
  stocking confirmation across 3-tier dry-erase product class.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P1-4B NEW from B7 Walltalkers + B8 HB Dry Erase + SEAL Write)

aliases:
  - dry-erase wall
  - dry erase wall
  - dry-erase wallpaper
  - dry erase wallpaper
  - dry-erase wall covering
  - dry erase wallcovering
  - dry-erase wall system
  - writable wall
  - whiteboard wall
  - whiteboard wallpaper
  - magnetic wall
  - magnetic whiteboard wall
  - projectable wall
  - projection wall
  - projection screen wall
  - collaborative wall
  - brainstorming wall
  - team collaboration wall
  - innovation wall
  - training room wall
  - classroom wall
  - conference room dry-erase wall
  - executive training wall
  - L&D wall
  - learning and development wall
  - Walltalkers
  - Koroseal Walltalkers
  - Nu-Vu-Rite
  - Project-Rite
  - Matte-Rite
  - Mag-Rite
  - Projectable Mag-Rite
  # Tier-3 / promotional aliases
  - HB Dry Erase
  - SEAL Write
  - dry-erase film
  - write-on wipe-off wall

typical_use_contexts:
  - indoor_permanent
  - indoor_temporary
  - wayfinding

not_suitable_for:
  - outdoor_temporary
  - outdoor_event_short
  - outdoor_permanent
  - fleet
  - marine_adjacent
  - floor_traffic
  - regulated_ada

typical_buyers:
  - Corporate L&D / Training director (training rooms, executive education, leadership)
  - Education facility manager (classroom + collaborative learning + STEM labs)
  - Corporate facilities manager (collaborative office + brainstorming / innovation spaces)
  - Healthcare facility manager (clinical collaboration + multidisciplinary team rooms)
  - Conference / event venue manager (flexible meeting room space)
  - K-12 / university administrator (innovation classroom + maker space)
  - Architect / interior designer (specifying for corporate / education projects)

typical_industries:
  - corporate
  - nonprofit-education
  - healthcare

appears_in_use_cases:
  - sales-center-buildout
  - environment-refresh

size_range:
  smallest: single accent wall (under 50 sq ft)
  largest: full-wall multi-room dry-erase program (training facility wing or campus)

typical_lead_time_band: 3-6 weeks standard (substrate order + install); 6-12 weeks for building-wide programs
typical_price_band: high (premium Walltalkers tier) to medium (promo HB Dry Erase tier)

certifications:
  - class_a_fire   # Walltalkers Class A FSI per spec; verify per substrate variant

division: lfg

typical_compositions:
  - name: Premium Commercial Walltalkers Dry-Erase Wall (Division 09 72 00 spec)
    use_context: indoor_permanent
    description: Premium commercial-grade dry-erase wallcovering — Koroseal Walltalkers family. 6 sub-variants documented (Nu-Vu-Rite emboss / Project-Rite projectable / Matte-Rite / Projectable Mag-Rite / Mag-Rite magnetic / Mag-Rite 59 woven backing). Customer-intake conversation elicits which sub-variant fits projectable + magnetic + adhesive-backed combination per project need. **Spec §1.4 B requires ≥3-year documented installer experience** — verify HONBLUE WIA-aligned installer roster compliance per project. Class A FSI fire rating. CA IAQ 01350 for most variants.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: koroseal-walltalkers-wallcovering
        role: primary_substrate (6 sub-variants per project need)
      - id: roman-wallcovering-adhesives
        role: adhesive_system (PRO-880 0% VOC paste; Walltalkers Install Instructions reference Roman)
    workflows:
      - id: prepress-file-prep
        role: prepress (panel sequencing for wall-scale dry-erase installation; if printed background)
      - id: latex-print-hp-latex
        role: print (when branded background printed; many Walltalkers installs are unprinted dry-erase surface)
    labor:
      - id: prepress-labor
        role: prepress
      - id: wallcovering-install
        role: install (≥3-yr documented installer experience required per Walltalkers Spec §1.4 B)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - class_a_fire

  - name: Promotional Grade HB Dry Erase Wall (direct-application)
    use_context: indoor_permanent
    description: Promotional grade dry-erase wall using FDC HB Dry Erase Film — 4 mil calendered vinyl, direct-wall application. Lower tier than Walltalkers commercial spec. Common for retail / café / promotional / interactive POP / educational facility classroom where commercial spec is overkill and cost matters. Customer changes notes regularly; HONBLUE installer simpler vs Walltalkers ≥3-yr requirement.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: hb-dry-erase-vinyl
        role: primary_substrate (4 mil calendered vinyl for direct-wall dry-erase application)
    workflows:
      - id: prepress-file-prep
        role: prepress (panel sequencing for wall-scale install; dry-only application — wet application causes adhesive clouding per HB PDB)
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install (vinyl-install discipline; flat-surface limitation)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications: []

  - name: Dry-Erase Conversion Laminate (SEAL Write over printed background)
    use_context: indoor_permanent
    description: "Convert any printed wall graphic into dry-erase write-on/wipe-off surface using SEAL Write laminate. Use case: customer wants branded background visual (printed wall graphic, motivational design, training content) PLUS write-on functionality on top. SEAL Write 2 mil polypropylene laminate applies over printed IJ40 + 8519 standard wall-graphic composition."
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij40
        role: print_film (branded background)
      - id: seal-write-dry-erase-laminate
        role: dry_erase_conversion_laminate (2 mil PP; converts print to dry-erase surface)
    workflows:
      - id: prepress-file-prep
        role: prepress (background design + dry-erase functional zone planning)
      - id: latex-print-hp-latex
        role: print (printed background)
      - id: laminate-roll-overlaminate
        role: finish (SEAL Write conversion)
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications: []

  - name: Magnetic + Projectable Dual-Function Wall (Walltalkers Projectable Mag-Rite)
    use_context: indoor_permanent
    description: Premium dual-function wall — projectable surface for projector display AND magnetic backing for magnetic content attachment AND dry-erase writable surface. Walltalkers Projectable Mag-Rite (woven backing + ferrous sheet). Common for corporate training rooms with projector + magnetic content + dry-erase brainstorming combined. Highest-tier dry-erase wall product.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: koroseal-walltalkers-wallcovering
        role: substrate (Projectable Mag-Rite variant — projection + magnetic + dry-erase combined)
      - id: roman-wallcovering-adhesives
        role: adhesive_system
    workflows:
      - id: prepress-file-prep
        role: prepress
    labor:
      - id: prepress-labor
        role: prepress
      - id: wallcovering-install
        role: install (≥3-yr documented installer experience)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: high_touch
    certifications:
      - class_a_fire

# ===== Legal implications =====
  - name: Magnetic-Receptive Dry-Erase Wall (write + magnet)
    use_context: indoor_permanent
    description: Combination dry-erase + magnetic-receptive wall system. Customer can write on the surface AND attach magnets (notes, schedule cards, photo magnets). Distinct from write-only dry-erase — premium tier for classrooms, conference rooms, war rooms, interactive POP. Magnum DigiMaxx is the print + magnet receptive surface; pairs with optional magnetic base substrate.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: magnum-magnetics-digimaxx-engage
        role: print_substrate (magnetic-receptive matte film)
      - id: seal-write-dry-erase-laminate
        role: overlaminate (dry-erase capability)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish (dry-erase laminate over magnetic-receptive base)
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications: []

legal_implications:
  - dry-erase-marker-care-disclosure            # Use only dry-erase markers; permanent markers damage the surface
  - walltalkers-installer-experience-clause     # Walltalkers Spec §1.4 B: ≥3-year documented installer experience — HONBLUE roster compliance
  - hawaii-humidity-install-protocol-clause     # Walltalkers paste-applied install: humidity adjustment per project per DreamScape parallel guidance
  - roman-adhesive-cure-time-disclosure         # PRO-880 6-week cure for strippable removal
  - wet-application-not-recommended-clause      # HB Dry Erase Film: dry application only; wet causes adhesive clouding
  - leed-voc-substantiation-disclosure          # Roman PRO-880 0% VOC + Walltalkers CA IAQ 01350 supports LEED claims
  - magnetic-content-weight-disclosure          # Magnetic wall variants: magnetic content weight depends on ferrous sheet thickness; documented per variant
  - projection-surface-luminosity-disclosure    # Projectable variants: projector lumen + ambient light affect projection quality
  - fresh-paint-cure-disclosure                 # New bare drywall OR Roman primer required; fresh paint cure period applies
  - replacement-program-clause                  # Heavy-use dry-erase walls: scheduled refresh / replacement provisions in multi-year contracts

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Local WIA-aligned wallcovering install + ≥3-yr-experienced Walltalkers installer roster (subject
      to SME confirmation). Mainland PSPs ship substrate + customer finds Walltalkers-qualified installer
      separately — HONBLUE handles substrate + install as integrated scope. Local production + install
      for corporate training facility programs.
  - axis: vs_local_competitor
    position: |
      Three-tier dry-erase product class capability — Walltalkers commercial (Division 09 72 00 spec /
      ≥3-yr installer / 6 sub-variants) + HB Dry Erase promotional grade + SEAL Write conversion laminate.
      Customer intake conversation maps tier to fit. Projectable + magnetic + dry-erase combined
      capability via Walltalkers Projectable Mag-Rite.
  - axis: vs_diy_or_inhouse
    position: |
      Dry-erase wall is install-discipline + substrate-spec + customer-care guidance integrated scope.
      Walltalkers ≥3-yr installer requirement is real regulatory compliance from product spec — DIY /
      general-vinyl shops typically don't have qualified installer roster. HONBLUE handles spec
      compliance + install + customer training as one project.
---

# Dry-Erase Wall System

## What it is [industry_standard]

Writable wall covering (with magnetic and/or projectable variants) for corporate training, education, and collaboration spaces. Three product tiers documented:

1. **Premium commercial (Walltalkers)** — Koroseal Walltalkers wallcovering family; Division 09 72 00 spec; 6 sub-variants for projectable + magnetic + adhesive-backed combinations; ≥3-yr installer experience required
2. **Promotional grade (HB Dry Erase)** — FDC HB Dry Erase Film; 4 mil calendered vinyl direct-application
3. **Conversion laminate (SEAL Write)** — converts existing printed wall graphic into dry-erase surface

## Who buys this and why [industry_standard]

- **Corporate L&D / Training director** — training rooms, executive education, leadership programs
- **Education facility manager** — classroom, collaborative learning, STEM labs, innovation classrooms
- **Corporate facilities manager** — collaborative office spaces, brainstorming / innovation rooms
- **Healthcare facility manager** — clinical collaboration rooms, multidisciplinary team rooms
- **Conference / event venue manager** — flexible meeting room space
- **Architect / interior designer** — specifying for corporate / education projects

## Composition decision logic [industry_standard]

**Question 1: Commercial grade or promotional grade?**
- Commercial / institutional / corporate training facility → Walltalkers (Premium tier)
- Retail / café / interactive POP / education classroom (cost-sensitive) → HB Dry Erase (Promo tier)
- Existing printed wall graphic + add dry-erase functionality → SEAL Write (Conversion tier)

**Question 2 (Walltalkers tier): Which sub-variant?**
- Standard dry-erase → Matte-Rite / Nu-Vu-Rite (CA IAQ 01350)
- Projectable surface → Project-Rite
- Magnetic content attachment → Mag-Rite / Mag-Rite 59
- Projectable + magnetic + dry-erase combined → Projectable Mag-Rite

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE Walltalkers ≥3-yr installer roster compliance: TBD (CRITICAL carryover from B7)
- HONBLUE Walltalkers stocking + sub-variant availability: TBD
- HONBLUE HB Dry Erase + SEAL Write stocking pattern: TBD
- HONBLUE customer base for dry-erase wall systems (corporate L&D / education / training): TBD

## Related entries

- Substrates:
  - `koroseal-walltalkers-wallcovering` — premium commercial 6-variant family
  - `hb-dry-erase-vinyl` — promo grade FDC 4 mil
  - `seal-write-dry-erase-laminate` — conversion laminate
  - `roman-wallcovering-adhesives` — paste system (PRO-880)
- Workflows:
  - `prepress-file-prep`, `latex-print-hp-latex`, `laminate-roll-overlaminate`
- Labor:
  - `wallcovering-install` (Walltalkers ≥3-yr experience)
  - `wall-window-graphic-install` (HB / SEAL Write)
- Related products:
  - `wallpaper-b2b` — adjacent aesthetic wallcovering (different buyer; interior designer)
  - `pos-menu-signage` — dry-erase menu board (different intake; restaurant operator)

## Notes and history

Authored 2026-05-29 in P1-4B. Surfaced as standalone product after Henry's audit — buyer + use case + intake distinct from aesthetic wallcovering work (different customer: corporate L&D / education vs interior designer).

**Action items:**

1. Install Lead: confirm Walltalkers ≥3-yr installer roster compliance (CRITICAL)
2. Stan: confirm Walltalkers + HB Dry Erase + SEAL Write stocking
3. Sales: document 3-tier dry-erase intake script + customer-segment mapping
4. Marketing: separate dry-erase wall system product from aesthetic wallpaper-b2b product in customer-facing communications
