---
id: plasticade-a-frame-sign-holder
display_name: Plasticade A-Frame Sandwich Board Sign Holder Family (Signicade Deluxe 24x36 / Signicade MDX 18x24 / Simpo II 22x28)
manufacturer: Plasticade
substrate_category: sign_hardware
environment: [indoor, outdoor]
durability_class: long
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from three Plasticade product flyers in HONBLUE's `Material Spec Sheets/`:
  - Signicade Deluxe 24x36 (SF011 Rev. 4): `Plasticade Signicade Deluxe 24x36.pdf`
  - Signicade MDX 18x24 (SF021 Rev. 1): `Plasticade Signicade MDX 18x24.pdf`
  - Simpo II 22x28 (SF002 Rev. 6): `Plasticade Simpo II 22x28.pdf`
  Confidence 9. Plasticade A-frame sign holders are NOT a printable substrate — they are
  SIGN HARDWARE that HOLDS rigid printed sign blanks (up to 3/16" thick). HONBLUE's role
  in this product class:
  (1) supply the A-frame hardware to customer (resale or stocked); AND
  (2) produce the rigid sign blank that goes IN the frame (printed Coroplast, foamboard,
      or aluminum — typically Coroplast for fleet of rotating event signage)
  Spec confirmations from product flyers:
  - All three variants use the Quick-Change patented slot design — signs slide in/out in
    seconds, no tape / Velcro / screws / fasteners needed
  - Stay Tabs hold signs securely in place
  - Hinges lock open (Signicade Deluxe) or include Grabber Hinges + stabilizing brace
    (Simpo II) to prevent over-extended sign faces
  - All three accept rigid sign material up to 3/16" thick (per all three flyers)
  - All three can be internally weighted with dry sand for stability
  - Made of plastic; suitable for indoor + outdoor use
  - All three are MADE IN THE USA
  Size + weight differentiates the three variants:
  - Signicade Deluxe: 46.125"H x 27"W x 3.125"D; 20 lbs; sand ballast 10 lbs/frame; holds 24x36 signs
  - Signicade MDX: 31.5"H x 20"W x 2.5"D; 8 lbs; sand ballast 4 lbs/frame; holds 18x24 signs
  - Simpo II: 24.375"W x 37.25"H, 2" closed thickness; 10 lbs; up to 6 lbs sand ballast; holds 22x28 signs
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B9 NEW from Plasticade Signicade Deluxe + MDX + Simpo II product flyers)

aliases:
  - Plasticade Signicade
  - Signicade
  - Signicade Deluxe
  - Signicade MDX
  - Simpo II
  - A-frame sign
  - sandwich board
  - sandwich-board sign holder
  - Quick-Change A-frame
  - sidewalk sign
  - sidewalk A-frame
  - rotating event sign holder

suitable_use_contexts:
  - indoor_temporary
  - indoor_permanent
  - outdoor_event_short
  - outdoor_temporary
  - outdoor_permanent      # plastic frame holds up outdoor; sign blank in frame is the variable
  - pop_retail
  - wayfinding

not_suitable_for:
  - fleet
  - marine_adjacent
  - floor_traffic
  - regulated_ada

typical_workflows:
  # Plasticade hardware itself: no print/fabricate workflow (resale item)
  # The sign blank that goes IN the frame uses:
  - prepress-file-prep
  - flatbed-print-hp-r2000   # rigid blank printing path on HP R2000
  - zund-contour-cut         # cut blank to A-frame insert size

typical_finishes:
  - none   # the frame is the hardware; sign blank goes in the frame

certifications: []

# Source: Plasticade flyers
manufacturer_warranty_mainland:
  product_class: sign hardware (A-frame / sandwich board); HOLDS rigid printed sign blanks up to 3/16" thick
  positioning: |
    Plasticade's market positioning: "Change your sign often — you can do it in seconds."
    Quick-Change slot design + Stay Tabs replace tape / Velcro / screws / fasteners.
    Eliminates fastener damage to signs (per Signicade Deluxe flyer).
  all_plastic_construction: yes (suitable indoor + outdoor)
  ballast: internal sand fill (variant-dependent amount)
  removability: signs slide in/out; frame itself is portable
  service_life: long (plastic A-frame hardware; sign blank is replaced as content rotates)

