---
id: magnetic-sheet
display_name: Magnetic Sheet (printable magnetic substrate for swap-out signs)
manufacturer: multiple (Magnets4Less, Master Magnetics, commodity sources)
substrate_category: adhesive
environment: [indoor, outdoor]
durability_class: medium
source_type: industry_standard
confidence_score: 6
confidence_notes: |
  Sourced from industry-standard magnetic sign practice and the LFG Logins Magnets4Less
  vendor account which confirms HONBLUE has supply chain for magnetic substrate work.
  Multiple HONBLUE applications already reference magnetic signs:
  - vehicle-decal "Magnetic Vehicle Sign" composition
  - t3versaframe "Standard T3VersaFrame Retail Display" composition (magnetic ACM inserts)
  - retail page menu board example ("magnetic back panel with menu itself printed on magnetic receptive paper")
  Vocab fit: substrate_category set to `adhesive` (since magnetic substrates have an adhesive
  function — magnetic attraction to ferrous surfaces — rather than being printed film or
  rigid panel). May want a `magnetic` substrate_category enum extension.
  GAPS that need verification:
  (1) HONBLUE primary magnetic sheet supplier and stocked grades
  (2) HONBLUE magnetic-receptive paper sourcing (for the menu-board reverse-magnetic case)
  (3) HONBLUE typical magnetic project profile
  (4) Printable magnetic sheet inks/print method (HP Latex direct print? mounted vinyl?)
  RECOMMEND: Stan + Dave (substrate handling).
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (Phase 1A draft from industry-standard magnetic sign practice + vendor list)

aliases:
  - magnetic sign material
  - flexible magnet
  - printable magnet
  - magnet sheet
  - magnetic back panel
  - magnetic-receptive paper (the reverse — non-magnetic paper that bonds to magnet)
  - flexible magnetic sheet
  - vinyl-faced magnet

suitable_use_contexts:
  - fleet (vehicle magnetic signs)
  - pop_retail (swap-out menu boards, retail displays)
  - indoor_temporary
  - indoor_permanent

not_suitable_for:
  - non-ferrous mounting surfaces (magnetic substrate requires steel/iron substrate to adhere)
  - high-speed vehicle exteriors (magnetic signs come off at highway speeds; appropriate for under-50mph fleet)
  - marine_adjacent (salt corrosion + ferrous attraction issues)
  - outdoor_permanent (UV degrades over multi-year)

typical_workflows:
  - prepress-file-prep
  - latex-print-hp-latex (direct print on printable magnetic if compatible) OR
  - mount-rigid-to-substrate (mounting printed vinyl to magnetic back)
  - zund-contour-cut (cutting magnetic to shape)

typical_finishes:
  - vinyl-faced (magnetic substrate with vinyl print bonded to face)
  - direct-printed (printable magnetic substrates accept latex/UV direct)

certifications: []

manufacturer_warranty_mainland:
  outdoor_years: 1-3 (with vinyl face and proper care)
  indoor_years: 5+ (low UV environment)
  removability: removable (the defining feature — magnetic substrate releases from ferrous surface)

typical_widths:
  - 24in standard rolls
  - 48in for larger magnetic panels
  - cut-to-size from sheet stock

adhesive_type: magnetic attraction to ferrous metals (steel, iron) — NOT chemical adhesive
removability: magnetic (lifts cleanly off ferrous substrate; reusable)
preferred_supplier: Magnets4Less (per LFG Logins vendor account)

substitute_substrates:
  direct_equivalent:
    - other commodity magnetic sheet brands — essentially fungible
  acceptable_substitute:
    - 3m-ij180mc-10ur (ultra-removable cast vinyl — chemical removal alternative to magnetic; produces similar removable outcome with different mechanics)
  emergency_substitute:
    - none typically — when magnetic is required, the substrate matters
substitute_notes: |
  Magnetic sheet is purpose-built for removable mounting on ferrous substrates. Substituting
  away from magnetic typically means changing the entire deployment approach.
  When customer wants "removable signage on vehicle," magnetic is the right answer for
  low-speed fleet (delivery vans, service trucks); for higher-speed or compound-curve work,
  ultra-removable cast vinyl is a better choice.
  For swap-out menu boards and retail displays, magnetic is the right answer when changes
  are frequent (daily specials, seasonal rotation).

