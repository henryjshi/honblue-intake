---
id: fabric-seg-banner
display_name: SEG Fabric Banner (silicone-edge polyester knit for tensioned-frame displays)
manufacturer: multiple (Fabric Sign Guys, Indy Imaging, Lush Banners, Easy Signs, SignWeave, others)
substrate_category: fabric
environment: [indoor]
durability_class: long
source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Sourced from multiple industry distributor and manufacturer specifications (Fabric Sign Guys,
  Indy Imaging, Square Signs, Easy Signs, Classic Exhibits, Lush Banners, FedEx Office,
  Signwin, Printleaf, SEG Solution). The SEG fabric category has consistent specs across
  vendors — polyester-based heavy knit material with a sewn silicone edge typically 13mm x 3mm
  designed for tensioned-frame display systems.
  Important workflow note: SEG fabric is printed via DYE SUBLIMATION, not direct latex/UVgel.
  This is a different print process than the rest of HONBLUE's LFG production. HONBLUE may
  not have in-house dye-sub capability — flag for production-mode decision (in_house vs.
  outsourced).
  GAPS that need verification:
  (1) HONBLUE's dye-sub print capability (in-house equipment? or outsource to specialty
      printer like Indy Imaging, Fabric Sign Guys?)
  (2) HONBLUE's preferred SEG vendor (if outsourced) or direct fabric supplier (if in-house)
  (3) HONBLUE's SEG frame system relationships (Orbus, WS Display, Testrite — these are
      noted in vocabulary as outsource_partner options)
  (4) HONBLUE field experience with SEG fabric handling, storage, and customer education
  (5) HONBLUE typical SEG project sizes and lead times
  RECOMMEND: Stan / production manager review to clarify in-house vs. outsourced production
  mode for SEG work.
status: draft
last_verified: 2026-05-27
last_verified_by: Henry (Phase 1A draft from industry SEG fabric specifications)

suitable_use_contexts:
  - indoor_temporary
  - indoor_permanent

not_suitable_for:
  - outdoor_event_short
  - outdoor_temporary
  - outdoor_permanent
  - fleet
  - marine_adjacent
  - floor_traffic

typical_workflows:
  - dye-sub-print (NOT YET DRAFTED — different print process than latex/UVgel)

typical_finishes:
  - silicone-edge-sewn (the SEG edge construction is the defining finish; sewn around perimeter)

certifications:
  - class_a_fire (some SEG fabrics; verify per specific product)

manufacturer_warranty_mainland:
  indoor_years: 5+ years for indoor tensioned display use; longer with proper care
  removability: temporary (fabric is removed from frame; can be re-installed and re-tensioned multiple times)
  re-usability: high (key value proposition vs. printed vinyl banner — same fabric can re-display many times)

typical_widths:
  - 60in (typical max seamless dye-sub width)
  - 118in (maximum seamless on some dye-sub presses)
  - 188in (maximum seamless on largest dye-sub presses — uncommon)
  - Larger via sewn seams (visible)

adhesive_type: N/A (held in frame by silicone edge tension; no adhesive)
removability: permanent (sewn edge); fabric reusable many times in frame
preferred_supplier: dye-sub specialty printers (Indy Imaging, Fabric Sign Guys, others); or in-house if HONBLUE has dye-sub equipment

