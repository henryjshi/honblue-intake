---
id: interpretive-panel
display_name: Interpretive Panel (museum-grade exhibit panel / cultural center display / parks interpretive signage)
product_type:
  parent: interior_signage
  subtype: interpretive_panel

# Master / specialization
master_product: false
specialization_of:

# Production posture
default_production_mode: in_house
default_outsource_partners: []

# Product intake fields
eligible_substrates:
  - id: 3m-ij40
    tier: standard
    use_context: indoor_permanent
    notes: "Standard print film for exhibit panel face"
  - id: artist-photo-paper
    tier: premium
    use_context: indoor_permanent
    notes: "Photo paper for image-led panels (historical photos, art reproduction)"
  - id: 3m-8915-ultra-matte-lam
    tier: premium
    use_context: indoor_permanent
    notes: "Ultra-matte overlaminate — museum-grade low-glare finish (critical for spotlit exhibit lighting)"
  - id: 3m-8520-laminate
    tier: standard
    use_context: indoor_permanent
    notes: "Matte lam alternate — second tier below 8915"
  - id: tango-sbs-coated-board
    tier: budget
    use_context: indoor_permanent
    notes: "Replaceable name cards / labels / object IDs — common companion to permanent exhibit panels"
  - id: psa-velvet-polycarbonate
    tier: specialty
    use_context: indoor_permanent
    notes: "Premium tactile surface for donor recognition / sponsor wall / ADA-adjacent interpretive plaques"
  - id: aluminum-composite-material
    tier: standard
    use_context: indoor_permanent
    notes: "Rigid substrate for mounted panel (3mm ACM common for exhibit panel backing)"
  - id: acrylic-flat-panel
    tier: premium
    use_context: indoor_permanent
    notes: "Acrylic face-mount for premium image panels"

size_constraints:
  max_unsemmed_in: 60 x roll-length
  seaming_required_above: 60_width
  max_practical_in: 240 x 1000
  oversize_handling: |
    Most exhibit panels are 24"x36" to 48"x96" — well within roll capacity. Multi-panel exhibit walls handled via panel sequence + spacing, not seaming.

site_survey:
  requirement: conditional
  conditions: |
    Required for permanent exhibit installations, donor walls, multi-panel programs. Not required for replaceable card / single panel work.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: yes
  pricing_implication: |
    Premium tier — museum-grade finish + low-glare lam + tactile surfaces + replaceable content. Per-panel pricing typical. Multi-panel exhibit programs price on volume + content management overhead.

source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Authored in P8-2 from P-Taxo Step 4 substrate enablement. Interpretive panel is forked
  from generic wall-graphic / wall-art-poster-print because the customer journey is
  distinct: museums, cultural centers, parks, visitor centers, and donor programs frame
  the conversation around content + scholarship + replaceability + museum lighting,
  not generic wall decor.
  The substrate stack is purpose-fit: 3M 8915 ultra-matte lam (low-glare for spotlit
  exhibits), Tango SBS coated board (replaceable name cards), PSA velvet polycarbonate
  (premium donor-recognition tactile finish).
  Hawaii cultural institution fit: Bishop Museum, Iolani Palace, Mission Houses, USS
  Arizona, Honolulu Museum of Art, Maui Arts & Cultural Center, plus DLNR park
  interpretive programs.
  GAPS pending SME enrichment:
  (1) HONBLUE existing cultural / museum / parks customer roster
  (2) Hawaii museum lighting standards (curators have specific spec)
  (3) Donor wall content management workflow (engraved name plates vs printed cards)
  (4) Multi-language interpretive panel workflow (English + Hawaiian + Japanese common)
  (5) Permanent vs temporary exhibit panel design conventions
  (6) Object label + caption + main panel hierarchy (museum convention)
  (7) ADA + low-vision interpretive panel design (tactile maps, audio QR codes, large-print)

status: draft
last_verified: 2026-06-10
last_verified_by: Henry (P8-2 NEW — museum / cultural / parks interpretive product)

aliases:
  - interpretive panel
  - exhibit panel
  - museum panel
  - exhibit graphic
  - museum graphic
  - cultural center display
  - visitor center panel
  - educational panel
  - historical marker (interior)
  - donor recognition panel
  - donor plaque
  - sponsor wall panel
  - tactile interpretive panel
  - object label
  - exhibit caption
  - interpretive signage
  - park interpretive panel
  - trail interpretive sign (interior)
  - low-glare exhibit graphic
  - museum-grade graphic

typical_use_contexts:
  - indoor_permanent
  - wayfinding

not_suitable_for:
  - outdoor_temporary
  - fleet
  - marine_adjacent
  - floor_traffic

