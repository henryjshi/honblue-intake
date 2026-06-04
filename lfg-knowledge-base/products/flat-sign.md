---
id: flat-sign
display_name: Flat Sign (rigid panel signage)
aliases:
  - Sintra
  - Sintra sign
  - PVC sign
  - sign board
product_type:
  parent: rigid_signs
  subtype: flat_sign

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: rigid-board-print

# Production posture (sub-batch 24)
default_production_mode: hybrid
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: corrugated-polypropylene
    tier: budget
    use_context: indoor_temporary
    notes: "Cheapest rigid; 4mm and 6mm common; weeks-to-months service life"
  - id: foam-board
    tier: budget
    use_context: indoor_temporary
    notes: "Lightweight; indoor only; trade show / retail back-bar"
  - id: pvc-sign-grade
    tier: standard
    use_context: indoor_permanent
    notes: "Mid-tier workhorse; 3-5 year service; standard rigid panel"
  - id: acm-flat-panel
    tier: premium
    use_context: outdoor_permanent
    notes: "Premium aesthetic; 7-10 year outdoor service; brand-grade"
  - id: acrylic-flat-panel
    tier: premium
    use_context: indoor_permanent
    notes: "Premium aesthetic; backlit / edge-lit; clear and colored options"
  - id: polycarbonate
    tier: specialty
    use_context: outdoor_permanent
    notes: "Impact-resistant; security / vandalism-prone areas"
  - id: aluminum-sheet
    tier: specialty
    use_context: outdoor_permanent
    notes: "Marine-grade; chemical / UV resistant; longest outdoor life"
  - id: wood-substrate
    tier: specialty
    use_context: indoor_permanent
    notes: "MDF / hardwood / plywood; routed dimensional / custom architectural"

size_constraints:
  max_unsemmed_in: 48 x 96 (R2000 flatbed bed)
  seaming_required_above: 48_or_96
  max_practical_in: 120 x 240 (multi-panel mount)
  oversize_handling: |
    Above R2000 bed: produced in panels and mounted as multi-piece assembly. Match alignment at install.

site_survey:
  requirement: conditional
  conditions: |
    Required for exterior building ID, electrical scope, mounting through-substrate. Not required for interior on prepared walls or customer-pickup.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: limited
  pricing_implication: |
    Substrate tier drives base cost. Custom shape adds Zund cut setup. Premium finish (matte / soft-touch) is laminate sub-mode add.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from industry-standard rigid-signage composition logic and the substrate / workflow /
  labor entries built in sub-batches 7 and 8 (aluminum-composite-material, pvc-sheet, corrugated-polypropylene, acrylic-sheet,
  flatbed-print-hp-r2000, mount-rigid-to-substrate, cnc-router-fabricate, finishing-labor,
  rigid-sign-install).
  Composition refs resolve cleanly to existing entries.
  GAPS that need verification:
  (1) HONBLUE-specific flat-sign buyer types and customer segmentation
  (2) HONBLUE typical project size distribution and pricing tiers
  (3) HONBLUE direct flatbed vs. print-and-mount routing decisions for typical job types
  (4) HONBLUE Hawaii-specific flat-sign field observations (UV fade, marine-adjacent durability)
  (5) HONBLUE permit and code-compliance handling for monument and exterior building signs
  RECOMMEND: Stan + Dave + sales lead review for honblue_standard layer.
status: draft
last_verified: 2026-05-27
last_verified_by: Henry (Phase 1A draft from industry-standard composition logic + sub-batch 7/8 substrate refs)

typical_use_contexts:
  - indoor_permanent
  - outdoor_permanent
  - outdoor_temporary
  - indoor_temporary
  - wayfinding
  - pop_retail

typical_buyers:
  - Facilities manager (institutional and commercial signage programs)
  - Interior designer / architect (TI projects)
  - Brand/marketing director (building identification, brand environment)
  - Property manager / building owner (building identification, wayfinding)
  - Retail operator (storefront signage, in-store wayfinding)
  - Construction project manager (jobsite signage, temporary identification)
  - Real estate / developer (project signage, sales-office signage)
  - General contractor (commercial buildout signage packages)

typical_industries:
  - aec
  - hospitality
  - healthcare
  - government
  - nonprofit-education
  - corporate
  - agencies
  - retail
  - financial-services

