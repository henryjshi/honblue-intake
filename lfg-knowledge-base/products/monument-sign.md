---
id: monument-sign
display_name: Monument Sign (freestanding masonry / aluminum-base permanent property entrance sign)
product_type:
  parent: exterior_signage
  subtype: monument_sign

master_product: false
specialization_of:

# Production posture — masonry / structure outsourced; sign face is in-house
default_production_mode: outsourced
default_outsource_partners:
  - TBD-Hawaii-masonry-monument-fab-SME-blocker

eligible_substrates:
  - id: aluminum-composite-material
    tier: standard
    use_context: outdoor_permanent
    notes: "ACM face panel — copy + branding (HONBLUE-supplied)"
  - id: 3m-ij180cv3
    tier: standard
    use_context: outdoor_permanent
    notes: "Vehicle-grade cast vinyl for ACM face wrap"
  - id: dimensional-letters
    tier: premium
    use_context: outdoor_permanent
    notes: "Cast or CNC-routed dimensional letters for premium monument tier"
  - id: 3m-8993-scotchgard-anti-graffiti
    tier: specialty
    use_context: outdoor_permanent
    notes: "Anti-graffiti overlam in high-vandalism property locations"

size_constraints:
  max_unsemmed_in: 60 x roll-length
  seaming_required_above: 60_width
  max_practical_in: typical 4 ft x 8 ft to 8 ft x 16 ft monument face
  oversize_handling: "Multi-panel ACM seamed at panel joins per fab spec"

site_survey:
  requirement: yes
  conditions: "Site survey REQUIRED — foundation soil + grade, property setback compliance, sight-line study, permit jurisdiction, utility locate (call-before-dig), lighting load if illuminated"

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: yes
  pricing_implication: |
    Foundation + masonry / aluminum-base structure dominate cost. Sign face print + dimensional letters are smaller line items.

source_type: industry_standard
confidence_score: 6
confidence_notes: |
  Authored in P8-3 as a Tier 2 outsourced product. Monument signs require foundation
  pour, masonry or aluminum base structure, sometimes integral lighting + power, permit
  process. HONBLUE LFG scope is the SIGN FACE (ACM panel + dimensional letters +
  graphics). Foundation + masonry + electrical outsourced.
  Common for: business park entrances, school entries, hospital entries, church entries,
  hotel + resort property entrances, HOA + master-planned community entrances, monument-
  style real-estate-development markers.
  GAPS pending SME enrichment:
  (1) Hawaii masonry monument fab partner (likely local — Sign Builders HI? Pacific Sign?
      Masonry-only sub?)
  (2) Foundation / civil engineering partner
  (3) Permit + setback workflow per AHJ jurisdiction
  (4) Lead time + cost ranges by tier (basic ACM-face vs premium dim-letter + lit)
status: draft
last_verified: 2026-06-10
last_verified_by: Henry (P8-3 NEW — Tier 2 outsourced)

aliases:
  - monument sign
  - entrance monument
  - property entrance sign
  - business park monument
  - school monument
  - hospital monument
  - church monument
  - hotel monument
  - resort entrance sign
  - subdivision entrance sign
  - HOA monument
  - freestanding entrance sign
  - low-profile entrance sign
  - masonry sign
  - stone-base sign

typical_use_contexts:
  - outdoor_permanent

not_suitable_for:
  - indoor_permanent
  - fleet
  - marine_adjacent

typical_buyers:
  - Property owner / developer (business park, mixed-use development)
  - School / district facilities manager
  - Hospital / medical campus facilities
  - Church / religious institution facilities
  - Hotel / resort GM (property entrance brand presentation)
  - HOA / master-planned community manager
  - Real estate developer (subdivision entrance marker)
  - Architect / landscape architect (entrance design)

typical_industries:
  - corporate
  - nonprofit-education
  - healthcare
  - hospitality
  - government

appears_in_use_cases:
  - hotel-resort-refresh
  - campus-wayfinding-refresh

size_range:
  smallest: 4 ft wide x 4 ft tall (single-name small property monument)
  largest: 16 ft wide x 8 ft tall (major property entrance)
  most_common: 6-8 ft wide x 4-6 ft tall

typical_lead_time_band: 10-16 weeks (foundation + masonry + permit + fab + install scheduling)
typical_price_band: high

certifications: []

division: lfg

typical_compositions:
  - name: Standard Masonry-Base Monument Sign
    use_context: outdoor_permanent
    description: Standard property entrance monument — masonry / stone / brick base + ACM face panel with vinyl print or dimensional letters. Foundation + masonry by outsourced partner; HONBLUE supplies face panel.
    production_mode: outsourced
    outsource_partner: TBD-Hawaii-masonry-monument-fab-SME-blocker
    substrates:
      - id: aluminum-composite-material
        role: face_panel (HONBLUE-supplied)
      - id: 3m-ij180cv3
        role: face_wrap_vinyl (vinyl on ACM)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: high_touch
    certifications: []

  - name: Premium Dimensional Letter Monument
    use_context: outdoor_permanent
    description: Premium monument with cast or CNC-routed dimensional letters mounted to ACM face — no vinyl. Stone or upgraded masonry base. Used for prestigious property entries (resorts, hospitals, executive office parks, churches). May include integral landscape lighting.
    production_mode: outsourced
    outsource_partner: TBD-Hawaii-masonry-monument-fab-SME-blocker
    substrates:
      - id: aluminum-composite-material
        role: face_panel
    workflows:
      - id: prepress-file-prep
        role: prepress (letter cut paths)
      - id: cnc-router-fabricate
        role: fabricate (HONBLUE dim letters on acrylic / PVC / aluminum)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: high_touch
    certifications: []

legal_implications:
  - foundation-civil-disclosure
  - property-setback-permit-disclosure
  - utility-locate-clause
  - hurricane-wind-rating-disclosure
  - landscape-architect-coordination-clause
  - outsourced-fab-leadtime-clause
---

# Monument Sign

Outsourced Tier 2 product. HONBLUE supplies the FACE panel (ACM + vinyl print and/or dimensional letters). Foundation, masonry, electrical (if illuminated), and install are outsourced to fab partner (TBD).

## When to use [industry_standard]

- Business park / office park property entrance
- School / university entry signage
- Hospital / medical campus entry
- Church / religious institution entry
- Hotel + resort property entrance
- HOA + master-planned community entry markers
- Subdivision entrance markers
- Civic / municipal building entrances

## HONBLUE production posture [honblue_standard]

**HONBLUE in-house scope:** ACM face panel print / wrap, dimensional letter fab (acrylic / PVC / aluminum), brand color match, prepress.

**Outsourced scope:** foundation civil engineering, masonry / stone base, structural anchoring, electrical (if illuminated), install.

## Notes and history

Authored 2026-06-10 in P8-3 as a Tier 2 outsourced product. Property-entry signage is a universal sign shop product not previously in LFG catalog. Quoting requires sales to know fab partner + masonry partner + lead time + cost markup.

**Action items:**

1. Identify Hawaii masonry monument fab partner
2. Document foundation / civil engineering partnership
3. Capture permit + setback workflow per AHJ jurisdiction (City & County of Honolulu, Maui County, etc.)
4. Document lead time + cost ranges by tier
