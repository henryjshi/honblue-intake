---
id: ada-tactile-fabrication
display_name: ADA Tactile Fabrication (Grade 2 Braille and raised tactile elements)
workflow_category: fabricate
machine: cnc_router
source_type: industry_standard
confidence_score: 6
confidence_notes: |
  Sourced from industry-standard ADA signage fabrication practice as documented by ADA-signage
  specialists (BlinkSigns, ADAsigns.org, ADA Sign Frame, SignOptima, JustBrailleSigns) and the
  US Access Board's ADA Signs Guide (access-board.gov). The ADA technical specifications
  themselves are federal requirements (28 CFR Part 36; ADA Standards for Accessible Design)
  with state-level additions (California Title 24 is the most-cited state variation).
  Confidence is lower (6) than other workflows because the ada-tactile-fabrication process is
  highly specialized — most LFG shops outsource ADA work to specialty ADA fabricators OR
  invest in dedicated photopolymer / raster Braille equipment. Whether HONBLUE handles in-house
  or outsources materially affects the workflow.
  Note: machine field is set to cnc_router as a placeholder — ADA tactile fabrication may use
  CNC router (for cutting and recessing the base), photopolymer UV-cure equipment (for tactile
  elements), specialized raster Braille drilling stations, OR laser engraving. The machine enum
  doesn't currently have values for these specialty stations. Vocabulary gap.
  GAPS that need verification:
  (1) Does HONBLUE fabricate ADA signage in_house or outsource? CRITICAL.
  (2) If in_house, which method: photopolymer? raster Braille beads? CNC-routed appliqué?
  (3) If outsourced, which specialty ADA fabricator does HONBLUE partner with?
  (4) HONBLUE's experience with California Title 24 if applicable (California-spec projects)
  (5) HONBLUE's pricing approach for ADA work (high margin specialty? competitive with
      mainland online ADA shops?)
  RECOMMEND: this is the highest-priority SME question for the ADA application — clarify
  in_house vs. outsourced with Dave / production manager.
status: draft
last_verified: 2026-05-27
last_verified_by: Henry (Phase 1A draft from ADA signage specialist sources + US Access Board guide)

runs_substrates:
  - acrylic-sheet (most common ADA signage substrate; cast preferred for premium)
  - pvc-sheet (entry-tier ADA signage)
  - aluminum-composite-material (less common for ADA but used in some assemblies)
  - photopolymer-resin (NOT YET DRAFTED — the cured resin that forms tactile elements)

not_for_substrates: []
# Categorical exclusions (not specific substrate IDs):
# - All flexible roll substrates — ADA tactile fabrication requires rigid substrate
# - All banner substrates — same reason
# - Fasara and other pre-decorated window films — wrong substrate class

