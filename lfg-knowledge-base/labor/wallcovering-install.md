---
id: wallcovering-install
display_name: Wallcovering Install (WIA-aligned commercial wallcovering install)
labor_category: install
crew_size: 2
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from WIA (Wallcovering Installers Association) industry-standard practice and
  manufacturer install bulletins gathered in HONBLUE's spec sheet folder across B7 +
  P1-1 + P1-4 work:
  - DreamScape Architect's Specification (B7) — humidity protocol 65°F+ for 4 days before /
    throughout / 4-7 days after install
  - DreamScape Vinyl Install Instructions (B7) — Roman PRO-880 referenced as recommended
    adhesive
  - Koroseal Walltalkers Spec October 2020 + Installation Instructions (B7) — **§1.4 B
    requires ≥3-year documented installer experience** for dry-erase wallcovering install
  - Roman PRO-880 Ultra Clear Adhesive TDS (Updated 1/16/18, B7) — 6-week cure for strippable
    removal; 32% solids; 330 sq ft/gallon; 0% VOC per EPA Method 24
  - ClearShield Wall Armor Product Info 7.6.17 (B7) — Type II Certification REQUIRES
    Marabu StarLam 1600R Roll-to-Roll application; manual / HVLP application does NOT
    carry the certification
  - UltraFlex Wallscapes Application Instructions (B7) — Zinsser / Roman as recommended
    clay-based or clear vinyl adhesive
  - HB Dry Erase Film Product Data Bulletin (04.07.09, B8) — dry application only;
    flat surfaces only; min app temp 40°F
  Confidence raised 7 → 8 in P2-1 refresh. Manufacturer-stated install protocols documented
  and grounded in spec sheet evidence. CRITICAL SME blockers carry forward:
  (1) HONBLUE WIA-aligned ≥3-yr installer roster compliance for Walltalkers
  (2) HONBLUE Marabu StarLam 1600R availability for Wall Armor Type II Certification
  (3) HONBLUE Hawaii humidity install protocol documentation per DreamScape
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P2-1 refresh — added DreamScape humidity protocol, Walltalkers ≥3-yr installer requirement, Roman cure-time, Wall Armor StarLam dependency, HB Dry Erase dry-only application)

aliases:
  - wallpaper install
  - wallcovering installation
  - commercial wallpaper install
  - WIA install
  - paste-applied wallcovering install
  - peel-and-stick wallcovering install

typical_duration_band:
  small_job: 2-4 hours (single accent wall or small room)
  medium_job: 1-3 days (multi-room commercial install, hotel guest rooms in series)
  large_job: 1-3 weeks (full-property hospitality install across many rooms)

location: customer_site_oahu

certifications:
  - wia (Wallcovering Installers Association — distinct certification from vinyl wrap install)

required_skills:
  - WIA wallcovering install discipline
  - Pattern matching and panel sequencing for repeat-pattern wallcoverings
  - Wall preparation: cleaning, priming, repairing existing surfaces
  - Paste mixing and application (traditional wallcoverings)
  - Peel-and-stick application (modern variants)
  - Seam handling and rolling
  - Corner and edge work
  - Multi-day project pacing for multi-room programs

required_tools:
  - WIA-standard wallcovering install kit:
    - Smoothing brushes (specialized for wallcovering vs. vinyl squeegee)
    - Seam roller
    - Trim knife and straight edge
    - Plumb line and laser level
    - Paste bucket, paste brush, paste mixer
    - Wallcovering activator / sizing primer where required
  - Drop cloths and surface protection
  - Step ladders for ceiling-area work
  - Pattern measurement and panel-cutting tools
  - Photo documentation kit

typical_workflows:
  - prepress-file-prep (for custom-printed wallcovering)
  - latex-print-hp-latex (for custom-printed wallcovering production; HONBLUE side)

typical_applications:
  - wallpaper-b2b (primary application)

complexity: custom
division: lfg

# ===== Install labor dimensions =====
install_type:
  - wallcovering
