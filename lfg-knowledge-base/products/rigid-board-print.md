---
id: rigid-board-print
display_name: Rigid Board Print (master product — direct-print on rigid substrate; PVC / foam / Coroplast / Falconboard / ACM / acrylic / polycarbonate / aluminum / wood)
product_type:
  parent: rigid_signs
  subtype: rigid_board_print

# Master / specialization (sub-batch 20 introduction)
master_product: true
specialization_of: 

# Production posture (sub-batch 24 — enriched sub-batch 26)
default_production_mode: in_house
default_outsource_partners: []

production_posture:
  default_mode: in_house         # enum: in_house / outsourced / hybrid
  in_house_scope:                # which stages HONBLUE does in-house
    - prepress
    - print                      # HP R2000 flatbed direct-print is the dominant workflow
    - finish                     # optional laminate
    - fabricate                  # Zünd contour cut + CNC routing for shaped panels / edge work
  outsource_triggers:            # when triggered — volume / complexity / capacity / specialty / equipment_gap
    - volume_above_capacity      # very high-volume orders may need mainland coordination
    - substrate_gap              # exotic substrates not in HONBLUE stocking pattern
  outsource_partners: []         # TBD — Stan to document mainland substrate suppliers if outsource triggered
  hybrid_split_notes: |
    Standard mode is fully in_house. Hybrid only applies when substrate is special-order from mainland;
    print + fabricate remain in_house.

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: corrugated-polypropylene
    tier: budget
    use_context: indoor_temporary
    notes: "Cheapest rigid; 4mm and 6mm common; weeks-to-months service life"
  - id: foam-board
    tier: budget
    use_context: indoor_temporary
    notes: "Lightweight; indoor only; trade show / retail back-bar"
  - id: pvc-sign-grade
    tier: standard
    use_context: indoor_permanent
    notes: "Mid-tier workhorse; 3-5 year service; standard rigid panel"
  - id: acm-flat-panel
    tier: premium
    use_context: outdoor_permanent
    notes: "Premium aesthetic; 7-10 year outdoor service; brand-grade"
  - id: acrylic-flat-panel
    tier: premium
    use_context: indoor_permanent
    notes: "Premium aesthetic; backlit / edge-lit; clear and colored options"
  - id: polycarbonate
    tier: specialty
    use_context: outdoor_permanent
    notes: "Impact-resistant; security / vandalism-prone areas"
  - id: aluminum-sheet
    tier: specialty
    use_context: outdoor_permanent
    notes: "Marine-grade; chemical / UV resistant; longest outdoor life"
  - id: wood-substrate
    tier: specialty
    use_context: indoor_permanent
    notes: "MDF / hardwood / plywood; routed dimensional / custom architectural"

size_constraints:
  max_unsemmed_in: 48 x 96 (R2000 flatbed bed)
  seaming_required_above: 48_or_96
  max_practical_in: 120 x 240 (multi-panel mount)
  oversize_handling: |
    Above R2000 bed: produced in panels and mounted as multi-piece assembly. Match alignment at install.

site_survey:
  requirement: never           # enum: never / conditional / quote-stage / pre-install / always
  triggers: []                 # n/a — production-only product
  surveyor_role: n/a
  deliverable: n/a
  cost_treatment: n/a
  conditions: |
    Production-only product; customer picks up or ships. Site visit only if paired with install scope (then routes to whichever install product applies).

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: yes
  pricing_implication: |
    Substrate selection from eligible_substrates list. Custom size within R2000 bed; custom shape via Zund contour cut.

# ===== Documentation references (sub-batch 26) =====
source_documents:
  - title: 3M IB-6.5 Cleaning and Maintenance
    type: care_bulletin
    location: _references/3m-ib-6-5-cleaning-maintenance.md
    applies_to: 3M-printed rigid board care
  - title: Hexacomb Falconboard Full-Line Brochure
    type: spec_sheet
    location: Material Spec Sheets/FalconboardFULLLINEbrochure.pdf
    applies_to: Falconboard composition (Print / Luminous / All White variants)
  - title: HP R2000 flatbed manual
    type: equipment_manual
    location: TBD                # SME-pending: Finishing Operator
    applies_to: direct-print substrate compatibility + ink + bed dimensions

