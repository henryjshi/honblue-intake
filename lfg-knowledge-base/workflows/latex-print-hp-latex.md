---
id: latex-print-hp-latex
display_name: Latex Print on HP Latex (Roll-to-Roll)
workflow_category: print
machine: hp_latex
source_type: manufacturer_stated
confidence_score: 7
confidence_notes: |
  Sourced from HP Latex Knowledge Center (lkc.hp.com) and HP Latex 700/800 series technical
  documentation (digitalprinting.hp.com, h20195.www2.hp.com datasheets). HP documentation is
  publicly accessible (unlike 3M PDFs) which raises confidence on equipment specs vs. the
  substrate entries. Caldera documentation for HP Latex 700/800 RIP integration corroborates
  workflow conventions.
  HONBLUE-press-generation gap: HONBLUE owns an HP Latex (specific model and ink set need
  confirmation — likely a 700 or 800 series for roll-to-roll work). The HP Latex generation
  affects ink set (871/881 for older 300/500/3000 series; 872/873/882 for newer 700/800 and
  R-series). MCS warranty matrix entries differ by ink/press combination.
  This entry covers ROLL-TO-ROLL latex print specifically. The hybrid flatbed R2000 workflow
  is a separate workflow entry (`flatbed-print-hp-r2000` — to be drafted in a future batch).
  GAPS that need verification:
  (1) HONBLUE's specific HP Latex model (700 series? 800 series? generation matters for MCS)
  (2) HONBLUE's installed ink set (871/881 or 872/873/882 — affects MCS matrix)
  (3) HONBLUE's Caldera version and RIP integration specifics
  (4) HONBLUE's typical print modes used and the substrate-to-mode mapping
  (5) Whether HONBLUE has any custom Caldera profiles beyond HP-recommended starting profiles
  RECOMMEND: confirm HP Latex model, ink set, and Caldera version with press operator.
status: draft
last_verified: 2026-05-27
last_verified_by: Henry (Phase 1A revised draft from HP Latex Knowledge Center and HP documentation)

runs_substrates:
  - 3m-ij180cv3
  - 3m-ij40
  - 3m-8519-laminate
  - 3m-8518-laminate
  - 3m-envision-lx480mc
  - 3m-ij180mc-10ur
  - 3m-8170-perforated-window
  - 3m-ij8150-clearview

not_for_substrates:
  - 3m-fasara-glass-finishes

typical_input:
  - press-ready PDF/X-4 file from prepress
  - color profile assigned matched to substrate
  - work order with substrate, mode, and finishing specifications

typical_output:
  - printed roll, dry to handle off the press (latex curing inline)
  - ready for laminate, contour cut, or direct install depending on workflow

upstream_workflows:
  - prepress-file-prep

downstream_workflows:
  - laminate-roll-overlaminate
  - zund-contour-cut

typical_run_time_band:
  small_job: 30-60 min including setup
  medium_job: 1-2 hours
  large_job: 2-6 hours

operator_skill_required: standard
complexity: standard
caldera_profile: placeholder — press operator to populate during SME review
caldera_profile_notes: |
  Each substrate + print-mode combination has a specific Caldera profile in HONBLUE's RIP.
  The profile name is the operational truth of what the press does; press settings UI is
  largely consumed by the profile. SME review should enumerate profile names for the
  most-frequently-printed substrate + mode combinations.

division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []
---

# Latex Print on HP Latex (Roll-to-Roll)

## What it is [manufacturer_stated]

Roll-to-roll digital printing using HP Latex water-based ink technology. Per HP Latex Knowledge Center documentation, the system uses water-based latex inkjet inks with HP Latex Optimizer (a clear pre-treatment that improves ink adhesion and image quality on a range of substrates) plus CMYK + light magenta + light cyan (six-color process) cured by inline heat. Output is dry, odor-free, and immediately handleable off the press. The HP Latex 700/800 series presses use HP 871/872/873 ink supplies (cartridge sizes vary by model and ink configuration); older HP Latex 300/500/3000 generations use HP 831/871/881 ink supplies.

The combination of in-line drying, MCS warranty eligibility, and broad substrate compatibility makes HP Latex the workhorse roll-to-roll print path across most LFG shops in North America.

## When to use it [industry_standard]

The default print path for:

- Vehicle wrap vinyl (cast and calendered) — 3M IJ180Cv3, IJ40 family, IJ180mC-10UR removable, Envision LX480mC non-PVC
- Wall vinyl and large-format indoor/outdoor wall graphics
- Window vinyl and perforated window film (3M IJ8150 clear view, 3M 8170 perforated)
- Banner work (vinyl scrim, blockout, mesh)
- General signage on flexible roll substrate
- Anything where the substrate is roll-fed and the output ships dry

