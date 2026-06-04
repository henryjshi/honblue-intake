---
id: yard-sign
display_name: Yard Sign (real estate / political / event / promotional Coroplast yard signage with H-wire stake)
product_type:
  parent: rigid_signs
  subtype: yard_sign

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: rigid-board-print

# Production posture (sub-batch 24)
default_production_mode: in_house
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: corrugated-polypropylene
    tier: budget
    use_context: outdoor_temporary
    notes: "Default; 4mm; standard yard sign"
  - id: foam-board
    tier: budget
    use_context: indoor_temporary
    notes: "Indoor variants only; not weather-rated"
  - id: pvc-sign-grade
    tier: standard
    use_context: outdoor_permanent
    notes: "Premium yard sign substrate; longer service"

size_constraints:
  max_unsemmed_in: 18 x 24 standard; 24 x 36 large; up to 48 x 96 custom
  seaming_required_above: 48_or_96
  max_practical_in: 48 x 96
  oversize_handling: "Above 48x96: scope it as flat-sign rather than yard-sign."

site_survey:
  requirement: never
  conditions: Standalone yard sign; no install scope from HONBLUE typically.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: no
  custom_substrate: limited
  pricing_implication: Standard sizes per-piece. Custom shape adds Zund setup. H-wire stake included.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Authored in P1-4A from the B5 `corrugated-polypropylene` substrate entry plus h-wire-stake
  hardware (placeholder pending stub — flagged for P3 hardware catalog).
  Previously buried as a single composition row inside `flat-sign` "Construction Site / Short-
  Term Yard Sign"; surfaced as a standalone product because the use case spectrum is much
  broader than construction signage and the customer base is distinct (real estate agents,
  political campaigns, event organizers, residential consumers).
  Confidence 8. Substrate ref (corrugated-polypropylene) resolves; h-wire-stake hardware is
  on the pending stub list for P3 hardware catalog drafting.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P1-4A NEW from B5 corrugated-polypropylene + H-wire stake)

aliases:
  - yard sign
  - lawn sign
  - lawn signage
  - real estate sign
  - real estate yard sign
  - for sale sign
  - for sale yard sign
  - open house yard sign
  - just listed sign
  - just sold sign
  - political sign
  - political yard sign
  - campaign sign
  - election sign
  - vote sign
  - garage sale sign
  - yard sale sign
  - estate sale sign
  - moving sale sign
  - lost pet sign
  - missing pet sign
  - event yard sign
  - promotional yard sign
  - sidewalk yard sign
  - bandit sign
  - H-stake sign
  - H-wire stake sign
  - Coroplast yard sign
  - corrugated plastic yard sign
  - custom yard sign
  # Customer-language aliases
  - graduation yard sign
  - birthday yard sign
  - announcement yard sign
  - residential yard sign

typical_use_contexts:
  - outdoor_event_short
  - outdoor_temporary
  - wayfinding

not_suitable_for:
  - indoor_permanent
  - outdoor_permanent     # 1-2 year max outdoor; not permanent signage
  - fleet
  - marine_adjacent
  - floor_traffic
  - regulated_ada

typical_buyers:
  - Real estate agent (open house + listing + just sold signage)
  - Political campaign manager (election cycle yard sign distribution)
  - Event organizer (event directional + identification)
  - Residential consumer (garage sale + yard sale + lost pet + announcement)
  - Small business owner (promotional + directional + grand opening)
  - Religious / community organization (event signage)
  - Education facility (graduation + event recognition)
  - Construction contractor (jobsite ID — overlap with barricade-graphic)

typical_industries:
  - retail
  - government       # political campaigns + civic events
  - nonprofit-education
  - financial-services  # real estate

appears_in_use_cases:
  - seasonal-retail-refresh
  - event-backdrop

size_range:
  smallest: small directional (12"x18" or 18"x24")
  largest: large promotional (24"x36" or 4'x4')
  most_common: 18"x24" standard yard sign

