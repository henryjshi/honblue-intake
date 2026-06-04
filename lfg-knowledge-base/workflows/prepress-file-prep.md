---
id: prepress-file-prep
display_name: Prepress File Prep (intake, color management, proofing, tiling)
workflow_category: prepress
machine: hp_indigo
source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Industry-standard prepress practice is well-documented across PRINTING United Alliance,
  Idealliance G7/GRACoL color management standards, and trade press. Content is sourced from
  consensus practice; no single manufacturer document drives this workflow because it's the
  shop-level discipline that converts customer-supplied files into press-ready output.
  Note: machine field is set to hp_indigo as a placeholder — prepress is not press-specific.
  Prepress workstations are typically dedicated systems (e.g., a Mac running Caldera + Adobe
  Creative Suite + ColorSync); the workflow_category enum tags this as `prepress` correctly,
  but the `machine` enum doesn't have a "prepress_workstation" or "no_machine" value. This
  is a vocabulary gap — flagging for review. The hp_indigo placeholder is misleading; consider
  extending the machine enum or making the field optional for prepress workflows.
  GAPS that need verification:
  (1) HONBLUE's specific prepress tool stack (Caldera version, color profile suite, proofing system)
  (2) HONBLUE's color management standards (G7-aligned? proofing protocol?)
  (3) HONBLUE's customer-side file intake standards and acceptance criteria
  (4) HONBLUE's tiling and panel-sequencing rules for oversize work
status: draft
last_verified: 2026-05-27
last_verified_by: Henry (Phase 1A draft from industry-standard practice)

runs_substrates: []
not_for_substrates: []

typical_input:
  - customer-supplied artwork (PDF, AI, PSD, INDD, raster files)
  - approved color reference (PMS, brand guide, color sample)
  - dimensions and quantities
  - substrate specification (or substrate decision required)
  - install / use context (drives color and ink decisions)

typical_output:
  - press-ready PDF (typically PDF/X-4)
  - color profile matched to substrate + workflow
  - tiled artwork if oversize
  - customer-approved proof or proof-waiver
  - production work order with substrate, workflow, and finish specifications

upstream_workflows: []
downstream_workflows:
  - latex-print-hp-latex
  - uvgel-print-canon-colorado
  - zund-contour-cut

typical_run_time_band:
  small_job: 15-45 min
  medium_job: 1-3 hours (color management, tiling, customer proof cycle)
  large_job: 3-8 hours (multi-piece projects, color-critical brand work, complex tiling)

operator_skill_required: advanced
complexity: standard
caldera_profile: N/A (Caldera RIP profile is configured during print workflow, not prepress)
caldera_profile_notes: |
  Prepress prepares files for the appropriate Caldera profile but doesn't select it — that's a
  press operator decision. Prepress identifies which substrate + workflow combination the job
  is running on so the press operator can apply the matching profile.

division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []
---

# Prepress File Prep (intake, color management, proofing, tiling)

## What it is [industry_standard]

The prepress workflow converts customer-supplied artwork into press-ready production files. It sits upstream of every print workflow in the shop and is the single most-leveraged step in print quality outcomes — a good prepress operator catches problems that would otherwise produce reprints, while a weak prepress operator passes those problems downstream.

Across the LFG industry, prepress encompasses file intake, file inspection, color management (including profile assignment matched to substrate and printer), tiling for oversize output, proofing (digital or physical), customer approval cycles, and the production work order handoff to the press operator.

## When to use it [industry_standard]

Every print job runs through prepress. It is not optional and not skipped for "simple" or "rush" jobs — even a small same-day rush still requires file inspection, color management, and a production work order before the press operator can run it. The variation is only in depth: a returning customer with a known file format and proven color match may complete prepress in 15 minutes; a new customer with brand-critical color requirements may take 2-3 hours including proof cycles.

## When not to use it [industry_standard]

Not applicable to substrates and work that bypass print — e.g., Fasara decorative film installs where the customer selects a pre-decorated SKU from the 3M catalog. For those workflows, the analogous step is design selection + dimension specification, not prepress file prep.

## Equipment specifications [industry_standard]

Industry-standard prepress workstation requirements:

- **Hardware**: high-quality color-managed display (typically Eizo ColorEdge or NEC SpectraView class), calibrated regularly
- **Software**: Adobe Creative Cloud (Photoshop, Illustrator, InDesign), Caldera or equivalent RIP, color management suite (X-Rite or Eizo ColorNavigator), PDF preflight tools (Enfocus PitStop or similar)
- **Color reference**: physical PMS books (Solid Coated, Solid Uncoated, Pastels & Neons, Process), updated to current Pantone library version
- **Proofing**: calibrated proof printer (often a separate device producing G7/GRACoL-calibrated proofs) or digital soft-proofing where customer-approved
- **Color management**: ICC profiles for each press + substrate combination; G7-aligned or GRACoL-aligned process consistency

## Industry-standard production sequence [industry_standard]

Per PRINTING United Alliance / Idealliance G7 best-practice guidance:

