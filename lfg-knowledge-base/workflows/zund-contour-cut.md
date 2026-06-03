---
id: zund-contour-cut
display_name: Zund Contour Cut (digital flatbed cutter)
workflow_category: cut
machine: zund
source_type: manufacturer_stated
confidence_score: 7
confidence_notes: |
  Sourced from Zund's official product documentation (zund.com), Zund G3/S3/D3 technical data
  sheets, and trade-industry overview of Zund cutters (Sollex Blog, ERPA, Zund DK).
  Zund documentation is publicly accessible.
  HONBLUE-machine gap: HONBLUE owns a Zund cutter (specific series — G3, S3, or D3 — needs
  confirmation, plus the specific cutter size within the series. The Zund line includes 11
  different G3 sizes alone). The machine size affects max cut dimension and throughput.
  GAPS that need verification:
  (1) HONBLUE's specific Zund series and size
  (2) Which cutting modules HONBLUE has equipped (oscillating, drag, router, creasing, etc.)
  (3) HONBLUE's typical workflow input — is contour cut done on laminated print, raw print,
      or rigid? affects cut module selection
  (4) HONBLUE's typical cut throughput per job complexity
  (5) Software workflow — Zund Cut Center, Caldera integration, or other
  RECOMMEND: confirm Zund model, modules, and software stack with finishing operator.
status: draft
last_verified: 2026-05-27
last_verified_by: Henry (Phase 1A draft from Zund product documentation)

runs_substrates:
  - 3m-ij180cv3
  - 3m-ij40
  - 3m-envision-lx480mc
  - 3m-ij180mc-10ur
  - 3m-8170-perforated-window
  - 3m-ij8150-clearview
  - 3m-8519-laminate
  - 3m-8518-laminate

not_for_substrates:
  - 3m-fasara-glass-finishes
  - 3m-primer-94

typical_input:
  - laminated or unlaminated printed roll
  - cut path file (typically vector PDF or Zund-specific format) from prepress
  - work order specifying cut depth, contour spec, kiss-cut vs. through-cut

typical_output:
  - contour-cut decals on liner (for kiss-cut)
  - through-cut shaped pieces (for application-ready decals or labels)
  - weeded sheets ready for transfer tape and install

upstream_workflows:
  - latex-print-hp-latex
  - uvgel-print-canon-colorado
  - laminate-roll-overlaminate

downstream_workflows: []

typical_run_time_band:
  small_job: 10-30 min including setup
  medium_job: 30-90 min
  large_job: 90 min - 3+ hours

operator_skill_required: standard
complexity: standard
caldera_profile: N/A (Caldera is print workflow; Zund uses its own Cut Center or RIP plugin)
caldera_profile_notes: |
  Zund cut workflow is driven by Zund Cut Center software (or a Caldera plugin that exports
  to Zund). The "profile" equivalent is the cut method file: cut path, blade selection,
  pressure, speed, and depth. SME review should document HONBLUE's typical cut methods per
  substrate.

division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []
---

# Zund Contour Cut (digital flatbed cutter)

## What it is [manufacturer_stated]

Zund is the industry-leading manufacturer of digital flatbed cutters used in LFG production for contour cutting, kiss cutting, through cutting, scoring, routing, and creasing operations. Per Zund's product documentation, the Zund cutting systems are modular — a single Zund machine can be equipped with multiple cutting tools (oscillating knife, drag knife, router, electric oscillating tool, creasing wheel, V-cut for foam composites, etc.) and switched between modules as the job demands.

The Zund product line includes:

- **G3 series**: 11 different cutter sizes, flexible and expandable, the most-deployed Zund in LFG shops
- **S3 series**: compact, cuts materials up to 25mm thick, suited for prototype and small-batch
- **D3 series**: dual-beam configuration with two independent beams (each carrying up to three modules) for high-throughput parallel processing
- **L3 series**: larger-format

For HONBLUE the Zund is typically the final step before install for any contour-cut, kiss-cut, or shaped output — decals, lettering, custom-shaped graphics, fleet number plates, window-applied logos, floor graphics with shaped edges, etc.

## When to use it [industry_standard]

The right workflow for:

- **Vehicle decals and cut lettering** — contour-cut shapes from printed and laminated roll
- **Vehicle wrap kits** — panels and trim pieces cut to size before install
- **Cut window graphics** — printed and contour-cut logos, lettering, hours-of-operation
- **Floor graphics** — shaped floor decals cut from printed and laminated floor film
- **Trade show booth components** — cut shapes from printed media for backdrop or stand-up display
- **POP and retail signage** — shaped point-of-purchase pieces, shelf talkers, hang tags
- **Architectural graphics** — cut logos, dimensional letter blanks (without router; router workflow is separate)
- **Custom-shaped decals** for any application requiring non-rectangular output

The Zund is the default cutting workflow for flexible roll output. Rigid material cutting (acrylic, ACM, dibond, corrugated-polypropylene routing) typically goes through the CNC router or — for thinner rigid — through the Zund with the router module if equipped.