Particularly the right call when output needs to be handled immediately — latex output is dry off the press with no off-gassing wait time. This matters for fast turnarounds and customer pickup workflows. Latex also has lower environmental and safety constraints than solvent presses (no ventilation requirement, no flammable ink storage, water-based cleanup).

## When not to use it [industry_standard]

- **Rigid substrates** — those go through the hybrid flatbed R2000 workflow (separate entry)
- **Pre-decorated film like Fasara** — Fasara is not printed; it's installed as a finished SKU
- **Heat-sensitive substrates** — latex curing temperature can damage some thin or low-tolerance films; UVgel (Canon Colorado) has lower heat input and may be appropriate for these
- **Premium-quality short-run output** — Indigo (CP/DP) or Iridesse give higher color fidelity and finer halftone reproduction for premium short-run work
- **Solvent-only film SKUs** — some substrates are only specified for solvent ink in the manufacturer bulletin; if so, latex is not the right path

## Equipment specifications [manufacturer_stated]

From HP Latex 700/800 series datasheets (verify against HONBLUE's specific model):

- **Print width**: up to 64" (1625mm) on Latex 700/800 series
- **Ink chemistry**: HP Latex inks — water-based with HP Latex Optimizer pre-treatment; UL ECOLOGO certified
- **Ink set (700/800 series)**: HP 871/872/873 supplies depending on configuration; 6-color CMYK + Light Cyan + Light Magenta + Latex Optimizer
- **Cure mechanism**: inline heat curing; output is dry at takeup
- **Print modes**: vary by press generation; typical modes include "Fast/Billboard," "Indoor," "Outdoor," "High Quality," "Backlit"
- **3M MCS approval**: HP Latex inks are MCS-approved for use with MCS-warranted substrates per the 3M Graphics Products Warranty Bulletin; specific MCS matrix entries vary by ink set + press generation
- **Caldera integration**: Caldera RIP supports HP Latex 700/800 printer drivers with substrate-matched profile library
- **Cartridge sizes**: HP Latex 800 uses 3-liter HP 873 cartridges; HP Latex 700 uses 1L HP 832 cartridges (verify against HONBLUE's specific model)

References: HP Latex Knowledge Center (lkc.hp.com), HP Latex 700/800 datasheets, Caldera HelpDesk HP Latex 700/800 printer-settings article.

## Industry-standard production sequence [industry_standard]

The consensus LFG-industry sequence for HP Latex roll-to-roll print:

1. **Job intake from prepress** — receive PDF/X-4 file, profile assignment, work order
2. **Substrate load** — install roll on press, set tension, verify tracking, takeup alignment
3. **Profile selection** — apply substrate-matched Caldera profile; verify print mode against job quality requirement
4. **Daily start-of-shift maintenance** (if not already done) — nozzle check, head cleaning per HP service schedule
5. **Test strip on first print of a new substrate batch** — small color-bar plus job-content swatch to verify color accuracy
6. **Run the job** — monitor inline curing temperature, ink advance, takeup behavior
7. **End-of-roll cooling and takeup management** — depending on substrate, cooling dwell may be needed before downstream handling
8. **Visual QC at unload** — inspect first square meter for banding, color drift, registration; full job inspection on long runs
9. **Stage for downstream workflow** — laminate, cut, mount, or ship per work order

Industry-standard QC: inspect first square meter of every job for banding and color accuracy against approved proof. Document any color shift or banding for follow-up profile adjustment.

For MCS-warranted output: latex ink + 3M substrate + 3M laminate + MCS-certified installer is the four-piece eligibility chain. Press operator confirms ink set is in current MCS matrix; outside ink+substrate combinations void MCS coverage.

## HONBLUE production sequence [honblue_standard]

*(SME-review layer — populated when press operator reviews. Default state uses industry-standard sequence above.)*

(HONBLUE-specific deviations from industry standard, internal handoff procedures from prepress, QC checklist, hand-off documentation to laminator or downstream workflow.)

## Machine settings [honblue_standard]

*(SME-review layer — populated when press operator reviews.)*

Substrate-to-profile mapping to be documented:

- **3M IJ180Cv3 (cast wrap film)**: start from HP-recommended IJ180Cv3 profile; HONBLUE profile name TBD
- **3M IJ40 (calendered)**: start from HP-recommended IJ40 profile; HONBLUE profile name TBD
- **3M Envision LX480mC (non-PVC cast)**: start from HP Mediafinder LX480mC profile; HONBLUE profile name TBD
- **3M 8170 perforated window**: density boost recommended (perforated film visually reads lighter than solid); HONBLUE profile and density adjustment TBD
- **3M IJ8150 clear view**: color management adjustment for clear base; white underlay use case TBD (verify HONBLUE press supports white-ink configuration)
- **Banner substrates**: TBD

Print mode selection logic (which mode for which job type) to be documented.

## Run-time observations [honblue_standard]

*(SME-review layer.)*

Run-time on HP Latex is highly dependent on:

- Print mode (passes) — Outdoor mode is roughly 2x speed of High Quality
- Substrate (some require slower curing dwell)
- Setup time when changing substrates (15-20 min typical for new substrate; less for batch sequencing)

HONBLUE-specific observed throughput per print mode and per substrate combination to be documented during press operator review.

## Failure modes [industry_standard]

- **Banding (visible horizontal striping)**: typically a printhead health issue. Industry-standard prevention is daily nozzle check, weekly head cleaning per HP maintenance schedule.
- **Color drift mid-run**: ink batch variation, curing temperature drift, or substrate batch variation. Industry-standard mitigation: profile recheck on long runs, inline densitometer where equipped, batch sampling on critical color work.
- **Substrate slippage / tracking issues**: tension setup issue, especially on heavier laminated stocks not native to roll-fed. Industry-standard prevention: verify tension and takeup alignment before run.
- **Curing failure (tacky output)**: heat zone temperature too low or substrate-feed speed too fast for the chosen mode. Operator-detectable at unload; tacky output is unsuitable for downstream lamination.
- **Print head strikes on uneven substrates**: rare on roll-fed; more common when fed heavy or buckled substrate.
- **MCS-ineligible ink/substrate combination run accidentally**: press operator runs with profile assigned for wrong substrate; output is correct visually but loses MCS warranty eligibility. Industry-standard prevention: work order verification + profile-name confirmation before run start.
- **Lamination problems downstream from print residue**: insufficient dwell between print and lamination can cause laminate bubbling. Industry-standard prevention: respect dwell times specified in substrate and laminate Product Bulletins.

## Hawaii / environmental notes [honblue_standard]

*(SME-review layer.)*

Shop humidity affects latex ink behavior more than UV-based inks. Industry-general practice notes that very high humidity can require extended cure dwell to avoid sub-surface tackiness on certain media. Latex output is generally tolerant of Hawaii ambient humidity once cured, but the curing process itself may need adjustment.

HONBLUE-specific humidity thresholds and adjustments to be documented during SME review:

- Threshold humidity at which cure profile adjustments are made
- Whether HONBLUE has a dehumidified print room or relies on press-internal cure compensation
- Observed seasonal variation in print throughput or QC pass rates

## Related entries

- Substrates this runs:
  - `3m-ij180cv3` — standard fleet/outdoor cast vinyl
  - `3m-ij40` — calendered intermediate-tier vinyl
  - `3m-envision-lx480mc` — non-PVC cast for premium wall/wrap
  - `3m-ij180mc-10ur` — ultra-removable cast variant
  - `3m-8170-perforated-window` — perforated window film
  - `3m-ij8150-clearview` — optically clear window film
  - `3m-8519-laminate`, `3m-8518-laminate` — base for laminate workflow (consumed downstream, not directly printed)
- Substrates this does NOT run:
  - `3m-fasara-glass-finishes` — not a printable film
- Upstream workflows:
  - `prepress-file-prep` — feeds this workflow with print-ready files and profile assignments
- Downstream workflows:
  - `laminate-roll-overlaminate` — fleet/outdoor work goes to laminator after print
  - `zund-contour-cut` — when contour-cut decals or shaped output is required
- Labor associated:
  - `prepress-labor` — file prep human work (upstream)
  - `press-operator-labor` — operating the press (separate entry needed, currently un-drafted)

## Notes and history

HP Latex inks have evolved across generations: 831 (older 300/500/3000), 871/881 (later 300/500/3000), 872/873/882 (700/800 and R-series). Each generation has different MCS matrix entries, ECOLOGO certifications, and substrate compatibility. The current LFG-industry-default press generation in commercial shops is the 700/800 series (with R2000 Plus for hybrid flatbed work).

**Action items before this entry supports customer-facing claims:**

1. Confirm HONBLUE's specific HP Latex model and ink set with press operator
2. Confirm HONBLUE's Caldera version and substrate-profile library
3. Document HONBLUE-specific Caldera profile names for each frequently-run substrate
4. Verify MCS Warranty Matrix entries for HONBLUE's specific ink/press combination
5. Document HONBLUE typical throughput per print mode per substrate
6. Document HONBLUE shop-humidity adjustments to cure profile if any
