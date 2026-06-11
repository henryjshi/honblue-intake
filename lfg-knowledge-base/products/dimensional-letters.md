---
id: dimensional-letters
display_name: Dimensional Letters (routed/fabricated 3D letters and shapes)
product_type:
  parent: dimensional_signs
  subtype: dimensional_letters

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: hybrid
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: pvc-dimensional
    tier: standard
    use_context: indoor_permanent
    notes: "Routed PVC; standard interior dimensional"
  - id: acm-thick-fabrication
    tier: premium
    use_context: outdoor_permanent
    notes: "Routed ACM; durable exterior"
  - id: acrylic-dimensional
    tier: premium
    use_context: indoor_permanent
    notes: "Clear / colored acrylic; backlit-capable"
  - id: aluminum-sheet
    tier: premium
    use_context: outdoor_permanent
    notes: "Brushed / anodized aluminum; channel letter face / premium"
  - id: wood-substrate
    tier: specialty
    use_context: indoor_permanent
    notes: "Architectural / custom dimensional"
  - id: psa-velvet-polycarbonate
    tier: specialty
    use_context: indoor_permanent
    notes: "Velvet tactile finish for premium dimensional letter face — donor walls / executive signage"
size_constraints:
  max_unsemmed_in: Per-letter; routed on CNC up to bed size
  seaming_required_above: N/A
  max_practical_in: 48 x 96 per panel; multi-letter assembly unlimited
  oversize_handling: Multi-letter sets routed as separate pieces, assembled at install.

site_survey:
  requirement: always
  conditions: |
    Mounting method varies (pin-mount, stud-mount, French cleat). Site visit required for spacing, anchor type, and structural verification.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: limited
  pricing_implication: |
    Per-letter pricing. Material tier drives cost (PVC < ACM < aluminum < brushed metal). Custom shape via CNC routing.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from industry-standard dimensional-letter signage practice and the substrate / workflow /
  labor entries built in sub-batches 7 and 8 (pvc-sheet, acrylic-sheet, aluminum-composite-material,
  cnc-router-fabricate, finishing-labor, rigid-sign-install).
  Composition refs resolve cleanly to existing entries.
  Important scope distinction: this application covers ROUTED/FABRICATED dimensional letters
  cut from sheet stock (PVC, acrylic, ACM). Channel letters (fabricated metal-can illuminated
  letters) are a related but distinct construction that uses many of the same components plus
  electrical work; channel letters could be modeled as a separate application or as a
  composition within this entry. Current entry includes a channel letter composition.
  GAPS that need verification:
  (1) HONBLUE's dimensional letter project profile (routed PVC? acrylic? channel letters?)
  (2) HONBLUE channel letter fabrication capability (aluminum coil-stock cans + LED + acrylic face)
  (3) HONBLUE typical letter sizes and project scale
  (4) HONBLUE pricing approach (per-letter? per-set? bundled with sign program?)
  (5) HONBLUE Hawaii-specific dimensional letter field observations
  RECOMMEND: Dave + sales lead review for the rigid fabrication SME perspective.
status: draft
last_verified: 2026-05-27
last_verified_by: Henry (Phase 1A draft from industry-standard dimensional-letter practice)

typical_use_contexts:
  - indoor_permanent
  - outdoor_permanent
  - wayfinding

not_suitable_for:
  - outdoor_temporary (overkill — too expensive for short-term)
  - fleet
  - floor_traffic

typical_buyers:
  - Interior designer / architect (premium architectural commissions)
  - Brand/marketing director (storefront brand identification, lobby branding)
  - Property manager (building identification, corporate identity)
  - Retail operator (storefront channel letters, in-store premium branding)
  - Hospitality general manager (hotel exterior identification, restaurant front)
  - Facilities manager (institutional identification, premium wayfinding)
  - Corporate office facilities (lobby identification, conference room signage)

typical_industries:
  - aec
  - hospitality
  - healthcare
  - nonprofit-education
  - corporate
  - retail
  - financial-services

appears_in_use_cases:
  - sales-center-buildout
  - donor-recognition-wall
  - closeout-signage-package
  - brand-rollout
  - fundraiser-event-package

