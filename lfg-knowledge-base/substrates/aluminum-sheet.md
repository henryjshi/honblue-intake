---
id: aluminum-sheet
display_name: Aluminum Sheet (solid aluminum — distinct from ACM composite)
manufacturer: multiple (commodity aluminum mill product)
substrate_category: metal
environment: [indoor, outdoor]
durability_class: permanent
source_type: industry_standard
confidence_score: 6
confidence_notes: |
  Sourced from honblue.com signage page reference: "Top logo painted aluminum that's been
  backlit to create a halo effect" (Sobaya restaurant example) — confirms HONBLUE uses solid
  aluminum sheet for premium signage and dimensional letters distinct from ACM composite.
  Vocab fit: substrate_category `metal` is the right enum value (already in vocab).
  GAPS that need verification:
  (1) HONBLUE aluminum sheet sourcing (commodity vs. signage-specialty)
  (2) HONBLUE typical aluminum sheet thickness and finishes (mill, brushed, painted, anodized)
  (3) HONBLUE specific use cases (halo-lit channel letter faces? premium dimensional letters?
      monument sign elements?)
  (4) HONBLUE CNC router capability for aluminum (carbide tooling, slower speeds)
  RECOMMEND: Dave.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (Phase 1A draft from honblue.com signage examples)

aliases:
  - solid aluminum
  - aluminum panel
  - sheet aluminum
  - painted aluminum
  - brushed aluminum (sheet form, distinct from brushed DiBond ACM)
  - aluminum sign blank
  - aluminum dimensional letter

suitable_use_contexts:
  - indoor_permanent
  - outdoor_permanent
  - marine_adjacent (with appropriate alloy / coating)

not_suitable_for:
  - fleet
  - floor_traffic
  - outdoor_event_short (overkill)

typical_workflows:
  - prepress-file-prep
  - cnc-router-fabricate (with carbide tooling for aluminum)

typical_finishes:
  - paint (most common — painted aluminum for premium signage and dimensional letters)
  - anodized (clear, black, bronze finishes; durable architectural aesthetic)
  - mill finish (raw aluminum; sometimes intentional design)
  - brushed (mechanical finish; premium look)

certifications: []

manufacturer_warranty_mainland:
  outdoor_years: 20+ (substrate; coating durability is the limiting factor)
  removability: permanent

typical_widths:
  - 4ft x 8ft
  - 4ft x 10ft

substitute_substrates:
  acceptable_substitute:
    - aluminum-composite-material (when ACM rigidity is acceptable; ACM is much lighter and more cost-efficient)
  emergency_substitute:
    - none typically — when solid aluminum is specified, the substrate matters
substitute_notes: |
  Solid aluminum sheet differs from ACM composite (Dibond, E-Panel, etc.) in:
  - Weight: significantly heavier than ACM at equivalent thickness
  - Cost: meaningfully more expensive than ACM
  - Fabrication: harder to cut and route (carbide tooling required)
  - Premium aesthetic: solid aluminum reads as "real metal" while ACM has visible composite
    edge (visible aluminum-PE-aluminum sandwich on cut edge)
  - Some applications specifically require solid aluminum (halo-lit channel letter faces,
    premium monument sign elements, specific architectural specifications)
  Substituting ACM for solid aluminum is appropriate for most signage; substituting AWAY
  from solid aluminum to ACM should be discussed with customer when spec calls for solid.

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
legacy_sku_aliases: []
stocking_status: special_order
---

# Aluminum Sheet (solid aluminum — distinct from ACM composite)

## What it is [industry_standard]

Solid aluminum sheet — single-layer aluminum plate, distinct from ACM (Aluminum Composite Material) which sandwiches aluminum skins around a polyethylene or FR core. Common alloys for signage are 3003 and 5052 series; thicknesses range from 0.040 inch to 1/4 inch for signage applications.

The defining use case at HONBLUE per honblue.com: "Top logo painted aluminum that's been backlit to create a halo effect" — halo-lit channel letter faces. Solid aluminum is the substrate for the opaque face of reverse-channel halo-lit letters; ACM doesn't work as well because the composite edge shows. Also used for premium dimensional letters, monument sign elements, and specific architectural specifications where solid metal is required.

## When to use it [industry_standard]

