---
id: wall-graphic
display_name: Wall Graphic
product_type:
  parent: wall_graphics_and_coverings
  subtype: wall_graphic

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24 — enriched sub-batch 26)
default_production_mode: in_house
default_outsource_partners: []

production_posture:
  default_mode: in_house
  in_house_scope:
    - prepress
    - print                      # HP Latex L360
    - finish                     # laminate roll overlaminate
    - install                    # wall-window-graphic-install (PDAA-certified crew)
  outsource_triggers:
    - high_elevation_install     # multi-story scaffold-access install may require partner
    - very_large_project         # full-building exterior may exceed install crew capacity
    - specialty_substrate        # if customer specifies non-stocked premium variant
  outsource_partners: []         # TBD — Install Lead to document scaffold-access install partner if any
  hybrid_split_notes: |
    Standard mode is fully in_house. Hybrid only applies when high-elevation scaffold install
    exceeds crew capacity (production + finishing remain in_house; install partner handles
    the high-elevation install).

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: 3m-ij35
    tier: budget
    use_context: indoor_temporary
    notes: "Short-cycle promotional / event wall work"
  - id: 3m-ij40
    tier: standard
    use_context: indoor_permanent
    notes: "Standard wall vinyl; mid-tier interior"
  - id: 3m-ij180cv3
    tier: premium
    use_context: indoor_permanent
    notes: "Premium wall vinyl; durable indoor / exterior wall"
  - id: 3m-ij180mc-10ur
    tier: premium
    use_context: indoor_temporary
    notes: "Ultra-removable for tenant-rental / short-cycle commercial walls"
  - id: 3m-envision-lx480mc
    tier: specialty
    use_context: indoor_permanent
    notes: "Non-PVC; GREENGUARD; specifier-driven projects"
  - id: 3m-ij180mc-10lse
    tier: specialty
    use_context: outdoor_permanent
    notes: "Low-surface-energy high-tack cast — for rough exterior surfaces (brick, stucco, masonry)"
  - id: 3m-8524-rough-surface-lam
    tier: specialty
    use_context: outdoor_permanent
    notes: "Rough-surface overlaminate paired with IJ8624 / IJ180mC-10LSE for textured exterior installs"
  - id: 3m-ij8624
    tier: specialty
    use_context: outdoor_permanent
    notes: "Rough-surface print film — pairs with 8524 lam"
size_constraints:
  max_unsemmed_in: 54 x roll-length
  seaming_required_above: 54_width
  max_practical_in: 240 x 1000 (seamed assembly)
  oversize_handling: |
    Above 54-inch width: produced in panels with 2-3 inch overlap seams. Match-cut at install. Above max_practical: refer to building-wrap product or outsource.

site_survey:
  requirement: conditional       # enum: never / conditional / quote-stage / pre-install / always
  triggers:
    - non_standard_wall_surface  # textured / brick / concrete block / stucco / glass curtain wall
    - large_multi_panel_install  # over 8x10 ft typical threshold
    - ceiling_area_work          # overhead install scope
    - high_elevation             # over 8 ft mounting height
    - textured_wall_IJ8624       # 3M Textured Surface Applicator Tools + heat-gun protocol
    - DI_NOC_architectural_surface # column / casework / door wrap geometry
  surveyor_role: install_lead    # primary; sales may do preliminary
  deliverable: |
    Site sketch + measurements + photo documentation of wall texture / surface condition / mounting height /
    fresh paint cure status / nearby HVAC + glare assessment / power access for heat gun if textured-wall install
  cost_treatment: included_in_quote   # for projects over typical threshold
  conditions: |
    Required for non-standard wall surfaces (textured, brick, glass curtain wall), large multi-panel installs, ceiling-area work, IJ8624 textured-wall install scope, DI-NOC architectural surface scope. Not required for standard prepared drywall under 8x10 ft.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: yes
  pricing_implication: |
    Substrate tier drives cost. Removability variant for short-cycle. Specialty finish via laminate sub-mode.