typical_industries_notes:
  - Hospitality (hotels, restaurants, resorts)
  - Retail (storefront identification, premium retail)
  - Commercial real estate / property management
  - Corporate / professional services
  - Healthcare (hospital identification, medical office branding)
  - Education (school and university identification)

size_range:
  smallest: small interior dimensional letters (3-6 inch letter height, lobby identification)
  largest: large exterior building identification (24-48+ inch letter height, building-mount)

typical_lead_time_band: 2-4 weeks standard; 4-8 weeks for premium channel letters with custom fabrication
typical_price_band: high

certifications: []

division: lfg

typical_compositions:
  - name: Standard Routed PVC Dimensional Letters
    use_context: indoor_permanent
    description: Routed dimensional letters from PVC sheet (Sintra) for interior commercial signage. Mid-tier composition — appropriate for office lobbies, conference room identification, indoor wayfinding. Letters painted or vinyl-faced.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: pvc-dimensional
        role: letter_blank (typically 1/2 inch or 3/4 inch PVC sheet)
    workflows:
      - id: prepress-file-prep
        role: prepress (letter outline geometry generation)
      - id: cnc-router-fabricate
        role: fabricate (route letter outlines from sheet)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (CNC routing, edge sanding, paint or vinyl face application)
      - id: rigid-sign-install
        role: install (typically stand-off or pad-mount)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications: []

  - name: Premium Routed Acrylic Dimensional Letters
    use_context: indoor_permanent
    description: Premium routed dimensional letters from cast acrylic. The high-end interior dimensional letter composition — corporate lobbies, hospitality public-area identification, premium retail flagships. Edge-polished (flame or buff) for glass-clear finish.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: acrylic-dimensional
        role: letter_blank (cast acrylic; typically 1/2 inch or 3/4 inch thick for premium dimensional)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: cnc-router-fabricate
        role: fabricate (route letter outlines; edge-polish setup)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (CNC routing, flame or buff edge polishing — premium finish; specialist tier)
      - id: rigid-sign-install
        role: install (stand-off mounting for premium architectural look)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: permanent
    complexity: custom
    certifications: []

  - name: Exterior Building Identification - Routed ACM Letters
    use_context: outdoor_permanent
    description: Exterior building identification with routed ACM dimensional letters. Multi-year outdoor service life; appropriate for storefront identification, building entrance signage, building-side branding.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: acm-thick-fabrication
        role: letter_blank (4mm or 6mm ACM for outdoor structural integrity)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: cnc-router-fabricate
        role: fabricate (route ACM letters; V-groove for folded constructions if needed)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (CNC routing, edge finishing, optional paint application)
      - id: rigid-sign-install
        role: install (anchored mounting; marine-adjacent fastener consideration)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: permanent
    complexity: custom
    certifications: []

  - name: Backlit Channel Letters (Illuminated Storefront Identification)
    use_context: outdoor_permanent
    description: "Backlit channel letter signage for storefront identification. Multi-piece construction — ACM back panel + aluminum coil-stock channel returns + LED illumination + acrylic translucent face + 3M 3635 Light Management Film series interior films (block-out / diffuser / day-night / light enhancement / dual-colour effects). The premium illuminated storefront signage standard. Electrical sub coordination required. 3M 3635 family covers light-management effects: LEF (Light Enhancement Film 3635-100) lines cabinet interior to produce signs up to 2x brighter; Day/Night (3635-91) matte grey by day, white when illuminated; Dual Colour (3635-200 series) for two-colour effects via 15% perforation pattern."
    production_mode: hybrid                          # channel letter fabrication may involve specialty channel letter shop or in-house if HONBLUE has capability
    outsource_partner:                              # populate if channel letter cans are outsourced
    substrates:
      - id: acm-thick-fabrication
        role: substrate (back panel; 3mm standard)
      - id: acrylic-dimensional
        role: substrate (translucent white acrylic illuminated face)
      - id: 3m-3635
        role: light_management_film (interior films for backlit construction — block-out / diffuser / day-night / LEF / dual-colour effects per variant)
      # 3M Scotchcal Translucent Graphic Film Series 3630 face-colour film — NOT YET DRAFTED as substrate entry (referenced by 3m-3635)
      # aluminum coil-stock for returns — NOT YET DRAFTED as substrate entry
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: cnc-router-fabricate
        role: fabricate (ACM back panel cut to letter outline; acrylic face routed)
      - id: flatbed-print-hp-r2000
        role: print (optional — direct flatbed on faces if printed; less common than translucent white)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (assembly of can + LED + face; specialty skill)
      - id: rigid-sign-install
        role: install (with electrical sub coordination)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: permanent
    complexity: high_touch
    certifications: []

  - name: Premium Wood Dimensional Letters (Baltic Birch / hardwood)
    use_context: indoor_permanent
    description: Premium wood routed dimensional letters — Baltic Birch (Sveza brand documented in HONBLUE inventory) or hardwood for hospitality / restaurant / craft-brand / cultural environment identification. Natural material aesthetic for projects where wood matches design intent. Interior only; humidity stability is a Hawaii consideration.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: wood-substrate
        role: letter_blank (Baltic Birch Sveza or equivalent hardwood; thickness per project — 1/2 inch or 3/4 inch typical)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: cnc-router-fabricate
        role: fabricate (route letter outlines; edge-sand; finish per project — stained / sealed / painted / raw)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (CNC routing, edge finishing, stain / seal / paint application)
      - id: rigid-sign-install
        role: install (stand-off or pad-mount; verify mounting hardware vs Hawaii humidity)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications: []

