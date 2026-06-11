---
id: window-graphic
display_name: Window Graphic
product_type:
  parent: window_graphics
  subtype: window_graphic

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: hybrid
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: 3m-ij40
    tier: standard
    use_context: indoor_permanent
    notes: "Standard printed window vinyl"
  - id: 3m-ij8150-clearview
    tier: premium
    use_context: indoor_permanent
    notes: "Optically clear cast; high-end window work"
  - id: 3m-8170-perforated-window
    tier: specialty
    use_context: outdoor_permanent
    notes: "One-way vision (P40 / P50 perforated)"
  - id: 3m-fasara-glass-finishes
    tier: specialty
    use_context: indoor_permanent
    notes: "Pre-decorated polyester decorative film (not printable)"
  - id: briteline-printable-static-cling
    tier: budget
    use_context: indoor_temporary
    notes: "No-adhesive static cling for short-cycle retail / cooler / temporary window decals"
  - id: 3m-40c-114r-clear-controltac
    tier: standard
    use_context: indoor_permanent
    notes: "Clear adhesive for second-surface (interior-mounted, reads from front of glass) — distinct workflow from exterior-mount"
  - id: 3m-8993-scotchgard-anti-graffiti
    tier: specialty
    use_context: outdoor_permanent
    notes: "Anti-graffiti overlaminate for high-vandalism storefronts / transit-adjacent windows"
size_constraints:
  max_unsemmed_in: 54 x roll-length
  seaming_required_above: 54_width
  max_practical_in: 240 x 1000 (seamed assembly)
  oversize_handling: |
    Above 54-inch width: produced in panels with 2-3 inch overlap seams. Match-cut at install. Above max_practical: refer to building-wrap product or outsource.

site_survey:
  requirement: conditional
  conditions: |
    Required for large-format storefront, multi-window programs, perforated one-way vision installs (visibility check). Not required for standard single-window decals.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: yes
  pricing_implication: |
    Substrate selection by use (clear / perforated / frosted). Custom shape via Zund.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from industry-standard window-graphic composition logic, the 3M MCS warranty framework
  (documented in `3m-mcs-warranty-bulletin`), and the window-substrate entries built across B3
  (`3m-8170-perforated-window`, `3m-ij8150-clearview`, `3m-fasara-glass-finishes`) and B8
  (`flexcon-6180-window-system` two-part interior-mounted system, `flexcon-jetbond-uvj210`
  single-part retail / POP / tradeshow window film).
  Confidence raised from 7 → 8 in P1-1 refresh: FLEXcon B8 compositions added (two-sided
  right-read interior-mounted system + single-part retail / POP film); window-graphic now
  covers FIVE non-interchangeable substrate types vs Phase 1A's three.
  The five substrate types solve different visual problems and are NOT interchangeable:
  - 3M 8170 perforated = one-way vision through full coverage (exterior or interior mounted)
  - 3M IJ8150 clear view = selective transparency with full clarity in unprinted areas
  - 3M Fasara = pre-decorated film (not printable; design selected from catalog; wet-applied)
  - FLEXcon 6180 + DF492211 = two-sided right-read interior-mounted (both-sides readable)
  - FLEXcon JETbond UVJ210 = single-part retail / POP / tradeshow opaque window film
  Final raise to 9 pending SME confirmation of HONBLUE Fasara wet-application capability +
  white-ink press path + FLEXcon stocking.
  GAPS that need verification:
  (1) HONBLUE-specific window-graphic buyer types and customer segmentation
  (2) HONBLUE field experience on storefront vs. vehicle vs. architectural window installs
  (3) Whether HONBLUE handles Fasara wet-application install in-house or subs out (affects composition)
  (4) Local Hawaii vehicle-window perforation regulations (some jurisdictions restrict)
  (5) HONBLUE white-ink capability on press (affects IJ8150 visual outcome)
  (6) HONBLUE customer education materials on the three substrate options
  RECOMMEND: Stan + install lead + sales lead review for honblue_standard layer.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P1-1 refresh — FLEXcon 6180 two-part interior-mounted system + JETbond UVJ210 single-part retail / POP added)