# ===== Warranty per composition (sub-batch 26) =====
warranty:
  - composition_name: All rigid board compositions
    path: HONBLUE production warranty (substrate manufacturer warranty per substrate entry)
    period: TBD                  # SME-pending: Stan + Sales — per-substrate warranty matrix
    conditions: TBD
    voids_on: TBD
    # n/a for substrate-level claims — each substrate entry has manufacturer_warranty_mainland field

# ===== Customer care + replacement cycle (sub-batch 26) =====
customer_care:
  cleaning: |
    Wipe with damp cloth + mild soap. Substrate-specific:
    - Foam board / Falconboard: dry cloth only (paper-based facer; avoid moisture)
    - PVC / ACM / Acrylic / Polycarbonate: damp cloth + mild soap; avoid abrasive scrubbing
    - Coroplast: damp cloth; avoid solvent cleaners
    - Wood: dry cloth; protective topcoat per finish
  maintenance: |
    Visual inspection at storage / between uses. Foam board + Coroplast susceptible to edge damage
    in handling — store flat when not in use.
  replacement_cycle: |
    Per-substrate service life:
    - Coroplast: 1-2 year outdoor; multi-year indoor
    - Foam board: indoor short-cycle (event / presentation)
    - Falconboard: indoor short-to-medium-term
    - PVC: 3-5 year indoor; sheltered outdoor
    - ACM: 7-10 year outdoor permanent
    - Acrylic: long indoor permanent
    - Polycarbonate: long; impact-tolerant
    - Aluminum sheet: marine-grade permanent
    - Wood: long indoor (finish-dependent)
  common_failure_modes:
    - foam_board_edge_damage_in_handling
    - coroplast_color_fade_in_direct_sun
    - acm_edge_oxidation_in_marine_adjacent
    - acrylic_scratch_in_high_handling
    - wood_warp_in_high_humidity
  removal: n/a                   # production-only product; customer-self-dispose at end of life

# ===== T&C clause text (sub-batch 26) =====
# Maps each clause name from legal_implications to actual T&C language
tc_clause_text: []               # SME-pending: Legal — populate clause text per legal_implications

# ===== Machines (sub-batch 26) =====
machines:
  - HP R2000 flatbed             # primary direct-print machine for rigid substrates
  - Zünd                         # contour cut for shaped boards
  - CNC router                   # fabrication for routed edges / drill holes / V-groove (ACM folded construction)
  # Caldera RIP profile per substrate × HP R2000 — SME-pending Finishing Operator (skipped per Henry directive)

# ===== Buyer FAQs (sub-batch 26) =====
buyer_faqs:
  - question: Can you print on PVC / Sintra / Celtec?
    answer: Yes — 3mm / 6mm / 10mm PVC sheet (also sold as Sintra / Celtec). Mid-tier rigid board for interior commercial display, sample boards, contractor proposal boards. Direct R2000 flatbed print.
  - question: Can you print on foam board?
    answer: Yes — 3/16" cellular foam board (FOME-COR / EnCore Extreme White / FiberMark DuoBoard / equivalent). Direct R2000 flatbed print. Indoor only (paper-based facers; not for outdoor).
  - question: Can you print on Coroplast?
    answer: Yes — 4mm or 6mm corrugated polypropylene. Most common rigid board substrate by volume. Short-to-medium-term outdoor capable (1-2 year).
  - question: Can you print on Falconboard?
    answer: Yes — Hexacomb Falconboard (Print / Luminous / All White variants). Eco-positioned alternative to cellular foam (SFI-certified sourcing + fully recyclable + significantly more rigid).
  - question: Can you print on ACM / Dibond?
    answer: Yes — 3mm or 4mm aluminum composite material (ACM / Dibond / E-Panel / equivalent). Premium aesthetic for outdoor permanent or premium indoor architectural.
  - question: Can you print on acrylic?
    answer: Yes — direct flatbed print OR subsurface print (premium scratch-protected aesthetic). Cast acrylic preferred for premium edge clarity.
  - question: What's the largest single panel you can print?
    answer: 48" x 96" per panel (HP R2000 flatbed bed size). Larger projects produced in multiple panels and mounted as multi-piece assembly.
  - question: How quickly can I get my boards?
    answer: 1-5 business days standard depending on substrate; same-day rush available for Coroplast + foam board.

