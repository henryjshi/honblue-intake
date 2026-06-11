---
id: mesh-banner
display_name: Mesh Banner (UltraFlex Strip Mesh Pro LTX / Strip Mesh Plus and other perforated wind-permeable polyester-scrim banner variants)
manufacturer: multiple (Ultraflex Systems — Strip Mesh Pro LTX / Strip Mesh Plus / UltraMesh Plus; others)
substrate_category: banner_scrim
environment: [outdoor]
durability_class: medium
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from UltraFlex Strip Mesh Pro LTX TDS in HONBLUE's
  `Material Spec Sheets/UlltraFlexStrip-Mesh-Pro-LTX-TDS.pdf` (08/2016) and UltraFlex Strip
  Mesh Plus TDS (`Ultraflex Strip-Mesh-Plus.pdf`, 7/2015).
  Confidence raised from 7 → 9.
  Both UltraFlex products feature a backer-on construction: a strippable PVC backer creates
  an air-tight print surface during printing (prevents ink spray-through), allowing vacuum-
  equipped printers to hold the material flat. The backer is removed AFTER printing for
  installation. This is the key UltraFlex differentiator vs. standard open-mesh products.
  Spec confirmations:
   - **UltraFlex Strip Mesh Pro LTX** (9 oz, TDS 08/2016): polyester support cloth; 305 g/m²
     total weight; tensile 1917x1613 N/5cm (218.94x184.22 lbs/in); tear 360.9x273.9 N
     (81.13x61.51 lbs/in); NFPA701 / B1 flame; -20°C low-temp no-crack; **25% air-flow through**;
     1736 m²/sec air permeability; widths 54", 60", 72", 98", 104", 126" (1.37-3.20 m);
     HP Latex certified; applications: fence mesh, indoor banners, boulevard banners, outdoor
     banners, building wrap, display systems, barrier graphics.
   - **UltraFlex Strip Mesh Plus** (8 oz, TDS 7/2015): polyester support cloth; 1100x1100 dtex
     (1000x1000 denier); PVC coating; 280 g/m² total weight; tensile 1400x1400 N/5cm (160x160
     lbs/in); tear 300x300 N/5cm (34x34 lbs/in); NFPA701 / Title 19 / CSFM / ASTM E84 flame;
     -30°C low-temp; **37% air-flow through**; 2650 mm/sec air permeability; RF weldable;
     fungus-treated; widths 54", 63", 72", 80", 98", 126" (1.37-3.20 m); like UltraMesh Plus,
     ideal for banners, protective barriers and fence wraps.
   - Trade-off: Strip Mesh Pro LTX has lower air-flow (25%) but higher tensile strength;
     Strip Mesh Plus has higher air-flow (37%) but lighter weight. Wind exposure / wind-load
     engineering drives selection.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B6 rewrite from UltraFlex Strip Mesh Pro LTX + Strip Mesh Plus TDS)

aliases:
  - mesh
  - perforated mesh banner
  - wind-permeable banner
  - fence mesh
  # UltraFlex products
  - Strip Mesh Pro LTX        # 9 oz / 25% air-flow / HP Latex certified
  - UltraFlex Strip Mesh Pro LTX
  - Strip Mesh Plus           # 8 oz / 37% air-flow
  - UltraFlex Strip Mesh Plus
  - UltraMesh Plus            # spec-equivalent to Strip Mesh Plus per UltraFlex TDS
  - construction fence mesh
  - barrier graphic mesh
  - building wrap mesh

suitable_use_contexts:
  - outdoor_event_short
  - outdoor_temporary
  - outdoor_permanent

not_suitable_for:
  - indoor_temporary
  - indoor_permanent (mesh perforations defeat indoor presentation aesthetics)
  - fleet
  - floor_traffic

typical_workflows:
  - latex-print-hp-latex
  - uvgel-print-canon-colorado

typical_finishes:
  - none (mesh is finished with grommets, welded edges, hemming — not laminated)

certifications: []

manufacturer_warranty_mainland:
  outdoor_years_unprinted: 3 (typical vendor claim; verify per specific product)
  removability: temporary (hung; not adhered)

typical_widths:
  - 38in
  - 50in
  - 54in
  - 63in
  - 84in
  - 120in (10ft)
  - 180in (15ft) — for full-fence construction wraps

adhesive_type: N/A (mesh is hung or zip-tied to fence/structure)
removability: temporary (hung)
preferred_supplier: Sun Supply, Grimco, Vispronet, Signs.com (industry-standard distribution)