aliases:
  - window vinyl
  - window decal
  - window wrap
  - storefront graphic
  - storefront window graphic
  - window film (when printed graphic intended)
  - perforated window graphic
  - one-way vision graphic
  - window cling (informal — often refers to clear view)
  - window cover-up

typical_use_contexts:
  - indoor_permanent
  - indoor_temporary
  - outdoor_temporary
  - outdoor_permanent
  - fleet
  - wayfinding

typical_buyers:
  - Retail store owner / operator (storefront branding)
  - Interior designer / architect (commercial glass partition design)
  - Fleet manager (vehicle window decals)
  - Office manager / tenant (conference room glass partitions)
  - Marketing director (storefront promotional campaigns)
  - Property manager / building owner (architectural window finishes)
  - Healthcare facility manager (privacy films for patient rooms)
  - Hospitality general manager (decorative window film for guest areas)

typical_industries:
  - hospitality
  - retail
  - corporate
  - financial-services
  - aec

appears_in_use_cases:
  - sales-center-buildout
  - environment-refresh
  - seasonal-retail-refresh
  - brand-rollout

typical_industries_notes:
  - Retail (storefront branding, promotional graphics)
  - Hospitality (hotel guest areas, restaurant windows)
  - Healthcare (privacy films, wayfinding)
  - Office / professional services (glass partitions, conference rooms)
  - Transportation (vehicle window decals, transit graphics)
  - Education (school glass partitions, identification)
  - Hospitality (restaurant front-of-house, brand visibility on windows)

size_range:
  smallest: single window decal (under 4 sq ft — hours of operation, small logo)
  largest: full-building exterior window wrap or multi-window architectural design install

typical_lead_time_band: 1-3 weeks from artwork approval; 3-6 weeks for large multi-window or Fasara design-selection projects
typical_price_band: medium

certifications:
  - 3m_mcs (for printed window films IJ8170, IJ8150)
  - class_a_fire (for Fasara decorative film when fire rating spec required)

division: lfg

