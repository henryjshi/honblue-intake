---
id: acoustic-panel
display_name: Acoustic Panel (sound-absorption panels — raw / graphic-wrapped / branded acoustic environment)
product_type:
  parent: wall_graphics_and_coverings
  subtype: acoustic_panel

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: in_house
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: polysorb-acoustic-panel
    tier: standard
    use_context: indoor_permanent
    notes: "Walltalkers Soundgard or similar acoustic-rated substrate; verify HONBLUE supply"

size_constraints:
  max_unsemmed_in: Per-panel manufacturer spec (typically 4x8 ft)
  seaming_required_above: panel_size
  max_practical_in: Multi-panel installation up to room-scale
  oversize_handling: Acoustic panels are inherently panel-based; layout designed around panel module.

site_survey:
  requirement: always
  conditions: |
    Acoustic targeting requires room assessment. Reverberation, speech transmission, frequency-band targeting all need site measurement.

customization_scope:
  custom_size: limited
  custom_shape: limited
  custom_finish: yes
  custom_substrate: no
  pricing_implication: |
    Acoustic substrate has fixed dimensions. Custom graphic on face. Acoustic consultant integration adds project-management scope.
source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Authored in P1-4A from the B9 `polysorb-acoustic-panel` substrate entry plus industry-
  standard acoustic-panel product practice. Previously buried as a single composition row
  inside `tradeshow-display`; surfaced as a standalone product because the buyer + intake
  pattern is distinct from tradeshow exhibitor work.
  Buyer is typically interior designer / facility manager / hospitality designer / corporate
  L&D — concerned about sound treatment (reverberation, speech intelligibility, open-office
  bleed, conference / Zoom audio quality, restaurant noise, lobby acoustic comfort) AND
  in some cases also wanting branded visual treatment in the same product.
  Confidence 7 (not 8) pending HONBLUE SME confirmation of:
  (1) Polysorb stocking pattern (thicknesses + colors)
  (2) HONBLUE acoustic-panel graphic-wrap workflow on PET fiber face (P4 workflow drafting)
  (3) HONBLUE mounting hardware (Z-clip / impalement clip / frame) for acoustic panels (P3)
  (4) Acoustic consultant referral process for tuned-project intake
  (5) Hawaii humidity / PET-fiber service-life observations
  Confidence 7 → 8 once Stan + Install Lead + Finishing Operator review.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P1-4A NEW from B9 polysorb-acoustic-panel substrate)

aliases:
  - acoustic panel
  - sound absorption panel
  - sound treatment panel
  - acoustic baffle
  - acoustic art panel
  - branded acoustic panel
  - decorative acoustic panel
  - polyester acoustic panel
  - PET-fiber acoustic panel
  - PET acoustic panel
  - Polysorb panel
  - office acoustic panel
  - conference room acoustic panel
  - lobby acoustic panel
  - restaurant acoustic treatment
  - open-office sound treatment
  - hospitality acoustic
  - classroom acoustic panel
  - theater acoustic panel
  - Class A FSI acoustic panel
  - NRC acoustic panel
  - graphic-wrapped acoustic panel
  - printed acoustic panel
  # Customer-language aliases
  - sound dampening panel
  - sound-absorbing wall art
  - acoustic wall covering

typical_use_contexts:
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

typical_buyers:
  - Interior designer / architect (specification phase)
  - Facility manager (open-office sound treatment programs)
  - Hospitality general manager (hotel lobby + restaurant acoustic comfort)
  - Corporate facilities (conference room + Zoom-call acoustic quality)
  - Education facility manager (classroom + auditorium + library)
  - Healthcare facility manager (waiting room + collaboration space acoustic)
  - Brand/marketing director (branded acoustic environment — corporate lobby + retail flagship)
  - Acoustic consultant (specifying for tuned projects)

typical_industries:
  - corporate
  - hospitality
  - healthcare
  - nonprofit-education
  - aec
  - retail

appears_in_use_cases:
  - environment-refresh
  - sales-center-buildout
  - donor-recognition-wall

size_range:
  smallest: single 4'x8' or 4'x9' panel
  largest: full-wall multi-panel array (conference room / lobby / restaurant / theater)

typical_lead_time_band: 2-4 weeks (substrate stocking / order + print + wrap + install); 4-6 weeks for tuned acoustic-consultant projects
typical_price_band: high

certifications:
  - class_a_fire   # Polysorb Class A FSI per data sheets

division: lfg

