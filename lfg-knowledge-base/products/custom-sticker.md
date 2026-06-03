---
id: custom-sticker
display_name: Custom Sticker / Decal (printed adhesive vinyl stickers — promotional, branding, packaging, product label)
product_type:
  parent: stickers_and_labels
  subtype: custom_sticker

# Master / specialization (sub-batch 20 introduction)
master_product: true
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: in_house
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: 3m-ij35
    tier: budget
    use_context: indoor_temporary
    notes: "Economy short-cycle sticker"
  - id: 3m-ij40
    tier: standard
    use_context: outdoor_temporary
    notes: "Standard sticker vinyl"
  - id: 3m-ij180cv3
    tier: premium
    use_context: outdoor_permanent
    notes: "Premium long-life sticker / decal"
  - id: 3m-ij180mc-10ur
    tier: premium
    use_context: indoor_temporary
    notes: "Ultra-removable specialty sticker"

size_constraints:
  max_unsemmed_in: 54 x roll-length
  seaming_required_above: 54_width
  max_practical_in: Per-design; multi-piece for larger
  oversize_handling: "Stickers above roll width: not typical; rescope as wall-graphic or decal."

site_survey:
  requirement: never
  conditions: Production-only; customer mounts.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: yes
  custom_substrate: yes
  pricing_implication: Die-cut / kiss-cut / sheet-sticker via Zund sub-modes. Bulk-quantity pricing.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Authored in P1-4B from B1 3M vinyl substrate family (IJ40, 7125, 7725, IJ180Cv3) +
  B2 8519 laminate. No standalone product entry existed previously; covers non-vehicle
  adhesive vinyl sticker work — promotional giveaways, product labels, packaging stickers,
  brand stickers, die-cut stickers, kiss-cut stickers, sheet stickers.
  Distinct from `vehicle-decal` (vehicle-specific cut vinyl + spot graphics).
  Confidence 8. Substrate refs resolve cleanly.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P1-4B NEW from B1 vinyl family + B2 laminate)

aliases:
  - custom sticker
  - sticker
  - vinyl sticker
  - decal
  - printed sticker
  - printed decal
  - custom decal
  - die-cut sticker
  - die cut sticker
  - kiss-cut sticker
  - kiss cut sticker
  - sheet sticker
  - sheet of stickers
  - brand sticker
  - logo sticker
  - promotional sticker
  - giveaway sticker
  - swag sticker
  - product label
  - product sticker
  - packaging sticker
  - packaging label
  - bumper sticker
  - laptop sticker
  - water bottle sticker
  - hard hat sticker
  - helmet sticker
  - merchandising sticker
  - retail product label
  - asset tag
  - inventory label
  - QR code sticker
  - barcode label

typical_use_contexts:
  - indoor_temporary
  - indoor_permanent
  - outdoor_temporary
  - outdoor_permanent
  - pop_retail

not_suitable_for:
  - fleet           # use vehicle-decal for vehicle-specific applications
  - marine_adjacent
  - floor_traffic
  - regulated_ada

typical_buyers:
  - Marketing director (promotional giveaway + brand recognition campaigns)
  - Brand manager (product labels + packaging stickers)
  - Event organizer (event-tied giveaway + branded swag)
  - Small business owner (branded sticker + product label)
  - Retail operator (product labels + asset tags)
  - Consumer products company (custom packaging sticker + product label)
  - Tech startup (laptop sticker giveaways + brand awareness)
  - Nonprofit (donor recognition + event giveaway)
  - Education facility (asset tags + identification + spirit stickers)
  - Construction / industrial (hard hat sticker + asset tag + safety label)

typical_industries:
  - retail
  - corporate
  - nonprofit-education

appears_in_use_cases:
  - seasonal-retail-refresh
  - brand-rollout

typical_industries_notes:
  - Tech (laptop stickers + branded swag for events + recruitment)
  - Consumer products (product labels + packaging)
  - Tourism / hospitality (souvenir + branded swag)
  - Retail (asset tags + product labels + promotional)
  - Marketing agencies (campaign-tied sticker production)
  - Events / conferences (event-tied giveaway)