typical_buyers:
  - Museum curator / exhibit designer (permanent + temporary exhibits)
  - Cultural center manager (Hawaiian cultural institutions, ethnic heritage centers)
  - State / county parks manager (interpretive programs at trail heads, lookouts, historic sites)
  - Visitor center / national park interpretive lead
  - Nonprofit development director (donor wall + recognition program)
  - Architect / TI designer specifying donor wall in lobby
  - University museum / gallery director
  - Historic preservation society (interpretive signage at heritage properties)
  - Aquarium / zoo exhibit designer
  - Hospital chaplaincy / spiritual care (memorial wall programs)

typical_industries:
  - nonprofit-education
  - government
  - hospitality

appears_in_use_cases:
  - cultural-center-exhibit-refresh
  - park-trail-interpretive
  - donor-recognition-wall

size_range:
  smallest: object label / caption (4"x6" to 6"x8")
  largest: main exhibit panel (48"x96" or larger)
  most_common: 18"x24" caption panel + 24"x36" object panel + 36"x48" main interpretive panel + replaceable 4"x6" object labels

typical_lead_time_band: 3-6 weeks (museum-grade finish + curatorial review cycle + multi-panel content)
typical_price_band: high

certifications: []

division: lfg

typical_compositions:
  - name: Standard Museum Interpretive Panel (low-glare, ACM-backed)
    use_context: indoor_permanent
    description: Standard museum-grade exhibit panel — printed face mounted to ACM substrate with ultra-matte overlaminate for low-glare under spotlit exhibit lighting. The workhorse composition for permanent exhibit installations. 24"x36" to 48"x96" common.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij40
        role: print_film
      - id: 3m-8915-ultra-matte-lam
        role: overlaminate (museum-grade low-glare)
      - id: aluminum-composite-material
        role: mount_substrate (3mm ACM standard)
      - id: 3m-468mp-adhesive-transfer-tape
        role: mounting_adhesive
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
      - id: mount-rigid-to-substrate
        role: mount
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
    complexity: high_touch
    certifications: []

  - name: Replaceable Object Label / Caption Card
    use_context: indoor_permanent
    description: Replaceable label / caption card for individual exhibit objects — typically 4"x6" to 6"x8" on coated paperboard. Designed for routine content updates (new acquisitions, traveling exhibit cycles, sponsorship rotations). Mounted via easel-back, velcro, or magnetic-receptive backing.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: tango-sbs-coated-board
        role: print_substrate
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
    durability_expectation: medium
    complexity: standard
    certifications: []

  - name: Premium Tactile Donor Recognition Plaque (velvet finish)
    use_context: indoor_permanent
    description: Premium tactile donor / sponsor recognition plaque — velvet polycarbonate face overlay on acrylic or ACM base. Subtle texture + matte appearance + anti-glare. Used for major gift recognition, named-room dedications, premium hospitality donor walls. Distinct from photopolymer ADA tier; this is the premium aesthetic tier.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: psa-velvet-polycarbonate
        role: surface_overlay
      - id: acrylic-flat-panel
        role: rigid_base
      - id: 3m-468mp-adhesive-transfer-tape
        role: mounting_adhesive
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: subsurface-print
        role: print (second-surface acrylic for premium look)
      - id: laminate-roll-overlaminate
        role: finish (velvet PSA overlay)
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
    complexity: high_touch
    certifications: []

  - name: Face-Mount Acrylic Image Panel (premium gallery / fine-art exhibit)
    use_context: indoor_permanent
    description: Photographic exhibit panel face-mounted to clear acrylic — premium fine-art / gallery / photographic exhibit composition. Image reads with premium clarity through edge-polished acrylic. Used for major museums + photographic-led exhibits + premium donor recognition imagery.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: artist-photo-paper
        role: print_substrate (gloss tier preferred for face-mount)
      - id: acrylic-flat-panel
        role: face_mount_substrate
      - id: legacy-crystal-clear-mounting-adhesive
        role: mounting_adhesive (optical clear)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: mount-rigid-to-substrate
        role: mount
      - id: cnc-router-fabricate
        role: fabricate (edge polish + stand-off holes)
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
    complexity: high_touch
    certifications: []

legal_implications:
  - museum-standards-compliance-disclosure       # AAM / AAMG museum-grade material expectations
  - low-glare-spec-disclosure                    # curatorial spec for lighting + reflection
  - content-attribution-clause                   # historical photo + artwork licensing scope
  - multi-language-content-clause                # Hawaiian / Japanese / English translation responsibility
  - donor-recognition-spelling-approval          # named-gift recognition requires donor sign-off
  - replacement-cycle-clause                     # routine update workflow for replaceable cards
  - cultural-sensitivity-review                  # Native Hawaiian cultural content review per institutional standard
