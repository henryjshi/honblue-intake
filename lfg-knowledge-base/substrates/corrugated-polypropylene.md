---
id: corrugated-polypropylene
display_name: Corrugated Polypropylene Sheet (Coroplast, Signflute, Cor-X and other twin-wall PP sign substrate variants)
manufacturer: multiple (Coroplast Inc.; Signflute; Cor-X; others — all functionally equivalent twin-wall polypropylene)
substrate_category: rigid_corrugated_polypropylene  # vocab gap — needs `rigid_corrugated_polypropylene` value formalized
environment: [indoor, outdoor]
durability_class: short
source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Sourced from multiple industry distributor specifications (4over, Primoprint, Gold Image Printing,
  Sign Ink, Printmoz, Easy Signs, GoodGuysSigns, Ordway Sign Supply, Overnight Grafix, SignMaster).
  Confidence stays at 7 — no manufacturer-direct Product Bulletin or datasheet for Coroplast / Signflute /
  Cor-X is present in HONBLUE's `Material Spec Sheets/` folder. The category specs are consistent across
  distributor sources but obtaining the Coroplast Inc. product datasheet would raise confidence to 9.
  **B5 RENAME PER META-PRINCIPLE**: entry was previously `coroplast`. Renamed to
  `corrugated-polypropylene` per meta-principle in `_batch-playbook.md` (brand names go to aliases;
  categorical entries take generic names). Coroplast, Signflute, Cor-X all folded as aliases.
  The previously pending-stub IDs `cor-x-corrugated-plastic` and `signflute-corrugated-plastic`
  are now resolved by alias (NOT as separate entries) — consistent with the meta-principle and
  parallel to ACM / PVC / acrylic treatment in B4.
  GAPS that need verification (no change from Phase 1A):
  (1) HONBLUE's primary corrugated-polypropylene supplier and brand
  (2) HONBLUE-stocked thicknesses (4mm and 6mm dominate; 10mm specialty)
  (3) HONBLUE-stocked colors (white most common; standard color range)
  (4) HONBLUE typical job profile (yard signs? real estate? construction barricades? campaign?)
  (5) HONBLUE in-house h-wire stake and grommet capability
  RECOMMEND: confirm vendor and typical job profile with Stan / Dave.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B5 rename — Coroplast / Signflute / Cor-X folded as aliases)

aliases:
  - Coroplast              # Coroplast Inc. flagship brand — generic-use industry name (Phase 1A canonical)
  - Signflute              # alternative brand
  - Cor-X                  # alternative brand
  - corrugated plastic     # generic descriptor
  - twin-wall polypropylene
  - corrugated PP
  - hollow-flute plastic
  - PP fluted sheet
  - yard sign substrate
  - real estate sign material
  - campaign sign substrate
  - political sign substrate

suitable_use_contexts:
  - outdoor_event_short
  - outdoor_temporary
  - indoor_temporary
  - pop_retail

not_suitable_for:
  - outdoor_permanent (use ACM or PVC sheet for permanent)
  - indoor_permanent
  - fleet
  - marine_adjacent
  - floor_traffic
  - wayfinding (typically not durable enough for permanent wayfinding)

typical_workflows:
  - prepress-file-prep
  - flatbed-print-hp-r2000 (direct flatbed print on corrugated-polypropylene)
  - mount-rigid-to-substrate (when print is on vinyl and then mounted)
  - zund-contour-cut (cut to size; grommet placement)
  - screen-print (alternative for high-volume political/campaign work; not yet drafted)

typical_finishes:
  - none (corrugated-polypropylene is rigid; finishing is fabrication not lamination)
  - h-wire-stake (typical yard sign mounting hardware)
  - grommet (for hung or fence-mounted applications)

certifications: []

manufacturer_warranty_mainland:
  outdoor_years: 1-2 (per industry-general claim; sun exposure dominant degradation factor)
  indoor_years: 5+ (low UV indoor extends life significantly)
  removability: temporary (often stake-mounted or hung; not permanently adhered)

typical_widths:
  - 4ft x 8ft (standard sheet)
  - 18in x 24in (cut to common yard sign size)
  - 24in x 36in (larger yard sign)
  - various pre-cut sizes for high-volume yard sign work