typical_compositions:
  - name: Storefront Window Branding (selective transparency)
    use_context: outdoor_permanent
    description: Brand graphic on storefront window with selective coverage — logo, hours of operation, promotional callouts — while preserving clear view-through in unprinted areas. The most common storefront retail window-graphic composition.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij8150-clearview
        role: print_film (optically clear cast)
      - id: 3m-8519-laminate
        role: overlaminate (optional — frequently unlaminated for indoor; recommended for outdoor)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish (optional)
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications:
      - 3m_mcs

  - name: Full-Coverage One-Way Vision (perforated)
    use_context: outdoor_permanent
    description: Full-coverage window graphic with one-way vision — viewers outside see continuous brand graphic; viewers inside see through perforations to outside. Used on storefront windows, vehicle rear/side windows (where regulations permit), and architectural building windows.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-8170-perforated-window
        role: print_film (cast perforated — P40 for more opaque graphic; P50 for more interior visibility)
      - id: 3m-8519-laminate
        role: overlaminate (optional; perforated film install split ~50/50 on lamination industry-wide)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish (optional)
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications:
      - 3m_mcs

  - name: Decorative Privacy / Architectural Glass Finish (Fasara)
    use_context: indoor_permanent
    description: Pre-decorated polyester film for interior commercial glass — privacy partitions, decorative effect, wayfinding through cut Fasara letters. NOT a printable composition. Customer selects design from Fasara catalog by SKU. Industry-standard for office conference rooms, healthcare privacy partitions, hospitality interiors.
    production_mode: in_house (or hybrid if Fasara wet-application install is subcontracted)
    outsource_partner:
    substrates:
      - id: 3m-fasara-glass-finishes
        role: film (pre-decorated, design selected from catalog)
    workflows:
      - id: prepress-file-prep
        role: design selection + dimension specification (NOT printed; Fasara is selected, not printed)
    labor:
      - id: wall-window-graphic-install
        role: install (wet-application; verify HONBLUE crew handles Fasara or subs out)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications:
      - class_a_fire (per Fasara specification)

  - name: Vehicle Window Decal (transit, fleet)
    use_context: fleet
    description: Window decals on fleet vehicles — rear and side windows of taxis, buses, transit vehicles, fleet trucks. Selective coverage preserving driver visibility OR perforated full coverage where regulations permit.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij8150-clearview
        role: print_film (when selective transparency required)
      - id: 3m-8170-perforated-window
        role: alternative for full coverage with one-way vision
      - id: 3m-8519-laminate
        role: overlaminate (recommended for fleet durability)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install (or `vehicle-wrap-install-full-2-person` if part of full vehicle wrap project)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications:
      - 3m_mcs

  - name: Two-Sided Right-Read Interior-Mounted Window Graphic (FLEXcon 6180 Two-Part System)
    use_context: indoor_permanent
    description: Two-sided right-read window graphic — readable from BOTH sides of the glass — produced via FLEXcon two-part system. 9 mil white opaque polypropylene base film (FLEXmark 6180) printed both sides in right-read position, then 1 mil double-faced clear polyester mounting film (FLEXmount SELECT DF492211) laminated to the printed graphic with permanent acrylic to the print side and removable acrylic to the glass side. Result is a window graphic readable from both outside AND inside the building, fully removable from glass without residue. Critical workflow constraints — NO UV varnish on print side that bonds to mounting film; NO drying powder on conventional offset path. Indoor only; up to 1 year exterior visibility (base film exterior life).
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: flexcon-6180-window-system
        role: two_part_window_system (6180 base film + DF492211 mounting film — paired system; component substitution defeats design)
    workflows:
      - id: prepress-file-prep
        role: prepress (two-pass right-read graphic layout; mirror discipline for second pass)
      - id: flatbed-print-hp-r2000
        role: print (UV inkjet path; verify NO UV varnish on permanent-adhesive-side of printed graphic)
      - id: laminate-roll-overlaminate
        role: finish (apply mounting film permanent adhesive to printed graphic)
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install (interior-mounted; removable-from-glass side bonds to inside of window)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: short
    complexity: custom
    certifications: []

  - name: Retail / POP / Tradeshow Opaque Window Graphic (FLEXcon JETbond UVJ210)
    use_context: indoor_temporary
    description: Single-part opaque white polypropylene window film for retail / POP / tradeshow window graphics — push/pull decals, store hours, debit/credit, event promotion, novelty signage, promotional window signage. 2 mil (1.65 mil measured) white opaque PP film with permanent PS acrylic adhesive. Multi-printer compatibility (UV/solvent screen / UV inkjet / UV lithographic). Indoor use only per FLEXcon PDS.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: flexcon-jetbond-uvj210
        role: window_film (single-part surface-applied; opaque white PP)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: short
    complexity: standard
    certifications: []

  - name: Indoor Office Glass Partition Graphic (printed)
    use_context: indoor_permanent
    description: Printed brand graphic on interior office or conference room glass partition. Selective transparency preserving see-through where needed; brand elements on portions of the glass. Common for tenant-improvement projects, corporate brand environments.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij8150-clearview
        role: print_film (optically clear)
      - id: 3m-8519-laminate
        role: overlaminate (optional indoor)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish (optional)
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications:
      - 3m_mcs

