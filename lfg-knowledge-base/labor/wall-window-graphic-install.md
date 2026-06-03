---
id: wall-window-graphic-install
display_name: Wall and Window Graphic Install (combined; see composition notes for wall vs. window differences)
labor_category: install
crew_size: 2
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Sourced from industry-standard install practice as documented in 3M Wall Prep Instruction
  Bulletin 5.37, PDAA installer curriculum, trade-press coverage of wall and window install
  techniques, plus manufacturer install bulletins gathered in HONBLUE's spec sheet folder
  across B1-B9 + P1: 3M IJ8624 textured-wall film install (3M Textured Surface Applicator
  Tools + heat-gun activation), 3M DI-NOC architectural surface install discipline, 3M
  Fasara wet-application install, FLEXcon 6180 two-part interior-mounted window system
  workflow constraints (no UV varnish on print side that bonds to mounting film; no drying
  powder on conventional offset), 3M 8170 perforated film first-surface-only application
  (dry only; not for heated/wipered/coated windows per PB §1.D).
  Confidence raised 7 → 8 in P2-1 refresh. Manufacturer-stated install protocols documented
  and grounded in spec sheet evidence. HONBLUE-specific operational truth (crew capacity,
  Fasara handling in-house vs subcontractor, Hawaii field reality from install lead) remains
  in honblue_standard section for SME review.
  GAPS that need verification:
  (1) HONBLUE wall+window install crew structure — same crew as vehicle? separate specialists?
  (2) HONBLUE customer-facing wall prep guidance document
  (3) HONBLUE's actual install duration data by wall size and surface type
  (4) Whether HONBLUE crew handles Fasara wet-application install or subs out (separate question
      from this combined dry-applied entry)
  (5) Hawaii-specific install challenges on stucco/concrete exteriors (common in Hawaii commercial)
  RECOMMEND: confirm wall+window install crew structure and Fasara handling with install lead.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P2-1 refresh — added IJ8624 textured wall, DI-NOC, Fasara wet, FLEXcon two-part, 8170 perforated, HB Dry Erase install protocols)

typical_duration_band:
  small_job: 1-3 hours (small wall graphic, single window decal, small storefront)
  medium_job: 4-8 hours (standard interior wall mural, storefront window package, conference room glass)
  large_job: 1-3 days (full-building exterior, multi-room office TI package, large architectural install)

location: customer_site_oahu

certifications:
  - uasg
  - pdaa_certified

required_skills:
  - Surface prep including wall texture assessment and glass-cleaner technique
  - Wet or dry adhesive application as appropriate to substrate
  - Squeegee technique on flat and contoured surfaces
  - Heat application for cast wall films on textured surfaces (3M Textured Surface Applicator Tools)
  - Tile / seam alignment on multi-panel installs
  - Ladder and scaffolding work for high-wall installs

required_tools:
  - Squeegees (felt, hard, soft)
  - Heat gun (for textured wall installs)
  - Glass cleaner and IPA
  - Detail blades and knifeless tape
  - 3M Textured Surface Applicator Tools (if running IJ8624 textured wall film)
  - Application solution + sprayer (for wet-application installs, including Fasara)
  - Drop cloths and floor protection
  - Step ladder and extension ladder
  - Photo documentation kit

typical_workflows:
  - laminate-roll-overlaminate
  - zund-contour-cut

typical_applications:
  - wall-graphic
  - window-graphic

complexity: custom
division: lfg

# ===== Install labor dimensions =====
install_type:
  - vinyl
install_complexity: standard
travel_capability: neighbor_island_capable
security_clearance: controlled_access

