---
id: prepress-labor
display_name: Prepress Labor (file prep, color management, customer proof cycle)
labor_category: prepress
crew_size: 1
source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Industry-standard prepress labor profile sourced from PRINTING United Alliance technical
  guides, Idealliance G7/GRACoL certification curriculum, and trade press consensus on
  prepress operator skill profiles. The prepress role is consistent across LFG, CP, and DP
  shops; HONBLUE may have specific role definitions or skill-tier subdivisions worth
  documenting separately.
  GAPS that need verification:
  (1) HONBLUE's actual prepress role structure — single prepress operator? team? rotating coverage?
  (2) HONBLUE's prepress skill tiering — entry-level vs. lead vs. specialist?
  (3) HONBLUE's customer-facing proof approval process and how it routes through prepress
  (4) HONBLUE's typical prepress labor-hour distribution across job types
  RECOMMEND: confirm prepress role structure and customer-facing workflow with operations lead.
  P2 refresh (2026-06-10): aligned with P-Taxo Step 4 substrate additions + P8 new products. Notable prepress work added: reverse-print discipline for second-surface window + TexWalk floor + backlit color correction for translucent media + multi-language interpretive panels (English+Hawaiian+Japanese) + Native Hawaiian cultural content review pre-press gate.
status: draft
last_verified: 2026-06-10
last_verified_by: Henry (P2 refresh — P-Taxo Step 4 + P8 alignment)

typical_duration_band:
  small_job: 15-45 min (simple repeat work, known customer, good file)
  medium_job: 1-3 hours (new customer, standard work, proof cycle)
  large_job: 3-8 hours (multi-piece projects, brand-critical color, complex tiling)

location: in_shop

certifications:
  - g7_certified (industry-standard prepress credential; not in current `certifications` vocabulary — flagging gap)

required_skills:
  - Adobe Creative Suite proficiency (Photoshop, Illustrator, InDesign)
  - PDF preflight tooling (PitStop or equivalent)
  - ICC color management
  - PMS / spot color matching with physical reference
  - Caldera or equivalent RIP operation
  - Customer file intake workflow management
  - Customer-facing communication on file issues

required_tools:
  - Calibrated color-managed display (Eizo ColorEdge, NEC SpectraView class)
  - Calibrated proof printer (G7/GRACoL-aligned)
  - Physical PMS reference books (Solid Coated, Solid Uncoated, Pastels & Neons, Process)
  - File intake portal / FTP / email channel
  - Production tracking system

typical_workflows:
  - prepress-file-prep

typical_applications:
  - fleet-wrap
  - wall-graphic
  - window-graphic
  - anti-graffiti-wrap
  - interpretive-panel
  - channel-letters
  - lightbox-cabinet-sign
  - monument-sign

complexity: standard
division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []
---

# Prepress Labor (file prep, color management, customer proof cycle)

## What it is [industry_standard]

The human work of converting customer-supplied artwork into press-ready production files. The prepress operator is the bridge between the customer's design intent and the shop's production capability. Responsibilities span file intake, file inspection and preflight, color management (assigning the correct ICC profile for the press + substrate combination), spot/PMS color matching, tiling for oversize output, customer-facing proof cycles, and writing the production work order that drives downstream workflow.

Prepress labor is upstream of every print job and largely sets the ceiling on output quality — a strong prepress operator catches problems before the press runs; a weak one passes problems through to be discovered at unload.

## When to use it [industry_standard]

Every print job consumes prepress labor. Variation is in depth:

- **Returning customer + known good file + same substrate as last time** → 15-30 min minimum-touch prepress
- **New customer + standard work + clean file** → 45-90 min including basic preflight and proofing
- **Brand-critical color work** → 2-3 hours including physical proof + customer approval cycle
- **Multi-piece projects** (e.g., a fleet rollout with branding consistency requirements across vehicles) → 3-6 hours coordinated prepress across the whole project

## What it covers [industry_standard]

Industry-standard scope of prepress labor:

- File intake and acknowledgment to customer
- File inspection and preflight against shop-standard checklist (resolution, color mode, fonts, links, bleed, trim)
- Customer communication on file issues — request remediation OR proceed with documented adjustments
- Color profile assignment matched to substrate + workflow
- Spot color / PMS matching against physical reference
- Tiling and panel sequencing for oversize output
- Proof generation (physical or digital soft-proof depending on job criticality)
- Customer proof approval cycle management
- Production work order generation
- Press-operator handoff
- Production file archival

## What it does NOT cover [industry_standard]

- **Original artwork creation** — prepress takes customer-supplied artwork and prepares it for press; original design is a separate service
- **Customer-side file remediation** — if customer files are too low-quality, prepress requests fix from customer rather than absorbing the work as un-quoted scope
- **Color matching beyond achievable gamut** — PMS specifications outside CMYK gamut produce out-of-gamut matches; prepress communicates this constraint, doesn't promise impossible matches
- **Brand strategy or design consultation** — prepress is technical preparation, not creative input
- **Press operation** — prepress hands off to press operator; running the press is `press-operator-labor`
- **Post-press work** — laminating, cutting, install are separate labor entries

The most common scope confusion: customer files that are unprintable as-supplied. Industry-standard practice is to surface this immediately and either bill the file remediation as added scope OR reject the file back to the customer.

## Industry-standard sequence [industry_standard]

Per PRINTING United Alliance / Idealliance prepress best-practice:

