---
id: wayfinding-system
display_name: Wayfinding System (coordinated multi-sign wayfinding programs — Vista System partner)
product_type:
  parent: ada_and_wayfinding
  subtype: wayfinding_system

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: hybrid
default_outsource_partners:
  - vista_system

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: aluminum-sheet
    tier: premium
    use_context: indoor_permanent
    notes: "Vista System curved aluminum profile; standard for partner program"
  - id: acrylic-flat-panel
    tier: standard
    use_context: indoor_permanent
    notes: "Insert face material; replaceable"
  - id: pvc-sign-grade
    tier: standard
    use_context: indoor_permanent
    notes: "Budget insert face"
  - id: acm-flat-panel
    tier: premium
    use_context: outdoor_permanent
    notes: "Exterior wayfinding panel"

size_constraints:
  max_unsemmed_in: Per-Vista-System-spec; standard insert sizes
  seaming_required_above: system_panel_size
  max_practical_in: Multi-building campus unlimited (composed signs)
  oversize_handling: |
    Vista System modular: each panel within system limits; full campus is many panels.

site_survey:
  requirement: always
  conditions: |
    Multi-building campus or any wayfinding program requires site visit for layout, mounting, ADA-flow integration.

customization_scope:
  custom_size: limited
  custom_shape: limited
  custom_finish: yes
  custom_substrate: limited
  pricing_implication: |
    Vista System dictates hardware. Custom artwork / typography / brand integration on inserts. Per-sign pricing aggregates across program.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from industry-standard wayfinding system practice, Vista System product
  documentation (vistasystem.com — modular curved profile wayfinding system; HONBLUE is a
  Vista System Partner per Henry confirmation), and the wayfinding_system subtype already
  existing in the application_type vocabulary.
  HONBLUE Vista System partnership is a strategic capability — Vista is a globally
  recognized modular wayfinding system used in healthcare, education, hospitality, commercial,
  government environments. Partnership provides:
  - Vista product catalog access with partner discounts
  - Training and support
  - Sample kits and planning support
  - Authorized fabrication/install status
  Composition refs largely resolve to existing entries; the Vista System hardware itself
  doesn't have a substrate entry — Vista components are purchased turnkey from Vista with
  HONBLUE producing the printed sign faces and providing install.
  GAPS that need verification:
  (1) HONBLUE Vista System partner level and certification details
  (2) HONBLUE Vista product family stocking (Modular Curved Frame Technology is the flagship)
  (3) HONBLUE typical wayfinding project profile (healthcare? hospitality? institutional?)
  (4) HONBLUE wayfinding-design service depth (design + fabricate + install vs. fabricate-only)
  (5) Whether HONBLUE has a Vista-certified wayfinding designer on staff
  RECOMMEND: Henry / sales lead (as Vista partnership owner) + Dave + install lead.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (Phase 1A draft from Vista System documentation + HONBLUE partnership status)

aliases:
  - wayfinding signage
  - wayfinding program
  - directional signage system
  - wayfinding system
  - building directory
  - room identification system
  - Vista wayfinding
  - Vista System signs
  - modular wayfinding
  - architectural wayfinding

typical_use_contexts:
  - indoor_permanent
  - outdoor_permanent
  - wayfinding
  - regulated_ada

typical_buyers:
  - Facilities manager (institutional and commercial wayfinding programs)
  - Architect (TI projects with wayfinding spec)
  - Interior designer (commercial / hospitality interiors with wayfinding integration)
  - Healthcare facility manager (hospital wayfinding programs)
  - Property manager / building owner (commercial building directories and wayfinding)
  - Education facility manager (university campus wayfinding)
  - Hospitality general manager (resort / hotel property wayfinding)
  - Government / municipal facilities manager (public building wayfinding)

typical_industries:
  - aec
  - hospitality
  - healthcare
  - government
  - nonprofit-education
  - corporate
  - financial-services

appears_in_use_cases:
  - sales-center-buildout
  - construction-launch-package
  - closeout-signage-package
  - environment-refresh
  - brand-rollout
  - fundraiser-event-package