# ===== Legal implications =====
legal_implications:
  - surface-condition-disclaimer            # Wall surface condition is customer scope unless explicitly contracted
  - fresh-paint-30-day-cure-disclosure     # Fresh paint 30-day minimum cure before install — Hawaii humidity extends this
  - textured-wall-scope-clause             # Textured wall (stucco / concrete block / brick) requires IJ8624 + Textured Surface Applicator Tools; longer install time + higher cost
  - glass-cleaner-residue-clause           # Customer cleaning service silicone residue defeats window film adhesion; customer-side coordination required
  - hawaii-trade-wind-outdoor-install-clause # Outdoor wall installs subject to trade-wind delay / shelter scope
  - fasara-in-house-vs-subcontractor-clause  # Fasara wet-application install discipline distinct from dry-applied; HONBLUE handling TBD per project
  - flexcon-two-part-workflow-constraint-clause # FLEXcon 6180: no UV varnish on print side that bonds to mounting film; no drying powder on conventional offset
  - 8170-perforated-coated-glass-clause    # 3M 8170 not for windows with anti-reflection or scratch-resistance coatings (PB §1.D)
  - di-noc-catalog-sku-substantiation      # DI-NOC catalog-selected by SKU; customer aesthetic depends on accurate SKU + sample approval
  - hb-dry-erase-dry-only-disclosure       # HB Dry Erase Film: dry application only; wet application causes adhesive clouding
  - mcs-warranty-install-clause            # MCS warranty requires PDAA-certified install; non-certified install voids MCS
---

# Wall and Window Graphic Install (combined; see composition notes for wall vs. window differences)

## What it is [industry_standard]

On-site install of wall graphics, window graphics, and architectural film applications. The labor combines several closely-related install techniques that share a common skill base — surface preparation, adhesive film application, panel alignment, and finishing — but differ in surface specifics (wall texture vs. glass), tool kits, and dwell expectations.

A 2-person crew is the industry-standard default for medium and large installs. Single-installer work is feasible for small wall graphics and window decals but produces slower throughput and more rework on multi-panel jobs.

## When to use it [industry_standard]

The standard install labor for:

- **Wall graphics**: interior wall murals, accent walls, full-wall coverings on smooth or textured walls
- **Window graphics**: storefront window decals, vehicle window decals (delivered to customer for self-install OR shop-applied at customer site), interior glass partition graphics, architectural window film
- **Decorative window film**: Fasara wet-application install (see honblue_standard note on Fasara workflow specifics)
- **Indoor floor graphics**: floor decals using floor-rated film (workflow overlaps with wall/window install in skill set but is a distinct application)

For full vehicle wraps, use `vehicle-wrap-install-full-2-person` instead — the technique, scope, and tool kit are meaningfully different.

## What it covers [industry_standard]

Industry-standard scope of wall and window install labor:

- Pre-arrival surface assessment and site access confirmation
- Surface prep:
  - **For walls**: wash, dust removal, IPA wipe, primer if customer surface requires it; for textured walls (concrete block, stucco), high-heat install with 3M Textured Surface Applicator Tools per 3M Wall Prep Instruction Bulletin 5.37
  - **For windows**: glass cleaner wash, IPA wipe, dust-free workspace
- Adhesive film application:
  - **Dry application (default for printed wall/window vinyl)**: squeegee from center outward, heat-set on textured surfaces, alignment on multi-panel
  - **Wet application (Fasara decorative film, some specialty applications)**: water-with-surfactant spray, position film, squeegee out water and bubbles
- Heat-setting and post-heat for cast films on demanding surfaces
- Trim and detail work to edges, corners, frames
- Customer walk-through and post-install care instructions
- Touch-up of minor application defects

## What it does NOT cover [industry_standard]

Industry-standard exclusions:

- Wall preparation beyond surface cleaning — patch, paint, drywall repair are customer responsibility, surfaced at quote
- Removal of prior graphics (separate scope unless explicitly included)
- Glass replacement or window frame work
- Painting walls a different color before install (customer-side prep, not install scope)
- Ceiling, floor, or specialty surface adaptations
- Daily cleaning or maintenance after install

The most common scope confusion: customers who expect "the wall is part of the install scope" — patching nail holes, painting, etc. Industry-standard practice is to clearly scope wall condition expectations at quote.

