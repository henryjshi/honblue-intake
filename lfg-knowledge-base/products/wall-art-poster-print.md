---
id: wall-art-poster-print
display_name: Wall Art / Custom Poster Print (fine-art reproduction + poster print for residential / hospitality / interior designer)
product_type:
  parent: wall_graphics_and_coverings
  subtype: wall_art_poster_print

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: in_house
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: commercial-vinyl-wallcovering  # DreamScape Suede surface variant
    tier: premium
    use_context: indoor_permanent
    notes: "DreamScape premium wallcovering for fine-art reproduction"
  - id: artist-photo-paper
    tier: standard
    use_context: indoor_permanent
    notes: "Standard photo poster paper"
  - id: 3m-ij40
    tier: budget
    use_context: indoor_temporary
    notes: "Adhesive vinyl for short-cycle poster work"

size_constraints:
  max_unsemmed_in: 54 x roll-length
  seaming_required_above: 54_width
  max_practical_in: 240 x 1000 (seamed assembly)
  oversize_handling: |
    Above 54-inch width: produced in panels with 2-3 inch overlap seams. Match-cut at install. Above max_practical: refer to building-wrap product or outsource.

site_survey:
  requirement: never
  conditions: Production-only deliverable; customer mounts.

customization_scope:
  custom_size: yes
  custom_shape: limited
  custom_finish: yes
  custom_substrate: yes
  pricing_implication: |
    Per-square-foot pricing typical. Substrate / finish tier drives cost. Color-critical work requires premium proofing.
source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Authored in P1-4B from B9 `artist-photo-paper` substrate entry plus B4 acrylic + ACM
  substrates for face-mount / backed variants.
  No standalone product entry existed previously despite the artist-photo-paper substrate
  built in B9 and the canvas / fine-art / poster reproduction customer base. Distinct from
  `pop-retail` (commercial POP) and `wall-graphic` (vinyl wall film).
  Confidence 7 (not 8) pending:
  (1) HONBLUE photo paper distributor / manufacturer attribution (artist-photo-paper SME blocker)
  (2) HONBLUE eco-solvent print path (or latex-only)
  (3) HONBLUE wall-art customer base + sales channel
  (4) HONBLUE Trade Partners + Design Partners path from shop.honblue.com (related but separate)
  Could also align with future "Design Partners" program — artist licensing on shop.honblue.com.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P1-4B NEW from B9 artist-photo-paper + B4 face-mount substrates)

aliases:
  - wall art
  - custom wall art
  - poster
  - custom poster
  - poster print
  - large format poster
  - photo print
  - photo poster
  - canvas print
  - art print
  - fine art print
  - fine art reproduction
  - giclee print
  - decor print
  - decorative print
  - art reproduction
  - photographic print
  - hospitality wall art
  - hotel wall art
  - residential wall art
  - interior design wall art
  - gallery print
  - framed print
  - face-mounted acrylic print
  - acrylic photo print
  - aluminum mounted print
  - dibond print
  - ACM mounted art
  - photo collage
  - photo wall
  # Customer-language aliases
  - photo gift
  - memorial print
  - wedding photo print
  - family photo print
  - travel photo print

typical_use_contexts:
  - indoor_permanent
  - indoor_temporary
  - pop_retail
  - wayfinding

not_suitable_for:
  - outdoor_temporary
  - outdoor_event_short
  - outdoor_permanent
  - fleet
  - marine_adjacent
  - floor_traffic
  - regulated_ada

typical_buyers:
  - Interior designer (hospitality + residential + corporate art selection)
  - Hospitality general manager (hotel + restaurant + resort art programs)
  - Residential consumer (home wall art + family photo prints + travel reproductions)
  - Architect (TI projects with art / decor specification)
  - Corporate facilities (office decor + brand environment + lobby art)
  - Photographer (large-format photo reproduction for client / gallery)
  - Local artist (artist-licensing reproduction + gallery print)
  - Gift recipient (memorial print + wedding photo + commemorative)
  - Real estate stager (model home + showcase home decor)

typical_industries:
  - hospitality
  - corporate
  - retail
  - nonprofit-education

appears_in_use_cases:
  - environment-refresh
  - sales-center-buildout
  - donor-recognition-wall

size_range:
  smallest: small framed photo print (8"x10" or 11"x14")
  largest: large-format wall mural / hospitality lobby art (60"x60" or larger)
  most_common: 16"x20" / 20"x30" / 24"x36" standard poster + 30"x40" / 30"x60" face-mount

typical_lead_time_band: 3-7 business days standard; 1-2 weeks for face-mount + custom framing
typical_price_band: medium to high

certifications: []

division: lfg