install_complexity: standard                      # standard for typical hospitality / corporate / healthcare; complex for premium architectural multi-room programs
travel_capability: neighbor_island_capable        # verify — wallcovering install crew travel capability needs SME confirmation
security_clearance: controlled_access

# ===== Legal implications =====
legal_implications:
  - wia-installer-experience-clause            # Walltalkers Spec §1.4 B: ≥3-year documented installer experience for dry-erase wallcovering — HONBLUE roster compliance per project
  - dreamscape-humidity-install-protocol       # DreamScape Arch Spec: 65°F+ for 4 days before / throughout / 4-7 days after install — Hawaii humidity adjustment required
  - roman-six-week-cure-disclosure             # Roman PRO-880: 6-week cure for strippable removal; customer expectation on removal timing
  - roman-primer-pairing-clause                # Roman products require new bare drywall OR Roman primer; off-primer install voids warranty
  - wall-armor-starlam-application-method-clause # ClearShield Wall Armor Type II Cert REQUIRES Marabu StarLam 1600R Roll-to-Roll; manual / HVLP DOES NOT carry certification
  - hb-dry-erase-dry-only-application          # HB Dry Erase Film: dry application only; wet application causes adhesive clouding
  - flat-surface-only-disclosure               # Most wallcovering substrates require flat smooth wall; textured / porous surface incompatibility
  - fresh-paint-cure-disclosure                # Fresh paint requires 30-day minimum cure; Hawaii humidity extends
  - pattern-match-multi-panel-clause           # Pattern-match across panels: small tolerance variation may occur; customer expectation per project
  - leed-voc-substantiation-clause             # Roman PRO-880 0% VOC per EPA Method 24 supports LEED claims when paired with DreamScape NSF-342 + CA 01350
  - end-of-life-removal-scope-clause           # Wallcovering removal is separate scope from install
  - customer-art-ip-indemnification            # Custom-printed wallcovering: customer-supplied content requires IP indemnification

# ===== Substrate-specific install protocols =====
manufacturer_install_protocols:

  dreamscape_commercial_vinyl_terralon_non_woven:
    source: DreamScape Architect's Specification (B7)
    humidity_protocol: 65°F+ for 4 days before / throughout / 4-7 days after install
    adhesive_recommended: Roman PRO-880 Ultra Clear Strippable
    primer_recommended: Roman primer OR new bare drywall
    print_path_compatible: HP Latex L360 confirmed compatible
    hawaii_adjustment: humidity protocol extension per Install Lead (SME)

  koroseal_walltalkers:
    source: Walltalkers Specification October 2020 + Installation Instructions (B7)
    installer_experience_required: ≥3-year documented installer experience per Spec §1.4 B (CRITICAL)
    six_sub_variants: Nu-Vu-Rite / Project-Rite / Matte-Rite / Projectable Mag-Rite / Mag-Rite / Mag-Rite 59
    adhesive_compatible: Roman PRO-880 + Walltalkers-specified primers
    install_categories:
      - paste_applied (standard wallcovering install with Roman PRO-880)
      - adhesive_backed (Matte-Rite variant; peel-and-stick install)
      - woven_backing_magnetic (Projectable Mag-Rite + Mag-Rite 59 — ferrous sheet adds weight + install discipline)

  clearshield_wall_armor:
    source: ClearShield Wall Armor Product Info 7.6.17 (B7)
    type_ii_certification_application_method: REQUIRES Marabu StarLam 1600R Roll-to-Roll
    alternative_methods_no_certification:
      - hand_roller_two_coats_with_drying_between
      - hvlp_spray_1.3_to_1.6mm_tip_45_to_55_psi
    compatible_substrates:
      - DreamScape Matte
      - DreamScape Suede
      - DreamScape Terralon
      - KoroGraphics Abaco Beach
      - PhotoTex
      - UltraFlex Wallscapes Suede
    compatible_inks: HP Latex Gen I/II/III + eco-solvent + UV-curable

  roman_pro_880_adhesive:
    source: Roman PRO-880 TDS Updated 1/16/18 (B7)
    base: Starch / water-based
    application: Roller or pasting machine
    coverage: ~330 sq ft / gallon
    viscosity: 40,000-45,000 cps
    solids: ~32%
    voc: 0% per EPA Method 24
    weight_tier_capability: undiluted hangs Type II + Type III; diluted for lightweight + pre-pasted
    strippable_cure: 6-week cure with fabric-backed vinyl over bare drywall
    storage: avoid freezing; keep cool and dry

  hb_dry_erase_film:
    source: HB Dry Erase Film PDB 04.07.09 (B8)
    application: dry only — wet application causes adhesive clouding
    surfaces: flat surfaces only
    min_application_temp: 40°F
    customer_care: use only dry-erase markers; permanent markers damage the surface
    storage: 1-year shelf life @ 70°F / 50% RH

  seal_write_dry_erase_laminate:
    source: SEAL PS Laminating Films product sheet 340143/05/2012 (B8)
    application: cold-roll lamination over printed background
    function: converts any printed graphic to dry-erase write-on/wipe-off surface
    uv_absorbers: NO (indoor only)