## Industry-standard sequence [industry_standard]

Per 3M Wall Prep Instruction Bulletin 5.37 and industry-standard install practice:

1. **Site arrival and assessment** — confirm install location, document existing surface condition with photos
2. **Surface prep**:
   - Walls: identify surface type (drywall, plaster, concrete block, brick, stucco); execute appropriate prep sequence (smooth wall = clean + IPA; textured wall = clean + heat prep)
   - Windows: clean with glass cleaner, IPA wipe, verify dust-free
3. **Layout and registration** — for multi-panel installs, mark alignment registration before application; for windows, confirm placement vs. frame
4. **Film application**:
   - **Smooth wall, dry-applied**: tack at top, squeegee panel-by-panel, alignment between panels
   - **Textured wall, dry-applied**: high heat, textured surface tools, panel-by-panel with extra dwell
   - **Window, dry-applied**: tack at top edge, squeegee outward, heat-set if cast film
   - **Wet application (Fasara, some specialty)**: spray application solution onto glass, position film, squeegee from center
5. **Heat-set and post-heat** for cast films
6. **Edge trim and detail** — precise cut at edges, frames, corners
7. **Walk-through with customer** — verify install accuracy, deliver care instructions
8. **Photo documentation** — before/after photos for HONBLUE record

## Substrate-specific install protocols [manufacturer_stated]

### 3M IJ8624 textured wall film (B3)

Per 3M Wall Prep Instruction Bulletin 5.37 + textured-surface install practice:

- Required tools: 3M Textured Surface Applicator Tools (specifically — not generic squeegees)
- Heat-gun activation required for film conformability to textured masonry (stucco / concrete block / brick / textured EIFS)
- Slow application + extra dwell time per panel — substantially longer than smooth-wall install
- Edge sealing recommended for outdoor exposure
- Multi-panel installs: account for texture-variation between panels — registration marks at clean horizontal reference

### 3M DI-NOC architectural surface film (B3)

Per 3M DI-NOC installation guidance + B3 substrate refs:

- Specific squeegee technique distinct from printed-vinyl wall install (DI-NOC film conformability and adhesive differ)
- Conformability to compound surfaces (columns, casework, doors) — heat-gun activation for tighter wraps
- Edge-trim discipline matters at edges (clean line at substrate edge; no overlap visible)
- Panel sequencing per project geometry (column wrap, door wrap, casework facelift)
- Catalog SKU selection happens at prepress; install crew receives panels cut to size

### 3M Fasara wet-application install (B3)

Per 3M Fasara Installation Guide:

- Water-with-surfactant application solution (3M-approved or equivalent)
- Hawaii humidity adjustment: water dwell time on glass behaves differently than dry climates; squeegee technique adjusted (longer dwell, more frequent squeegee passes for water displacement)
- Position-and-reposition feasible during wet phase before water displacement
- Squeegee from center outward — multiple passes to displace water
- Dry-time post-install: avoid water contact for 24-48 hours
- **HONBLUE in-house vs subcontractor (SME flag)** — Fasara wet-application is a distinct skill set; confirm crew handles in-house

### FLEXcon 6180 two-part interior-mounted window system (B8)

Per FLEXcon Two-Part Window Advertising System literature (8/26/14 + 11/20/14):

- Two-pass right-read print discipline (mirror discipline for second pass)
- Workflow constraints — **NO UV varnish** on print side that bonds to mounting film (causes adhesion failure); **NO drying powder** on conventional offset path (compromises adhesion AND may show on glass)
- Mounting film orientation: permanent-acrylic side bonds to printed graphic; removable-acrylic side (blue-liner side) bonds to inside of window
- Install on interior side of glass
- Result is two-sided right-read graphic readable from BOTH sides of glass, removable from glass without residue
- Min application temp 50°F (10°C) per DF492211 PDS

### 3M 8170 perforated window film (B3)

Per 3M Product Bulletin 8170 Release A (July 2014) §1.D limitations:

- Dry application only — NOT wet application
- First-surface application only (white side facing print; black side facing see-through)
- NOT for vehicle windows with built-in heating, defrosting elements, or wipers
- NOT for windows with anti-reflection or scratch-resistance coatings
- NOT for emergency window applications that restrict safe operation

### HB Dry Erase Film (B8)

Per HB Dry Erase Film Product Data Bulletin (04.07.09):

- Dry application only — wet application causes adhesive clouding per PDB
- Flat surfaces only
- Min application temp 40°F
- Customer training: use only dry-erase markers; permanent markers damage the surface

### Drytac Polar Grip (B8)

Per Drytac Paired Solution Technical Specifications 2020:

- Min application temp -5°F (-20°C) — exceptional; Hawaii-irrelevant
- High-coat-weight grey acrylic adhesive — aggressive bond on textured / low-energy substrates
- Pairs with Drytac Protac Floortex 200 laminate for paired-solution warranty

## HONBLUE sequence and standards [honblue_standard]

*(SME-review layer — populated when install lead reviews.)*

(HONBLUE-specific deviations from industry standard for wall vs. window install workflows, customer-facing care doc, pre-install checklist, after-shot documentation standard. Specific HONBLUE handling of Fasara wet-application install if HONBLUE crew does this in-house.)

## Prerequisites [industry_standard + honblue_standard]

Industry-standard prerequisites:

- Wall or window surface confirmed install-ready (cured paint, no fresh patching, no oils/dust)
- Indoor install: climate controlled or at minimum dust-free; outdoor wall: weather window (no rain, low wind)
- Site access confirmed including after-hours if needed for commercial install
- Furniture, fixtures, signage moved away from install area
- Power and water access (water for wet application; power for heat gun)

Customer-side prerequisites surfaced at quote:

- Wall surface preparation (patches, paint, dust removal) is customer responsibility unless explicitly scoped
- Surface defects must be disclosed in advance — defects discovered on-site may delay or stop install
- After-hours access fees (commercial buildings, hospitals, retail) noted in quote

## Gotchas and field reality [honblue_standard]

*(SME-review layer — populated when install lead reviews. First-pass includes industry-standard Hawaii-environment notes.)*

Hawaii-specific install challenges (industry-standard for tropical island commercial install):

- **High humidity affects wet-application installs**: water dwell time on glass behaves differently than dry climates; squeegee technique and dwell extended
- **Stucco and concrete block exteriors common**: many Hawaii commercial buildings have textured exteriors requiring IJ8624 textured-wall film or specialty technique; this is unusually common in Hawaii compared to mainland office-building markets
- **Trade winds on outdoor installs**: same issue as vehicle wraps — debris contamination, film flutter. Industry-standard practice: indoor or sheltered install for outdoor walls; postpone if trade winds are active
- **Fresh paint adhesion failure**: Hawaii's humidity means paint cures slowly; "freshly painted, ready for install" is often 2-3 weeks until truly ready. Industry-standard practice: 30-day minimum cure before install on freshly painted walls
- **Glass cleaner residue**: some commercial cleaning services use cleaners that leave silicone residue defeating window film adhesion. Industry-standard practice: customer asks cleaning service to skip the install glass before install date
- **Salt air on harbor / coastal storefront**: storefront windows in salt-spray zones need more aggressive prep and may show shorter-term adhesion failure
- **Customer-side scope creep**: "while you're here, can you also..." — surfaced as added scope, not absorbed

HONBLUE-specific recurring issues to be documented during install lead review.

## Crew requirements [industry_standard + honblue_standard]

Industry-standard crew composition:

- **Lead installer**: PDAA Certified Installer minimum; experience floor ~2 years full-time wall/window install. 3M textured-wall certification (separate from PCAW vehicle certification) preferred if HONBLUE does substantial textured-wall work.
- **Assistant installer**: 6+ months supervised experience; runs flat-panel work independently, learns multi-panel alignment and textured-wall technique under lead.
- Both crew members: safe ladder and scaffold work; comfortable in commercial customer environments (retail, hospital, office).

