---
id: 3m-8170-perforated-window
display_name: 3M Scotchcal Perforated Window Graphic Film 8170 (P40 and P50 variants)
manufacturer: 3M
substrate_category: film_window
environment: [indoor, outdoor, fleet]
durability_class: medium
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from 3M Product Bulletin 8170 Release A (Effective July 2014) in HONBLUE's
  `Material Spec Sheets/3M 8170 Product Bulletin.pdf`, plus P40 and P50 Paper Flyers
  (`3M 8170-P40 Paper Flyer.pdf`, `3M 8170-P50 Paper Flyer.pdf`) and the LowRes sample
  (`Film 8170 P40 sample LowRes.pdf`).
  Confidence raised from 7 → 9. Bulletin documents both P40 and P50 variants with full
  warranty matrix, application characteristics, and limitations.
  Important per bulletin §1.A: 8170 has a **continuous, non-perforated liner** — the
  perforations are in the film itself, NOT the liner. White facing the print side, black
  facing the see-through side. First-surface application only.
  Per bulletin §1.D: NOT suitable for wet application method (dry only); NOT for
  vehicle windows that have built-in heating, defrosting elements, or wipers; NOT for
  windows with anti-reflection or scratch-resistance coatings; NOT for any regulated
  vehicle window; NOT for emergency window applications that restrict safe operation.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B3 rewrite from 3M Product Bulletin 8170 Release A July 2014)

suitable_use_contexts:
  - outdoor_temporary
  - outdoor_permanent
  - fleet
  - indoor_permanent
  - indoor_temporary

not_suitable_for:
  - marine_adjacent
  - floor_traffic
  - outdoor_event_short

typical_workflows:
  - latex-print-hp-latex
  - uvgel-print-canon-colorado
  - laminate-roll-overlaminate

typical_finishes:
  - 8171-perforated-window-laminate
  - none

certifications:
  - 3m_mcs

# Source: 3M Product Bulletin 8170 Release A (July 2014)
manufacturer_warranty_mainland:
  expected_performance_life_unprinted_vertical_non_vehicle_window: 3 years (unwarranted)
  mcs_warranty_period_printed_best_protection_vertical_non_vehicle_window: 2 years
  performance_guarantee_period_printed_best_inkjet_vertical_non_vehicle_window: 1 year
  mcs_warranty_matrix: see _references/3m-mcs-hp-latex-components for HP Latex variant matrices; 8170-P40/P50 listed in those tables
  removability: removable with heat; removal may not be successful after 1 year per bulletin §1.D.(1)

# Physical characteristics — Source: PB 8170 Release A §1.A
physical_characteristics:
  material: cast vinyl, opaque
  thickness: 4 mil
  finish: high gloss
  liner: continuous, non-perforated  # critical distinction — liner is intact; perforations are in the film
  film_side_facing_image: white
  film_side_facing_through: black
  application_surface_order: first surface only
  adhesive_type: pressure-sensitive
  removability: removable with heat
  flammability_astm_e84: reports referenced; obtain from On-line Product Catalog at 3Mgraphics.com

# Application — Source: PB 8170 Release A §1.B + §1.D
application:
  approved_uses:
    - store and other building window graphics
    - graphics for non-regulated vehicle windows
    - application to metal areas less than 2 inches (51 mm) wide BETWEEN windows when covered with 3M brand vinyl graphic film or are painted
  application_method: dry only — wet application is explicitly excluded per §1.D
  surface_recommendation: flat vertical windows
  glass_thermal_stress_warning: |
    Per 8150 / 8170 family caution: glass surfaces with high-opacity or dark-colored ink absorb heat;
    heat absorption can create thermal stress causing glass breakage or thermal cracking. 3M does
    NOT recommend high-opacity or dark-colored ink on glass surfaces with significant sunlight exposure.

# Limitations — Source: PB 8170 Release A §1.D
not_suitable_for_uses:
  - non-vertical surfaces
  - windows with built-in heating, defrosting elements, or wipers
  - windows with anti-reflection or scratch-resistance coatings (removal may damage coatings)
  - windows that crank or roll down
  - any regulated vehicle window
  - emergency window applications that would restrict safe operation
  - wet application method
  - application to vehicles without graphic protection
  - film removal more than 1 year after application (may not be successful)

# Variants — Source: P40 and P50 Paper Flyers
variants:
  - id: 8170-P40
    perforation_pattern: 40% open
    typical_use: more print opacity / saturation from outside; slightly less interior visibility
  - id: 8170-P50
    perforation_pattern: 50% open
    typical_use: more interior visibility through-glass; slightly less print opacity from outside

typical_widths:
  - 48in
  - 54in
  - 60in

adhesive_type: pressure-sensitive, clear; removable with heat
removability: removable with heat; per bulletin §1.D may not be successful after 1 year
preferred_supplier: Fellers, Grimco, Sonoma Graphics

substitute_substrates:
  direct_equivalent:
    - avery-mpi-2900-perforated
    - orafol-3961-perforated
  acceptable_substitute:
    - generic-perforated-window-vinyl-3yr
  emergency_substitute:
    - generic-perforated-window-vinyl-1yr
