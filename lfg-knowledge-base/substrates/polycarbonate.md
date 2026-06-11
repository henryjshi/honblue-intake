---
id: polycarbonate
display_name: Polycarbonate Sheet (Lexan 9034 standard grade and other brand variants)
manufacturer: multiple (SABIC Innovative Plastics — Lexan; Covestro — Makrolon; others)
substrate_category: rigid_acrylic  # closest existing; vocab extension to rigid_polycarbonate flagged
environment: [indoor, outdoor]
durability_class: permanent
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from SABIC Lexan 9034 Sheet Product Datasheet in HONBLUE's `Material Spec Sheets/Polycarb/Lexan 9034 Data Sheet.pdf`,
  plus UL Card / Yellow Card / 9034v UL documents, IBC Publication, and Polycarbonate Lamination
  guide in `Material Spec Sheets/Polycarb Lamination.pdf`. Also SABIC Materials brochure
  (`Material Spec Sheets/Sabic Materials.pdf`) as the parent manufacturer reference.
  Confidence raised from 6 → 9.
  PHASE 1A NAMING CORRECTION: entry stays at generic `polycarbonate` per meta-principle.
  Lexan, Makrolon, Tuffak, Hyzod stay as aliases. The HONBLUE-stocked grade per the folder
  appears to be Lexan 9034 (uncoated standard grade) — this is the manufacturer-stated layer.
  Spec confirmations from Lexan 9034 datasheet:
   - Construction: standard grade for transparent protective glazing
   - Specific gravity: 1.20
   - Refractive index @ 77°F: 1.586
   - Light transmission (average) 1/8" disk: 88%
   - Rockwell hardness: M70 (much softer than acrylic's M-95)
   - Abrasion resistance Taber CS-17: 10 mg/1000 cycles
   - Water absorption equilibrium 24 hrs: 0.15-0.58% (varies by temp)
   - Tensile strength @ yield: 9,000 psi; @ ultimate: 9,500 psi
   - Tensile modulus: 345,000 psi
   - Flexural strength: 13,500 psi; modulus: 345,000 psi
   - Compressive strength: 12,500 psi
   - Elongation: 110% (extremely high — explains impact resistance)
   - Izod impact strength notched @ 1/8": 12-16 ft-lb/in
   - Tensile impact strength S-Type: 225-300 ft-lb/in²
   - Heat deflection temp @ 264 psi: 270°F; @ 66 psi: 280°F
   - Brittle temperature: 211°F
   - Coefficient of thermal expansion: 3.75 × 10⁻⁵ in/in/°F
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B4 rewrite from SABIC Lexan 9034 Datasheet)

aliases:
  - Lexan
  - Makrolon
  - PC
  - polycarbonate sheet
  - bulletproof glass (informal — polycarbonate is what consumers think of as "bulletproof glass")
  - impact-resistant acrylic alternative

suitable_use_contexts:
  - indoor_permanent
  - outdoor_permanent
  - wayfinding

not_suitable_for:
  - floor_traffic
  - fleet
  - outdoor_event_short (overkill)

typical_workflows:
  - prepress-file-prep
  - flatbed-print-hp-r2000
  - mount-rigid-to-substrate
  - cnc-router-fabricate

typical_finishes:
  - none

certifications: []

manufacturer_warranty_mainland:
  outdoor_years: 10+ (substrate is durable; UV stability varies by formulation)
  removability: permanent

typical_widths:
  - 4ft x 8ft

substitute_substrates:
  direct_equivalent:
    - acrylic-sheet (when impact resistance is NOT the primary requirement)
  acceptable_substitute:
    - aluminum-composite-material (when opaque substrate is acceptable)
substitute_notes: |
  Polycarbonate is the impact-resistant alternative to acrylic. Acrylic gives better optical
  clarity, lower cost, and is the primary clear-rigid substrate for signage. Polycarbonate
  is reserved for applications where impact resistance specifically matters (security,
  public-area, vandalism-prone locations).
  Standard acrylic has 17x glass impact resistance; polycarbonate has 250x glass impact
  resistance. The 15x impact advantage justifies the cost premium when impact is the spec.