## Sub-modes (customer-facing intake language) [industry_standard]

The Zund handles several cut modes from the same machine. They share workflow, labor, and equipment but customers ask for them by different names — surface these in intake routing.

- **`die-cut`** — through-cut to a custom shape. Customer language: "die-cut stickers," "custom shape signs," "cut to shape." Standard contour cut technique. Same Zund job as default contour.
- **`kiss-cut`** — cuts through the face material but not through the backer / liner. Used for sheet stickers, peel-off labels, decals on transfer paper. Different blade depth setting from die-cut; same machine and labor.
- **`through-cut`** — fully cuts both face and backer; equivalent to die-cut on most jobs but called out separately when customer specifies. Default for rigid substrate cuts.
- **`score`** — partial-depth cut creating a fold line without separating. Used for table tents, card folds, dimensional letter mock-ups, presentation pieces. Score-and-fold workflow follows the cut.
- **`perforated-cut`** — series of small through-cuts with tabs between, allowing tear-off. Used for tear-off cards, ticket stubs, response-card promotional work. Specialty mode.
- **`cut-vinyl-only`** (no print) — Zund cuts adhesive vinyl that has not been printed; for customer-supplied cut files, vinyl lettering, custom decal shapes. Workflow skips the print step. Pairs with **weeding** finishing (see `finishing-labor` hardware/edge sub-modes).
- **`custom shape`** — complex outline cuts beyond standard rectangular contour. Implementation is the same as die-cut; the term is customer-facing distinction signaling complexity (file may need optimization).

Intake routing implication: a customer asking for any of these terms maps to this single workflow. Production differences are blade-depth, file-prep, and dwell-time variations within the same Zund operation.

## When not to use it [industry_standard]

- **Straight-line trimming on large rolls** — slitting blade on the laminator or a manual cutter is faster for simple trim
- **Pre-decorated film like Fasara** — Fasara is dimensioned at install, not pre-cut on the Zund
- **Cut work that requires precision below Zund's tolerance** — extremely fine detail may need a different cutter; verify against Zund spec
- **Cut work on substrates not in the Zund's compatibility list** — verify substrate compatibility before specifying

## Equipment specifications [manufacturer_stated]

From Zund's product documentation (verify against HONBLUE's specific Zund model):

- **Cut area**: varies by Zund model and size; G3 sizes range across 11 options; the XL-3200 (large G3) handles oversize panels
- **Cuttable thickness**: up to 25mm for S3; larger for G3 / D3 depending on module
- **Cuttable materials per Zund** (general G3 / S3 capability): films, vinyl, fabrics, paper, cardboard, acrylic, plastic, rubber, foam, composite panels, aluminum (with appropriate module), some metals
- **Available modules**:
  - **Drag knife** — standard for thin films and vinyl contour cutting
  - **Electric Oscillating Tool (EOT)** — soft-to-medium-density materials, high speed
  - **Universal Cutting Tool (UCT)** — adjustable for various film types
  - **Pneumatic Oscillating Tool (POT)** — heavier materials, foam, rubber
  - **Router** — rigid substrate cutting and dimensional letter blank cutting
  - **Creasing wheel** — folding cardboard, packaging
  - **V-cut** — angled cuts for composite panel folding
  - **Punch** — perforation, decorative cuts
- **Automatic tool initialization (ITI)**: integrated system that determines correct processing depth for each tool
- **Vacuum table**: holds substrate in place during cutting
- **Software**: Zund Cut Center is the proprietary RIP/cut-control software; integrations with Caldera, Onyx, and Adobe Illustrator are common in production environments

References: Zund.com product pages (G3, S3, D3 series); Zund technical data sheets; Sollex Blog Zund overview.

## Industry-standard production sequence [industry_standard]

The consensus LFG-industry sequence for Zund contour-cutting:

1. **Job intake** — receive cut path file (typically vector PDF with separate registration marks or "cut layer") from prepress; receive printed/laminated roll output from upstream workflow
2. **Roll-to-sheet conversion** (if applicable) — for sheet-fed Zund work, cut printed roll into sheet-sized pieces; for roll-fed Zund work, feed directly
3. **Cut path verification** — open cut path in Zund Cut Center; verify alignment, cut paths, registration marks, and tool selection
4. **Tool selection and setup** — select appropriate module (drag knife for thin film; EOT for thicker; router for rigid) and verify module is installed
5. **Substrate loading** — place printed roll or sheet on vacuum table; align registration marks with Zund's optical recognition
6. **Cut-method setup** — set blade pressure, speed, depth (kiss-cut vs. through-cut); verify on test pattern if new substrate
7. **Run the cut** — Zund cuts according to the cut path; operator monitors for tracking issues
8. **Quality verification** — check cut accuracy, blade depth correctness (no scoring of liner on kiss-cut; full through on through-cut)
9. **Output handling** — for kiss-cut work, weed (remove background) leaving decal on liner; for through-cut work, separate pieces from waste
10. **Stage for install or ship** — output is ready for application transfer tape (kiss-cut) or direct install/ship (through-cut)

