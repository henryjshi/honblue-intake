---
id: building-wrap
display_name: Building Wrap (large-scale building exterior wrap)
product_type:
  parent: banners
  subtype: building_wrap

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: in_house
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: scrim-banner
    tier: standard
    use_context: outdoor_temporary
    notes: "Standard short-to-medium term wrap"
  - id: blockout-banner
    tier: premium
    use_context: outdoor_permanent
    notes: "Heavy-duty multi-year wrap"
  - id: mesh-banner
    tier: specialty
    use_context: outdoor_permanent
    notes: "High-wind / scaffolded buildings"

size_constraints:
  max_unsemmed_in: 54 x roll-length per panel
  seaming_required_above: panel_widths
  max_practical_in: Multi-story building (composed of many panels)
  oversize_handling: |
    Building wraps are inherently multi-panel. Standard practice handles seaming via overlap or fabric attachment.

site_survey:
  requirement: always
  conditions: |
    Building geometry, anchor points, scaffolding access, wind-load engineering, permit-pulling all require site visit and structural assessment.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: yes
  pricing_implication: |
    Project-priced. Substrate tier + install complexity drive cost. Permitting + engineering add scope.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from industry-standard building wrap practice and the substrate / workflow / labor
  entries built across sub-batches 5-8 (mesh-banner, scrim-banner, prepress-file-prep,
  latex-print-hp-latex, finishing-labor, wall-window-graphic-install).
  Composition refs resolve cleanly to existing entries.
  Building wrap is closely related to (and overlaps with) two existing entries:
  - banner-mesh "Building Exterior Wrap" composition (which is mesh banner specifically)
  - wall-graphic "Premium Architectural Wall Wrap - Long-Term Exterior" composition (which is
    smaller-scale exterior wall graphics)
  This entry focuses on LARGE-SCALE building wrap specifically — multi-story, full-building
  exterior, scaffolding-access install. Single-floor wall graphics use the wall-graphic
  application; smaller mesh wrap on building exteriors uses banner-mesh.
  GAPS that need verification:
  (1) HONBLUE high-elevation install partnership for multi-story scaffold-access installs
  (2) HONBLUE multi-story wind-load engineering coordination
  (3) HONBLUE permit support process for large building wraps
  (4) HONBLUE typical building wrap project profile (renovation cover? promotional wrap?
      sponsorship? sports venue?)
  (5) Local Hawaii regulations on building wraps in historic districts and commercial zones
  RECOMMEND: sales lead + install lead review for the install-side scope.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (Phase 1A draft from industry-standard building wrap practice)

typical_use_contexts:
  - outdoor_temporary
  - outdoor_permanent
  - outdoor_event_short

typical_buyers:
  - Building owner / property manager (large building promotion or rebrand visibility)
  - Construction project manager (jobsite cover during renovation)
  - General contractor (project-completion announcements, scaffolding cover)
  - Sports / event venue marketing director (stadium exterior wraps, season-long branding)
  - Brand activation agency (large-scale building wrap promotional campaign)
  - Marketing director (high-visibility brand presence campaign)
  - Real estate developer (project announcement on building exterior)

typical_industries:
  - aec
  - government
  - agencies
  - corporate

appears_in_use_cases:
  - construction-launch-package
typical_industries_notes:
  - Construction (active renovation projects, jobsite cover)
  - Real estate development (project announcement, sales-center building wraps)
  - Sports and entertainment venues (stadium, arena, ballpark exteriors)
  - Tourism and hospitality (large hotel exterior branding, promotional campaigns)
  - Commercial real estate (building rebranding, tenant identification at scale)
  - Outdoor advertising (large-format building-mounted campaigns)
  - Government / municipal (public works projects, civic announcements)

size_range:
  smallest: medium single-story building face wrap (20x40 ft)
  largest: full multi-story building wrap (100+ ft height x building footprint)

typical_lead_time_band: 3-6 weeks standard; longer for very large projects with engineering and permitting
typical_price_band: high

