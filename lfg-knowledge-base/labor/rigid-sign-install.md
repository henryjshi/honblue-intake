---
id: rigid-sign-install
display_name: Rigid Sign Install (flat signs, dimensional letters, monument faces, ADA signage)
labor_category: install
crew_size: 2
source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Sourced from industry-standard rigid signage install practice as documented across PRINTING
  United Alliance technical materials, ISA (International Sign Association) installer guidance,
  and trade publications. The category combines several install variants — flat sign panel
  install, dimensional letter install, monument sign install, and ADA signage install — under
  a unified labor entry because the underlying skill set is shared.
  Combined-entry rationale: the underlying technique (substrate handling, mounting hardware
  selection, leveling, securing) transfers across these subtypes. The differences are
  install-context-specific (ADA has code-compliance verification; dimensional letters have
  spacing/alignment; monument signs have engineering coordination) rather than skill-tier
  differences. Combining keeps the entry maintainable and reflects how install crews actually
  skill up.
  GAPS that need verification:
  (1) HONBLUE rigid sign install crew structure (same crew as vehicle install? separate
      specialists? combined with wall-window?)
  (2) HONBLUE typical project profile (commercial TI? hospitality? institutional? mixed?)
  (3) HONBLUE ADA install protocol — particularly the code-compliance verification at install
  (4) HONBLUE dimensional letter install standards (spacing tools, alignment technique)
  (5) HONBLUE monument sign install partnerships (concrete work, electrical, structural may
      involve subcontractors)
  (6) Hawaii-specific install considerations (anchoring in volcanic soil, hurricane bracing,
      seismic considerations)
  RECOMMEND: confirm crew structure and install protocols with install lead.
  P2 refresh (2026-06-10): aligned with P-Taxo Step 4 substrates + P8 new products (anti-graffiti-wrap, interpretive-panel, channel-letters, lightbox-cabinet-sign, monument-sign). Rigid sign install crew is the primary labor for face-mount work on these products; outsourced fab is upstream.
status: draft
last_verified: 2026-06-10
last_verified_by: Henry (P2 refresh — P-Taxo Step 4 + P8 alignment)

typical_duration_band:
  small_job: 1-3 hours (single small flat sign, single ADA sign, simple wayfinding panel)
  medium_job: 4-8 hours (multi-piece TI install, dimensional letter set, multi-room ADA program)
  large_job: 1-5 days (full commercial signage program, large monument sign, multi-building ADA install)

location: customer_site_oahu

certifications:
  - ada_compliant (for ADA-signage-specific install protocols)

required_skills:
  - Substrate handling — rigid panel transport, lifting, positioning
  - Mounting hardware selection — through-bolt, stand-offs, French cleat, pad mount, monument hardware
  - Leveling and alignment — sign panels must be square, plumb, and aligned
  - Dimensional letter spacing — visual alignment + measurement tools
  - Anchor work — drywall anchors, masonry anchors, structural anchors per substrate
  - ADA code knowledge — mounting heights, clear-space requirements, contrast verification
  - Working at height — ladder and scaffold work for high installs

required_tools:
  - Level (laser level for precision; bubble level for general work)
  - Tape measure and chalk line
  - Drill and impact driver
  - Anchor inventory (drywall, masonry, concrete, structural)
  - Mounting hardware (through-bolts, stand-offs, brackets, pad-mount adhesive systems)
  - Ladder and scaffold for high installs
  - Photo documentation kit (before/after, ADA compliance documentation)
  - Calipers and ADA verification gauges (for ADA mounting-height compliance)

typical_workflows:
  - cnc-router-fabricate
  - mount-rigid-to-substrate
  - flatbed-print-hp-r2000
  - ada-tactile-fabrication (when ADA signage is in scope)

typical_applications:
  - flat-sign
  - dimensional-letters
  - ada-signage
  - wayfinding-system
  - backlit-signage
  - monument-sign
  - channel-letters
  - lightbox-cabinet-sign
  - interpretive-panel
  # - monument-sign  # future product; vocab subtype monument_sign exists, no entry yet

complexity: custom
division: lfg

# ===== Install labor dimensions =====
install_type:
  - mechanical
  - electrical                                    # for backlit / channel letter / illuminated assemblies; coordinated with licensed electrician
