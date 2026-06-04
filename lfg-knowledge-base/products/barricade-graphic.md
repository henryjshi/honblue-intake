---
id: barricade-graphic
display_name: Barricade Graphic (construction barricade and jobsite signage)
product_type:
  parent: banners
  subtype: barricade_graphic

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
    notes: "Standard 12-18 month CIP barricade"
  - id: blockout-banner
    tier: premium
    use_context: outdoor_temporary
    notes: "Heavy-duty multi-year barricade"
  - id: mesh-banner
    tier: specialty
    use_context: outdoor_temporary
    notes: "High-wind / hurricane-prone barricade"
  - id: corrugated-polypropylene
    tier: budget
    use_context: outdoor_temporary
    notes: "Rigid barricade panel for short-cycle"

size_constraints:
  max_unsemmed_in: 54 x roll-length
  seaming_required_above: 54_width
  max_practical_in: 240 x 1000 (seamed assembly)
  oversize_handling: |
    Above 54-inch width: produced in panels with 2-3 inch overlap seams. Match-cut at install. Above max_practical: refer to building-wrap product or outsource.

site_survey:
  requirement: conditional
  conditions: |
    Required for multi-section construction fence wraps, MUTCD-compliance work, permit-required jobsite signage. Not required for standard pre-sized panels.

customization_scope:
  custom_size: yes
  custom_shape: no
  custom_finish: yes
  custom_substrate: yes
  pricing_implication: |
    Long-life substrate (vs. standard) trades cost for service life over multi-year CIP project.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from industry-standard construction barricade signage practice and the substrate /
  workflow / labor entries built across sub-batches 5-8 (mesh-banner, corrugated-polypropylene,
  scrim-banner, prepress-file-prep, latex-print-hp-latex, finishing-labor,
  wall-window-graphic-install).
  Composition refs resolve cleanly to existing entries. The barricade_graphic application
  overlaps significantly with banner-mesh "Construction Fence Wrap" composition and with
  corrugated-polypropylene yard sign work for short-term jobsite signage; this entry consolidates the
  construction-barricade-specific use cases into a dedicated application.
  GAPS that need verification:
  (1) HONBLUE typical construction customer relationships (general contractors? specific
      developers? recurring relationships?)
  (2) HONBLUE jobsite delivery and install coordination for active construction sites
  (3) HONBLUE handling of multi-phase construction signage refresh (groundbreaking →
      midpoint → completion announcements)
  (4) HONBLUE pricing tier for construction work (often margin-sensitive; competing with
      mainland online signage)
  RECOMMEND: Stan + sales lead review for the construction customer segment.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (Phase 1A draft from industry-standard construction barricade practice)

typical_use_contexts:
  - outdoor_temporary
  - outdoor_event_short
  - wayfinding

typical_buyers:
  - General contractor (jobsite signage during active construction)
  - Construction project manager (project identification, safety messaging, branding)
  - Real estate developer (project announcement signage, sales-center identification)
  - Property manager (building renovation jobsite identification)
  - Municipal / government (public works project signage, road construction)
  - Architect / project consultant (project identification with firm credit)

typical_industries:
  - aec
  - government
  - corporate

appears_in_use_cases:
  - construction-launch-package
typical_industries_notes:
  - Construction (commercial, residential, civil)
  - Real estate development
  - Infrastructure (roads, utilities, public works)
  - Municipal / government projects
  - Renovation contractors

size_range:
  smallest: small jobsite identification sign (24x36 in)
  largest: full construction fence wrap (50-200+ ft of multi-section fence)

typical_lead_time_band: 3-10 business days standard; rush available for active jobsite needs
typical_price_band: low

certifications: []

division: lfg