# ===== Legal implications =====
  - name: Static Cling Window Decal (no-adhesive, removable)
    use_context: indoor_temporary
    description: No-adhesive static cling decal for short-cycle retail window POP, cooler door promotions, classroom / event windows. Adheres by static + suction; fully removable + repositionable. Distinct from adhesive window vinyl — no residue, no removal labor. Budget tier for promotional / seasonal applications.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: briteline-printable-static-cling
        role: print_film (IM3207 clear / IM3208 white)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install (no-adhesive handling; customer self-install common)
    fulfillment:
      - id: will-call-oahu
    durability_expectation: short
    complexity: standard
    certifications: []

  - name: Second-Surface Window Graphic (interior-mounted, reads from outside)
    use_context: indoor_permanent
    description: Graphic printed on clear adhesive vinyl, mounted to INTERIOR of glass with image reading correctly from EXTERIOR. Used when exterior install isn't possible (weather, security, height) but exterior-facing brand presentation is required. Reverse-print discipline at prepress + mirror artwork. Distinct from exterior-mount and the FLEXcon two-sided right-read system.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-40c-114r-clear-controltac
        role: print_film (clear cast Controltac with Comply adhesive)
      - id: 3m-8519-laminate
        role: overlaminate (optional)
    workflows:
      - id: prepress-file-prep
        role: prepress (mirror artwork for reverse-print)
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish (optional)
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install (interior side)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications:
      - 3m_mcs

  - name: Anti-Graffiti Storefront Window (high-vandalism location)
    use_context: outdoor_permanent
    description: Window graphic with anti-graffiti overlaminate for storefronts, transit-adjacent, or high-vandalism locations. Customer can clean paint / marker / sticker residue from the lam without damaging the underlying graphic. Premium tier vs. standard storefront branding.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij8150-clearview
        role: print_film
      - id: 3m-8993-scotchgard-anti-graffiti
        role: overlaminate (anti-graffiti protection)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
    labor:
      - id: prepress-labor
        role: prepress
      - id: wall-window-graphic-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications:
      - 3m_mcs

legal_implications:
  - five-substrate-non-interchangeable-clause   # Five substrate types solve different visual problems; specifying wrong substrate doesn't deliver customer's actual goal
  - vehicle-window-jurisdictional-disclosure    # Local jurisdictions restrict film application on driver-vision area windows; verify per project location
  - fasara-catalog-sku-substantiation           # Fasara is catalog-selected by SKU; design depends on accurate SKU + sample chip approval; NOT printable
  - white-ink-press-capability-disclosure       # IJ8150 visual outcome depends materially on white-ink press capability; verify HONBLUE press configuration per project
  - two-part-system-substitution-clause         # FLEXcon 6180 + DF492211 designed as paired system; component substitution defeats design
  - uv-varnish-mounting-film-adhesion-clause    # UV varnish on print side that bonds to mounting film causes adhesion failure (FLEXcon Two-Part workflow constraint)
  - drying-powder-mounting-film-adhesion-clause # Drying powder on conventional offset compromises mounting-film adhesion AND may show on glass aesthetically
  - perforated-film-anti-reflection-coated-glass-clause # 3M 8170 NOT for windows with anti-reflection or scratch-resistance coatings; specific PB §1.D limitation
  - hawaii-salt-air-storefront-disclosure       # Harbor-area / near-shore storefront windows show accelerated wear
  - first-surface-application-only-disclosure   # 8170 perforated is first-surface only; second-surface application defeats one-way-vision design

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Five substrate-type capability (3M perforated + clear view + Fasara + FLEXcon two-part + FLEXcon
      single-part) covering the full window-graphic spectrum. Mainland PSPs typically specialize in one
      or two; HONBLUE handles the full intake spectrum. Local install team eliminates ship-and-find-installer
      workflow for storefront / commercial installations.
  - axis: vs_local_competitor
    position: |
      Two-sided right-read interior-mounted window graphic capability (FLEXcon 6180 system) is a distinct
      capability beyond standard single-sided window films. Fasara wet-application install (architectural
      decorative privacy film for office partitions, healthcare, hospitality) — verify HONBLUE in-house
      vs subcontractor handling.
  - axis: vs_diy_or_inhouse
    position: |
      Five-substrate decision logic is non-trivial; buyer often doesn't know which type solves their
      visual problem. HONBLUE intake conversation maps customer's actual goal ("brand visible from street
      while staff can see out" / "two-sided readable" / "one-way vision" / "decorative privacy") to the
      right substrate. DIY window install on glass typically fails on surface prep (residue from glass
      cleaner causes adhesion failure).
---

# Window Graphic

## What it is [industry_standard]