typical_industries_notes:
  - Healthcare (hospitals, clinics, medical complexes — heaviest wayfinding demand)
  - Hospitality (resort properties, large hotels with multi-building campuses)
  - Education (university campuses, school districts)
  - Commercial real estate (multi-tenant office buildings)
  - Government / municipal
  - Cultural / institutional (museums, libraries, civic buildings)
  - Tourism (visitor centers, destination wayfinding)
  - Transportation hubs (airports, transit stations)

size_range:
  smallest: small building directory + few directional signs (5-10 signs)
  largest: full-campus wayfinding program (200-1000+ signs across hospital, university, or resort campus)

typical_lead_time_band: 4-8 weeks standard; 8-16 weeks for large multi-building programs with Vista system order
typical_price_band: high

certifications:
  - ada_compliant (most wayfinding includes ADA tactile signage as integrated component)
  - class_a_fire (interior code compliance)

division: lfg

typical_compositions:
  - name: Standard Vista System Modular Wayfinding Program (Vista Partner composition)
    use_context: indoor_permanent
    description: Vista System modular wayfinding signage — curved aluminum profile frames with interchangeable insert system. Includes wall-mounted directional signs, room identification, directories, projecting flag signs, double-sided pylons. HONBLUE supplies Vista hardware and produces printed inserts. Designed for changeability — inserts swap when room functions change.
    production_mode: hybrid                          # Vista hardware turnkey from Vista; HONBLUE produces inserts + installs
    outsource_partner: vista_system                  # Vista System for frame hardware
    substrates:
      # Vista frame hardware is purchased turnkey; insert substrate varies
      - id: acrylic-flat-panel
        role: insert_face (1/8 inch clear or color acrylic for insert faces — Vista standard)
      - id: 3m-ij40
        role: insert_print_film (printed vinyl mounted to acrylic OR direct printed)
    workflows:
      - id: prepress-file-prep
        role: prepress (specialty wayfinding design — code-compliant typography, ADA integration, sign-mapping across building)
      - id: flatbed-print-hp-r2000
        role: print (direct print on acrylic inserts) OR
      - id: latex-print-hp-latex
        role: print (when vinyl mounted to acrylic)
      - id: ada-tactile-fabrication
        role: fabricate (for ADA-required room identification within wayfinding)
    labor:
      - id: prepress-labor
        role: prepress
      - id: press-operator-labor
        role: print
      - id: finishing-labor
        role: finishing (insert assembly into Vista frames)
      - id: rigid-sign-install
        role: install (Vista frame mounting; coordinated multi-sign install)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: permanent
    complexity: custom
    certifications:
      - ada_compliant
      - class_a_fire

  - name: Healthcare Hospital Wayfinding Program (multi-building campus)
    use_context: indoor_permanent
    description: Hospital wayfinding program at scale — patient-facing wayfinding across multiple buildings, ADA-integrated room identification throughout, color-coded directional system, emergency wayfinding compliance. Often Vista System for the directional/identification frames; custom fabrication for emergency / regulatory wayfinding components.
    production_mode: hybrid
    outsource_partner: vista_system
    substrates:
      - id: acrylic-flat-panel
        role: vista_inserts
      - id: acm-flat-panel
        role: directory_panels (larger building directories often ACM)
      - id: pvc-sign-grade
        role: ada_signage_substrate (room identification)
    workflows:
      - id: prepress-file-prep
        role: prepress (multi-building sign mapping, color coding, ADA integration)
      - id: flatbed-print-hp-r2000
        role: print
      - id: cnc-router-fabricate
        role: fabricate
      - id: ada-tactile-fabrication
        role: fabricate (ADA components throughout)
    labor:
      - id: prepress-labor
        role: prepress
      - id: press-operator-labor
        role: print
      - id: finishing-labor
        role: finishing
      - id: rigid-sign-install
        role: install (multi-day install with compliance verification per sign)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: permanent
    complexity: high_touch
    certifications:
      - ada_compliant
      - class_a_fire

  - name: Hospitality Resort Wayfinding Program
    use_context: indoor_permanent
    description: Resort or hotel property wayfinding — guest-facing directional system across hotel public areas, restaurants, amenities, conference facilities. Premium aesthetic integrated with property design. Vista System or custom fabrication depending on brand standards. Multi-property hospitality groups often standardize across properties.
    production_mode: hybrid
    outsource_partner: vista_system
    substrates:
      - id: acrylic-flat-panel
        role: vista_inserts
      - id: acm-flat-panel
        role: premium_panels (brushed Dibond common for hospitality)
      - id: 3m-di-noc
        role: architectural_finish (woodgrain or metal DI-NOC integration with brand)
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
      - id: press-operator-labor
        role: print
      - id: finishing-labor
        role: finishing
      - id: rigid-sign-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: permanent
    complexity: high_touch
    certifications:
      - ada_compliant
      - class_a_fire

  - name: Commercial Office / TI Wayfinding (small-to-mid scale)
    use_context: indoor_permanent
    description: Standard commercial office wayfinding for TI projects — floor directories, room identification, directional signage. Often Vista System modular for adaptability (offices change tenants and functions frequently). Smaller program scope than healthcare or hospitality.
    production_mode: hybrid
    outsource_partner: vista_system
    substrates:
      - id: acrylic-flat-panel
        role: vista_inserts
      - id: pvc-sign-grade
        role: ada_signage
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print
      - id: ada-tactile-fabrication
        role: fabricate
    labor:
      - id: prepress-labor
        role: prepress
      - id: press-operator-labor
        role: print
      - id: finishing-labor
        role: finishing
      - id: rigid-sign-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications:
      - ada_compliant

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications:
  - vista-partner-warranty-clause               # HONBLUE is Vista System Partner; Vista System product warranty applies; HONBLUE-fabricated graphic insert warranty separate
  - ada-compliance-disclaimer                   # Wayfinding programs typically include ADA-compliant signs; jurisdictional code path (federal ADA + Title 24 if applicable) verified per project
  - multi-building-coordination-clause          # Healthcare campus / hospitality resort programs: per-building coordination scope documented
  - insert-swap-customer-update-clause          # Vista System modular inserts: customer can swap inserts when content changes; HONBLUE provides replacement inserts on demand
  - jurisdictional-code-clause                  # Local jurisdictional wayfinding code (where applicable to public facilities)
  - color-coding-spec-clause                    # Healthcare / institutional color-coding programs: brand-spec adherence per project
  - replacement-program-clause                  # Multi-year wayfinding programs typically include scheduled refresh + replacement provisions
  - mounting-substrate-coordination-clause      # Wayfinding mounting depends on wall substrate (drywall / concrete / brick); anchor selection per substrate
  - permit-responsibility-clause                # Exterior wayfinding may require permits per jurisdiction

