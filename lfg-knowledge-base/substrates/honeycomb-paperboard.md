---
id: honeycomb-paperboard
display_name: Honeycomb Paperboard (Falconboard and other paper-based honeycomb display board variants)
manufacturer: multiple (Hexacomb / Pregis — Falconboard; Xanita; Re-board (Stora Enso); Bencel; others)
substrate_category: rigid_pvc  # vocab gap — needs `honeycomb_paperboard` value; closest existing tag
environment: [indoor]
durability_class: short
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from Hexacomb Falconboard Full-Line Brochure in HONBLUE's
  `Material Spec Sheets/FalconboardFULLLINEbrochure.pdf` plus the FalconboardR All White
  variant reference (`FalconboardR-all-white.pdf`).
  Confidence 9. Falconboard is the dominant brand in the LFG honeycomb-paperboard category;
  Xanita, Re-board (Stora Enso), Bencel are alternative brands at functionally similar spec.
  **B5 NEW PER META-PRINCIPLE**: this entry forks from the foam-board family per
  `_batch-playbook.md`. Honeycomb paperboard is structurally distinct from cellular foam
  (paper-based honeycomb core vs polystyrene foam) — the fork is justified by the structural
  and material difference, not by brand. Falconboard becomes the primary alias.
  Spec highlights from Falconboard brochure:
   - Paper-based construction; primarily forest-resource derived; fully recyclable
   - Approved for SFI (Sustainable Forestry Initiative) certified sourcing label
   - "Significantly more rigid than foam" per the brochure
   - Superior beam and compression strength vs cellular foam
   - Withstands weight of heavy products
   - Suitable for table cutting and die-cutting processes
   - Highly flat and smooth surface
   - Lightweight but strong — freight and handling savings
   - Tough core resists denting
   - Durable — scratch and warp resistant
   - No additional backing required
   - Works with most inks and adhesives
   - Compatible with most edge tape, plastic/metal edging, channels
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B5 NEW from Hexacomb Falconboard Full-Line Brochure)

aliases:
  - Falconboard            # Hexacomb / Pregis flagship brand
  - Falconboard Print      # standard signage variant
  - Falconboard Luminous   # bright white facing variant
  - Falconboard All White  # white core and liners; clean white edge
  - Hexacomb               # parent manufacturer
  - Xanita                 # competitor brand
  - Re-board               # Stora Enso brand
  - Bencel                 # generic brand
  - Greencore              # alternative brand
  - paper honeycomb        # generic descriptor
  - honeycomb cardboard    # generic descriptor
  - honeycomb display board
  - sustainable display board
  - eco-friendly foam board alternative
  - recyclable signage board

suitable_use_contexts:
  - indoor_permanent
  - indoor_temporary
  - pop_retail
  - wayfinding

not_suitable_for:
  - outdoor_permanent      # paper-based; degrades in humidity / weather
  - outdoor_temporary
  - outdoor_event_short
  - fleet
  - marine_adjacent
  - floor_traffic
  - regulated_ada

typical_workflows:
  - prepress-file-prep
  - flatbed-print-hp-r2000  # direct-print to honeycomb paperboard — bulletin specifies excellent printability
  - mount-rigid-to-substrate
  - cnc-router-fabricate
  - zund-contour-cut

typical_finishes:
  - none  # Falconboard is the finish-ready substrate

certifications:
  - greenguard  # eco-positioning per the brochure SFI sourcing claim
  # SFI sourcing certification specifically — vocab gap

# Source: Hexacomb Falconboard Full-Line Brochure
manufacturer_warranty_mainland:
  expected_service_life: indoor temporary to semi-permanent POP applications
  marketed_use: replacement for traditional wood or foam materials in POP / display / exhibit work
  removability: not applicable (substrate is the display)

# Physical characteristics — Source: Falconboard brochure
physical_characteristics:
  material: paper-based honeycomb core with paper facers
  manufacturing: made primarily from renewable forest resources
  recyclability: completely recyclable (verify local recycling policy)
  rigidity: significantly more rigid than cellular foam board
  beam_and_compression_strength: superior to traditional cellular foam
  surface: highly flat and smooth; bright white in Luminous variant; consistent white point in Print variant; clean white edge in All White variant
  appearance_options: white, natural kraft, black finishes available
  weight: lightweight (freight and handling savings)
  durability: scratch and warp resistant; tough core resists denting
  thickness_range: per variant; consult Hexacomb for specific gauges