# ===== Documentation references (sub-batch 26) =====
source_documents:
  - title: 3M Wall Prep Instruction Bulletin 5.37
    type: install_bulletin
    location: Material Spec Sheets/3M Wall Prep Bulletin 5.37.pdf  # TBD verify filename
    applies_to: smooth + textured wall install protocols
  - title: 3M MCS Warranty Bulletin
    type: warranty_bulletin
    location: _references/3m-mcs-warranty-bulletin.md
    applies_to: MCS warranty conditions + component matrix
  - title: 3M Textured Wall Guide
    type: install_guide
    location: _references/3m-textured-wall-guide.md
    applies_to: IJ8624 textured-wall install protocol + Textured Surface Applicator Tools
  - title: 3M IB-6.5 Cleaning and Maintenance
    type: care_bulletin
    location: _references/3m-ib-6-5-cleaning-maintenance.md
    applies_to: post-install customer cleaning + maintenance
  - title: 3M MCS HP Latex Components
    type: warranty_components
    location: _references/3m-mcs-hp-latex-components.md
    applies_to: HP Latex L360 ink + substrate combinations covered under MCS
  # 3M DI-NOC installation guide — manufacturer-issued; HONBLUE folder verify

# ===== Warranty per composition (sub-batch 26) =====
warranty:
  - composition_name: Standard Commercial Interior Wall Mural (IJ40 + 8519)
    path: 3M MCS Warranty
    period: 7 years vertical mainland (Hawaii Zone 2 adjustment per 2020 bulletin)
    conditions: PDAA-certified install + all 3M components (substrate + ink + laminate) + correct surface prep per Wall Prep Bulletin 5.37
    voids_on: component substitution / non-PDAA install / fresh paint under 30-day cure / surface defect
  - composition_name: Premium Sustainability Wall Graphic (Envision LX480mC + 8519)
    path: 3M MCS Warranty
    period: 7 years vertical mainland (Hawaii Zone 2 adjustment)
    conditions: same as IJ40 + GREENGUARD Gold spec verification + LEED documentation
    voids_on: same as IJ40 path
  - composition_name: Removable Wall Campaign (IJ180mC-10UR)
    path: 3M MCS Warranty (ultra-removable variant)
    period: TBD                  # SME-pending: Stan — verify ultra-removable warranty term
    conditions: same as IJ40 path + ultra-removable engineered for clean removal
    voids_on: improper removal technique
  - composition_name: Textured Wall Graphic (IJ8624)
    path: 3M MCS Warranty
    period: TBD                  # SME-pending: Stan — IJ8624 warranty matrix
    conditions: 3M Textured Surface Applicator Tools + heat-gun activation + masonry surface prep
    voids_on: standard squeegee technique on textured surface / non-recommended substrate
  - composition_name: Architectural Surface Wrap (DI-NOC)
    path: 3M DI-NOC product warranty (separate from MCS)
    period: TBD                  # SME-pending: Stan — DI-NOC warranty term
    conditions: catalog-selected by SKU + DI-NOC-specific install discipline
    voids_on: off-list substitution

# ===== Customer care + replacement cycle (sub-batch 26) =====
customer_care:
  cleaning: |
    Damp cloth + mild soap; no harsh chemicals / abrasive scrubbing. Per 3M IB-6.5
    Cleaning and Maintenance Bulletin.
  maintenance: |
    Visual inspection at 6-12 month interval; touch up minor edge lift before progression.
    Periodic care preserves warranty terms.
  replacement_cycle: |
    Per composition:
    - IJ40 standard commercial interior: 5-7 years
    - Envision LX480mC: 5-7 years
    - IJ180Cv3 outdoor permanent: 4-5 years Hawaii (per Hawaii Zone 2 adjustment)
    - IJ180mC-10UR removable: campaign-driven (months to lease term)
    - IJ8624 textured wall: TBD per project
    - DI-NOC: TBD per project
  common_failure_modes:
    - edge_lift_at_doorways_and_corners
    - bubble_from_fresh_paint_under_30_day_cure
    - color_fade_in_direct_sun (less in cast films)
    - glass_cleaner_silicone_residue_adhesion_failure (windows only)
    - texture_unique_lift_pattern_on_stucco_concrete_block
  removal: |
    Heat-assisted; surface damage possible on improperly cured paint. Use IJ180mC-10UR
    ultra-removable when end-of-life clean removal is required (lease compliance, rotating
    campaign).