adhesive_type: N/A (rigid panel; printed directly or has print-film adhered)
removability: temporary (stake-mounted, hung, or grommet-mounted; not adhered permanently)
preferred_supplier: 4over (for high-volume yard sign), Laird Plastics, Piedmont, regional sign-supply

substitute_substrates:
  direct_equivalent: []
  # Twin-wall polypropylene brand variants (Coroplast, Signflute, Cor-X) are spec-equivalent
  # and folded as aliases on this entry per meta-principle. No standalone substitute entries.
  acceptable_substitute:
    - pvc-sheet         # thicker, more durable, longer service life — upgrade tier
    - foam-board        # cheaper, lighter, but indoor-only — downgrade tier (paper/foam)
    - honeycomb-paperboard  # eco-positioned alternative for indoor short-term
  emergency_substitute: []
  # poster-board — informal short-term indoor placeholder
substitute_notes: |
  Twin-wall polypropylene brand variants (Coroplast, Signflute, Cor-X) are functionally
  equivalent at the spec level.
  Brand selection driven by distributor relationship and price.

  Substituting UP to PVC sheet (Sintra) — appropriate when:
  - Customer needs longer than 1-2 year service life
  - Larger panel sizes where corrugated-polypropylene flexibility is a problem
  - Premium presentation matters (corrugated-polypropylene is visibly "corrugated" close-up)

  Substituting DOWN to poster board — only for indoor short-term where corrugated-polypropylene's outdoor
  durability isn't needed and cost is the dominant constraint.

  Coroplast is intentionally a SHORT-TERM substrate. Customers expecting multi-year service
  life from corrugated-polypropylene should be redirected to PVC sheet or ACM.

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
legacy_sku_aliases:
  - JET0060
stocking_status: stocked
---

# Coroplast / Corrugated Plastic (twin-wall polypropylene sign substrate)

## What it is [industry_standard]

Corrugated polypropylene plastic sheet — the entry-tier rigid signage substrate of the LFG industry. The construction is twin-wall polypropylene (three layers: two skins and a corrugated middle layer creating internal ribs), similar in structure to cardboard but waterproof and outdoor-durable for 1-2 year service. "Coroplast" is a brand name (by Inteplast Group) used semi-generically across the entire corrugated-plastic category; Signflute, Cor-X, and other brands are functionally equivalent.

Coroplast is the right answer for yard signs, real estate signs, political campaign signs, construction barricade signs, short-term outdoor promotional work, and any signage application where the budget is constrained and the service life requirement is under 2 years. It is intentionally a short-term, low-cost substrate — using corrugated-polypropylene for permanent installations is a mismatch that produces customer dissatisfaction.

Per industry distributor documentation, 4mm is the workhorse thickness (political and real estate sign market), 6mm is used for larger formats and higher-wind environments, and 10mm is specialty.

## When to use it [industry_standard]

The right substrate when ALL of the following apply:

- Service life requirement is 1-2 years (outdoor) or up to 5 years (indoor)
- Budget is constrained — corrugated-polypropylene is the lowest-cost rigid signage substrate
- The application is appropriate for a "temporary look" or doesn't require premium presentation
- Stake-mounted, hung, or grommet-mounted installation is acceptable

Common buyer scenarios:

- **Yard signs** — political campaigns, real estate, services (lawn care, home improvement), event promotion. The single largest corrugated-polypropylene market segment.
- **Real estate signs** — "For Sale," "Sold," open house, broker identification
- **Construction barricade signs** — jobsite identification, safety messaging, contractor branding
- **Short-term outdoor promotion** — weekend events, festivals, retail seasonal
- **Political and campaign signs** — high-volume short-run campaign signage
- **Sandwich-board and A-frame inserts** — corrugated-polypropylene inserts in A-frame sign holders for daily retail
- **POP retail** — short-term store signage, sale announcements
- **Indoor temporary signage** — event signage, conference signage, wayfinding for events

## When not to use it [industry_standard]

- **Permanent outdoor signage** — use ACM or thick PVC sheet
- **Premium presentation** — corrugated-polypropylene's visible corrugation reads as "temporary"; customers wanting premium-look should choose PVC sheet or ACM
- **Long-term wayfinding** — permanent wayfinding deserves more durable substrate
- **Large flat panels** — corrugated-polypropylene flexes under wind load on larger panels; PVC or ACM is more rigid
- **Fire-code-critical installations** — corrugated-polypropylene does not carry the fire ratings of ACM-FR
- **Floor or pedestrian-traffic surfaces** — wrong substrate class
- **Fleet vehicle applications** — wrong substrate class