# ===== Legal implications =====
  - name: Premium Tactile Dimensional Letter (velvet finish)
    use_context: indoor_permanent
    description: Dimensional letter with premium tactile velvet finish on letter face. Donor walls, executive signage, premium hospitality lobby logos. Pairs PSA velvet polycarbonate face overlay with CNC-routed acrylic or PVC letter blanks.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: psa-velvet-polycarbonate
        role: face_overlay
      - id: acrylic-flat-panel
        role: letter_blank (CNC-routed)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: cnc-router-fabricate
        role: fabricate (letter contour)
      - id: laminate-roll-overlaminate
        role: finish (velvet PSA application to letter face)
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
  - electrical-scope-split-clause               # Channel letter electrical wiring is licensed-electrician scope; HONBLUE provides letter / face / interior films / LED specifications, customer / GC arranges electrical install per local code
  - permit-responsibility-clause                # Exterior building identification typically requires sign permit; permit responsibility (customer vs HONBLUE) needs explicit scope
  - channel-letter-multi-vendor-coordination    # Channel letter construction may involve channel letter can shop + HONBLUE for face printing + electrical contractor; coordination scope varies per project
  - acrylic-flame-vs-buff-polish-disclosure     # Edge polish technique (flame vs buff) yields different aesthetic; customer expectation matters
  - wood-humidity-stability-disclosure          # Wood dimensional letters: Hawaii humidity may cause expansion / contraction / warping over time; seal and finish per environment
  - marine-adjacent-fastener-clause             # Coastal building exterior installs: 316 stainless or equivalent corrosion-resistant fasteners required
  - color-match-multi-batch-clause              # Multi-letter projects (large building identification): color match across batches will be very close but not perfect
  - backlit-day-night-effect-disclosure         # Day/Night and Dual Colour 3635 effects deliver documented day vs night appearance; customer expectation must match documented visual outcome

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      In-house CNC routing + edge-finishing capability handles PVC / acrylic / ACM / wood letter substrates
      under one roof. Mainland PSPs typically ship completed letters; HONBLUE produces and installs locally.
      Local sign-install team handles install + electrical coordination + marine-adjacent fastener selection.
  - axis: vs_local_competitor
    position: |
      Four-tier substrate range (PVC / Acrylic premium / ACM exterior / Wood) plus backlit channel letter
      capability with 3M 3635 Light Management Film series for premium illumination effects (LEF / day-night /
      dual-colour). Hawaii humidity-aware wood letter finishing for hospitality / cultural / craft brands.
  - axis: vs_diy_or_inhouse
    position: |
      Dimensional letter production is precision-CNC + finishing + install discipline. DIY / hobbyist
      shops typically don't have flame-polish acrylic edge capability or backlit channel letter assembly
      experience. HONBLUE handles design → fabrication → finish → install + electrical coordination as
      integrated scope.
---

# Dimensional Letters (routed/fabricated 3D letters and shapes)

## What it is [industry_standard]

