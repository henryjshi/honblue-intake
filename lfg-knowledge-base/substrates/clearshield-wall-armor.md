---
id: clearshield-wall-armor
display_name: ClearShield Wall Armor (Type II certified liquid coating for digitally-printed wall coverings)
manufacturer: ClearShield Coatings (Marabu-related distribution per Wall Armor product info)
substrate_category: laminate
environment: [indoor]
durability_class: long
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from ClearShield Wall Armor Product Info (7.6.17) in HONBLUE's
  `Material Spec Sheets/ClearShield Wall Armor Product Info 7.6.17.pdf`.
  Confidence 9. ClearShield Wall Armor is a LIQUID COATING (not a film overlaminate) applied
  by hand-roller or automated liquid laminator (Marabu StarLam 1600R Roll-to-Roll referenced).
  Distinct from cast / polyester film overlaminates (e.g., 3M 8518 family) by chemistry and
  application method.
  Spec confirmations from the product info sheet:
   - Formulated specifically for digitally-printed wall covering applications
   - Stain, scratch, and abrasion resistance + fire retardancy
   - ASTM F793 Type II Certified Solution for commercial wall applications
   - Type II Certification based on HP Latex Generation I / II / III inks printed on:
     • DreamScape Matte
     • DreamScape Suede
     • KoroGraphics Abaco Beach
   - Compatible inks: latex, eco-solvent, UV-curable
   - Compatible substrates per product info §Compatible Substrates:
     • DreamScape Matte
     • DreamScape Terralon
     • KoroGraphics Abaco Beach
     • PhotoTex
     • UltraFlex Wallscapes Suede
   - Application methods: hand-roller (short-nap, two coats with drying between);
     automated flood coater (StarLam 1600R Roll-to-Roll specifically — Type II Certification
     requires StarLam application); HVLP spray gun (1.3-1.6mm tip, 45-55 psi)
  Categorization note: this is a LIQUID protective coating, not a substrate. Closest fit in
  current substrate_category enum is `laminate` (it functions as the protective layer over
  printed wall covering, analogous to a film overlaminate but applied as liquid).
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B7 NEW from ClearShield Wall Armor Product Info 7.6.17)

aliases:
  - Wall Armor
  - ClearShield
  - ClearShield Wall Armor
  - liquid wall coating
  - Type II liquid coating
  - dry-erase resistant coating
  - stain-resistant wall coating
  - scratch-resistant wall coating
  - fire-retardant wall coating

suitable_use_contexts:
  - indoor_permanent  # commercial wall coverings requiring premium protection
  - pop_retail
  - wayfinding        # public-area wall graphics with high traffic / wear

not_suitable_for:
  - outdoor_permanent
  - outdoor_temporary
  - outdoor_event_short
  - fleet
  - marine_adjacent
  - floor_traffic
  - regulated_ada

typical_workflows:
  - laminate-roll-overlaminate  # applies for the StarLam 1600R Roll-to-Roll path; hand-roller alternative is manual
  # NEW workflow needed: liquid-coating-application (not yet drafted; flag for B10 workflow updates)

typical_finishes:
  - none  # ClearShield Wall Armor IS the finish layer

certifications:
  - class_a_fire   # fire retardancy claimed per product info
  # ASTM F793 Type II Certified Solution — separately formal classification

# Source: ClearShield Wall Armor Product Info 7.6.17
manufacturer_warranty_mainland:
  certification: ASTM F793 Type II Certified (for commercial wall applications)
  certification_basis: HP Latex Gen I/II/III inks on DreamScape Matte / DreamScape Suede / KoroGraphics Abaco Beach
  protection_claims:
    - stain resistance
    - scratch resistance
    - abrasion resistance
    - fire retardancy
  removability: permanent (liquid coating cures in place)

# Compatible substrates — Source: product info §Compatible Substrates
compatible_substrates:
  - DreamScape Matte                    # see commercial-wallcovering aliases
  - DreamScape Terralon                 # see non-woven-wallcovering aliases
  - KoroGraphics Abaco Beach            # Koroseal commercial vinyl variant
  - PhotoTex                            # peel-and-stick wallcovering — see peel-and-stick-wallcovering aliases
  - UltraFlex Wallscapes Suede          # see commercial-wallcovering aliases

# Compatible inks — Source: product info §Applications
compatible_inks:
  - HP Latex Generation I (per Type II certification)
  - HP Latex Generation II
  - HP Latex Generation III
  - eco-solvent inks
  - UV-curable inks

# Application methods — Source: product info §Application Methods
application_methods:
  hand_roller:
    technique: two coats with short-nap roller; allow complete drying between coats
    type_ii_certification: NOT guaranteed — manual application doesn't carry the Type II certification
  automated_liquid_laminator:
    primary_equipment: Marabu StarLam 1600R Roll-to-Roll liquid laminator
    type_ii_certification: REQUIRES StarLam Roll-to-Roll application — Type II certification is dependent on using a StarLam to apply Wall Armor
  hvlp_spray_gun:
    tip_size: 1.3 to 1.6 mm
    psi: 45-55
    type_ii_certification: NOT guaranteed via spray application

typical_widths: []  # liquid; applied to printed wall covering of any width

adhesive_type: liquid coating (not adhesive-backed); cures in place
removability: permanent
preferred_supplier: ClearShield Coatings direct, Marabu distribution channels

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    - 3m-8519-laminate  # cast vinyl overlaminate film — different chemistry; film-based not liquid; for substrates outside Wall Armor's compatible list
substitute_notes: |
  ClearShield Wall Armor is a LIQUID protective coating specifically formulated for digitally-
  printed wall coverings. The Type II certification is specifically tied to the StarLam 1600R
  Roll-to-Roll application method on the documented compatible substrate list.
  Substituting AWAY to a film overlaminate (3M 8519 luster, 3M 8520 matte) is appropriate when:
  - Substrate is NOT in the Wall Armor compatible list (e.g., wall vinyl that's not DreamScape /
    KoroGraphics / PhotoTex / UltraFlex Wallscapes Suede)
  - HONBLUE doesn't have a StarLam Roll-to-Roll laminator (Type II certification voided)
  - Customer prefers film overlam aesthetic over liquid coating
  Substituting AWAY loses the Type II Certified Solution claim.