typical_compositions:
  - name: Construction Fence Wrap - Mesh Banner
    use_context: outdoor_temporary
    description: Multi-section mesh banner wrap around active construction site perimeter. Wind-permeable mesh prevents fence damage from trade winds. Project information, developer branding, contractor identification across multi-section graphics. Typical duration 6-24 months matching construction timeline.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: mesh-banner
        role: print_film
    workflows:
      - id: prepress-file-prep
        role: prepress (multi-section sequenced graphic across fence sections)
      - id: latex-print-hp-latex
        role: print
      - id: zund-contour-cut
        role: cut (grommet placement, sectioning, trim)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: wall-window-graphic-install
        role: install (fence-mount install; coordination with general contractor for access)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications: []

  - name: Jobsite Identification Sign - Coroplast
    use_context: outdoor_temporary
    description: Short-term jobsite identification on corrugated-polypropylene — contractor name, project information, safety messaging, contact info. Typical 6-18 month duration matching construction phase. Lower cost than mesh fence wrap; appropriate for smaller signage needs.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: corrugated-polypropylene
        role: substrate (4mm or 6mm depending on size and wind exposure)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (H-wire stake or grommet placement)
    fulfillment:
      - id: will-call-oahu
    durability_expectation: short
    complexity: standard
    certifications: []

  - name: Premium Project Announcement Sign - PVC or ACM
    use_context: outdoor_temporary
    description: Premium project announcement signage for major developments — large flat-panel sign with project rendering, developer/architect credits, anticipated completion date. Higher visual quality than corrugated-polypropylene; longer service life appropriate for 1-3 year construction timelines.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: pvc-sign-grade
        role: substrate (10mm+ for outdoor permanent during construction phase)
      # OR aluminum-composite-material for highest-tier presentation
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print
      - id: cnc-router-fabricate
        role: fabricate
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: rigid-sign-install
        role: install (mounted to construction fence, freestanding posts, or scaffolding)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications: []

  - name: Short-Term Event Barricade - Coroplast
    use_context: outdoor_event_short
    description: Short-duration event perimeter barricade signage — festivals, marathons, sports events, road races, concerts. Days-to-weeks duration. Coroplast appropriate for short use; H-wire stake or zip-tie to event fencing.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: corrugated-polypropylene
        role: substrate
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: ephemeral
    complexity: standard
    certifications: []

  - name: Premium Removable Barricade Vinyl Wrap (3M Barricade)
    use_context: outdoor_temporary
    description: Premium removable barricade wrap using 3M Barricade Vinyl — engineered specifically for plywood / OSB / particleboard construction barricades typical at retail / hospitality / commercial buildouts. Higher visual quality than mesh banner for storefront-facing construction periods (e.g., mall tenant buildout, hotel renovation). Clean removal at end of construction without damaging barricade material.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-barricade-vinyl
        role: print_film (engineered for barricade application — removability + temporary outdoor durability)
      - id: 3m-8519-laminate
        role: overlaminate (optional; depends on construction-period duration)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish (optional)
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

# ===== Legal implications =====
legal_implications:
  - permit-responsibility-clause                # Construction signage may require permits in some jurisdictions; permit responsibility (customer vs HONBLUE) needs explicit scope
  - contractor-information-substantiation       # Contractor / sub-contractor identification on barricade signs requires customer-substantiated information
  - construction-coordination-scope-clause      # GC coordination for install access to construction perimeter (lock-up / unlock / safety briefing)
  - removability-end-of-construction-clause     # 3M Barricade Vinyl: clean removal at end of construction; non-Barricade vinyls may damage barricade material on removal
  - h-wire-stake-customer-self-deploy-clause    # Coroplast yard signs: H-wire stake placement is typically customer self-deploy unless contracted
  - event-permit-customer-side-clause           # Event barricade signage: event permit + placement coordination is event organizer scope, not HONBLUE
  - mesh-wind-permeability-required-clause      # Multi-section construction fence wrap on tall fencing requires mesh substrate

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Tiered barricade product range (mesh fence wrap / Coroplast jobsite ID / 3M Barricade premium /
      PVC project announcement / ACM premium presentation) covers full construction-budget spectrum.
      Local production handles short-cycle construction signage without mainland freight delays.
  - axis: vs_local_competitor
    position: |
      3M Barricade Vinyl premium removable composition is specifically engineered for plywood / OSB
      construction barricade — clean removal without damaging the substrate. Mesh banner for multi-story
      construction fence wrap with wind-permeability discipline.
  - axis: vs_diy_or_inhouse
    position: |
      Construction-period signage is install-coordination scope (GC access, safety briefing, removal
      timing). Single-discipline shops typically miss the coordination scope; HONBLUE handles
      production + install + coordination as integrated.
---

# Barricade Graphic (construction barricade and jobsite signage)

## What it is [industry_standard]

Signage and graphics applied to construction barricades, jobsite perimeters, event perimeter fencing, and other temporary outdoor enclosure structures. Barricade graphics serve multiple purposes simultaneously: project identification, safety/regulatory information, developer/contractor branding, and aesthetic improvement of construction-site visual impact on surrounding areas.

The category overlaps with banner-mesh (construction fence wrap) and corrugated-polypropylene yard signs (short-term outdoor identification) but consolidates the construction-specific use cases into a dedicated application. Barricade graphics range from full fence-wrap programs (mesh banner around an entire construction perimeter) to single project announcement signs (rigid panel on a freestanding post) to short-term event barricades (corrugated-polypropylene signs around a road race or festival).

## Who buys this and why [industry_standard]

Barricade graphic buyers are concentrated in the construction and event industries:

- **General contractors** for jobsite signage during active construction — contractor identification, safety messaging, branding presence
- **Construction project managers** for project information signage, contractor credit, sub-contractor visibility
- **Real estate developers** for project announcement signage during construction phase — "Coming Soon" branding, anticipated completion communication
- **Property managers** during building renovation periods — explaining renovation work to neighbors and passersby
- **Municipal and government project managers** for public works projects, road construction signage, infrastructure work
- **Architects and project consultants** for project credit signage during construction
- **Event organizers** for festival/event perimeter barricades, road race signage, concert venue barriers

The buyer's job-to-be-done varies:

- "Our construction site needs branded fence wrap for the next 18 months" → construction fence wrap composition
- "Show passersby what's coming in our project" → premium project announcement sign composition
- "Identify our jobsite contractor information for safety/code" → corrugated-polypropylene jobsite identification composition
- "Festival perimeter signage for the weekend event" → short-term event barricade composition

The decision logic for construction work is typically driven by project duration (short-term vs. multi-month vs. multi-year), branding priority (presentation matters vs. functional identification only), and budget (construction projects are often margin-sensitive).

## Use contexts [industry_standard]

Three primary use contexts:

1. **`outdoor_temporary`** — months-to-years construction duration; Construction Fence Wrap, Jobsite Identification, and Premium Project Announcement compositions
2. **`outdoor_event_short`** — days-to-weeks event duration; Short-Term Event Barricade composition
3. **`wayfinding`** — when barricade signage includes wayfinding for diverted pedestrian/vehicle traffic during construction

## Composition decision logic [industry_standard + honblue_standard]

Barricade graphic decision logic is driven by scale, duration, presentation tier, and wind exposure:

**Question 1: Construction site or event?**

- Construction (months to years) → continue to Question 2
- Event (days to weeks) → Short-Term Event Barricade composition

**Question 2: Full-perimeter fence wrap or specific signage?**

- Full perimeter (entire jobsite fence covered) → Construction Fence Wrap composition (mesh banner)
- Specific signage panels (individual project identification, contractor signs) → continue to Question 3

**Question 3: Premium project announcement or basic jobsite ID?**

- Premium (major development, branded project announcement, multi-year visibility) → Premium Project Announcement Sign composition
- Basic (contractor identification, safety messaging, sub-contractor signage) → Jobsite Identification Sign composition (corrugated-polypropylene)

**Question 4: Wind exposure?**

- High-wind site (coastal, ridge, open construction area) → mesh banner for fence wraps; sturdier corrugated-polypropylene (6mm+) for stakes
- Standard wind → standard substrate for the use case

**Critical considerations:**

- **Multi-phase signage refresh**: long-duration construction projects often refresh signage at project phase transitions (groundbreaking → midpoint → completion announcement); volume opportunity for recurring revenue
- **Hurricane preparedness**: construction signage may need removal during major storms; protocols matter for active jobsites
- **General contractor coordination**: install on active construction sites requires GC coordination for access, safety, work-around scheduling

HONBLUE-specific decision factors (typical customer profiles, construction-industry pricing approach, multi-phase program patterns) to be added during SME review.

## Industry-standard composition [industry_standard]

The consensus LFG-industry recipe for construction fence wrap (the Construction Fence Wrap composition above):

- **Substrate**: mesh banner (260-300 g/m² typical; 300+ g/m² for multi-year construction durations)
- **Print**: HP Latex or Canon Colorado roll print
- **Finishing**: welded edges, grommets at ~20-inch intervals around perimeter, sectioned for long fence runs
- **Install**: zip-tie or grommet-mount to construction fence; coordinated with GC for site access during install
- **Refresh**: typically replaced at project phase transitions or end of construction

For jobsite identification signs:

- **Substrate**: corrugated-polypropylene 4mm (standard) or 6mm (larger or windier locations)
- **Print**: direct flatbed print on HP Latex R2000
- **Finishing**: H-wire stake, grommet for fence-mount, or pole pocket for freestanding
- **Install**: customer-side install OR HONBLUE install for larger or branded programs

For premium project announcement signs:

- **Substrate**: 10mm+ PVC sheet OR ACM for highest-tier presentation
- **Print**: direct flatbed print
- **Finishing**: CNC routed to size; mounting hardware for freestanding posts or fence mount
- **Install**: HONBLUE rigid-sign-install

Industry-standard service life expectations:

- Construction fence wrap (mesh): 6-24 months matching construction timeline
- Coroplast jobsite signage: 6-18 months
- Premium project announcement (PVC/ACM): 1-3 years (matches construction-to-completion timeline)
- Event barricade (corrugated-polypropylene): days to weeks

## What HONBLUE does well on this [honblue_standard]

*(SME-review layer — populated when sales lead reviews.)*