substitute_substrates:
  direct_equivalent: []
  # All mesh banner brand variants folded as aliases. Decision between Strip Mesh Pro LTX (9oz,
  # 25% air-flow, higher tensile) and Strip Mesh Plus (8oz, 37% air-flow, lighter) is driven
  # by wind-exposure requirement and weight tier.
  acceptable_substitute:
    - scrim-banner  # when wind is NOT a primary constraint; loses wind permeability
  emergency_substitute: []
  # generic mesh — informal placeholder

source_documents:
  - Material Spec Sheets/UlltraFlexStrip-Mesh-Pro-LTX-TDS.pdf  # 9 oz / 25% air-flow / HP Latex certified (08/2016)
  - Material Spec Sheets/Ultraflex Strip-Mesh-Plus.pdf         # 8 oz / 37% air-flow (7/2015)
substitute_notes: |
  Mesh banner is differentiated from solid banner by ONE essential feature: wind permeability
  through perforations (70:30 vinyl-to-holes typical). Substituting AWAY from mesh to solid
  13oz scrim loses wind permeability — appropriate only when wind load is NOT a concern.
  Within mesh, the choice between 260 g/m² and 300 g/m² is a trade-off: lighter = more wind
  permeability but slightly weaker print quality; heavier = better print quality and longer
  life but less wind permeability.
  No MCS warranty considerations (mesh is outside the 3M MCS system).

division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: banner_substrate
legacy_sku_aliases:
  - JET1196
  - JET1196-72
stocking_status: stocked
---

# Mesh Banner (perforated wind-permeable vinyl banner)

## What it is [industry_standard]

A perforated PVC vinyl banner with a net-like pattern that allows wind to pass through, reducing wind load on the mounting structure. Per industry distributor documentation, the standard product is a vinyl mesh at 70:30 vinyl-to-holes ratio in two common weight grades: 260 g/m² (more open structure, ~30% wind-permeable) and 300 g/m² (~20% wind-permeable, slightly heavier and more print-friendly).

The wind-permeable design is what makes mesh banner essential for specific use cases — particularly large outdoor banners on construction fences, stadium and arena exterior wraps, and any installation where solid banner would catch wind and damage the mounting structure or fail under wind load.

## When to use it [industry_standard]

The right banner substrate when ANY of the following apply:

- **High-wind exterior installations** — coastal, ridgeline, exposed fence lines, rooftop banner installations
- **Construction site fence wraps** — perimeter fences around construction projects; wind permeability prevents fence damage
- **Stadium and arena exterior wraps** — large-scale building wraps where wind load on a solid material would be a structural concern
- **Building exterior wraps and bandage signage** — multi-story building wraps for promotion, sponsorship, or rebrand campaigns
- **Highway and freeway-adjacent signage** — adjacent to high-speed traffic where wind gusts are routine
- **Event venue exterior wraps** — festival perimeters, sports event venue wraps
- **Storm/hurricane-prone applications** — banner is more likely to survive high-wind events when wind can pass through

Common buyer scenarios:

- Construction project managers commissioning fence wraps for active jobsites
- Stadium/arena marketing teams for game-day or sponsorship wraps
- Event organizers for outdoor festival perimeter branding
- Building owners commissioning multi-story exterior promotional wraps
- Tourism operators with high-visibility outdoor branding needs

## When not to use it [industry_standard]

- **Indoor applications** — the mesh perforations look unfinished in indoor presentation; use solid banner
- **Low-wind exterior** — solid 13oz scrim is cheaper and provides better print quality when wind isn't a constraint
- **High-detail brand graphics** — the perforation pattern degrades fine detail; logos with fine text or intricate elements may not reproduce well
- **Premium close-up viewing** — viewers within 10-20 feet will see the perforations clearly; mesh is best for distance viewing
- **Backlit applications** — mesh perforations defeat backlit illumination
- **Fleet vehicle applications** — wrong substrate class

## Manufacturer specifications [industry_standard]

Industry-standard mesh banner specifications (consistent across major vendors):

- **Construction**: PVC vinyl with perforated open structure
- **Vinyl-to-holes ratio**: typically 70:30 (70% vinyl, 30% open holes)
- **Weight grades**:
  - **260 g/m²**: ~30% wind-permeable; more open structure; lighter weight
  - **300 g/m²**: ~20% wind-permeable; heavier; better print quality and durability
  - **Heavier variants (400+ g/m²)**: for premium large-scale building wraps
- **Tear strength**: high; perforations are die-cut without weakening the structure
- **UV durability (outdoor unprinted)**: typically 3 years with proper care (vendor claims)
- **Compatible ink types**: solvent, eco-solvent, UV, latex; latex is industry-default for mesh due to no-HAP environmental positioning
- **Standard finishing**: welded edges, grommets at ~20" intervals around perimeter, hemmed edges for tear resistance
- **Print quality**: visible perforation pattern affects fine detail; design considerations matter

