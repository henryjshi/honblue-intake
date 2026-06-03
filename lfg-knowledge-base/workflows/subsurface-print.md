---
id: subsurface-print
display_name: Subsurface / Second-Surface Print (reverse-print on back of clear substrate)
workflow_category: print
machine: hp_r2000
source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Sourced from honblue.com signage page example: "Wall sign with latex first surface printing
  on 1/4 inch clear acrylic for room numbers, text and design; on the back mounted latex
  subsurface printing on 3M Optically-Clear vinyl plus a white backer to create a dimensional
  look." Subsurface print is a CAPABILITY MODE rather than a separate machine workflow.
  This entry documents the technique distinctly because:
  - It enables a premium dimensional aesthetic that's a differentiator vs. flat front-printed
    signage
  - The prepress workflow is meaningfully different (image is REVERSED for back-of-glass viewing)
  - The substrate handling is different (print on the back of clear; mount with white backer)
  GAPS that need verification:
  (1) HONBLUE typical subsurface-print customer scenarios and pricing tier
  (2) Specific subsurface-print Caldera profile per substrate (if any)
  (3) Whether HONBLUE uses subsurface print on signage primarily or also retail/promotional
  RECOMMEND: prepress lead + Stan + design lead.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (Phase 1A draft from honblue.com signage page example)

aliases:
  - subsurface print
  - second-surface print
  - back print
  - back-of-glass print
  - reverse-side print
  - dimensional print (when paired with white backer for depth effect)
  - sub-printed acrylic

runs_substrates:
  - acrylic-sheet (primary substrate — clear acrylic with print on back)
  - 3m-ij8150-clearview (clear vinyl with print on adhesive side; mounted to backer)

not_for_substrates:
  - opaque substrates (no point — image is meant to be viewed THROUGH the clear material)
  - fabric or porous substrates

typical_input:
  - prepress file with REVERSED (mirrored) image to read correctly through-glass
  - clear acrylic substrate (typically 1/4 inch for signage)
  - white backer material to mount behind the printed surface
  - work order specifying subsurface print and backer arrangement

typical_output:
  - clear acrylic with print on back surface
  - dimensional aesthetic when paired with white backer behind printed surface
  - protected print surface (the print is between the clear acrylic and the white backer,
    protected from front-surface wear)

upstream_workflows:
  - prepress-file-prep (with image-reverse considerations)

downstream_workflows:
  - mount-rigid-to-substrate (mounting white backer behind printed surface)
  - cnc-router-fabricate (cutting substrate to final dimensions)

typical_run_time_band:
  small_job: 30-60 min including reverse-image setup
  medium_job: 1-3 hours
  large_job: 3-8 hours

operator_skill_required: advanced
complexity: custom
caldera_profile: substrate-specific; subsurface mode may have specific profile per substrate
caldera_profile_notes: |
  Subsurface print may use the same standard substrate profile as front-surface print, but
  prepress must reverse the image before sending to RIP. Some shops have specific subsurface
  profiles that account for color-through-substrate viewing.

division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []
---

# Subsurface / Second-Surface Print (reverse-print on back of clear substrate)

## What it is [industry_standard]

A printing technique where the graphic is printed on the BACK of a clear substrate (typically clear acrylic), so the print is viewed THROUGH the clear material. The result: print is protected behind the clear face; visual depth and dimensional effect when paired with a white backer mounted behind the printed surface; premium architectural aesthetic distinct from front-surface print.

The honblue.com signage page documents the technique: "Wall sign with latex first surface printing on 1/4 inch clear acrylic for room numbers, text and design; on the back mounted latex subsurface printing on 3M Optically-Clear vinyl plus a white backer to create a dimensional look."

This is a CAPABILITY MODE within HP Latex R2000 / Canon Colorado workflows rather than a separate machine workflow — same press, same operator, different prepress workflow + different substrate handling + different mounting approach.

## When to use it [industry_standard]

The right capability mode when ANY of the following apply:

- **Premium architectural signage with depth aesthetic**: clear acrylic with subsurface print + white backer creates a "floating graphic" visual; popular for lobby signage, hospitality identification, corporate identity walls
- **Protected print surface**: front-surface print can be scratched, scuffed, or wear-damaged; subsurface print is protected behind the clear acrylic face
- **Premium visual depth**: combining front-surface print AND subsurface print creates layered dimensional graphics not achievable with single-surface print
- **Dimensional letter alternative**: cut-out clear acrylic letters with subsurface print produce a distinctive dimensional look without routing
- **Glass-mounted graphics**: when graphic mounts on the back of glass (interior side), subsurface print on adhesive vinyl is the technique

Common buyer scenarios:

- "We want premium dimensional signage for the lobby that looks like architectural design, not a printed sign" → subsurface print on clear acrylic + white backer
- "Our signage has to last in a high-touch environment without wear damage" → subsurface print protects the graphic
- "Customer wants a layered visual effect — text in front, graphic behind" → combination front + subsurface
- "Storefront window needs branded graphic visible from outside, viewed from inside the store too" → subsurface print on IJ8150 clear vinyl

## When not to use it [industry_standard]