size_range:
  smallest: small product label (under 1 sq in)
  largest: large window decal / wall sticker (multiple sq ft)
  most_common: 2-4 inch promotional sticker

typical_lead_time_band: 3-7 business days standard; same-day rush for small jobs
typical_price_band: low (high-volume per-unit) to medium (custom die-cut shapes)

certifications: []

division: lfg

typical_compositions:
  - name: Standard Printed Sticker (indoor / short-term outdoor)
    use_context: indoor_permanent
    description: Standard printed adhesive vinyl sticker — promotional giveaway, brand sticker, product label, packaging sticker. 3M IJ40 calendered vinyl with optional 8519 luster overlaminate for protection. Zünd contour cut to custom shape (kiss-cut or die-cut). High-volume per-unit production.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij40
        role: print_film (calendered for indoor + short-term outdoor)
      - id: 3m-8519-laminate
        role: overlaminate (optional — protects sticker from wear)
    workflows:
      - id: prepress-file-prep
        role: prepress (cut line + bleed + crop mark setup for sticker production)
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish (optional)
      - id: zund-contour-cut
        role: cut (kiss-cut or die-cut to custom shape)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing (sheet collation if sheet sticker; bulk pack if loose sticker)
    fulfillment:
      - id: will-call-oahu
    durability_expectation: medium
    complexity: standard
    certifications: []

  - name: Premium Long-Life Outdoor Sticker (cast vinyl)
    use_context: outdoor_permanent
    description: Premium long-life outdoor adhesive sticker for multi-year exterior service — hard hat stickers (construction safety identification), asset tags on outdoor equipment, water bottle stickers (humidity exposure), branded vehicle accessory stickers. 3M IJ180Cv3 cast vinyl + 3M 8519 overlaminate for multi-year service.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij180cv3
        role: print_film (cast vinyl for multi-year outdoor)
      - id: 3m-8519-laminate
        role: overlaminate
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: long
    complexity: standard
    certifications:
      - 3m_mcs

  - name: Cut Vinyl Sticker (solid-color text + simple shapes)
    use_context: outdoor_permanent
    description: Solid-color cut vinyl sticker for text + simple shapes — no print step. 3M Scotchcal 7125 (premium) or 7725 (intermediate) solid-color cut vinyl + precision contour cut. Common for branded asset tags + simple logo stickers + window decals + door decals.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-7125
        role: cut_vinyl (premium solid-color)
      - id: 3m-7725
        role: cut_vinyl_alternative (intermediate-tier)
    workflows:
      - id: prepress-file-prep
        role: prepress (vector outline preparation)
      - id: zund-contour-cut
        role: cut (precision cut from solid-color vinyl)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: long
    complexity: standard
    certifications: []

  - name: Sheet Sticker / Multi-Up Sheet (promotional bulk)
    use_context: indoor_permanent
    description: Multiple stickers on a single liner sheet — promotional bulk format. Customer self-distributes individual stickers from sheet. Common for event giveaway + retail register sheet sticker + product packaging insert. Kiss-cut so individual stickers peel off liner; sheet remains intact.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: 3m-ij40
        role: print_film
      - id: 3m-8519-laminate
        role: overlaminate (optional)
    workflows:
      - id: prepress-file-prep
        role: prepress (multi-up sheet layout + kiss-cut line setup)
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish (optional)
      - id: zund-contour-cut
        role: cut (kiss-cut per sticker; sheet remains intact)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: will-call-oahu
    durability_expectation: medium
    complexity: standard
    certifications: []

