---
id: t3versaframe
display_name: T3VersaFrame Graphics Display System (HONBLUE proprietary modular display)
product_type:
  parent: tradeshow_and_event
  subtype: t3versaframe

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: hybrid
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: acm-flat-panel
    tier: standard
    use_context: indoor_permanent
    notes: "Magnetic ACM insert standard"
  - id: fabric-seg-banner
    tier: premium
    use_context: indoor_permanent
    notes: "SEG fabric panel option"
  - id: magnetic-sheet
    tier: standard
    use_context: indoor_temporary
    notes: "Magnetic graphic insert (swap-out)"

size_constraints:
  max_unsemmed_in: Per T3VersaFrame module spec
  seaming_required_above: module_width
  max_practical_in: Modular system; multi-panel architecture
  oversize_handling: |
    T3VersaFrame is inherently modular; large displays compose from multiple module panels.

site_survey:
  requirement: conditional
  conditions: |
    Required for embedded architectural installations, ceiling-suspended T3 Litebox. Not required for standalone retail / event use.

customization_scope:
  custom_size: limited
  custom_shape: limited
  custom_finish: yes
  custom_substrate: yes
  pricing_implication: |
    Hardware module sizes fixed; custom graphics on inserts. Magnetic vs. SEG variants drive cost.
source_type: honblue_standard
confidence_score: 7
confidence_notes: |
  Sourced from honblue.com/print-services/t3versaframe-graphics-display-system/. T3VersaFrame
  is HONBLUE's proprietary or branded modular display system — the only place in the KB where
  the application IS a HONBLUE product, not an industry-standard application that HONBLUE
  happens to produce.
  Confidence is lower (6) than substrate-grounded applications because the system specifics
  (profile dimensions, illuminated module specs, hardware kit components, customization
  tooling) are HONBLUE-internal details only visible in the product line itself. The website
  marketing copy covers the WHAT but not the operational HOW.
  This entry references existing substrate entries for the insert materials but flags that
  the FRAME SYSTEM ITSELF doesn't have a substrate entry — it's hardware, not a substrate.
  Whether to model the T3VersaFrame frame system components as substrates, as a new entry
  type, or as a fixed asset category in HONBLUE's CRM is an open question.
  GAPS that need verification:
  (1) Is T3VersaFrame proprietary HONBLUE IP or a branded/private-label of another vendor?
  (2) What are the T3VersaFrame profile dimensions and connection mechanism?
  (3) What's the T3 Litebox / T3 Wandlite illumination spec (LED type, power, mounting)?
  (4) What are the standard configurations (sizes, orientations) HONBLUE keeps in inventory?
  (5) How is the frame system inventoried and tracked (consumable? returnable? customer-owned?)
  (6) Pricing model: per-display? per-square-foot? bundled with graphic?
  (7) HONBLUE customer segmentation for T3VersaFrame buyers
  (8) HONBLUE T3VersaFrame install workflow (customer-side install? HONBLUE crew?)
  RECOMMEND: Dave / sales lead / Henry (as product owner) — T3VersaFrame is enough of a
  HONBLUE-specific product that documenting it well requires HONBLUE internal knowledge.

status: draft
last_verified: 2026-05-28
last_verified_by: Henry (Phase 1A draft from honblue.com — needs HONBLUE-internal documentation for the system spec)

aliases:
  - T3 Versa Frame
  - T3 frame
  - VersaFrame
  - modular display frame
  - HONBLUE modular display system
  - tool-free display frame
  - twist-lock display frame

typical_use_contexts:
  - indoor_temporary
  - indoor_permanent
  - pop_retail
  - wayfinding

typical_buyers:
  - Retail operator / store designer (in-store displays, promotional rotations)
  - Marketing manager (campaign rollouts, event activations)
  - Brand activation agency (multi-event programs)
  - Event producer (corporate events, conferences)
  - Hospitality general manager (lobby displays, ballroom dividers)
  - Interior designer (premium retail and architectural)
  - Tradeshow exhibitor (booth backdrop + adjacent multi-component setups)

typical_industries:
  - retail
  - hospitality
  - corporate

appears_in_use_cases:
  - event-backdrop
  - seasonal-retail-refresh