typical_input:
  - design file with text content, character specifications (sans serif uppercase per ADA), Braille translation
  - rigid substrate (typically 1/8" acrylic for ADA signage)
  - photopolymer resin OR Braille beads (depending on method)

typical_output:
  - finished ADA-compliant signage with tactile characters and Grade 2 Braille
  - dimensional accuracy within ADA spec (1/32" tactile raise; specific Braille dot dimensions)
  - ready for install with appropriate mounting hardware

upstream_workflows:
  - prepress-file-prep (specialty prepress for ADA — Braille translation, character specification)
  - cnc-router-fabricate (substrate base cutting; recessing for inset photopolymer)
  - flatbed-print-hp-r2000 (for visual elements; second-surface print on clear acrylic)

downstream_workflows:
  - sign-assembly (NOT YET DRAFTED) — final assembly including any non-tactile elements
  - rigid-sign-install (downstream labor; ada-signage-install variant)

typical_run_time_band:
  small_job: 30-90 min including setup (single 4x4 or 4x6 ADA room sign)
  medium_job: 2-4 hours (multi-sign batch, building floor's worth of room IDs)
  large_job: 1-3 days (full-building ADA program, large hospital or institutional install)

operator_skill_required: specialist-only
complexity: high_touch
caldera_profile: N/A
caldera_profile_notes: |
  ADA fabrication uses specialty equipment (photopolymer UV-cure stations, raster Braille
  drilling, CNC routing for substrate prep). Caldera is not involved in this workflow.

division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []
---

# ADA Tactile Fabrication (Grade 2 Braille and raised tactile elements)

## What it is [industry_standard]

The specialty fabrication workflow that produces ADA-compliant signage with tactile (raised) characters and Grade 2 Braille. ADA-compliant signage is required by federal law (28 CFR Part 36; ADA Standards for Accessible Design) for most permanent rooms and spaces in commercial, public, and institutional facilities — restroom identification, room numbers, floor identification, directional wayfinding, exit signage, and many other categories.

The federal ADA Standards specify precise dimensional requirements for tactile characters (1/32" minimum raised depth, uppercase sans-serif, specific size and stroke-width ratios) and for Grade 2 Braille (specific dot dimensions: 0.025" dot height, 0.100" intra-cell spacing, 0.200" inter-cell, 0.300" between corresponding dots in adjacent cells). California adds Title 24 requirements with slightly modified Braille geometry. Failure to meet these specs makes signage non-compliant and exposes the building owner to ADA-related legal liability.

The fabrication process varies — photopolymer (UV-cured resin formed against a master), raster Braille (drilled holes with inserted Braille beads), CNC-routed appliqué (separate tactile elements applied to substrate), and laser engraving (specific applications). Photopolymer is the premium method and produces the highest-durability ADA signage; raster Braille is more common in mid-tier ADA work; appliqué methods are used in some specialty applications.

## When to use it [industry_standard]

Required for any signage that must be ADA-compliant:

- **Permanent room identification** — restroom signs, conference rooms, offices, mechanical rooms (any permanent space identification)
- **Floor identification** — elevator floor signs, stairwell floor signs
- **Directional wayfinding** that includes tactile elements
- **Exit signage** — exit, exit route signage where ADA tactile is required
- **Public service identification** — accessibility-related signage, mandatory public information
- **Accessibility wayfinding** — directional signage for accessible routes

Common buyer scenarios:

- "We need restroom signs for our new building" → ADA-compliant restroom signage with tactile + Braille
- "Our hospital needs room ID signage throughout the building" → batch ADA room IDs
- "We're remodeling and need updated wayfinding meeting current ADA spec" → wayfinding ADA program
- "Building permit requires ADA signage" → code-compliance driven order

## When not to use it [industry_standard]

- **Decorative or marketing signage** with no ADA requirement — use standard flat sign workflow
- **Temporary or short-term signage** — ADA doesn't require tactile on temporary signage
- **Vehicle, fleet, or floor graphic applications** — wrong substrate class
- **Banner or window graphic** — wrong category
- **Signage with no permanent identification function** — directional advertising, promotional, or aesthetic signage doesn't typically require ADA tactile

## Equipment specifications [industry_standard]

HONBLUE's specific ADA fabrication setup needs documentation. Industry-standard ADA fabrication methods:

**Photopolymer method (premium, most common in dedicated ADA shops):**

- UV-curable resin (specific photopolymer formulations for ADA tactile)
- Master form (negative of the tactile/Braille pattern; often photo-etched or precision-machined)
- UV exposure unit (mercury vapor or LED UV)
- Cure time and dimensional accuracy specifications per resin manufacturer
- Result: precise dimensional tactile elements bonded to substrate; long-life durability (within-2% accuracy over 10+ years per industry claims)

**Raster Braille method (common mid-tier):**

- CNC drilled or precision-drilled holes at Grade 2 Braille spacing
- Braille beads (typically acrylic) inserted into holes
- Adhesive secured
- Result: properly-spaced Braille; tactile characters typically routed separately or appliqué
- More cost-effective than photopolymer but more labor-intensive per sign

**CNC-routed appliqué method:**

- Tactile characters routed from secondary acrylic or other substrate
- Routed characters bonded to base substrate
- Braille typically raster method on the same substrate
- Result: dimensional tactile characters; visible character/base seam at close inspection

**Laser engraving method:**

- Engraves text or pattern; can produce tactile-depth engraving with specific lasers
- Less common for ADA tactile because dimensional consistency is harder than photopolymer
- Used for some specialty ADA applications

References: ADA Standards for Accessible Design (federal); US Access Board ADA Signs Guide (access-board.gov); BlinkSigns Guide to Selecting & Implementing ADA Compliant Signage; ADAsigns.org technical guides; Sign Frame California Title 24 ADA Guidelines; SignOptima ADA Braille FAQs; JustBrailleSigns ADA resources.

## Industry-standard production sequence [industry_standard]

The consensus industry sequence for photopolymer ADA fabrication (the premium method):

1. **Design file with ADA-compliant text** — uppercase sans-serif at correct height; Braille translation generated and verified (Grade 2 Braille is contracted English; specialized software produces correct dot patterns)
2. **Substrate preparation** — typically 1/8" cast acrylic cut to final sign size; recessed area routed if photopolymer will be inset rather than surface-applied
3. **Master / template creation** — photo-etched or precision-machined master with the inverse pattern of tactile elements and Braille dots
4. **Photopolymer resin application** — resin poured or laid into master template
5. **Substrate-to-master alignment** — substrate pressed against master with resin between
6. **UV cure** — UV light cures resin in place; cure time per resin spec
7. **Demolding** — substrate with cured tactile elements removed from master
8. **Visual inspection** — verify dot dimensions, character heights, dimensional spec compliance
9. **Visual print or appliqué of non-tactile elements** — second-surface print on clear acrylic for sub-text, color coding, pictograms (these don't need to be tactile per ADA)
10. **Final QC** — verify ALL ADA dimensional specs (tactile depth, Braille spec, character spec); document compliance
11. **Stage for assembly and install**

For raster Braille method, the sequence substitutes drilling + bead insertion for the photopolymer steps; tactile characters are typically routed separately and applied as appliqué.

Industry-standard QC for ADA signage: dimensional verification (calipers, dot-spacing gauges); compliance documentation per code section; Braille translation verification (Braille proofreading by certified Braille proofreader for premium work).

## HONBLUE production sequence [honblue_standard]

*(SME-review layer — populated when Dave / production manager reviews.)*

CRITICAL CLARIFICATION needed:

- Does HONBLUE fabricate ADA signage in_house? If yes, which method (photopolymer, raster Braille, appliqué)?
- If outsourced, which specialty ADA fabricator does HONBLUE partner with?
- What's HONBLUE's quality control process for ADA dimensional compliance?
- Does HONBLUE handle California Title 24 projects (slightly different Braille geometry; less common in Hawaii but possible for mainland clients)?

If HONBLUE outsources ADA fabrication, the workflow is meaningfully different from in-house LFG work:

- HONBLUE handles design / prepress / customer-facing
- ADA fabrication outsourced to specialty shop
- HONBLUE handles assembly (if final assembly requires HONBLUE-produced components) and install
- Pricing structure includes outsource cost passthrough

## Machine settings [honblue_standard]

*(SME-review layer.)*

If in-house photopolymer:
- UV exposure parameters per resin manufacturer
- Master template inventory (often built up over time per sign program)
- Resin batch tracking and shelf life

If in-house raster Braille:
- CNC router drilling parameters for Braille bead holes
- Bead inventory and color matching
- Tactile character routing parameters

## Run-time observations [honblue_standard]

*(SME-review layer.)*

ADA fabrication run-time depends heavily on method and shop setup:

- Photopolymer: efficient for batch runs; setup cost per master is significant but per-sign cost low
- Raster Braille: more labor per sign; better for low-volume or one-off
- Outsourced: outsource lead time dominates (typically 1-3 weeks plus freight)

HONBLUE-specific observations to be documented during SME review.

## Failure modes [industry_standard]

- **Dimensional non-compliance**: tactile depth less than 1/32", Braille dot dimensions out of spec, character height/stroke ratios incorrect. Result: ADA non-compliance, building inspector failure, potential legal liability for customer. Prevention: rigorous dimensional QC; calipers and Braille gauges.
- **Braille translation errors**: incorrect Grade 2 Braille (Grade 2 is contracted English with abbreviations; computer translation can produce errors). Prevention: Braille proofreader verification on premium work; software validation against known good output.
- **Wrong Braille variant for jurisdiction**: California Title 24 has modified Braille geometry vs. federal ADA standard; specifying federal Braille on a Title 24 project produces non-compliance. Prevention: jurisdiction verification at quote.
- **Photopolymer adhesion failure**: photopolymer can delaminate from substrate over years if cure or surface prep is inadequate. Prevention: appropriate resin/substrate combination; documented cure parameters.
- **Raster Braille bead loss**: beads can come out over time with wear and tactile contact. Prevention: adequate adhesive; appropriate bead-to-hole fit.
- **Color or contrast non-compliance**: ADA also requires character-to-background contrast ratio (70% minimum per ADA Standard); incorrect color choice fails compliance even with correct dimensional specs. Prevention: contrast verification at design.
- **Mounting location non-compliance**: ADA specifies mounting height and clear-space requirements at door locations; sign correctly fabricated but installed at wrong height fails compliance. Prevention: install protocol (separate from this fabrication workflow but related; see ada-signage-install).

## Hawaii / environmental notes [honblue_standard]

*(SME-review layer.)*

ADA signage is interior-only for most applications; Hawaii environmental considerations are minimal:

- Indoor low-UV environment doesn't stress photopolymer or substrate
- Humidity can affect photopolymer cure if not climate-controlled during fabrication
- Hawaii's commercial construction pipeline (hotels, hospitals, schools, offices) drives steady ADA demand
- California Title 24 is rare in Hawaii — Hawaii follows federal ADA standard, not Title 24

HONBLUE-specific observations to be documented during SME review.

## Related entries

- Substrates this fabricates:
  - `acrylic-sheet` — primary ADA substrate; cast acrylic preferred for premium photopolymer
  - `pvc-sheet` — entry-tier ADA substrate
  - `aluminum-composite-material` — less common; sometimes used as backer for complex ADA assemblies
- Upstream workflows:
  - `prepress-file-prep` — design and Braille translation
  - `cnc-router-fabricate` — substrate base preparation
- Downstream workflows:
  - sign-assembly (NOT YET DRAFTED) — multi-piece assembly
- Labor associated:
  - finishing-labor (NOT YET DRAFTED) — operator performs ADA fabrication if in-house
- Reference documents:
  - none in current KB; future reference entry for ADA Standards summary would be valuable
- Application entries that use this workflow:
  - `ada-signage` — primary application

## Notes and history

ADA-compliant signage is a specialized segment within rigid signage — federal code requirements make it strictly compliance-driven rather than aesthetic-driven, and the specialized fabrication equipment creates a moat that limits competitor entry. Specialty ADA shops (national-scale shops like ASI, regional Signs By Tomorrow, online players like ADA Signs / JustBrailleSigns) compete with full-service LFG shops on price and lead time.

For HONBLUE positioning, the critical strategic question is whether to invest in in_house photopolymer or raster Braille capability (with associated equipment and skill investment) OR maintain an outsource relationship and compete on Hawaii-local service and full-project bundling. The decision affects margin, lead time, and the ability to handle ADA projects within commercial-TI bundles.

**Action items before this entry supports customer-facing operations:**

1. CRITICAL: clarify HONBLUE ADA fabrication mode (in_house vs. outsourced) — this is the highest-priority SME question for the ADA segment
2. If in_house, document method (photopolymer/raster Braille/appliqué) and equipment
3. If outsourced, document specialty ADA fabricator relationships
4. Document HONBLUE Braille translation and proofreading process
5. Document HONBLUE ADA QC standards and compliance documentation
6. Develop customer-facing ADA process and timeline
7. Consider drafting ADA Standards reference entry for the KB (similar to MCS warranty bulletin reference)
