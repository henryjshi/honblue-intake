---
id: event-floor-mat
display_name: Reusable Event / Counter / Display Floor Mat (Jessup Matador 40 mil reverse-print, NO adhesive)
product_type:
  parent: tradeshow_and_event
  subtype: event_floor_mat

# Master / specialization (sub-batch 20 introduction)
master_product: false
specialization_of: 

# Production posture (sub-batch 24)
default_production_mode: in_house
default_outsource_partners: []

# Product intake fields (sub-batch 25)
eligible_substrates:
  - id: jessup-matador-floor-mat
    tier: standard
    use_context: indoor_temporary
    notes: "Jessup Matador 40 mil reverse-print (no adhesive)"
  - id: jessup-texwalk-floor-graphic
    tier: standard
    use_context: indoor_temporary
    notes: "TexWalk no-adhesive fabric roll — alternate to Jessup Matador mat-style; printable + reverse-print"
size_constraints:
  max_unsemmed_in: 60 x roll-length (Jessup Matador roll)
  seaming_required_above: 60_width
  max_practical_in: Multi-mat assembly for large floor coverage
  oversize_handling: Large coverage uses multi-mat layout with edge alignment.

site_survey:
  requirement: never
  conditions: Event-deployed; not site-installed.

customization_scope:
  custom_size: yes
  custom_shape: yes
  custom_finish: no
  custom_substrate: no
  pricing_implication: |
    Mat substrate fixed; reverse-print on customer-supplied design. Custom shape via Zund cut.
source_type: industry_standard
confidence_score: 8
confidence_notes: |
  Authored in P1-4A from the B8 `jessup-matador-floor-mat` substrate entry.
  Previously a composition row inside `floor-graphic`; surfaced as a standalone product
  because the buyer + use case is fundamentally different from adhesive-backed floor graphic
  work — distinct from facility-owner / building-owner permanent floor graphic spec.
  This product class: 40 mil reverse-print standalone mat that lays flat WITHOUT adhesive,
  reusable / re-positionable, ASTM D-2047 PASSED slip rating, white backer option eliminates
  2nd-pass white ink. Different buyer than fixed floor graphic — event producer / tradeshow
  exhibitor / car dealer / restaurant counter / retail rotation customer who values
  re-positionability and zero floor-residue concerns.
  Confidence 8. Substrate ref (jessup-matador-floor-mat) resolves cleanly.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (P1-4A NEW from B8 Jessup Matador substrate)

aliases:
  - event floor mat
  - reusable floor mat
  - repositionable floor mat
  - portable floor mat
  - tradeshow floor mat
  - exhibition floor mat
  - counter mat
  - counter-top mat
  - mouse pad
  - branded mouse pad
  - car dealer floor mat
  - showroom floor mat
  - movie theater counter mat
  - museum floor mat
  - educational facility floor mat
  - no-adhesive floor mat
  - no-glue floor mat
  - Jessup Matador
  - Matador mat
  - 40 mil floor mat
  - reverse-print floor mat
  - reverse print mat
  - heavy gauge floor graphic
  - custom printed mat
  - branded floor graphic mat
  - retail rotation floor mat

typical_use_contexts:
  - indoor_temporary
  - indoor_permanent
  - pop_retail
  - wayfinding
  - floor_traffic

not_suitable_for:
  - outdoor_temporary
  - outdoor_event_short
  - outdoor_permanent
  - fleet
  - marine_adjacent
  - regulated_ada

typical_buyers:
  - Event producer (tradeshow + conference + activation floor branding)
  - Tradeshow exhibitor (booth floor + repositionable booth-floor branding)
  - Car dealership (showroom floor + brand presence)
  - Retail operator (rotating retail floor + event-tied promotional)
  - Restaurant operator (counter mat + branded counter-top mat)
  - Auto parts retailer (service counter mat — Matador documented use case per Jessup)
  - Movie theater operator (counter mat — Jessup documented use case)
  - Sporting venue (counter / merchandiser mat)
  - Museum / educational facility (floor exhibit mat)
  - Sports brand / activation agency (event-tied floor branding)

typical_industries:
  - retail
  - hospitality
  - corporate

appears_in_use_cases:
  - environment-refresh
  - seasonal-retail-refresh

