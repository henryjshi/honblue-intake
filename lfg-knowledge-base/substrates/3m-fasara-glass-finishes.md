---
id: 3m-fasara-glass-finishes
display_name: 3M Fasara Glass Finishes (decorative architectural window film family)
manufacturer: 3M
substrate_category: film_window
environment: [indoor]
durability_class: long
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from 3M Fasara Glass Finishes Technical Data Sheet, Release C (Effective July 2013,
  replaces Release B May 2013) in HONBLUE's `Material Spec Sheets/3M Fasara Glass Finishes.pdf`.
  Confidence raised from 7 → 9.
  PHASE 1A CORRECTIONS from the actual TDS:
  (1) Catalog size: TDS documents "over 50 designs" (not 100+ as Phase 1A claimed)
  (2) Variable performance characteristics (shading coefficient, solar heat transmittance/
      reflectance/absorbance, visible light, UV transmittance per design) are TABLED in the
      TDS — full table transcribed in `variable_performance_characteristics` block below for
      a representative subset of design families.
  (3) The TDS is dated July 2013 — newer revisions likely exist; the January 2025 Product
      Bulletin cited in Phase 1A confidence_notes may be a different document or a newer
      revision. Obtain current bulletin and warranty document from 3M rep when needed.
  (4) **Two designs are approved for EXTERIOR applications**: Mat Crystal 2 and Milky Crystal.
      All other designs are interior-only. Mat Crystal 2 and Milky Crystal are NOT warranted
      when used for exterior applications.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B3 rewrite from 3M Fasara Glass Finishes TDS Release C July 2013)

suitable_use_contexts:
  - indoor_permanent
  - wayfinding

not_suitable_for:
  - outdoor_permanent
  - outdoor_temporary
  - outdoor_event_short
  - fleet
  - marine_adjacent
  - floor_traffic
  - indoor_temporary

typical_workflows: []
# Workflows specific to Fasara (not yet drafted):
# - wet-application-install — Fasara installs with water/soap solution; different discipline from dry-applied vinyl
# - prepress-design-selection — Fasara is pre-decorated, so "prepress" here is design/pattern selection from catalog

typical_finishes:
  - none

certifications:
  - class_a_fire

# Source: 3M Fasara Glass Finishes TDS Release C (July 2013)
manufacturer_warranty_mainland:
  expected_performance_life: 5-20 years (interior vertical non-perimeter glass, design-dependent — per current Product Bulletin)
  warranty_period_us_continental: 5 years (Class A1 fire rating; site-owner warranty, non-transferable)
  exterior_warranty: Mat Crystal 2 and Milky Crystal designs are the ONLY two approved for exterior applications; when used exteriorly, they are NOT warranted
  removability: removable

# Performance properties per TDS Release C
performance_properties:
  for_all_designs:
    uv_block: blocks at least 99% of UV light to reduce discoloration of furniture and other items
  for_mat_crystal_2_and_milky_crystal_only:
    anti_reflection: scatter sunlight to reduce reflected light in exterior applications
  exterior_application_warnings:
    mat_crystal_2_partition_uneven_appearance: depending on lighting source, application to partitions may give an uneven appearance
    caulk_compatibility: some caulk types may reduce product adhesion in exterior application
  exterior_application_not_warranted: Mat Crystal 2 and Milky Crystal exterior applications are NOT warranted per TDS