source_documents:
  - Material Spec Sheets/ClearShield Wall Armor Product Info 7.6.17.pdf

division: lfg

# ===== Legal implications =====
legal_implications:
  - type-ii-certification-application-method-clause  # Type II Certification is dependent on StarLam Roll-to-Roll application; manual/spray methods do NOT carry the certification
  - compatible-substrate-list-clause                 # Wall Armor compatibility is limited to documented substrate list; off-list substitution voids product info claims
  - hp-latex-generation-disclosure                   # Type II Certification basis includes HP Latex Gen I/II/III — other ink systems uncertified
  - fire-retardancy-substantiation-disclosure        # fire retardancy claim per ClearShield product info; specific jurisdictional code compliance verifies per project
  - liquid-coating-cure-time-disclosure              # two-coat manual application requires complete drying between coats; install schedule implication

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: wallcovering
legacy_sku_aliases: []
stocking_status: special_order
---

# ClearShield Wall Armor

## What it is [manufacturer_stated]

Per ClearShield Wall Armor Product Info 7.6.17 (in `Material Spec Sheets/ClearShield Wall Armor Product Info 7.6.17.pdf`), ClearShield Wall Armor is a **liquid protective coating** specifically formulated for digitally-printed wall covering applications. Unlike film overlaminates (cast vinyl, polyester hardcoat), Wall Armor is applied as a liquid by hand-roller, automated flood coater (Marabu StarLam 1600R Roll-to-Roll), or HVLP spray gun.

The defining product claim: **ASTM F793 Type II Certified Solution for commercial wall applications** — providing stain, scratch, and abrasion resistance plus fire retardancy. The Type II certification is specifically based on HP Latex Generation I / II / III inks printed on DreamScape Matte, DreamScape Suede, or KoroGraphics Abaco Beach wall covering, with Wall Armor applied via the StarLam 1600R Roll-to-Roll laminator.

## When to use it [industry_standard]

The right protective coating when ALL of the following apply:

- Customer needs Type II certified commercial wall covering protection
- Substrate is on the compatible list: DreamScape Matte / Terralon / KoroGraphics Abaco Beach / PhotoTex / UltraFlex Wallscapes Suede
- Ink system is latex / eco-solvent / UV-curable
- Customer wants stain + scratch + abrasion resistance + fire retardancy in a single coating
- HONBLUE has access to StarLam 1600R Roll-to-Roll laminator OR customer accepts manual application without Type II certification

## When not to use it [manufacturer_stated]

- **Substrate is off the compatible list** — use film overlaminate (`3m-8519-laminate` etc.) for substrate-agnostic protection
- **Customer requires Type II certification AND HONBLUE doesn't have StarLam Roll-to-Roll** — manual / spray application doesn't carry the Type II certification
- **Outdoor application** — Wall Armor is for indoor commercial wall covering only
- **Solvent inks** — only latex / eco-solvent / UV-curable compatible per product info
- **Floor traffic** — wrong substrate class

## Application methods [manufacturer_stated]

Per product info §Application Methods:

| Method | Technique | Type II Certification |
|---|---|---|
| Manual hand-roller | Two coats with short-nap roller; allow complete drying between coats | NOT carried |
| Automated flood coater | Marabu StarLam 1600R Roll-to-Roll | **REQUIRED for Type II Certification** |
| HVLP spray gun | 1.3-1.6 mm tip, 45-55 psi | NOT carried |

**Critical operational note:** Type II Certification is tied to StarLam Roll-to-Roll application specifically. HONBLUE's equipment inventory determines which application path is operationally viable for Type II claims.

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when finishing operator / Stan reviews.)*

- HONBLUE Marabu StarLam 1600R availability: **CRITICAL TBD** — if HONBLUE doesn't have this equipment, Type II Certification is not achievable; manual / spray methods only
- HONBLUE Wall Armor stocking: TBD (specialty liquid coating; volume by customer demand)
- HONBLUE customer base requesting Type II Certified wall covering protection: TBD
- HONBLUE manual application protocol (drying time between coats; HVLP spray setup) per the product info

## Related entries

- Substrates pair with this for the Wall Armor system:
  - `commercial-wallcovering` — DreamScape Matte / DreamScape Suede / KoroGraphics aliases
  - `non-woven-wallcovering` — DreamScape Terralon alias
  - `peel-and-stick-wallcovering` — PhotoTex alias
- Workflows:
  - `laminate-roll-overlaminate` — closest existing workflow; specific liquid-coating-application workflow not yet drafted (flagged for B10)
- Alternative protective films:
  - `3m-8519-laminate` — cast vinyl luster (film, not liquid; substrate-agnostic)
  - `3m-8991-protection-film` — polyester hardcoat (graffiti-resistant film alternative; different use case)

## Notes and history

Authored 2026-05-29 in B7 from ClearShield Wall Armor Product Info 7.6.17.

**Action items:**

1. Confirm HONBLUE Marabu StarLam 1600R Roll-to-Roll equipment availability — DETERMINES Type II Certification viability.
2. Document HONBLUE customer base for Type II Certified wall covering protection.
3. Draft `liquid-coating-application` workflow if HONBLUE has StarLam OR uses manual / HVLP methods regularly.
4. Document Wall Armor stocking and consumption rate.