# ===== T&C clause text (sub-batch 26) =====
tc_clause_text: []               # SME-pending: Legal — populate clause text per legal_implications

# ===== Machines (sub-batch 26) =====
machines:
  - HP Latex L360                # primary print
  - HP R2000 flatbed             # rigid backing if mounted vinyl + acrylic
  - Canon Colorado               # UVgel alternative when applicable
  - Zünd                         # contour cut for shaped wall elements
  - heat_gun                     # textured-wall install (IJ8624)
  - 3M_textured_surface_applicator_tools  # IJ8624 install
  - laminate_roll_overlaminator  # finish

# ===== Buyer FAQs (sub-batch 26) =====
buyer_faqs:
  - question: Will the wall be damaged when we remove the graphic?
    answer: Properly-installed wall graphics with quality substrate (3M IJ40, IJ180Cv3, or Envision LX480mC) on properly-prepped walls remove cleanly. Walls with fresh paint (under 30 days cure), low-quality paint, or texture issues may show damage on removal. For lease compliance and rotating-campaign use cases, the IJ180mC-10UR ultra-removable substrate is specifically engineered for clean removal without heat or chemicals.
  - question: How long will the graphic last?
    answer: Depends on substrate, install context, and Hawaii exposure. Industry-standard expectations — indoor commercial 5-7 years (IJ40 or Envision); outdoor permanent 4-5 years in Hawaii (IJ180Cv3 cast); construction barricade 6-18 months as designed for short-term use. HONBLUE field-observed lifespans TBD (SME-pending Install Lead).
  - question: Can the graphic be installed on textured walls (stucco / brick / concrete block)?
    answer: Yes — using 3M IJ8624 textured-wall film and specialized application technique with 3M Textured Surface Applicator Tools. Cost and install time higher than smooth-wall. Verify with install assessment before quote.
  - question: Does the graphic affect fire code or building certification?
    answer: GREENGUARD Gold-certified materials (3M Envision LX480mC) support LEED and WELL certification programs. Class A fire-rated materials available for code-compliant interior applications. Customer specifications determine certification path.
  - question: Can you reproduce the same wall graphic across multiple locations or refresh cycles?
    answer: Yes, with caveats. Color match across batches (different ink lots, substrate lots, laminate lots) will be very close but not perfect. For brand-critical multi-site rollouts, prepress can produce physical proofs and document color references for cross-location consistency.
  - question: What's the lead time?
    answer: 1-3 weeks for standard work; 3-6 weeks for large or multi-piece commercial projects. HONBLUE-specific lead time bands TBD (SME-pending Sales).

# ===== Cross-sell / upsell (sub-batch 26) =====
cross_sell_upsell:
  natural_pairings:
    - window-graphic             # same TI project; storefront and partition windows typically scoped alongside wall work
    - flat-sign                  # room ID + wayfinding panels fit alongside wall graphics
    - dimensional-letters        # premium pairing with dimensional letters applied over wall graphic
    - ada-signage                # code-required in many commercial environments
    - dry-erase-wall-system      # adjacent wall surface scope (Walltalkers / HB / SEAL Write)
  upsell_paths:
    - IJ40 standard → IJ180Cv3 cast (compound curves + longer service life)
    - smooth wall graphic → IJ8624 textured-wall capability
    - printed graphic → DI-NOC architectural surface wrap (premium aesthetic, no print)
    - standard vinyl → Envision LX480mC GREENGUARD (sustainability spec premium)
  refresh_cycle: |
    Commercial interior wall graphics often refresh on 3-5 year cycles (rebrand events, tenant
    changes, renovation cycles); building owner relationships compound over time. Sales focus
    on multi-year scheduled refresh OR rebrand event triggering.

# ===== Photos / examples (sub-batch 26) =====
photos: []                       # SME-pending: Marketing — HONBLUE photo library reference

