---
id: wallpaper-b2b
display_name: Wallpaper / Wallcovering (B2B commercial)
product_type:
  parent: wall_graphics_and_coverings
  subtype: wallpaper_b2b

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24 — enriched sub-batch 26)
default_production_mode: in_house
default_outsource_partners: []

production_posture:
  default_mode: in_house
  in_house_scope:
    - prepress                   # panel sequencing + pattern repeat + DreamScape white-point calibration
    - print                      # HP Latex L360 confirmed B7
    - install                    # wallcovering-install (WIA-aligned ≥3-yr installer)
  outsource_triggers:
    - walltalkers_high_volume    # multi-room dry-erase wallcovering may exceed WIA installer capacity
    - wall_armor_starlam_unavailable  # if HONBLUE lacks Marabu StarLam 1600R, Type II Certification routes elsewhere
    - mainland_specialty_brand   # Phillip Jeffries textile / specialty brand may ship from supplier
  outsource_partners: []         # TBD — Install Lead to document WIA installer overflow + Wall Armor StarLam partner if any
  hybrid_split_notes: |
    Standard mode is fully in_house. Hybrid only when (a) HONBLUE WIA installer roster
    insufficient for very large multi-room hospitality program — install partner handles
    overflow rooms; (b) Wall Armor Type II Certification required but HONBLUE StarLam
    unavailable — partner applies via their StarLam.

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: commercial-wallcovering
    tier: standard
    use_context: indoor_permanent
    notes: "CCC-W-408D Type II; commercial workhorse"
  - id: non-woven-wallcovering
    tier: premium
    use_context: indoor_permanent
    notes: "Paste-the-wall; lower-VOC; premium aesthetic"
  - id: peel-and-stick-wallcovering
    tier: budget
    use_context: indoor_temporary
    notes: "DIY-friendly; short-cycle / tenant-rental"
  - id: textile-wallcovering
    tier: specialty
    use_context: indoor_permanent
    notes: "Premium architectural (Phillip Jeffries tier)"
  - id: antimicrobial-wallcovering
    tier: specialty
    use_context: indoor_permanent
    notes: "Healthcare-spec (ISO 22196 / EPA-registered)"
  - id: imageperfect-id5-walltex
    tier: premium
    use_context: indoor_permanent
    notes: "Textured wall film — premium hospitality / boutique tier"
  - id: easy-on-spot-on-repositionable
    tier: standard
    use_context: indoor_temporary
    notes: "Repositionable adhesive PVC — residential / seasonal / B2C subset"
size_constraints:
  max_unsemmed_in: 54 x roll-length per panel (standard wallcovering)
  seaming_required_above: panel_widths
  max_practical_in: Multi-room unlimited (per panel sequencing)
  oversize_handling: |
    Wallcovering inherently panel-based; pattern repeat and seam matching are core install skills.

site_survey:
  requirement: always            # enum: never / conditional / quote-stage / pre-install / always
  triggers:
    - all_commercial_wallcovering_install  # WIA discipline requires site survey on every project
  surveyor_role: install_lead    # WIA-aligned install lead conducts; sales may attend
  deliverable: |
    Wall measurements + pattern repeat plan + room-by-room sequencing + paste system selection +
    surface condition assessment (fresh paint cure status; Roman primer vs bare drywall; humidity
    + temperature pre-install measurement per DreamScape Arch Spec) + Walltalkers installer roster
    verification (≥3-yr documented experience compliance per Spec §1.4 B) + Wall Armor application
    method confirmation (Marabu StarLam Roll-to-Roll vs manual + HVLP)
  cost_treatment: included_in_quote   # for projects over typical threshold; line_item for very small accent walls
  conditions: |
    Wall prep verification, pattern repeat planning, room-by-room sequencing, paste-system selection
    all require site survey. Hawaii humidity protocol verification (65°F+ for 4 days before /
    throughout / 4-7 days after install per DreamScape Arch Spec) requires pre-install measurement.

