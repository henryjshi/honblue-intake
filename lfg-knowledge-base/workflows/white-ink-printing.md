---
id: white-ink-printing
display_name: White-Ink Printing (translucent white underlay, triple-pass color/white/color)
workflow_category: print
machine: hp_r2000
source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Sourced from honblue.com retail page examples — "Window graphics printed in full color with
  translucent white ink on clear vinyl" and "three layers printed in a single pass (color,
  white, color)" — confirming HONBLUE has white-ink capability. HP Latex R2000 and Canon
  Colorado M-series both support white ink as an option; verify HONBLUE's specific
  configuration.
  This entry isn't a separate machine workflow — it's a CAPABILITY MODE within the existing
  print workflows (`flatbed-print-hp-r2000` primarily; `uvgel-print-canon-colorado` M-series
  also). The reason to have a dedicated entry: white-ink work has distinct prepress
  considerations, distinct profile selection, and meaningfully different visual outcomes on
  clear substrates. Sales reps need to understand when to recommend it.
  GAPS that need verification:
  (1) Which HONBLUE press(es) have white ink configured? HP R2000? Canon Colorado M-series?
  (2) White ink type (spot white vs. flood white) and configuration
  (3) HONBLUE Caldera profile setup for white-ink workflows
  (4) Typical use cases and customer education approach
  RECOMMEND: press operator + Stan confirm white-ink press configuration and use cases.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (Phase 1A draft from honblue.com examples + HP/Canon white-ink documentation)

aliases:
  - white ink
  - white-ink layer
  - translucent white print
  - white underlay
  - triple-pass print
  - color/white/color print
  - three-layer pass
  - white ink on clear

runs_substrates:
  - 3m-ij8150-clearview
  - 3m-8170-perforated-window
  - acrylic-sheet
  - 3m-ij180cv3 (for spot white on dark base material)

not_for_substrates:
  - 3m-fasara-glass-finishes
  - fabric-seg-banner

typical_input:
  - prepress file with separate white-ink layer designed
  - clear or dark substrate where white ink is meaningfully impactful
  - work order specifying white-ink mode (spot underlay, flood white, or triple-pass)

typical_output:
  - printed roll or rigid panel with white-ink underlay producing opaque color on clear OR
    both-sides-visible color on clear OR enhanced color saturation on dark substrate

upstream_workflows:
  - prepress-file-prep (with white-ink layer specifically prepared)

downstream_workflows:
  - laminate-roll-overlaminate (optional)
  - zund-contour-cut (when contour cut on flexible)
  - mount-rigid-to-substrate (when mounted to rigid)

typical_run_time_band:
  small_job: 30-60 min (single panel; white-ink mode slower than standard CMYK)
  medium_job: 1-3 hours (multi-panel or detailed multi-layer)
  large_job: 3-8 hours (high-volume or triple-pass work)

operator_skill_required: advanced
complexity: custom
caldera_profile: white-ink profile per press + substrate combination — placeholder pending SME
caldera_profile_notes: |
  White-ink work uses specific Caldera profiles distinct from standard CMYK. Profile names
  and configurations to be documented during SME review.

division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []
---

# White-Ink Printing (translucent white underlay, triple-pass color/white/color)

## What it is [industry_standard]

A distinct print capability mode within HONBLUE's existing print workflows — printing white ink as a separate layer to enable specific visual outcomes on clear substrates and dark substrates. HP Latex R2000 (with white ink option) and Canon Colorado M-series (with white ink option) both support this; verify HONBLUE's specific configuration.

Three primary uses:

1. **White underlay on clear substrate** — print white "behind" the color image to make printed color opaque against clear base. Without this, printed colors on clear vinyl look washed out against the background scene.
2. **Triple-pass color/white/color** — print color, then white, then color again in a single pass on clear substrate. Produces a graphic that looks correct from BOTH sides of clear glass — outside view sees one color set; inside view sees the other.
3. **Spot white on dark substrate** — print white as a base layer behind specific design elements to maintain color saturation on dark/colored base materials.

The honblue.com retail page calls out two HONBLUE examples explicitly: "Window graphics printed in full color with translucent white ink on clear vinyl for both interior and exterior viewing" AND "With three layers printed in a single pass (color, white, color), this vinyl wrap enhances the color opacity of the graphics which maintains the vibrancy when viewed from either side of the glass."

## When to use it [industry_standard]

The right capability mode when ANY of the following apply:

- **Clear substrate with branded color graphics**: IJ8150 Clear View with color graphic that needs to remain saturated against window-back-scene. White underlay makes the color opaque.
- **Both-sides-visible window graphic**: viewer outside the glass sees one graphic; viewer inside sees another (or same with proper saturation). Triple-pass enables this.
- **Premium retail window display**: hotel windows, retail flagships, premium storefronts where the visual outcome justifies the production complexity.
- **Vehicle wraps on dark base or with critical color**: spot white underlay maintains brand color accuracy on dark vehicles.
- **Specialty multi-layer backlit**: the 9-story Day/Night Backlit Koi example on honblue.com used multi-layer printing including white ink for the dual-visibility effect.

Common buyer scenarios:

- "Our hotel window display needs to be visible from both Kalakaua Avenue and the lobby" → triple-pass color/white/color
- "Our brand logo needs to look saturated on the storefront window" → white underlay on IJ8150
- "Our dark vehicle wrap colors look muted" → spot white underlay on critical color areas
- "We want a day/night visual effect on the building exterior glass" → multi-layer specialty (likely `custom_complex` complexity tier)

## When not to use it [industry_standard]

- **Standard CMYK print on white substrate**: white ink is unnecessary; standard print modes handle this well
- **Cost-sensitive short-term work**: white-ink mode is slower (typically 30-50% slower than standard CMYK) and uses additional ink; not justified for short-term or budget work
- **Opaque substrate where white isn't needed**: dark substrate may benefit from spot white for color elements, but full white-ink mode is overkill
- **Substrate compatibility issues**: not all clear substrates accept white ink equally well; verify before specifying

## Equipment specifications [manufacturer_stated]

HP Latex R2000 with white ink option:

- White ink: HP Latex 882 White ink (verify HONBLUE's ink set)
- Modes: spot white, flood white, or sandwiched (color/white/color) per HP R2000 configuration
- Print speed in white-ink modes: ~17 m²/hr flood white; ~35 m²/hr spot white (significantly slower than standard color modes)

Canon Colorado M-series with white ink option:

- White ink: Canon UVgel 460 White
- White ink modes available per Canon configuration
- MCS-approved per 3M MCS Warranty Printer List (M-series specifically)

References: HP Latex R2000 Plus datasheet (white ink configuration); Canon Production Printing M-series documentation.

## Industry-standard production sequence [industry_standard]

The sequence for white-ink work:

1. **Prepress white-ink layer preparation**: design file MUST include the white-ink layer as a separate channel — spot white areas, flood white coverage, or triple-pass white between color layers. Without proper white-layer preparation, the white-ink mode doesn't know where to print white.
2. **Profile selection**: white-ink modes have specific Caldera profiles distinct from standard CMYK
3. **Print mode selection**: spot white for selective opacity; flood white for full coverage; triple-pass for both-sides-visible
4. **Pre-run test**: white-ink density and color saturation should be verified on test piece before full run — adjustments to density may be needed
5. **Run with extended cure dwell**: white ink layers may need extended cure dwell vs. standard CMYK
6. **QC for white-ink quality**: check for opacity uniformity, color saturation on the printed side

White-ink work typically runs ~30-50% slower than standard CMYK due to the additional ink-layer pass and slower curing.

## HONBLUE production sequence [honblue_standard]

*(SME-review layer — press operator + prepress lead.)*

CRITICAL clarification needed:

- Which HONBLUE press(es) have white ink configured?
- If both R2000 and Colorado M-series have it, what's the routing logic between them?
- HONBLUE-specific Caldera profile names for white-ink workflows per substrate
- HONBLUE typical white-ink customer scenarios

## Failure modes [industry_standard]

- **Missing white-ink layer in design file**: prepress sends file without white channel defined; press operator has nothing to print as white. Prevention: prepress checklist; customer education on white-layer file prep.
- **White-ink under-saturation**: insufficient white coverage; printed color looks washed out against background. Prevention: density verification on test piece.
- **Layer registration drift**: triple-pass color/white/color requires perfect registration; drift creates visible misalignment. Prevention: short-run sample before long run.
- **Substrate compatibility**: some clear substrates don't bond white ink well; visible inconsistency. Prevention: substrate-white-ink compatibility verified before run.
- **Visible white-ink texture on opaque substrate**: spot white on dark vinyl may show slight surface texture in lighting. Prevention: appropriate use cases; not overused.

## Related entries

- Substrates this prints on:
  - `3m-ij8150-clearview` — primary clear substrate (white underlay + triple-pass use cases)
  - `3m-8170-perforated-window` — alternative clear substrate
  - `acrylic-sheet` — for backlit and clear acrylic graphics
  - `3m-ij180cv3` — spot white on dark vehicle base
- Upstream workflows:
  - `prepress-file-prep` — must include white-layer preparation
- Containing/parent workflows:
  - `flatbed-print-hp-r2000` — white-ink mode runs as a configuration within R2000 workflow
  - `uvgel-print-canon-colorado` — white-ink mode on M-series Colorado
- Downstream workflows:
  - `laminate-roll-overlaminate` (optional)
  - `mount-rigid-to-substrate` (when mounted)
- Labor: `prepress-labor` (white-layer file prep is specialty)
- Application entries using this workflow: `window-graphic` (both-sides-visible compositions), `fleet-wrap` (spot white on dark vehicles), `backlit-signage` (multi-layer backlit)

## Notes and history

White-ink printing is a CAPABILITY MODE rather than a fundamentally distinct workflow — same press, same operator, but specific configuration that changes the output meaningfully. The honblue.com examples (translucent white on clear, triple-pass for both-sides-visible) show HONBLUE actively uses this capability for premium window graphics.

For HONBLUE positioning, white-ink capability differentiates against mainland online printers that may not offer it. Premium window display work, premium vehicle wraps, and specialty multi-layer backlit are the segments where white-ink justifies the price premium.

**Action items:**

1. CRITICAL: confirm which HONBLUE press(es) have white ink configured
2. Document HONBLUE-specific Caldera profiles for white-ink workflows
3. Document HONBLUE customer education materials on white-ink capability
4. Develop sales positioning materials emphasizing white-ink as differentiator