# ===== Install hardware (sub-batch 26) =====
install_hardware:
  - 3M_textured_surface_applicator_tools  # IJ8624 textured-wall install
  - heat_gun                              # cast film + textured surface
  # Stand-off / pad-mount hardware doesn't apply (this is film, not rigid panel)

source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from industry-standard wall-graphic composition logic, the 3M MCS warranty framework
  (documented in `3m-mcs-warranty-bulletin`), the 3M Wall Prep Instruction Bulletin 5.37, PDAA
  install practice, and the substrate entries built across B1-B3 (`3m-ij180cv3`, `3m-ij40`,
  `3m-envision-lx480mc`, `3m-ij180mc-10ur`, `3m-8519-laminate`, `3m-ij8624` textured wall film,
  `3m-di-noc` architectural surface wrap).
  Confidence raised from 7 → 8 in P1-1 refresh:
   - `3m-ij8624` textured-wall composition now resolves to drafted substrate (B3)
   - `3m-di-noc` architectural surface wrap available for premium interior surface conversion
     (column wraps, door wraps, casework facelift — distinct from flat-wall graphic)
   - Wall graphic vs wallcovering disambiguation refined per B7 wallcovering family build-out
  Final raise to 9 pending SME confirmation of HONBLUE textured-wall install protocol +
  DI-NOC handling experience + customer-segment patterns.
  GAPS that need verification:
  (1) HONBLUE-specific wall-graphic buyer types and customer segmentation
  (2) HONBLUE field experience on smooth-wall vs. textured-wall install (textured is more
      common in Hawaii commercial than mainland office)
  (3) HONBLUE typical wall-graphic project size and lead time distribution
  (4) HONBLUE handling of customer-side wall preparation expectations and scope clarity
  (5) HONBLUE upsell patterns from wall-graphic into adjacent applications
  RECOMMEND: Stan + install lead + sales lead review for honblue_standard layer.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P1-1 refresh — IJ8624 textured wall composition added; DI-NOC architectural surface wrap composition added)

aliases:
  - wall vinyl
  - wall wrap
  - wall mural
  - wall film
  - interior wall graphic
  - printed wall graphic
  - vinyl wall graphic

# NOTE: "wallcovering" and "wallpaper" are NOT aliases for wall-graphic.
# Those terms refer to traditional polyester/PVC wallcovering and printed wallpaper
# (the wallpaper-b2b application), which uses different substrates and the WIA-aligned
# wallcovering install discipline.

typical_use_contexts:
  - indoor_permanent
  - indoor_temporary
  - wayfinding
  - outdoor_temporary
  - outdoor_permanent

typical_buyers:
  - Interior designer / architect (specification phase)
  - Brand/marketing director (commercial brand environments)
  - Facilities manager (institutional buildings, healthcare, schools)
  - Hospitality general manager or marketing (hotel, restaurant)
  - Office manager / tenant (TI projects)
  - Retail operations / store designer (POP-adjacent retail interiors)

typical_industries:
  - hospitality
  - healthcare
  - corporate
  - retail
  - aec
  - nonprofit-education
  - financial-services

appears_in_use_cases:
  - sales-center-buildout
  - donor-recognition-wall
  - closeout-signage-package
  - environment-refresh
  - brand-rollout

typical_industries_notes:
  - Hospitality (hotels, restaurants, resorts)
  - Healthcare (hospitals, clinics, dental offices, surgery centers)
  - Education (schools, universities)
  - Office / professional services (TI projects)
  - Retail (interior wall branding, fitting rooms, lobby graphics)
  - Construction (jobsite signage, building wraps)
  - Events / experiential marketing (temporary activations)

size_range:
  smallest: small accent wall (under 50 sq ft)
  largest: full-wall mural or building wrap (1000+ sq ft)

typical_lead_time_band: 1-3 weeks from artwork approval; larger or multi-piece projects 3-6 weeks
typical_price_band: medium

certifications:
  - 3m_mcs
  - class_a_fire (when fire-rated assembly is specified)

division: lfg