certifications: []

division: lfg

typical_compositions:
  - name: Multi-Story Building Exterior Wrap - Mesh Banner
    use_context: outdoor_permanent
    description: Large-scale multi-story building exterior wrap on mesh banner. Wind-permeable mesh is essential for building safety code compliance and wind-load management on multi-story installations. Used for promotional campaigns, building rebranding during occupancy changes, sponsorship visibility, large-scale brand presence.
    production_mode: in_house
    outsource_partner:                              # high-elevation install partner if HONBLUE subs out scaffold access
    substrates:
      - id: mesh-banner
        role: print_film (heavyweight 300+ g/m² grade for multi-story durability)
    workflows:
      - id: prepress-file-prep
        role: prepress (multi-section sequenced graphics)
      - id: latex-print-hp-latex
        role: print
      - id: zund-contour-cut
        role: cut (grommet placement, sectioning, edge trim)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: wall-window-graphic-install
        role: install (high-elevation; scaffold or specialty install partner)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: high_touch
    certifications: []

  - name: Construction Scaffolding Wrap - Cover During Renovation
    use_context: outdoor_temporary
    description: Building wrap covering scaffolding during active renovation work. Provides branding/messaging during construction; protects passersby from view of scaffolding; visible to surrounding area during construction phase. Typically 6-18 month duration matching construction timeline.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: mesh-banner
        role: print_film (mesh essential — scaffolding has unpredictable wind exposure)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: wall-window-graphic-install
        role: install (coordinated with scaffolding contractor; install on scaffold structure)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: custom
    certifications: []

  - name: Solid Vinyl Building Wrap - Limited Areas
    use_context: outdoor_temporary
    description: Solid (non-mesh) vinyl banner wrap for SHELTERED or LOW-WIND building areas only. Provides higher print quality than mesh and is appropriate for protected building areas — covered walkways, sheltered exteriors, low-wind-exposure surfaces. Smaller-scale than mesh building wraps.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: scrim-banner
        role: print_film
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications: []

# ===== Legal implications =====
legal_implications:
  - permit-responsibility-clause                # Building wraps require building permits in most jurisdictions; permit responsibility (customer vs HONBLUE) needs explicit scope
  - wind-load-engineering-clause                # Multi-story installs require wind-load engineering per design wind speed; engineer-of-record may be required per project
  - mesh-wind-permeability-required-clause      # Multi-story / wind-exposed installations REQUIRE mesh substrate; solid vinyl on multi-story creates wind-load failure mode
  - scaffold-coordination-scope-clause          # Scaffold-install coordination with GC scaffolding contractor — separate scope
  - high-elevation-install-safety-clause        # High-elevation install requires OSHA compliance; specialty install partner may be required
  - hawaii-trade-wind-design-clause             # Hawaii trade-wind exposure compresses wind-load margins; design tolerance per project
  - hawaii-salt-air-coastal-disclosure          # Coastal building exposure shortens documented outdoor durability
  - jurisdictional-large-format-signage-code    # Building wrap may be subject to jurisdiction-specific signage code (size / duration / content); verify per project
  - customer-art-ip-indemnification             # Customer-supplied content for promotional building wrap requires IP indemnification from customer

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Local production + scaffold-coordinated install team eliminates mainland-PSP ship-and-find-installer
      coordination for high-elevation / multi-story installations. Hawaii-specific trade-wind engineering
      experience.
  - axis: vs_local_competitor
    position: |
      Mesh banner (heavyweight) + scrim banner sheltered-area capability + sequencing capability for
      multi-section graphics across building face. Coordination experience with GC scaffolding contractors
      for renovation-cover use case.
  - axis: vs_diy_or_inhouse
    position: |
      Multi-story building wrap is engineering + install + permit + wind-load integrated scope.
      DIY / single-discipline shops typically miss one of the four scope dimensions; HONBLUE handles
      all four as integrated project scope.
---

# Building Wrap (large-scale building exterior wrap)