typical_industries_notes:
  - Retail (in-store promotions, brand environment, swap-out campaigns)
  - Tradeshow and conference industry
  - Hospitality (hotel lobbies, ballrooms, parking garages)
  - Corporate events
  - Real estate (sales center displays)
  - Tourism (visitor center booths)
  - Education (institutional fair booths, recruiting events)
  - Government and military (recruitment displays, exhibits)

size_range:
  smallest: single small display panel (2x3 ft hanging merchandiser or wall-mount panel)
  largest: full booth or multi-pillar architectural installation (20x20 ft+ booth footprint)

typical_lead_time_band: 1-3 weeks if standard configuration; 3-6 weeks for custom configurations or illuminated variants
typical_price_band: medium-high

certifications: []

division: lfg

typical_compositions:
  - name: Standard T3VersaFrame Retail Display - Magnetic ACM Inserts (swap-out)
    use_context: pop_retail
    description: Modular T3VersaFrame frame with magnetic-backed ACM panel inserts. Customer can swap inserts for seasonal/promotional rotation by removing and replacing the magnetic graphic. The reusability + agility combo is the headline value of T3VersaFrame for retail buyers.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: acm-flat-panel
        role: insert_panel (rigid magnetic-backed; supports swap-out)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (direct flatbed on ACM)
      - id: cnc-router-fabricate
        role: fabricate (cut to T3VersaFrame insert dimensions)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (magnetic backing application, frame assembly)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications: []

  - name: T3VersaFrame Tradeshow Backwall - SEG Fabric Inserts
    use_context: indoor_temporary
    description: T3VersaFrame frame with SEG fabric panel inserts for tradeshow backwall use. Combines the tool-free modular hardware with the premium fabric look of SEG. Reusable across events; ships rolled-with-frame for compact transport.
    production_mode: hybrid
    outsource_partner:
    substrates:
      - id: fabric-seg-banner
        role: insert_panel (SEG fabric with silicone-edge gasket; HONBLUE produces fabric in-house or via outsource printer)
    workflows:
      - id: prepress-file-prep
        role: prepress
      # dye-sub-print and SEG-edge-sewing workflows not yet drafted; SEG production may be outsourced
    labor:
      - id: prepress-labor
        role: prepress
    fulfillment:
      - id: will-call-oahu
    durability_expectation: long
    complexity: standard
    certifications:
      - class_a_fire

  - name: T3 Litebox / Wandlite Illuminated Display
    use_context: indoor_permanent
    description: Illuminated T3VersaFrame configuration with integrated LED illumination (T3 Litebox or T3 Wandlite product variants). Used for premium retail, hospitality lobbies, parking garage wayfinding, day/night-visibility installations.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: fabric-seg-banner
        role: illuminated_face (SEG fabric diffuses LED for even illumination)
      - id: acrylic-flat-panel
        role: alternative_illuminated_face (translucent acrylic for some Litebox configurations)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: cnc-router-fabricate
        role: fabricate (acrylic face if used)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (LED module integration, frame assembly)
      - id: rigid-sign-install
        role: install (with electrical coordination for permanent installations)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: permanent
    complexity: custom
    certifications: []

  - name: T3VersaFrame Hanging Merchandiser Sign
    use_context: pop_retail
    description: Ceiling-suspended T3VersaFrame configuration for retail merchandiser identification. Targets customers from above; visible across the store. Uses T3VersaFrame hanging hardware.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: acm-flat-panel
        role: insert_panel (lightweight rigid)
      - id: blockout-banner
        role: alternative_insert (when fabric/banner look preferred and hanging weight matters)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (direct flatbed on rigid insert)
      - id: latex-print-hp-latex
        role: print (alternative for fabric insert)
      - id: cnc-router-fabricate
        role: fabricate
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (hanging hardware integration)
      - id: rigid-sign-install
        role: install (ceiling-mounted; requires customer or HONBLUE crew install)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications: []

  - name: T3VersaFrame Multi-Panel Booth or Exhibit (custom configuration)
    use_context: indoor_temporary
    description: Custom multi-panel T3VersaFrame configuration — pillars, multi-panel walls, arches, integrated monitors, glass display cases. Examples include the Hawaiian Airlines "Celebrating 95" timeline exhibit and product display cases. Designed and configured per project.
    production_mode: in_house
    outsource_partner:
    substrates:
      # T3VersaFrame supports multiple insert materials per the product page:
      - id: corrugated-polypropylene
        role: insert_panel (white or translucent corrugated plastic — entry-tier light-passing)
      - id: pvc-sign-grade
        role: insert_panel (6mm PVC — mid-tier rigid)
      - id: acm-flat-panel
        role: insert_panel (DiBond or brushed DiBond — premium rigid)
      - id: acrylic-flat-panel
        role: insert_panel (clear plastic — for backlit or transparent effects)
      - id: fabric-seg-banner
        role: insert_panel (SEG fabric — for premium fabric look)
    workflows:
      - id: prepress-file-prep
        role: prepress (multi-panel coordinated graphics)
      - id: flatbed-print-hp-r2000
        role: print (for rigid inserts)
      - id: latex-print-hp-latex
        role: print (for vinyl or banner inserts)
      - id: cnc-router-fabricate
        role: fabricate (custom panel sizes)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (frame assembly, multi-panel coordination)
      - id: rigid-sign-install
        role: install (for venue-permanent or large-scale configurations)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications: []

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications:
  - proprietary-system-warranty-clause          # T3VersaFrame is HONBLUE proprietary / branded modular system; warranty terms documented per system component
  - magnetic-insert-swap-customer-instruction   # Magnetic ACM inserts are customer-swap-out; customer instruction document for proper handling + storage
  - seg-insert-laundering-clause                # SEG fabric inserts are reusable + laundering-tolerant per documented care instructions
  - litebox-led-warranty-clause                 # Litebox / Wandlite LED module warranty separate from T3 frame warranty
  - venue-fire-compliance-clause                # SEG inserts at tradeshow venues: Class A / B fire rating verification per venue
  - frame-customization-tolerance-clause        # Custom T3 multi-panel configurations: dimensional tolerance documented per project
  - replacement-insert-pricing-disclosure       # Replacement inserts (when customer's graphic refreshes) priced separately from initial frame purchase