# ===== Value propositions =====
# Sales/marketing-facing competitive position. Populated by sales lead / marketing during SME review.
# Standard axes: vs_mainland_psp / vs_local_competitor / vs_diy_or_inhouse
value_props:
  - axis: vs_mainland_psp
    position: |
      Vista System Partner status — HONBLUE is authorized Vista System Partner per Henry. Mainland PSPs
      typically don't carry the Vista partnership. Local production + multi-building coordination for
      Hawaii healthcare campus / hospitality resort / commercial office programs.
  - axis: vs_local_competitor
    position: |
      Vista System modular curved-profile capability beyond standard flat-sign wayfinding. Four-tier
      wayfinding program range (Vista modular standard / Healthcare hospital / Hospitality resort /
      Commercial office TI) covers full institutional + commercial wayfinding spectrum. ADA-compliant
      tactile + Braille integration in wayfinding programs.
  - axis: vs_diy_or_inhouse
    position: |
      Wayfinding programs are coordinated multi-sign systems + ADA compliance + color-coding spec +
      multi-building coordination. DIY / single-sign shops can't deliver the coordinated multi-sign
      program scope; HONBLUE handles design + fabrication + install + scheduled refresh as integrated
      multi-year program.
---

# Wayfinding System (coordinated multi-sign wayfinding programs — Vista System partner)