References: Easy Signs Mesh Banner specifications; Lush Banners specifications; Vispronet Fence Banners; Capital Banner Custom Mesh Fence Banners; Signs.com Custom Mesh Banners; AllBuyOne printed mesh weight grades.

## Industry-standard usage [industry_standard]

The LFG-industry approach to mesh banner production:

1. **Print on roll-to-roll press** — HP Latex is industry-default for mesh (water-based, no HAP, good adhesion on perforated PVC)
2. **Density-boost in print profile** — perforated mesh visually reads lighter than solid banner because the holes reduce visible ink density; profile adjustment compensates
3. **Visual QC at unload** — perforation pattern + ink can produce visible moiré with fine patterns; check first sq meter
4. **Finishing per customer specification**:
   - Welded or sewn edges (welded more common, sewn more durable for long-term outdoor)
   - Grommets at ~20" intervals (more grommets than solid banner due to higher wind load on installs not using mesh — i.e., when customer chose mesh but mounting structure still has significant load)
   - Hemmed reinforcement at corners
   - Zip-tie compatibility for fence-mount installation
5. **Roll for shipping/handoff** — mesh handles rolling well

Design considerations for mesh:

- Fine text and small logos may not reproduce well due to perforation pattern
- High-contrast designs work better than subtle gradients
- Background colors visible through holes (sky behind a fence-mounted banner) affect visual outcome
- Distance-viewing design — large bold elements read best

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when finishing operator / Stan reviews.)*

- HONBLUE primary mesh banner vendor: TBD
- HONBLUE-stocked weight grade (260 or 300 g/m²) and widths: TBD
- Standard Caldera profile for mesh with density boost: TBD
- HONBLUE grommet placement standard for mesh (~20" intervals typical): TBD
- HONBLUE design-review guidance for customers — alerting designers to perforation visibility in detail areas: TBD
- Common HONBLUE customer job profile (construction fence wraps? stadium? tourism?): TBD

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

Mesh banner is particularly relevant in Hawaii because of trade winds — solid banners in trade-wind conditions show stress and damage at mounting points that mesh banners avoid through wind permeability. Heuristic-based starting estimates pending HONBLUE field data:

- **Outdoor construction fence wraps (6-18 months typical duration)**: full quality through use cycle
- **Outdoor stadium/arena wraps (game-day to season-length)**: full quality with proper care
- **Outdoor permanent (multi-year)**: ~2-3 years before UV-driven color fade becomes visible
- **Hurricane-zone applications**: mesh significantly outperforms solid banner in high-wind events; structural mounting damage is much less common

Hawaii-specific install considerations:

- **Trade winds + mesh permeability**: this is exactly the use case mesh is designed for; mesh handles Hawaii's typical outdoor wind conditions while solid banner stresses mounting
- **Hurricane preparedness**: mesh banners can often be left in place during routine high-wind events that would damage solid banner installations
- **Salt air**: similar edge-degradation pattern as solid banner; hemmed and welded edges help

HONBLUE-specific Hawaii lifespan observations to be documented during SME review.

## Failure modes [industry_standard]

- **Visible perforation pattern in print**: design didn't account for mesh visibility; small text or fine detail looks degraded. Prevention: design-review guidance to customer; high-contrast large-element designs.
- **Edge fraying at perforations**: less common than solid banner due to the welded/sewn edge construction; can occur on heavily-stressed corners. Prevention: corner reinforcement on long-term installs.
- **Bracket or grommet failure**: even with wind permeability, mesh banner mounted to inadequate structure can fail at the mounting hardware. Prevention: appropriate mounting structure for banner size; more grommets on large banners.
- **UV color fading**: same as solid banner; tropical UV produces visible fade in 6-12 months in direct sun.
- **Print quality moiré pattern**: certain combinations of print patterns and perforation pattern produce visible moiré. Prevention: design review at proofing.
- **Visibility through perforations**: depending on background behind the banner (sky, fence, wall), the visual outcome can vary materially. Prevention: customer education on what's behind the install.

## Cost and lead time band [honblue_standard]

*(SME-review layer — first-pass general estimate.)*

Cost tier: medium. Mesh banner is typically 15-30% more expensive per square foot than 13oz scrim — the open-structure manufacturing process adds cost. Some high-end mesh products approach 18oz blockout pricing for very large or specialty applications.

Lead time: stocked widely at LFG distributors; 1-3 business day delivery to Hawaii in normal supply conditions. Very large widths or specialty weight grades may require special order.

## Related entries

- Workflows that run this substrate:
  - `latex-print-hp-latex` — primary print path (HP Latex no-HAP positioning aligns with mesh outdoor positioning)
  - `uvgel-print-canon-colorado` — alternative print path
  - `zund-contour-cut` — for grommet placement and trim (mesh ha