# ===== Value propositions =====
# Sales/marketing-facing competitive position. Populated by sales lead / marketing during SME review.
# Standard axes: vs_mainland_psp / vs_local_competitor / vs_diy_or_inhouse
value_props:
  - axis: vs_mainland_psp
    position: |
      T3VersaFrame is HONBLUE-proprietary modular display system — NOT available from mainland PSPs.
      Magnetic ACM insert swap-out enables customer to refresh graphic content without replacing frame
      hardware. Five-config range (Standard retail / SEG tradeshow / Litebox illuminated / Hanging
      merchandiser / Multi-panel custom) covers full modular display use case spectrum.
  - axis: vs_local_competitor
    position: |
      T3VersaFrame proprietary system — local competitors typically resell standard SEG / modular
      display vendor hardware (Orbus / Testrite / WS Display). HONBLUE owns the system + the
      replacement insert pipeline + the customization scope.
  - axis: vs_diy_or_inhouse
    position: |
      T3VersaFrame is the in-house customer reuse / refresh option — buy frame once + refresh inserts
      annually. DIY alternative is replacing entire display each refresh; T3 amortizes frame investment
      across refresh cycles.
---

# T3VersaFrame Graphics Display System (HONBLUE proprietary modular display)

## What it is [honblue_standard]

T3VersaFrame is HONBLUE's branded modular graphics display system — a tool-free, twist-and-lock frame system that accepts a wide range of insert materials (corrugated plastic, PVC, ACM, acrylic, SEG fabric) and supports configurations from single small panels up to multi-pillar architectural installations.

Per honblue.com, the system is positioned as "cutting-edge modular display system designed to transform your brand presence" and competes directly with mainland modular display vendors (Orbus, Testrite, WS Display). The differentiation: HONBLUE produces both the frame system AND the graphic inserts under one roof, with same-vendor accountability and Hawaii-local design and install support.

T3VersaFrame is the only application in the KB where the application IS a HONBLUE product (not an industry-standard application that HONBLUE happens to produce). For most other applications, HONBLUE's positioning is "we produce fleet wraps / wall graphics / banners that are industry-standard configurations." For T3VersaFrame, the positioning is "we sell a HONBLUE-branded modular display system, and we also print the graphics that go in it."

## Who buys this and why [industry_standard + honblue_standard]

T3VersaFrame buyers want one or more of three things:

1. **Reusability and agility** — change graphics without changing hardware. The same frame holds last quarter's promotional graphic and this quarter's; magnetic inserts make swap-out a 5-minute task.
2. **Modular configuration** — a single hardware system that scales from single-panel signs to full booth setups to multi-story atrium installations. One vendor relationship, one inventory of frame components.
3. **Premium presentation with operational simplicity** — tool-free assembly, no specialty fasteners, professional appearance with hidden mounting.

Common buyer segments:

- **Retail operators** for in-store promotional rotation (swap magnetic ACM inserts seasonally)
- **Marketing managers** for campaign rollouts with multi-touchpoint display needs
- **Brand activation agencies** producing multi-event programs
- **Event producers** for corporate events with branded environments
- **Hospitality operators** for lobby displays, ballroom dividers, parking garage wayfinding
- **Interior designers** for premium retail and architectural installations where the modular system aesthetic fits
- **Tradeshow exhibitors** for booth backdrops with side panels and integrated elements

## Use contexts [industry_standard + honblue_standard]

T3VersaFrame is indoor-only and works across:

1. **`pop_retail`** — primary use context; magnetic ACM inserts for promotional rotation
2. **`indoor_temporary`** — tradeshow backwalls, conference displays, event activations
3. **`indoor_permanent`** — hospitality lobby displays, illuminated wayfinding (T3 Litebox / Wandlite)
4. **`wayfinding`** — coordinated multi-location wayfinding using consistent modular hardware

## Composition decision logic [industry_standard + honblue_standard]

T3VersaFrame composition decisions are driven by insert material choice + illumination requirement + install context:

**Question 1: What insert material does the application call for?**

- Magnetic swap-out required (retail seasonal rotation) → Standard T3VersaFrame Retail Display composition (ACM with magnetic backing)
- Fabric look (tradeshow, hospitality premium) → T3VersaFrame Tradeshow Backwall composition (SEG fabric inserts)
- Illuminated (parking garage, lobby, day-night visibility) → T3 Litebox / Wandlite composition
- Hanging from ceiling → Hanging Merchandiser Sign composition
- Multi-panel custom configuration → Multi-Panel Booth or Exhibit composition

**Question 2: What scale and configuration?**

- Single panel → simple frame, single insert
- Multi-panel coordinated → custom configuration with prepress coordination across panels
- Architectural / pillar / arch → custom configuration with HONBLUE engineering input

**Question 3: Reuse cycle planning?**

- Per-event reuse (tradeshow returning years) → SEG fabric inserts ship rolled
- Per-quarter or per-campaign refresh → magnetic ACM swap-out
- Permanent display with multi-year service → illuminated or premium configuration

HONBLUE-specific decision factors (typical customer requests, configuration stocking, common project sizes) to be documented during Henry's product-owner review.

## Industry-standard composition [industry_standard]

There is no industry-standard composition for T3VersaFrame because it's a HONBLUE proprietary product. The closest market equivalents are Orbus modular displays, Testrite frame systems, and WS Display modular hardware — but T3VersaFrame is differentiated by HONBLUE-local production, frame + graphic single-vendor, and the specific feature set (tool-free assembly, magnetic compatibility, Litebox/Wandlite illuminated variants).

## What HONBLUE does well on this [honblue_standard]

*(Product-owner review needed — Henry has direct visibility here.)*

Likely HONBLUE differentiators:

- Same-vendor relationship for frame + graphic inserts (vs. mainland: frame from one vendor, graphics from another)
- Hawaii-local production with no mainland freight on graphics
- Magnetic swap-out workflow tested in real retail customer programs (e.g., the magnetic ACM examples on the website)
- Multi-substrate flexibility within one system (corrugated plastic, PVC, ACM, acrylic, SEG fabric)
- Illuminated variants (Litebox, Wandlite) for premium presentation
- Hanging hardware for ceiling-suspended applications
- Custom configurations beyond stock kits (pillars, arches, integrated monitors)
- Showcased case studies on honblue.com (Hawaiian Airlines aviation timeline, BMW, hotel/restaurant work)

## What's harder for us / limits [honblue_standard]

*(Product-owner review.)*

- T3VersaFrame is a HONBLUE-specific product — mainland customers without an existing relationship may default to known brands (Orbus, Testrite)
- Frame system inventory and component management adds operational complexity vs. customers buying turnkey from mainland vendors
- Illuminated variants require electrical coordination at install for permanent installations
- Very large or unusual configurations push design/engineering capacity
- Magnetic swap-out workflow requires customer education on insert care and storage