# Family variants — Source: Plasticade flyers
family_variants:
  - variant_id: Signicade Deluxe
    sku_revision: SF011 Rev. 4
    holds_signs: Two 24"W x 36"H
    sign_blank_thickness_max: 3/16 inch
    outside_dimensions_h_w_d: 46.125"H x 27"W x 3.125"D
    recessed_sign_area: 35.125"H x 24.375"W
    visible_sign_area: 24" x 35.125"
    weight_lbs: 20
    sand_ballast_recommended_lbs: 10 lbs (4 fill holes; 2.5 lbs per hole — 2 holes per side)
    colors: [White, Black, Custom Colors Available]
    signs_per_frame: 2
    features:
      - Quick-Change slot design
      - Stay Tabs
      - Hinges lock in open position (prevents over-extended sign faces)
      - 4 sand-fill holes (2 per side)
    use_case_positioning: premium outdoor sidewalk + retail sandwich-board signage; flagship size at 24x36

  - variant_id: Signicade MDX
    sku_revision: SF021 Rev. 1
    holds_signs: Two 18"W x 24"H
    sign_blank_thickness_max: 3/16 inch
    outside_dimensions_h_w_d: 31.5"H x 20"W x 2.5"D
    recessed_sign_area: 23.25"H x 18.25"W
    visible_sign_area: 18" x 23.25"
    weight_lbs: 8
    sand_ballast_recommended_lbs: 4 lbs (2 fill holes; 2 lbs per hole)
    colors: [White, Black, Custom Colors Available]
    signs_per_frame: 2
    features:
      - Quick-Change slot design
      - Stay Tabs
      - 2 sand-fill holes (1 per half)
    use_case_positioning: compact / lighter / smaller-print sandwich board; counter-side or interior wayfinding scale

  - variant_id: Simpo II
    sku_revision: SF002 Rev. 6
    holds_signs: Two 22"W x 28"H
    sign_blank_thickness_max: 3/16 inch (uses all sign blanks up to 3/16" thick incl. Coroplast, foamboard, aluminum)
    outside_dimensions_w_h: 24.375"W x 37.25"H
    closed_thickness: 2 inches
    visible_sign_area: 22" x 27"
    weight_lbs: 10
    sand_ballast_max_lbs: 6 lbs (dry sand)
    colors: [White, Black]
    signs_per_frame: 2
    features:
      - Quick-Change slot design
      - Stay Tabs
      - Grabber Hinges (grip Sign Rider; quickly holds in place)
      - Stabilizing brace (prevents accidental spreading or closing of sign faces)
      - Textured feet (secures on smooth surfaces; digs into soft ground or gravel)
      - Sign Rider compatible (top-mount rider sign)
    use_case_positioning: real estate + open-house signage (Sign Rider compatibility); event signage with rider for callouts

# Application — Source: Plasticade flyers + standard A-frame industry usage
application:
  primary_use_context: |
    A-frame / sandwich-board sign holders for indoor + outdoor sidewalk signage. The frame
    is a reusable holder; the sign blank (Coroplast / foamboard / aluminum) is the
    content that changes. Plasticade's positioning emphasizes the speed of changing the
    sign content via the Quick-Change slot design — relevant for event venues, rotating
    promotional signage, real estate (Simpo II Sign Rider compatibility), restaurant
    daily-specials, retail event marketing.
  signs_that_fit:
    - Coroplast 4mm (most common; lightweight rotating signage; see `corrugated-polypropylene`)
    - Foamboard 3/16" (POP / event interior; see `foam-board`)
    - Aluminum 0.040" (premium long-life sign blank; see `aluminum-sheet`)
    - 3M reflective sheeting on Aluminum (for traffic-adjacent applications; verify rigid base)
  ballast_recommendation: |
    Dry play sand recommended (per all three flyers — "Play sand is suggested for ease of filling").
    Variant-specific sand requirements:
    - Signicade Deluxe: 10 lbs total (2.5 lbs per hole × 4 holes)
    - Signicade MDX: 4 lbs total (2 lbs per hole × 2 holes)
    - Simpo II: up to 6 lbs total (max)
  sign_change_workflow: |
    Quick-Change: remove rider/Stay Tab → slide existing sign out → slide new sign in →
    re-engage Stay Tab/rider. Takes seconds; no tools required.

typical_widths: []  # frame dimensions — see family_variants

adhesive_type: N/A (no adhesive; signs slide into slot)
removability: signs slide in/out; frame is portable
preferred_supplier: Plasticade direct, sign-supply distributors

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute: []
  emergency_substitute: []
substitute_notes: |
  Plasticade is HONBLUE's documented A-frame brand. Alternative brands (Signworld, Aluma
  Panel, others) carry similar Quick-Change designs but are not in HONBLUE's spec sheet
  inventory.
  This entry is for the HARDWARE. The sign BLANK that goes IN the frame is the printed
  substrate — see `corrugated-polypropylene` (Coroplast), `foam-board`, `aluminum-sheet`
  for the sign-blank substrate entries.