1. **File intake** — receive customer file via approved channel (FTP, email, portal); log file in production tracking system
2. **File inspection (preflight)** — verify resolution (typically 100-150 ppi at final size for LFG output), color mode (CMYK for press), fonts (embedded or outlined), linked assets, bleed and trim marks, transparency flattening status
3. **Customer file issues triage** — if file has problems (low resolution, RGB-only, missing fonts, brand colors specified as RGB), notify customer with specific remediation request OR proceed with documented adjustments and customer approval
4. **Color management** — assign output ICC profile matched to (a) the specific press and ink set the job will run on, and (b) the specific substrate (including laminate if laminated). For 3M MCS work, use 3M-approved or HP-recommended profiles.
5. **PMS / brand color matching** — match spot colors to substrate + press combination using physical PMS reference; document any colors that cannot be hit accurately due to gamut limitations
6. **Tiling and panel sequencing** — for output wider than press width (typical Latex/UVgel is 60" max), tile artwork into panels with overlap, seam orientation considered for install
7. **Proofing** — produce physical proof OR digital soft proof depending on color-criticality of job; deliver to customer for approval; document approval
8. **Production work order** — write press-ready specification: substrate, workflow, profile, tile sequence, quantities, finishing instructions, install location/contact, due date, special handling notes
9. **Handoff to press operator** — final PDF/X-4 file (or equivalent), work order, customer-approved proof, profile reference

## HONBLUE production sequence [honblue_standard]

*(SME-review layer — populated when prepress lead reviews. Default state uses industry-standard sequence above.)*

(HONBLUE-specific deviations from industry standard, internal file intake portal or process, customer-facing proof approval workflow, work order template, handoff procedure to press operators.)

## Machine settings [honblue_standard]

*(SME-review layer.)*

Prepress-specific tool versions and configurations to document:

- Caldera version and ICC profile library
- Color management standard alignment (G7? GRACoL? custom HONBLUE standard?)
- PMS library version (Pantone updates periodically; outdated books cause color mismatch)
- Proof printer make/model and calibration cadence
- Customer file intake portal (if any) and acceptance file size/format

## Run-time observations [honblue_standard]

*(SME-review layer.)*

Prepress run time is highly variable:

- Simple repeat jobs with known good files: 15-30 min
- New customer, standard work, file in good shape: 45-90 min
- Brand-critical color with proof cycle: 2-4 hours including customer turnaround time
- Multi-piece complex projects with custom color profiling: 4-8 hours

HONBLUE-specific observed throughput and bottleneck patterns to be documented during prepress lead review.

## Failure modes [industry_standard]

- **Customer file resolution too low**: most common upstream issue. Web-resolution (72 ppi) artwork prints visibly soft at large format. Industry-standard prevention: customer-side file requirements documented in intake guide; preflight catches at intake.
- **RGB-only file pushed to press**: color shift between intended and printed output. Industry-standard prevention: preflight catches and converts with documented profile, OR file rejected back to customer for CMYK conversion.
- **Spot colors not specified**: brand colors in raster form rather than as named Pantone references; color match becomes guesswork. Industry-standard prevention: customer-side brand-color specification, OR proofing cycle with customer color approval.
- **Missing bleed**: artwork sized exactly to trim with no bleed; cut/trim errors produce white edges. Industry-standard prevention: preflight catches, prepress adds bleed where artwork allows or rejects back to customer.
- **Font issues**: linked fonts not embedded, or licensed fonts the shop doesn't have. Industry-standard prevention: convert text to outlines OR collect for output with all linked assets, OR confirm font availability with customer.
- **Tiling errors**: seams placed across faces, logos, or hi-detail areas. Industry-standard prevention: deliberate seam placement at panel breaks, neutral colors, or out-of-sight areas; customer review of tile plan before print.
- **Color profile mismatch press-to-substrate**: profile applied for wrong substrate or wrong laminate; printed output looks correct on press but shifts after lamination or final assembly. Industry-standard prevention: profile assignment includes laminate consideration; proof to laminated sample for critical jobs.
- **Late customer file changes**: customer "small change" after prepress approval reopens the entire workflow. Industry-standard prevention: change-control discipline; document approval status; re-run prepress for material changes.

## Hawaii / environmental notes [honblue_standard]

*(SME-review layer.)*

Prepress is climate-insensitive (indoor, climate-controlled workstation). Hawaii-specific considerations are operational rather than environmental:

- Mainland customers don't always know Hawaii lead times — prepress is sometimes the first touchpoint where mainland-customer expectations need to be calibrated
- Brand customers with mainland-printed historical work want consistency — color match across mainland-Hawaii is a recurring prepress challenge
- HONBLUE-specific observations to be documented during prepress lead review

## Related entries

- Substrates this runs: N/A (prepress runs files, not substrates; output goes to print workflows)
- Upstream workflows: none (prepress is the entry point)
- Downstream workflows:
  - `latex-print-hp-latex` — primary downstream print path
  - `uvgel-print-canon-colorado` — alternative downstream print path
  - `zund-contour-cut` — for cut-only work
- Labor associated:
  - `prepress-labor` — human work for this workflow

## Notes and history

Prepress is the most-leveraged single workstation in any LFG shop — quality is set here, downstream workflows largely consume what prepress produces. Industry-standard practice has converged around PDF/X-4, G7/GRACoL color management, and Caldera-class RIP software; the variation between shops is in customer-facing workflow (intake portal, proof cycle, change-control) rather than in technical fundamentals.

For HONBLUE specifically, the prepress operator role bridges sales (customer file intake, proof cycles) and production (work order handoff, profile assignment). The skill profile is hybrid: technical (color management, file inspection) plus customer-service (interpreting and managing customer expectations on file quality and color match).

**Action items before this entry supports customer-facing operations:**

1. Document HONBLUE's specific prepress tool stack (Caldera version, color suite, proofing system)
2. Document HONBLUE's color management standard (G7-aligned? GRACoL? custom?)
3. Document HONBLUE's customer file intake workflow and acceptance criteria
4. Develop customer-facing "file prep guide" handout from this entry's industry-standard content
5. Resolve the `machine` enum gap — prepress workflows don't fit the current machine list
