---
id: backlit-signage
display_name: Backlit Signage (illuminated channel letters, light boxes, halo-lit, backlit window)
product_type:
  parent: illuminated_signs
  subtype: backlit_signage

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: hybrid
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: acrylic-backlit-face
    tier: standard
    use_context: indoor_permanent
    notes: "Standard face material for channel letters and light boxes"
  - id: aluminum-sheet
    tier: standard
    use_context: outdoor_permanent
    notes: "Channel letter can / return material"
  - id: 3m-ij40
    tier: standard
    use_context: indoor_permanent
    notes: "Translite film for backlit window / light box graphic"
  - id: polycarbonate
    tier: specialty
    use_context: outdoor_permanent
    notes: "Impact-resistant alternative to acrylic for vulnerable locations"
  - id: 3m-ij63-translucent-vinyl
    tier: standard
    use_context: indoor_permanent
    notes: "Translucent calendered vinyl for backlit cabinet faces"
  - id: briteline-backlit-film
    tier: standard
    use_context: indoor_permanent
    notes: "Briteline backlit film matte finish"
  - id: samba-backlit
    tier: premium
    use_context: indoor_permanent
    notes: "Heavyweight banner-class backlit for large-format light boxes"
  - id: legacy-silverback-pet
    tier: specialty
    use_context: indoor_permanent
    notes: "Silver-backed PET blockout for dual-zone backlit (light + no-light areas)"
size_constraints:
  max_unsemmed_in: |
    Channel letter / light box: per fabrication; translite film follows roll print limits
  seaming_required_above: letter_or_box_size
  max_practical_in: Per-fabrication-method limit
  oversize_handling: |
    Large channel letters fabricated in segments. Light boxes mounted as multi-piece assembly.

site_survey:
  requirement: always
  conditions: |
    Electrical coordination always required. Mounting + power source assessment + code compliance verification at site.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: limited
  pricing_implication: |
    Fabrication-heavy; pricing per-piece + electrical. Halo-lit vs. direct-lit affects cost.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from industry-standard backlit signage practice and the substrate / workflow / labor
  entries built across sub-batches 1-8 (acrylic-sheet, aluminum-composite-material, 3m-ij8150-clearview,
  cnc-router-fabricate, finishing-labor, rigid-sign-install) plus honblue.com signage and
  retail pages which show multiple HONBLUE backlit examples.
  Composition refs resolve cleanly to existing entries.
  The backlit_sign subtype exists in the application_type vocabulary; this entry fills the
  gap that no application referenced it.
  GAPS that need verification:
  (1) HONBLUE channel letter fabrication capability (in-house aluminum can fabrication or
      outsourced — confirmed open in sub-batch 8 ada/dimensional-letters reviews)
  (2) HONBLUE LED module sourcing (vendor relationships, module specs HONBLUE stocks)
  (3) HONBLUE electrical sub coordination (licensed electrician relationship for permanent
      installations requiring power connection)
  (4) HONBLUE halo-lit dimensional letter capability (painted aluminum + LED behind for
      halo effect — Sobaya restaurant example on honblue.com)
  (5) HONBLUE multi-layer backlit window assembly capability (Day/Night Koi example —
      complex one-off but worth understanding capability scope)
  (6) HONBLUE permit support for exterior illuminated signage (most jurisdictions require
      separate permitting for illuminated signage)
  RECOMMEND: Dave (fabrication SME) + install lead + sales lead review.

status: draft
last_verified: 2026-05-28
last_verified_by: Henry (Phase 1A draft from industry-standard backlit practice + honblue.com examples)

aliases:
  - illuminated signage
  - illuminated sign
  - channel letters
  - channel letter sign
  - LED sign
  - LED illuminated sign
  - light box
  - lightbox sign
  - lit sign
  - halo-lit sign
  - reverse channel letter
  - backlit window graphic
  - day/night sign
  - illuminated storefront sign

typical_use_contexts:
  - outdoor_permanent
  - indoor_permanent