# Sub-batch 30 — SME questions
sme_questions:
  - id: q-walltalkers-installer-roster
    question: "Does HONBLUE have a ≥3-year documented Walltalkers installer roster per Spec §1.4 B?"
    context: |
      Walltalkers 10-year warranty requires installer ≥3 yrs documented experience. This is a
      critical multi-product blocker — caps confidence on dry-erase-wall-system + wallpaper-b2b.
      Need: documented roster (names + start dates) + Walltalkers training certifications if any.
    owner: install_lead
    priority: critical
    answer_format: structured
    answer_schema:
      roster_documented: yes_no
      roster_names: free_text
      walltalkers_training: free_text
      earliest_documented_install_date: free_text
    estimated_time_min: 5
    status: open

  - id: q-roman-pro-880-vs-838-stocking
    question: "Which Roman PRO adhesive is HONBLUE's everyday stocked workhorse — PRO-880 or PRO-838?"
    context: |
      Both PRO-880 (Ultra Clear Strippable) and PRO-838 (Clear Strippable) are valid for
      strippable Type II vinyl install. SKU split determines the default install path + sales
      positioning of strip-removability cure window (6 wks for PRO-880).
    owner: install_lead
    priority: high
    answer_format: multi_select
    answer_schema:
      primary_stocked: ['PRO-880', 'PRO-838', 'both', 'neither']
      pro_999_stocked: yes_no
      notes: free_text
    estimated_time_min: 2
    status: open

  - id: q-hawaii-humidity-dreamscape-protocol
    question: "What's HONBLUE's Hawaii humidity install protocol for DreamScape?"
    context: |
      Manufacturer spec: 65°F+ during install and 4 days after, RH per DreamScape spec. Hawaii's
      higher ambient humidity may require adjustment. Looking for HONBLUE's actual practice —
      which trade-wind conditions or seasonal windows do you avoid, what cure-time observations,
      any extra prep steps.
    owner: install_lead
    priority: medium
    answer_format: free_text
    estimated_time_min: 5
    status: open
---

# Wallcovering Install (WIA-aligned commercial wallcovering install)

## What it is [industry_standard]

The labor of installing commercial wallcovering — distinct from vinyl wall graphic install (the `wall-window-graphic-install` entry). Wallcovering install uses WIA (Wallcovering Installers Association) discipline: paste systems for traditional wallcoverings, peel-and-stick technique for modern variants, pattern matching across panels for repeat-pattern designs, seam handling, corner work.

HONBLUE's WIA membership (documented on the certifications page) supports this discipline. The skill set is different from vinyl wall install — wall prep is more rigorous, paste application is its own discipline, pattern matching is more demanding than vinyl panel alignment.

## When to use it [industry_standard]

The right labor entry for:

