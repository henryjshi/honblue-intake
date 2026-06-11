---
id: wood-substrate
display_name: Wood Substrate (MDF, plywood, hardwood — for routed signage and dimensional)
manufacturer: multiple (commodity lumber + specialty wood suppliers)
substrate_category: wood
environment: [indoor, outdoor]
durability_class: permanent
source_type: industry_standard
confidence_score: 6
confidence_notes: |
  Sourced from industry-standard wood signage practice and honblue.com signage page reference
  to producing "intricately designed dimensional products from wood, plastics and even some
  metals." HONBLUE has a Woodpeckers vendor account for wood dowels per LFG Logins (suggests
  wood component work for displays and signage).
  Wood is a broad category — MDF, plywood, hardwood, exotic woods all behave differently.
  This entry covers the category broadly; specific variants (MDF for routed sign blanks vs.
  hardwood for premium architectural) could become separate entries if HONBLUE differentiates.
  GAPS that need verification:
  (1) HONBLUE wood substrate sourcing (commodity lumber yard? specialty wood supplier?)
  (2) HONBLUE wood signage project profile (routed wood signs? architectural wood elements?
      display props? T3VersaFrame wood inserts?)
  (3) HONBLUE CNC router parameters for wood (different from plastic; specific bits)
  (4) HONBLUE finishing approach for wood (paint, stain, sealer, raw)
  RECOMMEND: Dave.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (Phase 1A draft from industry-standard wood signage practice)

aliases:
  - wood signage
  - routed wood
  - MDF
  - plywood
  - hardwood signage
  - wood sign blank
  - dimensional wood
  - wood dimensional letter

suitable_use_contexts:
  - indoor_permanent
  - indoor_temporary
  - outdoor_temporary (sealed)
  - outdoor_permanent (sealed; appropriate species)
  - wayfinding (premium architectural)

not_suitable_for:
  - fleet
  - marine_adjacent (untreated wood)
  - floor_traffic

typical_workflows:
  - prepress-file-prep
  - cnc-router-fabricate (primary fabrication; routing wood is the main use case)
  - mount-rigid-to-substrate (when vinyl mounted to wood for signage)

typical_finishes:
  - paint (most common finish)
  - stain (for hardwood architectural)
  - sealer / clear coat (UV protection on outdoor)
  - raw (rare; intentional design choice)

certifications: []                                # wood doesn't typically carry industry-spec certifications

manufacturer_warranty_mainland:
  outdoor_years: 5-10 years sealed (species-dependent; pine fastest degradation, hardwood longest)
  indoor_years: 20+ years (no UV; very durable)
  removability: permanent

typical_widths:
  - 4ft x 8ft (standard plywood / MDF sheet size)
  - Various dimensional lumber sizes for premium hardwood