---

# Interpretive Panel

Museum-grade exhibit panel product. The customer is a curator, exhibit designer, cultural center manager, parks interpretive lead, or development director — not a generic sign buyer. The conversation centers on content scholarship, museum lighting compatibility, replaceability of cards, and premium tactile + low-glare aesthetics.

## When to use [industry_standard]

- Museum permanent or temporary exhibit panels
- Cultural center displays (Hawaiian, ethnic heritage, religious / spiritual institutions)
- State / county park interpretive programs (trail heads, lookouts, historic sites)
- Visitor center panels (national parks, attractions, tourism destinations)
- Donor recognition walls (nonprofit major-gift programs)
- Sponsor walls (corporate sponsor recognition in cultural / educational venues)
- Memorial walls (hospital chaplaincy, religious institutions, military memorials)
- Aquarium / zoo educational signage
- Historic property interpretive signage

## When not to use [industry_standard]

- Generic interior wall decor (use `wall-art-poster-print`)
- Commercial directional wayfinding (use `wayfinding-system`)
- Generic donor wall (use `donor-recognition-wall` use case package which bundles this product)
- ADA-required tactile / Braille signage (use `ada-signage`)
- Outdoor weather-exposed interpretive (different substrate stack — flag separately)

## Composition logic [industry_standard]

Exhibit panel hierarchy is a museum convention worth respecting at intake:

- **Main interpretive panel** — 24"x36" to 48"x96"; primary content; permanent installation; high-glare-sensitive lam (8915)
- **Object panel** — 18"x24"; mid-tier content; permanent or semi-permanent
- **Object label / caption card** — 4"x6" to 6"x8"; replaceable; coated paperboard (Tango SBS)
- **Donor recognition plaque** — variable size; premium tactile (PSA velvet) for major-gift tier

A single exhibit refresh project typically combines all four tiers — quote accordingly.

## HONBLUE production + supply notes [honblue_standard]

*(SME-review layer — Stan + sales lead.)*

- HONBLUE existing cultural / museum / parks customer roster: TBD
- Hawaii museum lighting standards + curatorial spec: TBD
- Donor wall content management workflow (engraved name plates vs printed cards): TBD
- Multi-language interpretive panel workflow (English + Hawaiian + Japanese): TBD

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

- **Cultural sensitivity review** — Native Hawaiian content requires consultation with institutional cultural advisors; not a HONBLUE-side decision
- **Salt air + humidity** at coastal cultural institutions (Iolani Palace, USS Arizona, coastal cultural centers) shortens lam life vs. mainland
- **Multi-language content** is the rule, not the exception — English + Hawaiian + Japanese is standard for visitor-facing interpretive

## Cost and lead time band [honblue_standard]

Cost tier: high per panel (museum-grade lam + ACM mounting + curatorial review cycle). Replaceable cards: low per unit but volume.

Lead time: 3-6 weeks for permanent panels; 1-2 weeks for replaceable cards.

## Related entries

- Substrate alternates: `3m-ij40`, `artist-photo-paper`, `3m-8915-ultra-matte-lam`, `tango-sbs-coated-board`, `psa-velvet-polycarbonate`, `aluminum-composite-material`, `acrylic-flat-panel`
- Mounting adhesives: `3m-468mp-adhesive-transfer-tape`, `legacy-crystal-clear-mounting-adhesive`
- Labor: `prepress-labor`, `finishing-labor`, `rigid-sign-install`
- Related products: `wall-art-poster-print` (residential / commercial decor), `wayfinding-system` (directional), `ada-signage` (regulated ADA), `dimensional-letters` (lobby logos / institution names)
- Use cases: `cultural-center-exhibit-refresh`, `park-trail-interpretive`, `donor-recognition-wall`

## Notes and history

Authored 2026-06-10 in P8-2 as a Tier 1 net-new product unlocked by P-Taxo Step 4 substrate additions (3M 8915 ultra-matte lam, Tango SBS coated board, PSA velvet polycarbonate). Forked from generic wall-graphic / wall-art-poster-print because the buyer (curator / exhibit designer / cultural mgr / parks interpretive) frames the conversation around content + scholarship + museum standards, not generic wall decor. Strong Hawaii cultural-institution fit.

**Action items:**

1. Confirm HONBLUE existing cultural / museum / parks customer roster
2. Document Hawaii museum lighting standards + curatorial finish spec
3. Document multi-language interpretive workflow (English + Hawaiian + Japanese)
4. Capture donor wall content management workflow (replaceable cards vs engraved plates)
5. Establish Native Hawaiian cultural content review process