- **Commercial wallcovering installs** — hospitality, healthcare, corporate, retail interior projects using Type II vinyl, non-woven, textile, or peel-and-stick wallcoverings
- **Multi-room hospitality programs** — hotel guest rooms, ballrooms, corridors at scale
- **Healthcare antimicrobial wallcovering install** — patient rooms, exam rooms with code-compliance verification
- **Premium architectural wallcovering** — lobby installations, hospitality public areas
- **Tenant-improvement (TI) projects** specifying wallcovering by brand

For vinyl wall graphic install (printed adhesive vinyl applied to wall), use `wall-window-graphic-install` instead — different skill set.

## What it covers [industry_standard]

Industry-standard scope of wallcovering install labor:

- Pre-arrival site assessment (wall condition, room access, project timeline)
- Wall preparation:
  - Cleaning (more rigorous than vinyl wall install — existing paint, dust, old wallcovering remnants)
  - Priming where required (most wallcoverings require primed wall surface for adhesion)
  - Wall imperfection repair (small fills; major wall repair is customer responsibility)
  - Sizing application (where wallcovering spec calls for it)
- Pattern measurement and panel cutting from rolls
- Paste mixing and application (traditional wallcoverings) OR liner removal (peel-and-stick)
- Panel hanging with pattern matching across seams
- Smoothing with brush (not squeegee — wallcovering technique)
- Seam rolling for clean seams
- Trim to edges and corners
- Final inspection
- Customer walk-through and care instructions

## What it does NOT cover [industry_standard]

- Major wall repair (drywall replacement, large fills, structural repair)
- Painting walls before install (customer responsibility unless explicitly scoped)
- Removing failing wallpaper or wallcovering (separate service — wallcovering removal labor)
- Furniture moving or interior space prep (customer responsibility typically)
- Electrical or plumbing work behind walls
- Post-install cleaning beyond the install area
- Daily maintenance after install

The most common scope confusion: customers expecting wall preparation including patches and paint to be included in wallcovering install scope. Industry-standard practice is to clearly scope wall condition at quote.

## Industry-standard sequence [industry_standard]

Per WIA wallcovering install standards:

1. **Site arrival and assessment** — document wall conditions, identify any pre-existing issues
2. **Wall preparation**:
   - Clean walls thoroughly (wipe down, vacuum dust)
   - Repair small imperfections (small fills, sanding)
   - Prime where wallcovering substrate requires it
   - Apply sizing if specified for the wallcovering type
3. **Layout and pattern planning**:
   - Plumb line first panel position
   - Pattern repeat measurement
   - Panel sequencing planning (which panel goes where, especially for patterns)
4. **Panel cutting** from roll with pattern matching to next panel
5. **Paste application** (traditional) OR **liner removal** (peel-and-stick):
   - Traditional: paste applied to back of wallcovering, "book" for proper soak time
   - Peel-and-stick: liner removed; positioned and pressed
6. **Panel hanging**:
   - Position to plumb line
   - Smooth from top down with brush
   - Match pattern at seam to previous panel
7. **Seam rolling** — roll seam with seam roller for clean butt joint
8. **Trim and detail work**:
   - Trim at ceiling, baseboards, corners
   - Wrap or trim at outlets, switches, vents
9. **Final inspection and walk-through**
10. **Cleanup and exit**

For multi-room hospitality programs, this sequence runs across many rooms with consistent crew, materials, and pattern matching standards.

## HONBLUE sequence and standards [honblue_standard]

*(SME-review layer — install lead.)*

Specific HONBLUE wallcovering install practices, customer-facing standards, multi-room project management to be documented.

## Prerequisites [industry_standard]

Industry-standard prerequisites before wallcovering install begins:

- Walls confirmed install-ready: cured (no fresh paint under 30 days), clean, repaired
- Room access and customer-side coordination confirmed (especially for multi-room hospitality)
- Wallcovering material delivered to site
- Adhesive / paste materials available
- Climate-controlled environment for install (humidity and temperature affect paste behavior)

Customer-side prerequisites typically surfaced at quote:

- Wall surface preparation responsibility (HONBLUE crew arrives at install-ready walls; customer manages painters, drywall repair, electrical pre-work)
- Furniture / fixture removal from wall surfaces
- Power and water access for paste mixing (where applicable)
- After-hours access for commercial sites