## Manufacturer specifications [industry_standard]

Industry-standard corrugated plastic specifications (consistent across major brands):

- **Construction**: twin-wall polypropylene; two skins bonded to corrugated internal rib structure
- **Standard thicknesses**:
  - **4mm**: workhorse thickness for standard yard signs up to ~18"x24"; lightweight, flexible enough to survive handling
  - **6mm**: more rigid; for larger formats (24"x36" and above), higher-wind locations, or frame-mounted applications
  - **10mm**: specialty heavyweight; uncommon outside specific applications
- **Sheet sizes**: 4 ft x 8 ft standard; also pre-cut common yard sign sizes (18x24, 24x36, etc.)
- **Colors**: white most common (provides good print background); standard color range available (red, blue, yellow, green, etc. for solid-color background signs)
- **Weight**: lightweight — one of the lightest rigid signage substrates
- **Waterproof**: yes (polypropylene; closed structure prevents water infiltration into corrugated layer)
- **UV durability (outdoor unprinted)**: 1-2 years typical; color and print-side degradation faster than substrate degradation
- **Indoor durability**: 5+ years (low UV)
- **Print compatibility**:
  - Direct flatbed print (HP Latex R2000 or equivalent UV/latex flatbed)
  - Screen printing (industry standard for high-volume political/campaign work)
  - Printed vinyl mounted to corrugated-polypropylene surface

References: SignMaster Complete Guide to Coroplast Signs; 4over Coroplast Signs; Primoprint 4mm Coroplast; Sign Ink Corrugated; Printmoz Custom Coroplast Signs; Easy Signs Coroplast Signs; GoodGuysSigns Opaque Yard Signs; Ordway Sign Supply Corrugated Substrates; Overnight Grafix Coroplast Material.

## Industry-standard usage [industry_standard]

The LFG-industry approach to corrugated-polypropylene signage production:

1. **Substrate selection by thickness based on size and conditions**:
   - 4mm for standard 18x24 yard signs in typical outdoor conditions
   - 6mm for larger signs (24x36+) or high-wind locations
2. **Cut to size** — Zund or table saw; corrugated-polypropylene cuts cleanly with sharp tooling
3. **Print path selection**:
   - Direct flatbed print (HP Latex R2000): most common for short-run custom work
   - Screen print: industry-standard for high-volume political/campaign runs (4over and similar specialty printers dominate this segment)
   - Print-and-mount: print on vinyl, mount to corrugated-polypropylene for premium short-term work
4. **Hardware addition**:
   - H-wire stakes for yard signs (most common)
   - Grommets for hung applications
   - A-frame sign holder slots for sandwich boards
5. **Bundle and ship** — corrugated-polypropylene is light and stacks well; high-volume orders palletize efficiently

Industry-standard yard sign construction: 4mm white corrugated-polypropylene, cut to 18x24, direct-flatbed printed full-color, H-wire stake inserted into corrugation channel.

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when Stan / Dave reviews.)*

- HONBLUE's primary corrugated-polypropylene supplier: TBD
- HONBLUE-stocked thicknesses (4mm and 6mm typical): TBD
- HONBLUE-stocked colors and pre-cut sizes: TBD
- HONBLUE typical job profile: TBD (high-volume yard sign? real estate? construction? campaign?)
- HONBLUE H-wire stake stocking and inventory: TBD
- HONBLUE direct flatbed print capability on corrugated-polypropylene (HP R2000): TBD
- HONBLUE pricing approach (per-sign? per-square-foot? volume-discount?): TBD
- HONBLUE handling of high-volume political/campaign runs (compete on price vs. specialty printers like 4over?): TBD

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

Coroplast in Hawaii outdoor conditions performs roughly as mainland — 1-2 year typical service life with sun exposure the dominant degradation factor. Hawaii-specific considerations:

- **Tropical UV**: print-side color fade visible at 6-12 months on direct-sun installations; substrate physical integrity maintained
- **Trade winds**: larger corrugated-polypropylene signs (6mm or thicker for 24x36+) may flex visibly under wind; H-wire stake mounting limits motion but signs may bow in extreme winds
- **Salt-air**: polypropylene handles salt well; H-wire stakes (steel) corrode in salt-air environments
- **Hurricane preparedness**: yard signs should be removed before major storms; corrugated-polypropylene survives most trade-wind events but extreme winds can fail mounting
- **Tourist economy and political cycles**: ongoing demand for short-term outdoor signage from political campaigns (2-year cycles), real estate market, and tourist-event promotion

HONBLUE-specific Hawaii lifespan observations to be documented during SME review.

## Failure modes [industry_standard]

- **UV color fade**: most common failure. Direct-sun installations fade visibly at 6-12 months; substrate remains intact but graphic looks washed-out. Prevention: customer expectation; replacement cycle planning.
- **H-wire stake corrosion**: steel stakes rust in salt-air environments; the sign survives but the mounting hardware fails. Prevention: galvanized or coated stakes for marine-adjacent installations.
- **Wind damage to mounting**: extreme winds bend or break H-wire stakes; sign may fall. Prevention: install proper depth; remove before major storms.
- **Crushing damage in storage or transport**: corrugated-polypropylene crushes under heavy weight; stack-high or aggressive packaging damages corner-cells of corrugation. Prevention: appropriate packing and storage.
- **Print-side scuff** during handling — surface is not as scuff-resistant as ACM. Prevention: careful handling.
- **Mismatched expectations on durability** — customer expecting multi-year permanent service from a 1-2 year substrate. Prevention: customer education on corrugated-polypropylene's intentional short-term positioning; upsell to PVC sheet when longer service is needed.
- **Print adhesion failure** on uncoated or contaminated corrugated-polypropylene — some lower-quality corrugated plastic has surface contamination from manufacturing. Prevention: verified-quality substrate from reputable supplier.

## Cost and lead time band [honblue_standard]

*(SME-review layer.)*

Cost tier: low. Coroplast is the lowest-cost rigid signage substrate per square foot. High-volume yard sign work (50-500+ signs) compresses per-unit cost meaningfully via screen-printing and palletized shipping.

Lead time: stocked widely; 1-3 business day delivery to Hawaii from mainland distributors. High-volume custom yard sign work via specialty printers (4over and similar) typically 3-5 business day production + freight.

## Related entries

- Workflows that use this substrate:
  - `flatbed-print-hp-r2000` — direct flatbed print on corrugated-polypropylene
  - `mount-rigid-to-substrate` — vinyl print mounted to corrugated-polypropylene
  - `zund-contour-cut` — cut to size; grommet placement
  - `prepress-file-prep` — upstream
  - screen-print (NOT YET DRAFTED) — industry-standard for high-volume political/campaign
- Direct-equivalent substitutes:
  - Signflute, Cor-X, generic corrugated polypropylene — functionally equivalent
- Acceptable substitutes (UP-tier):
  - `pvc-sheet` — for longer service life or premium presentation
- Application entries that use this substrate:
  - `flat-sign` (NOT YET DRAFTED) — short-term flat-sign work
  - `barricade_graphic` (NOT YET DRAFTED) — construction barricade signage
  - `pop_retail` (NOT YET DRAFTED) — short-term retail signage

## Notes and history

Coroplast is the volume short-term rigid substrate of the LFG and sign industry. The yard sign market alone (political, real estate, services) drives significant national demand, and political campaign cycles produce predictable demand surges in election years.

For HONBLUE positioning, corrugated-polypropylene work is volume-and-margin tension: high-volume yard sign work competes against mainland specialty printers (4over, Banner Buzz, etc.) on price, but HONBLUE's local production and customer service can capture local political campaigns, real estate brokerages, and construction firms with repeat short-term signage needs.

**Action items before this entry supports customer-facing claims:**

1. Confirm HONBLUE primary corrugated-polypropylene supplier and stocked variants
2. Document HONBLUE typical job profile (high-volume yard signs vs. construction barricade vs. real estate)
3. Document HONBLUE H-wire stake stocking and pricing
4. Document HONBLUE direct flatbed print vs. screen print decision logic for corrugated-polypropylene volume work
5. Document HONBLUE Hawaii-specific seasonality (election cycles, real estate market patterns)
6. Develop pricing tiers for high-volume yard sign work to compete with mainland specialty printers
7. Develop customer education on corrugated-polypropylene's intentional short-term positioning vs. PVC sheet upsell