typical_buyers:
  - Retail operator (storefront identification with illumination)
  - Brand/marketing director (premium brand identification)
  - Property manager / building owner (building identification, tenant signage)
  - Hospitality general manager (hotel exterior identification, restaurant front)
  - Restaurant operator (storefront illuminated signage)
  - Interior designer / architect (premium architectural backlit features)
  - Corporate facilities (illuminated lobby identification)
  - Property developer (project identification during and after construction)

typical_industries:
  - hospitality
  - healthcare
  - corporate
  - retail
  - financial-services

appears_in_use_cases:
  - donor-recognition-wall
  - closeout-signage-package
  - brand-rollout

typical_industries_notes:
  - Retail (storefront identification is the highest-volume backlit segment)
  - Hospitality (hotels, restaurants, resorts)
  - Food and beverage (restaurant, bar, cafe storefronts)
  - Commercial real estate / property management
  - Corporate / professional services
  - Entertainment venues (theaters, cinemas)
  - Healthcare (hospital and clinic identification)

size_range:
  smallest: small interior backlit feature (under 4 sq ft — wayfinding illuminated panel, lobby identification)
  largest: large exterior building identification with multi-piece illuminated assembly (50+ sq ft)

typical_lead_time_band: 3-6 weeks standard channel letter (custom fabrication + electrical coordination); 4-8 weeks for complex multi-piece illuminated assemblies
typical_price_band: high

certifications: []

division: lfg

typical_compositions:
  - name: Standard Backlit Channel Letters (storefront identification)
    use_context: outdoor_permanent
    description: Standard backlit channel letter signage for storefront identification. ACM back panel + aluminum can returns + LED modules + translucent acrylic face. The industry-standard storefront illuminated identification composition.
    production_mode: hybrid
    outsource_partner:                              # channel letter can fabrication may be outsourced to specialty channel letter shop
    substrates:
      - id: acm-flat-panel
        role: back_panel (3mm ACM cut to letter outline)
      - id: acrylic-backlit-face
        role: illuminated_face (1/8 inch or 3/16 inch translucent white cast acrylic)
      - id: 3m-3635
        role: light_management_interior_film (Block-Out / Diffuser / Day-Night / LEF Light Enhancement / Dual Colour effects per variant — 3M Series 3635 product family)
      # aluminum coil stock for can returns NOT YET DRAFTED as substrate entry
    workflows:
      - id: prepress-file-prep
        role: prepress (letter geometry + face vinyl design if applicable)
      - id: cnc-router-fabricate
        role: fabricate (ACM back and acrylic face cut to letter outline)
      - id: flatbed-print-hp-r2000
        role: print (direct print on face if printed; less common than translucent white face with applied vinyl)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: "finishing (channel letter assembly: aluminum can + LED module + face installation)"
      - id: rigid-sign-install
        role: install (with electrical sub coordination for permanent power)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: permanent
    complexity: high_touch
    certifications: []

  - name: Halo-Lit Dimensional Letters (reverse channel)
    use_context: outdoor_permanent
    description: Reverse channel letter / halo-lit composition. Dimensional letter face is opaque (painted aluminum or solid acrylic); LED illumination behind the letter casts a halo glow on the wall surface behind. Premium architectural aesthetic; the Sobaya restaurant example on honblue.com is canonical.
    production_mode: hybrid
    outsource_partner:
    substrates:
      - id: acm-flat-panel
        role: letter_face (typically brushed or painted aluminum DiBond)
      - id: acrylic-backlit-face
        role: alternative_letter_face (solid color cast acrylic; routed dimensional)
      # aluminum coil stock for can returns NOT YET DRAFTED
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: cnc-router-fabricate
        role: fabricate (letter shapes routed; paint or vinyl-face surface)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (assembly, LED module integration, mounting hardware)
      - id: rigid-sign-install
        role: install (stand-off mounting; electrical coordination)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: permanent
    complexity: high_touch
    certifications: []

  - name: Light Box / Illuminated Cabinet Sign
    use_context: outdoor_permanent
    description: Light box / illuminated cabinet sign. Aluminum or ACM cabinet structure houses LED modules; translucent acrylic face displays printed graphic with backlit illumination. Used for hotel, retail, parking, and wayfinding signage.
    production_mode: hybrid
    outsource_partner:
    substrates:
      - id: acm-flat-panel
        role: cabinet_substrate (back panel and side walls of light box)
      - id: acrylic-backlit-face
        role: illuminated_face (translucent white cast acrylic; printed or vinyl-faced for graphic)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (direct flatbed on acrylic face OR mount vinyl)
      - id: cnc-router-fabricate
        role: fabricate (cabinet cut + face dimension)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (cabinet assembly + LED + face)
      - id: rigid-sign-install
        role: install (with electrical sub coordination)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: permanent
    complexity: high_touch
    certifications: []

  - name: Backlit Window Graphic (translucent backlit display)
    use_context: indoor_permanent
    description: Backlit window or glass graphic with LED or light-box illumination behind the glass. Used for parking-garage SEG backlits (Sheraton Pkg example), retail premium window display, restaurant illuminated menu/branding behind the bar. Hospitality and parking-structure use cases dominate.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: fabric-seg-banner
        role: print_film (SEG fabric diffuses LED for even illumination behind glass)
      - id: 3m-ij8150-clearview
        role: alternative_print_film (clear film for layered backlit effect — see custom complex jobs)
    workflows:
      - id: prepress-file-prep
        role: prepress (white-ink underlay considerations for clear-film backlit)
      - id: latex-print-hp-latex
        role: print
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: wall-window-graphic-install
        role: install (when glass-mounted)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications: []

  - name: Indoor Premium Backlit Architectural Sign
    use_context: indoor_permanent
    description: Indoor architectural backlit signage for lobbies, hospitality public areas, premium retail interiors. Smaller scale than exterior storefront channel letters; emphasizes design integration with the interior architecture. Often uses edge-lit acrylic or LED-strip variants for slim profile.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: acrylic-backlit-face
        role: illuminated_element (cast acrylic with LED strip or edge-lit illumination)
      - id: acm-flat-panel
        role: back_panel (when applicable)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: cnc-router-fabricate
        role: fabricate
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: rigid-sign-install
        role: install (with electrical coordination)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: permanent
    complexity: high_touch
    certifications: []

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
  - name: Face-Only Backlit Print (customer / partner builds cabinet)
    use_context: indoor_permanent
    description: HONBLUE prints + finishes the translucent backlit face only. Customer or fab partner supplies / builds the cabinet, LED array, and power supply. Common when the customer already has a cabinet that just needs a new face, or when an electrical contractor handles cabinet + install. Lower-cost tier than full cabinet build.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij63-translucent-vinyl
        role: print_film
      - id: briteline-backlit-film
        role: print_film (alternate)
    workflows:
      - id: prepress-file-prep
        role: prepress (backlit color correction)
      - id: latex-print-hp-latex
        role: print
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: long
    complexity: standard
    certifications: []