division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: specialty
legacy_sku_aliases:
  - JET0150
  - JET0151
  - JET0152
stocking_status: stocked
---

# Magnetic Sheet (printable magnetic substrate for swap-out signs)

## What it is [industry_standard]

A flexible magnetic substrate — typically 0.030 to 0.060 inch thick PVC-bonded ferrite or rare-earth magnet material — designed for printable signage applications where magnetic mounting to ferrous surfaces enables clean attach-and-release operation. Two related variants:

1. **Printable magnetic sheet** — face accepts ink directly (latex, UV, screen print). Used for vehicle magnetic signs, removable retail signage, magnetic-back display inserts.
2. **Magnetic-receptive paper / surface** — the reverse case: a non-magnetic surface that bonds to magnetic pieces. Used for menu boards where the panel itself is magnetic-receptive and customer attaches printed magnetic menu items.

HONBLUE has supply chain confirmed via Magnets4Less vendor account in the LFG Logins. Multiple HONBLUE applications reference magnetic substrate use — vehicle magnetic signs, T3VersaFrame magnetic ACM inserts, retail page menu board (printed magnetic-receptive paper with magnetic menu items).

## When to use it [industry_standard]

- **Vehicle magnetic signs** — owner-operators using personal vehicle for business, sales reps in shared fleet vehicles, short-term promotional that needs to come off; lower durability than adhesive vinyl but reusable across vehicles
- **Swap-out retail displays** — magnetic ACM panels in T3VersaFrame; magnetic graphic inserts swap out for seasonal/promotional rotation
- **Magnetic menu boards** — restaurant or cafe menu boards where daily specials change; magnetic-receptive backing + magnetic menu items enable rapid change
- **Reusable trade-show signage** — magnetic backing for booth components that swap between events
- **Equipment branding that needs to come off** — branded equipment graphics that release for maintenance or transfer

## When not to use it [industry_standard]

- **Non-ferrous mounting surfaces** — aluminum vehicles, plastic kiosks, glass — magnetic substrate requires steel/iron substrate; won't adhere to non-ferrous
- **High-speed vehicle exteriors** — magnetic signs lift off at highway speeds; appropriate for under-50mph fleet use
- **Marine-adjacent** — salt corrosion plus magnetic+ferrous attraction creates rust risk on vehicle body underneath the magnetic
- **Outdoor permanent multi-year** — UV degrades the magnetic substrate face over years
- **Compound-curve surfaces** — magnetic sheet doesn't conform well to compound curves; cast vinyl better

## Manufacturer specifications [industry_standard]

Industry-standard printable magnetic sheet specs:

- **Construction**: PVC-bonded ferrite or rare-earth magnetic material; vinyl or polymer face
- **Standard thicknesses**: 0.020 inch (light-duty), 0.030 inch (standard), 0.060 inch (heavy-duty)
- **Standard widths**: 24 inch rolls common; 48 inch for larger panels; sheet stock for shaped pieces
- **Magnetic strength**: rated in pull strength per sq inch; standard vehicle magnetic is sufficient for under-50mph mounting
- **Print compatibility**: most printable variants accept HP Latex, UV, eco-solvent, screen print
- **Outdoor durability**: 1-3 years with vinyl face; faster degradation than adhesive vinyl
- **Removability**: defining feature — clean release from ferrous substrate, no residue, reusable

References: industry-standard magnetic sign practice; Magnets4Less product line (HONBLUE vendor); Master Magnetics product documentation.

## Industry-standard usage [industry_standard]

For vehicle magnetic signs:

- Customer-side install (just sticks to vehicle body)
- No HONBLUE crew install required
- Released cleanly for vehicle wash, vehicle transfer, end of use
- Customer education on cleaning and storage (rolled, not folded; keep dry; clean vehicle body before re-attaching)

For T3VersaFrame and retail swap-out:

- HONBLUE produces vinyl print on standard vinyl
- HONBLUE bonds vinyl to magnetic backing in finishing
- Customer attaches/detaches magnetic panels from magnetic-receptive frame (T3VersaFrame ACM with magnetic surface) or magnetic-friendly backer

For magnetic menu boards:

- HONBLUE produces magnetic-receptive backer panel (typically printed steel-faced panel)
- HONBLUE produces magnetic menu inserts (printed magnetic with menu content)
- Customer assembles and swaps daily specials

## HONBLUE production notes [honblue_standard]

*(SME-review layer — Stan / Dave.)*

- HONBLUE primary magnetic sheet supplier (Magnets4Less confirmed; verify others)
- HONBLUE-stocked thicknesses (0.030 inch standard; verify 0.060 inch for heavy-duty)
- HONBLUE direct-print capability on magnetic substrate vs. print-and-mount workflow
- HONBLUE typical magnetic project profile (vehicle? T3VersaFrame? menu boards? mixed?)
- HONBLUE magnetic-receptive paper sourcing for menu board reverse case

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

- **Salt-air corrosion under magnetic**: vehicles in marine-adjacent locations may show paint corrosion under magnetic signs due to trapped salt moisture; magnetic signs should be removed and cleaned periodically
- **Tropical UV**: vinyl face on magnetic substrate fades faster than equivalent adhesive vinyl in direct-sun outdoor

## Failure modes [industry_standard]

- **Lift-off at highway speeds**: standard vehicle magnetic isn't rated for 50+ mph; aerodynamic lift exceeds magnetic hold. Prevention: customer education on speed limits.
- **Paint damage under magnetic**: trapped moisture between magnetic and vehicle body, dust accumulation, or movement abrasion can damage paint over time. Prevention: clean vehicle body and magnetic backing periodically; rotate position.
- **Adhesion failure on non-ferrous body panels**: many modern vehicles have plastic bumpers, aluminum hoods, composite panels. Prevention: customer verification of ferrous mounting surfaces before deployment.
- **Cracking on cold-folding**: cold magnetic substrate (in cold storage or shipping) can crack if folded. Prevention: roll storage; warm to room temperature before handling.
- **Print fading faster than equivalent vinyl**: magnetic substrate face fades faster than IJ40 or IJ180Cv3. Customer expectation set.
- **Customer assumption of "permanent" install**: magnetic is removable by design; customer may have unrealistic durability expectations. Prevention: customer education at sale.

## Cost and lead time band [honblue_standard]

Cost tier: low. Magnetic substrate per square foot is comparable to mid-tier rigid substrates. Total magnetic sign cost is typically lower than adhesive vinyl install because no install labor required (customer-side attach).

Lead time: stocked widely; 1-3 business day standard production turnaround.

## Related entries

- Workflows: `prepress-file-prep`, `latex-print-hp-latex` (direct print capable), `mount-rigid-to-substrate` (when vinyl mounted to magnetic backing), `zund-contour-cut`
- Substrate substitute: `3m-ij180mc-10ur` (ultra-removable adhesive vinyl as removable alternative)
- Substrate pairing: `aluminum-composite-material` (magnetic ACM panels for T3VersaFrame combine magnetic substrate with rigid ACM)
- Application entries that use this substrate: `vehicle-decal` (magnetic vehicle sign composition), `t3versaframe` (magnetic ACM inserts), `pop-retail` (menu boards and swap-out displays)
- Outsource partner / supplier: Magnets4Less (per LFG vendor list)

## Notes and history

Magnetic substrate is the specialty removable-mounting substrate. The vehicle magnetic sign segment has been steady for decades; T3VersaFrame magnetic swap-out is HONBLUE-specific innovation; menu boards with magnetic-receptive surfaces is a niche but reliable B2B application.

**Action items:**

1. Confirm HONBLUE primary magnetic supplier and stocked variants
2. Document HONBLUE direct-print capability on magnetic
3. Document HONBLUE menu board / magnetic-receptive paper workflow
4. Develop customer education on magnetic sign care and limitations