Three-dimensional letters and shapes routed or fabricated from rigid sheet stock (PVC, acrylic, ACM) and applied to walls, building exteriors, or signage assemblies. Dimensional letters convert flat brand text into a three-dimensional architectural element with depth, edge geometry, and (in channel letter constructions) illumination — creating a premium presentation distinct from flat printed signage.

The dimensional letter category spans multiple production approaches: routed letters from sheet stock (PVC for mid-tier, acrylic for premium, ACM for exterior); channel letters (fabricated aluminum-can letters with illumination and acrylic faces — the storefront standard); cast letters (less common in modern LFG work); and built-up letters (multi-layer constructions). The current entry focuses on the four most common compositions HONBLUE would handle.

## Who buys this and why [industry_standard]

Dimensional letter buyers are concentrated in segments where premium presentation justifies the cost differential vs. flat signage:

- **Interior designers and architects** specify dimensional letters in TI and architectural projects where they're part of the design intent
- **Brand/marketing directors** for storefront and building identification that needs visual presence
- **Property managers** for building identification with brand-quality presentation
- **Retail operators** for storefront channel letter signage and in-store premium branding
- **Hospitality operators** for hotel exterior identification (typically channel letters) and restaurant fronts
- **Facilities managers** at institutional sites (hospitals, universities, corporate campuses) for prominent identification

The buyer's job-to-be-done typically involves:

- "Our storefront needs illuminated brand identification" → backlit channel letter composition
- "Our lobby needs premium brand identification" → premium routed acrylic composition
- "We need our company name on the building exterior" → routed ACM dimensional letter composition
- "Conference rooms need elegant identification" → routed PVC dimensional letter composition

The decision to specify dimensional letters (vs. flat signage) is typically driven by premium-presentation requirements, architectural design intent, or brand-identity programs that call for dimensional elements.

## Use contexts [industry_standard]

Three primary use contexts:

1. **`indoor_permanent`** — interior dimensional letters for lobbies, conference rooms, premium brand environments; PVC or acrylic compositions
2. **`outdoor_permanent`** — exterior building identification, storefront identification, channel letters; ACM or channel letter compositions
3. **`wayfinding`** — when dimensional letters are part of a wayfinding system (typically PVC for interior wayfinding); premium variant may use acrylic

## Composition decision logic [industry_standard + honblue_standard]

Dimensional letter decision logic is driven by use context, premium-tier requirement, and illumination requirement:

**Question 1: Indoor or outdoor?**

- Indoor → Question 2 (indoor branch)
- Outdoor → Question 3 (outdoor branch)

**Question 2 (indoor): Premium tier or standard?**

- Premium (corporate lobby, hospitality, retail flagship) → Premium Routed Acrylic composition (cast acrylic, edge-polished)
- Standard (office, institutional, mid-tier commercial) → Standard Routed PVC composition

**Question 3 (outdoor): Illuminated or non-illuminated?**

- Illuminated → Backlit Channel Letters composition (multi-piece with electrical coordination)
- Non-illuminated → Exterior Building Identification - Routed ACM Letters composition

**Question 4 (any composition): Letter size and quantity?**

- Single small set (lobby identification, single building face): standard production
- Large quantity or very large letters (24+ inch letter height): may require staged fabrication and special install considerations
- Channel letters specifically: each letter is its own fabricated assembly; large channel letter programs are complex projects

HONBLUE-specific decision factors (typical customer requests, channel letter capability scope, common letter sizes) to be added during SME review.

## Industry-standard composition [industry_standard]

The consensus LFG-industry recipe for premium routed acrylic dimensional letters (Premium Routed Acrylic composition above):

- **Substrate**: cast acrylic, 1/2" or 3/4" thick depending on letter size and premium tier
- **Fabrication**: CNC routed letter outlines; flame-polished edges (or buff-polished for matte/satin edge finish)
- **Surface treatment**: typically clear acrylic showing the substrate's optical properties; some applications paint or vinyl-face the front surface
- **Install**: stand-off mounting (most common for premium architectural look); pad-mount alternative for flush install

For backlit channel letters (the illuminated storefront standard):

- **Back panel**: 3mm ACM cut to letter outline (CNC routed)
- **Can returns**: 4-5 inch deep aluminum coil-stock formed into can structure (industry-standard return depth)
- **Illumination**: LED modules mounted inside can
- **Face**: translucent white acrylic (1/8" or 3/16") cut to letter outline and applied as illuminated face
- **Power**: low-voltage LED with transformer; coordinated with licensed electrician at install
- **Mounting**: typically through-bolted to building substrate; raceway-mounted for some applications

