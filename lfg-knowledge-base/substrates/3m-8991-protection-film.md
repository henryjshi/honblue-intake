---
id: 3m-8991-protection-film
display_name: 3M Scotchgard Graphic and Surface Protection Films — 8991 / 8991R / 8993 (anti-graffiti, anti-stain polyester overlaminates)
manufacturer: 3M
substrate_category: laminate
environment: [indoor, outdoor, fleet]
durability_class: long
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from 3M Product Bulletin 8991/8991R/8993, Release A (August 2015), in HONBLUE's
  `Material Spec Sheets/3M 8993.pdf` (the August 2015 combined bulletin) plus the earlier
  standalone 3M Product & Instruction Bulletin 8991, Release E (October 2009) in
  `Material Spec Sheets/3M 8991.pdf`, plus SDS in `3M 8624 SDS.pdf` (mislabeled file — verify).
  Confidence 9. Joint bulletin covers three related polyester overlaminate variants:
   - 8991: permanent, 4-mil hardcoat anti-graffiti / anti-stain / anti-abrasion
   - 8991R: removable (without heat from many surfaces), same 4-mil hardcoat
   - 8993: permanent, thinner 1-mil clear, longer outdoor unwarranted life (5 yr vs. 3 yr)
  All three are clear polyester, easy to clean, graffiti resistant.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B2 NEW from 3M Product Bulletin 8991/8991R/8993 Release A August 2015 + standalone 8991 Release E October 2009)

aliases:
  - 8991
  - 8991R
  - 8993
  - 3M 8991
  - 3M Scotchgard protection
  - Scotchgard Graphic Protection
  - anti-graffiti overlaminate
  - graffiti-resistant overlaminate
  - polyester overlaminate
  - hardcoat overlaminate
  - vandal-resistant film

suitable_use_contexts:
  - fleet
  - outdoor_permanent
  - outdoor_temporary
  - indoor_permanent
  # 8991R only: glass (general protection)

not_suitable_for:
  - floor_traffic
  - marine_adjacent  # not specifically rated; bulletin focuses on smooth surfaces
  - regulated_ada

typical_workflows:
  - laminate-roll-overlaminate

typical_finishes:
  - none  # 8991/8991R/8993 ARE finish layers

certifications:
  - 3m_mcs  # MCS-eligible when paired with compatible base films per the matrix in `_references/3m-mcs-hp-latex-components` (8991 listed in Component 3 / R2000 Plus matrix)

# Source: 3M Product Bulletin 8991/8991R/8993 Release A (August 2015)
manufacturer_warranty_mainland:
  8991_8991r_expected_performance_life_vertical_outdoor: 3 years (unwarranted)
  8993_expected_performance_life_vertical_outdoor: 5 years (unwarranted)
  mcs_warranty_when_paired_with_mcs_base_film: per MCS Warranty Matrix; see _references/3m-mcs-hp-latex-components — 8991/8993 appears in Component 1 (HP 831/871) "Good" and Component 3 (R2000 Plus 872/882/886) "Good" protection tier columns
  removability_8991: permanent
  removability_8991r: removable without heat from many surfaces; removal NOT warranted
  removability_8993: permanent

# Physical characteristics — Source: PB 8991/8991R/8993 Release A §Performance Characteristics
physical_characteristics:
  material: transparent polyester (extruded — NOT cast)
  gloss: high gloss
  variants:
    - variant_id: 8991
      thickness_without_adhesive: 4 mil (0.10 mm)
      thickness_with_adhesive: 5.3-5.7 mil (0.13-0.14 mm)
      adhesive: permanent, pressure-sensitive, clear
      liner: polycoated paper
      removability: permanent
      hardcoat: yes — extra thickness and special hardcoat for substrate / surface protection from stains, abrasion, gouges, UV light, graffiti
    - variant_id: 8991R
      thickness_without_adhesive: 4 mil (0.10 mm)
      thickness_with_adhesive: 5.3-5.7 mil (0.13-0.14 mm)
      adhesive: removable, pressure-sensitive, clear
      liner: polycoated paper
      removability: removable without heat from many surfaces (removal not warranted)
      hardcoat: yes — same hardcoat as 8991
      special_use: may be used on glass for general protection
    - variant_id: 8993
      thickness: 1 mil  # NOTE — much thinner than 8991 / 8991R
      adhesive: permanent, pressure-sensitive, clear
      liner: kraft paper
      removability: permanent
      hardcoat: implied by family positioning; less aggressive than 8991/8991R per relative thickness
  lamination_temperature: 60-100°F (15-38°C)
  applied_shrinkage: 5 mil (0.13 mm)