Likely HONBLUE differentiators (verify with SME):

- Hawaii-local production with active construction pipeline visibility
- Multi-section sequenced graphic design for long fence runs
- Construction industry customer relationships and recurring contractor accounts
- Same-vendor benefit for contractors with fleet vehicle wrap needs in addition to jobsite signage
- Trade-wind expertise for mesh substrate selection and grommet/mounting standards
- Local install coordination with active jobsite GCs

## What's harder for us / limits [honblue_standard]

*(SME-review layer.)*

- Construction industry is margin-sensitive; competing against mainland online signage on price for commodity corrugated-polypropylene work
- Active construction site install requires GC coordination — schedule slip, safety briefing, work-around scheduling
- Multi-phase refresh programs require customer-relationship discipline (proactive outreach at phase transitions)
- Permit requirements for some jurisdictions complicate larger project announcement signage
- Removal at construction completion — HONBLUE typically doesn't include removal in install scope unless explicitly quoted

## Hawaii context [industry_standard + honblue_standard]

Hawaii-specific construction barricade considerations:

- **Active construction pipeline**: ongoing commercial, hospitality, residential, and infrastructure construction creates steady recurring demand from local contractors and developers
- **Trade winds**: mesh is essential for any multi-section fence wrap in Hawaii; standard construction fence would suffer wind damage from solid banner installations
- **Hurricane preparedness**: storm-prep protocols for construction signage; some signage removed for major events
- **Salt-air**: coastal construction sites (Waikiki, Ko Olina, leeward coast) accelerate edge wear on mesh and corrode H-wire stakes; stainless or galvanized hardware
- **Volcanic soil considerations**: H-wire stakes in some Hawaii soils have different ground-engagement characteristics; deeper or wider stake installation may be needed
- **Regulated zones**: some Hawaii jurisdictions have construction signage requirements (specific information required, size limits, content restrictions); verify per project location
- **Tourism economy visibility**: high-visibility construction in tourist areas (Waikiki, Lahaina, resort areas) creates demand for higher-presentation-quality barricade signage

HONBLUE-specific Hawaii construction customer observations to be documented.

## Common upsell / cross-sell [industry_standard]

Barricade graphic work commonly extends to:

- **Multi-phase signage refresh** — same project, different signage at different construction phases
- **Sales-center signage** — separate signage for the project sales center adjacent to the construction site
- **Project announcement permanent signage** — at construction completion, transition to permanent building identification signage (ACM building identification, dimensional letters)
- **Adjacent contractor customer needs** — contractor's fleet vehicles, office signage, business cards, marketing materials
- **Multi-project contractor programs** — single contractor with multiple active projects requiring consistent branded signage
- **Refresh cycles** — quarterly or seasonal updates to jobsite messaging (safety campaigns, project milestones)

## Buyer-facing FAQs [industry_standard + honblue_standard]

**Q: How long will my construction fence wrap last?**

A: Industry-standard mainland reference for mesh banner is 3 years outdoor. Hawaii tropical UV typically reduces this to 2-3 years actual field life. Most construction fence wraps are replaced before degradation becomes visible — the construction project ends within the substrate's service life.

**Q: Do I need a permit for construction signage?**

A: Depends on jurisdiction, sign size, and content. Most jurisdictions allow standard contractor identification signs without permit. Larger project announcement signs may require permit, especially in tourist-heavy or historic areas. Specific safety/regulatory signage (required by code on construction sites) does NOT typically require permit — that's the contractor's compliance responsibility.

**Q: Can the construction fence wrap be installed during active construction?**

A: Yes — install is coordinated with the general contractor for site access and safety briefing. HONBLUE crew works around active construction; install typically happens during off-hours or in coordinated phases.

**Q: What happens during hurricane warnings?**

A: Customer-side protocols vary. Mesh fence wraps survive trade-wind conditions well but may need removal before major storms. HONBLUE-specific storm-prep protocols to be documented.

**Q: Can we update the signage as the project progresses?**

A: Yes — multi-phase signage refresh is common for construction projects. Initial "Coming Soon" → "Under Construction" → "Anticipated Completion" → "Now Leasing" updates create recurring signage opportunities. HONBLUE can proactively schedule refresh cycles with the customer.

**Q: How quickly can you produce construction signage for urgent jobsite needs?**

A: Rush turnaround available for active jobsite signage needs — typical rush is 3-5 business days vs. 7-10 standard. Some specific use cases (safety signage required for inspector visits, contractor branding for project kickoff) justify rush pricing.

## Related entries

- Substrates commonly used:
  - `mesh-banner` — primary for fence wraps
  - `corrugated-polypropylene` — primary for jobsite identification and short-term
  - `pvc-sheet` — premium project ann