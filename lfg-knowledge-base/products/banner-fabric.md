---
id: banner-fabric
display_name: Fabric Banner (SEG / tensioned-frame)
product_type:
  parent: banners
  subtype: banner_fabric

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: hybrid
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: fabric-seg-banner
    tier: standard
    use_context: indoor_permanent
    notes: "Polyester SEG fabric; dye-sub printed"

size_constraints:
  max_unsemmed_in: Per-fabric-roll-width and dye-sub press capacity
  seaming_required_above: fabric_width
  max_practical_in: Multi-panel SEG framework up to room-scale
  oversize_handling: |
    SEG fabric inherently panel-based; large displays use multi-panel SEG framework with silicone-edge joints.

site_survey:
  requirement: conditional
  conditions: |
    Required for permanent architectural fabric, multi-panel framework, ceiling-suspended installs. Not required for standalone SEG banner / step-and-repeat.

customization_scope:
  custom_size: yes
  custom_shape: limited
  custom_finish: yes
  custom_substrate: no
  pricing_implication: |
    SEG fabric is dye-sub workflow (in_house vs. outsourced TBD). Hardware adds frame system cost.
source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Sourced from industry-standard fabric-banner / SEG composition logic and the `fabric-seg-banner`
  substrate entry built in sub-batch 5.
  Confidence is lower than other applications (6) because the production_mode is unresolved —
  whether HONBLUE has in-house dye-sub capability or outsources to a specialty printer
  materially affects the composition workflow, pricing, and lead time. This entry assumes
  the production_mode is currently UNKNOWN and presents the application accordingly.
  GAPS that need verification:
  (1) HONBLUE dye-sub production capability (in_house vs. outsourced)
  (2) HONBLUE preferred SEG frame system relationships (Orbus / WS Display / Testrite per vocab)
  (3) HONBLUE outsource printer relationships if not in_house
  (4) HONBLUE typical fabric-banner customer segmentation (tradeshow exhibitors? hospitality?)
  (5) HONBLUE pricing approach for fabric banner work
  (6) Lead time when outsourced (typically 1-2 weeks production + freight)
  RECOMMEND: production manager + sales lead review — this application's compositions depend
  on the in_house vs. outsourced decision and should reflect HONBLUE's actual workflow.
status: draft
last_verified: 2026-05-27
last_verified_by: Henry (Phase 1A draft — production_mode unresolved; needs SME clarification)

typical_use_contexts:
  - indoor_temporary
  - indoor_permanent

typical_buyers:
  - Tradeshow exhibitor / marketing manager
  - Event producer (corporate event, conference, gala)
  - Interior designer / architect (premium indoor architectural)
  - Hospitality general manager (hotel ballroom, restaurant interior)
  - Retail flagship designer (brand-store interiors)
  - Brand activation agency (experiential marketing)
  - Conference / convention organizer

typical_industries:
  - hospitality
  - corporate
  - agencies
  - nonprofit-education
  - retail

appears_in_use_cases:
  - sales-center-buildout
  - event-backdrop
  - fundraiser-event-package

typical_industries_notes:
  - Tradeshow and conference industry
  - Corporate events
  - Hospitality (hotels, resorts, restaurants)
  - Retail flagship and brand stores
  - Experiential marketing agencies
  - Architectural and interior design firms

size_range:
  smallest: small banner stand insert (24x80in retractable)
  largest: full tradeshow backwall (10x20ft and larger via seamed assemblies)

typical_lead_time_band: 1-2 weeks production (if outsourced, +freight); in_house compresses to standard LFG turnaround
typical_price_band: medium-high

certifications:
  - class_a_fire (most SEG fabrics; verify per specific product)

division: lfg

