---
id: channel-letters
display_name: Channel Letters (illuminated dimensional letter signage — face-lit, halo / reverse-lit, open-face)
product_type:
  parent: exterior_signage
  subtype: channel_letters

master_product: false
specialization_of:

# Production posture — fabrication outsourced; face / vinyl IS in-house
default_production_mode: outsourced
default_outsource_partners:
  - TBD-Hawaii-channel-letter-fab-SME-blocker

eligible_substrates:
  - id: 3m-ij63-translucent-vinyl
    tier: standard
    use_context: outdoor_permanent
    notes: "Face vinyl for face-lit letters (HONBLUE prints / cuts / applies)"
  - id: briteline-backlit-film
    tier: standard
    use_context: outdoor_permanent
    notes: "Alternate face film for face-lit letters"
  - id: 3m-ij180cv3
    tier: premium
    use_context: outdoor_permanent
    notes: "Trim cap + letter return vinyl wrap (specialty color match)"

size_constraints:
  max_unsemmed_in: 60 x roll-length
  seaming_required_above: 60_width
  max_practical_in: per letter cabinet — typical 6 in to 60 in letter height
  oversize_handling: "Per-letter fabrication; size driven by building façade + permit"

site_survey:
  requirement: yes
  conditions: "Site survey REQUIRED — façade material, electrical access, mounting method, permit jurisdiction, lighting study"

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: no
  pricing_implication: |
    Per-letter fabrication pricing — letter height + style (face-lit / halo / open-face) + LED quantity + power supply + UL listing + install (boom truck) + permit + electrical contractor.

source_type: industry_standard
confidence_score: 6
confidence_notes: |
  Authored in P8-3 as a Tier 2 outsourced product. Channel letters are a universal sign-shop
  product but require: cast / welded aluminum letter returns, LED module sourcing, power supply,
  UL listing, electrical contractor, boom-truck install. None of those are in-house at HONBLUE
  (LFG). Listed default_production_mode: outsourced so sales can quote even with fab outsourced.
  Distinct from dimensional-letters (which is interior/ADA flat dimensional letters in PVC /
  acrylic / aluminum, no electrical, no permit).
  GAPS pending SME enrichment:
  (1) Hawaii channel letter fabrication partner (mainland fab? Local fab — Sign Builders HI?
      Pacific Sign?)
  (2) Electrical contractor partnership for install + service
  (3) Hawaii UL listing path + AHJ jurisdictions (City & County of Honolulu permitting)
  (4) Lead time + cost markup vs. mainland fab
  (5) HONBLUE installer crew capability for outdoor electrical mount work
status: draft
last_verified: 2026-06-10
last_verified_by: Henry (P8-3 NEW — Tier 2 outsourced)

aliases:
  - channel letters
  - illuminated letters
  - face-lit channel letters
  - halo-lit channel letters
  - reverse-lit channel letters
  - open-face channel letters
  - lit business sign
  - storefront letters
  - building façade signage
  - exterior illuminated signage
  - LED channel letters
  - business name letters
  - logo channel letters

typical_use_contexts:
  - outdoor_permanent

not_suitable_for:
  - indoor_permanent
  - fleet
  - marine_adjacent

typical_buyers:
  - Property owner / property manager (commercial building façade)
  - Retail tenant (storefront identification)
  - Restaurant / hospitality operator (exterior brand presence)
  - Sign program manager (corporate brand standard rollouts)
  - Franchise operator (brand-spec sign installation)
  - Real estate developer (mixed-use signage program)
  - Architect / designer (façade signage specification)

typical_industries:
  - retail
  - hospitality
  - corporate
  - financial-services

appears_in_use_cases:
  - environment-refresh
  - brand-rollout

size_range:
  smallest: 6 in letter height
  largest: 60 in letter height
  most_common: 12-24 in letter height for retail storefront

typical_lead_time_band: 6-12 weeks (mainland fab + permit + electrical + install scheduling)
typical_price_band: high

certifications: []

division: lfg