# Variable performance characteristics — Source: TDS Release C (partial — representative designs)
# Full table covers 30+ designs across Gradation / Stripe / Border-Horizontal categories.
# Values: shading coefficient; solar heat (reflectance/transmittance/absorbance %); visible light (reflectance/transmittance %); UV transmittance %
variable_performance_characteristics:
  - design: Illumina
    category: Gradation
    film_thickness_um: 83
    shading_coefficient: 0.72
    solar_heat_reflectance_pct: 16
    solar_heat_transmittance_pct: 53
    solar_heat_absorbance_pct: 31
    visible_light_reflectance_pct: 20
    visible_light_transmittance_pct: 51
    uv_transmittance_pct: 0.0
  - design: Illumina Silver
    category: Gradation
    film_thickness_um: 77
    shading_coefficient: 0.44
    solar_heat_reflectance_pct: 50
    solar_heat_transmittance_pct: 33
    solar_heat_absorbance_pct: 17
    visible_light_reflectance_pct: 59
    visible_light_transmittance_pct: 36
    uv_transmittance_pct: 0.0
  - design: Aeirina
    category: Gradation
    film_thickness_um: 81
    shading_coefficient: 0.91
    solar_heat_reflectance_pct: 12
    solar_heat_transmittance_pct: 76
    solar_heat_absorbance_pct: 13
    visible_light_reflectance_pct: 13
    visible_light_transmittance_pct: 79
    uv_transmittance_pct: 0.0
  - design: Nokto
    category: Stripe
    film_thickness_um: 81
    shading_coefficient: 0.44
    solar_heat_reflectance_pct: 7
    solar_heat_transmittance_pct: 12
    solar_heat_absorbance_pct: 81
    visible_light_reflectance_pct: 7
    visible_light_transmittance_pct: 13
    uv_transmittance_pct: 0.0
  - design: Radius
    category: Stripe
    film_thickness_um: 71
    shading_coefficient: 0.40
    solar_heat_reflectance_pct: 7
    solar_heat_transmittance_pct: 7
    solar_heat_absorbance_pct: 86
    visible_light_reflectance_pct: 7
    visible_light_transmittance_pct: 6
    uv_transmittance_pct: 0.0
  - design: Leise
    category: Border / Horizontal
    film_thickness_um: 81
    shading_coefficient: 0.96
    solar_heat_reflectance_pct: 9
    solar_heat_transmittance_pct: 81
    solar_heat_absorbance_pct: 11
    visible_light_reflectance_pct: 9
    visible_light_transmittance_pct: 88
    uv_transmittance_pct: 0.0
variable_performance_notes: |
  Above is a representative subset for SME reference. Full table in TDS Release C documents
  30+ designs across Gradation, Stripe, and Border/Horizontal categories. Customer should
  consult current Catalog and TDS for full design + performance options.

design_families_in_catalog:
  - Gradation (Illumina, Illumina g, Illumina Silver, Aeirina, Venetian, Robe, ...)
  - Stripe (Lontano, Tsurugi, Nokto, Radius, Shutie, Shutie Black, Arpa, Arpa Black, Seattle, ...)
  - Border / Horizontal (Lattice g, Lattice, Slat, Pixela, Paracell, Leise, Prism Noir, ...)
  # Mat Crystal 2 and Milky Crystal designs (exterior-capable, NOT warranted for exterior use)

typical_widths:
  - varies by SKU (typically 48in or 60in; some patterns limited to specific widths)

adhesive_type: pressure-sensitive; wet-applied install
removability: removable (designed for change-out and renovation cycles)
preferred_supplier: Fellers, Grimco, Sonoma Graphics, or direct from 3M dealer for specific patterns

substitute_substrates:
  direct_equivalent: []  # no direct equivalent; Fasara is a unique pre-decorated catalog
  acceptable_substitute: []
  # Inline notes (categorical alternatives, not specific SKU substitutes):
  # - Generic frosted/etched window film (printable; different look, lower cost)
  # - Actual sandblasted glass (different category entirely; permanent fabrication; much higher cost)
  emergency_substitute: []
  # - Generic decorative window film (lower-tier alternative for budget-constrained jobs)
substitute_notes: |
  Fasara is a brand-positioned decorative film catalog. The 100+ patterns are unique to 3M; there
  is no cross-vendor equivalent in the sense of "swap A for B and the look matches."
  Generic frosted window film can substitute for the basic frost/matte Fasara patterns at lower
  cost but without the Fasara design library, fire rating, or warranty.
  Actual sandblasted glass is the most common alternative to Fasara for permanent installations
  where the customer wants a "real glass" finish — but it's a different category entirely (glass
  fabrication, not film install). Cost is typically 3-10x Fasara installed cost.
  Fasara is NOT a substitute for any printed window film. Substitution should only be considered
  for jobs where the customer's requirement is decorative privacy / aesthetic, NOT a printed graphic.

source_documents:
  - Material Spec Sheets/3M Fasara Glass Finishes.pdf  # Technical Data Sheet Release C July 2013

division: lfg

# ===== Legal implications =====
legal_implications:
  - interior-vs-exterior-application-disclosure   # only Mat Crystal 2 + Milky Crystal approved for exterior, and not warranted there
  - design-catalog-selection-clause               # customer specifies design by SKU; HONBLUE does not modify
  - performance-properties-disclosure             # shading coefficient / heat / light transmittance varies materially by design
  - wet-application-install-disclosure            # different install discipline from dry-applied vinyl
  - non-printable-disclosure                      # Fasara is pre-decorated; NOT a printable film
  - exterior-non-warranty-disclosure              # Mat Crystal 2 / Milky Crystal exterior applications NOT warranted

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: print_film
legacy_sku_aliases: []
stocking_status: special_order
---