customization_scope:
  custom_size: yes
  custom_shape: no
  custom_finish: limited
  custom_substrate: yes
  pricing_implication: |
    Substrate tier drives cost (Type II < non-woven < antimicrobial < textile). Per-square-foot pricing common.

# ===== Documentation references (sub-batch 26) =====
source_documents:
  - title: DreamScape Architect's Specification
    type: arch_spec
    location: Material Spec Sheets/DreamScape ArchSpec.pdf
    applies_to: Type II vinyl + Terralon non-woven install protocol + humidity discipline
  - title: DreamScape Vinyl Install Instructions
    type: install_guide
    location: Material Spec Sheets/DreamScape Vinyl Install Instructions.pdf
    applies_to: paste-applied install discipline (Roman PRO-880 referenced)
  - title: Koroseal Walltalkers Specification (October 2020) + Installation Instructions
    type: spec + install_guide
    location: Material Spec Sheets/Koroseal Walltalkers Spec.pdf
    applies_to: Division 09 72 00 dry-erase wallcovering family — ≥3-yr installer experience requirement §1.4 B + 6 sub-variants
  - title: Roman PRO-880 Ultra Clear Adhesive TDS (Updated 1/16/18)
    type: adhesive_tds
    location: Material Spec Sheets/ROMAN PRO-880_TDS_011618.pdf
    applies_to: adhesive properties + 0% VOC + 6-week cure for strippable removal
  - title: ClearShield Wall Armor Product Info 7.6.17
    type: product_info
    location: Material Spec Sheets/ClearShield Wall Armor Product Info 7.6.17.pdf
    applies_to: ASTM F793 Type II Certified Solution — StarLam Roll-to-Roll dependency
  - title: UltraFlex Wallscapes Application Instructions
    type: install_guide
    location: Material Spec Sheets/UltraFlex Wallscapes Application Instructions.pdf
    applies_to: paste-applied install discipline
  - title: Roman Wallcovering Adhesives reference
    type: reference_doc
    location: _references/roman-wallcovering-adhesives.md
    applies_to: PRO-880 / PRO-838 / PRO-999 + primer pairing

# ===== Warranty per composition (sub-batch 26) =====
warranty:
  - composition_name: Custom Commercial Wallcovering Install (DreamScape 20oz Type II)
    path: DreamScape 5-year manufacturer warranty + HONBLUE install warranty
    period: 5 years
    conditions: WIA-aligned install + Roman PRO-880 adhesive + Hawaii humidity protocol (65°F+ for 4 days before / throughout / 4-7 days after)
    voids_on: install humidity outside spec / fresh paint under 30-day cure / off-spec adhesive
  - composition_name: Premium Non-PVC Wallcovering (DreamScape Terralon)
    path: DreamScape Terralon warranty + HONBLUE install warranty
    period: TBD                  # SME-pending: Stan — Terralon warranty term
    conditions: paste-the-wall install + Roman primer + humidity protocol
    voids_on: same as above
  - composition_name: Koroseal Walltalkers Premium Dry-Erase
    path: Koroseal Walltalkers warranty + ≥3-yr-experienced installer requirement
    period: TBD                  # SME-pending: Stan + Install Lead — Walltalkers warranty term
    conditions: WIA + ≥3-yr documented installer experience per Spec §1.4 B + sub-variant-specific install protocol
    voids_on: installer under ≥3-yr experience requirement / wrong sub-variant for use case
  - composition_name: ClearShield Wall Armor Type II Certified Add-On
    path: ClearShield Type II Certified Solution warranty
    period: TBD                  # SME-pending: Stan
    conditions: Marabu StarLam 1600R Roll-to-Roll application + compatible substrate on documented list + HP Latex Gen I/II/III ink
    voids_on: manual / HVLP application (loses Type II Certification); off-list substrate; non-Latex ink
  - composition_name: Peel-and-Stick Wallcovering (residential / trade)
    path: substrate-manufacturer warranty (PhotoTex / equivalent)
    period: TBD                  # SME-pending: Stan
    conditions: TBD
    voids_on: TBD