# ===== Cross-sell / upsell (sub-batch 26) =====
cross_sell_upsell:
  natural_pairings:
    - flat-sign                  # when customer wants permanent signage scope
    - pop-retail                 # when in-store POP scope
    - dimensional-letters        # when routed letter elements pair with rigid panels
    - yard-sign                  # Coroplast yard-mounted variant
    - a-frame-sign               # rigid blank for Plasticade hardware
  upsell_paths:
    - Coroplast/foam → PVC (longer service life)
    - PVC → ACM (multi-year outdoor)
    - foam board → Falconboard (eco-positioning premium)
    - standard rigid → acrylic (premium aesthetic + face-mount)
  refresh_cycle: |
    Per-substrate (see customer_care.replacement_cycle). Coroplast / foam board are short-cycle
    — repeat-business pattern is per-event / per-promotion. ACM / acrylic / aluminum are multi-year
    capital purchases — repeat-business pattern is project-based or refresh-cycle-driven.

# ===== Photos / examples (sub-batch 26) =====
photos: []                       # TBD — HONBLUE photo library reference; flag for Marketing

# ===== Install hardware (sub-batch 26) =====
install_hardware: []             # n/a — production-only product. When paired with install scope, hardware lives in the relevant install product (flat-sign / pop-retail / etc.)

source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Authored in P1-5 as the MASTER product entry for rigid board printed work — per Henry's
  directive 2026-05-29 to surface rigid boards as a printed category. Customer-intake-language
  reality: customers ask by MATERIAL NAME ("print on PVC", "foam board signs", "Coroplast",
  "Sintra", "Dibond panel", "Falconboard display", "printed boards") rather than by use-case
  product category (signage / POP / tradeshow / wayfinding).
  This entry is the primary routing destination when customer intake centers on the rigid
  SUBSTRATE rather than the use case. Existing use-case-specific products (`flat-sign`,
  `pop-retail`, `tradeshow-display`, `dimensional-letters`, `backlit-signage`, `yard-sign`,
  `a-frame-sign`, `wall-art-poster-print`) retain their compositions for their specific
  scope; `rigid-board-print` is the meta-product for generic rigid-board content production.
  Distinct workflow signature:
  - Direct-print on HP R2000 flatbed dominates (no print-and-mount step)
  - Laminate optional (often skipped on Coroplast / foam board / Falconboard short-cycle)
  - No install scope (typically customer-pickup or customer-self-deploy)
  - Pricing per-board (substrate + print + cut) rather than per-job (signage + design +
    fabrication + install)
  Distinct buyer profile: content owner (presenter / teacher / real estate agent / exhibitor /
  marketer / contractor) who needs a rigid substrate for their content — NOT a facility owner
  buying permanent signage.
  Confidence 8 — substrate refs across 9 rigid substrates all resolve cleanly to existing
  B4-B5 + P1-2 entries. Final raise to 9 pending HONBLUE volume capacity + customer-segment
  intake confirmation with Stan + Sales.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P1-5 NEW master product entry per audit directive)