# 3M Fasara Glass Finishes (decorative architectural window film family)

## What it is [manufacturer_stated]

3M Fasara Glass Finishes is a family of pre-decorated polyester-based window films for vertical interior commercial glass applications. Per the 3M FASARA Glass Finishes Product Bulletin (January 2025), the line includes over 100 designs across multiple aesthetic categories: Frost/Matte (frosted-glass simulation), Gradation (gradient/transition patterns), Sandblast (sandblasted-glass simulation), Etched-glass simulations, geometric patterns, and naturalistic textures. Each design has its own SKU.

The product provides the visual effect of etched, cut, sandblasted, or textured glass at a fraction of the cost — and importantly, it can be installed on existing glass without replacing the substrate. This makes Fasara the go-to solution for office tenant improvements, hospitality renovations, healthcare privacy upgrades, and any commercial interior project where existing glass needs to be modified visually but cannot or should not be replaced.

Critical distinction from other window films in this KB: Fasara is NOT a printable film. The customer specifies a design from the Fasara catalog by SKU; the film arrives pre-decorated. The HONBLUE production sequence is design selection + size measurement + wet-application install — there is no print step.

## When to use it [industry_standard]

The right substrate when ALL of the following apply:

- The application is on interior commercial glass (offices, hotels, hospitals, retail interiors)
- The customer wants a decorative or privacy effect (etched/frosted/textured look)
- The graphic does NOT need to be a custom printed image (a Fasara design from the catalog will do)
- The installation must work on existing glass without glass replacement
- Multi-year service life is required (5-20 years per design)

Common use cases:

- **Office conference room glass partitions** — privacy without solid walls; frosted, gradient, or pattern designs
- **Hospital and healthcare facility privacy** — patient room glass, exam room privacy, where HIPAA-relevant visibility control is needed
- **Hotel and hospitality interiors** — bathroom partitions, lobby decorative elements, brand-aligned aesthetic
- **Retail store interiors** — decorative window detailing on interior partition walls
- **Tenant improvement projects** — converting open-plan space to private offices without full glass replacement
- **Wayfinding and identification on glass** — Fasara patterns can be cut to spell out names or numbers (e.g., conference room identification by cut Fasara letters)

## When not to use it [industry_standard]

- **Exterior glass** — Fasara is designed and warranted for interior vertical glass only. Exterior glass requires different UV stabilization and adhesive systems.
- **Vehicle or boat windows** — wrong product family; use printed window films (IJ8170 perforated, IJ8150 clear view)
- **Custom printed graphics required** — Fasara isn't printable; if the customer wants a custom image or brand graphic, use printed window film instead
- **Short-term work (under 1 year)** — overkill; cheaper decorative films work for short campaigns
- **Floor or pedestrian-traffic surfaces** — wrong substrate class
- **Glass with curved or complex 3D surfaces** — Fasara is designed for flat or simple-curve vertical glass; complex curves require specialty solutions
- **Glass that will be cleaned with harsh chemicals or pressure-washed regularly** — long-term durability spec assumes normal interior glass care

## Manufacturer specifications [manufacturer_stated]

From 3M FASARA Glass Finishes Product Bulletin (January 2025) and 3M FASARA Glass Finishes Technical Data Sheet:

- **Construction**: polyester film with pressure-sensitive water-activated adhesive
- **Design catalog**: 100+ designs across Frost/Matte, Gradation, Sandblast, Etched, geometric patterns, textured patterns
- **Application method**: wet application (water with surfactant or 3M-approved application solution); eliminates bubbles
- **Installation surface**: vertical interior commercial glass, non-perimeter
- **Expected Performance Life**: 5-20 years (design-dependent; vertical interior non-perimeter glass)
- **UV protection**: blocks 99% UVA/UVB rays
- **Fire rating**: Class A1 fire-rated (per NFPA) — important for commercial interior code compliance
- **Visible light transmittance**: design-dependent; one frost variant cited at 85% VLT
- **Release liner**: polyester; films manufactured after September 2024 use 94% recycled content liner
- **Warranty**: 5-year manufacturer warranty in continental US for Class A1 fire rating; site-owner only, non-transferable
- **Removability**: designed for change-out at renovation cycles