typical_lead_time_band: 1-3 business days standard; same-day rush for political / urgent
typical_price_band: low (high-volume category; pricing per unit)

certifications: []

division: lfg

typical_compositions:
  - name: Standard Real Estate Yard Sign (18"x24" with H-stake)
    use_context: outdoor_temporary
    description: Standard real estate open house / for sale / just sold / just listed yard sign. 4mm Coroplast 18"x24" with H-wire stake for ground insertion. Single-sided or double-sided print per customer preference. Common per-listing volume for real estate agent customer base.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: corrugated-polypropylene
        role: substrate (4mm Coroplast)
      # h-wire-stake hardware in pending stub list — flagged for P3 hardware catalog
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (single-sided or double-sided pass)
      - id: zund-contour-cut
        role: cut (to 18"x24" final size + grommet placement if needed)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (H-wire stake insertion when HONBLUE assembles)
    fulfillment:
      - id: will-call-oahu
    durability_expectation: short
    complexity: standard
    certifications: []

  - name: Political Campaign Yard Sign (volume run with H-stake)
    use_context: outdoor_event_short
    description: Political campaign yard sign — bulk production for election cycle distribution. 4mm Coroplast in candidate-specified size (most common 18"x24", some campaigns use 24"x36"). High-volume run; tight production turnaround per campaign milestone (primary / general / runoff). Multi-color print typical for candidate branding.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: corrugated-polypropylene
        role: substrate (4mm Coroplast)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (high-volume batch)
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (H-wire stake insertion + bulk pack)
    fulfillment:
      - id: will-call-oahu
      - id: neighbor-island-freight
        role: campaign distribution to multiple islands
    durability_expectation: short
    complexity: standard
    certifications: []

  - name: Event / Promotional Yard Sign (directional + identification)
    use_context: outdoor_event_short
    description: Event signage for festivals, charity runs, fundraisers, grand openings, garage sales. Single-pass print on 4mm Coroplast; H-stake for ground insertion or grommets for fence/tree mounting. Customer typically picks up bulk and self-distributes.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: corrugated-polypropylene
        role: substrate (4mm Coroplast — sometimes 6mm for larger sizes)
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

  - name: Premium Real Estate Sign (larger format / branded program)
    use_context: outdoor_temporary
    description: Premium real estate brand yard sign — 24"x36" or 4'x4' with brokerage brand standards. Common for premium luxury real estate brokerages with consistent brand identity across all listings. Sometimes paired with sign post (frame) instead of H-wire stake.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: corrugated-polypropylene
        role: substrate (6mm Coroplast preferred for larger format)
      - id: aluminum-composite-material
        role: alternative_substrate (3mm ACM for premium brokerage program — multi-year service life)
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
      - id: install-fulfillment-oahu
        role: when sign post / frame install included
    durability_expectation: medium
    complexity: standard
    certifications: []

# ===== Legal implications =====
legal_implications:
  - jurisdictional-yard-sign-code-clause        # Local jurisdictional code varies on yard sign placement / duration / size (especially political signage); customer-side compliance
  - political-signage-election-law-clause       # Political yard signs subject to election law: disclaimers, paid-for-by, distance from polling place — customer responsibility
  - sidewalk-public-right-of-way-clause         # Yard signs in public right-of-way may be removed by jurisdiction; placement is customer scope
  - real-estate-mls-brand-standards-clause      # Real estate brokerage brand standards may dictate sign specifications; customer-supplied art per brokerage spec
  - customer-art-ip-indemnification             # Customer-supplied content (campaign material / brokerage brand / event branding) requires IP indemnification
  - h-stake-placement-customer-deploy-clause    # H-wire stake placement is typically customer self-deploy; HONBLUE produces + assembles, customer installs in ground
  - short-term-outdoor-durability-disclosure    # 4mm Coroplast: 1-2 year outdoor max; ink-dependent
  - hawaii-trade-wind-yard-sign-clause          # Hawaii trade-wind exposure: H-stake placement depth matters; secondary anchor (zip-tie to fence) may be needed in high-wind areas

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Local production with 1-3 day turnaround (same-day rush for political / urgent). Mainland PSPs
      ship via freight with 5-10 day delivery — politically time-sensitive campaign work and real
      estate just-listed urgency don't tolerate freight lag. Hawaii election cycle + real estate
      market benefits materially from local fast turnaround.
  - axis: vs_local_competitor
    position: |
      Four-tier yard sign product range (standard real estate / political campaign volume / event-
      promotional / premium brokerage) covers full Hawaii yard-sign market. Coroplast 4mm + 6mm
      stocking + ACM premium alternative + H-stake hardware bundling.
  - axis: vs_diy_or_inhouse
    position: |
      Real estate / political customer needs include high-volume production runs + brand-standard
      compliance + reliable turnaround for time-sensitive events (open house weekend / election
      day). DIY shops can't match volume + turnaround + brand compliance integration.