substitute_notes: |
  Direct equivalents (Avery MPI 2900 Perforated, Orafol 3961 Perforated) are cross-system cast
  perforated window films. Switching to these breaks the 3M MCS warranty path; entire assembly
  must switch warranty systems.
  Acceptable substitute (generic 3-year perforated window vinyl) — typically polymeric calendered;
  shorter lifespan and less optimal print quality, but acceptable for short-to-medium term work.
  Emergency substitute (1-year generic) — short-term retail / event work only; not suitable for
  multi-year storefront or fleet.
  Important window-film-specific substitution note: 3M 8170 is the only CAST perforated window
  film on the market per 3M marketing. Substituting from cast to calendered perforated typically
  produces visible color quality difference (cast holds saturation better) and earlier edge curl.

# Source documents
source_documents:
  - Material Spec Sheets/3M 8170 Product Bulletin.pdf  # PB 8170 Release A July 2014
  - Material Spec Sheets/3M 8170-P40 Paper Flyer.pdf   # P40 variant flyer
  - Material Spec Sheets/3M 8170-P50 Paper Flyer.pdf   # P50 variant flyer
  - Material Spec Sheets/Film 8170 P40 sample LowRes.pdf  # P40 visual sample

division: lfg

# ===== Legal implications =====
legal_implications:
  - mcs-eligibility-disclosure
  - mcs-substitution-disclosure
  - regulated-vehicle-window-exclusion          # NOT for any regulated vehicle window per §1.D
  - emergency-window-safe-operation-clause      # NOT for applications that restrict safe operation of emergency windows
  - glass-thermal-stress-disclosure             # high-opacity or dark-colored ink + sunlight = thermal stress / glass breakage risk
  - one-year-removal-window-disclosure          # removal "may not be successful" after 1 year per §1.D
  - dry-application-only-disclosure             # wet application explicitly excluded
  - window-coating-damage-disclosure            # anti-reflection / scratch-resistance coated windows may be damaged on removal

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: print_film
legacy_sku_aliases:
  - JET1310
stocking_status: stocked
---

# 3M Scotchcal Perforated Window Graphic Film 8170 (P40 and P50 variants)

## What it is [manufacturer_stated]

3M's premium 4-mil cast perforated window film, sold per 3M Product Bulletin 8170 in two perforation patterns: P40 (40% perforation, more opaque print side) and P50 (50% perforation, more interior visibility through-glass). The film produces the "one-way vision" effect — viewers outside the glass see the printed image as a continuous graphic; viewers inside the glass see through the perforations to the outside, with the graphic appearing semi-transparent.

3M markets the 8170 as the only cast perforated window film on the market — cast construction provides better color saturation and conformability than calendered alternatives, and resists edge curl better in changing temperature and humidity conditions typical of storefront windows.

The product is designed for storefront window graphics, vehicle rear-window decals (taxis, buses, transit, ride-share branding), and architectural window graphics where the inside-view-through requirement matters.

## When to use it [industry_standard]

The right substrate when ALL of the following apply:

- The application is on glass (storefront, vehicle window, architectural window)
- One-way vision is required (people inside need to see out; people outside should see the graphic)
- Multi-year service life is needed (1-3 year window)
- The customer can accept moderate viewing-quality trade-off through the perforations from inside

Common use cases:

- **Storefront window graphics** — retail, restaurants, hospitality — branding visible from sidewalk, view-through retained for staff inside
- **Vehicle rear-window decals** — taxis, buses, transit, fleet branding — visibility through perforations for the driver
- **Architectural building window graphics** — office buildings, museums, branded interiors
- **Trade-show booth window panels** — large temporary architectural installations

Choice between P40 and P50:

- **P40 (40% perforation)**: more opaque outside view → richer color saturation in the visible graphic. Preferred when the brand graphic is the primary visual requirement. More common in storefront retail.
- **P50 (50% perforation)**: more interior visibility through the glass → easier to see out from inside. Preferred when the building tenant cares about view-through (offices, vehicle drivers, residential settings).

## When not to use it [industry_standard]

- **Surfaces other than glass** — perforated film is engineered specifically for transparent-substrate visual effect; does not work on opaque walls or solid surfaces
- **Marine / boat applications** — salt exposure aggressively degrades perforated film edges and adhesive; use specialty marine-rated film or skip perforated entirely
- **Floor graphics** — wrong substrate class
- **Long-term outdoor permanent (5+ years)** — 3-year mainland durability spec means even with proper care the film should be planned for replacement in the multi-year window
- **High-detail brand graphics where any pattern interruption from perforation is unacceptable** — use optically clear non-perforated film (`3m-ij8150-clearview`) instead
- **Backlit or illuminated window applications** — perforated film is not designed for backlit illumination; the perforations distort lit graphics

## Manufacturer specifications [manufacturer_stated]

From 3M Product Bulletin 8170:

- **Construction**: 4-mil cast vinyl perforated film, white face
- **Variants**:
  - **8170-P40**: 40% perforation pattern (more opaque)
  - **8170-P50**: 50% perforation pattern (more transparent)
- **Finish**: high gloss
- **Adhesive**: removable pressure-sensitive on layflat liner
- **Compatible ink types**: solvent, eco-solvent, UV, latex inkjet
- **Conformability**: flat surfaces and simple curves only (NOT compound curves)
- **Expected Performance Life**: 3 years outdoor unwarranted (vertical, mainland reference)
- **MCS Warranty eligibility**: yes when paired with approved overlaminate and approved ink/printer (verify specific perforated-film matrix entries)
- **Approved applications per bulletin**: storefront windows, vehicle windows (rear and side, glass surface only), architectural window graphics, building windows

References: 3M Product Bulletin 8170; verified via Fellers/Grimco, BCI Imaging Supplies, SignWarehouse, EPD Shop, Gregory, GoGSG.

## Industry-standard usage [industry_standard]

The LFG industry treats perforated window film as a specialty substrate with specific composition requirements:

1. **Print on MCS-approved press with MCS-approved ink** — color saturation matters more on perforated than most substrates because the perforations already reduce visual density; under-saturated print looks washed out
2. **Optional overlaminate** — 3M 8171 perforated overlaminate is the paired overlaminate; without lamination, the film is more vulnerable to abrasion, weather, and edge degradation but install is faster and cost is lower. Industry split: about 50/50 on whether to laminate.
3. **Install on clean, prepped glass** — glass surface prep is critical. Industry-standard sequence: wash glass thoroughly with glass cleaner, dry, IPA wipe, install at moderate temperature. Sealant or primer is rarely needed but glass-edge sealing for fleet applications is sometimes specified.
4. **Edge trim and corner detailing matter visibly** — because the substrate is perforated, edges and corners are more visible than on solid film. Industry-standard install: precise trim to glass edge, no overhang.

Industry-standard surface prep: glass cleaner wash, IPA wipe, application at moderate temperature (60-90°F).

The 40 vs. 50 perforation decision is almost always customer-driven, not installer-driven. Industry-standard practice: educate the customer on the trade-off (color saturation vs. interior visibility), then specify per the customer's priority.

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when Stan / press operator reviews.)*

- HONBLUE-stocked variants: TBD (Stan to confirm whether HONBLUE inventories P40, P50, both, or sources on-demand)
- Standard Caldera profile: TBD (perforated film typically requires saturation boost in the profile; press operator to confirm)
- Print-density observations: TBD (perforated film responds differently to ink density than solid film — observed visual quality at standard vs. boosted density needs documentation)
- Roll handling: same as standard 3M cast films
- Common HONBLUE customer use patterns: TBD (storefront vs. vehicle vs. architectural — which dominates HONBLUE work mix?)

## Hawaii field reality [honblue_standard]

*(SME-review layer — first-pass uses industry-standard Hawaii adjustment heuristic; replace with HONBLUE field observations during review.)*

3M's 3-year mainland reference durability for perforated window film is already short by 3M cast standards (compared to 7-10 years for solid cast wrap films). Hawaii's tropical UV and humidity likely reduce this further. Heuristic-based starting estimate:

- **Outdoor storefront / architectural window**: ~2-3 years actual field life in Hawaii
- **Fleet vehicle windows**: ~1.5-2 years before noticeable degradation, particularly on harbor / marine-adjacent vehicles
- **Indoor architectural windows**: 3+ years (low UV environment)

Hawaii-specific failure patterns common to perforated window film:

- **Edge lifting under sun cycling**: glass surfaces cycle through wide daily temperature ranges (cold morning, hot afternoon, cool evening) that stress the adhesive bond — perforated film historically shows edge curl earlier than solid film on the same exposure
- **Salt-exposure degradation on fleet**: marine-adjacent vehicles particularly suffer
- **Adhesive yellowing**: visible through the perforations on long-exposure storefront installations

Specific items to document during SME review:

- HONBLUE field-observed lifespans on storefront, vehicle, and architectural perforated installations
- Whether HONBLUE has had customer issues with perforated film on rear-window safety (e.g., obscured rear view) — some jurisdictions regulate perforation on driver's-window areas
- Any customer-side feedback on color quality differences between laminated and unlaminated perforated installs

## Failure modes [industry_standard]

- **Edge lifting**: most common failure mode. Glass surfaces cycle through temperature ranges that stress the perimeter; perforated film with its discontinuous structure is more vulnerable than solid film. Prevention: thorough install heat-set, glass surface cleaning, optional edge sealing on critical installs.
- **Color washout / under-saturation**: under-printed graphics look washed out through the perforations. Prevention: density-boost in print profile, customer education on visual difference between proof and installed product.
- **Visual moiré / pattern interference**: when the printed image contains fine-grain patterns or text below a certain size, the perforation pattern interferes visually. Prevention: design review at proofing stage; minimum text/element sizes communicated to designers.
- **Tape-residue damage on removal**: removable adhesive bond strength increases over time on glass — 