Vinyl or polyester film applied to glass surfaces — storefront windows, vehicle windows, architectural glass partitions, building exterior windows. Window graphics differ from wall graphics in substrate (transparent vs. opaque), install technique (glass-specific prep and squeegee technique), and use-case logic (transparency requirements drive substrate selection).

The window-graphic category contains three fundamentally different substrate types that solve different visual problems and are NOT interchangeable: printed optically clear film (selective coverage with clear unprinted areas), printed perforated film (full coverage with one-way vision through perforations), and pre-decorated decorative film (pattern selected from catalog, not printed).

## Who buys this and why [industry_standard]

Window-graphic buyers span multiple distinct segments:

- **Retail operators** buy storefront window graphics for brand identity, promotional callouts, and hours-of-operation display — visible to passersby while customers and staff need view-through
- **Fleet managers** buy vehicle window decals for rear and side window branding — must not obscure driver visibility (legal requirement on certain windows)
- **Interior designers and architects** specify Fasara decorative film for office and hospitality glass partitions — privacy, decorative effect, design-spec aesthetic
- **Office managers and facility managers** buy printed glass-partition graphics for brand environments and conference room identification
- **Healthcare facility managers** buy privacy film (typically Fasara frost) for patient rooms, exam rooms, HIPAA-relevant glass partitions
- **Marketing directors** commission promotional window campaigns for rotating retail brand activations

The buyer's job-to-be-done varies meaningfully:

- "I want my brand visible from the street while keeping staff visibility to the sidewalk" → selective transparency
- "I want my taxi rear window covered with our brand while I can still see out" → perforated one-way vision
- "I need privacy on the conference room glass without solid walls" → Fasara decorative
- "I want our office to feel branded as soon as people walk in" → printed glass partition

## Use contexts [industry_standard]

Six use contexts driving substrate decisions:

1. **`outdoor_permanent`** — storefront branding (Storefront Window Branding composition with IJ8150); full-coverage architectural window (Full-Coverage One-Way Vision composition with IJ8170)
2. **`outdoor_temporary`** — short-term storefront promotional campaigns; could use either IJ8150 (selective) or IJ8170 (full coverage) depending on visual goal
3. **`indoor_permanent`** — Fasara decorative film for office/hospitality/healthcare glass partitions; printed glass partition graphics for office brand environments
4. **`indoor_temporary`** — rotating retail brand activations on interior glass; campaign-driven graphics expected to change out periodically
5. **`fleet`** — Vehicle Window Decal composition for transit, taxi, fleet vehicle window branding
6. **`wayfinding`** — Fasara cut letters for room identification; printed window film for directional callouts on glass

## Composition decision logic [industry_standard + honblue_standard]

The window-graphic decision tree is structurally different from wall and fleet because the three substrate types serve different visual purposes:

**Question 1: Is the requirement a custom printed brand graphic OR a decorative/privacy pattern?**

- Custom printed graphic → continue to Question 2
- Decorative/privacy pattern → Decorative Privacy / Architectural Glass Finish (Fasara) composition; customer selects design from Fasara catalog

**Question 2: Should the unprinted area of the window be transparent (clear view-through) or covered (one-way vision)?**

- Selective transparency (some areas printed, others clear) → continue to Question 3
- Full coverage with one-way vision through perforations → Full-Coverage One-Way Vision composition with IJ8170 perforated film
- Choose P40 perforation for richer color saturation; P50 for more interior visibility

**Question 3: What's the install location?**

- Storefront, retail front-of-house → Storefront Window Branding composition with IJ8150 (clear view); use Storefront FAQ for customer guidance
- Office or interior glass partition → Indoor Office Glass Partition Graphic composition with IJ8150; consider optional laminate
- Vehicle window → Vehicle Window Decal composition; verify local jurisdiction perforation regulations before specifying IJ8170 on driver-side windows

**Special case: textured or non-glass substrates**

If the install is on glass-adjacent acrylic or polycarbonate (rare but appears in some POP and architectural applications), verify substrate compatibility against 3M Product Bulletin for IJ8150 — most clear films are compatible with clear acrylic/polycarbonate per the bulletins.