source_documents:
  - Material Spec Sheets/Plasticade Signicade Deluxe 24x36.pdf
  - Material Spec Sheets/Plasticade Signicade MDX 18x24.pdf
  - Material Spec Sheets/Plasticade Simpo II 22x28.pdf

division: lfg

# ===== Legal implications =====
legal_implications:
  - rigid-sign-thickness-limit-disclosure       # frames accept signs up to 3/16" thick; thicker blanks won't fit
  - sand-ballast-recommended-disclosure         # sand ballast IS recommended for outdoor stability (variant-specific quantities)
  - outdoor-stability-wind-load-disclosure      # A-frames in wind are subject to tipping; ballast / placement / customer expectation matters
  - sign-rotation-content-substantiation-clause # frame is reusable; advertising claims on the sign blank are substantiated by the customer, not by Plasticade

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: specialty
legacy_sku_aliases:
  - JET1652
  - JET1653
  - JET1654
stocking_status: stocked
---

# Plasticade A-Frame Sign Holder Family

## What it is [manufacturer_stated]

Per Plasticade product flyers (Signicade Deluxe SF011 Rev. 4 / Signicade MDX SF021 Rev. 1 / Simpo II SF002 Rev. 6, in `Material Spec Sheets/`), Plasticade's A-frame / sandwich-board sign holders are **SIGN HARDWARE** — reusable plastic frames that HOLD rigid printed sign blanks (up to 3/16" thick) via a patented Quick-Change slot design.

**HONBLUE's role**: supply the A-frame hardware AND produce the rigid sign blank (printed Coroplast, foamboard, or aluminum) that goes IN the frame. The frame is a long-life capital purchase; the sign blank rotates with the customer's marketing content.

## When to use it [industry_standard]

The right hardware when:

- Customer needs reusable A-frame / sandwich-board signage with rotating content
- Customer's sign content changes frequently (daily specials, event marketing, real estate listings)
- Customer values quick swap-out (Quick-Change slot eliminates tape / screws / fasteners)
- Outdoor sidewalk / event signage with sand ballast for stability

Common use cases:

- Restaurant daily-specials (Signicade MDX 18x24 typical for counter-side)
- Retail event marketing / sidewalk advertising (Signicade Deluxe 24x36 typical for storefront)
- Real estate open-house signs (Simpo II Sign Rider compatibility for "OPEN HOUSE" callout above main sign)
- Event venue wayfinding (any size variant)
- Retail seasonal promotions (sand-ballast outdoor placement)

## When not to use it [industry_standard]