typical_compositions:
  - name: Tradeshow Booth Backwall - Standard SEG
    use_context: indoor_temporary
    description: Standard tradeshow backwall composition. SEG fabric panels mounted into aluminum-extrusion frame. Reusable across multiple events. Frame system typically supplied by manufacturer (Orbus, WS Display, Testrite); HONBLUE produces or sources the fabric.
    production_mode: hybrid                          # HONBLUE produces design/prep; dye-sub print may be in_house or outsourced
    outsource_partner:                              # populate if dye-sub or SEG-sewing is outsourced (e.g., orbus, ws_display, testrite, or specialty dye-sub printer)
    substrates:
      - id: fabric-seg-banner
        role: print_film
    workflows:
      - id: prepress-file-prep
        role: prepress
      # dye-sub-print and SEG-edge-sewing workflows not yet drafted; flagged
    labor:
      - id: prepress-labor
        role: prepress
    fulfillment:
      - id: will-call-oahu
    durability_expectation: long
    complexity: standard
    certifications:
      - class_a_fire

  - name: Indoor Hospitality / Architectural SEG Display
    use_context: indoor_permanent
    description: Premium architectural fabric installation in hotel ballroom, restaurant interior, retail flagship, or corporate lobby. Often part of a larger interior-design specification with multiple SEG panels. Class A fire-rated material typically required for commercial interior code.
    production_mode: hybrid
    outsource_partner:
    substrates:
      - id: fabric-seg-banner
        role: print_film
    workflows:
      - id: prepress-file-prep
        role: prepress
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install (architectural SEG install overlaps with wall-graphic-install in skill set)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - class_a_fire

  - name: Retractable Banner Stand (single-panel SEG)
    use_context: indoor_temporary
    description: Single-panel SEG or printed-fabric banner mounted in a retractable banner stand for tradeshow, conference, or event use. Standard sizes (typically 33in or 36in wide x 80in tall). Customer-portable; reusable.
    production_mode: outsourced                      # most retractable banner stand programs are turnkey from specialty vendors
    outsource_partner:                              # likely orbus or similar; verify
    substrates:
      - id: fabric-seg-banner
        role: print_film
    workflows:
      - id: prepress-file-prep
        role: prepress
    labor:
      - id: prepress-labor
        role: prepress
    fulfillment:
      - id: will-call-oahu
    durability_expectation: medium
    complexity: standard
    certifications: []

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications:
  - dye-sub-color-tolerance-disclosure          # Dye-sub color profile and fabric lot variation: batch-to-batch color match very close but not perfect
  - venue-fire-compliance-clause                # Most convention centers + hospitality venues require Class A / B fire-rated fabric; verify per venue
  - frame-hardware-vendor-coordination-clause   # SEG aluminum-extrusion frame typically vendor-sourced (Orbus / WS Display / Testrite); coordination scope varies
  - in-house-vs-outsourced-dye-sub-disclosure   # Production mode (in-house vs outsourced dye-sub) affects lead time + pricing; documented per project
  - silicone-edge-gasket-tolerance-clause       # SEG silicone-edge-sewn gasket fit to frame channel has dimensional tolerance; minor variation may cause frame insertion friction
  - reusable-fabric-laundering-clause           # SEG fabric is reusable + laundering-tolerant; documented care instructions for customer between events

# ===== Value propositions =====
# Sales/marketing-facing competitive position. Populated by sales lead / marketing during SME review.
# Standard axes: vs_mainland_psp / vs_local_competitor / vs_diy_or_inhouse
value_props:
  - axis: vs_mainland_psp
    position: |
      Local production turnaround for recurring Hawaii-based tradeshow exhibitors + hospitality SEG
      installations. Mainland PSPs typically ship SEG components with extended lead time + freight;
      HONBLUE handles design → print → frame → install locally.
  - axis: vs_local_competitor
    position: |
      Three-tier SEG range (Tradeshow backwall / Hospitality architectural / Retractable banner stand)
      with frame system vendor coordination (Orbus / WS Display / Testrite). Reusable fabric format
      supports multi-event customer base with rolled-storage between deployments.
  - axis: vs_diy_or_inhouse
    position: |
      SEG fabric production requires dye-sub print + silicone-edge-sewing + frame integration. DIY
      shops typically can't deliver the integrated SEG product; HONBLUE handles fabric production +
      frame integration + install as one scope.
---

# Fabric Banner (SEG / tensioned-frame)

## What it is [industry_standard]

A fabric-based banner that mounts into a tensioned aluminum-extrusion frame via a silicone-edge gasket sewn around its perimeter. The system is called SEG (Silicone Edge Graphics). The fabric is polyester knit, printed via dye-sublimation, and the result is a flat, taut, wrinkle-free display that has a distinctive "premium fabric" appearance very different from vinyl banner with grommets.

SEG fabric banner is the industry standard for tradeshow displays, conference backdrops, retail flagship and hospitality architectural fabric installations, and any indoor display where the customer values reusability, premium presentation, and the frame-based mounting aesthetic.

## Who buys this and why [industry_standard]

SEG fabric banner buyers are concentrated in segments where premium presentation and reusability matter:

- **Tradeshow exhibitors** — buy SEG backdrops for booth displays; reuse across multiple events; the fabric ships rolled between events
- **Corporate event producers** — stage backdrops, brand-environment installations
- **Hospitality interior designers** — premium fabric installations for hotel ballrooms, lobbies, restaurant interiors
- **Retail flagship designers** — brand-store fabric panels, decorative architectural elements
- **Brand activation agencies** — pop-up retail and experiential marketing with high production value
- **Conference and convention organizers** — branded stage and lobby fabric displays