size_range:
  smallest: counter mat (12"x18" mouse pad style)
  largest: full booth floor mat (60"x50' stock roll cut to project)
  most_common: 30"x10' (sample) and 60"x10' to 60"x20' standard event sizes

typical_lead_time_band: 1-3 weeks (substrate stocking + print + cut)
typical_price_band: medium

certifications:
  - astm_slip_resistant   # ASTM D-2047 PASSED per Jessup sell sheet

division: lfg

typical_compositions:
  - name: Standard Tradeshow Booth Floor Mat (Matador fine texture + clear backer)
    use_context: indoor_temporary
    description: Standard tradeshow booth floor mat — 40 mil Matador fine-texture vinyl (item 6511) with optional clear non-slip backer (item 6015) for extra placement security. Reverse-printed (image on back; viewing surface is the protected vinyl face). Lays flat without adhesive — no floor residue concerns at event end. Reusable across multiple event deployments. Most common composition for recurring tradeshow exhibitor customers.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: jessup-matador-floor-mat
        role: standalone_mat (40 mil fine-texture vinyl; reverse-print; clear backer optional)
    workflows:
      - id: prepress-file-prep
        role: prepress (REVERSE-print orientation — image on back side)
      - id: latex-print-hp-latex
        role: print (latex compatible per Jessup spec)
      - id: zund-contour-cut
        role: cut (project geometry)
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
      - astm_slip_resistant

  - name: Counter Mat / Mouse Pad (small format branded mat)
    use_context: indoor_permanent
    description: Branded counter-top mat or mouse pad. Common for auto parts service counters, car dealership service desk, retail point-of-sale counters, restaurant bar / counter, technology booth meeting tables. Small-format (typically 12"x18" or 18"x24"). Matador's slip-resistance ASTM D-2047 + texture hides scratches and wear from repeated handling.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: jessup-matador-floor-mat
        role: substrate (40 mil; can be fine 6511 or coarse 6512 texture per customer aesthetic)
    workflows:
      - id: prepress-file-prep
        role: prepress (REVERSE-print)
      - id: latex-print-hp-latex
        role: print
      - id: zund-contour-cut
        role: cut (custom shapes possible — circular, oval, branded contour)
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
      - astm_slip_resistant

  - name: Car Dealership Showroom Floor Branding (multi-mat coordinated)
    use_context: indoor_permanent
    description: Multi-mat coordinated showroom floor branding for car dealerships. Brand presence on showroom floor + customer-area floor + service department. Reusable across showroom rotations + brand campaign refreshes. Coarse-texture variant (6512) preferred for higher-traffic areas. White backer (6025) eliminates 2nd-pass white ink for crisp print quality.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: jessup-matador-floor-mat
        role: substrate (40 mil coarse-texture 6512 + white backer 6025 for premium print)
    workflows:
      - id: prepress-file-prep
        role: prepress (coordinated panel layout for multi-mat program)
      - id: latex-print-hp-latex
        role: print
      - id: zund-contour-cut
        role: cut
    labor:
      - id: prepress-labor
        role: prepress
      - id: finishing-labor
        role: finishing
    fulfillment:
      - id: install-fulfillment-oahu
        role: customer-facing delivery / placement coordination
      - id: will-call-oahu
        role: when customer self-deploys
    durability_expectation: long
    complexity: standard
    certifications:
      - astm_slip_resistant

# ===== Legal implications =====
  - name: TexWalk Fabric Floor Mat (no-adhesive, printable)
    use_context: indoor_temporary
    description: Custom-printed fabric floor mat using Jessup TexWalk no-adhesive media. Alternative to Jessup Matador mat-style — TexWalk is a printable fabric roll cut to mat size; Matador is a pre-made mat product. Reverse-print discipline. Reusable for multi-event programs.
    production_mode: in_house
    outsource_partner:
    substrates:
      - id: jessup-texwalk-floor-graphic
        role: print_substrate
    workflows:
      - id: prepress-file-prep
        role: prepress (reverse-print)
      - id: latex-print-hp-latex
        role: print
      - id: zund-contour-cut
        role: cut (mat sizing)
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

legal_implications:
  - astm-d-2047-slip-rating-disclosure          # ASTM D-2047 PASS US slip-resistance standard for floor surface materials
  - no-adhesive-mat-positioning-disclosure      # Mat lays flat by gauge weight; under aggressive traffic mat may shift — verify customer placement expectations
  - reverse-print-protection-disclosure         # Reverse-print protects image from wear; print-side-up application defeats the design
  - reusable-repositionable-warranty-clause     # Mat positioned as reusable; Jessup warranty terms per project
  - white-ink-backer-elimination-disclosure     # White backer (6025) eliminates 2nd-pass white ink for cost / production benefit; specify at order
  - high-shear-traffic-mat-shift-clause         # High-shear floor traffic (cart wheels, industrial use) may cause mat to shift; customer expectation for placement
  - texture-customer-aesthetic-clause           # Fine (6511) vs coarse (6512) texture customer aesthetic; sample provided when feasible
  - indoor-use-only-disclosure                  # Not for outdoor placement

# ===== Value propositions =====
value_props:
  - axis: vs_mainland_psp
    position: |
      Local production turnaround on Matador stocking + reverse-print workflow. Reusable mat product
      is well-aligned with Hawaii event venue rotation cycle, tourist retail seasonal promotions, and
      car dealer brand campaign refreshes. Mainland PSPs typically ship completed mats; HONBLUE
      handles print + cut + delivery locally.
  - axis: vs_local_competitor
    position: |
      Unique no-adhesive floor mat product class. Three-tier event floor mat range (standard tradeshow
      booth / counter mat / car dealer showroom multi-mat) covers full reusable floor branding spectrum.
      White backer (item 6025) eliminates 2nd-pass white ink — production workflow advantage.
  - axis: vs_diy_or_inhouse
    position: |
      40 mil reverse-print workflow with REVERSE orientation discipline + 2nd-pass white-ink elimination
      via white backer is specialty production. DIY / shops without reverse-print experience typically
      get orientation wrong on first attempt. HONBLUE handles design + reverse-print + cut + delivery
      as integrated scope.
---

# Reusable Event / Counter / Display Floor Mat

## What it is [industry_standard]

40 mil REVERSE-PRINT standalone floor mat / counter mat using Jessup Matador substrate. **LAYS FLAT without adhesive** — gauge weight holds in place. ASTM D-2047 PASSED slip rating. REUSABLE / RE-POSITIONABLE — moveable across applications. Distinct product class from adhesive-backed floor graphic (which is permanent installation per location).

Two texture options (fine 6511 / coarse 6512) + three backer options (none / clear 6015 / white 6025). White backer eliminates 2nd-pass white ink for crisp print quality on dark substrates.

## Who buys this and why [industry_standard]

- **Event producer / tradeshow exhibitor** — booth floor branding that rotates with each event
- **Car dealership** — showroom + service area brand presence; brand-refresh-friendly
- **Auto parts retail** — service counter mats (Jessup documented use case)
- **Movie theater** — counter mats (Jessup documented use case)
- **Restaurant** — counter / bar mats + branded mouse pad style mats
- **Retail rotation** — event-tied promotional floor mats
- **Sports venue / sporting brand** — event-tied floor branding
- **Museum / educational facility** — floor exhibit mat
- **Technology brand** — booth + activation event floor presence

## When to use it vs adhesive floor graphic

| If... | Use... |
|---|---|
| Reusable / moveable / event rotation | This product (`event-floor-mat`) |
| Permanent fixed-position floor graphic | `floor-graphic` (3M MCS / Drytac / Legacy paths) |
| Indoor short-to-medium term | This product OR `floor-graphic` |
| Outdoor | `floor-graphic` (Drytac outdoor-capable) — NOT this product (indoor only) |
| Customer wants no floor residue | This product (no adhesive) |
| Floor surface can take adhesive permanently | `floor-graphic` |

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE Matador texture stocking (fine 6511 / coarse 6512 / sample-roll widths): TBD
- HONBLUE backer stocking (clear 6015 / white 6025) + bundle pricing: TBD
- HONBLUE reverse-print workflow on HP Latex L360 — orientation discipline + Caldera profile: TBD
- Customer base for reusable floor mat product (event venues? car dealers? retail rotation?): TBD
- Zünd custom mat shapes capability: TBD

## Hawaii context [honblue_standard]

Reusable / re-positionable product is well-aligned with:
- Hawaii event venue rotation cycle (Hawaii Convention Center + hotel ballrooms + Hawaii corporate event circuit)
- Tourist retail seasonal promotions (Waikiki retail rotates with tourist season + brand activations)
- Car dealership brand campaign refresh cycles

## Related entries

- Substrate:
  - `jessup-matador-floor-mat` — the unique 40 mil reverse-print standalone mat substrate
- Workflows:
  - `prepress-file-prep` (REVERSE-print orientation discipline)
  - `latex-print-hp-latex`
  - `zund-contour-cut`
  - Reverse-print workflow NOT YET DRAFTED (flagged for P4)
- Related products:
  - `floor-graphic` — adjacent floor signage (adhesive-backed)
  - `tradeshow-display` — adjacent event signage
  - `pop-retail` — adjacent retail rotation signage

## Notes and history

Authored 2026-05-29 in P1-4A from B8 jessup-matador-floor-mat substrate. Surfaced as standalone product after Henry's audit — buyer + intake materially different from facility-owner permanent floor graphic work.

**Action items:**

1. Stan: confirm Matador texture + backer stocking + bundle pricing
2. Finishing Operator: document reverse-print workflow + Caldera profile + white-backer 2nd-pass elimination
3. Sales: document customer-segment intake (event vs car dealer vs counter mat vs retail rotation)
4. Marketing: position as reusable / no-residue alternative to adhesive floor graphic