# ===== Customer care + replacement cycle (sub-batch 26) =====
customer_care:
  cleaning: |
    Wipe gently with soft cloth or sponge dampened with water; mild soap acceptable for tougher
    smudges. Avoid harsh chemicals + abrasive scrubbing. Per shop.honblue.com FAQ + DreamScape
    care guidance.
  maintenance: |
    Visual inspection at quarterly / annual interval per project. Multi-room hospitality programs:
    coordinated refresh per facility cycle. Touch up minor seam separation before progression.
    For dry-erase Walltalkers: use only dry-erase markers (permanent markers damage surface);
    routine wipe with dry-erase cleaner.
  replacement_cycle: |
    Commercial wallcovering 5-10 year typical refresh cycle (hospitality / corporate / healthcare).
    Specific path:
    - Commercial vinyl Type II: 5-10 years
    - Terralon non-woven: 5-10 years
    - Textile: project-dependent (premium hospitality)
    - Walltalkers dry-erase: heavy-use installations may show wear earlier; scheduled refresh contracts common
    - Peel-and-stick: campaign-driven or lease-driven removal
  common_failure_modes:
    - seam_separation_at_high_humidity_install (Hawaii)
    - bubble_from_fresh_paint_under_30_day_cure
    - dry_erase_surface_damage_from_permanent_markers (Walltalkers)
    - mold_growth_in_poorly_ventilated_areas (mitigated by Terralon's ≥60 perms wet cup)
    - color_match_variation_across_pattern_repeats_at_large_scale_install
  removal: |
    Roman PRO-880 strippable wallcoverings: clean removal with water-softening + peel after 6-week
    cure (per Roman TDS). Peel-and-stick: clean removal without residue per shop.honblue.com FAQ.
    Walltalkers: WIA-aligned removal protocol.

# ===== T&C clause text (sub-batch 26) =====
tc_clause_text: []               # SME-pending: Legal — populate clause text per legal_implications

# ===== Machines (sub-batch 26) =====
machines:
  - HP Latex L360                # confirmed B7 compatible with DreamScape + Walltalkers
  - Marabu_StarLam_1600R         # CRITICAL for Wall Armor Type II Certification — HONBLUE availability TBD (SME blocker)
  - laminate_roll_overlaminator  # SEAL Write conversion lamination

# ===== Buyer FAQs (sub-batch 26) =====
buyer_faqs:
  - question: What's the difference between wallpaper and wall vinyl?
    answer: Wallcovering uses substrate engineered for wall install (Type II vinyl, non-woven, textile, peel-and-stick) installed via WIA-aligned discipline (paste systems, pattern matching, seam handling). Wall vinyl is printed adhesive vinyl on smooth interior walls — see wall-graphic product. Customer language often blurs them; HONBLUE intake conversation clarifies.
  - question: Can you do dry-erase walls?
    answer: Yes — three product tiers documented. Premium commercial Walltalkers (Division 09 72 00 spec; ≥3-yr installer experience required); promotional HB Dry Erase Film (direct-application); SEAL Write conversion laminate (converts printed background to dry-erase). See dry-erase-wall-system product for full intake.
  - question: Can you do antimicrobial wallcovering for healthcare?
    answer: Yes — antimicrobial Type II vinyl with Microban or equivalent treatment. Often paired with ClearShield Wall Armor for premium stain / scratch / abrasion / fire-retardant protection.
  - question: Does the wallcovering support LEED certification?
    answer: Yes — DreamScape NSF-342 Silver + CA 01350 + LEED v4 credits + Roman PRO-880 0% VOC stack for LEED-compliant install. Verify project credit requirements at intake.
  - question: How is install scheduled around Hawaii humidity?
    answer: DreamScape Arch Spec requires 65°F+ for 4 days before / throughout / 4-7 days after install. HONBLUE-specific Hawaii humidity adjustment protocol TBD (SME-pending Install Lead).
  - question: What's the lead time?
    answer: 3-6 weeks standard for custom commercial; 6-12 weeks for hospitality multi-room programs. Sample lead time 1-2 weeks.
  - question: What if it's a B2C consumer wallpaper order?
    answer: Routes through shop.honblue.com production pipeline — same substrate + print + workflow as B2B without translation layer. See `_b2c-shopify-mapping.md`.

# ===== Cross-sell / upsell (sub-batch 26) =====
cross_sell_upsell:
  natural_pairings:
    - dry-erase-wall-system      # often adjacent in corporate / training facility scope
    - wall-protection-coating    # Wall Armor add-on for heavy-traffic areas
    - wall-art-poster-print      # decorative pairing in hospitality
    - flat-sign                  # room identification alongside wallcovering
  upsell_paths:
    - peel-and-stick (B2C) → Type II vinyl (B2B trade program)
    - Type II vinyl → Terralon non-woven (PVC-free + LEED upgrade)
    - vinyl + adhesive → Wall Armor Type II Certified add-on (heavy-traffic protection)
    - standard wallcovering → Walltalkers dry-erase (training / collaboration space upsell)
    - shop.honblue.com B2C → Trade Partners program (designer discount + premium B2B scope)
  refresh_cycle: |
    Hospitality 5-7 year refresh cycle (hotel renovation cycle); corporate 5-10 year TI cycle;
    healthcare 7-10 year facility cycle. Multi-year programs + scheduled refresh contracts common.

# ===== Photos / examples (sub-batch 26) =====
photos: []                       # SME-pending: Marketing — HONBLUE photo library reference

# ===== Install hardware (sub-batch 26) =====
install_hardware:
  - Marabu_StarLam_1600R         # CRITICAL — Wall Armor Type II Certification dependency (SME blocker carryover)
  - Roman_PRO-880_application_tools   # roller / pasting machine per Roman TDS
  - smoothing_brushes            # WIA-standard wallcovering install kit
  - seam_roller
  - trim_knife_and_straight_edge
  - plumb_line_and_laser_level
  - HVLP_spray_gun               # Wall Armor manual application path (1.3-1.6mm tip, 45-55 psi)

source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from honblue.com (Interior Graphics and Decor page; shop.honblue.com wallpaper retail
  reference for direct-to-consumer), HONBLUE's WIA (Wallcovering Installers Association)
  membership documented on the certifications page, the full wallcovering substrate family
  built in B7 (`commercial-wallcovering`, `non-woven-wallcovering`, `peel-and-stick-wallcovering`,
  `textile-wallcovering`, `antimicrobial-wallcovering`, `koroseal-walltalkers-wallcovering`,
  `clearshield-wall-armor`), and the Roman wallcovering adhesives reference doc
  (`_references/roman-wallcovering-adhesives`).
  This entry covers the B2B side specifically — custom commercial wallpaper/wallcovering for
  offices, hospitality, retail interiors, healthcare. The direct-to-consumer retail wallpaper
  storefront (shop.honblue.com) is OUT OF SCOPE for this KB per Henry's scoping decision.
  Confidence raised from 6 → 8 in P1-1 refresh: substrate compositions now fully resolved to
  B7 substrate entries; DreamScape brand documented as HONBLUE's primary wallcovering line per
  B7 findings. Final raise to 9 pending SME confirmation of stocking pattern, installer roster,
  and Marabu StarLam 1600R availability (CRITICAL — Wall Armor Type II Cert depends on it).
  CRITICAL DISAMBIGUATION:
  - `wall-graphic` = printed adhesive vinyl applied to walls (3M IJ40 + 3M 8519 lam etc.)
  - `wallpaper-b2b` = traditional wallcovering — polyester/non-woven backed, paste-applied or
    peel-and-stick, WIA-aligned install discipline
  These are DIFFERENT applications with different substrates, different workflows, and
  different install methods. Customer language often conflates them ("wallcovering" / "wall
  vinyl" / "wallpaper") — the disambiguation happens in the intake conversation, then routes
  to the correct application.
  GAPS that need verification:
  (1) HONBLUE's primary wallpaper substrate vendors and products (commercial wallcovering
      brands typically include Wolf-Gordon, Maharam, Carnegie, Phillip Jeffries, MDC; HONBLUE
      may print on neutral substrate from these vendors OR have its own wallpaper substrate)
  (2) HONBLUE's paste system (traditional wallpaper paste vs. peel-and-stick vs. pre-pasted)
  (3) HONBLUE's WIA-certified installer count and certification levels
  (4) HONBLUE wallcovering project profile (TI tenant improvements, hospitality, healthcare,
      retail flagship)
  (5) HONBLUE pricing approach (per-roll, per-square-foot, per-job)
  (6) Whether HONBLUE handles wallcovering REMOVAL as a service (preparing walls that already
      have failing wallpaper for new install)
  RECOMMEND: Install lead (WIA installer count + skills) + Stan (substrate sourcing) + sales
  lead (customer segmentation).

status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P1-1 refresh with B7 wallcovering family — DreamScape commercial vinyl, Terralon non-woven, Walltalkers premium, Wall Armor coating, Roman adhesives)