substitute_substrates:
  direct_equivalent:
    - other vendor SEG fabric — essentially fungible at the spec level
  acceptable_substitute:
    - scrim-banner (when fabric look isn't required — but loses SEG-frame compatibility)
    - blockout-banner (different aesthetic; both-sides print)
  emergency_substitute:
    - none — SEG fabric is purpose-built for SEG frame systems; substitution requires changing the entire display approach
substitute_notes: |
  SEG fabric is fundamentally different from vinyl banner — it's polyester knit, it's printed
  via dye-sublimation, and it's mounted in a tensioned frame via its sewn silicone edge.
  Substitution AWAY from SEG fabric typically means changing the entire display system, not
  just the banner. If customer specified SEG, the answer is SEG.
  Vinyl banner substitution is acceptable only when the customer doesn't actually need the
  SEG frame system — e.g., they have flexibility on display approach and a vinyl banner with
  grommet-hung mounting would meet their need.
  Production mode considerations: SEG fabric production may be IN-HOUSE if HONBLUE owns
  dye-sub capability OR OUTSOURCED to a specialty printer (Indy Imaging, Fabric Sign Guys,
  etc.). The production_mode YAML field on application compositions captures this.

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
legacy_sku_aliases: []
stocking_status: stocked
---

# SEG Fabric Banner (silicone-edge polyester knit for tensioned-frame displays)

## What it is [industry_standard]

A polyester-based heavy-knit fabric banner with a sewn silicone-edge gasket designed to mount into tensioned aluminum-extrusion frame systems. Per industry specifications, the silicone edge is typically 13mm long x 3mm thick (some vendors use 3mm x 11mm) and fits into a corresponding slot in the frame extrusion. When the fabric is stretched into the frame, the silicone edge holds it in tension, producing a flat, taut, wrinkle-free display surface.

SEG fabric is printed via dye-sublimation, a heat-transfer process that bonds ink directly into the polyester fibers rather than sitting on the surface. The dye-sub process produces vibrant, long-lasting prints that won't crack, peel, or fade like surface-applied inks — and the printed fabric remains soft and flexible.

The SEG system is the industry standard for premium tradeshow displays, fabric backdrops, and indoor tensioned-frame architectural installations. The visual outcome is distinctly different from vinyl banner — a fabric look with no visible mounting hardware, no grommets, no seams, and a tight, flat presentation.

## When to use it [industry_standard]

The right substrate when the customer's display approach requires tensioned-frame mounting:

- **Tradeshow booth backdrops** — SEG is the industry-standard tradeshow display approach
- **Indoor architectural fabric installations** — hotel ballroom walls, restaurant interiors, retail flagship spaces
- **Indoor stage backdrops** — corporate events, conference stages
- **Retractable and modular display systems** — many modular booth systems use SEG fabric panels
- **Reusable branded displays** — customer's brand display reused across multiple events; SEG fabric is rolled and shipped between events
- **Premium presentation environments** — corporate lobbies, hospitality, retail flagship where vinyl banner reads as "temporary"

Common buyer scenarios:

- Tradeshow exhibitors with annual or recurring booth displays
- Corporate event producers
- Hospitality / hotel / restaurant interior designers
- Brand activation agencies for retail and event experiential marketing
- Conference organizers with branded stage and lobby displays

## When not to use it [industry_standard]

- **Outdoor applications** — SEG fabric is indoor-only; UV exposure, weather, and outdoor conditions degrade dye-sub prints; use vinyl banner outdoor
- **Budget-sensitive single-use applications** — SEG fabric + frame system costs more than equivalent vinyl banner + grommet-hung mounting; only use SEG when the tensioned-frame aesthetic matters
- **Quick-turn applications without existing frame system** — SEG requires a matching frame; if customer doesn't have one, the frame must also be ordered (adds cost and lead time)
- **Vehicle or fleet applications** — wrong substrate class
- **Backlit only without specialty SEG frame** — most standard SEG frames are not backlit; backlit SEG requires a lightbox frame system

## Manufacturer specifications [industry_standard]

Industry-standard SEG fabric specifications (consistent across major vendors):

- **Base fabric**: polyester-based heavy knit
- **Print method**: dye-sublimation (NOT direct latex/UV — different print process)
- **Edge construction**: silicone gasket sewn around perimeter; typical 13mm x 3mm or 3mm x 11mm depending on frame system compatibility
- **Frame compatibility**: must match the frame system's extrusion slot width (4.5mm standard; 10mm for some systems)
- **Max seamless width**: typically 118 inches (3m) on standard dye-sub presses; up to 188 inches on largest dye-sub presses; larger requires sewn seams which are visible
- **Wrinkle behavior**: fabric arrives folded; wrinkles release with proper frame tensioning
- **Color reproduction**: dye-sub produces vibrant CMYK; some specialty colors and metallics not in standard gamut
- **Fire rating**: many SEG fabrics carry Class A fire rating (verify per specific product); important for commercial interior code compliance
- **Re-installability**: SEG fabric is designed for repeated install/remove cycles; same fabric can be displayed many times

References: Fabric Sign Guys SEG Fabric specifications; Indy Imaging SEG Fabric Banners product page; Square Signs Custom SEG Fabric; Easy Signs SEG Fabric; Classic Exhibits SEG Tradeshow Guide; Lush Banners UV Printed SEG; FedEx Office SEG Graphics; Signwin SEG Systems; Printleaf SEG Frame Systems; SEG Solution overview.

## Industry-standard usage [industry_standard]

The LFG-industry approach to SEG fabric production:

1. **Design and prepress** — same as other LFG work; PDF/X-4 with dye-sub color profile
2. **Dye-sublimation print** — heat-transfer process; specialized dye-sub printer (different equipment from HP Latex / Canon Colorado); ink transferred from transfer paper to fabric via heat press
3. **Cut to size** — fabric cut to finished size before sewing
4. **Silicone edge sewing** — sewn perimeter with silicone gasket; this is specialty fabrication work that some LFG shops do in-house and others outsource
5. **Roll for shipping/handoff** — SEG fabric ships rolled (not folded; folding creates wrinkles)
6. **Customer install** — fabric is stretched into matching frame; tensioned to remove wrinkles

Critical workflow distinction: dye-sublimation is NOT the same print process as latex or UVgel. Shops that don't own dye-sub equipment typically outsource SEG fabric production to specialty printers (Indy Imaging, Fabric Sign Guys, others). The production_mode YAML field on application compositions should reflect in_house vs. outsourced for SEG work.

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when production manager / Stan reviews.)*