aliases:
  # === MATERIAL-FIRST aliases (how customer asks) ===
  - rigid board print
  - rigid board sign
  - rigid board
  - rigid boards
  - rigid display board
  - rigid panel
  - rigid sign
  - printed board
  - printed boards
  - print on board
  - print on rigid
  - direct print rigid
  - direct print on rigid
  - direct-to-rigid print
  - direct print sign
  - rigid display
  # === PVC / Sintra / Celtec aliases ===
  - PVC sign
  - PVC board
  - PVC panel
  - PVC print
  - Sintra
  - Sintra board
  - Sintra sign
  - Sintra panel
  - Sintra print
  - Celtec
  - Celtec board
  - print on PVC
  - print on Sintra
  - 3mm PVC sign
  - 6mm PVC sign
  - expanded PVC sign
  # === Foam board aliases ===
  - foam board
  - foam board sign
  - foam board print
  - foamboard
  - foam-board sign
  - foamcore
  - foamcore sign
  - foam core
  - foam core sign
  - foam display board
  - presentation board
  - presentation foam board
  - print on foam board
  - mounted foam board
  - 3/16" foam board
  - FOME-COR
  - EnCore foam board
  - FiberMark DuoBoard
  # === Falconboard / honeycomb paperboard aliases ===
  - Falconboard
  - Falconboard sign
  - Falconboard print
  - Falconboard display
  - honeycomb board
  - honeycomb paperboard
  - paper honeycomb
  - eco foam board
  - eco-friendly display board
  - sustainable display board
  - recyclable board
  - SFI certified board
  - Hexacomb
  - Xanita
  - Re-board
  # === Coroplast / corrugated polypropylene aliases ===
  - Coroplast
  - Coroplast sign
  - Coroplast print
  - Coroplast panel
  - Cor-X
  - Signflute
  - corrugated plastic sign
  - corrugated polypropylene
  - corrugated polypropylene sign
  - 4mm Coroplast
  - 6mm Coroplast
  - print on Coroplast
  # === ACM / Dibond / aluminum composite aliases ===
  - ACM
  - ACM sign
  - ACM panel
  - ACM print
  - Dibond
  - Dibond sign
  - Dibond panel
  - Dibond print
  - aluminum composite
  - aluminum composite panel
  - aluminum composite sign
  - aluminum composite material
  - E-Panel
  - MAXmetal
  - Compbond
  - Alumalite
  - Acmlite
  - print on ACM
  - print on Dibond
  - 3mm ACM
  - 4mm ACM
  # === Acrylic aliases ===
  - acrylic sign
  - acrylic panel
  - acrylic board
  - acrylic print
  - plexiglass
  - plexiglass sign
  - plexiglass panel
  - Lucite
  - Optix
  - Acrylite
  - print on acrylic
  - cast acrylic
  - extruded acrylic
  # === Polycarbonate aliases ===
  - polycarbonate
  - polycarbonate sign
  - polycarbonate panel
  - print on polycarbonate
  - Lexan
  # === Aluminum sheet aliases ===
  - aluminum sheet
  - aluminum sign
  - aluminum panel
  - 0.040 aluminum sign
  - print on aluminum
  # === Wood aliases ===
  - wood sign
  - wood panel
  - Baltic Birch
  - Baltic Birch sign
  - Sveza
  - hardwood sign
  - plywood sign
  - print on wood
  # === Use-case customer-language aliases ===
  - exhibit board
  - exhibit panel
  - display board
  - display panel
  - presentation panel
  - portfolio board
  - real estate property board
  - real estate listing board
  - contractor proposal board
  - science fair board
  - school project board
  - educational display board
  - event panel
  - event display
  - trade show panel
  - photo board
  - photo print board
  - menu board
  - retail merchandiser board
  - sponsor board
  - donor board
  - storyboard
  - lookbook board
  - mood board
  - tradeshow rigid panel

typical_use_contexts:
  - indoor_temporary
  - indoor_permanent
  - outdoor_temporary
  - outdoor_event_short
  - pop_retail
  - wayfinding

not_suitable_for:
  - fleet
  - marine_adjacent
  - floor_traffic
  - regulated_ada