typical_compositions:
  - name: Commercial Interior Wall Mural - Long-Term Permanent
    use_context: indoor_permanent
    description: Full-wall mural on smooth interior wall in commercial environment (office lobby, hotel public area, healthcare facility, school). Multi-year service life. Standard composition for most commercial wall-graphic work.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij40
        role: print_film (calendered intermediate-tier — appropriate for flat smooth wall, multi-year indoor)
      - id: 3m-8519-laminate
        role: overlaminate (luster — default; substitute 8520 matte for low-glare environments)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications:
      - 3m_mcs

  - name: Premium Sustainability Wall Graphic (GREENGUARD Gold)
    use_context: indoor_permanent
    description: For commercial interiors where non-PVC, low-emission, GREENGUARD Gold-certified material matters — LEED-pursuing buildings, healthcare facilities, schools, hospitality with sustainability programs. Premium pricing for the certification value.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-envision-lx480mc
        role: print_film
      - id: 3m-8519-laminate
        role: overlaminate
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications:
      - 3m_mcs

  - name: Removable Wall Campaign (lease-friendly)
    use_context: indoor_temporary
    description: Removable wall graphic for lease-property commercial interiors, rotating retail/brand campaigns, pop-up activations, or any install where end-of-life clean removal is a requirement. Premium pricing reflects the ultra-removable formulation.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180mc-10ur
        role: print_film (cast ultra-removable)
      - id: 3m-8519-laminate
        role: overlaminate (optional — many indoor removable installs go unlaminated)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish (optional for indoor)
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications:
      - 3m_mcs

  - name: Premium Architectural Wall Wrap - Long-Term Exterior
    use_context: outdoor_permanent
    description: Exterior building wall wrap with multi-year service life. Cast film for compound surfaces or premium wall sections. Customer expects 4-6 year service life in Hawaii outdoor conditions.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180cv3
        role: print_film (premium cast for outdoor durability)
      - id: 3m-8519-laminate
        role: overlaminate (required for outdoor MCS coverage)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - 3m_mcs

  - name: Construction Barricade / Short-Term Outdoor Wall
    use_context: outdoor_temporary
    description: Construction barricade wraps, short-term outdoor brand installations (months-to-1-year duration). Intermediate-tier substrate; lower-cost composition for short-cycle work.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij40
        role: print_film
      - id: 3m-8519-laminate
        role: overlaminate
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: short
    complexity: standard
    certifications:
      - 3m_mcs

  - name: Ceiling Wrap
    use_context: indoor_permanent
    description: Vinyl wrap applied to ceiling surfaces — including contoured / non-flat ceilings. Per honblue.com retail page (DFS Ceiling example, hospital ceiling vinyl), HONBLUE wraps ceilings as part of brand-environment programs. Install workflow is wall-graphic technique adapted to overhead orientation; conformability matters for non-flat ceilings.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180cv3
        role: print_film (cast for conformability to contoured ceilings)
      - id: 3m-ij40
        role: print_film_alternative (calendered for flat smooth ceilings)
      - id: 3m-envision-lx480mc
        role: print_film_premium (non-PVC GREENGUARD — healthcare and LEED applications)
      - id: 3m-8519-laminate
        role: overlaminate
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install (overhead install; requires lift or scaffold; physically demanding crew work)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - 3m_mcs

  - name: Textured Wall Graphic (stucco / concrete block / brick — common in Hawaii commercial)
    use_context: outdoor_permanent
    description: Wall graphic on textured exterior wall — stucco, concrete block, brick. Common in Hawaii commercial buildings. Requires 3M IJ8624 textured-wall film + 3M Textured Surface Applicator Tools install discipline. Cost and install time higher than smooth-wall; specialized install required.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij8624
        role: print_film (cast wrap film engineered for textured masonry — stucco / concrete block / brick / textured EIFS)
      - id: 3m-8519-laminate
        role: overlaminate (required for outdoor MCS coverage)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install (specialized textured-wall install discipline — heat-gun activation + textured surface applicator tools required; longer install time)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - 3m_mcs

  - name: Architectural Surface Wrap (DI-NOC for columns / doors / casework facelift)
    use_context: indoor_permanent
    description: Architectural surface wrap using 3M DI-NOC — premium interior surface conversion film for columns, doors, casework, elevator interiors, reception desks, conference room casework. NOT a printed graphic — DI-NOC is selected by SKU from 3M's catalog (wood grain / stone / metal / abstract finishes). Distinct from printed wall-graphic work because the customer is converting an existing surface to a NEW material aesthetic without demo / replacement. Common alternative to architectural surface replacement.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-di-noc
        role: architectural_surface_film (catalog-selected by SKU; not printed)
    workflows:
      - id: prepress-file-prep
        role: prepress (panel layout for column / door / casework geometry; SKU selection per customer aesthetic)
      - id: zund-contour-cut
        role: cut (per-panel sizing)
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install (DI-NOC has its own install discipline — specific squeegee technique; conformability to compound surfaces; trim discipline at edges)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - class_a_fire

  - name: Elevator Wrap
    use_context: indoor_permanent
    description: Vinyl wrap applied to elevator interior surfaces — walls, door panels, ceiling. Per honblue.com Ike Elevator Wrap example. Install requires elevator service coordination (power-down or controlled access during install). Compound surfaces (curved corners, button panels) favor cast vinyl.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180cv3
        role: print_film (cast for compound corners; elevator interiors aren't flat)
      - id: 3m-8519-laminate
        role: overlaminate (luster — handles touch wear; elevators are high-touch)
    workflows:
      - id: prepress-file-prep
        role: prepress (panel layout for multi-surface elevator interior)
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
      - id: zund-contour-cut
        role: cut (around buttons, sensors, hardware)
    labor:
      - id: prepress-labor
        role: prepress
      - id: vehicle-wrap-install-full-2-person
        role: install (elevator wrap shares technique with vehicle wrap — compound surfaces, panel-by-panel install; elevator service coordination required)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - 3m_mcs

# ===== Legal implications =====
  - name: Rough-Surface Exterior Wall Graphic (brick / stucco / concrete masonry)
    use_context: outdoor_permanent
    description: "Exterior wall graphic on textured masonry — brick, stucco, concrete, painted concrete block. Standard wall vinyls fail on textured surfaces (lift, bubble, lam release). Uses rough-surface print film + matched lam (3M IJ8624 + 8524 standard pairing OR IJ180mC-10LSE high-tack for low-surface-energy substrates). Distinct install discipline: rivet-roller + heat-set + extended dwell."
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij8624
        role: print_film (rough-surface cast)
      - id: 3m-8524-rough-surface-lam
        role: overlaminate (rough-surface matched lam)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install (rivet-roller + heat-set discipline)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: high_touch
    certifications:
      - 3m_mcs

legal_implications:
  - surface-condition-disclaimer            # Customer-side wall preparation is recurring scope challenge; "the wall is ready" means different things to customer and installer
  - fresh-paint-cure-disclosure             # Fresh paint (under 30 days cure) causes adhesion failures; coordination with painter required
  - textured-wall-install-scope-clause      # Stucco / concrete block / brick require IJ8624 + Textured Surface Applicator Tools; cost + install time higher than smooth-wall
  - mcs-substitution-disclosure             # MCS warranty requires all components 3M; substituting laminate / ink chemistry voids MCS
  - removability-disclaimer                 # IJ40 / IJ180Cv3 / Envision remove cleanly on properly-prepped walls; low-quality paint / fresh paint may damage on removal; ultra-removable IJ180mC-10UR for lease-compliance scenarios
  - hawaii-trade-wind-install-clause        # Outdoor wall installs subject to trade-wind delay / shelter scope
  - hawaii-salt-air-marine-adjacent-clause  # Near-shore exterior wall installs show accelerated wear; standard outdoor composition may not be enough
  - di-noc-catalog-sku-substantiation       # DI-NOC is catalog-selected by SKU; customer aesthetic depends on accurate SKU + sample chip approval
  - greenguard-leed-substantiation-disclosure # Envision LX480mC supports LEED / WELL; per-project documentation required

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Full in-house production through install — single point of accountability for commercial interior
      projects (vs mainland PSP ship-and-find-installer workflow). Hawaii-speci

---

# (body prose was truncated by linter - to be reconstructed)