The buyer's job-to-be-done typically involves one or more of:

- "I want a tradeshow backdrop that looks premium and ships easily between events"
- "I need a hospitality interior installation with no visible mounting hardware"
- "I want to reuse our brand display across many events without re-buying it each time"
- "The customer specified fabric — vinyl banner won't meet the visual requirement"

The decision to specify SEG fabric is almost always design-led (vs. price-led for vinyl banner) — interior designers, architects, and event producers know the product category by name and specify it directly.

## Use contexts [industry_standard]

SEG fabric is indoor-only (dye-sub print is UV-sensitive; tensioned-frame system isn't outdoor-rated). Two primary use contexts:

1. **`indoor_temporary`** — tradeshow booths, conference displays, rotating event backdrops, retractable banner stands; reusable across multiple events
2. **`indoor_permanent`** — architectural fabric installations in hospitality, retail flagship, corporate lobbies; multi-year service life

## Composition decision logic [industry_standard + honblue_standard]

SEG fabric decision-making is fundamentally different from vinyl banner because the product is design-led and frame-system-dependent.

**Question 1: Is the customer requirement specifically SEG fabric, or is fabric look just a preference?**

- Specifically SEG (frame system mentioned, tradeshow context, designer/architect spec) → continue to Question 2
- Fabric look but no frame requirement → consider whether vinyl banner with premium finishing meets the need; SEG may be unnecessary cost

**Question 2: What's the install context?**

- Tradeshow backwall or modular booth → Tradeshow Booth Backwall composition; coordinate with customer's existing or new frame system
- Retractable banner stand (portable, single-panel) → Retractable Banner Stand composition; typically turnkey from specialty vendors
- Architectural / hospitality / retail flagship install → Indoor Hospitality / Architectural SEG Display composition; multi-panel, professional install

**Question 3: Does HONBLUE produce in_house or outsource?**

(Critical for cost and lead time but doesn't change which composition; affects production_mode field.)

- HONBLUE has dye-sub: in_house production possible
- HONBLUE outsources: typical 1-2 week production + freight added to lead time
- For frame system itself: typically outsourced (Orbus, WS Display, Testrite are common frame system manufacturers)

**HONBLUE-specific decision factors to be documented:**

- Whether HONBLUE has in_house dye-sub print capability
- Which SEG frame systems HONBLUE works with as preferred partners
- Whether retractable banner stands are typically resold as turnkey product vs. HONBLUE producing the fabric panel only

## Industry-standard composition [industry_standard]

The consensus LFG-industry recipe for tradeshow SEG backwall (the Tradeshow Booth Backwall composition above):

- **Substrate**: SEG fabric (polyester knit with sewn silicone-edge gasket)
- **Print**: dye-sublimation (separate process from latex/UVgel; specialty printers or in-house dye-sub equipment)
- **Frame system**: matching aluminum-extrusion frame with corresponding silicone-edge slot (4.5mm standard for most SEG systems)
- **Install**: customer-side (tradeshow display systems are customer-portable) OR HONBLUE crew (architectural installations)
- **Re-use**: SEG fabric designed for multiple install/remove cycles; same fabric reused across events

Industry-standard production for shops without in-house dye-sub:

- Design and prepress at HONBLUE
- Dye-sub print + SEG sewing outsourced to specialty printer (Indy Imaging, Fabric Sign Guys, others)
- Frame system sourced from frame manufacturer (Orbus, WS Display, Testrite)
- Customer handoff at HONBLUE; customer-side install for tradeshow displays

## What HONBLUE does well on this [honblue_standard]

*(SME-review layer — populated when production manager / sales lead reviews.)*

Likely HONBLUE differentiators (verify with SME):

- Hawaii-local design and account-management vs. mainland specialty printers
- Bundle SEG with other LFG products in larger commercial customer projects
- Same-vendor benefit for hospitality / retail customers who also need vinyl banner, wall graphics, signage
- Local customer education on SEG vs. vinyl banner trade-offs

If HONBLUE has in_house dye-sub:

- Compressed lead time vs. mainland-outsourced production
- Hawaii-local quality control on SEG fabric production
- More competitive pricing (no mainland production markup)

If HONBLUE is outsourced:

- Acknowledged outsource relationship; transparent customer expectation-setting on lead time
- Specialty printer relationships likely competitive vs. customer going direct to mainland printer

## What's harder for us / limits [honblue_standard]

*(SME-review layer.)*

- Dye-sub equipment investment is significant if HONBLUE adds in_house capability
- Outsourced production limits margin and lead-time control
- SEG frame system relationships are vendor-dependent (Orbus, WS Display, Testrite each have their own catalog and pricing)
- Color match between dye-sub and HONBLUE's other LFG output may show subtle variation due to different print processes
- Mainland tradeshow exhibitors may have established relationships with mainland SEG printers; HONBLUE positioning needs differentiation beyond just being local

## Hawaii context [industry_standard + honblue_standard]

Hawaii-specific SEG considerations:

- **Hawaii tradeshow market**: significant local tradeshow and conference activity (Honolulu Convention Center, Sheraton, Hilton venues); local SEG production avoids mainland-shipping lead time
- **Hospitality construction pipeline**: active hotel and resort renovation/buildout creates strong fabric-banner demand for guest-area, lobby, ballroom installations
- **Tourist-economy retail**: high-end retail flagships in Waikiki, Ala Moana, premium hotel arcades drive SEG demand for brand-store fabric installations
- **Outsourcing-to-mainland lead time**: if HONBLUE outsources dye-sub, freight time to/from mainland adds 5-10 business days; meaningful for tradeshow customers with tight event timelines

## Common upsell / cross-sell [industry_standard]

SEG fabric work commonly extends to:

- **Multi-panel SEG installs** — tradeshow booths typically have 3-7 fabric panels in a modular system; customer adds panels over time
- **Re-skin programs** — same SEG frame, new fabric for refreshed brand or new campaign; recurring revenue
- **Other tradeshow products** — modular display hardware, retractable banner stands, table covers, brochure stands
- **Adjacent hospitality LFG work** — wall graphics, signage, ADA for the same hospitality project
- **Brand-environment programs** — corporate customer with recurring SEG needs across event seasons

## Buyer-facing FAQs [industry_standard + honblue_standard]

**Q: What's the difference between SEG fabric and vinyl banner?**

A: Three main differences:

- **Appearance**: SEG fabric has a premium fabric look with no visible mounting hardware (held in tension by the frame); vinyl banner has visible grommets, hems, and mounting points
- **Mounting**: SEG fabric requires a matching aluminum-extrusion frame; vinyl banner hangs with grommets or attaches with various hardware
- **Reusability**: SEG fabric is designed for repeated install/remove cycles in the frame; vinyl banner is typically a one-or-few-use product

SEG costs more (substrate, sewing, frame system) but the visual outcome and reusability justify the cost for the right use case.

**Q: Can I keep using the same SEG fabric for years?**

A: Yes — SEG fabric is purpose-built for multiple install/remove cycles. The same fabric can be tensioned into the frame, removed for transport between events, and re-tensioned many times. With proper care (rolled storage, gentle handling at the silicone edge), 5+ years of use is reasonable.

**Q: How do I clean SEG fabric?**

A: SEG fabric is washable with specific care (mild detergent, cool water, air-dry). Avoid harsh chemicals, high heat, or aggressive scrubbing — these damage the dye-sub print. HONBLUE-specific care guidance to be documented.

**Q: What sizes can you do?**

A: Standard dye-sub press width is up to 60 inches seamless; some specialty presses go to 118 inches or 188 inches. Larger SEG panels are sewn from multiple pieces (visible seams). Frame systems accommodate various panel sizes.

**Q: What's the lead time?**

A: Significantly longer than vinyl banner if outsourced (1-2 weeks production + freight). If HONBLUE has in_house dye-sub, lead time compresses to standard LFG turnaround. HONBLUE-specific lead time to be documented per production mode.

**Q: Do you handle the frame system too?**

A: Frame systems are typically sourced from specialty manufacturers (Orbus, WS Display, Testrite). HONBLUE coordinates frame procurement OR customer brings their existing frame system and HONBLUE produces fabric to match.

## Related entries

- Substrates commonly used:
  - `fabric-seg-banner` — primary substrate (polyester knit with silicone-edge sewn perimeter)
- Workflows commonly used:
  - `prepress-file-prep` — design and color preparation
  - `dye-sub-print` (NOT YET DRAFTED) — specialty print process
  - SEG-edge-sewing (NOT YET DRAFTED) — specialty finishing
- Labor commonly used:
  - `prepress-labor`
  - `wall-window-graphic-install` — for architectural SEG installs (overlaps in skill)
- Fulfillment commonly used:
  - `will-call-oahu` — most common for customer-portable tradeshow products
  - `install-fulf