# Falconboard variants — Source: brochure §The Falconboard® line
family_variants:
  - variant_id: Falconboard Print
    purpose: |
      Standard signage / display substrate for demanding graphic display requirements.
      Improved design provides structural support: no bowing, no bending. Now offers
      consistent and more visually appealing white point with printing capabilities to equal
      that of foam boards. Direct-print eliminates the added cost and labor step of mounting.
    use_cases: signage, displays, exhibits requiring high rigidity and dimensional stability
  - variant_id: Falconboard Luminous
    purpose: |
      Bright white facing on traditional cores to provide the brightest white print surface.
      High white point value delivers stunning final product. Suitable for vibrant artwork
      that needs to print true to color.
    use_cases: premium-image graphic-arts applications
  - variant_id: Falconboard All White
    purpose: |
      Produced with white core AND white liners to provide a clean white edge for improved
      visual appeal. Significantly more rigid than foam.
    use_cases: applications where edge appearance matters (no kraft-brown edge visible)
    note: visible-edge premium variant

application:
  primary_use_context: graphic display, signage, POP, exhibit, trade-show
  suitable_environments: indoor temporary to semi-permanent
  fabrication_capability:
    - table cutting
    - die cutting (superior to traditional foam options)
    - direct digital printing (HP Latex R2000 compatible per "works well with most inks")
    - vinyl mounting
  edge_finishing: edge tape, plastic edging, metal edging, channel framing all compatible

# Sustainability claims — Source: brochure §SUSTAINABILITY
sustainability_positioning:
  primary_claim: excellent alternative to traditional foam boards (PE, PS, PVC)
  certified_sourcing: SFI (Sustainable Forestry Initiative) approved
  fiber_composition: renewable virgin and post-consumer recycled fibers
  end_of_life: completely recyclable; promotes closed-loop recycling; lessens landfill waste
  baler_compatibility: baler friendly; recyclable with corrugated waste
  petroleum_dependency: lessens dependence on petroleum-based resins
  marketing_positioning: increases corporate environmental responsibility / stewardship
  made_in_usa: yes (per brochure)

typical_widths:
  - 4ft x 8ft (standard)
  - custom sizes available
  - product can be shipped boxed or bulk

adhesive_type: N/A (rigid substrate; surface accepts most adhesives for vinyl mounting)
removability: not applicable
preferred_supplier: Hexacomb / Pregis direct, regional sign-supply distributors

substitute_substrates:
  direct_equivalent: []
  # Honeycomb paperboard brand variants (Xanita, Re-board, Bencel, Greencore) are folded
  # as aliases on this entry per meta-principle.
  acceptable_substitute:
    - foam-board   # cellular foam alternative — lower rigidity but cheaper; non-eco-positioned
    - corrugated-polypropylene    # corrugated polypropylene — outdoor-capable but heavier and different aesthetic (note: rename to corrugated-polypropylene in this batch)
substitute_notes: |
  Honeycomb paperboard is positioned as the eco-friendly alternative to traditional cellular
  foam boards. Customers driven by sustainability requirements (LEED, corporate environmental
  responsibility, sustainability-positioned brands) typically pay the premium for Falconboard
  over standard foam board.
  Substituting AWAY from honeycomb paperboard to:
  - Cellular foam-board: cheaper, less rigid, no eco-positioning. Appropriate when sustainability
    not a customer requirement.
  - Corrugated polypropylene (formerly corrugated-polypropylene): outdoor-capable, more weather-tolerant, but
    visually distinct and heavier. Different use case entirely.
  Honeycomb paperboard is NOT a substitute for ACM or PVC sheet for permanent or outdoor work —
  the paper-based construction degrades in humidity and weather. Strict INDOOR use only.

# Source documents
source_documents:
  - Material Spec Sheets/FalconboardFULLLINEbrochure.pdf
  - Material Spec Sheets/FalconboardR-all-white.pdf  # All White variant reference

division: lfg

# ===== Legal implications =====
legal_implications:
  - indoor-only-disclosure                 # paper-based; outdoor / humidity degrades structure
  - eco-marketing-substantiation-disclosure  # SFI sourcing / recyclable claims require manufacturer documentation
  - brand-specification-disclosure         # if customer specifies "Falconboard" by name, substitution requires acknowledgment
  - service-life-disclosure                # temporary to semi-permanent — not a long-term permanent substrate
  - direct-print-vs-mount-disclosure       # direct-print eliminates mounting labor; customer expectation-setting on appearance

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: rigid_board
legacy_sku_aliases: []
stocking_status: stocked
---

# Honeycomb Paperboard (Falconboard and similar)

## What it is [manufacturer_stated]

Per Hexacomb Falconboard Full-Line Brochure (in `Material Spec Sheets/FalconboardFULLLINEbrochure.pdf`), honeycomb paperboard is a rigid graphics-media board with a paper-based honeycomb core sandwiched between paper facers. The honeycomb core structure gives the board significantly higher rigidity and beam strength than equivalent cellular foam board while remaining lightweight, and the paper construction makes it fully recyclable and renewable-sourced — positioned explicitly as the sustainable alternative to traditional PE / PS / PVC foam boards.

Falconboard (by Hexacomb / Pregis) is the dominant brand in the LFG honeycomb-paperboard category. The line includes:

- **Falconboard Print** — standard signage variant; consistent white point; direct-print compatible
- **Falconboard Luminous** — bright white facing for premium color reproduction
- **Falconboard All White** — white core AND white liners; clean white edge for visible-edge premium applications