# ===== Legal implications =====
legal_implications:
  - customer-art-ip-indemnification             # Customer-supplied logo / brand content requires IP indemnification
  - color-tolerance-multi-batch-clause          # Multi-batch sticker runs: color match across batches very close but not perfect
  - kiss-cut-vs-die-cut-disclosure              # Kiss-cut (sticker peels off liner; sheet intact) vs die-cut (individual sticker with liner) — customer specifies
  - mcs-warranty-substitution-disclosure        # MCS warranty applies when all 3M components for premium long-life path
  - product-label-substrate-compliance-clause   # Product labels (food / cosmetic / chemical): substrate FDA / regulatory compliance is customer scope
  - asset-tag-environment-compatibility         # Outdoor asset tags: customer specifies environment exposure; HONBLUE specs appropriate cast vinyl + laminate
  - removability-clue-tier-disclosure           # Sticker removability varies by adhesive tier; customer expectation matters for surface compatibility

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Local production turnaround (3-7 day standard, rush available) on high-volume sticker work
      eliminates mainland freight delay. Multi-tier sticker product range (standard IJ40 / premium
      outdoor cast / cut vinyl / sheet) covers full sticker-business spectrum.
  - axis: vs_local_competitor
    position: |
      Full 3M vinyl family stocking — IJ40 calendered / IJ180Cv3 cast / 7125 + 7725 cut vinyl /
      8519 laminate. Zünd precision contour cut for kiss-cut + die-cut + custom shape. MCS warranty
      path for premium long-life outdoor stickers.
  - axis: vs_diy_or_inhouse
    position: |
      Custom sticker production includes print + lamination + precision contour cut + sheet
      collation + bulk pack. DIY / hobby-grade shops typically can't deliver the precision cut
      + bulk pack at scale; HONBLUE handles all as integrated production.
---

# Custom Sticker / Decal

## What it is [industry_standard]

Printed adhesive vinyl stickers / decals for non-vehicle applications — promotional giveaways, brand stickers, product labels, packaging stickers, die-cut shapes, kiss-cut sheets, asset tags, branded swag. Distinct from `vehicle-decal` (which is vehicle-specific cut vinyl + spot graphics).

Substrate selection by service life expectation: 3M IJ40 calendered for indoor + short-term outdoor; 3M IJ180Cv3 cast for premium long-life outdoor; 3M Scotchcal 7125/7725 solid-color cut vinyl for text + simple shapes. Zünd precision contour cut for kiss-cut + die-cut + custom shape.

## Who buys this and why [industry_standard]

- **Marketing director** — promotional giveaway, brand recognition campaigns
- **Brand manager** — product labels, packaging stickers
- **Event organizer** — event-tied giveaway + branded swag
- **Small business owner** — branded sticker + product label
- **Tech startup** — laptop sticker giveaways + brand awareness
- **Consumer products company** — custom packaging sticker + product label
- **Nonprofit** — donor recognition + event giveaway
- **Construction / industrial** — hard hat sticker + asset tag + safety label

## Composition decision logic [industry_standard]

**Question 1: Print or cut vinyl?**
- Custom printed graphic → continue to Q2
- Solid-color text + simple shapes → Cut Vinyl Sticker composition

**Question 2: Service life expectation?**
- Indoor + short-term outdoor → Standard Printed Sticker (IJ40)
- Premium multi-year outdoor → Premium Long-Life Outdoor Sticker (IJ180Cv3)

**Question 3: Single sticker or sheet?**
- Individual sticker → Standard / Premium composition (kiss-cut or die-cut)
- Multi-up sheet → Sheet Sticker composition (kiss-cut per sticker; sheet intact)

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE sticker volume capacity per shift / per day
- HONBLUE typical sticker order profile (small custom vs large promotional bulk)
- HONBLUE asset tag customer base (industrial / education / institutional)
- HONBLUE packaging label customer base (consumer products + cosmetics + food + chemical)

## Related entries

- Substrates:
  - `3m-ij40` — standard calendered for most sticker work
  - `3m-ij180cv3` — premium cast for long-life outdoor
  - `3m-7125` / `3m-7725` — solid-color cut vinyl
  - `3m-8519-laminate` — optional overlaminate
- Workflows:
  - `prepress-file-prep`, `latex-print-hp-latex`, `laminate-roll-overlaminate`, `zund-contour-cut`
- Related products:
  - `vehicle-decal` — vehicle-specific sticker work (parallel category)

## Notes and history

Authored 2026-05-29 in P1-4B. Surfaced as standalone product after Henry's audit — no existing product entry covered non-vehicle sticker / decal work.

**Action items:**

1. Stan: confirm sticker volume capacity + typical order profile
2. Marketing: position custom sticker as parallel to vehicle-decal in product hierarchy
3. Sales: document customer-segment intake (tech / consumer products / events / industrial)