aliases:
  - commercial wallpaper
  - custom wallpaper
  - wallcovering
  - wall covering
  - commercial wallcovering
  - printed wallpaper
  - vinyl wallcovering
  - non-woven wallcovering
  - peel-and-stick wallpaper (for some compositions)
  - wall wrap (informal — but properly maps to wall-graphic; flag for intake clarification)
  # === shop.honblue.com B2C alignment (Henry directive 2026-05-29) ===
  # Trade Partners + Design Partners route through shop.honblue.com which carries
  # peel-and-stick + non-woven wallpaper for residential / trade / hospitality customers.
  # Per Henry: B2C Shopify orders must flow into the same production pipeline as B2B —
  # no severe translation layer. See `_b2c-shopify-mapping.md` for SKU-to-composition mapping.
  - peel and stick wallpaper          # shop.honblue.com primary product label
  - peel & stick wallpaper            # shop.honblue.com primary product label
  - paste the wall wallpaper          # shop.honblue.com primary product label
  - paste-the-wall wallpaper
  - custom mural wallpaper            # B2C uses "wallpaper or mural" interchangeably
  - wall mural
  - custom mural
  - residential wallpaper
  - rental wallpaper
  - removable wallpaper
  - made-to-order wallpaper
  - Hawaii wallpaper
  - Hawaiian wallpaper
  - tropical wallpaper
  - Honolulu wallpaper
  - eco-friendly wallpaper
  - print on demand wallpaper
  - DIY wallpaper
  # === Design / collection categories (shop.honblue.com B2C navigation) ===
  - Abstract wallpaper
  - Asian inspired wallpaper
  - Geometric wallpaper
  - Hawai'i inspired wallpaper
  - Pacific Islands wallpaper
  - Various wallpaper
  # === Texture variants ===
  - Suede wallpaper
  - Fabric wallpaper
  - Canvas wallpaper