typical_compositions:
  - name: Standard Poster Print (Artist Photo Paper gloss or matte)
    use_context: indoor_permanent
    description: Standard poster-grade print on Artist Photo Paper 230g (gloss item 2063 or matte item 2064). Multi-printer compatible (latex / eco-solvent / UV-curable). Common for residential consumer + small interior designer projects + hospitality decor refresh. Lamination optional but recommended for image protection / fade reduction.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: artist-photo-paper
        role: print_substrate (Gloss 2063 or Matte 2064 per customer aesthetic)
      - id: 3m-8519-laminate
        role: optional_overlaminate (luster)
      - id: 3m-8520-laminate
        role: optional_overlaminate (matte)
    workflows:
      - id: prepress-file-prep
        role: prepress (image resolution verification — 100 DPI minimum at print size per Artist Paper guidelines)
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish (optional)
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

  - name: Face-Mount Acrylic Print (premium gallery / hospitality)
    use_context: indoor_permanent
    description: Premium face-mount print — photographic image mounted to back of clear acrylic (cast preferred for premium edge clarity). Premium gallery + hospitality + corporate lobby aesthetic. Edge-polished acrylic + photo-grade print + mounting hardware (typically stand-off mount for premium look). Common for hotel public area art + corporate lobby + premium residential.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: artist-photo-paper
        role: print_substrate (Gloss 2063 typical for face-mount)
      - id: acrylic-flat-panel
        role: face_mount_substrate (cast acrylic; 1/4" or 3/8" typical for face-mount)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: mount-rigid-to-substrate
        role: mount (face-mount photo to back of acrylic)
      - id: cnc-router-fabricate
        role: fabricate (acrylic edge polish + stand-off hole drilling if specified)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: rigid-sign-install
        role: install (stand-off mounting for premium architectural look)
    fulfillment:
      - id: install-fulfillment-oahu
      - id: will-call-oahu
        role: when customer self-installs
    durability_expectation: long
    complexity: custom
    certifications: []

  - name: ACM-Backed Print (durable / less expensive vs face-mount)
    use_context: indoor_permanent
    description: Print mounted on ACM substrate — more durable than poster + less expensive than face-mount acrylic. Common for hospitality corridor art + corporate office decor + multi-location commercial decor programs. ACM gives rigidity + multi-year service life without acrylic premium pricing.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: artist-photo-paper
        role: print_substrate (Matte 2064 typical for ACM-backed — reduced glare in corridor lighting)
      - id: acm-flat-panel
        role: backing_substrate (3mm ACM)
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: mount-rigid-to-substrate
        role: mount (print to ACM)
      - id: laminate-roll-overlaminate
        role: finish (matte overlaminate optional)
      - id: cnc-router-fabricate
        role: fabricate (cut to size + mounting hardware)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: rigid-sign-install
        role: install
    fulfillment:
      - id: install-fulfillment-oahu
      - id: will-call-oahu
    durability_expectation: long
    complexity: standard
    certifications: []

  - name: Local Artist Reproduction Program (Design Partners / artist licensing)
    use_context: indoor_permanent
    description: Reproduction print program for local artists — HONBLUE prints artist-licensed work on Artist Photo Paper / face-mount acrylic / ACM backing for hospitality decor + retail + residential consumer + gallery. Bridges shop.honblue.com Design Partners program with B2B hospitality / corporate decor sales. Local artist licensing fee + HONBLUE production + customer purchase.
    production_mode: in_house
    outsource_partner:                              # local artist partner per Design Partners agreement
    substrates:
      - id: artist-photo-paper
        role: print_substrate
      - id: acrylic-flat-panel
        role: optional_face_mount
      - id: acm-flat-panel
        role: optional_backing
    workflows:
      - id: prepress-file-prep
        role: prepress
      - id: latex-print-hp-latex
        role: print
      - id: laminate-roll-overlaminate
        role: finish (optional)
      - id: mount-rigid-to-substrate
        role: mount (when face-mount or ACM backing)
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
      - id: rigid-sign-install
        role: install (premium installations)
    fulfillment:
      - id: install-fulfillment-oahu
      - id: will-call-oahu
    durability_expectation: long
    complexity: custom
    certifications: []

# ===== Legal implications =====
legal_implications:
  - artist-licensing-ip-clause                  # Design Partners / artist licensing: licensing agreement governs reproduction rights + revenue split
  - customer-art-ip-indemnification             # Customer-supplied images: IP indemnification required (especially licensed character / sponsorship / professional photography)
  - image-resolution-quality-disclosure         # Minimum 100 DPI at print size per Artist Photo Paper guidelines; lower resolution may pixelate at large size
  - color-tolerance-print-vs-monitor-disclosure # Print color may vary slightly from customer's monitor — calibration + ICC profile + customer approval workflow
  - photo-paper-no-media-warranty-disclosure    # Artist Photo Paper TDS explicitly: "No media warranty is implied"
  - storage-condition-disclosure                # Photo paper 1-year shelf life @ 50% RH; Hawaii climate-controlled storage discipline
  - face-mount-removability-clause              # Face-mount acrylic: print is bonded to acrylic permanently; not removable / not separable
  - framing-customer-responsibility-clause      # Frame selection + framing labor typically customer-side scope unless HONBLUE provides framing service
  - hawaii-humidity-photo-paper-disclosure      # Hawaii humidity above 50% RH may affect photo paper shelf life; storage discipline matters

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Local production turnaround on poster + face-mount + ACM-backed wall art for hospitality refresh
      cycles + residential consumer fast-fulfillment. Mainland PSPs ship completed art + customer
      arranges hanging hardware separately — HONBLUE handles print + face-mount + framing + install
      coordination as integrated scope.
  - axis: vs_local_competitor
    position: |
      Four-tier wall art product range (standard poster / face-mount acrylic / ACM-backed / local
      artist licensing program). Local artist licensing partnership via shop.honblue.com Design
      Partners is a differentiated capability. Multi-substrate composition handles full hospitality
      art refresh cycle from poster-grade to premium gallery face-mount.
  - axis: vs_diy_or_inhouse
    position: |
      Wall art production includes resolution verification + print + face-mount or ACM-backing +
      framing + install hardware + delivery / install coordination. DIY shops typically can't
      deliver the integrated scope; HONBLUE handles all dimensions as one project.