## What it is [industry_standard]

Large-scale exterior wrap of building facades — multi-story, full-building, or major-face installations that turn the building exterior into a printed surface. Building wraps span permanent promotional installations (stadium and arena exteriors, sports sponsorship), temporary construction cover (scaffolding wrap during renovation), and short-to-medium-term campaign installations (promotional brand activation on building exteriors).

The scale is the defining feature — building wraps are too large for standard wall-graphic workflows and typically require multi-section production (sequenced graphics across many panels), high-elevation install (scaffolding or specialty access), and wind-load engineering (mesh substrate for permeability, mounting hardware rated for design wind speeds).

This application sits between mesh banner (which covers smaller-scale mesh installations like construction fence wraps and standard stadium exteriors) and wall-graphic outdoor-permanent compositions (which cover single-floor and architectural wall installations). Building wrap is the largest-scale exterior wrap category.

## Who buys this and why [industry_standard]

Building wrap buyers are concentrated in segments with large-format outdoor visibility needs:

- **Building owners and property managers** for large-building promotional campaigns, building rebranding during occupancy changes, multi-story brand presence
- **Construction project managers** for jobsite cover during active renovation — branded scaffolding wrap during construction phase
- **General contractors** for project-completion announcements, scaffolding cover on commercial buildouts
- **Sports and entertainment venue marketing** for stadium, arena, ballpark exterior wraps — game-day branding, season-long sponsorship visibility
- **Brand activation agencies** for promotional building wrap campaigns (tourism boards, consumer products launches, major events)
- **Real estate developers** for project announcement signage on building exteriors
- **Tourism boards / DMOs** for destination-marketing building wraps in high-visibility tourist locations

The buyer's job-to-be-done varies by segment:

- "We need promotional visibility for our 6-month campaign on this commercial building" → promotional building wrap composition
- "Our renovation needs branded scaffolding cover during the construction phase" → construction scaffolding wrap composition
- "Stadium needs season-long sponsor visibility on the exterior" → multi-story permanent building wrap composition
- "Hotel renovation needs construction cover that maintains property aesthetics" → construction scaffolding wrap composition

The decision to specify a building wrap (vs. smaller-scale signage) is typically driven by visibility scale (multi-story or full-building coverage), promotional duration that justifies the production investment, or construction-phase requirements.

## Use contexts [industry_standard]

Three primary use contexts:

1. **`outdoor_permanent`** — multi-year permanent installations (stadium exteriors, building rebranding); Multi-Story Building Exterior Wrap composition
2. **`outdoor_temporary`** — months-to-years duration (renovation cover, promotional campaigns, building branding during occupancy transitions); Construction Scaffolding Wrap composition or shorter-term variants
3. **`outdoor_event_short`** — days-to-weeks duration (major event promotional wrap, championship game branding, time-sensitive activation); composition similar to outdoor_temporary with shorter customer expectation

## Composition decision logic [industry_standard + honblue_standard]

Building wrap decision logic is driven by scale, wind exposure, and install context:

**Question 1: Multi-story (above one floor) or single-floor scale?**

- Multi-story (multiple floors, building-wide) → mesh substrate required for wind-load management → Multi-Story Building Exterior Wrap composition
- Single-floor / smaller scale → may use wall-graphic outdoor-permanent compositions instead OR Solid Vinyl Building Wrap for sheltered areas

**Question 2: Active construction or completed building?**

- Active construction (scaffolding present, building under renovation) → Construction Scaffolding Wrap composition
- Completed building (occupant operations or pre-occupancy) → Multi-Story Building Exterior Wrap composition

**Question 3: Wind exposure and substrate selection?**

- High-wind / exposed location → mesh banner required (Multi-Story or Construction Scaffolding compositions)
- Sheltered / protected building area (covered walkways, interior atriums with skylights, low-wind alcoves) → Solid Vinyl Building Wrap composition is acceptable for limited applications
- Multi-story exterior with any wind exposure → mesh is essentially required regardless of substrate preference