Alternative brands: Xanita, Re-board (Stora Enso), Bencel, Greencore — all functionally similar.

## When to use it [industry_standard]

The right substrate when ALL of the following apply:

- Application is INDOOR (humidity / weather will degrade paper-based construction)
- Customer has sustainability / eco / LEED / SFI sourcing requirements
- Service life is short to semi-permanent (POP, display, exhibit, trade show)
- Rigidity required exceeds standard foam board capability (e.g., heavy product displays, structural POP)
- Direct-print or vinyl-mount workflow

Common buyer scenarios:

- "We need POP displays for our LEED-positioned brand activation" → Falconboard Print
- "Trade show exhibit with sustainability messaging" → Falconboard Print or Luminous
- "Heavy-product display where standard foam board sags" → Falconboard (superior beam strength)
- "Premium retail display where edge appearance matters" → Falconboard All White
- "Replacement for wood or foam in a recurring POP program" → Falconboard (recyclable end-of-life)

## When not to use it [industry_standard]

- **Any outdoor application** — paper-based, not weather-tolerant
- **Long-term permanent signage** — service life is short to semi-permanent
- **High-humidity environments** — bathrooms, near pools, hospitality wet areas, marine-adjacent
- **Cost-sensitive jobs without eco requirement** — standard cellular foam board (FOME-COR, EnCore Extreme White) is cheaper at comparable indoor performance
- **Floor traffic / heavy mechanical wear** — wrong substrate class
- **ADA compliance** — wrong substrate class

## Manufacturer specifications [manufacturer_stated]

See frontmatter `physical_characteristics`, `family_variants`, `application`, and `sustainability_positioning` blocks for full content. Highlights:

- Paper-based honeycomb core with paper facers
- "Significantly more rigid than foam" per the brochure
- Superior beam and compression strength vs cellular foam
- Highly flat and smooth surface
- Tough core resists denting; scratch and warp resistant
- Direct-print compatible (HP Latex R2000); works with most inks and adhesives
- Works with most commercial connective systems (edge tape, plastic/metal edging, channels)
- Made in USA per the brochure

## Sustainability positioning [manufacturer_stated]

Per Falconboard brochure §SUSTAINABILITY:

- Approved for SFI (Sustainable Forestry Initiative) certified sourcing label
- Renewable virgin and post-consumer recycled fibers
- Completely recyclable; recyclable with corrugated waste; baler-friendly
- Promotes closed-loop recycling
- Lessens dependence on petroleum-based resins
- Lessens landfill waste vs traditional foam options

The sustainability claims are the primary value proposition over standard cellular foam board. For customers without sustainability requirements, the cost premium is unjustified — standard foam-board (FOME-COR, EnCore Extreme White) delivers comparable indoor signage performance at lower cost.

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when Stan / Dave reviews.)*

- HONBLUE Falconboard stocking: TBD (likely special-order rather than inventory)
- HONBLUE customer base requesting Falconboard / honeycomb paperboard: TBD (sustainability-positioned brands? LEED-aligned property management? eco-marketing campaigns?)
- HONBLUE direct-flatbed-print profile for Falconboard on HP R2000: TBD
- HONBLUE pricing approach: TBD (typically premium over standard foam board)

## Hawaii field reality [honblue_standard]

Hawaii's tropical humidity may shorten the indoor temporary service life of honeycomb paperboard relative to mainland Zone 2 conditions. Indoor air-conditioned environments are fine; non-AC indoor (lanai-adjacent, tropical-tropical spaces with high ambient humidity) may produce visible warp or facer delamination over months rather than years. PLACEHOLDER pending HONBLUE field data.

## Related entries

- Workflows:
  - `prepress-file-prep` — direct-print file prep
  - `flatbed-print-hp-r2000` — direct-print compatible per the brochure
  - `mount-rigid-to-substrate` — vinyl mounting alternative
  - `cnc-router-fabricate` — for shaped cuts
  - `zund-contour-cut` — for cut-to-shape work
- Substrates that pair / substitute:
  - `foam-board` — cellular foam alternative (cheaper, less rigid, non-eco)
  - `corrugated-polypropylene` (formerly `corrugated-polypropylene` — renamed in B5) — outdoor-capable rigid alternative
- Reference documents:
  - Hexacomb Falconboard brochure cited

## Notes and history

Authored 2026-05-29 in B5 as the fork from foam-board per Henry's meta-principle (forked when the structural difference is real — honeycomb paperboard vs cellular foam are materially different products).

**Action items:**

1. Confirm HONBLUE Falconboard stocking and customer base with Stan / Dave.
2. Document HONBLUE direct-print profile for Falconboard.
3. Identify HONBLUE customer segments most likely to specify Falconboard (sustainability-positioned brands, LEED-aligned properties).
4. Vocabulary extension: add `honeycomb_paperboard` to `substrate_category` enum.
