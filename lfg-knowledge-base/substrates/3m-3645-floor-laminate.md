---
id: 3m-3645-floor-laminate
display_name: 3M Scotchcal Luster Overlaminate 3645 (UL-classified slip-resistant indoor floor laminate)
manufacturer: 3M
substrate_category: laminate
environment: [indoor]
durability_class: short
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from 3M Product Bulletin 3645/3647 Release A (August 2015) in HONBLUE's
  `Material Spec Sheets/3M 3645 3647 Product Bulletin.pdf`, plus the older standalone 3M
  Product Bulletin 3645 UK Release B (November 2007) in `Material Spec Sheets/3M 3645_Scotchcal Floor Overlam.pdf`.
  Confidence raised from 7 → 9.
  The 2007 UK bulletin documents UL ® classification (4R14) "Floor Coating and Finishing Material
  Classified by Underwriters Laboratories Inc as to Slip Resistance Only", plus BS 7976-2:2002
  TRRL/4S slider skid readings (dry: 118, wet: 25) on the 3645 surface.
  Phase 1A naming reference to "UL410" is corrected here — the UL designation per the 2007
  bulletin is "UL ® 4R14" (file number for slip-resistance classification).
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B2 rewrite from 3M Product Bulletin 3645/3647 Release A + standalone 3645 UK-B)

suitable_use_contexts:
  - floor_traffic
  - indoor_temporary
  - indoor_permanent

not_suitable_for:
  - outdoor_event_short
  - outdoor_temporary
  - outdoor_permanent
  - fleet
  - marine_adjacent
  - wayfinding (use wall-graphic compositions for wall wayfinding; this is floor-specific)

typical_workflows:
  - laminate-roll-overlaminate

typical_finishes:
  - none (3645 IS the finish layer)

certifications:
  - 3m_mcs
  - astm_slip_resistant
  - ul_listed   # UL ® 4R14 Floor Coating and Finishing Material Classified to Slip Resistance Only

# Source: 3M Product Bulletin 3645/3647 Release A (August 2015) + standalone 3645 UK-B (November 2007)
manufacturer_warranty_mainland:
  expected_performance_life_vertical_outdoor: 1 year (unwarranted; per 3645/3647 Release A §Recommended Types of Graphics and End Uses)
  indoor_floor_warranty_with_series_162: 6 months to 1 year per standalone 3645 UK-B (foot-traffic experience; warranted graphic when paired with 162 / IJ162-10 / RG162-10)
  indoor_floor_with_ij40c: not explicitly in 3645/3647 PB Release A — 3M 40C Product Bulletin Revision D Feb 2016 lists 3645 as compatible overlam; verify warranty matrix entry with 3M rep
  removability: permanent

# Physical characteristics — Source: 3645/3647 PB Release A §Performance Characteristics
physical_characteristics:
  material: vinyl, calendered
  thickness: "8 mils (note: 3647 matte sibling is 19 mils — much thicker)"
  finish: luster
  liner: kraft paper
  lamination_temperature_range: 50-100°F (10-38°C)
  in_use_temperature_range: -65 to +225°F (-54 to +107°C)
  chemical_resistance:
    - mild alkalis
    - mild acids
    - salt
    - water (excellent; not immersion)
    - occasional fuel spills
  flammability_astm_e84: reports available per bulletin via 3Mgraphics.com/warranties; call 3M 1-800-328-3908

# UL slip-resistance — Source: standalone 3645 UK-B
slip_resistance:
  ul_classification: UL ® 4R14 - Floor Coating and Finishing Material Classified by Underwriters Laboratories Inc as to Slip Resistance Only
  bs_7976_2_2002_trrl_4s_slider:
    dry_surface_skid_reading: 118
    wet_surface_skid_reading: 25
  tensile_strength_minimum: 2.0 kg/cm
  dimensional_stability: 0.4 mm

# Application — Source: standalone 3645 UK-B
application:
  suitable_application_surface: flat surfaces only
  application_temperature_range: 10-38°C (50-100°F)
  recommended_substrates_when_paired_with_series_162: |
    Sealed smooth floor surfaces: waxed vinyl, sealed concrete, marble, terrazzo,
    ceramic, finished wood floors

typical_widths:
  - 54in (1372mm) — standard width
  - verify additional widths per supplier

adhesive_type: permanent, pressure-sensitive, clear
removability: permanent (not designed for removal; floor graphic is replaced at end of life)
preferred_supplier: Fellers, Grimco, Sonoma Graphics

substitute_substrates:
  direct_equivalent:
    - 3m-3647-matte-floor-laminate (companion matte variant; same UL classification, same warranty path)
  acceptable_substitute:
    - 3m-8509-skid-resistant (different 3M floor laminate; verify warranty matrix entry)
  emergency_substitute: []
  # generic-floor-laminate-uncertified — non-UL-rated; should NOT be used in regulated environments