## What it is [industry_standard]

A coordinated multi-sign wayfinding program for a building, campus, or property — directional signage, room identification, building directories, projecting flag signs, double-sided pylons, suspended signs. Wayfinding is distinguished from flat-sign and ADA-signage applications by SCALE and COORDINATION: a wayfinding program plans the sign system holistically across a property rather than producing individual signs.

HONBLUE is a Vista System Partner — Vista System is a globally recognized modular wayfinding system with curved aluminum profile frames and interchangeable insert technology. Partnership provides access to Vista's product catalog, partner pricing, training, and authorized fabrication/install status. Vista is widely used in healthcare, education, hospitality, commercial, and government environments where adaptable, professional wayfinding matters.

## Who buys this and why [industry_standard]

Wayfinding system buyers want coordinated multi-sign programs:

- **Healthcare facility managers** — hospitals and clinics have heaviest wayfinding demand; patient-facing directional, room identification at scale, ADA-compliance throughout
- **Architects and interior designers** — TI projects with wayfinding spec; often specify Vista by name in construction documents
- **Hospitality general managers** — resort and hotel properties with multi-building campuses
- **Education facility managers** — university campuses, school districts
- **Property managers** — multi-tenant commercial buildings
- **Government / municipal facilities** — public buildings with public-facing wayfinding
- **Cultural institutions** — museums, libraries with visitor wayfinding
- **Transportation hubs** — airports, transit stations

The buyer's job-to-be-done:

- "Our hospital needs full-building wayfinding meeting ADA and code" → Healthcare Hospital Wayfinding Program
- "Hotel renovation includes new wayfinding integrated with brand" → Hospitality Resort Wayfinding Program
- "Office building TI needs floor directories and room ID" → Commercial Office / TI composition
- "We want adaptable wayfinding that changes when our facility changes" → Vista System Modular composition (insert swap-out enables change)

## Use contexts [industry_standard]

Three primary use contexts:

1. **`indoor_permanent`** — most wayfinding is indoor permanent; Vista System and architectural wayfinding
2. **`outdoor_permanent`** — exterior wayfinding (campus directional, property identification)
3. **`wayfinding`** — primary use context per its name
4. **`regulated_ada`** — wayfinding programs almost always include ADA-compliant components; the program must satisfy code throughout

## Composition decision logic [industry_standard + honblue_standard]

Wayfinding system decision logic driven by program scale + customer industry + adaptability requirement:

**Question 1: What's the program scale?**

- Small (5-20 signs, single building) → Commercial Office / TI composition
- Medium (20-100 signs, multi-floor or small campus) → Standard Vista System composition
- Large (100+ signs, multi-building campus) → Healthcare Hospital or Hospitality Resort composition

**Question 2: What's the industry context?**

- Healthcare (hospital, clinic) → Healthcare Hospital Wayfinding Program composition with ADA throughout, color-coding system, emergency wayfinding integration
- Hospitality (resort, hotel) → Hospitality Resort Wayfinding Program with brand aesthetic integration
- Commercial / office → Commercial Office / TI composition with adaptability focus
- Mixed-use / institutional → Standard Vista System composition

**Question 3: Adaptability requirement?**

- High (rooms change function, tenants change) → Vista System modular (insert swap-out is the value prop)
- Low (permanent installation, infrequent change) → may use standard ACM/PVC fabrication instead of Vista
- Premium brand-specific aesthetic → custom fabrication may dominate over Vista modular

**Vista vs. custom fabrication:**

- Vista System: faster install, easier change-out, adaptable, vendor-supported, partner-discounted; aesthetic is Vista's curved profile (recognizable; may not match all brand specs)
- Custom fabrication: fully brand-controlled aesthetic; less adaptable; longer lead time