1. **File intake** — acknowledge receipt, log file in production tracking, note any customer special instructions
2. **Preflight** — automated check (PitStop or equivalent) plus manual inspection against shop checklist
3. **Issue triage** — if file has problems, communicate to customer with specific remediation requirements OR document and proceed
4. **Color management** — assign substrate + workflow ICC profile; verify spot colors map to gamut-accurate matches
5. **Tiling and layout** — for oversize work, plan tile sequence and seam placement
6. **Proof generation** — physical proof OR digital soft-proof per job color-criticality
7. **Customer proof approval** — deliver proof, manage approval cycle, document approval (signed proof or email acknowledgment)
8. **Production work order** — write press-ready specification including substrate, profile, mode, quantities, finish requirements, install location
9. **Press operator handoff** — deliver press-ready PDF/X-4 file, work order, approved proof reference
10. **Archive** — store production file and approved proof for the job lifecycle

## HONBLUE sequence and standards [honblue_standard]

*(SME-review layer — populated when prepress lead reviews.)*

(HONBLUE-specific deviations from industry standard, internal file intake workflow, customer-facing proof approval process, work order template, handoff procedure to press operators.)

## Prerequisites [industry_standard]

Industry-standard prerequisites before prepress labor begins:

- Customer-supplied artwork in usable format (production-quality file or accessible source files)
- Project specifications confirmed (substrate, dimensions, quantity, install location, due date)
- Color reference confirmed (PMS spec, brand guide, or customer-supplied color sample)
- Pricing and scope agreement in place (prepress shouldn't start on speculative work)

## Gotchas and field reality [honblue_standard]

*(SME-review layer — populated when prepress lead reviews.)*

Industry-standard prepress gotchas (Hawaii-agnostic, applicable in any shop):

- **Customer "small change" after proof approval**: any change after approval reopens prepress; document and rebill if material
- **PMS spec that's out of gamut**: customer specifies a PMS that can't be hit accurately in CMYK; surface immediately with closest-match alternative
- **Embedded vs. linked image issues**: customer files reference assets the prepress operator can't access; require collected-for-output files
- **Font licensing**: customer uses fonts the shop doesn't have licensed; convert to outlines or require font supply
- **Color expectation mismatch**: customer's display calibration differs from shop's; proof-on-substrate eliminates the disconnect for critical work

HONBLUE-specific prepress gotchas to be documented:

- Mainland customer expectations for lead time (mainland is faster than Hawaii for some workflows; prepress is sometimes the first touchpoint where this is calibrated)
- Brand customers with mainland-printed historical work; color consistency across mainland-Hawaii prints
- Recurring file-quality issues from specific customer industries (real estate? hospitality? marine?)

## Crew requirements [industry_standard]

Industry-standard prepress operator profile:

- **Skill floor**: Adobe Creative Suite advanced proficiency (Photoshop + Illustrator + InDesign + Acrobat), 2+ years prepress experience
- **Color management proficiency**: ICC profile workflow, understanding of CMYK gamut limits, comfortable with G7/GRACoL or equivalent standards
- **Industry credentials**: G7 Expert or G7 Professional certification preferred; PRINTING United Alliance training valuable
- **Customer-service skills**: prepress is customer-facing for file issues and proof approvals; technical-only operators struggle with this

Crew size: 1 — prepress is single-operator work per job. Larger shops have multiple prepress operators handling parallel jobs but each job is owned by one operator end-to-end.

## Tools and consumables [industry_standard]

Standard prepress workstation tool stack:

- High-quality color-managed display (Eizo ColorEdge or NEC SpectraView class)
- Color calibration hardware (X-Rite i1Display or equivalent), calibrated weekly to monthly
- Adobe Creative Cloud subscription (or equivalent for shops on alternate suites)
- Caldera or other RIP / proofing software
- PDF preflight software (PitStop or built-in Acrobat preflight)
- Physical PMS books (Solid Coated, Solid Uncoated, Pastels & Neons, Process), Pantone library updated per current revision
- Calibrated proof printer (separate device, G7-aligned)
- Production tracking system (job management software)

## Safety and compliance [industry_standard]

Office-environment workstation work. No specific safety or compliance requirements beyond standard ergonomic and visual-display considerations.

For MCS-warranted work, the prepress operator does NOT need installer certification — MCS coverage depends on the printer/ink/substrate/laminate/installer chain, not on prepress operation. However, the prepress operator's profile assignment can affect MCS eligibility if the wrong substrate profile is applied, so prepress contributes to MCS compliance through correct setup.

## Related entries

- Workflows this pairs with:
  - `prepress-file-prep` — the workflow this labor performs
- Applications this commonly serves:
  - All applications — every print job consumes prepress labor
  - `fleet-wrap`, `wall-graphic`, `window-graphic`, and all others
- Other labor steps sequenced with this:
  - `press-operator-labor` — downstream (separate entry, not yet drafted)
  - `finishing-labor` — further downstream (separate entry, not yet drafted)
  - `vehicle-wrap-install-full-2-person` — downstream
  - `wall-window-graphic-install` — downstream

## Notes and history

Prepress is sometimes underappreciated in shop staffing decisions — it's a back-office function that doesn't directly produce visible output. But output quality is set here. A 20-minute prepress shortcut can produce a reprint cycle that costs hours; a careful prepress operator who catches a color issue at proof saves the shop from a customer complaint and a press rerun.

HONBLUE-specific prepress role definition (lead vs. operator vs. specialist tiering) to be documented during operations lead review.

**Action items before this entry supports customer-facing operations:**

1. Document HONBLUE prepress role structure (single operator? team?)
2. Document HONBLUE prepress skill tiering and ownership for different job types
3. Document HONBLUE customer-facing proof approval workflow (delivery method, approval documentation, change-control process)
4. Document HONBLUE typical prepress labor-hour distribution across job types (for capacity planning)
5. Resolve `certifications` vocabulary gap — `g7_certified` is industry-standard but not in current enum