## Gotchas and field reality [honblue_standard]

*(SME-review layer.)*

Industry-standard wallcovering install gotchas (Hawaii-relevant):

- **Humidity affects paste cure and bond**: Hawaii's high humidity can extend paste set time and (in extreme cases) prevent proper bond formation. Industry-standard mitigation: climate-controlled rooms during install; paste manufacturer's humidity tolerance reviewed.
- **Fresh paint adhesion failure**: walls painted under 30 days fail wallcovering bond. Customer education on proper paint cure before install.
- **Existing wallpaper or wallcovering**: must be removed before new install; older installations may damage drywall during removal. Customer education on removal scope.
- **Pattern match across long walls**: large-pattern wallcoverings (hospitality and architectural) require careful planning to maintain pattern alignment across 30+ foot walls.
- **Hot/humid open-area hospitality interiors**: some Hawaii hospitality has open-air common areas; wallcovering substrate selection must accommodate this.

HONBLUE-specific Hawaii install observations to be documented during install lead review.

## Crew requirements [industry_standard + honblue_standard]

Industry-standard wallcovering install crew composition:

- **Lead installer**: WIA-trained or certified; 3+ years wallcovering install experience; understands paste systems, pattern matching, complex layouts
- **Assistant installer**: 6+ months supervised wallcovering experience; runs straight wall sections, supports pattern matching under lead
- Both crew members: ladder safety, ability to work in customer interior spaces with appropriate professionalism

HONBLUE WIA membership status verified per certifications page. Actual installer count and certification tier to be confirmed by install lead.

## Tools and consumables [industry_standard]

Standard WIA wallcovering install kit:

- Smoothing brushes (multiple sizes; wallcovering-specific bristles)
- Seam roller (small and large)
- Trim knives (with straight edge / cutting guide)
- Plumb line and bubble level / laser level
- Paste bucket, paste brush or roller, paste mixing tools
- Pasting machine (for high-volume work; rolls wallcovering through paste application)
- Wallcovering activator / wall sizing / primer
- Drop cloths and surface protection
- Tape measure
- Step ladder (6-8 ft) and extension ladder for ceiling-area trim
- Cleanup buckets and sponges
- Photo documentation kit

## Safety and compliance [industry_standard]

- Working at height for ceiling-area trim
- Solvent / chemical exposure for primer and paste; ventilation
- Customer-site safety briefings for commercial environments (hospitality, healthcare especially)
- Clean room protocols for healthcare wallcovering installs

## Related entries

- Workflows this pairs with:
  - `prepress-file-prep` — for custom-printed wallcovering preparation
  - `latex-print-hp-latex` — for custom-printed wallcovering production (HONBLUE side, before install)
- Applications this commonly serves:
  - `wallpaper-b2b` — primary application
- Other labor steps sequenced with this:
  - `prepress-labor` — well upstream
- Different from (do not confuse):
  - `wall-window-graphic-install` — for vinyl wall graphic install (printed adhesive vinyl, not wallcovering)
  - `vehicle-wrap-install-full-2-person` — for vehicle install

## Notes and history

Wallcovering install is one of the longest-established interior install disciplines — predates modern vinyl wall graphic install by decades. WIA codifies the practice. HONBLUE's WIA membership supports the commercial wallcovering segment specifically.

The skill bridge between wallcovering install and vinyl wall graphic install is partial — both require wall prep and panel handling, but the techniques (paste vs. adhesive, smoothing brush vs. squeegee, pattern matching vs. graphic alignment) are different. A skilled vinyl wall installer is NOT automatically a skilled wallcovering installer.

**Action items:**

1. Document HONBLUE WIA-certified installer count
2. Document HONBLUE wallcovering install crew structure
3. Document HONBLUE paste system preferences and supplier
4. Document HONBLUE customer-facing wallcovering install standards
5. Document HONBLUE wallcovering removal capability if offered as service
6. Develop pricing approach for wallcovering install per project size