typical_buyers:
  - Content owner / presenter (presentation board, mood board, lookbook)
  - Real estate agent (property listing board, open house display panel)
  - Contractor (proposal board, jobsite portfolio panel)
  - Educator / teacher (educational display board, classroom panel)
  - Student (science fair board, school project)
  - Marketing director (single-event display panel, retail merchandiser board)
  - Event organizer (event display, perimeter panel)
  - Tradeshow exhibitor (rigid booth panel insert — adjacent to tradeshow-display)
  - Photographer (photo print on rigid display board)
  - Interior designer (sample board, finish presentation, design review)
  - Small business owner (custom printed display for storefront / event)
  - Nonprofit / association (donor recognition board, sponsor board)
  - Religious / community organization (event signage panel)

typical_industries:
  - retail
  - corporate
  - nonprofit-education
  - hospitality
  - financial-services    # real estate
  - government

appears_in_use_cases:
  - environment-refresh
  - seasonal-retail-refresh
  - event-backdrop
  - brand-rollout

typical_industries_notes:
  - Real estate (property boards + listing displays + open house panels)
  - Education (classroom displays + science fair + presentation boards)
  - Tradeshow / events (rigid panel inserts + perimeter signage + sponsor walls)
  - Retail (merchandiser boards + promotional displays + endcap rigid)
  - Hospitality (sample boards + design review + presentation)
  - Corporate (presentations + mood boards + design review)
  - Photography / art (photo prints on rigid backing)
  - Construction / contracting (jobsite portfolio + proposal boards)
  - Small business (storefront promotion + event display)

size_range:
  smallest: small presentation board / sample board (8"x10" or 11"x14")
  largest: large exhibit panel / event display (4'x8' standard sheet)
  most_common: 18"x24" / 24"x36" / 30"x40" / 4'x8'

typical_lead_time_band: 1-5 business days standard (depends on substrate); same-day rush for Coroplast + foam board
typical_price_band: low (Coroplast / foam board high-volume) to high (premium acrylic / wood / large-format ACM)

certifications: []

division: lfg