source_documents:
  - Material Spec Sheets/Polycarb/Lexan 9034 Data Sheet.pdf  # SABIC Lexan 9034 standard-grade datasheet
  - Material Spec Sheets/Polycarb/9034 UL Card.pdf            # UL classification card
  - Material Spec Sheets/Polycarb/9034 UL Yellow Card.pdf     # UL Yellow Card
  - Material Spec Sheets/Polycarb/9034v UL.PDF                # 9034v UL document
  - Material Spec Sheets/Polycarb/IBC_Publlication[1].pdf     # IBC publication for sign-grade compliance
  - Material Spec Sheets/Polycarb Lamination.pdf              # Polycarbonate lamination procedure
  - Material Spec Sheets/Sabic Materials.pdf                  # SABIC parent manufacturer catalog

division: lfg

# ===== Legal implications =====
legal_implications:
  - impact-resistance-tier-disclosure       # PC vs acrylic decision is impact-driven; substitute requires customer acknowledgment
  - softer-surface-disclosure               # Lexan 9034 Rockwell M70 (acrylic is M-95); PC scratches more easily than acrylic
  - service-temperature-disclosure          # PC heat deflection 270-280°F is higher than acrylic but brittle temperature 211°F is a real upper-use bound
  - solvent-stress-disclosure               # PC has chemical sensitivities different from acrylic; cleaning agents and printing inks must be PC-compatible
  - uv-yellowing-disclosure                 # uncoated standard-grade Lexan 9034 yellows under prolonged UV; UV-stabilized variants exist (Lexan Margard, Lexan XL10)
  - ul-classification-disclosure            # UL listing applies to specific grade and thickness; substitute outside listing breaks claim

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: rigid_board
legacy_sku_aliases:
  - JET0145
stocking_status: stocked
---

# Polycarbonate (Lexan, Makrolon — impact-resistant clear plastic)

## What it is [industry_standard]

Polycarbonate (PC) is a thermoplastic resin with very high impact resistance — positioned as the impact-resistant alternative to acrylic in clear-rigid substrate applications. Lexan (SABIC) and Makrolon (Covestro) are the dominant brand names. Common in security signage, public-area high-impact applications, machine guards, transit safety windows, and other applications where impact resistance is the spec requirement.

For LFG / signage work specifically, polycarbonate is a specialty substrate. Acrylic is the standard clear-rigid (lower cost, better optical clarity, easier fabrication). Polycarbonate is chosen when the application's impact-resistance requirement justifies the cost premium.

## When to use it [industry_standard]

The right substrate when impact resistance matters:

- **Security signage**: bank teller windows, secure transaction signage, ATM impact protection
- **Public-area high-impact**: transit signage, school signage in high-traffic areas, vandalism-prone installations
- **Machine guards with signage**: protective covers with integrated safety / identification signage
- **Hurricane-zone consideration**: polycarbonate handles wind-borne debris impact far better than acrylic
- **Specialty industrial signage**: hazardous-environment signage where impact + chemical resistance matter

## When not to use it [industry_standard]

- **Standard signage**: acrylic is cheaper, optically clearer, and easier to fabricate
- **Edge-polishing for premium aesthetic**: polycarbonate doesn't flame-polish like acrylic
- **Floor-traffic**: wrong substrate class
- **Vehicle wraps**: wrong substrate class
- **Most premium architectural**: acrylic delivers the optical clarity premium signage wants

## Manufacturer specifications [industry_standard]

Industry-standard polycarbonate signage specs:

- **Material**: polycarbonate resin (thermoplastic)
- **Standard thicknesses**: 1/8 inch to 1 inch (custom thicker available)
- **Sheet sizes**: 4ft x 8ft standard
- **Impact resistance**: ~250x glass; ~15x acrylic (the defining feature)
- **Optical clarity**: 88-90% light transmittance (slightly lower than acrylic's 92%)
- **UV resistance**: varies by formulation; UV-stabilized variants available for outdoor
- **Fabrication**:
  - CNC routes with specific parameters (different from acrylic)
  - Does NOT flame-polish (polycarbonate burns/scorches; mechanical polish only)
  - Cuts cleanly on band saw with appropriate blade
  - Drillable
- **Thermal expansion**: higher than acrylic; mounting must accommodate
- **Cost**: typically 30-50% more than equivalent thickness acrylic

References: SABIC Lexan documentation; Covestro Makrolon docu