substitute_substrates:
  acceptable_substitute:
    - pvc-sheet (when wood look isn't required; cheaper and easier to fabricate)
    - aluminum-composite-material (with woodgrain DI-NOC overlay — closer to real wood look without the wood material)
  emergency_substitute:
    - 3m-di-noc (woodgrain DI-NOC on PVC or ACM produces the look at lower cost)
substitute_notes: |
  Real wood is a meaningful design choice — texture, smell, weight, character all differ from
  the alternatives. When the spec is "real wood," substitution to plastic + DI-NOC is a
  noticeable downgrade in customer experience.
  Substitute paths:
  - When durability matters and wood appearance is the priority: 3M DI-NOC woodgrain on PVC
    or ACM gives the LOOK with better moisture and UV stability
  - When the customer wants the wood material itself for tactile / authenticity reasons:
    no substitute — use the appropriate wood species and sealing for the install context

division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: rigid_board
legacy_sku_aliases: []
stocking_status: special_order
---

# Wood Substrate (MDF, plywood, hardwood — for routed signage and dimensional)

## What it is [industry_standard]

A broad category of wood substrates used for routed signage, dimensional architectural elements, premium hospitality / restaurant interiors, and specialty fabrication. The category includes:

- **MDF (Medium Density Fiberboard)** — engineered wood; smooth surface; routs cleanly; primarily for painted signage where wood character isn't visible
- **Plywood** — multi-ply wood; available in many species; common for outdoor sealed signage and dimensional builds
- **Hardwood** — oak, maple, walnut, exotic species; premium architectural and restaurant interiors; expensive
- **Pine / softwood** — entry-tier; fastest degradation outdoors; common for short-term

HONBLUE has a Woodpeckers vendor account per the LFG Logins which suggests wood-component work (dowels for displays, wood elements). Honblue.com signage page mentions producing dimensional products "from wood" alongside plastics and metals.

## When to use it [industry_standard]

- **Routed wood signs**: painted MDF or hardwood for restaurant, hospitality, premium retail signage with rustic / architectural / craft aesthetic
- **Premium hospitality interiors**: hardwood architectural elements, restaurant interior signage, wayfinding
- **Dimensional letters in wood**: routed wood letters for premium architectural signage
- **Outdoor traditional signage**: sealed plywood for community / municipal / park signage (when "real wood" aesthetic matters)
- **Custom craft signage**: artisanal restaurants, boutique hotels, craft retail
- **Display props and dimensional builds**: stage / event / experiential displays with wood elements

## When not to use it [industry_standard]

- **Modern minimalist aesthetic**: plastic substrates are cleaner; wood reads "rustic" or "traditional"
- **High-moisture environments without sealing**: wood degrades; PVC or ACM more appropriate
- **High-volume promotional**: wood is expensive and labor-intensive; corrugated-polypropylene or PVC for volume work
- **When the customer wants wood LOOK without wood weight/cost**: use DI-NOC woodgrain on plastic
- **Floor or pedestrian-traffic**: wrong substrate class

## Manufacturer specifications [industry_standard]

Wood substrates are commodity materials; no single manufacturer dominant. Typical signage-relevant specs:

- **MDF**: 1/4 inch to 1 inch thicknesses; 4ft x 8ft standard; smooth surface; routs cleanly; paint-grade
- **Birch plywood**: most common signage plywood; 1/4 inch to 3/4 inch; 4ft x 8ft; smooth face suitable for paint or stain
- **Hardwood**: dimensional lumber; species-dependent characteristics; premium pricing
- **Pine / softwood**: dimensional lumber; entry-tier; appropriate for indoor or sealed outdoor short-term

Fabrication characteristics:

- CNC routs with carbide bits; speeds and feeds differ from plastic
- Drills, saws, sands, paints, stains with standard woodworking technique
- Finishing required for most applications — raw wood degrades outdoors quickly

## When wood vs. alternatives [industry_standard]

| Decision factor | Choose wood | Choose plastic + DI-NOC | Choose ACM |
|---|---|---|---|
| Real wood aesthetic | Yes | Approximates | No |
| Outdoor permanent | With proper sealing | Yes (better moisture stability) | Best |
| Indoor architectural | Premium look | Premium look | Modern look |
| Routed dimensional letters | Premium / craft | Cleaner edge possible | Cleanest edge |
| Cost | Higher | Lower | Medium-high |
| Weight | Heavier | Lighter | Lightest |

## HONBLUE production notes [honblue_standard]

*(SME-review layer — Dave.)*

- HONBLUE wood substrate sourcing
- HONBLUE typical wood signage project profile
- HONBLUE CNC router parameters for wood
- HONBLUE finishing approach (paint, stain, sealer)

## Failure modes [industry_standard]

- **Wood degradation in outdoor humidity / rain**: unsealed wood absorbs moisture, warps, splits. Prevention: appropriate sealing for outdoor use.
- **Termite / pest damage**: outdoor wood in Hawaii vulnerable to termites; treated wood for outdoor permanent installations.
- **UV-driven discoloration**: wood gray with UV exposure if unsealed; sealed wood holds color longer.
- **Routing tear-out**: wood grain creates tear-out at sharp routed edges. Prevention: appropriate bits, climb-cut technique, sanding finishing.
- **Paint adhesion failure**: unprimed MDF / wood can show paint failure. Prevention: appropriate primer.
- **Cracking / splitting under thermal cycling**: wood expands and contracts with humidity / temperature.

## Related entries

- Workflows: `cnc-router-fabricate` (primary), `mount-rigid-to-substrate`, `prepress-file-prep`
- Substrate alternatives: `pvc-sheet`, `aluminum-composite-material`, `3m-di-noc` (woodgrain DI-NOC for wood LOOK)
- Application entries: `flat-sign`, `dimensional-letters`, `wayfinding-system` (forthcoming), `monument-sign` (forthcoming)
- Outsource partners: HONBLUE has Woodpeckers vendor account for wood dowels

## Notes

Wood is a specialty substrate in modern LFG work — most signage has moved to plastic substrates for cost, durability, and consistency reasons. Wood is reserved for applications where wood material specifically matters: premium hospitality / restaurant interiors, traditional / craft signage, community signage with "real wood" aesthetic.

For HONBLUE, wood capability supports the Hawaii hospitality and restaurant segments — many restaurant designs specify wood signage for authenticity reasons.

**Action items:**

1. Document HONBLUE wood substrate sourcing
2. Document HONBLUE typical wood signage project profile
3. Document HONBLUE CNC router parameters and finishing approach for wood
4. Develop customer education on wood vs. DI-NOC woodgrain decision logic