substitute_notes: |
  3645 is part of a small 3M family of UL-classified floor-graphic overlaminates. The
  companion matte 3647 is the direct alternative when matte finish is preferred over luster
  — though per 3645/3647 PB Release A, 3647 is positioned for SIDEWALK SIGNS specifically
  (19-mil heavy matte), not indoor floor graphics.
  Substituting AWAY from UL-classified floor laminate to a non-rated laminate is NOT
  acceptable for floor traffic — the slip-resistance certification is what makes the floor
  graphic safe and code-compliant for foot traffic.
  Outdoor floor graphics: 3645 is INDOOR ONLY. For exterior pedestrian (sidewalk) graphics
  use 3647 + 3662-10 (Scotchprint Pavement Graphics — see `3m-3662`).

# Source documents
source_documents:
  - Material Spec Sheets/3M 3645 3647 Product Bulletin.pdf  # Joint PB, Release A, August 2015
  - Material Spec Sheets/3M 3645_Scotchcal Floor Overlam.pdf  # Standalone PB 3645, UK Release B, November 2007

division: lfg

# ===== Legal implications =====
legal_implications:
  - astm-slip-resistance-floor-clause       # 3645 is UL-classified for slip resistance; pairing changes the slip rating
  - ul-classification-required-for-floor   # floor graphics in regulated environments MUST use UL-classified overlam
  - one-year-service-life-disclosure       # floor-traffic service life is 1 year; customer expectation-setting
  - indoor-only-disclosure                 # 3645 is INDOOR ONLY; exterior pedestrian uses 3647 + 3662-10
  - mcs-substitution-disclosure

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: laminate_overlaminate
legacy_sku_aliases:
  - JET1220
stocking_status: stocked
---

# 3M Scotchcal Luster Overlaminate 3645

## What it is [manufacturer_stated]

Per 3M Product Bulletin 3645/3647 Release A (August 2015, in `Material Spec Sheets/3M 3645 3647 Product Bulletin.pdf`), and the older standalone 3M Product Bulletin 3645 UK Release B (November 2007, in `Material Spec Sheets/3M 3645_Scotchcal Floor Overlam.pdf`), 3M Scotchcal Luster Overlaminate 3645 is an 8-mil calendered vinyl overlaminate engineered specifically for indoor floor graphics. The product provides slip and scuff resistance per the joint Release A bulletin; the older UK-B bulletin documents UL ® 4R14 classification "Floor Coating and Finishing Material Classified by Underwriters Laboratories Inc as to Slip Resistance Only" and BS 7976-2:2002 TRRL/4S slider skid readings (dry: 118, wet: 25).

The product is part of a small 3M family of UL-classified floor-graphic overlaminates: 3645 (luster, 8 mils, for floor and some vertical) and 3647 (matte, 19 mils, for sidewalk signs). Both 1-year indoor unwarranted vertical service life per the Release A bulletin — floor graphics under foot traffic wear faster than wall or fleet graphics, and the 1-year rating reflects realistic horizontal-surface degradation.

## When to use it [industry_standard]

The right overlaminate when ALL of the following apply:

- The installation is on a floor (horizontal surface; foot traffic expected)
- The installation is indoor
- Slip-resistance certification is required (regulated environments) OR is the responsible choice (any commercial environment with public foot traffic)
- Service life expectation is up to 1 year (longer-duration floor graphics typically need replacement at the 12-month mark)

Common use cases:

- **Retail floor graphics**: aisle directional, promotional callouts, brand graphics
- **Restaurant floor graphics**: brand-environment graphics, hours-of-operation, directional signage
- **Hospitality floor graphics**: hotel lobbies, conference centers, casino floors
- **Event venue floor graphics**: tradeshow booth floor graphics, conference floor wayfinding
- **Corporate office floor graphics**: brand environment, wayfinding to specific areas
- **Educational facility floor graphics**: school identification, sports court branding indoors
- **Healthcare facility floor graphics**: wayfinding strips, directional callouts

## When not to use it [industry_standard]

- **Outdoor applications**: 3645 is indoor-rated only; outdoor UV and weather rapidly degrade the laminate
- **Wall, ceiling, or vertical surfaces**: use standard 3M cast overlaminates (8518/8519/8520) instead; 3645 is over-engineered for vertical use
- **Multi-year service life expectation**: floor graphics under foot traffic wear out at the 12-month mark; if customer wants longer service life, plan for annual replacement
- **Vehicle, marine, or fleet applications**: wrong substrate class entirely
- **Permanent decorative-only installations on floors with no foot traffic**: less-expensive standard cast laminate may be adequate; 3645's slip resistance is wasted on no-traffic surfaces

## Manufacturer specifications [manufacturer_stated]

From 3M Product Bulletin 3645/3647 (revision letter and date not extracted from search snippets; verify with 3M rep):

- **Construction**: 8-mil cast PVC overlaminate
- **Finish**: luster (3645 specifically); matte variant 3647 available separately
- **Color**: clear
- **Adhesive**: clear, pressure-sensitive, permanent
- **UL classification**: UL classified for slip resistance on interior floors
- **Expected Performance Life**: 1 year indoor horizontal traffic (unwarranted reference per the bulletin)
- **Companion product slip-resistance test data** (3647 matte): ASTM E303 — dry surface BPN = 95, wet surface BPN = 40
- **Skid, scuff, and abrasion resistance**: yes (per bulletin claims)
- **Maintenance**: can be cleaned, scrubbed, and waxed during routine floor maintenance
- **MCS Warranty eligibility**: yes, when paired with approved 3M base film (typically IJ40 series with `floor_traffic` use_context) and approved ink/printer