legal_implications:
  - electrical-scope-split-clause               # Licensed-electrician scope for permanent power connection; HONBLUE provides sign + LED specifications, customer / GC arranges electrical install per code
  - permit-responsibility-clause                # Most jurisdictions require separate permitting for illuminated signage; permit responsibility (customer vs HONBLUE) needs explicit scope
  - day-night-effect-substantiation-clause      # 3M 3635 Day/Night and Dual Colour effects deliver documented day vs night appearance; customer expectation must match
  - lef-brightness-claim-substantiation         # 3M 3635-100 LEF claim: up to 2x brighter signs / up to 50% fewer fluorescent tubes — depends on cabinet construction + lighting hardware
  - led-module-warranty-clause                  # LED module warranty is separate from HONBLUE sign warranty; customer-side LED replacement after warranty expiry
  - channel-letter-multi-vendor-coordination    # Channel letter construction may involve specialty channel letter can shop + HONBLUE for face + electrical contractor; coordination scope varies
  - marine-adjacent-fastener-clause             # Coastal building exterior: 316 stainless or equivalent corrosion-resistant fasteners
  - dimensional-letter-stand-off-clause         # Halo-lit dimensional letter stand-off depth determines halo effect; documented per project

# ===== Value propositions =====
# Sales/marketing-facing competitive position. Populated by sales lead / marketing during SME review.
# Standard axes: vs_mainland_psp / vs_local_competitor / vs_diy_or_inhouse
value_props:
  - axis: vs_mainland_psp
    position: |
      Local channel letter + light box + halo-lit production with on-site Hawaii install + electrical
      contractor coordination. Mainland PSPs ship channel letters + customer arranges install +
      electrical separately — HONBLUE handles integrated scope.
  - axis: vs_local_competitor
    position: |
      Five-tier backlit range (channel letter / halo-lit / light box / backlit window / indoor premium
      architectural) plus full 3M 3635 Light Management Film family capability (Block-Out / Diffuser /
      Day-Night / LEF / Dual Colour) for premium light-management effects. Hawaii salt-air install
      experience.
  - axis: vs_diy_or_inhouse
    position: |
      Backlit signage is sign-fabrication + LED-engineering + electrical-coordination + permit-handling
      integrated scope. DIY / general-signage shops typically can't deliver all four; HONBLUE handles
      design → fabricate → install → electrical coordination as one project.