---

# Yard Sign

## What it is [industry_standard]

Coroplast yard signage with H-wire stake (or sign post for premium variants) for outdoor short-term placement. Highest-volume LFG signage category — real estate agents, political campaigns, event organizers, and residential consumers all use yard signs at scale. 4mm Coroplast is the dominant substrate; 6mm for larger sizes; aluminum / ACM for premium long-life applications.

## Who buys this and why [industry_standard]

- **Real estate agents** — open house / for sale / just listed / just sold (high-volume per-listing)
- **Political campaign managers** — election cycle bulk distribution (volume + tight turnaround)
- **Event organizers** — festival / charity run / fundraiser / grand opening signage
- **Residential consumers** — garage sale / yard sale / lost pet / announcement / birthday / graduation
- **Small business owners** — promotional / directional / grand opening
- **Religious / community organizations** — event signage
- **Construction contractors** — jobsite ID (overlap with `barricade-graphic`)

## Composition decision logic [industry_standard]

**Question 1: What's the use case?**
- Real estate listing → Standard Real Estate Yard Sign composition
- Political campaign → Political Campaign Yard Sign composition (volume + tight turnaround)
- Event / promotional → Event / Promotional Yard Sign composition
- Premium brokerage brand → Premium Real Estate Sign composition

**Question 2: What's the duration?**
- Single weekend (open house, garage sale) → 4mm Coroplast standard
- Election cycle (months) → 4mm Coroplast standard
- Multi-year brokerage brand → 6mm Coroplast OR ACM premium

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE Coroplast 4mm + 6mm stocking quantities: TBD
- HONBLUE H-wire stake stocking + bundling vs sold separately: TBD
- HONBLUE political campaign volume capacity per election cycle: TBD
- HONBLUE real estate brokerage relationships + brand-standard production programs: TBD
- Hawaii political cycle timing + production capacity planning: TBD

## Related entries

- Substrates:
  - `corrugated-polypropylene` — primary substrate (4mm typical, 6mm for larger)
  - `aluminum-composite-material` — premium long-life alternative
- H-wire stake hardware — flagged for P3 hardware catalog
- Workflows:
  - `prepress-file-prep`, `flatbed-print-hp-r2000`, `zund-contour-cut`
- Related products:
  - `flat-sign` — adjacent rigid sign category
  - `a-frame-sign` — adjacent outdoor short-term signage
  - `barricade-graphic` — adjacent construction signage

## Notes and history

Authored 2026-05-29 in P1-4A from B5 corrugated-polypropylene substrate. Surfaced as standalone product after Henry's audit — buyer + intake pattern + use case spectrum (real estate, political, event, residential, small business) is materially broader than the single composition row inside `flat-sign` had captured.

**Action items:**

1. Stan: confirm Coroplast 4mm + 6mm stocking + H-wire stake inventory + bundle pricing
2. Sales: document real estate brokerage relationships + political campaign capacity planning
3. Install Lead: document Hawaii trade-wind H-stake placement guidance for customer self-deploy
4. Marketing: residential consumer customer-intake channel (online order + drop ship for garage sale / event / yard sign work)