**Question 4: Permit and engineering?**

- Large multi-story wraps typically require:
  - Building wrap permit from local jurisdiction (especially in Hawaii — Waikiki, Lahaina-historic, certain commercial zones)
  - Wind-load engineering for mounting hardware
  - Coordination with building structural engineer (especially for permanent installations)
  - Insurance and liability coordination
- Customer should be set up for this complexity at quote stage

HONBLUE-specific decision factors (high-elevation install partnerships, permit support process, common project profiles) to be added during SME review.

## Industry-standard composition [industry_standard]

The consensus LFG-industry recipe for multi-story building exterior wrap (the Multi-Story Building Exterior Wrap composition above):

- **Substrate**: mesh banner (heavyweight 300+ g/m² grade for multi-year exposure; verify with manufacturer for design wind speed requirements)
- **Print**: HP Latex or Canon Colorado roll print
- **Finishing**: welded edges, reinforced grommets at structural mounting points, sectioned panels for multi-story coverage
- **Install**: scaffold or specialty high-elevation install partner; coordinated with structural engineer for wind-load mounting hardware

Industry-standard multi-story building wrap sequencing:

- Project planning and engineering review (wind load, mounting structure)
- Section design — graphic broken into panel sections with deliberate seam placement
- Production — sequenced multi-panel print run
- Finishing — each panel finished with appropriate edges and mounting hardware
- Install scheduling around weather windows (no install during high-wind events or rain)
- Multi-day install with scaffold or lift equipment
- Final inspection — visual verification + structural verification

Industry-standard durability expectation: 1-3 years for promotional wraps; 5+ years for permanent installations with appropriate substrate grade. Hawaii UV and trade-wind environment compresses these somewhat.

## What HONBLUE does well on this [honblue_standard]

*(SME-review layer — populated when sales lead / install lead reviews.)*

Likely HONBLUE differentiators (verify with SME):

- Multi-section graphics coordination — prepress capability for large sequenced wraps
- Hawaii-local production with knowledge of trade-wind install requirements
- Local install management — coordination with scaffolding partners, structural engineers, local trades
- Same-vendor benefit for customers with broader LFG needs (brand-environment work on the same project)
- Hawaii-specific permit process knowledge for building wraps in regulated zones

## What's harder for us / limits [honblue_standard]

*(SME-review layer.)*

- High-elevation install requires scaffolding or lift equipment partnerships — HONBLUE crew likely doesn't handle multi-story install in-house
- Wind-load engineering review may require structural engineer consultant; HONBLUE typically coordinates rather than performs structural calculations
- Permit acquisition for building wraps in Hawaii regulated zones (Waikiki, historic districts) can be complex and time-consuming
- Very large wraps may push print volume and finishing capacity over normal lead times
- Insurance and liability coordination for large outdoor installations adds project management complexity

## Hawaii context [industry_standard + honblue_standard]

Hawaii-specific building wrap considerations:

- **Trade winds and wind-load engineering**: Hawaii's persistent trade winds (15-25 mph routine, higher gusts) make mesh substrate essentially required for any multi-story building wrap; mounting hardware must be rated for sustained wind exposure plus gust events
- **Hurricane preparedness**: building wraps must have a removal protocol for major storm warnings; permanent installations should have engineered tie-down or removal points
- **Volcanic/coastal weathering**: building wraps in coastal locations show accelerated UV fade and salt-driven hardware corrosion; stainless or galvanized mounting hardware
- **Regulated zones**: Waikiki, Lahaina-historic (and other historic districts), and certain commercial zones have stringent signage permit requirements that may restrict building wrap size, content, and duration
- **Tourism industry promotional wraps**: visitor-board promotional wraps, hotel promotional campaigns, destination marketing — Hawaii has active tourism economy that drives building wrap demand
- **Active construction pipeline**: ongoing commercial and resort renovation creates demand for construction scaffolding wraps
- **Stadium and venue exteriors**: less local stadium demand than mainland major markets (Aloha Stadium status uncertain; Stan Sheriff Center, smaller venues create modest demand)