# NOTE: "wall vinyl" and "printed wall graphic" are NOT aliases for wallpaper-b2b.
# Those terms refer to the wall-graphic application (3M IJ40 + cast laminate, printed adhesive
# vinyl). Wallpaper-b2b uses different substrates (polyester/non-woven, often paste-applied)
# and a different install discipline (WIA-aligned wallcovering install vs. vinyl wall install).

typical_use_contexts:
  - indoor_permanent
  - indoor_temporary

typical_buyers:
  - Interior designer / architect (specification phase; often specifies wallcovering by brand)
  - Hospitality general manager (hotel guest rooms, public areas, ballroom, corridors)
  - Healthcare facility manager (patient room, exam room, lobby; antimicrobial wallcoverings)
  - Retail flagship designer (premium retail interior)
  - Corporate office facilities (TI projects with wallcovering specification)
  - Property manager (premium residential lobby, common areas)
  - Restaurant / hospitality interior designer (themed dining environments)

typical_industries:
  - hospitality
  - healthcare
  - corporate
  - nonprofit-education

appears_in_use_cases:
  - environment-refresh
  - brand-rollout
typical_industries_notes:
  - Hospitality (hotels, resorts, restaurants) — by far the largest segment
  - Healthcare (hospitals, clinics, medical offices) — antimicrobial wallcovering common
  - Corporate office TI projects
  - Retail flagship and brand stores
  - Education (university interiors, premium institutional)
  - Government / municipal premium interiors
  - Residential (high-end residential lobbies and premium common areas)

