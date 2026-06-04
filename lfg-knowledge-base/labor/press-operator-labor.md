---
id: press-operator-labor
display_name: Press Operator Labor (HP Latex, Canon Colorado, R2000 flatbed)
labor_category: production
crew_size: 1
source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Sourced from industry-standard press operator role description as documented in PRINTING
  United Alliance technical materials and HP / Canon press operator training documentation.
  Press operator labor was flagged across many entries as "NOT YET DRAFTED" — this entry
  closes that gap.
  Press operator role is consistent across LFG shops with some variation in specialty depth
  (e.g., dye-sub specialist for SEG fabric work). HONBLUE specific configuration depends on
  which presses HONBLUE has and how many operators are cross-trained across presses.
  GAPS that need verification:
  (1) HONBLUE press operator count and shift coverage
  (2) HONBLUE operator cross-training across presses (HP Latex + Canon Colorado + R2000
      handled by same operator? Specialized per press?)
  (3) HONBLUE operator skill tiering (entry / standard / lead / specialist)
  (4) HONBLUE white-ink mode operator capability (specialty within press operator role)
  RECOMMEND: production manager.
status: draft
last_verified: 2026-05-28
last_verified_by: Henry (Phase 1A draft from industry-standard press operator role description)

aliases:
  - press operator
  - print operator
  - production printer
  - latex operator
  - UVgel operator
  - flatbed operator

typical_duration_band:
  small_job: 15-45 min (single small print job including setup; setup dominates)
  medium_job: 1-3 hours (multi-job sequence on loaded substrate)
  large_job: 3-8 hours (high-volume run, multi-mode work, white-ink work)

location: in_shop

certifications: []                                # press operator role typically not certified (vs. installer); HP / Canon may offer optional training certifications

required_skills:
  - Press operation across HONBLUE's installed presses (HP Latex, Canon Colorado, HP R2000)
  - Caldera RIP operation and profile selection
  - Substrate loading and tension setup
  - Print mode selection per substrate + quality requirement
  - Visual QC inspection (banding, color drift, registration)
  - Daily / weekly press maintenance per manufacturer schedule
  - Substrate handling and storage
  - White-ink mode operation (when applicable)
  - Coordination with prepress on file issues
  - Coordination with finishing on output handoff

required_tools:
  - Press control interface (HP Latex front panel, Canon Colorado controls, R2000 IPS)
  - Caldera workstation
  - Densitometer (for color verification)
  - IR thermometer (for cure verification)
  - Standard maintenance tools (nozzle check, head cleaning supplies)
  - Substrate handling tools (rolls, cores, takeup)

typical_workflows:
  - latex-print-hp-latex
  - uvgel-print-canon-colorado
  - flatbed-print-hp-r2000
  - white-ink-printing
  - subsurface-print

typical_applications: []
# Cross-cutting: every printed application consumes press operator labor.
# Not enumerated individually — refer to product entries' compositions for which jobs use which print path.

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

# Press Operator Labor (HP Latex, Canon Colorado, R2000 flatbed)

## What it is [industry_standard]

The human work of operating HONBLUE's wide-format LFG presses — HP Latex (roll-to-roll), Canon Colorado UVgel (roll-to-roll), and HP Latex R2000 (hybrid flatbed/roll). Press operator role spans substrate loading, profile selection, mode selection, daily maintenance, output QC, and coordination with prepress upstream and finishing downstream.

Press operator labor was flagged across many entries as "NOT YET DRAFTED" — this entry closes that gap. Every print job consumes press operator labor; the role is foundational to LFG production.

## When to use it [industry_standard]

Every print workflow consumes press operator labor:

- `latex-print-hp-latex` — operator runs the roll latex press
- `uvgel-print-canon-colorado` — operator runs the Colorado UVgel press
- `flatbed-print-hp-r2000` — operator runs the hybrid R2000 press
- `white-ink-printing` — operator runs white-ink mode (specialty within above presses)
- `subsurface-print` — operator runs subsurface-print mode

Variation in depth:

- **Single small print run**: 15-45 min press operator labor (setup dominates)
- **Multi-job sequence on loaded substrate**: efficient; multiple jobs share setup time
- **High-volume run**: extended press operator labor; potentially multi-shift
- **White-ink or specialty mode work**: slower production; longer operator engagement per output

## What it covers [industry_standard]

Industry-standard scope of press operator labor:

- Job intake from prepress with print-ready file, profile assignment, work order
- Substrate selection and loading
- Profile selection in Caldera matching substrate + workflow
- Print mode selection (Outdoor / Indoor / High Quality / Express / White-Ink / etc.)
- Daily start-of-shift maintenance (nozzle check, head cleaning per HP/Canon schedule)
- Test strip / first-foot QC on new substrate batch or new profile
- Run job
- Visual QC during and after run (banding, color drift, registration, cure)
- Substrate handling at unload (cooling, takeup management)
- Job staging for downstream workflow (finishing, install, ship)
- Daily / weekly / monthly press maintenance per manufacturer schedule
- Caldera profile maintenance and updates

## What it does NOT cover [industry_standard]