Industry-standard QC: visual inspection of first cut output for cut accuracy; full job inspection on long runs.

## HONBLUE production sequence [honblue_standard]

*(SME-review layer — populated when finishing operator reviews.)*

(HONBLUE-specific deviations from industry standard, internal handoff from laminator to Zund, cut path file conventions in prepress, QC checklist.)

## Machine settings [honblue_standard]

*(SME-review layer.)*

Cut method settings per substrate to be documented:

- **3M IJ180Cv3 + 8519 laminated** (kiss-cut for decals): blade type, pressure, speed, depth TBD
- **3M IJ40 laminated** (kiss-cut for decals and lettering): TBD
- **3M Envision LX480mC laminated**: TBD
- **3M 8170 perforated window** (cut to size for installs): TBD
- **3M IJ8150 clear view** (cut for window decals): TBD
- **Unlaminated print** (when cut-only without lamination): TBD
- **Through-cut for shaped decals on backed film**: TBD

Common HONBLUE cut workflows (e.g., fleet number plates, window logos, floor graphics) and their settings to be enumerated during finishing operator review.

## Run-time observations [honblue_standard]

*(SME-review layer.)*

Zund throughput is highly dependent on:

- Cut path complexity (number of cut segments)
- Substrate (thicker = slower)
- Cut speed setting (trades against cut quality)
- Setup time per job (registration alignment, tool change)

HONBLUE-specific throughput per job type to be documented during finishing operator review.

## Failure modes [industry_standard]

- **Cut depth too deep (cuts through liner on kiss-cut)**: blade pressure or depth setting too aggressive. Prevention: test pattern on first cut of new substrate batch.
- **Cut depth too shallow (incomplete cut, decals tear during weeding)**: blade pressure or depth too light. Prevention: same test pattern verification.
- **Registration drift on long jobs**: substrate slippage or vacuum lapse. Prevention: verify vacuum, verify registration mark recognition before run.
- **Blade chipping or wear**: blades have finite life; cut quality degrades as they wear. Prevention: track blade hours, replace per Zund maintenance schedule.
- **Wrong cut path file**: prepress sends file with wrong cut layer or missing registration marks. Prevention: file verification before Zund setup.
- **Substrate compatibility issue**: some substrates require specific modules (heavy foam needs POT, not drag knife). Prevention: substrate compatibility check at cut planning.
- **Output mis-registered to print**: print and cut are out of register; cut goes through printed area or misses it. Prevention: print registration mark recognition by Zund optical system; verify on first cut.

## Hawaii / environmental notes [honblue_standard]

*(SME-review layer.)*

Zund is climate-insensitive when shop is climate-controlled. Cutting performance is consistent across normal Hawaii ambient conditions. HONBLUE-specific observations to be documented.

## Related entries

- Substrates this cuts (most LFG flexible roll output):
  - `3m-ij180cv3`, `3m-ij40`, `3m-envision-lx480mc`, `3m-ij180mc-10ur` — vehicle and wall films
  - `3m-8170-perforated-window`, `3m-ij8150-clearview` — window films
  - `3m-8519-laminate`, `3m-8518-laminate` (consumed under base film, not directly cut)
- Substrates this does NOT cut:
  - `3m-fasara-glass-finishes` — pre-decorated film, dimensioned at install
  - `3m-primer-94` — surface prep, not cut
- Upstream workflows:
  - `latex-print-hp-latex`
  - `uvgel-print-canon-colorado`
  - `laminate-roll-overlaminate`
- Downstream workflows: none (Zund is typically the last shop-side workflow before install or shipping)
- Labor associated:
  - `finishing-labor` — Zund operator (separate labor entry needed, not yet drafted)
- Alternative cutting workflows:
  - `cnc-router-fabricate` — for rigid substrate routing (separate workflow, not in current batch)

## Notes and history

Zund is the de-facto industry standard for flexible-material digital cutting in LFG shops. Competitors exist (Summa, Mimaki, Aristo, Esko) but Zund dominates market share in the flatbed cutter segment for commercial print and signage applications.

Zund's modular tool architecture is the key differentiator — one machine handles drag-cutting decals on Monday, oscillating-cutting fabric on Tuesday, routing acrylic on Wednesday. The total tool investment is substantial but the workflow flexibility eliminates the need for multiple specialized cutters.

**Action items before this entry supports customer-facing claims:**

1. Confirm HONBLUE's specific Zund model, size, and equipped modules
2. Document HONBLUE's Zund software workflow (Cut Center version, RIP integration)
3. Document HONBLUE cut method settings per frequently-cut substrate
4. Document HONBLUE typical cut throughput per job type
5. Document HONBLUE blade maintenance schedule and replacement cadence
6. If HONBLUE Zund has router module, document overlap/handoff with separate CNC router workflow (when each is the right tool)