size_range:
  smallest: single accent wall (under 50 sq ft)
  largest: full-property hospitality install (hundreds of guest rooms + public areas, 10,000+ sq ft)

typical_lead_time_band: 3-6 weeks standard (custom print + install); larger hospitality projects 6-12 weeks
typical_price_band: high

certifications:
  - class_a_fire (most commercial wallcoverings carry Class A fire rating; verify per product)

division: lfg

typical_compositions:
  - name: Custom Commercial Wallcovering Install (DreamScape 20oz Type II, paste-applied)
    use_context: indoor_permanent
    description: Standard B2B custom wallcovering composition. Custom-printed on DreamScape 20oz Type II commercial vinyl wallcovering (CFFA-W-101 / CCC-W-408D classification), paste-applied with Roman PRO-880 by WIA-aligned installer. Used for hospitality, corporate, healthcare, retail interior projects. ASTM E84 Class A, NSF-342 Silver, LEED v4 credits. 5-year manufacturer warranty.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: commercial-wallcovering
        role: wallcovering_substrate (DreamScape 20oz Type II at 13 oz/sq yd weight tier — HONBLUE's primary documented vinyl wallcovering)
      - id: roman-wallcovering-adhesives
        role: adhesive_system (Roman PRO-880 Ultra Clear Strippable — 0% VOC per EPA Method 24; LEED-compliant)
    workflows:
      - id: prepress-file-prep
        role: "prepress (specialty: pattern repeat, color management for wallcovering — DreamScape optimal white point CieLab L*93.04 a*-0.27 b*-1.42)"
      - id: latex-print-hp-latex
        role: print (HP Latex L360 confirmed compatible with DreamScape and Walltalkers per B7 findings)
    labor:
      - id: prepress-labor
        role: prepress
      - id: wallcovering-install
        role: install (WIA-aligned; install protocol per DreamScape Arch Spec — 65°F+ for 4 days before / throughout / 4-7 days after; Hawaii humidity adjustment per SME)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - class_a_fire

  - name: Premium Non-PVC Wallcovering Install (DreamScape Terralon non-woven)
    use_context: indoor_permanent
    description: PVC-free non-woven wallcovering for projects with sustainability spec requirements (LEED 4.1 / 4.2 with +30% post-consumer content, LEED v4 credits, healthcare facilities, schools, ASTM E96 Wet Cup ≥60 perms for mold/mildew resistance). CCC-W-408-D Type II PVC-Free classification. Premium pricing for the certification value.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: non-woven-wallcovering
        role: wallcovering_substrate (DreamScape Terralon PVC-free non-woven — paste-the-wall install, not paste-the-paper)
      - id: roman-wallcovering-adhesives
        role: adhesive_system (Roman PRO-880 — 0% VOC stacks with Terralon's CA IAQ 1350 / LEED credits)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
    labor:
      - id: prepress-labor
        role: prepress
      - id: wallcovering-install
        role: install (paste-the-wall technique for non-woven; ASTM E84 + NFPA 101 certified)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - class_a_fire

  - name: Hospitality Multi-Room Wallcovering Program
    use_context: indoor_permanent
    description: Multi-room hospitality wallcovering program — hotel guest rooms, corridors, ballroom dividers, restaurant interiors at scale. Coordinated production and multi-day install across many rooms. Common for property renovations and new hotel construction. DreamScape is the documented HONBLUE primary brand per B7; textile / grasscloth variants available for premium hospitality (true natural fiber, NOT vinyl-look grasscloth).
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: commercial-wallcovering
        role: primary_wallcovering_substrate (DreamScape 20oz Type II — volume hospitality default)
      - id: textile-wallcovering
        role: premium_alternative (true natural-fiber grasscloth / sisal / jute / silk / linen for premium hospitality; Phillip Jeffries supplier — see SME log B7 item)
      - id: roman-wallcovering-adhesives
        role: adhesive_system
    workflows:
      - id: prepress-file-prep
        role: prepress (multi-room sequencing, pattern coordination, color management at scale)
      - id: latex-print-hp-latex
        role: print
    labor:
      - id: prepress-labor
        role: prepress
      - id: wallcovering-install
        role: install (multi-day team install; WIA-aligned crew; Hawaii humidity protocol per project SME)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - class_a_fire

  - name: Healthcare Antimicrobial Wallcovering
    use_context: indoor_permanent
    description: Antimicrobial-treated wallcovering for healthcare environments — patient rooms, exam rooms, lobbies. Type II vinyl with antimicrobial additive (Microban / similar). Code-compliance and infection-control standards matter; verify spec at quote. Often paired with ClearShield Wall Armor (ASTM F793 Type II Certified) for premium stain / scratch / abrasion / fire-retardant protection.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: antimicrobial-wallcovering
        role: primary_wallcovering_substrate (antimicrobial-treated Type II vinyl; specific product per healthcare specification)
      - id: clearshield-wall-armor
        role: optional_protective_coating (ASTM F793 Type II Certified — REQUIRES Marabu StarLam 1600R Roll-to-Roll application for certification; manual / HVLP application does NOT carry the certification)
      - id: roman-wallcovering-adhesives
        role: adhesive_system
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
    labor:
      - id: prepress-labor
        role: prepress
      - id: wallcovering-install
        role: install (WIA-aligned; infection-control-aware install protocol)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: custom
    certifications:
      - class_a_fire

  - name: Peel-and-Stick Wallcovering (TI / Pop-up / Rental Property)
    use_context: indoor_temporary
    description: Peel-and-stick wallcovering for tenant-improvement scenarios, pop-up retail activations, rental property aesthetic upgrades. PhotoTex and similar peel-and-stick substrates designed for clean removal at end of lease or campaign. Lower-tier durability vs. paste-applied; appropriate for shorter-term commitment.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: peel-and-stick-wallcovering
        role: primary_wallcovering_substrate (PhotoTex and equivalent — adhesive-backed; no paste required)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
    labor:
      - id: prepress-labor
        role: prepress
      - id: wallcovering-install
        role: install (simpler than paste-applied; customer-side install possible for small jobs)
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: medium
    complexity: standard
    certifications: []

  - name: Koroseal Walltalkers Premium Dry-Erase / Magnetic Wallcovering
    use_context: indoor_permanent
    description: Premium commercial-grade dry-erase / magnetic / projectable wallcovering family 

  - name: Textured Hospitality Wall Film
    use_context: indoor_permanent
    description: Textured printable wall film with surface texture — premium hospitality / boutique tier wallcovering distinct from smooth Type II vinyl. Used for design-forward hospitality lobbies, spas, premium retail.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: imageperfect-id5-walltex
        role: print_film
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
    labor:
      - id: prepress-labor
        role: prepress
      - id: wallcovering-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
    durability_expectation: long
    complexity: standard
    certifications: []

  - name: Residential / Seasonal Repositionable Wallcovering (B2C subset)
    use_context: indoor_temporary
    description: Repositionable adhesive PVC wallcovering for residential, seasonal, or short-cycle commercial applications. B2C subset — also surfaced on shop.honblue.com. Customer self-install common; no paste required. Distinct from B2B commercial Type II install.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: easy-on-spot-on-repositionable
        role: print_film (repositionable PVC)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
    labor:
      - id: prepress-labor
        role: prepress
    fulfillment:
      - id: will-call-oahu
    durability_expectation: medium
    complexity: standard
    certifications: []

---

# (body prose was truncated by linter - to be reconstructed)