- Prepress file preparation — see `prepress-labor`
- Finishing (lamination, cut, mount) — see `finishing-labor`
- Press repair / major maintenance — typically HP / Canon service contract
- Substrate ordering and inventory management — typically production manager / Stan
- Profile development from scratch — typically specialist / Caldera lead (which may be the press operator at HONBLUE; verify role assignment)

## Industry-standard sequence [industry_standard]

Per shop-standard LFG production:

1. **Job intake from prepress** — receive PDF/X-4 file, profile assignment, work order
2. **Substrate selection** — verify substrate available; coordinate with inventory if substitute needed
3. **Press preparation** — daily maintenance if not yet done (nozzle check, head clean)
4. **Substrate loading** — install roll on press, set tension, verify tracking
5. **Profile and mode selection** — apply substrate-matched Caldera profile + appropriate print mode
6. **Test strip / first-foot verification** — small color-bar + job-content sample
7. **Run job** — monitor for issues during run (banding, tracking, cure)
8. **End-of-job handling** — cooling dwell, takeup management, removal from press
9. **Visual QC** — inspect output against approved proof; flag issues
10. **Stage for downstream** — finishing, install, or ship
11. **Press maintenance** — weekly/monthly maintenance per schedule

## HONBLUE sequence and standards [honblue_standard]

*(SME-review layer — press operator + production manager.)*

CRITICAL items needed from SME:

- HONBLUE press operator count and shift coverage
- HONBLUE operator cross-training (all operators handle all 3 presses? specialized per press?)
- HONBLUE Caldera profile library and ownership
- HONBLUE white-ink operator capability (which operators can run white-ink mode)
- HONBLUE work-order verification process for MCS-warranted assemblies
- HONBLUE QC standards at press handoff

## Prerequisites [industry_standard]

- Press-ready file from prepress (correct profile assigned)
- Substrate available and verified
- Press operational (daily maintenance complete)
- Work order specifying substrate, mode, quantity, finishing instructions

## Gotchas and field reality [honblue_standard]

*(SME-review layer.)*

Industry-standard press operator gotchas:

- **Wrong profile applied**: operator selects wrong profile for substrate; output is wrong color or won't cure properly. Prevention: profile-substrate verification before run.
- **Insufficient cure on heavy substrate**: heavier or laminated stocks may need extended cure dwell. Prevention: operator awareness; appropriate mode selection.
- **MCS-ineligible substrate run accidentally in MCS context**: output is correct visually but loses warranty eligibility. Prevention: work-order verification.
- **Substrate batch variation**: same substrate type but different batch from supplier may print slightly differently. Prevention: test-strip on new batch.
- **Press downtime mid-run**: nozzle clog, ink low, error. Prevention: daily maintenance discipline.
- **Hawaii humidity affecting cure**: high-humidity days may need extended cure dwell. Prevention: operator awareness of shop conditions.

HONBLUE-specific gotchas to be documented.

## Crew requirements [industry_standard + honblue_standard]

Industry-standard press operator profile:

- **Entry**: HP Latex / Canon Colorado operation basics; 6+ months supervised experience; runs standard substrates with established profiles
- **Standard**: full press operation across HONBLUE's installed presses; daily maintenance; profile selection and adjustment; 1-2 years experience
- **Lead**: operator-trainer role; profile development; troubleshooting; cross-press fluency; 3+ years experience
- **Specialist**: white-ink mode mastery; dye-sub specialty (if HONBLUE has dye-sub); complex multi-mode work

Crew size: 1 operator per press; some shops have 1 operator running multiple presses simultaneously on long unattended runs.

HONBLUE press operator count and skill tiering to be documented during production manager review.

## Tools and consumables [industry_standard]

- Press control interface (HP IPS, Canon ProductionHouse, or press front panel)
- Caldera RIP workstation
- Color management tools (densitometer)
- Cure verification (IR thermometer)
- Maintenance supplies (nozzle clean cartridges, head cleaning supplies)
- Substrate handling tools
- Standard hand tools

## Safety and compliance [industry_standard]

- Ink handling — water-based HP Latex and Canon UVgel are low-hazard; standard skin contact and ventilation
- Press LED UV cure on Colorado / R2000 — eye protection during direct viewing
- Heat zone on HP Latex — burn risk on cure module; standard safety distance
- Lifting safety for heavy substrate rolls (50-100+ lb)

## Related entries

- Workflows this performs:
  - `latex-print-hp-latex`
  - `uvgel-print-canon-colorado`
  - `flatbed-print-hp-r2000`
  - `white-ink-printing`
  - `subsurface-print`
- Applications served: all applications consume press operator labor
- Other labor steps sequenced with this:
  - `prepress-labor` — directly upstream
  - `finishing-labor` — directly downstream

## Notes and history

Press operator is the foundational LFG production role — every print job consumes this labor. The role has been historically underdocumented in this KB because the role is "self-evident" — but for SKU-ification, capacity planning, and intake recipe completeness, having the labor entry makes the KB compositions fully resolve.

**Action items:**

1. Document HONBLUE press operator count and shift coverage
2. Document HONBLUE operator cross-training across presses
3. Document HONBLUE Caldera profile library ownership and update process
4. Document HONBLUE white-ink operator capability
5. Develop HONBLUE-specific QC standards at press handoff