typical_compositions:
  - name: Raw Polysorb Acoustic Panel (no graphic — premium sound treatment)
    use_context: indoor_permanent
    description: Sound treatment without graphic. Customer chooses from Polysorb color palette (1/2" smooth-face 4 colors / 1" ironed-face 8 colors). Class A FSI fire rating for public-area code compliance. Use 1" for premium acoustic performance (NRC 0.85 / Class A) — most projects with acoustic spec target use this variant. Use 1/2" for budget-tier baseline (NRC 0.45 / Class D) OR for high-low-frequency-absorption projects (1/2" has surprisingly higher 250 Hz absorption than 1").
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: polysorb-acoustic-panel
        role: substrate (1" Type A for premium acoustic; 1/2" smooth-face for budget tier OR Hz-band-specific projects)
    workflows:
      - id: prepress-file-prep
        role: prepress (panel layout for project; color selection from Polysorb catalog)
      - id: cnc-router-fabricate
        role: fabricate (cut to size for project geometry)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (CNC cut + edge clean)
      - id: rigid-sign-install
        role: install (Z-clip / impalement clip / frame mount per project — flagged for P3 hardware catalog)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications:
      - class_a_fire

  - name: Graphic-Wrapped Acoustic Panel (branded acoustic environment)
    use_context: indoor_permanent
    description: Custom-printed graphic on Polysorb acoustic core — sound treatment + branding combined. Premium application for corporate lobbies, retail flagships, hospitality lobbies, restaurant brand environments, education facility branded spaces. Graphic-wrap workflow on PET fiber face is specialty — confirm HONBLUE capability with Finishing Operator. 1/2" smoother face may work better for tighter graphic wrap; verify wrap technique per substrate variant.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: polysorb-acoustic-panel
        role: substrate_with_graphic_wrap (1/2" smooth-face preferred for tighter wrap; 1" ironed-face acceptable)
      - id: 3m-ij40
        role: print_film_alternative (print on vinyl + apply over Polysorb face for projects requiring print quality beyond direct-to-PET-fiber)
    workflows:
      - id: prepress-file-prep
        role: prepress (panel layout for branded acoustic-wrap)
      - id: cnc-router-fabricate
        role: fabricate (cut to project geometry)
      - id: mount-rigid-to-substrate
        role: mount (closest existing workflow; acoustic-panel-graphic-wrap workflow not yet drafted — flagged for P4)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: rigid-sign-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - class_a_fire

  - name: Acoustic Baffle / Hanging Panel Array (architectural ceiling treatment)
    use_context: indoor_permanent
    description: Suspended acoustic baffles — vertical or angled panel array hung from ceiling for sound absorption in spaces with limited wall surface. Common in restaurants with high ceilings, hotel atriums, lobbies, theaters, and open-office reception zones. Multi-panel coordinated array; mounting hardware is specialty.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: polysorb-acoustic-panel
        role: substrate (1" Type A premium for baffle acoustic performance)
    workflows:
      - id: prepress-file-prep
        role: prepress (panel array layout + spacing + suspension hardware coordination)
      - id: cnc-router-fabricate
        role: fabricate
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: rigid-sign-install
        role: install (overhead install; lift / scaffold; mounting hardware per P3)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - class_a_fire

  - name: Acoustic Consultant Tuned Project (RT60 / STI / speech-privacy targeting)
    use_context: indoor_permanent
    description: "Acoustic consultant-specified project with documented reverberation-time (RT60), speech-transmission-index (STI), or speech-privacy targets. Substrate selection by Hz-band: 1\" for broad mid-high absorption; 1/2\" considered when low-frequency absorption matters (1/2\" has higher 125-250 Hz αp per data sheet). Specific application: large corporate boardroom, theater, auditorium, premium restaurant, broadcast studio."
    production_mode: in_house
    outsource_partner:                # acoustic consultant may be customer-engaged separately
    substrates:
      - id: polysorb-acoustic-panel
        role: substrate (Hz-band-specific selection per acoustic consultant specification)
    workflows:
      - id: prepress-file-prep
        role: prepress (consultant-specified panel layout + Hz-band performance verification)
      - id: cnc-router-fabricate
        role: fabricate
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: rigid-sign-install
        role: install (per consultant mount specification)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: high_touch
    certifications:
      - class_a_fire

# ===== Legal implications =====
legal_implications:
  - nrc-rating-jurisdictional-disclosure        # NRC single-number rating; specific Hz curves matter for tuned applications — engage acoustic consultant per project
  - class-a-fsi-fire-code-disclosure            # Class A FSI per Polysorb data sheets; verify project jurisdictional code path (ASTM E-84 / NFPA 286)
  - acoustic-performance-mount-dependent-disclosure  # Acoustic ratings tested on Type A Mounting (directly on floor); other mount methods may yield different performance
  - graphic-wrap-acoustic-impact-disclosure     # Wrapping printed face graphic over panel may modify acoustic performance — material-dependent; customer expectation matters
  - hawaii-humidity-pet-fiber-disclosure        # Hawaii humidity may affect PET fiber moisture content over time
  - acoustic-consultant-scope-clause            # Tuned acoustic projects require consultant engagement; HONBLUE delivers per consultant spec
  - color-special-order-clause                  # Additional Polysorb colors available on special order — lead time / minimum quantity may apply

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Local Polysorb stocking + CNC fabrication + install team handles full acoustic panel project
      scope locally. Mainland PSPs typically ship raw Polysorb panels and customer arranges install
      separately; HONBLUE handles substrate + cut + wrap + install as integrated scope.
  - axis: vs_local_competitor
    position: |
      Acoustic + branded graphic combined capability (graphic-wrap on PET-fiber acoustic core)
      addresses sound treatment + brand environment as one product. Four-tier acoustic product
      range (raw / graphic-wrapped / hanging baffle / consultant tuned) covers full institutional
      and hospitality acoustic spectrum.
  - axis: vs_diy_or_inhouse
    position: |
      Acoustic panel project requires substrate selection per Hz-band performance + fabrication +
      mount hardware + install discipline + (for branded variant) graphic wrap. DIY / single-discipline
      shops typically can't deliver the integrated scope; HONBLUE handles all dimensions as one project.
---

# Acoustic Panel

## What it is [industry_standard]

Polyester-fiber acoustic absorption panels for indoor sound treatment in commercial, institutional, hospitality, and corporate spaces. Three primary application modes: (1) raw acoustic panel for sound treatment alone, (2) graphic-wrapped acoustic panel combining sound treatment with branding, (3) suspended acoustic baffle array for high-ceiling architectural treatment.

Built on the `polysorb-acoustic-panel` substrate (1/2" smooth-face NRC 0.45 / Class D OR 1" ironed-face NRC 0.85 / Class A; both Class A FSI fire rating). Acoustic performance ratings tested per ISO 354 / ISO 11654 / ASTM C423-99.

## Who buys this and why [industry_standard]

Acoustic-panel buyers span interior design + facility management + brand environment segments:

- **Interior designers / architects** specify acoustic panels as part of TI design intent — particularly for open-office, hospitality, education, and corporate projects
- **Facility managers** address open-office sound bleed, conference / Zoom-call acoustic quality, employee comfort
- **Hospitality operators** address lobby + restaurant + hotel public-area acoustic comfort
- **Brand / marketing directors** for branded acoustic environments combining sound treatment with brand presence
- **Education facility managers** for classroom + auditorium + library acoustic treatment
- **Acoustic consultants** specifying for tuned-project acoustic targets (RT60, STI, speech-privacy)

## Use contexts [industry_standard]

- `indoor_permanent` — multi-year architectural treatment
- `pop_retail` — branded acoustic retail flagship environments
- `wayfinding` — branded acoustic panels with wayfinding integration

## Composition decision logic [industry_standard]

**Question 1: Acoustic spec or branded environment?**
- Acoustic-spec primary → Raw Polysorb composition (color selected from catalog)
- Branded-environment primary → Graphic-Wrapped Acoustic Panel composition

**Question 2: Wall-mounted or ceiling-suspended?**
- Wall-mounted → Raw / Graphic-Wrapped composition
- Ceiling-suspended → Acoustic Baffle / Hanging Panel Array composition

**Question 3: Tuned-acoustic spec or general comfort?**
- Tuned (consultant-engaged, documented RT60/STI/speech-privacy target) → Acoustic Consultant Tuned Project composition (Hz-band-specific substrate selection)
- General comfort → 1" Polysorb NRC 0.85 default

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE Polysorb stocking pattern (thicknesses + colors): TBD
- HONBLUE graphic-wrap workflow on PET fiber face: TBD
- HONBLUE CNC routing experience on PET fiber substrate: TBD
- HONBLUE acoustic-panel mount hardware (Z-clip / impalement clip / frame) inventory: TBD
- HONBLUE acoustic-consultant referral network for tuned projects: TBD

## Hawaii context [honblue_standard]

*(SME-review layer.)*

- Hawaii humidity + PET-fiber service-life observations TBD
- Hawaii commercial fire code Class A FSI mapping verification per project

## Related entries

- Substrate:
  - `polysorb-acoustic-panel` — the underlying acoustic substrate
- Optional graphic-wrap film:
  - `3m-ij40` — when print quality beyond direct-PET-fiber is needed
- Workflows:
  - `prepress-file-prep`, `cnc-router-fabricate`, `mount-rigid-to-substrate`
  - `acoustic-panel-graphic-wrap` — NOT YET DRAFTED (flagged for P4)
- Labor:
  - `rigid-sign-install` — closest existing; acoustic-panel-specific install discipline flagged for P2

## Notes and history

Authored 2026-05-29 in P1-4A from B9 polysorb-acoustic-panel substrate. Surfaced as standalone product after the audit Henry requested — buyer + intake distinct from tradeshow-display where it was previously a composition row.

**Action items:**

1. Stan: confirm HONBLUE Polysorb stocking pattern + color palette
2. Install Lead: document acoustic-panel install discipline (Z-clip vs impalement clip vs frame; overhead baffle install)
3. Finishing Operator: document graphic-wrap workflow on PET fiber + CNC routing parameters
4. Sales: document acoustic consultant referral network for tuned projects