- **Permanent fixed signage** — A-frames are portable; for fixed install use post-mounted or wall-mounted hardware
- **Wind-exposed unballasted placements** — outdoor placement requires sand ballast per flyer
- **High-traffic / vehicle-adjacent applications** — A-frames are pedestrian-traffic scaled
- **Custom dimensions outside the family** — A-frames are fixed-size for specific sign blank dimensions

## Family variant comparison [manufacturer_stated]

| Spec | Signicade Deluxe | Signicade MDX | Simpo II |
|---|---|---|---|
| SKU rev | SF011 Rev. 4 | SF021 Rev. 1 | SF002 Rev. 6 |
| Holds | 2 × 24"x36" signs | 2 × 18"x24" signs | 2 × 22"x28" signs |
| Sign blank max thickness | 3/16" | 3/16" | 3/16" |
| Outside dimensions | 46.125"H × 27"W × 3.125"D | 31.5"H × 20"W × 2.5"D | 24.375"W × 37.25"H × 2" closed |
| Visible sign area | 24" × 35.125" | 18" × 23.25" | 22" × 27" |
| Weight (empty) | 20 lbs | 8 lbs | 10 lbs |
| Sand ballast recommended | 10 lbs (4 holes × 2.5 lbs) | 4 lbs (2 holes × 2 lbs) | Up to 6 lbs max |
| Colors | White / Black + custom | White / Black + custom | White / Black |
| Unique features | Hinges lock open | Compact frame, lighter | Grabber Hinges + stabilizing brace + Sign Rider + textured feet |

## Sign blanks that fit [industry_standard]

Per all three Plasticade flyers, frames accept "rigid sign material 3/16" thick or less." Common HONBLUE-produced sign blanks:

- **Coroplast 4mm (~0.157" / 4mm)** — most common; lightweight rotating signage; see `corrugated-polypropylene`
- **Foamboard 3/16"** — POP / event interior; see `foam-board`
- **Aluminum 0.040"** — premium long-life sign blank; see `aluminum-sheet`
- **3M reflective sheeting on aluminum substrate** — for traffic-adjacent applications

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE A-frame stocking pattern (which variants stocked? White/Black/Custom?): TBD
- HONBLUE A-frame + sign-blank bundle pricing positioning: TBD
- HONBLUE sign-blank substrate of choice for A-frame inserts (Coroplast typical?): TBD
- HONBLUE customer base for Sign Rider (Simpo II) — real estate / open-house: TBD
- Hawaii outdoor placement / wind considerations on A-frame deployments: TBD

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

- Hawaii trade winds are a real factor for outdoor A-frame placement — sand ballast at MAX recommended quantity for outdoor placement; placement on lee side of buildings when possible
- Hawaii salt air corrosion: plastic frame body is corrosion-resistant; metal hardware (if any) on Simpo II Sign Rider may show corrosion in coastal placements over time
- Hawaii tourist-area sidewalk regulations may restrict A-frame placement size / hours; customer should confirm with local jurisdiction

## Related entries

- Sign blank substrates that go INTO the frame:
  - `corrugated-polypropylene` — Coroplast typical for rotating event signage
  - `foam-board` — POP / event interior
  - `aluminum-sheet` — premium long-life sign blank
- Workflows for the sign blank (not the frame):
  - `prepress-file-prep`, `flatbed-print-hp-r2000`, `zund-contour-cut`
- Labor:
  - `rigid-sign-install` — for permanent rigid sign install; A-frame placement is customer-self-deploy

## Notes and history

Authored 2026-05-29 in B9 from Plasticade Signicade Deluxe + Signicade MDX + Simpo II product flyers.

**Action items:**

1. Confirm HONBLUE A-frame stocking pattern.
2. Document HONBLUE A-frame + sign-blank bundle pricing.
3. Document customer base for Sign Rider real estate use case.
4. Document Hawaii outdoor wind / placement considerations.
5. Consider `sign_hardware` as new substrate_category vocab value (currently used; not enforced).