---

# Backlit Signage (illuminated channel letters, light boxes, halo-lit, backlit window)

## What it is [industry_standard]

Signage that incorporates illumination — channel letters, light boxes, halo-lit reverse channel, backlit window graphics, edge-lit acrylic, and indoor architectural backlit features. Illumination converts signage from passive (visible only in ambient light) to active (visible at any hour) and creates day/night visual differentiation that buyers value for storefront identification, premium architectural environments, and visibility in low-light spaces (parking garages, hotel lobbies).

The category spans multiple distinct construction approaches:

- **Forward-lit channel letters** — translucent face glows; LEDs inside the can illuminate the face from behind
- **Reverse channel / halo-lit** — opaque letter face; LEDs behind cast halo on wall behind
- **Light boxes / cabinets** — illuminated cabinet with printed translucent face
- **Backlit window graphics** — fabric or film against backlit glass or panel
- **Edge-lit acrylic** — slim-profile architectural backlit using LED strips at acrylic edges
- **Multi-layer day/night backlits** — specialty one-off where multiple printed layers create different visuals in day vs. backlit night (e.g., 9-story Day/Night Koi at a hotel — custom_complex, not a recurring composition)

Each construction approach uses different substrates and assembly techniques. The compositions in this entry cover the most common HONBLUE-recurring patterns.

## Who buys this and why [industry_standard]

Backlit signage buyers want one or more of three things:

1. **Day/night visibility** — illuminated signage remains visible after dark and in low-light environments (parking garages, indoor venues)
2. **Premium presentation** — illuminated signage reads as higher-tier than non-illuminated; storefront channel letters specifically signal "established business" in commercial retail
3. **Brand environment integration** — architectural backlit features integrate signage into interior design

Common buyer segments:

- **Retail operators** for storefront identification — the highest-volume backlit segment; channel letters dominate
- **Hospitality operators** for hotel exterior identification, restaurant fronts, lobby premium signage
- **Brand/marketing directors** for premium brand identification programs
- **Property managers / building owners** for building identification, tenant signage, parking-structure wayfinding
- **Restaurant operators** for storefront illuminated signage (channel letters are the restaurant standard)
- **Interior designers / architects** for architectural backlit features (edge-lit acrylic, halo-lit dimensional)
- **Corporate facilities** for illuminated lobby identification

## Use contexts [industry_standard]

Two primary use contexts:

1. **`outdoor_permanent`** — exterior storefront and building identification with multi-year service; channel letters, halo-lit, light boxes, large backlit window
2. **`indoor_permanent`** — interior architectural backlit, indoor wayfinding, hospitality lobby illumination, parking garage backlit

Backlit signage is NOT typically temporary or short-term — the substrate cost, electrical coordination, and install complexity favor multi-year service applications.

## Composition decision logic [industry_standard + honblue_standard]

Backlit signage decision logic is driven by illumination type + install context + scale:

**Question 1: What kind of illumination effect does the customer want?**

- Forward-lit (face glows, classic storefront channel letter look) → Standard Backlit Channel Letters composition
- Halo-lit (face is opaque, halo behind on wall) → Halo-Lit Dimensional Letters composition
- Light box / cabinet (printed face with internal illumination) → Light Box composition
- Backlit window/glass (illumination behind glass) → Backlit Window Graphic composition
- Indoor architectural feature (edge-lit, slim-profile, integrated) → Indoor Premium Backlit composition