References: 3M Product Bulletin 3645/3647 (URL: multimedia.3m.com/mws/media/1098952O/scotchcal-luster-overlaminate-3645-and-matte-overlaminate-3647.pdf — fetch blocked); verified via Signwarehouse, BCI Imaging Supplies, Slipstream247, KG Supplies, Trim USA, Tekra, Gregory, and 3M Lebanon product pages.

## Industry-standard usage [industry_standard]

The LFG-industry consensus for indoor floor graphic production:

1. **Print on MCS-approved press with MCS-approved ink** — HP Latex or Canon UVgel on 3M IJ40 series (typically IJ40C-10 with Comply adhesive for easier installation on floor surfaces)
2. **Laminate with 3645 luster (or 3647 matte) per customer aesthetic preference** — the laminate provides the slip-resistance certification AND the wear surface
3. **Allow outgassing dwell time** per substrate and laminate bulletins
4. **Install on cleaned, prepped floor surface** — surface prep is critical for floor graphics because foot traffic stresses the adhesive bond more aggressively than wall installations
5. **Customer education on care and replacement cycle** — floor graphics are 1-year products; routine cleaning maintains them; replacement at 12 months is the expected cycle

The composition (IJ40 + 3645) is the industry-standard floor graphic recipe across most LFG shops in the US.

## HONBLUE production notes [honblue_standard]

*(SME-review layer — populated when finishing operator / Stan reviews.)*

- HONBLUE stocking: TBD — confirm whether HONBLUE inventories 3645 or orders to job
- Standard laminator settings for 3645 (heavier 8-mil substrate than 8519's 2-mil; may require pressure adjustment): TBD
- Outgassing dwell time observations: TBD
- HONBLUE typical floor-graphic project profile (retail? events? hospitality? healthcare?): TBD
- Whether HONBLUE keeps both 3645 luster and 3647 matte in inventory: TBD

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

Floor graphic durability in Hawaii is generally consistent with mainland because the indoor low-UV environment is similar to mainland indoor — UV degradation is the dominant outdoor factor for most films, but indoor floor graphics see almost no UV.

Hawaii-specific considerations:

- **High-humidity hospitality interiors** (some hotels with open-to-outdoor common areas) may show edge curl earlier than fully-climate-controlled mainland equivalents
- **Sand and grit traffic** (beach-adjacent properties, tourist-heavy retail): floor graphics in sandy-traffic areas wear out faster than the 1-year rating; expect 6-9 month replacement cycle
- **Cleaning practices**: Hawaii commercial cleaning practices may vary; some properties use aggressive cleaners that accelerate wear; customer education matters

HONBLUE-specific Hawaii lifespan observations to be documented during SME review.

## Failure modes [industry_standard]

- **Edge lifting under foot traffic**: most common failure. Edges peel up under repeated traffic, especially on high-traffic doorways and corners. Prevention: thorough heat-set at install, edge trim flush to floor, customer expectation set on replacement cycle.
- **Scuff marks visible**: luster finish shows scuffs more than matte; 3647 matte may be preferable for high-traffic areas where appearance matters longer. Prevention: customer expectation; finish choice per use case.
- **Adhesive failure on improperly-prepped floor**: wax, polish, or oil residue prevents adhesion. Prevention: thorough floor cleaning before install per 3M install bulletin.
- **Cleaning damage**: harsh chemicals or abrasive scrub pads can damage the laminate. Prevention: customer-facing care document; routine cleaning instructions.
- **Slip incident risk on improperly-installed graphic**: bubble or lifted edge creates a trip/slip hazard. Prevention: rigorous install QC; immediate customer notification if any post-install lifting observed.
- **Color fade under retail lighting**: some retail environments have unusual lighting that may accelerate color shift; minor in most cases.
- **End-of-life sticky residue on removal**: 1-year rated; if left installed 2+ years, removal may leave residue requiring solvent cleanup. Prevention: replacement at 12-month mark.

## Cost and lead time band [honblue_standard]

*(SME-review layer — first-pass general estimate.)*

Cost tier: medium. 3645 is more expensive per linear foot than standard cast overlaminates (8519, etc.) because of the heavier 8-mil construction and UL certification. Floor graphic compositions (IJ40 + 3645) are typically 1.5-2x the per-square-foot cost of equivalent wall graphic compositions.

Lead time: stocked at major 3M distributors with 1-3 business day delivery to Hawaii in normal supply conditions.

## Related entries

- Workflows that use this laminate:
  - `laminate-roll-overlaminate` — primary workflow
- Base films this laminate pairs with (MCS-warranted):
  - `3m-ij40` — primary pairing for indoor floor graphics (IJ40C-10 variant most common for floor work)
- Same-family alternatives:
  - 3m-3647-matte-floor-laminate (not yet drafted as separate entry; same UL classification, matte finish)
- Substrates this does NOT p