application:
  approved_base_films: most smooth graphic films (solid color or imaged), without a clear coat applied
  approved_surfaces:
    - plastics
    - painted metals
    - countertop laminate or laminated wallboard
  surface_recommendation: flat, smooth, untextured; simple curves only
  primary_use_cases:
    - graphic or substrate protection on smooth, flat or simple curved surfaces
    - interior or exterior graphics and signs
    - commercial vehicle or fleet graphics and emblems
    - substrate and surface protection
    - 8991 and 8991R only: windows and glass general protection
    - 8991 and 8993 only: labels for fleet/vehicle/transit (per Release A)

# Limitations — Source: PB Release E §Limitations of End Uses
not_recommended_for:
  - cut film graphics (may show entrapped air under the protection film)
  - banners or other flexible substrates
  - painted or unpainted gypsum wall board
  - painted surfaces with poor paint-to-substrate adhesion, or uncured paint
  - graphics printed with solvent-based inks including solvent-based piezo inkjet inks
  - substrates that outgas (polycarbonates, fiberglass, fresh paint — see IB 5.1 outgassing test)
  - porous or unsealed surfaces such as concrete
  - vandalism or excessive product abuse (cutting, gouging — substrate damage)
  - application over rivets (rivets must be cut around)
  - 8991 permanent where removability may be needed (use 8991R)
  - 8991R where removability is needed FROM printed or unprinted graphic film (it will not remove cleanly)
  - gasoline vapors or spills if allowed to penetrate edges
  - automotive OEM applications (contact 3M Automotive Division 1-800-328-1684)

typical_widths:
  - 48in
  - 54in
  # verify with supplier

adhesive_type: clear pressure-sensitive (variant-dependent — 8991/8993 permanent, 8991R removable)
removability: variant-dependent (see physical_characteristics block)
preferred_supplier: Fellers, Grimco, Sonoma Graphics

substitute_substrates:
  direct_equivalent: []
  # No direct equivalent — Scotchgard polyester hardcoat overlaminate family is 3M-proprietary
  acceptable_substitute:
    - 3m-8518-laminate  # gloss cast overlaminate — DOWNGRADE: loses graffiti/abrasion resistance but standard MCS-compatible alternative
    - 3m-8519-laminate  # luster cast overlaminate — DOWNGRADE: same
substitute_notes: |
  8991/8991R/8993 occupy a specific tier: hardcoat polyester protection where standard cast
  vinyl overlaminates (8518/8519/8520) are inadequate due to graffiti / abrasion / vandalism /
  UV exposure. Substituting AWAY to a standard cast overlaminate loses the graffiti resistance,
  superior abrasion resistance, and the easy-clean hardcoat surface.
  Substitution decision logic:
  - Public-facing fleet / signage / transit where vandalism is real risk: 8991 (permanent) or
    8993 (permanent, thinner, longer outdoor life) are the right picks
  - Need for clean removal at end of program: 8991R is the only option in this family
  - Cost-sensitive job where graffiti resistance isn't required: standard 8518/8519/8520 cast
    overlam is appropriate
  - 8991R on glass (general protection — bulletin §Product Features): no direct substitute

# Source documents
source_documents:
  - Material Spec Sheets/3M 8993.pdf  # Product Bulletin 8991/8991R/8993, Release A, August 2015 (joint)
  - Material Spec Sheets/3M 8991.pdf  # Product & Instruction Bulletin 8991, Release E, October 2009 (standalone)

division: lfg