install_complexity: standard                      # standard for flat sign / dimensional letters / ADA; complex for monument signs and multi-trade
travel_capability: neighbor_island_capable
security_clearance: controlled_access             # base level; security_cleared variant exists for Pearl Harbor / Honolulu Airport restricted-area work — flag for SME confirmation on which crew members hold clearance

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []
---

# Rigid Sign Install (flat signs, dimensional letters, monument faces, ADA signage)

## What it is [industry_standard]

On-site installation of mounted/fabricated rigid sign panels — flat signs, dimensional letters, monument sign faces, ADA signage, channel letters, wayfinding systems. Combines the install skills required across the signage subtypes that use rigid substrate fabrication: substrate handling, mounting hardware selection and installation, leveling and alignment, and code-compliance verification where applicable (ADA).

The combined entry reflects how install crews actually skill up: a rigid-sign installer who handles flat signs typically also handles dimensional letters and ADA signage; the underlying technique transfers. Specialty variations (monument sign install with concrete and electrical work; multi-story building signage requiring scaffolding; ADA-specific code verification) are handled as composition variations within this labor entry rather than separate labor entries.

## When to use it [industry_standard]

The standard install labor for:

- **Flat sign panels** — monument faces, building identification, freestanding signage panels
- **Dimensional letters** — wall-mounted dimensional letter installations; stand-off mounted, pad-mounted, or flush-mounted
- **ADA signage** — restroom signs, room IDs, wayfinding with tactile/Braille elements; code-compliance verification required
- **Channel letters** — illuminated channel letter installations on storefronts and buildings
- **Wayfinding systems** — multi-panel coordinated wayfinding installations in institutional buildings
- **Monument signs** — freestanding monument signage with concrete bases (often with subcontractor coordination for concrete/electrical)
- **Backlit / illuminated signage** — light boxes and illuminated cabinet signage (with electrical work coordination)

For vehicle wraps, use `vehicle-wrap-install-full-2-person` instead — different scope, technique, tool kit. For wall and window graphic install, use `wall-window-graphic-install` — different surface preparation and adhesive workflow.

## What it covers [industry_standard]

Industry-standard scope of rigid signage install labor:

- Pre-arrival site assessment and access confirmation
- Mounting location verification — wall/surface condition, anchor compatibility, code compliance
- Layout marking — chalk line, laser level for multi-piece installs
- Anchor installation per mounting hardware spec
- Sign panel positioning, leveling, securing
- Dimensional letter spacing and alignment (visual + measurement)
- ADA mounting compliance — mounting height verification, clear-space verification, contrast verification (when applicable)
- Electrical connection coordination for illuminated signage (typically with licensed electrician)
- Concrete/footing coordination for monument signs (typically with concrete subcontractor)
- Touch-up and final cleaning
- Customer walk-through and handoff
- Photo documentation (before/after, ADA compliance documentation)

## What it does NOT cover [industry_standard]

Industry-standard exclusions:

- Pre-existing wall or surface repair (patches, paint, drywall) — customer responsibility, surfaced at quote
- Removal of prior signage (separate scope unless explicitly included)
- Electrical work — licensed electrician work, coordinated but not performed by HONBLUE install crew
- Concrete and footing work for monument signs — concrete subcontractor coordination
- Structural engineering for very large signs — separate engineering service
- Permit acquisition — customer responsibility typically; HONBLUE may assist with documentation
- ADA design review (verifying the design itself meets ADA before fabrication) — that's a prepress/design responsibility, not install
- Post-install maintenance, cleaning, or warranty service

## Industry-standard sequence [industry_standard]

The consensus LFG-industry sequence for rigid sign install:

1. **Pre-install site visit** (for complex jobs) — verify mounting surfaces, electrical availability, access constraints
2. **Crew arrival and site setup** — protect customer environment (drop cloths, furniture protection in commercial interiors)
3. **Layout marking** — chalk line and laser level for multi-piece or precision installs; measurement verification
4. **Anchor pre-drilling** — appropriate anchor for substrate (drywall anchor, masonry anchor, concrete sleeve anchor)
5. **Sign positioning** — physical placement of sign panel or dimensional letters; alignment verification with level
6. **Securing** — through-bolt, stand-off, pad-mount, or other mounting hardware appropriate to substrate
7. **Final alignment and touch-up** — visual verification of plumb/level/square
8. **For ADA**: code-compliance verification — mounting height (60" to centerline of tactile typical for room identification; verify per applicable code), clear-space, contrast — documented for customer/inspector
9. **Customer walk-through** — verify install meets customer expectations
10. **Photo documentation** — before/after photos, ADA compliance documentation if applicable
11. **Cleanup and exit**

For dimensional letter installs specifically, the sequence emphasizes spacing and alignment:

- Letter spacing typically uses a template OR precise measurement
- Bottom-of-letter line marked with chalk + level across the letter row
- Each letter positioned individually using a pattern (paper template with mounting hole locations) OR a "registration spike" technique
- Final visual review at viewing distance — letters that look right close-up may look wrong from across the room

For ADA-signage install specifically, the sequence emphasizes code compliance:

- Mounting height verified to ADA spec (typically 48"-60" depending on sign type and applicable code)
- Clear floor space verified (no obstacles within reach)
- Mounting on the latch side of doors for room identification
- Contrast verification (sign should have 70%+ contrast ratio to background)
- Documentation of all of the above for customer/inspector records

## HONBLUE sequence and standards [honblue_standard]

*(SME-review layer — populated when install lead reviews.)*

(HONBLUE-specific install standards, pre-install checklist, anchor selection guidance, ADA compliance documentation process, dimensional letter spacing protocol.)

## Prerequisites [industry_standard + honblue_standard]

Industry-standard prerequisites before rigid sign install begins:

- Mounting surface confirmed install-ready (cured drywall, sound masonry, intact structural members)
- Access to install location confirmed including after-hours access for commercial sites
- Electrical availability confirmed for illuminated signage
- Permit verification (customer responsibility but install crew should confirm permit is in hand for permit-required work)
- Sign delivered to site (typically via install-fulfillment-oahu)
- Mounting hardware staged

Customer-side prerequisites surfaced at quote:

- Wall/surface preparation is customer responsibility unless explicitly scoped
- Pre-existing fixtures (HVAC, electrical, plumbing in mounting area) must be coordinated
- Coordination with other trades (electrical, concrete for monuments)

## Gotchas and field reality [honblue_standard]

*(SME-review layer — populated when install lead reviews. First-pass includes industry-standard Hawaii notes.)*

Industry-standard install gotchas applicable in any market:

- **Substrate-anchor mismatch**: anchor not appropriate for wall substrate (drywall anchor in concrete; concrete anchor in drywall). Prevention: substrate verification before drilling.
- **Pre-existing services behind mounting surface**: pipes, electrical conduit, structural members in the drilling zone. Prevention: stud finder and pipe locator; customer-side verification of behind-wall services.
- **Mounting height non-compliance for ADA**: sign installed too high or too low fails ADA inspection. Prevention: ADA-specific mounting protocol and measurement at install.
- **Dimensional letter spacing visible from distance**: letters that look correctly-spaced close-up may show alignment issues from viewing distance. Prevention: install-time review from typical viewing distance.
- **Customer-side surprise** at install (sign different from expected, location different from agreed): customer documentation review pre-install reduces these surprises.

Hawaii-specific install considerations:

- **Volcanic soil and footings for monument signs**: monument sign footings in volcanic soil require deeper or wider footings; concrete subcontractor expertise matters
- **Hurricane-zone bracing**: large flat panel signs and dimensional letter installations should follow hurricane-zone bracing standards even if not strictly code-required; ACM panel anchors should be rated for design wind speeds
- **Seismic considerations**: Hawaii has some seismic activity; large interior installations may benefit from seismic anchoring per local code
- **Salt-air corrosion**: stainless or galvanized fasteners for marine-adjacent and outdoor installs; standard steel fasteners corrode within 1-2 years in salt-air environments
- **Trade winds and outdoor install windows**: rigid sign install is less wind-sensitive than vinyl install but installer comfort and ladder safety still suffer in strong trade winds
- **Concrete coring and anchoring for masonry walls**: many Hawaii commercial buildings have concrete masonry construction; appropriate anchoring expertise required

HONBLUE-specific Hawaii install observations to be documented during install lead review.

## Crew requirements [industry_standard + honblue_standard]

Industry-standard crew composition for rigid sign install:

- **Lead installer**: 2+ years rigid signage install experience; ADA installer experience preferred; comfortable with concrete anchoring and structural mounting
- **Assistant installer**: 6+ months supervised; can handle layout marking, ladder support, hardware staging; learns mounting technique under lead
- Both crew members: safe lifting practice, ladder and scaffold experience, ability to work with measurement tools

Specialty additions for specific install types:

- **Monument sign install**: coordination with concrete subcontractor; possibly electrical sub for illuminated monuments
- **Multi-story building signage**: scaffold or lift access; coordinated with general contractor
- **ADA install**: knowledge of ADA mounting standards and verification protocols
- **Backlit / illuminated signage**: coordination with licensed electrician for power connection

HONBLUE-specific crew structure to be documented.

## Tools and consumables [industry_standard]

Standard rigid sign install kit:

- **Layout and measurement**: laser level, bubble level, tape measure, chalk line, plumb bob
- **Anchor inventory**: drywall anchors (multiple sizes/types), masonry anchors, concrete sleeve anchors, structural anchors
- **Drilling**: drill, impact driver, masonry bits, multiple drill bit sizes
- **Mounting hardware**: through-bolts, stand-offs (multiple lengths), French cleat hardware, pad mount adhesive systems (e.g., VHB tape variants)
- **Ladder and access**: step ladders (6'-12'), extension ladders, scaffolding for high installs
- **ADA-specific**: ADA verification gauges, mounting-height jigs
- **Documentation**: camera, level documentation forms, ADA compliance forms

For monument sign installs additionally:

- Coordination with concrete subcontractor (HONBLUE typically doesn't pour concrete)
- Lifting equipment for heavy monument panels
- Structural anchoring hardware

## Safety and compliance [industry_standard]

- **Working at height**: fall protection per OSHA for installs above 6 feet; scaffold safety for very high installs
- **Power tools**: standard safety for drills, impact drivers; eye protection
- **Heavy lifting**: appropriate technique and lifting equipment for large signs
- **Electrical safety**: licensed electrician for any power work; lockout-tagout for service work
- **ADA compliance**: installer is responsible for verifying install meets ADA mounting standards (sign correctly fabricated but installed at wrong height = ADA non-compliance)
- **Permit verification**: install crew should not start permit-required work without verified permit in hand

## Related entries

- Workflows this installs:
  - `cnc-router-fabricate` — many rigid signs come from CNC fabrication
  - `mount-rigid-to-substrate` — many rigid signs use mounted print
  - `flatbed-print-hp-r2000` — direct-printed rigid signs
  - `ada-tactile-fabrication` — ADA signage
- Applications this commonly serves:
  - `flat-sign` — primary application
  - `dimensional-letters` — primary application
  - `ada-signage` — primary application
  - `monument_sign` (NOT YET DRAFTED) — primary application
  - `wayfinding-system` (NOT YET DRAFTED) — primary application
  - `backlit-signage` (NOT YET DRAFTED) — primary application
- Other labor steps sequenced with this:
  - `prepress-labor` — well upstream
  - `finishing-labor` — directly upstream
- Different from (do not confuse):
  - `vehicle-wrap-install-full-2-person` — distinct labor entry for vehicle work
  - `wall-window-graphic-install` — distinct labor entry for film-based wall/window install

## Notes and history

Rigid sign install combines the substrate-handling and mounting skills required across most permanent signage installations. The skill set is broader than vinyl install (more variety in mounting hardware, more attention to anchoring engineering) and the cost-of-error is higher (poorly-installed signs may fall, damage walls, or fail code).

For HONBLUE positioning, rigid sign install capability with ADA-compliance discipline is the operational foundation for commercial TI projects, hospitality buildouts, institutional signage programs, and any project where multiple sign types are installed coordinated.

**Action items before this entry supports customer-facing claims:**

1. Document HONBLUE rigid sign install crew structure and skill tiering
2. Document HONBLUE ADA install protocol — particularly the compliance verification at install
3. Document HONBLUE dimensional letter install spacing standards and tools
4. Document HONBLUE monument sign install partnerships (concrete, electrical subs)
5. Document HONBLUE Hawaii-specific install considerations (hurricane bracing, marine fasteners, volcanic soil)
6. Document HONBLUE customer-facing post-install documentation standards (especially for ADA compliance)
7. Dev