---
id: polysorb-acoustic-panel
display_name: Polysorb Acoustic Panel (polyester fiber sound-absorption panels, 1/2" and 1" thickness variants, Class A FSI)
manufacturer: Polysorb (Seattle, WA)
substrate_category: acoustic_panel  # NEW vocab value introduced in B9 per pre-B1 pick 7a
environment: [indoor]
durability_class: long
source_type: manufacturer_stated
confidence_score: 9
confidence_notes: |
  Authored from two Polysorb data sheets in HONBLUE's `Material Spec Sheets/Polysorb/`:
  - 1/2" PolySorb Data Sheet (Updated 5.3.19): `0.5-PolySorb-Data-Sheet-05.03.2019.pdf`
  - 1" Polysorb Type A Data Sheet (Updated 5/3/19): `1-inch-A-Mount-06.14.2019.pdf`
  Confidence 9. Polysorb panels are polyester-fiber acoustic absorption panels used in
  commercial / institutional / hospitality interiors for sound treatment. They are
  large-format substrates that can be:
   - direct-mounted as raw acoustic panels (sound treatment with no graphic)
   - graphic-wrapped (printed face on the absorbent core) for branded + acoustic spaces
   - frame-mounted as panel-art (acoustic baffles in lobbies / conference rooms)
  HONBLUE's role: produce printed face graphics for the wrapped variant, fabricate to size,
  install per acoustic-treatment scope.
  Spec confirmations from data sheets:
   - Tested per ISO 354 (reverberation room sound absorption measurement)
   - Rated per ISO 11654 (Sound Absorption Class) AND ASTM C423-99 (NRC + SAA)
   - 1/2" variant: NRC 0.45, Sound Absorption Class D
   - 1" variant: NRC 0.85, Sound Absorption Class A
   - Both variants: Class A Flame Spread Index (FSI) per fire code positioning
   - Size availability:
     • 1/2": 4'x8', 5'x12', or custom
     • 1": 4'x9', 4'x10', or Custom
   - Color availability (1/2"): White, Silver Grey, Medium Grey, Sesame (more on special order)
   - Color availability (1"): Charcoal, Light grey, Medium grey, Cloud, White, Light beige,
     Dark beige, Obsidian
   - Face type (1/2"): Smooth face
   - Face type (1"): Ironed
   - Core density (1/2"): 13 lbs
   - Core density (1"): 7.0 > 7.5 (ironed)
status: draft
last_verified: 2026-05-29
last_verified_by: Henry (B9 NEW from Polysorb data sheets 5.3.19 / 6.14.19)

aliases:
  - Polysorb
  - PolySorb 1/2"
  - PolySorb 1"
  - Polysorb Type A
  - polyester fiber acoustic panel
  - sound absorption panel
  - acoustic baffle
  - PET acoustic panel
  - Class A FSI acoustic panel
  - decorative acoustic panel

suitable_use_contexts:
  - indoor_permanent
  - indoor_temporary
  - pop_retail        # printed acoustic-graphic applications
  - wayfinding        # printed branded acoustic panels in lobbies / conference rooms

not_suitable_for:
  - outdoor_temporary
  - outdoor_event_short
  - outdoor_permanent
  - fleet
  - marine_adjacent
  - floor_traffic
  - regulated_ada

typical_workflows:
  - prepress-file-prep
  - cnc-router-fabricate   # cut to size for panel mounting
  - mount-rigid-to-substrate  # wrap-and-mount for graphic-wrapped variant
  # Direct print to acoustic panel — not all printers/inks support absorbent porous substrates;
  # most workflows print graphic on a faceplate (vinyl / fabric) and apply to the panel face.

typical_finishes:
  - none   # Polysorb IS the finish material; no overlam typical

certifications:
  - class_a_fire   # Class A Flame Spread Index per both data sheets

# Source: Polysorb 1/2" + 1" data sheets
manufacturer_warranty_mainland:
  product_positioning: acoustic absorption panels for indoor commercial / institutional / hospitality sound treatment
  expected_service_life: long (acoustic panels are permanent architectural treatment)
  removability: panel is removable from mount; install is typically frame-mounted or impalement-clip
  flame_spread: Class A FSI per data sheets (suitable for fire-regulated public areas)

# Family variants — Source: Polysorb data sheets
family_variants:
  - variant_id: 1/2" PolySorb
    thickness: 0.5 inch
    core_density_lbs: 13
    face_type: Smooth face
    nrc: 0.45
    iso_11654_sound_absorption_class: D
    saa_astm_c423: 0.45
    standard_sizes_ft: ["4 x 8", "5 x 12"]
    custom_sizes: yes
    available_colors: [White, Silver Grey, Medium Grey, Sesame]
    additional_colors_available: special order
    fsi: Class A
    mount_method_tested: Type A Mounting (placed directly on floor)

  - variant_id: 1" Polysorb Type A
    thickness: 1.0 inch
    core_density_lbs: 7.0 > 7.5 (ironed)
    face_type: Ironed
    nrc: 0.85
    iso_11654_sound_absorption_class: A
    saa_astm_c423: 0.82
    standard_sizes_ft: ["4 x 9", "4 x 10"]
    custom_sizes: yes
    available_colors: [Charcoal, Light grey, Medium grey, Cloud, White, Light beige, Dark beige, Obsidian]
    fsi: Class A
    mount_method_tested: Type A Mounting (placed directly on floor)

# Sound absorption coefficient curves — Source: data sheets §Practical sound absorption coefficients
sound_absorption_coefficients:
  half_inch:
    "125": 0.44
    "250": 0.8
    "500": 0.73
    "1000": 0.99
    "2000": 1.05
    "4000": 1.01
  one_inch:
    "125": 0.07
    "250": 0.28
    "500": 0.63
    "1000": 0.87
    "2000": 0.99
    "4000": 0.98

# Application — Source: Polysorb data sheets + industry-standard acoustic-panel usage
application:
  primary_use_context: |
    Indoor sound absorption treatment for commercial / institutional / hospitality spaces.
    Common applications: conference rooms, open offices, restaurants, lobbies, classrooms,
    auditoriums, theaters, hotels — any space where sound reflection needs to be controlled.
  use_modes:
    raw_panel: direct mount as acoustic panel (no graphic); rely on Polysorb color options for aesthetic
    graphic_wrapped: printed face graphic (custom photo, art, branding) applied to panel face
    panel_art: framed Polysorb as decorative + functional acoustic art
  variant_selection_guide: |
    - 1/2" (NRC 0.45 / SAA Class D) for budget-tier baseline sound treatment; smooth face is
      better for printable graphic-wrap applications because the smoother surface accepts
      vinyl / textile adhesion better
    - 1" (NRC 0.85 / SAA Class A) for premium sound treatment; ironed face. The substantially
      higher NRC (0.85 vs 0.45) makes 1" the better choice when acoustic performance is the
      primary spec requirement; the wider color palette also makes it the choice for
      raw-panel decorative applications.
  recommended_practice: |
    For HONBLUE customer intake: ask whether the customer needs:
    (a) acoustic performance first (specify 1" for higher NRC); or
    (b) graphic-wrap with acoustic benefit (1/2" smoother face may work better for tighter
        vinyl wrap; verify with prepress on print path)

typical_widths:
  - 4ft x 8ft (1/2" standard)
  - 4ft x 9ft (1" standard)
  - 4ft x 10ft (1" alternative)
  - 5ft x 12ft (1/2" alternative)
  - custom sizes available

adhesive_type: N/A (panel mounts via frame / impalement clip / Z-clip — install hardware varies)
removability: panel is removable from frame mount
preferred_supplier: Polysorb direct (Seattle, WA; (425) 923.3938; www.polysorb.com)

substitute_substrates:
  direct_equivalent: []
  acceptable_substitute:
    # Other polyester / PET acoustic-panel manufacturers — vocab gap
    # Other PET-felt acoustic products (Whisper Walls, EchoPanel, Quietspace, BAUX, etc.)
  emergency_substitute: []
substitute_notes: |
  Polyester-fiber acoustic panels are a specific product class — the closest substitutes are
  other PET-felt acoustic panel manufacturers (EchoPanel, Whisper Walls, Quietspace, BAUX,
  Filzfelt) which have similar absorption characteristics but distinct color palettes, sizes,
  and price tiers. None are documented in HONBLUE's current spec sheet inventory.
  Foam-based acoustic panels (Auralex, Sonex, etc.) are NOT direct substitutes — different
  chemistry, different flame-spread behavior, different aesthetic.

source_documents:
  - Material Spec Sheets/Polysorb/0.5-PolySorb-Data-Sheet-05.03.2019.pdf
  - Material Spec Sheets/Polysorb/1-inch-A-Mount-06.14.2019.pdf

division: lfg

# ===== Legal implications =====
legal_implications:
  - nrc-rating-jurisdictional-disclosure       # NRC is a single-number rating; specific Hz curves matter for tuned applications — engage acoustic consultant per project
  - class-a-fsi-fire-code-disclosure           # Class A Flame Spread Index per data sheets; verify project jurisdictional code path (ASTM E-84? NFPA 286?)
  - acoustic-performance-mount-dependent-disclosure  # Acoustic ratings tested on Type A Mounting (directly on floor); other mount methods may yield different performance
  - graphic-wrap-acoustic-impact-disclosure    # Wrapping a printed face graphic over the panel may modify the acoustic performance — material-dependent; verify with customer expectation
  - color-availability-special-order-clause    # Additional colors available on special order — lead time / minimum quantity may apply

# ===== Taxonomy + inventory cross-reference (sub-batch P-Taxo) =====
substrate_family: specialty
legacy_sku_aliases:
  - JET0122
stocking_status: stocked
---

# Polysorb Acoustic Panel

## What it is [manufacturer_stated]

Per Polysorb 1/2" Data Sheet (Updated 5.3.19) and 1" Polysorb Type A Data Sheet (Updated 5/3/19), in `Material Spec Sheets/Polysorb/`, Polysorb is a **polyester-fiber acoustic absorption panel** family from Polysorb (Seattle, WA). Two thickness variants are documented: **1/2" (NRC 0.45 / Sound Absorption Class D / smooth face)** and **1" (NRC 0.85 / Sound Absorption Class A / ironed face)**. Both variants carry **Class A Flame Spread Index** for fire-regulated public-area suitability.

Polysorb panels are indoor sound treatment substrates — they can be used as raw acoustic panels (no graphic, relying on Polysorb's color palette), as graphic-wrapped acoustic panels (printed face graphic on absorbent core), or as decorative panel art.

## When to use it [industry_standard]

The right substrate when:

- Customer needs interior sound treatment in commercial / institutional / hospitality spaces
- Class A Flame Spread Index is required by project fire code
- Sound Absorption Class D (budget) or A (premium) matches the project acoustic target
- Aesthetic options: customer wants either Polysorb's documented color palette OR a custom graphic wrap

Common use cases:

- Open-office acoustic panels (sound-bleed reduction in shared workspace)
- Conference room acoustic treatment (speech clarity / Zoom-call acoustic quality)
- Restaurant acoustic treatment (noise reduction in dining spaces)
- Hotel lobby acoustic baffles (high-ceiling spaces with sound reflection issues)
- Educational facility acoustic treatment (classrooms, auditoriums)
- Branded acoustic environments (corporate lobbies with custom graphic wraps)

## When not to use it [industry_standard]

- **Outdoor application** — Polysorb is indoor-only (PET fiber is moisture / UV sensitive in outdoor exposure)
- **High-impact zones** — acoustic panels are not impact-rated; door-strike or chair-back areas may need protected covering
- **Fleet / marine_adjacent / floor_traffic** — wrong substrate class entirely
- **High-humidity bathrooms or wet locations** — PET fiber absorbs moisture; service life compressed

## Variant comparison [manufacturer_stated]

| Spec | 1/2" PolySorb | 1" PolySorb Type A |
|---|---|---|
| Thickness | 0.5 inch | 1.0 inch |
| Core density | 13 lbs | 7.0 > 7.5 (ironed) |
| Face type | Smooth face | Ironed |
| NRC | 0.45 | 0.85 |
| Sound Absorption Class (ISO 11654) | D | A |
| SAA (ASTM C423-99) | 0.45 | 0.82 |
| FSI | Class A | Class A |
| Standard sizes | 4'x8', 5'x12' | 4'x9', 4'x10' |
| Available colors | White, Silver Grey, Medium Grey, Sesame | Charcoal, Light grey, Medium grey, Cloud, White, Light beige, Dark beige, Obsidian |

## Sound absorption coefficient curves [manufacturer_stated]

Per data sheets (Practical sound absorption coefficients per ISO 11654):

| Hz | 1/2" αp | 1" αp |
|---|---|---|
| 125 | 0.44 | 0.07 |
| 250 | 0.80 | 0.28 |
| 500 | 0.73 | 0.63 |
| 1000 | 0.99 | 0.87 |
| 2000 | 1.05 | 0.99 |
| 4000 | 1.01 | 0.98 |

**Frequency-band selection insight**: The 1/2" variant actually has HIGHER low-frequency absorption (αp 0.44 at 125 Hz; αp 0.80 at 250 Hz) than 1" — useful when low-frequency speech / mechanical noise control is the primary need. The 1" variant has higher absorption across the broader 500-4000 Hz range. **Acoustic consultant engagement recommended for tuned applications.**

## When acoustic consultant engagement is recommended [industry_standard]

- Large-scale corporate / hospitality projects with specific reverberation-time (RT60) targets
- Theater / auditorium projects with specific speech-intelligibility (STI) targets
- Open-office projects with documented HVAC noise + speech-privacy requirements
- Projects requiring whole-wall coverage where mounting method affects absorption
- Any project where NRC single-number rating may oversimplify the customer's actual need

## HONBLUE production notes [honblue_standard]

*(SME-review layer.)*

- HONBLUE Polysorb stocking pattern: TBD (special-order vs stocked thickness / color combos)
- HONBLUE graphic-wrap workflow on Polysorb — which print path, which adhesion / wrap tension, which face-vinyl substrate works best on Polysorb's PET face: TBD
- HONBLUE CNC-routing experience on PET-fiber acoustic substrate: TBD
- HONBLUE Hawaii humidity service-life observations on PET-fiber panels: TBD
- HONBLUE relationship with acoustic consultants for tuned-project referrals: TBD

## Hawaii field reality [honblue_standard]

*(SME-review layer.)*

- Hawaii humidity may affect PET fiber moisture content over time; indoor climate-controlled environments should be fine, but high-humidity hospitality interiors (lanai-adjacent, lobby-with-outdoor-exposure) may compress service life
- Hawaii commercial fire code: verify Class A FSI per data sheets satisfies project requirements (ASTM E-84 standard with Class A rating typically maps)

## Related entries

- Workflows:
  - `prepress-file-prep` — measurement and graphic-wrap file prep
  - `cnc-router-fabricate` — cut-to-size for panel mounting
  - `mount-rigid-to-substrate` — graphic-wrap and frame-mount
- Labor:
  - `rigid-sign-install` — closest install discipline for frame-mounted panels (verify with Install Lead whether dedicated acoustic-panel install workflow is needed)

## Notes and history

Authored 2026-05-29 in B9 from Polysorb 1/2" + 1" data sheets (Updated 5.3.19 / 5/3/19). B9 introduces `acoustic_panel` as a new `substrate_category` value per pre-B1 decision 7a.

**Action items:**

1. Confirm HONBLUE Polysorb stocking (thicknesses + colors).
2. Document HONBLUE graphic-wrap workflow on Polysorb panels.
3. Document acoustic-consultant referral process for tuned-project intake.
4. Add `acoustic_panel` to `_vocabularies.md` substrate_category enum.
5. Verify Hawaii commercial fire code Class A FSI mapping per project.