- **Standard front-printed signage**: subsurface print adds production complexity for no benefit when standard front print is acceptable
- **Cost-sensitive work**: subsurface workflow is slower (prepress reversal + back-printing + backer mounting); cost premium over front print
- **Substrates not designed for through-viewing**: opaque substrates (PVC, ACM, corrugated-polypropylene) don't support subsurface print logic
- **High-volume work**: the prepress reversal + assembly workflow doesn't scale efficiently to high-volume short-run work
- **Outdoor permanent applications**: subsurface print on outdoor acrylic adds complexity; for outdoor permanent signage, standard front-print + lamination is typically appropriate

## Industry-standard production sequence [industry_standard]

The sequence for subsurface print:

1. **Prepress with image reversal**: design file's image must be MIRRORED (reversed horizontally) before sending to the press. This is the critical prepress step — if the file isn't reversed, the printed graphic reads backwards when viewed through the glass.
2. **Substrate prep**: clear acrylic substrate (typically 1/4 inch for signage); clean back surface thoroughly (no oils, dust, fingerprints that affect adhesion)
3. **Print**: HP Latex R2000 direct print on the back surface OR latex print on optically-clear adhesive vinyl that mounts to the back surface
4. **White backer prep**: cut white backer material (typically PVC sheet, ACM, or opaque white vinyl on substrate)
5. **Mount white backer**: bond white backer behind the printed surface — this is what makes the subsurface graphic visible. Without white backer, the graphic appears against whatever's behind the glass (which could be a wall, dark surface, or nothing).
6. **Edge finishing**: clear acrylic edges typically polished or treated for premium aesthetic; cut to final dimensions on CNC router
7. **Mounting hardware install**: typically stand-off mounting for the "floating signage" aesthetic that fits the subsurface print premium look

## HONBLUE production sequence [honblue_standard]

*(SME-review layer — prepress lead + Stan.)*

HONBLUE-specific notes:

- Standard prepress reversal workflow and verification
- Subsurface print profile per substrate (if HONBLUE has dedicated profiles)
- White backer material choice (likely PVC sheet given availability and cost)
- Typical project profile (lobby signage? corporate identity walls? hospitality room identification?)

## Failure modes [industry_standard]

- **Image not reversed in prepress**: graphic reads backwards through the glass. The failure mode is catastrophic; reprint required. Prevention: prepress checklist; verification by reverse-reading the proof.
- **Print quality differs from front-printed expectation**: subsurface print viewed through clear acrylic looks slightly different than front-printed; customer may be surprised. Prevention: customer education on visual difference; proof on substrate before production.
- **White backer misalignment**: when backer doesn't perfectly align with the printed area, edges of graphic appear hollow against wall behind. Prevention: precise backer cutting; jig-aligned mounting.
- **Adhesive failure between print and backer**: subsurface graphic separates from backer over time. Prevention: appropriate adhesive system; clean substrate prep.
- **Acrylic edge yellowing or wear**: edges of clear acrylic may show wear over time; polished edges look premium when new but require care. Prevention: flame-polish or buff-polish edges; customer education on care.
- **Lighting changes appearance**: subsurface graphic viewed through acrylic looks different in different lighting; particularly noticeable under fluorescent vs. natural light. Prevention: lighting consideration at design and proofing.

## Related entries

- Substrates this prints on:
  - `acrylic-sheet` — primary substrate (clear cast acrylic for premium subsurface signage)
  - `3m-ij8150-clearview` — clear adhesive vinyl for subsurface application
- Substrates this requires (backer):
  - `pvc-sheet` — typical white backer (cost-efficient)
  - `aluminum-composite-material` — premium white backer for high-tier installations
- Upstream workflows:
  - `prepress-file-prep` — with image reversal critical step
- Containing/parent workflows:
  - `flatbed-print-hp-r2000` — print runs on R2000 in subsurface mode
  - `latex-print-hp-latex` — for adhesive vinyl subsurface variant
- Downstream workflows:
  - `mount-rigid-to-substrate` — backer mounting
  - `cnc-router-fabricate` — substrate cutting and edge finishing
- Labor: `prepress-labor`, `finishing-labor` (subsurface assembly)
- Application entries using this workflow:
  - `flat-sign` (Premium Architectural Flat Sign composition)
  - `dimensional-letters` (some compositions use subsurface for dimensional aesthetic)
  - `backlit-signage` (some illuminated configurations use subsurface principles)

## Notes and history

Subsurface print is a premium-tier production technique that delivers a meaningfully different visual outcome from standard front-surface print. The dimensional "floating signage" aesthetic is a sales differentiator vs. flat printed signs. Cost premium is justified by the protection (print never gets touched/damaged) plus the architectural aesthetic.

For HONBLUE positioning, subsurface print capability extends the premium architectural signage offering. The honblue.com signage page example shows HONBLUE actively delivers this; the technique is well-established but worth documenting distinctly because of the prepress and assembly workflow differences.

**Action items:**

1. Document HONBLUE typical subsurface-print customer scenarios
2. Document HONBLUE subsurface-print Caldera profiles per substrate
3. Document HONBLUE white-backer material standards
4. Develop customer-facing materials showing subsurface vs. front-print visual comparison