typical_compositions:
  - name: PVC / Sintra Rigid Board (mid-tier interior / sheltered outdoor)
    use_context: indoor_permanent
    description: "Direct-print on PVC sheet (Sintra / Celtec / expanded PVC) — mid-tier rigid board for interior permanent / sheltered outdoor display work. Common thicknesses: 3mm / 6mm / 10mm. White is standard; colored PVC available. Easier to fabricate (CNC route / saw) than ACM; lighter weight; lower cost. Use cases: interior commercial display, sample boards, real estate property boards, contractor proposal boards."
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: pvc-sign-grade
        role: substrate (3mm / 6mm / 10mm per project)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (direct flatbed on PVC surface)
      - id: zund-contour-cut
        role: cut (rectangular or custom contour)
      - id: cnc-router-fabricate
        role: fabricate (when shaped cuts / drill holes / edge work needed)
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

  - name: Foam Board Print (lightweight interior POP / presentation / display)
    use_context: indoor_temporary
    description: "Direct-print on cellular foam board — FOME-COR / EnCore Extreme White / FiberMark DuoBoard / equivalent. Lightweight + lowest cost rigid board option. 3/16\" standard; 1/2\" available. Use cases: presentations, mood boards, lookbook boards, single-event interior display, school project, science fair, retail merchandiser short-cycle. NOT suitable for outdoor (paper-based facers)."
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: foam-board
        role: substrate (3/16" standard)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (direct flatbed on foam board face)
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: short
    complexity: standard
    certifications: []

  - name: Falconboard / Honeycomb Paperboard (eco-positioned premium foam board alternative)
    use_context: indoor_temporary
    description: Direct-print on Falconboard / honeycomb paperboard (Hexacomb / Pregis Falconboard family). Eco-positioning differentiator vs cellular foam board — SFI-certified sustainable forestry sourcing + fully recyclable + significantly more rigid than cellular foam. Premium alternative for sustainability-spec POP / presentation / exhibit / display work. White / natural kraft / black finishes available. Higher rigidity supports larger panels without warp.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: honeycomb-paperboard
        role: substrate (Falconboard Print / Luminous / All White variants per aesthetic)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (direct flatbed)
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: short
    complexity: standard
    certifications: []

  - name: Coroplast / Corrugated Polypropylene (short-term outdoor + indoor)
    use_context: outdoor_temporary
    description: Direct-print on corrugated polypropylene (Coroplast / Cor-X / Signflute family). Short-term outdoor capable (1-2 year). 4mm standard; 6mm for larger sizes. Lowest-cost rigid board for outdoor short-term + event / promotional / educational. Most common HONBLUE rigid board substrate by volume.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: corrugated-polypropylene
        role: substrate (4mm standard; 6mm for larger format)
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
        role: finishing (grommet placement, H-stake if specified)
    fulfillment:
      - id: will-call-oahu
    durability_expectation: short
    complexity: standard
    certifications: []

  - name: ACM / Dibond Rigid Board (multi-year outdoor / premium presentation)
    use_context: outdoor_permanent
    description: "Direct-print on aluminum composite material (ACM / Dibond / E-Panel / MAXmetal / Compbond / Alumalite / Acmlite). Premium rigid board for outdoor permanent / multi-year indoor commercial / premium architectural presentation. 3mm or 4mm standard. Distinctive aluminum-skin sandwich construction (aluminum sheets + polyethylene core) — flat, lightweight, durable. Use cases: building identification, premium contractor proposal board, hospitality exterior signage, architectural display panel."
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: acm-flat-panel
        role: substrate (3mm or 4mm; brushed / painted / digital-print-ready face)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (direct flatbed on ACM)
      - id: cnc-router-fabricate
        role: fabricate (V-groove if folded construction; edge cut)
      - id: zund-contour-cut
        role: cut (when contour shapes needed)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (edge finishing, optional drill holes / corner trim)
    fulfillment:
      - id: will-call-oahu
      - id: install-fulfillment-oahu
        role: when HONBLUE delivers + installs
    durability_expectation: permanent
    complexity: standard
    certifications: []

  - name: Acrylic Rigid Board (premium architectural / display / face-mount)
    use_context: indoor_permanent
    description: Direct-print on acrylic sheet (cast acrylic preferred for premium edge clarity). Premium clarity / depth aesthetic — common for architectural interior display, premium presentation board, art display, photo print backing (face-mount alternative). Cast acrylic (Lucite / Optix / Acrylite) is the premium grade; extruded acrylic is economy grade. Lamp-polished or flame-polished edges available for premium aesthetic.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: acrylic-flat-panel
        role: substrate (cast acrylic preferred; 1/8" or 1/4" typical for rigid board print)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (direct flatbed on acrylic) OR subsurface-print for premium face-mount alternative
      - id: subsurface-print
        role: print_alternative (sub-surface print for premium scratch-protected aesthetic)
      - id: cnc-router-fabricate
        role: fabricate (cut + edge polish + drill mounting holes)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (CNC cut + edge polishing — flame or buff)
    fulfillment:
      - id: will-call-oahu
      - id: install-fulfillment-oahu
        role: when stand-off mount install
    durability_expectation: long
    complexity: custom
    certifications: []

  - name: Polycarbonate Rigid Board (impact-resistant / high-temp display)
    use_context: indoor_permanent
    description: Direct-print on polycarbonate sheet (Lexan / equivalent). Higher impact resistance + higher service temperature ceiling than acrylic — common for industrial display, equipment label, safety sign on metal surface, high-traffic display where impact tolerance matters. Distinct chemistry from acrylic (different optical clarity profile + chemical resistance + impact tolerance).
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: polycarbonate
        role: substrate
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
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: long
    complexity: standard
    certifications: []

  - name: Aluminum Sheet Rigid Board (durable mid-tier exterior / industrial)
    use_context: outdoor_permanent
    description: Direct-print on aluminum sheet (0.040" standard; 0.063" for larger format). Distinct from ACM — aluminum sheet is solid metal vs ACM's aluminum-skin-with-polyethylene-core sandwich. Heavier per square foot than ACM; more rigid; preferred for industrial / utility / parking / wayfinding applications where metal authenticity matters.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: aluminum-sheet
        role: substrate (0.040" standard)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (direct flatbed) OR mount printed vinyl on aluminum face
      - id: laminate-roll-overlaminate
        role: finish (when vinyl + aluminum composition)
      - id: mount-rigid-to-substrate
        role: mount (when vinyl + aluminum composition)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
      - id: install-fulfillment-oahu
        role: when post-mount install
    durability_expectation: permanent
    complexity: standard
    certifications: []

  - name: Wood Rigid Board (Baltic Birch Sveza / hardwood — premium specialty)
    use_context: indoor_permanent
    description: Direct-print on wood substrate (Baltic Birch Sveza or equivalent hardwood). Natural-material aesthetic for hospitality / restaurant / craft-brand / cultural environment display. Interior only; Hawaii humidity stability considerations apply. Common for restaurant menu board (premium), boutique retail display, craft-brand presentation, hospitality interior signage.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: wood-substrate
        role: substrate (Baltic Birch Sveza preferred for face quality + dimensional stability; 1/4" or 1/2" typical)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: flatbed-print-hp-r2000
        role: print (direct flatbed on prepared wood face)
      - id: cnc-router-fabricate
        role: fabricate (cut + edge sand + finish per project)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (edge sand + stain / seal / paint per customer aesthetic)
    fulfillment:
      - id: will-call-oahu
      - id: install-fulfillment-oahu
        role: when stand-off / pad mount install
    durability_expectation: long
    complexity: custom
    certifications: []

# ===== Legal implications =====
legal_implications:
  - customer-art-ip-indemnification             # Customer-supplied content requires IP indemnification
  - substrate-tier-customer-aesthetic-clause    # Substrate selection affects appearance + service life + price; documented per project
  - color-tolerance-direct-print-disclosure     # Direct-print color appearance varies by substrate face (white PVC vs natural Falconboard vs aluminum vs acrylic); customer expectation matters
  - foam-board-outdoor-disclosure               # Foam board NOT for outdoor (paper-based facers); customer expectation
  - coroplast-outdoor-service-life-disclosure   # Coroplast 1-2 year outdoor maximum; ink-dependent
  - acm-vs-aluminum-sheet-distinction-clause    # ACM is aluminum-skin sandwich; aluminum sheet is solid metal — different durability + weight + price; customer expectation
  - wood-humidity-stability-disclosure          # Wood substrate: Hawaii humidity may cause expansion / contraction / warping; seal / finish per environment
  - acrylic-edge-finishing-method-clause        # Flame-polish vs buff-polish acrylic edge: different aesthetic
  - falconboard-eco-positioning-substantiation  # Falconboard SFI sourcing claim per Hexacomb brochure; LEED claim verification per project
  - hawaii-trade-wind-outdoor-rigid-clause      # Outdoor rigid board placement subject to wind load; H-stake / anchor / ballast per substrate weight + size
  - print-direction-customer-clarification      # Direct-print vs print-on-vinyl-then-mount: different aesthetic + price + workflow

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Local in-house R2000 flatbed direct print on 9 rigid substrate categories + Zünd contour cut +
      CNC fabrication + edge finishing. Mainland PSPs typically ship completed rigid prints with 5-10
      day freight; HONBLUE handles material selection + print + cut + edge work + delivery locally
      with 1-5 day turnaround.
  - axis: vs_local_competitor
    position: |
      9-substrate range covers full rigid-board market — Coroplast / foam board / Falconboard / PVC /
      ACM / acrylic / polycarbonate / aluminu

---

# (body prose was truncated by linter - to be reconstructed)
                                                                                                                                                                                                    