References: 3M FASARA Glass Finishes Product Bulletin (January 2025); 3M FASARA Glass Finishes Technical Data Sheet; 3M FASARA Glass Finishes Warranty Document (separate Fasara-specific warranty, NOT MCS). Verified via American Window Film, EPD, Designer Films, Convenience Group, ATD Solar, Custom Tint Solutions, Olee Creative.

## Industry-standard usage [industry_standard]

Fasara occupies a unique market position in the LFG-adjacent industry: it competes with sandblasted glass, etched glass, and frosted glass fabrication — NOT with other LFG window films. The decision is usually "Fasara vs. real etched glass" rather than "Fasara vs. another film."

Industry-standard composition for Fasara-based work:

1. **Design selection** — customer selects Fasara design from the catalog. This is usually a designer/architect decision, not an installer decision. Sample books and design swatches are essential to the sales conversation.
2. **Site measurement** — precise glass measurements; Fasara designs may have directional pattern (gradient, geometric) that must align across multi-panel installations
3. **Order from 3M / distributor** — by pattern SKU, in the required widths and quantities
4. **Wet application install** — water + surfactant solution applied to glass; film positioned; squeegeed for adhesion. Bubbles are eliminated by the wet application method.
5. **Trim and detailing** — precise edge trim to glass edge; corner work for multi-panel installs

Industry-standard installer skill set: Fasara wet application is a different skill from dry-applied printed vinyl. Wet application requires:

- Surface preparation for clean wet adhesion (no oils, dust, glass-cleaner residue)
- Application solution mixing and spray application
- Squeegee technique for wet-film positioning
- Patience — wet install takes longer than dry but produces fewer bubbles

Many shops that install printed vinyl do NOT install Fasara because the wet-application workflow is different and the design-spec sales process is different. Fasara work often goes to dedicated window-film installers.

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when Stan / install lead / product manager reviews.)*

- HONBLUE installer certification: TBD — confirm with install lead whether HONBLUE has Fasara-certified installers or subcontracts Fasara work to a window-film specialist
- HONBLUE design-sales process: TBD — does HONBLUE keep Fasara sample books in showroom? Sales process for design specification?
- Common HONBLUE Fasara customer pattern: TBD — office TI, hospitality, healthcare, retail?
- Standard pricing approach: TBD — Fasara is sold by pattern, with significant cost variation; HONBLUE pricing model?
- Stocked vs. ordered: TBD — Stan to confirm whether HONBLUE inventories any Fasara stock or fully orders to job
- Common pairing with other HONBLUE products: TBD — does HONBLUE combine Fasara with custom-printed window graphics, branded signage, or other LFG work in tenant-improvement projects?

## Hawaii field reality [honblue_standard]

*(SME-review layer — first-pass uses industry-standard considerations; replace with HONBLUE field observations during review.)*

Hawaii-specific considerations for Fasara:

**1. Interior application means low Hawaii-environment impact.** Unlike fleet or outdoor films, Fasara's interior placement insulates it from Hawaii's harshest exposure conditions. The 5-20 year design-dependent durability spec should be largely intact in Hawaii interiors.

**2. Humidity considerations during install.** Hawaii's high humidity can affect the wet-application install process — adhesion takes longer to set, and water dwell time on glass behaves differently than in dry climates. Install lead may have specific Hawaii-adjusted application protocols.

**3. Tenant-improvement market in Hawaii is active.** Office, hotel, and healthcare TI work in Hawaii is a significant market; Fasara is well-positioned for this segment. HONBLUE positioning vs. local glass fabricators may matter for sales strategy.

Specific items to document during SME review:

- Whether HONBLUE has had any Hawaii-specific Fasara install issues (humidity, adhesion, edge curl)
- Local Hawaii customer pattern (which designs sell most, which segments buy most)
- Pricing comparison vs. local glass fabrication for the same visual outcome

## Failure modes [industry_standard]

- **Adhesion failure due to inadequate surface prep**: most common failure. Glass cleaner residue, dust, finger oils, or general grime under the film causes adhesive bubbling or peeling. Prevention: thorough glass cleaning, IPA wipe, dust-free workspace, immediate install after cleaning.
- **Edge lifting on perimeter glass**: Fasara is warranted for non-perimeter glass; edges of large glass panels, structural glazing edges, and glass-frame contact zones may show earlier edge lift. Prevention: respect non-perimeter warranty zone, allow ~1/8" set-back from frame.
- **Visible install lines on large-pattern installs**: gradient and patterned Fasara designs may show visible seams or pattern misalignment on multi-panel installs. Prevention: precise site measurement, design proofing before order, install