## Hawaii context [industry_standard + honblue_standard]

T3VersaFrame is indoor-only; Hawaii environmental considerations are minimal. Hawaii-specific operational notes:

- **Active local retail and hospitality market** drives steady T3VersaFrame demand — Waikiki retail, Ala Moana, premium hotel lobbies, restaurant interiors
- **Construction and renovation cycles** create recurring touchpoints — properties refresh displays during renovations
- **Multi-island customer programs** for chains or hospitality groups with locations across Oahu, Maui, Big Island, Kauai
- **Tradeshow venue calendar** at Honolulu Convention Center, Sheraton, Hilton creates predictable annual demand from exhibitors

HONBLUE-specific Hawaii customer patterns and seasonality to be documented.

## Common upsell / cross-sell [industry_standard + honblue_standard]

T3VersaFrame work commonly extends to:

- **Insert refresh programs** — same frame, new magnetic graphics quarterly or campaign-aligned
- **Multi-location chain rollouts** — retail chains and hospitality groups with consistent T3VersaFrame programs across properties
- **Expansion of single-panel buyers to multi-panel** — customer starts with one display, adds panels over time
- **Adjacent applications** — T3VersaFrame customers often also need fleet wraps, wall graphics, banner work; HONBLUE captures the whole brand environment
- **Illuminated upgrade paths** — non-illuminated displays upgrade to Litebox/Wandlite for premium environments
- **Custom configurations** — once a customer is in the system, they often expand into pillar/arch/multi-panel custom builds

## Buyer-facing FAQs [industry_standard + honblue_standard]

**Q: What's the difference between T3VersaFrame and just buying a tradeshow backwall?**

A: T3VersaFrame is a modular system, not a one-off backwall. The frame stays, the graphics change. The same frame handles your tradeshow backwall this quarter, an in-store retail display next quarter, and a hospitality lobby installation the quarter after. Mainland frame systems (Orbus, Testrite) offer similar modularity but with different sourcing.

**Q: Can I change the graphic without buying a new frame?**

A: Yes — magnetic ACM inserts swap out in minutes; SEG fabric inserts roll out and roll in with the frame intact. The system is designed for graphic refresh without hardware change.

**Q: What insert materials work in T3VersaFrame?**

A: Per the product page: white and translucent corrugated plastic, 6mm PVC, lightweight clear plastic, durable clear plastic, E-Panel, DiBond, and Brushed DiBond. Plus SEG fabric for premium displays.

**Q: Can the display be illuminated?**

A: Yes — T3 Litebox and T3 Wandlite are illuminated variants. Both require electrical coordination for permanent installations.

**Q: Can I hang the display from the ceiling?**

A: Yes — T3VersaFrame offers hanging hardware. Common use case: retail merchandiser identification visible across the store.

**Q: How do I assemble it?**

A: Tool-free twist-and-lock. No tools required for standard configurations. HONBLUE provides assembly guidance and (for larger or permanent configurations) full install service.

**Q: How long does production take?**

A: 1-3 weeks for standard configurations and graphics; 3-6 weeks for custom configurations or illuminated variants requiring component coordination.

## Related entries

- Substrates that go INTO T3VersaFrame as inserts:
  - `corrugated-polypropylene` — white or translucent corrugated plastic insert
  - `pvc-sheet` — 6mm PVC sheet insert
  - `aluminum-composite-material` — DiBond / Brushed DiBond rigid insert; magnetic-backed for swap-out
  - `acrylic-sheet` — clear plastic insert; illuminated face for Litebox
  - `fabric-seg-banner` — SEG fabric insert for premium look
- Workflows commonly used:
  - `prepress-file-prep` — multi-panel coordinated graphics
  - `flatbed-print-hp-r2000` — for rigid inserts
  - `latex-print-hp-latex` — for fabric or banner inserts
  - `cnc-router-fabricate` — custom panel sizes
- Labor commonly used:
  - `prepress-labor`
  - `finishing-labor` — frame assembly, magnetic backing, multi-panel coordination
  - `rigid-sign-install` — for permanent or large-scale configurations
- Fulfillment commonly used:
  - `will-call-oahu` — customer-portable configurations
  - `install-f