- **Halo-lit / reverse channel letter faces**: opaque aluminum face; LED behind casts halo on wall
- **Premium dimensional letters**: solid metal letters with high-end finish (painted, brushed, anodized)
- **Monument sign elements**: structural metal components on monument signs
- **Specific architectural specifications**: when design calls for "real metal" rather than composite
- **High-impact / vandalism-prone outdoor**: solid aluminum more impact-resistant than ACM
- **Marine-adjacent permanent signage** (with appropriate alloy and coating)

## When not to use it [industry_standard]

- **Most signage**: ACM is lighter, cheaper, easier to fabricate; substitute when solid aluminum isn't specifically required
- **Short-term outdoor**: overkill; use PVC or corrugated-polypropylene
- **Vehicle applications**: wrong substrate class
- **Flat signage at scale**: ACM is the standard
- **Indoor cost-sensitive**: PVC is cheaper

## Manufacturer specifications [industry_standard]

Industry-standard aluminum sheet for signage:

- **Common alloys**: 3003 (general purpose, easy to fabricate), 5052 (better corrosion resistance, marine-adjacent)
- **Common thicknesses**: 0.040 inch (sign-blank thickness), 0.063 inch, 0.080 inch, 0.125 inch, 0.250 inch
- **Sheet sizes**: 4ft x 8ft standard; 4ft x 10ft available
- **Finishes**:
  - **Mill finish**: raw aluminum surface (least expensive)
  - **Painted**: powder coat or wet paint; many color options
  - **Anodized**: electrochemical surface treatment; clear, black, bronze typical; very durable
  - **Brushed**: mechanical finish; premium architectural look
  - **Mirror polished**: high-end specialty
- **Fabrication**:
  - CNC routes with carbide tooling and slower speeds (vs. plastic)
  - Cuts on shear, plasma cutter, water-jet, CNC router with appropriate setup
  - Drills, taps, bends with standard sheet-metal practice
  - Welds (TIG / MIG with appropriate filler)

References: standard aluminum sheet specifications widely available from sign-supply distributors (Piedmont Plastics, Laird Plastics, regional metal supply houses).

## When solid aluminum vs. ACM [industry_standard]

| Decision factor | Choose solid aluminum | Choose ACM |
|---|---|---|
| Halo-lit / reverse channel face | Solid aluminum (no visible composite edge) | ACM doesn't work as well |
| Premium dimensional letter (real metal) | Yes | Acceptable; less premium |
| Standard flat signage | Overkill | Standard |
| Channel letter BACK panel | Less common | Standard 3mm ACM |
| Cost-sensitive | No | Yes |
| Marine-adjacent permanent | Yes (5052 alloy with coating) | Acceptable with edge sealing |
| Customer specifies "solid metal" | Yes | No (different material) |

## HONBLUE production notes [honblue_standard]

*(SME-review layer — Dave.)*

- HONBLUE aluminum sheet sourcing (sign supply vs. metal supply house)
- HONBLUE typical aluminum sheet thicknesses and finishes
- HONBLUE specific use cases (Sobaya-style halo letter faces; other examples)
- HONBLUE CNC router capability for aluminum (carbide tooling stock, feed parameters)

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

Aluminum sheet in Hawaii outdoor:

- **Salt-air corrosion**: standard 3003 alloy with mill finish corrodes (white oxidation) within months in marine-adjacent. 5052 alloy with anodized or painted finish performs much better.
- **UV stability of coatings**: anodized aluminum is UV-stable; painted aluminum depends on paint quality
- **Hurricane preparedness**: aluminum signage holds up better than ACM in wind-borne debris events (solid metal vs. composite)

## Related entries

- Workflows: `cnc-router-fabricate` (with carbide tooling), `prepress-file-prep`
- Substrate alternatives: `aluminum-composite-material` (the volume rigid metal substrate; aluminum sheet is specialty)
- Application entries: `dimensional-letters` (halo-lit, premium variants), `backlit-signage` (halo-lit channel letter faces), `monument-sign` (forthcoming), `flat-sign` (specialty premium variant)

## Notes

Solid aluminum sheet is the specialty rigid metal substrate at HONBLUE — distinct from the much more common ACM composite. Reserved for applications where solid metal characteristics matter: halo-lit faces, premium dimensional letters, specific architectural specs, marine-adjacent permanent.

**Action items:**

1. Confirm HONBLUE aluminum sheet sourcing
2. Document HONBLUE typical aluminum sheet specifications (alloy, thickness, finish)
3. Document HONBLUE aluminum CNC routing parameters
4. Document HONBLUE Hawaii-specific aluminum sheet observations (marine corrosion, alloy choice)