# ===== Legal implications =====
legal_implications:
  - mcs-eligibility-disclosure
  - mcs-substitution-disclosure
  - graffiti-resistance-not-vandalism-warranty   # bulletin §Limitations: vandalism / excessive abuse not covered
  - removability-not-warranted-disclosure        # 8991R: "Removable without heat from many surfaces; removal not warranted"
  - solvent-ink-incompatibility-disclosure       # NOT for graphics printed with solvent-based inks
  - outgassing-substrate-disclosure              # NOT for polycarbonates, fiberglass, fresh paint without IB 5.1 outgassing test
  - rivet-cut-around-requirement                 # NOT for application over rivets

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: laminate_overlaminate
legacy_sku_aliases: []
stocking_status: not_carried_verify_with_sme
---

# 3M Scotchgard Graphic and Surface Protection Films — 8991 / 8991R / 8993

## What it is [manufacturer_stated]

Per 3M Product Bulletin 8991/8991R/8993, Release A (August 2015, in `Material Spec Sheets/3M 8993.pdf`), and the standalone Product & Instruction Bulletin 8991, Release E (October 2009, in `Material Spec Sheets/3M 8991.pdf`), this family is 3M's premium hardcoat polyester overlaminate line designed for substrate and surface protection — resistant to stains, graffiti, abrasion, gouging, and UV light, plus easier to clean than traditional overlaminates. Three variants in the family:

- **8991** — permanent, 4-mil polyester with hardcoat (5.3-5.7 mil with adhesive); 3-year vertical outdoor unwarranted
- **8991R** — removable variant of 8991; same 4-mil hardcoat polyester construction; removable without heat from many surfaces (removal not warranted); 3-year vertical outdoor unwarranted; **may be used on glass for general protection**
- **8993** — permanent, 1-mil thinner polyester; 5-year vertical outdoor unwarranted (longer than 8991/8991R)

All three are transparent polyester, high gloss, with pressure-sensitive clear adhesive. The hardcoat formulation is what distinguishes the family from standard cast vinyl overlaminates — providing the graffiti / stain / abrasion resistance and easy-clean surface.

## When to use it [industry_standard]

The right overlaminate when ALL of the following apply:

- Customer environment includes graffiti / vandalism / abuse risk (public-facing fleet, transit, urban signage)
- Surface requires UV protection beyond standard cast overlaminate (long-exposure outdoor signage)
- Substrate or graphic needs easy-clean surface (high-touch public installations)
- Base film is smooth (3M graphic film without clear coat applied), painted metal, plastic, countertop laminate, or laminated wallboard

Common use cases per bulletin §Recommended Types of Graphics and End Uses:

- Public-facing commercial vehicle / fleet graphics where vandalism is a risk
- Urban transit graphics (bus, rail) requiring graffiti resistance
- Interior and exterior signs in vandalism-prone areas
- Substrate / surface protection on countertops, painted walls, signage panels
- Labels for fleet / vehicle / transit (per Release A — applies to 8991 and 8993)
- 8991R specifically: glass general protection (windows, partitions)

## When not to use it [manufacturer_stated]

Per bulletin §Limitations of End Uses — NOT recommended for:

- **Cut film graphics** — may show entrapped air under the protection film
- **Banners or other flexible substrates** — wrong substrate class
- **Painted or unpainted gypsum wall board** — adhesion / damage issues
- **Painted surfaces with poor paint adhesion, or uncured paint** — substrate failure risk
- **Graphics printed with solvent-based inks** including solvent-based piezo inkjet inks (latex, UV, dye-sub OK)
- **Outgassing substrates** — polycarbonates, fiberglass, fresh paint (run IB 5.1 outgassing test first)
- **Porous / unsealed surfaces** — concrete, masonry without sealer
- **Vandalism resistance beyond ordinary abuse** — cutting, gouging, intentional substrate damage NOT covered
- **Application over rivets** — rivets must be cut around
- **Gasoline vapor / spill exposure** if allowed to penetrate the graphic edges
- **Automotive OEM applications** — contact 3M Automotive Division 1-800-328-1684 for alternatives

Variant-specific exclusions:

- Use 8991R (NOT 8991) when removability is needed
- Use 8991 (NOT 8991R) where the protection film must NOT be removable from the underlying graphic film — 8991R will not remove cleanly from printed or unprinted graphic film

## Variant selection logic [industry_standard]