**Question 2: Install context?**

- Exterior storefront (most common) → Standard Backlit Channel Letters
- Exterior building identification at scale → Light Box or large halo-lit
- Indoor hospitality / corporate → Indoor Premium Backlit or Halo-Lit
- Parking structure / venue → Backlit Window Graphic or Light Box

**Question 3: Production capability?**

- Channel letter can fabrication in-house → in_house composition
- Channel letter can fabrication outsourced → hybrid composition (HONBLUE handles design + face + install; channel letter shop handles can)
- Multi-layer specialty backlit (Day/Night Koi style) → `custom_complex` complexity tier; not a standard composition

**Critical universal requirements:**

- **Electrical work**: ALL backlit signage requires licensed electrician coordination for permanent power. HONBLUE crew installs the sign; licensed electrician handles power connection. This is industry-standard and code-required.
- **Permit**: most jurisdictions require separate permits for illuminated signage. Customer typically holds permit; HONBLUE supports application.
- **UL listing**: channel letters and light boxes typically must be UL-listed for the illumination assembly. Verify per project.

HONBLUE-specific decision factors (channel letter in-house vs. outsourced; LED vendor stock; electrical sub relationships; permit support process) to be documented during SME review.

## Industry-standard composition [industry_standard]

The consensus channel letter recipe (the Standard Backlit Channel Letters composition above):

- **Back panel**: 3mm ACM (Dibond) cut to letter outline
- **Can returns**: aluminum coil stock (typically 4-5 inch deep) formed into can structure
- **Illumination**: LED modules inside can; low-voltage with external transformer
- **Face**: 1/8 or 3/16 inch translucent white cast acrylic, routed to letter shape; surface treatment (printed graphic, applied vinyl, or unprinted white)
- **Install**: through-bolted to building substrate OR raceway-mounted (raceway is horizontal mounting backer that combines transformer housing + mounting structure)
- **Power**: licensed electrician final connection; UL-listed assembly

Industry-standard service life:

- **Aluminum and ACM components**: 15+ years
- **LED modules**: 5-10 years typical; replaceable
- **Acrylic face**: 10+ years; cast acrylic non-yellowing in outdoor exposure
- **Overall sign assembly**: 10-15 years before refresh / refurbishment cycle

## What HONBLUE does well on this [honblue_standard]

*(SME-review layer — Dave / install lead / sales lead.)*

Likely HONBLUE differentiators (verify with SME):

- 3M certified install + UASG installer certifications (per honblue.com certifications page)
- Hawaii-local production for face graphics and design coordination
- Local install crew with electrical sub coordination relationships
- Multi-substrate capability for backlit face (acrylic standard, ACM back, fabric SEG for backlit window)
- T3VersaFrame illuminated variants (T3 Litebox, T3 Wandlite) for modular illuminated displays
- Active local retail and hospitality market drives steady channel letter demand
- Permit support knowledge for Hawaii regulated zones (Waikiki, historic districts)

## What's harder for us / limits [honblue_standard]

*(SME-review layer.)*

- Channel letter can fabrication may be outsourced (Dave / production manager to confirm); affects margin and lead time
- Multi-story / very large illuminated signage requires scaffolding partner for install
- Electrical work requires licensed electrician sub; coordination complexity
- Permit acquisition for illuminated signage in regulated zones (Waikiki, historic districts) adds timeline
- LED module replacement service for legacy installations may be in-house or sub'd
- UL listing requirements may push some specialty fabrications to specialty UL-certified shops
- Custom multi-layer backlit (Day/Night Koi style) is `custom_complex` and not a standard composition

## Hawaii context [industry_standard + honblue_standard]

Hawaii-specific backlit signage considerations:

- **Active hospitality and retail construction**: ongoing hotel and storefront construction creates steady channel letter and illuminated signage demand
- **Tropical UV on acrylic face**: cast acrylic is UV-resistant and non-yellowing; outdoor channel letter faces hold up well over 10+ years. Extruded acrylic faces yellow faster; cast is the spec for outdoor permanent.
- **Salt-air on aluminum components**: anodized or powder-coated aluminum for marine-adjacent installations; standard mill finish corrodes within 1-2 years
- **Trade winds + wind-load engineering**: large illuminated signs need wind-load engineering for mounting hardware
- **Hurricane preparedness**: large outdoor illuminated signs may need removal protocol for major storms
- **Tourism-area regulated zones**: Waikiki, Lahaina-historic have stringent signage permitting; illuminated signage permits are more complex than non-illuminated
- **Power infrastructure**: some Hawaii commercial buildings have older electrical infrastructure that affects installation planning

HONBLUE-specific Hawaii backlit observations to be documented.

## Common upsell / cross-sell [industry_standard]

Backlit signage work commonly extends to:

- **Multi-location chain rollouts** — retailers and hospitality chains standardize on illuminated signage across properties
- **Refresh cycles** — LED module replacement (5-10 year intervals); face replacement when graphic refreshes
- **Adjacent applications** — backlit channel letters typically paired with flat sign building identification, dimensional letters elsewhere on the property, window graphics for storefront, wall graphics for interior
- **Building identification programs** — single channel letter sign expands to full building signage program including monument, tenant identification, wayfinding
- **Tenant turnover refresh** — commercial real estate creates recurring demand as tenants change
- **Illuminated upgrade** — non-illuminated dimensional letters upgrade to halo-lit during renovation

## Buyer-facing FAQs [industry_standard + honblue_standard]

**Q: What's the difference between forward-lit and halo-lit channel letters?**

A: Two distinct illumination effects:

- **Forward-lit (standard channel letter)**: translucent face glows brightly; the letter shape is illuminated. Classic storefront look.
- **Halo-lit (reverse channel letter)**: face is opaque; LEDs behind the letter cast a halo glow on the wall behind. More premium / architectural look. Costs slightly more for the same letter size.

Both use the same fundamental construction (aluminum can + LED) with different face configurations.

**Q: Do you handle the electrical work?**

A: HONBLUE crew handles the sign install (mounting, hardware, panel work). Final electrical connection (power feed, transformer wiring) is done by a licensed electrician. HONBLUE coordinates with electrical sub for permanent installations.

**Q: Do I need a permit for illuminated signage?**

A: Most jurisdictions yes, particularly in Hawaii regulated zones (Waikiki, historic districts, certain commercial zones). Illuminated signage permits are typically more complex than non-illuminated. HONBLUE supports the permit application; customer holds permit.

**Q: How long does the LED last?**

A: LED modules typically rated 50,000-100,000 hours, which translates to 5-10 years of typical commercial use. Modules are replaceable — when LEDs fail or dim, replacement is a service call, not a full sign replacement.

**Q: What happens during a power outage or hurricane?**

A: Sign loses illumination during power loss; structurally intact. Cast acrylic faces and ACM construction survive normal hurricane-zone wind events when properly mounted. Very large signs may have removal protocols for major storm warnings.

**Q: Can the sign be retrofitted to LED if it's older fluorescent or neon?**

A: Often yes — HONBLUE can retrofit existing cabinets / channel letters with LED modules. Lower energy consumption, longer life, simpler maintenance than legacy lighting. Verify per existing installation.

**Q: How long does production take?**

A: 3-6 weeks standard for channel letters (fabrication + electrical coordination + permit if needed). 4-8 weeks for complex multi-piece illuminated assemblies. Add lead time for jurisdictions with permit complexity.

## Related entries

- Substrates commonly used:
  - `aluminum-composite-material` — channel letter back panels, light box cabinets, halo-lit letter faces (brushed Dibond especially)
  - `acrylic-sheet` — translucent white face for forward-lit; clear for edge-lit; cast variant for outdoor permanent
  - `fabric-seg-banner` — backlit window with diffused fabric face
  - aluminum coil stock (NOT YET DRAFTED) — channel letter cans
  - LED modules (NOT YET DRAFTED as substrate; hardware category)
- Workflows commonly used:
  - `prepress-file-prep`
  - `cnc-router-fabricate` — letter an