typical_compositions:
  - name: Face-Lit Channel Letters (LED-illuminated front face)
    use_context: outdoor_permanent
    description: Aluminum-return letters with translucent acrylic / vinyl face + internal LED illumination. The workhorse illuminated channel letter — light projects forward through letter face. HONBLUE prints / cuts vinyl face overlays for brand-color match; aluminum fabrication + LED + power + electrical install outsourced.
    production_mode: outsourced
    outsource_partner: TBD-Hawaii-channel-letter-fab-SME-blocker
    substrates:
      - id: 3m-ij63-translucent-vinyl
        role: face_vinyl_overlay (HONBLUE-supplied for color match)
    workflows:
      - id: prepress-file-prep
        role: prepress (letter cut paths + color match)
    labor:
      - id: prepress-labor
        role: prepress
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: high_touch
    certifications: []

  - name: Halo / Reverse-Lit Channel Letters
    use_context: outdoor_permanent
    description: Letters mounted standoff from façade with LEDs facing BACK toward wall — creates halo glow behind letter silhouette. Premium aesthetic for high-end storefronts, financial services, hospitality. No face vinyl (letter face is solid metal); HONBLUE may supply trim cap material + brand-spec colors.
    production_mode: outsourced
    outsource_partner: TBD-Hawaii-channel-letter-fab-SME-blocker
    substrates: []
    workflows:
      - id: prepress-file-prep
        role: prepress (letter cut paths + brand spec)
    labor:
      - id: prepress-labor
        role: prepress
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: high_touch
    certifications: []

  - name: Open-Face Channel Letters (exposed neon / LED bulb)
    use_context: outdoor_permanent
    description: Letter return with NO front face — neon tubes or exposed LED bulbs face forward. Heritage / vintage aesthetic. Less common today but specialty work for nostalgic restaurant, retro retail, theatres. Outsourced fab.
    production_mode: outsourced
    outsource_partner: TBD-Hawaii-channel-letter-fab-SME-blocker
    substrates: []
    workflows:
      - id: prepress-file-prep
        role: prepress
    labor:
      - id: prepress-labor
        role: prepress
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: high_touch
    certifications: []

legal_implications:
  - electrical-permit-disclosure              # AHJ permit + UL listing required
  - facade-modification-clause                # building owner approval + structural review
  - hurricane-wind-rating-disclosure          # Hawaii hurricane code compliance
  - electrical-warranty-clause                # LED + power supply warranty separate from fab warranty
  - outsourced-fab-leadtime-clause            # mainland fab adds 4-8 weeks
---

# Channel Letters

Outsourced Tier 2 product. HONBLUE's in-house value is face vinyl print / cut / color match + design prep / brand specification. Aluminum letter fabrication, LED + power supply, UL listing, electrical contractor install — all outsourced to fab partner (TBD).

## When to use [industry_standard]

- Commercial building façade signage (retail, restaurant, hospitality, corporate)
- Brand-standard storefront identification programs
- Mixed-use real estate developments (multi-tenant signage)
- Hospitality property exterior brand presence (hotel name, restaurant name)

## When not to use [industry_standard]

- Interior signage (use `dimensional-letters` — flat, non-electrical)
- Generic exterior flat sign (use `flat-sign`)
- ADA / wayfinding (use `ada-signage` / `wayfinding-system`)

## HONBLUE production posture [honblue_standard]

**HONBLUE in-house scope:** face vinyl print + cut + color match, prepress design, brand specification.

**Outsourced scope:** aluminum letter return fab, LED + power supply, UL listing, electrical contractor install.

**SME blocker:** identify Hawaii channel letter fab partner. Options: mainland fab + freight (longer lead time, lower cost), local fab (Sign Builders HI? Pacific Sign?), or hybrid (mainland fab + local install).

## Notes and history

Authored 2026-06-10 in P8-3 as a Tier 2 outsourced product. Universal sign-shop product not previously in LFG catalog. Quoting capability requires sales to know who the fab partner is and what the markup + lead time looks like.

**Action items:**

1. Identify Hawaii channel letter fab partner
2. Document electrical contractor partnership
3. Capture Hawaii permit + UL listing workflow
4. Document lead time + cost markup for mainland-fab vs local-fab paths