CRITICAL CLARIFICATION needed:

- Does HONBLUE own dye-sublimation print equipment? If yes, document the make/model
- If no, which specialty printer does HONBLUE typically outsource SEG fabric production to?
- Which SEG frame systems does HONBLUE work with (Orbus? WS Display? Testrite? per the outsource_partner enum in the application template)?
- Common HONBLUE customer SEG project profiles (tradeshow exhibitors? hospitality interiors? corporate events?)

If HONBLUE outsources SEG production, the workflow is meaningfully different from in-house LFG work:

- HONBLUE handles design / prepress
- HONBLUE coordinates with outsource printer for production
- HONBLUE handles customer delivery and (if applicable) install
- Pricing structure includes outsource cost passthrough

If HONBLUE has in-house dye-sub capability, document equipment and operator skill.

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

SEG fabric is indoor-only — Hawaii environmental considerations are minimal:

- **Humidity**: dye-sub inks bonded into polyester fiber are largely humidity-insensitive
- **Indoor durability**: 5+ years typical for indoor display use; longer with proper care
- **Re-use cycle**: SEG fabric reused across multiple events/displays is a significant value vs. vinyl banner; fabric storage between uses matters (rolled, climate-controlled)
- **Hawaii outsourcing**: if HONBLUE outsources to mainland dye-sub printer, freight time adds 5-10 business days to production timeline; in-house production avoids this delay

HONBLUE-specific SEG observations to be documented.

## Failure modes [industry_standard]

- **Wrinkling at install**: improper tensioning into frame produces visible wrinkles. Prevention: install instructions, customer education on tensioning technique
- **Color shift from improper dye-sub**: print parameters off-spec produce color drift. Prevention: dye-sub print operator skill; profile verification
- **Frame mismatch**: SEG silicone edge dimension doesn't match frame extrusion slot. Prevention: confirm frame system specifications at order
- **Damage during repeated install/remove cycles**: silicone edge can stress at corners; aggressive removal damages the gasket. Prevention: customer education on proper install/remove technique
- **Wash and care issues**: fabric is washable but with specific instructions; harsh detergents or high-heat dryer damage the print. Prevention: customer-facing care document
- **Storage damage from improper folding**: folded SEG fabric develops creases that don't fully release in tensioning. Prevention: rolled storage; customer storage guidance
- **Fire-rating verification**: customer specs Class A fire rating but received non-rated fabric. Prevention: order verification; vendor certification documentation

## Cost and lead time band [honblue_standard]

*(SME-review layer — first-pass general estimate.)*

Cost tier: medium-high to high. SEG fabric is significantly more expensive than vinyl banner per square foot — the dye-sub process, polyester knit material, and silicone-edge sewing all add cost. SEG fabric + frame system together is roughly 3-5x equivalent vinyl banner cost.

Lead time: significantly longer than vinyl banner if outsourced — typically 1-2 weeks for production at specialty dye-sub printer plus freight. In-house production (if HONBLUE has dye-sub) compresses to typical LFG turnaround.

## Related entries

- Workflows that run this substrate:
  - `dye-sub-print` (NOT YET DRAFTED) — primary print path
  - SEG-edge-sewing (NOT YET DRAFTED) — specialty finishing
- Substrates that pair with this:
  - typically none (SEG fabric is standalone in its frame system)
- Direct-equivalent substitutes:
  - other vendor SEG fabrics — fungible at the spec level
- Acceptable substitutes:
  - `scrim-banner` or `blockout-banner` — only when frame system isn't required
- Application entries that use this substrate:
  - `banner_fabric` — primary application
  - `tradeshow_display` — primary application (separate; not yet drafted)
  - `event_backdrop` — primary application (separate; not yet drafted)

## Notes and history

SEG fabric and SEG frame systems together represent a substantial market segment within "banner" work — tradeshow displays, fabric backdrops, modular booth systems. The decision to specify SEG is almost always driven by the frame system or the premium-look requirement rather than the fabric itself.

For HONBLUE positioning, the SEG market intersects with the tradeshow_display application (which Henry's roadmap targets in a future batch). SEG production capability — in-house vs. outsourced — significantly affects HONBLUE's competitive position in this segment.

**Action items before this entry supports customer-facing operations:**

1. CRITICAL: clarify HONBLUE dye-sub production capability (in_house vs. outsourced)
2. If in-house, document equipment, profile, and skill profile
3. If outsourced, document HONBLUE preferred specialty printer relationships
4. Document HONBLUE SEG frame system relationships (Orbus, WS Display, Testrite, others)
5. Document HONBLUE pricing approach and lead time for SEG work
6. Develop customer-facing care document for SEG fabric storage and re-use
7. Develop `dye-sub-print` workflow entry once production mode is clarified
8. Develop `SEG-edge-sewing` workflow entry if HONBLUE does this in-house
