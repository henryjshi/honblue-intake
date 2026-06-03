---
id: 3m-200mp-mounting-adhesive
display_name: 3M High Performance Acrylic Adhesive 200MP (mounting adhesive for nameplates, graphic overlays, dimensional letters)
reference_type: product_brochure
issuing_body: 3M Industrial Adhesives & Tapes Division
document_name: 3M High Performance Acrylic Adhesive 200MP Brochure
source_type: manufacturer_stated
confidence_score: 8
confidence_notes: |
  Authored from 3M High Performance Acrylic Adhesive 200MP Brochure in HONBLUE's
  `Material Spec Sheets/3M High Performance Actylic Adhesive 200MP Brochure.pdf` (filename
  typo "Actylic" preserved as-is — it's the supplier-issued doc name).
  200MP is 3M's premium high-shear-strength acrylic adhesive system used as a mounting adhesive
  for nameplates, graphic overlays, dimensional letters, track-pad bonding, mylar attachment,
  membrane switches, and other rigid-substrate-to-rigid-substrate or rigid-to-curved bonding
  applications. Common in HONBLUE-relevant work: applying acrylic / ACM nameplates to walls,
  attaching dimensional letter blanks to backer panels, bonding ADA sign elements.
  Confidence 8 — brochure rather than full Product Bulletin; technical datasheet available
  separately from 3M for spec-level depth.
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B1 NEW from 3M 200MP Brochure)
division: lfg

source_documents:
  - Material Spec Sheets/3M High Performance Actylic Adhesive 200MP Brochure.pdf

# ===== Legal implications =====
legal_implications:
  - mounting-adhesive-warranty-disclosure   # 200MP is a 3M Industrial product, not Graphics; warranty path is separate from MCS
  - substrate-surface-energy-disclosure     # 200MP is designed for HSE (high surface energy) substrates — metals, HSE plastics
  - bond-strength-claim-disclosure          # "exceptional shear strength" claims depend on prep, surface, and dwell
---

# 3M High Performance Acrylic Adhesive 200MP

## What this document is [manufacturer_stated]

3M High Performance Acrylic Adhesive 200MP is 3M's premium acrylic transfer adhesive system used as a mounting adhesive — bonding rigid materials to other rigid materials, or rigid to curved, where high shear strength and durability matter. The product has been in market for 30+ years per the brochure ("Even after more than 30 years of applications success, 3M High Performance Acrylic Adhesive 200MP is still raising the standard").

The brochure highlights:

- Exceptional shear strength
- Now with layflat liners and air-release construction for smoother application
- Precision bonding for metals and HSE (high surface energy) plastics
- Markets served: aerospace, appliances, medical devices, general industrial, electronics

## Why this matters for HONBLUE [honblue_standard]

200MP shows up in LFG work as the mounting adhesive on:

- Dimensional letter blanks mounted to backer panels (PVC, ACM, acrylic letters bonded to a backer board)
- Nameplate-style signage where a printed acrylic / ACM face is mounted to a wall or substrate
- ADA sign element attachment (tactile elements, Braille beads on raster fab approach)
- Graphic overlays bonded to rigid carriers
- Channel letter assembly (where structural bonding is required)

For HONBLUE composition tracking, 200MP is the "invisible" mounting adhesive that holds many dimensional, ADA, and nameplate compositions together — easy to under-document but operationally critical.

## How HONBLUE uses this [honblue_standard]

*(SME-review layer — populated when Dave / fabrication SME reviews.)*

- HONBLUE 200MP form factor stocked: TBD (transfer tape, double-coated tape, in various thicknesses)
- HONBLUE typical 200MP use cases: dimensional letter mounting? ADA fabrication? channel letter assembly?
- Application protocol: surface prep (clean, IPA wipe), dwell time, cure conditions for HONBLUE shop environment

## Related entries

- Workflows:
  - `ada-tactile-fabrication` — 200MP likely used for Braille bead / raster-tactile bonding
  - `cnc-router-fabricate` — dimensional letter blanks may use 200MP for mounting
- Products that use 200MP indirectly via composition:
  - `dimensional-letters` — mounting adhesive for letters to backer
  - `ada-signage` — fabrication adhesive
  - `flat-sign` — when face panels are bonded to mounting plates
  - `backlit-signage` — channel letter assembly bonding

## Notes and history

Authored 2026-05-29 in B1 as reference doc for the mounting adhesive used across multiple fabrication workflows. The brochure is a marketing piece; for spec-level data (thickness options, peel/shear values, temperature ranges), obtain the 3M 200MP Technical Datasheet from 3M Industrial Adhesives rep.

**Action items:**

1. Confirm with Dave which form of 200MP HONBLUE stocks (transfer tape thickness, double-coated tape variants).
2. Document HONBLUE typical 200MP use cases and application protocol.
3. Obtain Technical Datasheet from 3M Industrial Adhesives rep for spec-level reference.
4. Cross-reference 200MP into `dimensional-letters`, `ada-signage`, and `backlit-signage` product entries where it's part of the composition.