HONBLUE's Vista partnership creates positioning advantage for the Vista-spec'd healthcare and hospitality segments where Vista is the established standard.

## What HONBLUE does well on this [honblue_standard]

*(SME-review layer — Henry, sales lead, Dave, install lead.)*

HONBLUE differentiators:

- **Vista System Partner status** — strategic capability for wayfinding sales; partnership provides discounts and training
- 3M + UASG + PDAA install certifications (covers floors, walls, textured walls per UASG cert which is relevant to wayfinding)
- ADA fabrication capability (Accent Signage + Johnson Plastics Plus supply chain) — wayfinding programs need ADA throughout
- Hawaii-local install with multi-day program management capability
- Same-vendor benefit for full TI projects (wayfinding + flat signs + dimensional letters + wall graphics for the same customer)
- Active Hawaii hospitality + healthcare market drives steady wayfinding demand

## What's harder for us / limits [honblue_standard]

*(SME-review layer.)*

- Vista product orders ship from mainland (or Vista warehouse); inter-island freight delays vs. on-island stock
- Very large multi-building hospital wayfinding programs are major project-management lifts (sign mapping, install sequencing, code-compliance documentation per sign)
- Premium custom-fabrication wayfinding (when customer rejects Vista aesthetic) requires meaningful fabrication time
- Mainland wayfinding consultancies sometimes spec wayfinding programs that come bundled with mainland fabricator; HONBLUE positioning needs Vista partnership + Hawaii install to win these

## Hawaii context [industry_standard + honblue_standard]

Hawaii-specific wayfinding considerations:

- **Bilingual / Hawaiian language** — DLNR parks, DOE schools, DOT highway signage have bilingual requirements (English / Hawaiian with proper diacritics: kahakō, ʻokina). Specific prepress requirements for proper Hawaiian typography. Hospitality and tourism wayfinding sometimes includes Hawaiian, Japanese, Chinese for international visitors.
- **Active healthcare construction** — Queen's, Straub, Kaiser, Kapiolani, Castle, Wahiawa General all have ongoing facility programs creating wayfinding demand
- **Active hospitality** — resort renovation, new hotel construction, Hawaiian Airlines hub
- **Military and federal** — Pearl Harbor, Hickam, Tripler Army Medical Center wayfinding (potentially security_cleared install scope)
- **Cultural / interpretive sites** — National Parks (Volcanoes, Haleakala, Pearl Harbor Memorial), state parks need interpretive wayfinding
- **Multi-island multi-property programs** — hospitality groups (Outrigger, Aulani, Four Seasons, Marriott) with properties across islands

## Common upsell / cross-sell

- **Adjacent applications in same TI project** — wayfinding programs almost always include ADA signage; often include flat signs (building identification), dimensional letters (premium architectural), wall graphics (interior brand environment)
- **Multi-property programs** — hospitality groups standardize wayfinding across Hawaii properties
- **Refresh cycles** — wayfinding refreshes during major renovation cycles (every 7-12 years for hospitality, 10-15 years for healthcare, 5-10 for commercial office)
- **Vista insert swap-outs** — when functions change, customer needs new inserts; recurring smaller revenue from same customers

## Buyer-facing FAQs

**Q: What's the difference between Vista System and custom fabrication?**

A: Vista System is a vendor-supplied modular signage system with curved aluminum profile frames and changeable inserts. Custom fabrication produces unique signage to your brand's exact specifications. Vista is faster, more adaptable (inserts swap), and lower cost; custom is fully brand-controlled and unique.

**Q: Do you handle the wayfinding design or just fabrication?**

A: HONBLUE's depth in wayfinding design varies by project — we can produce from architect-supplied design documents, OR coordinate with you and your designer on the program design. Vista partnership provides design support resources.

**Q: How does ADA fit into wayfinding?**

A: Wayfinding programs almost always include ADA tactile / Braille components for room identification. ADA is integrated throughout the program — restroom signs, room IDs, accessibility wayfinding all ca