HONBLUE-specific decision factors (white-ink capability on press affecting IJ8150 visual outcome; Fasara installer status; customer-segment patterns) to be added during SME review.

## Industry-standard composition [industry_standard]

There is no single "industry-standard window graphic composition" — the three substrate types address different needs. The standard recipes are:

- **For selective transparency printed graphics** (storefront, office partition): 3M IJ8150 Clear View + optional 3M cast overlaminate + latex/UVgel print + dry-applied install
- **For full coverage one-way vision** (full storefront, vehicle rear window, architectural): 3M 8170 perforated (P40 or P50) + optional 3M cast overlaminate + latex/UVgel print + dry-applied install
- **For decorative privacy/design** (office partitions, hospitality, healthcare): 3M Fasara Glass Finish design selected by SKU + wet-application install

All printed compositions can run MCS warranty when substrate + ink + laminate + installer are MCS-compliant. Fasara has its own warranty system separate from MCS (5-year Class A fire-rating warranty in continental US).

## What HONBLUE does well on this [honblue_standard]

*(SME-review layer — populated when sales lead / install lead reviews.)*

Likely HONBLUE differentiators (verify with SME):

- Three distinct substrate types in active workflow — many shops specialize in one (printed only OR Fasara only); HONBLUE positions to handle the full window-graphic spectrum
- Hawaii commercial interior market — significant tenant-improvement and hospitality work where window graphics are part of larger project bundles
- Customer education on the three options — buyer choice between IJ8150 / IJ8170 / Fasara is non-trivial and HONBLUE prepress/sales conversation can guide it
- Same-vendor benefit for multi-application TI projects (wall + window + signage)

## What's harder for us / limits [honblue_standard]

*(SME-review layer.)*

- White-ink capability on press affects IJ8150 visual outcome materially — verify HONBLUE press configuration
- Fasara wet-application install is a different workflow than printed-film dry install; confirm HONBLUE in-house capability or subcontractor relationship
- Local jurisdiction regulations on vehicle-window perforated film vary; need clear customer guidance
- Color matching across multi-window installs (storefront series, multi-pane architectural) requires more discipline than single-window work
- Pre-existing window cleaning protocols at commercial sites — customer-side glass cleaner residue causes adhesion failure; coordination with customer cleaning service often required

## Hawaii context [industry_standard + honblue_standard]

Hawaii-specific window-graphic considerations:

- **Salt-air storefront exposure**: harbor-area and near-shore storefront windows show accelerated wear on printed window films; verify customer expectations against actual durability
- **Trade winds on outdoor installs**: same install constraint as walls and vehicles; postpone or shelter for outdoor window installs
- **Humid interior climates**: some Hawaii commercial buildings (older hotels, open-air-design hospitality) have higher humidity than typical mainland indoor; affects Fasara wet-application install dwell time
- **Local jurisdiction regulations on vehicle window film**: some local jurisdictions restrict film application on driver's vision area windows; document for customer guidance
- **Tourist-economy retail**: heavy reliance on storefront branding visible from sidewalk; window graphics are a high-leverage retail investment
- **Hospitality construction pipeline**: significant ongoing hotel and resort renovation/buildout creates strong Fasara demand for guest-area privacy and decorative work

HONBLUE field-observed lifespans on storefront, vehicle, and architectural window installs to be documented.

## Common upsell / cross-sell [industry_standard]

Window-graphic projects naturally extend to:

- **Wall graphics** (`wall-graphic`) — same TI project, same customer, same brand system
- **Rigid signage** (`flat-sign`) — receptionist signage, room identification, wayfinding panels
- **Dimensional letters** (`dimensional-letters`) — premium commercial interiors combine printed window graphic with applied dimensional letters
- **Fleet wraps** (`fleet-wrap`) — same brand system across customer's vehicles AND windows
- **Refresh cycles** — promotional storefront windows often refresh seasonally; rotating retail campaigns create recurrin