HONBLUE-specific Hawaii building wrap observations to be documented.

## Common upsell / cross-sell [industry_standard]

Building wrap work commonly extends to:

- **Refresh cycles** — promotional building wraps refresh at campaign end (3-12 month cycles common)
- **Coordinated brand programs** — large promotional campaigns include building wrap + fleet wraps + storefront wraps + interior brand environment
- **Construction project signage bundles** — scaffolding wrap paired with jobsite identification, sales-center signage, completion announcements
- **Multi-phase project programs** — construction → completion → tenant move-in → tenant rebrand cycles
- **Adjacent signage work** — building identification, dimensional letters, wayfinding at building completion

## Buyer-facing FAQs [industry_standard + honblue_standard]

**Q: Do I need a permit for a building wrap?**

A: Most jurisdictions yes, particularly in Hawaii regulated zones. Permit requirements vary by:

- Building size and wrap size
- Building location (historic districts, commercial zones, residential zones have different rules)
- Duration of wrap (permanent vs. temporary)
- Content type (commercial advertising may have different rules than artistic or campaign content)

HONBLUE can provide documentation needed for permit applications. Customer typically holds the permit; HONBLUE supports the application process.

**Q: How long does a building wrap take to install?**

A: Depends on building size and install complexity:

- Single-story or small building face: 1-2 days
- Multi-story (3-5 stories): 3-7 days
- Full multi-story building (10+ stories): 1-3 weeks
- Construction scaffolding wrap: install timing coordinated with scaffolding contractor; typically 1-3 days

Weather windows matter — install delays for high-wind events or rain extend the schedule.

**Q: Will the wrap damage the building exterior?**

A: Properly-installed building wraps mount to existing structural elements (window mullions, building frame, scaffolding structure) without permanent damage to the building exterior. Some installations may require minor mounting hardware in masonry or framing; structural engineer review for permanent installations addresses this.

**Q: How long will the building wrap last?**

A: Substrate and use-dependent:

- Construction scaffolding wrap (mesh): 6-18 months matching construction timeline
- Promotional building wrap (mesh): 1-3 years
- Permanent building wrap (heavyweight mesh): 5+ years before noticeable UV fade

Hawaii UV is the dominant degradation factor; mounting hardware survival is secondary issue if appropriately spec'd.

**Q: What happens during hurricane warnings?**

A: Customer-side protocols vary. Permanent installations should be engineered for hurricane-zone wind speeds OR have a defined removal procedure. Promotional wraps should be removed before major storm warnings; install crew coordination with customer for removal timing.

**Q: Can I have my whole building wrapped?**

A: Yes — full multi-story building wraps are feasible. Considerations include permit (most jurisdictions require building wrap permits), engineering review (mounting hardware and wind load), install complexity (scaffolding or lift equipment), and budget (full-building wraps are significant production runs).

## Related entries

- Substrates commonly used:
  - `mesh-banner` — primary substrate (wind permeability essential for multi-story)
  - `scrim-banner` — limited use for sheltered building areas
  - `blockout-banner` — for double-sided applications (rare in building wraps but possible)
- Workflows commonly used:
  - `prepress-file-prep` — multi-section graphics coordination
  - `latex-print-hp-latex` — primary print path
  - `uvgel-print-canon-colorado` — alternative
  - `zund-contour-cut` — grommet placement, sectioning, trim
- Labor commonly used:
  - `prepress-labor`
  - `finishing-labor` — high-volume finishing for large panels
  - `wall-window-graphic-install` — for accessible portions; scaffolding partner for multi-story
- Fulfillment commonly used:
  - `install-fulfillment-oahu` — to install site
- Related applications:
  - `banner_mesh` — overlaps significantly; banner_mesh covers smaller-scale building wraps and construction fence work
  - `wall-graphic` — for single-floor exterior wall graphics
  - `barricade_graphic` — for construction barricades (separate from building s