appears_in_use_cases:
  - sales-center-buildout
  - donor-recognition-wall
  - construction-launch-package
  - closeout-signage-package
  - environment-refresh
  - seasonal-retail-refresh
  - brand-rollout
  - fundraiser-event-package

typical_industries_notes:
  - Commercial real estate / property management
  - Hospitality (hotels, restaurants, resorts)
  - Healthcare (hospitals, clinics, medical offices)
  - Education (schools, universities)
  - Government / municipal
  - Retail
  - Industrial / manufacturing
  - Construction (jobsite, temporary)

size_range:
  smallest: small flat sign (under 2 sq ft — small directional, identification)
  largest: large monument sign face or building identification (50+ sq ft single panel)

typical_lead_time_band: 1-3 weeks standard; 3-6 weeks for large projects with multiple panels or specialty fabrication
typical_price_band: medium

certifications:
  - class_a_fire (when ACM-FR core is specified for fire-code compliance)

division: lfg

typical_compositions:
  - name: Standard Exterior Building Identification - ACM
    use_context: outdoor_permanent
    description: Permanent exterior building identification signage on ACM substrate. Multi-year service life with HONBLUE field expectation of 10+ years substrate life and 5-7 years print/graphic life. The default composition for most permanent exterior flat signage.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: acm-flat-panel
        role: substrate (3mm or 4mm ACM standard for exterior building identification)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (direct flatbed print on ACM surface)
      - id: cnc-router-fabricate
        role: fabricate (cut to final shape; V-groove if folded construction)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (CNC routing, edge finishing)
      - id: rigid-sign-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: permanent
    complexity: custom
    certifications: []

  - name: Premium Backlit Building Sign - ACM + Acrylic
    use_context: outdoor_permanent
    description: Backlit illuminated building signage combining ACM back panel and acrylic illuminated face. Common for storefront brand identification, restaurant signage, retail flagships. Multi-substrate construction with electrical coordination.
    production_mode: hybrid
    outsource_partner:
    substrates:
      - id: acm-flat-panel
        role: substrate (back panel and structure)
      - id: acrylic-flat-panel
        role: substrate (translucent white acrylic illuminated face)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (or vinyl mount on acrylic face)
      - id: cnc-router-fabricate
        role: fabricate
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: rigid-sign-install
        role: install (with electrical sub coordination)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: permanent
    complexity: high_touch
    certifications: []

  - name: Standard Interior Commercial Signage - PVC
    use_context: indoor_permanent
    description: Permanent interior signage on PVC sheet (Sintra). Lighter-weight and easier-to-fabricate than ACM; appropriate for indoor TI projects, room IDs, identification signage where exterior durability isn't needed.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: pvc-sign-grade
        role: substrate (typically 6mm Sintra for standard interior signage)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print
      - id: cnc-router-fabricate
        role: fabricate (cut to size and shape)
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
    complexity: standard
    certifications: []

  - name: Construction Site / Short-Term Yard Sign - Coroplast
    use_context: outdoor_temporary
    description: Short-term outdoor flat signage on corrugated-polypropylene. Yard signs, construction site identification, real estate signs, short-term promotional signage. 1-2 year service life.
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
        role: cut (to final size; grommet placement)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (H-wire stake insertion, grommet placement)
    fulfillment:
      - id: will-call-oahu
    durability_expectation: short
    complexity: standard
    certifications: []

  - name: Foam Board / Falconboard Interior POP / Display Sign
    use_context: indoor_temporary
    description: Lightweight interior POP / display flat sign on foam board (FOME-COR, EnCore Extreme White, FiberMark DuoBoard) or Falconboard honeycomb paperboard. Suitable for short-to-medium-term indoor POP, event signage, display boards. Falconboard is the eco-positioning premium alternative (paper-based, SFI-certified, fully recyclable, significantly more rigid than cellular foam).
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: foam-board
        role: substrate (3/16" standard; cellular foam board for low-cost POP / display)
      - id: honeycomb-paperboard
        role: substrate_alternative (Falconboard honeycomb paperboard — eco-positioned; SFI-certified; superior beam/compression strength vs cellular foam)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (direct flatbed on foam board / Falconboard face)
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: short
    complexity: standard
    certifications: []

  - name: Premium Architectural Flat Sign - Acrylic with Vinyl Print Mount
    use_context: indoor_permanent
    description: Premium architectural interior signage on acrylic with vinyl-mounted print. The high-end interior signage composition — used for corporate lobby identification, hospitality public-area signage, premium retail interiors. Edge-polished acrylic + premium vinyl print.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: acrylic-flat-panel
        role: substrate (cast acrylic preferred for premium edge polishing)
      - id: 3m-ij40
        role: print_film (vinyl mounted to acrylic for graphic surface)
      - id: 3m-8519-laminate
        role: overlaminate (optional)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print (vinyl print to be mounted)
      - id: laminate-roll-overlaminate
        role: finish (optional)
      - id: mount-rigid-to-substrate
        role: mount (vinyl to acrylic)
      - id: cnc-router-fabricate
        role: fabricate (cut to final shape; flame-polish edges)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (CNC routing, flame-polishing edges, mounting)
      - id: rigid-sign-install
        role: install (often stand-off mounted for premium architectural look)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications: []

# ===== Legal implications =====
legal_implications:
  - electrical-scope-split-clause               # Backlit signs: electrical wiring is licensed-electrician scope
  - permit-responsibility-clause                # Exterior building identification typically requires sign permit
  - acm-edge-finishing-method-clause            # ACM edge finish: V-groove + fold vs CNC-cut edge yields different aesthetic and structural integrity
  - flame-vs-buff-polish-disclosure             # Acrylic edge polish technique
  - marine-adjacent-fastener-clause             # Coastal building install: 316 stainless or equivalent
  - mcs-substitution-disclosure                 # When vinyl is mounted on rigid substrate, MCS warranty requires all 3M components
  - color-match-substrate-batch-disclosure      # Multi-panel rigid signs: color match across substrate batches will be very close but not perfect
  - eco-positioning-falconboard-substantiation  # Falconboard SFI sourcing claim substantiated per Hexacomb brochure; LEED claim verification per project
  - h-wire-stake-customer-deploy-clause         # Coroplast yard signs: stake placement is customer self-deploy unless contracted

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Local in-house CNC routing + edge finishing + R2000 flatbed direct print on rigid substrates +
      install team. Mainland PSPs ship completed rigid signs; HONBLUE produces, fabricates, and installs
      locally. Six-tier substrate range (Coroplast / Foam Board / Falconboard / PVC / ACM / Acrylic)
      covers full price spectrum.
  - axis: vs_local_competitor
    position: |
      Direct flatbed R2000 print on rigid substrates eliminates the print-and-mount workflow step for
      most flat-sign work — cleaner aesthetic + lower per-unit cost vs print-then-mount competitors.
      Falconboard eco-positioning option for sustainability-spec projects. Premium acrylic flame-polish
      + vinyl-mount discipline for architectural interiors.
  - axis: vs_diy_or_inhouse
    position: |
      Rigid signage requires substrate selection + fabrication discipline + finish discipline + install
      hardware selection. DIY / single-discipline shops typically miss one of these dimensions; HONBLUE
      handles all four as one project scope.
---

# Flat Sign (rigid panel signage)

## What it is [industry_standard]

Printed and/or fabricated rigid panel signage — the broad category of flat-substrate signs that span exterior building identification, monument sign faces, interior wayfinding, construction site signage, yard signs, and premium architectural interior signage. The unifying feature is the rigid flat substrate (ACM, PVC sheet, corrugated-polypropylene, acrylic); variations are substrate choice, print method, fabrication approach, and install context.

Flat-sign work is one of the volume categories of permanent signage. It spans price tiers from low-cost corrugated-polypropylene yard signs to premium architectural acrylic installations. Substrate selection drives the cost tier and service life expectation; the production workflow (direct flatbed print on R2000 vs. print-and-mount with the laminator) is largely interchangeable for most flat-sign compositions.

## Who buys this and why [industry_standard]

Flat-sign buyers span multiple distinct segments:

- **Facilities managers** for institutional and commercial signage programs — identification, wayfinding, regulatory
- **Interior designers / architects** for TI projects where signage is part of the build-out spec
- **Brand/marketing directors** for building identification, brand environment signage
- **Property managers and building owners** for permanent building identification and wayfinding
- **Retail operators** for storefront signage, in-store wayfinding, departmental signage
- **Construction project managers** for jobsite signage, project identification, temporary signage
- **Real estate / developers** for project signage, sales-office signage, "Coming Soon" signage
- **General contractors** for commercial buildout signage packages

The buyer's job-to-be-done varies by segment:

- "We need permanent exterior identification signage for our new building" → ACM exterior building identification composition
- "Our hotel TI project needs interior wayfinding signage" → PVC interior signage composition
- "We need 50 yard signs for our political campaign" → corrugated-polypropylene yard sign composition
- "Our flagship retail location needs premium signage for the lobby" → acrylic premium architectural composition
- "We want backlit building signage for our restaurant" → ACM + acrylic backlit composition

## Use contexts [industry_standard]

Six primary use contexts driving composition decisions:

1. **`outdoor_permanent`** — multi-year exterior signage (building ID, monument faces, wayfinding); ACM standard, acrylic for backlit
2. **`outdoor_temporary`** — months-to-1-year outdoor (construction, real estate, short-term promotional); corrugated-polypropylene standard, PVC for slightly longer service
3. **`indoor_permanent`** — multi-year interior signage (TI projects, wayfinding, identification); PVC standard, acrylic for premium architectural
4. **`indoor_temporary`** — short-term interior signage (event, conference, seasonal retail); corrugated-polypropylene or PVC standard
5. **`wayfinding`** — coordinated directional and identification systems (institutional, commercial); typically PVC or ACM depending on indoor/outdoor
6. **`pop_retail`** — point-of-purchase signage, retail interior promotion; corrugated-polypropylene or PVC standard

## Composition decision logic [industry_standard + honblue_standard]

Flat-sign decision logic is substrate-driven primarily:

**Question 1: Indoor or outdoor?**

- Outdoor → continue to Question 2 (outdoor branch)
- Indoor → continue to Question 3 (indoor branch)

**Question 2 (outdoor): Permanent or temporary?**

- Permanent (multi-year) → continue to Question 2a
- Temporary (months to 1-2 years) → Construction Site / Short-Term Yard Sign composition (corrugated-polypropylene)

**Question 2a (outdoor permanent): Backlit/illuminated or standard?**

- Backlit/illuminated → Premium Backlit Building Sign composition (ACM + acrylic + electrical coordination)
- Standard → Standard Exterior Building Identification composition (ACM)

**Question 3 (indoor): Premium or standard?**

- Premium architectural (corporate, hospitality, retail flagship) → Premium Architectural Flat Sign composition (acrylic + vinyl mount)
- Standard interior (TI, wayfinding, identification) → Standard Interior Commercial Signage composition (PVC)

**Question 4 (any indoor/outdoor): Fire rating required?**

- Yes → specify FR-core ACM variant for permanent installations; verify Class A fire rating in spec
- No → standard composition

HONBLUE-specific decision factors (typical customer segments, common project profiles, pricing-tier patterns) to be added during SME review.

## Industry-standard composition [industry_standard]

The consensus LFG-industry recipe for standard exterior building identification (the Standard Exterior Building Identification composition above):

- **Substrate**: 3mm or 4mm ACM (Dibond or equivalent)
- **Print**: direct flatbed print on HP R2000 OR vinyl mounted to ACM
- **Fabrication**: CNC routed to final shape; V-grooved if folded construction; drilled for mounting hardware
- **Install**: 2-person crew with appropriate anchoring hardware for mounting substrate

For interior commercial signage:

- **Substrate**: 6mm PVC sheet (Sintra)
- **Print**: direct flatbed print
- **Fabrication**: CNC routed to size
- **Install**: standard mounting (through-bolt, stand-off, or French cleat)

Industry-standard service life expectations:

- ACM exterior: 10+ years substrate life; 5-7 years graphic surface in Hawaii (re-skin replaces graphic)
- PVC interior: 10+ years for low-UV indoor
- Coroplast outdoor: 1-2 years typical
- Acrylic premium architectural: 10+ years; UV-resistant substrate, premium edge finish

## What HONBLUE does well on this [honblue_standard]

*(SME-review layer — populated when Stan / Dave / sales lead reviews.)*

Likely HONBLUE differentiators (verify with SME):

- Full in-house production from prepress through CNC fabrication to install — single accountability
- Hawaii-local install with knowledge of marine-adjacent fastener requirements, hurricane bracing
- Both direct flatbed (R2000) and print-and-mount workflow capabilities — routing flexibility
- CNC router capability for dimensional fabrication and custom-shape work
- Multi-substrate capability (ACM, PVC, corrugated-polypropylene, acrylic) in one shop
- Bundling with other LFG work for commercial TI customers

## What's harder for us / limits [honblue_standard]

*(SME-review layer.)*

- Very large monument signs may require concrete subcontractor coordination
- Backlit / illuminated signage requires electrical subcontractor coordination
- Permit-required exterior building signage may require customer-side permit acquisition or HONBLUE permit support
- Very high-volume yard sign work competes against mainland online specialty printers on price

## Hawaii context [industry_standard + honblue_standard]

Flat-sign work in Hawaii has several distinctive characteristics:

- **Marine-adjacent durability**: coastal commercial signage shows accelerated UV fade and salt-driven hardware corrosion; mounting hardware spec matters
- **Hurricane-zone bracing**: large outdoor flat signs need wind-load engineering even when not strictly code-required
- **Tropical UV on graphic surface**: print degrades faster than substrate; multi-year exterior installations often see re-skin at 5-7 year mark
- **Volcanic soil for monument sign footings**: deeper or wider concrete footings; subcontractor expertise matters
- **Tourism economy retail and hospitality**: significant ongoing demand for storefront signage, restaurant identification, hotel branding
- **Construction pipeline**: active commercial and resort construction creates ongoing demand for jobsite, project identification, and final-build signage
- **Permit complexity**: some Hawaii jurisdictions (especially Waikiki, Lahaina-historic, certain neighborhoods) have stringent signage permit requirements

HONBLUE-specific Hawaii field observations and lifespan data to be documented.

## Common upsell / cross-sell [industry_standard]

Flat-sign work commonly extends to:

- **Multi-sign signage programs** — single sign expands to building-wide or facility-wide program
- **Dimensional letter additions** — premium installations often combine flat sign with dimensional letters
- **ADA signage requirements** — most commercial flat-sign projects also require ADA-compliant identification signage
- **Wayfinding systems** — institutional clients (hospitals, schools, large facilities) often expand from single signs to coordinated wayfinding
- **Refresh cycles** — re-skin programs for exterior graphic surface replacement at 5-7 year intervals
- **Brand campaign integration** — flat signs paired with vehicle wraps, wall graphics, window graphics in coordinated brand programs

## Buyer-facing FAQs [industry_standard + honblue_standard]

**Q: What substrate should I use for my sign?**

A: Depends on use context:

- **Permanent outdoor** (building ID, monument): ACM is the standard
- **Backlit/illuminated**: ACM back + acrylic face
- **Permanent interior**: PVC sheet (Sintra) is the standard
- **Short-term outdoor** (yard signs, construction): corrugated-polypropylene is the standard
- **Premium architectural interior**: cast acrylic with vinyl mount

**Q: How long will my flat sign last?**

A: Substrate-dependent:

- **ACM**: 10+ years substrate life; graphic surface 5-7 years in Hawaii outdoor; can be re-skinned
- **PVC sheet**: 10+ years indoor; 5-10 years outdoor with 10mm+ thickness
- **Coroplast**: 1-2 years outdoor; 5+ years indoor
- **Acrylic**: 10+ years; UV-resistant; non-yellowing for cast variant

**Q: Can my sign be illuminated/backlit?**

A: Yes — backlit signage uses acrylic illuminated face + ACM back + LED illumination. Requires electrical sub coordination at install. Backlit signs typically use channel letter or light box construction.

**Q: Do I need a permit?**

A: Depends on jurisdiction, sign size, and install location. Customer is typically responsible for permit acquisition; HONBLUE can provide documentation needed for permit applications. Some Hawaii jurisdictions have strict signage permits (Waikiki, historic districts).

**Q: How is permanent exterior signage refreshed?**

A: Re-skin — th                                                                                                                                                                                                    