---

# Wall Art / Custom Poster Print

## What it is [industry_standard]

Photographic + fine-art reproduction prints for residential, hospitality, corporate, and interior designer wall art applications. Four product tiers documented:

1. **Standard Poster Print** — Artist Photo Paper 230g (gloss or matte); residential + small project use
2. **Face-Mount Acrylic Print** — photo bonded to back of clear acrylic; premium gallery + hospitality + corporate lobby aesthetic
3. **ACM-Backed Print** — photo mounted on ACM; durable + less expensive than face-mount; hospitality corridor + corporate office decor
4. **Local Artist Reproduction Program** — Design Partners artist licensing; bridges shop.honblue.com Design Partners with B2B hospitality + corporate decor sales

Distinct from `pop-retail` (commercial POP signage) and `wall-graphic` (vinyl wall film).

## Who buys this and why [industry_standard]

- **Interior designer** — hospitality + residential + corporate art selection
- **Hospitality general manager** — hotel + restaurant + resort art programs
- **Residential consumer** — home wall art + family photo prints + travel reproductions
- **Architect** — TI projects with art / decor specification
- **Corporate facilities** — office decor + brand environment + lobby art
- **Photographer** — large-format photo reproduction for client / gallery
- **Local artist** — artist-licensing reproduction + gallery print
- **Real estate stager** — model home + showcase home decor

## Composition decision logic [industry_standard]

**Question 1: Substrate tier?**
- Poster-grade (residential / small project) → Standard Poster Print
- Premium gallery (hotel lobby / corporate lobby) → Face-Mount Acrylic
- Durable commercial (hospitality corridor / corporate office) → ACM-Backed
- Local artist licensing → Local Artist Reproduction Program

**Question 2: Lamination?**
- Recommended for image protection + fade reduction (especially in sun-exposed display)
- Gloss luster (8519) or matte (8520) per customer aesthetic preference

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE photo paper distributor / manufacturer attribution (Artist Photo Paper SME blocker — recurring item from B9)
- HONBLUE eco-solvent print path: TBD
- HONBLUE wall art customer base + sales channel
- HONBLUE Design Partners program structure (artist licensing)
- HONBLUE shop.honblue.com Trade Partners discount + sales process for hospitality / interior designer / corporate buyer

## Hawaii context [honblue_standard]

Hawaii hospitality market is substantial for wall art programs:
- Hotels + resorts refresh public area art on multi-year cycles
- Restaurants + hospitality interiors include curated local art
- Local artist licensing program (Design Partners) is well-aligned with Hawaii tourism + craft-art market
- Hawaii residential consumer market includes wedding + family + travel photo print for personal walls

## Related entries

- Substrates:
  - `artist-photo-paper` — primary print substrate (gloss 2063 + matte 2064)
  - `acrylic-sheet` — face-mount substrate
  - `aluminum-composite-material` — backing substrate
  - `3m-8519-laminate` / `3m-8520-laminate` — optional overlaminate
- Workflows:
  - `prepress-file-prep`, `latex-print-hp-latex`, `laminate-roll-overlaminate`, `mount-rigid-to-substrate`, `cnc-router-fabricate`
- Related products:
  - `wallpaper-b2b` — adjacent wall-covering (different product class)
  - `pop-retail` — adjacent commercial POP (different buyer)
- Related programs:
  - shop.honblue.com Design Partners (local artist licensing — see `_b2c-shopify-mapping.md`)

## Notes and history

Authored 2026-05-29 in P1-4B from B9 artist-photo-paper substrate. Surfaced as standalone product after Henry's audit — no existing product entry covered residential + hospitality + interior designer wall art / poster / fine-art reproduction work.

**Action items:**

1. Stan: confirm Artist Photo Paper distributor + manufacturer attribution (recurring SME blocker)
2. Sales: document wall art customer base (hospitality / interior designer / residential consumer)
3. Marketing: align Design Partners shop.honblue.com program with B2B hospitality / corporate decor sales channel
4. Production: document face-mount acrylic workflow + ACM-backed workflow specifications
                                                                                                                                                                                  