Industry-standard service life:

- Routed PVC interior: 10+ years substrate; paint or vinyl face may need refresh every 5-7 years
- Routed acrylic interior: 10+ years; cast acrylic is non-yellowing
- Routed ACM exterior: 10+ years substrate; surface finish 5-7 years
- Channel letters: 10+ years substrate and can; LED modules 5-10 years (replaceable); acrylic face 10+ years

## What HONBLUE does well on this [honblue_standard]

*(SME-review layer — populated when Dave / sales lead reviews.)*

Likely HONBLUE differentiators (verify with SME):

- CNC router capability in-house — fabricate dimensional letters across all primary substrates
- Acrylic edge-polishing capability (flame or buff) — premium architectural finish
- Coordinated production from prepress through fabrication to install
- Bundling with other LFG work for commercial TI / hospitality / retail customers
- Local Hawaii install with experience on customer-substrate and marine-adjacent considerations

For channel letters specifically:

- Channel letter capability if HONBLUE fabricates in-house (verify)
- Channel letter sub-relationships if HONBLUE outsources cans

## What's harder for us / limits [honblue_standard]

*(SME-review layer.)*

- Channel letter fabrication is a specialty skill — many LFG shops outsource channel letters to dedicated channel letter shops; HONBLUE capability needs verification
- Very large dimensional letters (36+ inch letter height) push fabrication and install limits
- Custom font work requires prepress vectorization skill; common but adds time
- Electrical work for channel letters requires licensed electrician coordination
- Permit-required exterior building dimensional letters add timeline complexity

## Hawaii context [industry_standard + honblue_standard]

Hawaii-specific dimensional letter considerations:

- **Marine-adjacent fastener corrosion**: outdoor dimensional letters in coastal locations need stainless or galvanized fasteners; standard steel fails within 1-2 years
- **Hurricane-zone bracing**: large outdoor dimensional letters need wind-load engineering; channel letter raceways and mounting structures need design wind speed rating
- **Tropical UV on painted finishes**: painted PVC or ACM letters show color shift in tropical UV; lightfast paints extend life
- **Acrylic in tropical heat**: cast acrylic outperforms extruded for outdoor use; thermal cycling stress mitigated by appropriate mounting expansion gaps
- **Tourist economy storefront**: high-visibility storefront channel letter demand in Waikiki, Ala Moana, premium hotel arcades
- **Hospitality construction pipeline**: active hotel and resort construction creates ongoing dimensional letter demand for property identification

HONBLUE-specific Hawaii field observations to be documented.

## Common upsell / cross-sell [industry_standard]

Dimensional letter work commonly extends to:

- **Multi-location chain programs** — chain retailers and franchises with multiple locations require consistent dimensional letter signage
- **Refresh cycles** — paint refresh on routed letters; face replacement on channel letters; LED replacement on illuminated
- **Coordinated brand programs** — dimensional letters paired with flat signs, wall graphics, vehicle wraps in coordinated brand activations
- **Adjacent applications** — ADA signage typically required alongside premium dimensional letter installations
- **Premium architectural expansions** — single lobby dimensional letter expands to building-wide architectural signage program

## Buyer-facing FAQs [industry_standard + honblue_standard]

**Q: What substrate is best for my dimensional letters?**

A: Depends on use context and premium tier:

- **Premium interior** (corporate lobby, hospitality): cast acrylic with polished edges
- **Standard interior** (office, institutional): routed PVC, painted or vinyl-faced
- **Exterior non-illuminated**: routed ACM
- **Exterior illuminated**: channel letters (multi-piece construction with ACM back, aluminum can, LED, acrylic face)

**Q: How long will my dimensional letters last?**

A: Substrate-dependent:

- **Routed acrylic**: 10+ years; cast acrylic is non-yellowing
- **Routed PVC**: 10+ years substrate; paint or vinyl face may need refresh 5-7 years
- **Routed ACM**: 10+ years substrate; paint/finish 5-7 years
- **Channel letters**: 10+ years substrate; LED 5-10 years (replaceable)

**Q: A