HONBLUE certification status (per company materials) — install lead to confirm specific crew certifications and renewal status.

## Tools and consumables [industry_standard]

Standard wall/window install kit:

- Squeegee set (felt-edged, hard, soft, micro for detail)
- Heat gun and IR thermometer
- Glass cleaner, IPA, prep cloths
- Application solution (for wet applications) and sprayer
- 3M Textured Surface Applicator Tools (if running IJ8624 or other textured-surface film)
- Knifeless tape and detail blades
- Drop cloths, floor protection
- Step ladder (6'-8') and extension ladder for high-wall work
- Painter's tape for layout/registration
- Photo kit (before/after documentation)

For wet-application install specifically (Fasara and similar):

- Application solution (water + 3M-approved surfactant or equivalent)
- Garden-style sprayer with adjustable spray
- Extra absorbent cloths
- Squeegees rated for wet use

## Safety and compliance [industry_standard]

- Working at height — fall protection per OSHA for installs above 6 feet; scaffolding for very high walls
- Glass install — eye protection; aware of glass-edge hazards
- Solvent exposure — IPA and prep solvents require ventilation; indoor commercial spaces may require accommodating staff/customer presence
- Customer-site safety briefings — hospitals, schools, secure facilities have specific access and conduct requirements

For ADA-compliance signage installs, specific install regulations apply (ADA-signage install is a distinct labor entry in the planned `signage` subtypes).

For Class A fire-rated wall installations: ensure film and laminate are both fire-rated per the assembly spec; install method follows manufacturer guidance.

## Related entries

- Workflows this pairs with:
  - `laminate-roll-overlaminate` — laminated print is the input to this install for outdoor/durable work
  - `zund-contour-cut` — when contour-cut elements are part of the install
- Applications this commonly serves:
  - `wall-graphic` — primary application
  - `window-graphic` — primary application
  - Some `floor-graphic` work shares this skill set; verify against floor-graphic-install entry when drafted
- Substrates this typically installs:
  - `3m-ij180cv3`, `3m-ij40`, `3m-envision-lx480mc`, `3m-ij180mc-10ur` — wall films
  - `3m-8170-perforated-window`, `3m-ij8150-clearview` — window films
  - `3m-fasara-glass-finishes` — wet-application install variant (see honblue_standard note)
- Other labor steps sequenced with this:
  - `prepress-labor` — upstream
- Different from (do not confuse):
  - `vehicle-wrap-install-full-2-person` — distinct labor entry for vehicle work; different scope, technique, tool kit

## Notes and history

The decision to combine wall and window install in a single labor entry (Option C in the sub-batch 3 plan) reflects how install crews actually skill up. Most installers who do wall graphics also do window graphics — the underlying squeegee, surface-prep, and alignment techniques transfer. The differences are surface-specific (glass cleaner vs. wall prep) and tool-specific (3M Textured Surface tools for textured walls; wet-application sprayer for Fasara).

A separate labor entry may be warranted for Fasara wet-application install if HONBLUE crew handles it in-house, because the install workflow is sufficiently distinct (wet application, specialty surfactant solution, longer dwell time). Flagging for decision during install lead review.

**Action items before this entry supports customer-facing claims:**

1. Confirm whether HONBLUE crew handles Fasara wet-application install in-house or subs out
2. If in-house, decide whether to split Fasara into a separate labor entry vs. keep combined
3. Document HONBLUE crew structure for wall/window install (same crew as vehicle? specialist?)
4. Document HONBLUE customer-facing wall preparation guidance document
5. Document HONBLUE-specific Hawaii install gotchas from install lead field experience
6. Document HONBLUE actual install duration data by wall size and surface type for accurate quoting
7. Document HONBLUE handling of glass-cleaner residue and customer-side cleaning service coordination