| Need | Pick |
|---|---|
| Permanent installation, maximum graffiti / abuse protection | **8991** |
| Removable installation (clean removal from non-graphic substrate at end of campaign) | **8991R** |
| Long outdoor life with thinner profile (lower thickness profile, longer outdoor life) | **8993** |
| Glass general protection (not bonded to a graphic) | **8991R** (only variant explicitly approved for glass) |
| Public-facing transit / fleet with 5+ year exposure | **8993** (5-year outdoor unwarranted vs. 3-year for 8991/8991R) |

## Manufacturer specifications [manufacturer_stated]

See frontmatter `physical_characteristics` block for variant-by-variant detail. Key points:

- **All three are transparent EXTRUDED polyester** — NOT cast vinyl (this is a fundamentally different film chemistry from 8518/8519/8520 cast overlaminates)
- **8991 / 8991R:** 4-mil polyester with hardcoat; 5.3-5.7 mil with adhesive; polycoated liner
- **8993:** 1-mil polyester (much thinner); permanent; kraft paper liner
- Lamination temperature 60-100°F (15-38°C)
- Applied shrinkage: 5 mil (0.13 mm)
- High gloss finish (the polyester construction is inherently glossy; matte / luster variants do not exist in this hardcoat family — for non-gloss protection, fall back to cast 8520 matte)

## Industry-standard usage [industry_standard]

8991 family is the industry-standard 3M solution for protection-overlaminate applications. The hardcoat polyester construction delivers properties that cast vinyl overlaminates cannot:

- **Graffiti removal** — most paint marker and spray paint can be cleaned from the hardcoat surface without damage
- **Stain resistance** — coffee, food, dirt come off with standard cleaning
- **Abrasion resistance** — touch / scuff resistance superior to cast vinyl
- **UV protection** — hardcoat blocks more UV than standard cast overlaminates, extending unprinted film life
- **Easy clean** — substantially easier maintenance than cast overlaminates

Per the 3M MCS Warranty Matrix (see `_references/3m-mcs-hp-latex-components`), 8991 / 8993 appear in Component 1 (HP 831/871) and Component 3 (R2000 Plus 872/882/886) protection tier columns when paired with MCS-eligible base films like IJ180, IJ680, IJ8150.

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when finishing operator / Stan reviews.)*

- HONBLUE stocking of 8991 / 8991R / 8993: TBD (specialty product likely lower-volume than cast overlam family)
- HONBLUE typical use cases: TBD (Hawaii transit, public-facing fleet, urban signage with vandalism risk)
- HONBLUE customer-side cost-benefit education for 8991 vs. 8518/8519: TBD

## Hawaii field reality [honblue_standard]

Hawaii's environmental conditions favor 8993's longer outdoor life (5-year unwarranted) for premium outdoor work — the additional UV resistance over cast overlams is meaningful in tropical conditions. Salt-air does not appear as a specific bulletin concern, but PLACEHOLDER pending HONBLUE field data on coastal exposure performance.

## Related entries

- Companion cast overlaminates (different chemistry — vinyl vs. polyester):
  - `3m-8518-laminate`, `3m-8519-laminate`, `3m-8520-laminate`
- Base films that pair with this family:
  - `3m-ij180cv3`, `3m-ij40`, `3m-ij8150-clearview`, `3m-ij180mc-10ur`
- Reference documents:
  - `3m-mcs-warranty-bulletin`
  - `3m-mcs-hp-latex-components`
  - `3m-laminates-overview` (GP-1)

## Notes and history

Authored 2026-05-29 in B2 from the August 2015 joint Product Bulletin (8991/8991R/8993 Release A) and the older standalone October 2009 bulletin (8991 Release E). Both bulletins present in HONBLUE's folder — the older standalone has more detailed §Limitations of End Uses content, while the newer joint bulletin has the consolidated variant comparison.

**Action items:**

1. Confirm HONBLUE stocking of 8991 / 8991R / 8993 with Stan.
2. Document HONBLUE Hawaii transit / public-facing fleet customer base for graffiti-resistance positioning.
3. Author customer-facing comparison document: hardcoat polyester (8991 family) vs. cast vinyl (8518/8519/8520) — cost, durability, cleanability, removability trade-offs.
4. Verify 8991R-on-glass general protection capability is a HONBLUE service offering or a customer-direct application.
