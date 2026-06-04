---
id: uvgel-print-canon-colorado
display_name: UVgel Print on Canon Colorado (Roll-to-Roll)
workflow_category: print
machine: canon_colorado
source_type: manufacturer_stated
confidence_score: 7
confidence_notes: |
  Sourced from Canon Production Printing documentation (cpp.canon, canon-europe.com), Canon
  USA press releases on MCS warranty approval (Oct 2022 for Colorado 1650; Aug/July 2023 for
  Colorado M-series with white ink), and trade press coverage. Canon documentation is publicly
  accessible.
  Important MCS sequencing facts confirmed via search:
  - Canon Colorado 1650 + UVgel 460 ink: 3M MCS approved (October 2022)
  - Canon Colorado M-series (including white ink option): 3M MCS approved (July/August 2023)
  - Older Colorado 1630/1640 generations: verify against current 3M MCS Warranty Printer List
  HONBLUE-press-generation gap: HONBLUE owns a Canon Colorado (specific model needs confirmation
  from press operator — likely a 1650 or M-series given relevance to recent MCS work).
  GAPS that need verification:
  (1) HONBLUE's specific Colorado model and ink revision (1630? 1640? 1650? M-series?)
  (2) Whether HONBLUE's Colorado has the white ink option (changes M-series MCS scope)
  (3) HONBLUE's typical print modes used and the substrate-to-mode mapping
  (4) HONBLUE's Onyx / Caldera / ProductionHouse RIP setup
  (5) Substrate-specific media profiles in use
  RECOMMEND: confirm HONBLUE's Canon Colorado model, ink set, and RIP integration with press operator.
status: draft
last_verified: 2026-05-27
last_verified_by: Henry (Phase 1A draft from Canon Production Printing documentation)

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

typical_input:
  - press-ready PDF/X-4 from prepress
  - color profile matched to substrate
  - work order with substrate, mode, finish, and quantity

typical_output:
  - printed roll, dry to handle off the press (UVgel cured inline by LED)
  - ready for laminate, contour cut, or direct install

upstream_workflows:
  - prepress-file-prep

downstream_workflows:
  - laminate-roll-overlaminate
  - zund-contour-cut

typical_run_time_band:
  small_job: 25-50 min including setup
  medium_job: 45 min - 1.5 hours
  large_job: 1.5-4 hours

operator_skill_required: standard
complexity: standard
caldera_profile: placeholder — press operator to populate during SME review
caldera_profile_notes: |
  Canon Colorado supports Caldera, Onyx, and Canon's own ProductionHouse RIP. HONBLUE's
  specific RIP integration and substrate-profile library need documentation. UVgel media
  profiles are managed within the printer's media library plus the chosen RIP.

division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []
---

# UVgel Print on Canon Colorado (Roll-to-Roll)

## What it is [manufacturer_stated]

Roll-to-roll digital printing using Canon's proprietary UVgel ink technology. Per Canon Production Printing documentation, UVgel is a hybrid ink chemistry — the ink is stored as a gel in the cartridge, heated to liquid form inside the printhead, jetted onto the substrate, and immediately pinned in place by a partial LED precure followed by full LED curing after the image is formed. The result combines characteristics of three established ink technologies: the color gamut and light fastness of eco-solvent, the fast-handling and indoor-suitable behavior of latex, and the productivity and low-temperature curing of UV.

The Colorado roll-to-roll line is positioned by Canon as an alternative to HP Latex and eco-solvent presses, with the differentiating value being zero VOC emissions, zero hazardous air pollutants, very low ink consumption (~6.4 ml/m² claimed), and the cool curing temperature that works on heat-sensitive substrates.

## When to use it [industry_standard]

The right print path for:

- **Heat-sensitive substrates** — UVgel's cool curing (LED) avoids the heat-related issues some thin films have with HP Latex curing
- **Indoor wall and architectural graphics where VOC matters** — UVgel has zero VOC, which can be a buyer-side specification for commercial interior work
- **MCS-warranted work on Colorado 1650 or M-series presses** — UVgel 460 ink is MCS-approved on these models
- **Vehicle wraps and fleet graphics** — Colorado MCS path is operational alongside HP Latex
- **Backlit and color-critical work** — UVgel's color gamut and light fastness are competitive with eco-solvent

For HONBLUE specifically, UVgel is the second print path alongside HP Latex. The choice between the two is typically driven by:

- Substrate compatibility (some media perform better on one vs. the other)
- Press availability (whichever press is queued sooner)
- Output handling timing (both are dry on takeup; UVgel is dry the instant LED passes over)
- Customer specification (some customers spec one ink technology by name)

## When not to use it [industry_standard]

- **Rigid substrates** — Colorado roll-to-roll line is for flexible roll media. For rigid work, the Colorado XL hybrid configuration handles up to 52mm thick rigid; HONBLUE's specific Colorado capability (roll-only or hybrid) needs confirmation.
- **Pre-decorated film like Fasara** — Fasara is not printed
- **Substrates only specified for solvent or aqueous ink** — verify substrate-bulletin ink compatibility before specifying UVgel
- **Premium-quality short-run for color-critical brand work** — Indigo/Iridesse give higher fidelity for premium short-run

## Equipment specifications [manufacturer_stated]

From Canon Production Printing documentation (verify against HONBLUE's specific model):

- **Print width**: 64" / 1625mm on Colorado 1630/1640/1650/M-series; 3.4m on Colorado XL series
- **Ink chemistry**: Canon UVgel — proprietary gel-state ink, LED-cured; current revisions include UVgel 460
- **Ink set**: typically 4-color CMYK on standard configuration; optional white ink available on M-series
- **Cure mechanism**: dual-stage LED — partial precure pinning during print, full LED cure after image formation
- **VOC / HAP**: zero VOC, zero hazardous air pollutants (per Canon documentation)
- **Print speed (Colorado 1630 reference)**: gloss mode 19-111 m²/hr depending on quality setting; matte mode 10-36 m²/hr depending on quality setting
- **Print speed (Colorado XL reference)**: 70 m²/hr (quality) to 211 m²/hr (express)
- **3M MCS approval**:
  - Colorado 1650 + UVgel 460 ink: MCS-approved (announced October 2022)
  - Colorado M-series + UVgel 460 (including white ink): MCS-approved (announced July/August 2023)
  - Older 1630/1640: verify against current 3M MCS Warranty Printer List
- **RIP integration**: supported by Caldera, Onyx, and Canon's ProductionHouse RIP

References: Canon Production Printing (cpp.canon), Canon USA newsroom press releases (Oct 2022, July/August 2023), Canon Europe / Australia / Canada regional documentation, trade press (PrintWeek, TexIntel, LargeFormatReview).

## Industry-standard production sequence [industry_standard]

The consensus LFG-industry sequence for Canon Colorado UVgel roll-to-roll print:

1. **Job intake from prepress** — receive PDF/X-4 file, profile assignment, work order
2. **Substrate load** — install roll on press, set tension, verify tracking
3. **Profile selection** — apply substrate-matched media profile through RIP
4. **Print mode selection** — gloss or matte, quality vs. speed (Colorado allows mixed gloss/matte on M-series, useful for specialty work)
5. **Daily start-of-shift maintenance** (if not already done) — printhead check per Canon service schedule
6. **Test strip on first print of a new substrate batch** — color-bar plus job-content swatch
7. **Run the job** — UVgel pins instantly on cure; output stacks immediately on takeup
8. **Visual QC at unload** — inspect for banding, color drift, registration
9. **Stage for downstream workflow** — laminate, cut, mount, or ship per work order

For MCS-warranted output: UVgel ink + 3M substrate + 3M laminate + MCS-certified installer is the four-piece eligibility chain. Press operator confirms ink is in current MCS matrix (Colorado 1650 / M-series eligible; older generations may not be).

## HONBLUE production sequence [honblue_standard]

*(SME-review layer — populated when press operator reviews.)*

(HONBLUE-specific deviations from industry standard, decision logic for Colorado vs. HP Latex on a given job, internal handoff procedures, QC checklist.)

## Machine settings [honblue_standard]

*(SME-review layer.)*

Substrate-to-profile mapping to be documented:

- **3M IJ180Cv3 (cast wrap film)**: Canon-recommended IJ180Cv3 profile; HONBLUE profile name TBD
- **3M IJ40 (calendered)**: Canon-recommended IJ40 profile
- **3M Envision LX480mC (non-PVC cast)**: Canon Mediafinder profile
- **3M 8170 perforated window**: profile + density consideration
- **3M IJ8150 clear view**: color management for clear base
- **Banner substrates**: TBD

Print mode selection logic and HONBLUE-specific tuning to be documented.

## Run-time observations [honblue_standard]

*(SME-review layer.)*

UVgel run-time is highly mode-dependent — Express modes can hit 100+ m²/hr on appropriate work; specialty / backlit modes are 10-20 m²/hr. HONBLUE's actual throughput by mode and substrate to be documented during press operator review.

## Failure modes [industry_standard]

- **Banding / streaking**: printhead nozzle health issue. Industry-standard prevention is daily nozzle check and maintenance per Canon service schedule.
- **Pinning failure**: if the partial LED precure underexposes, drops can spread before full cure, causing dot gain and color shift. Industry-standard mitigation: profile review on long runs, LED lamp health monitoring.
- **Adhesion issue on uncoated media**: some uncoated substrates have lower UVgel adhesion than HP Latex; verify substrate compatibility before specifying.
- **MCS-ineligible ink/press combination**: older Colorado generations (1630/1640) may not be in current MCS matrix. Industry-standard prevention: confirm ink/press combination is on the 3M MCS Warranty Printer List before specifying MCS coverage.
- **Lamination problems downstream**: UVgel is dry on takeup but specific dwell times for lamination still apply per substrate bulletin.

## Hawaii / environmental notes [honblue_standard]

*(SME-review layer.)*

UVgel is more tolerant of ambient humidity than latex during the curing process (LED cure is independent of ambient air conditions). Hawaii-specific operational notes:

- Whether HONBLUE has observed any humidity-driven differences between HP Latex and Canon Colorado output on the same substrate
- Whether shop temperature variation affects UVgel cartridge gel-state stability
- Seasonal observations on print quality or throughput

## Related entries

- Substrates this runs:
  - `3m-ij180cv3` — standard fleet/outdoor cast vinyl
  - `3m-ij40` — calendered intermediate-tier
  - `3m-envision-lx480mc` — non-PVC cast for premium wall/wrap
  - `3m-ij180mc-10ur` — ultra-removable cast variant
  - `3m-8170-perforated-window` — perforated window film
  - `3m-ij8150-clearview` — optically clear window film
- Substrates this does NOT run:
  - `3m-fasara-glass-finishes` — not a printable film
- Upstream workflows:
  - `prepress-file-prep`
- Downstream workflows:
  - `laminate-roll-overlaminate`
  - `zund-contour-cut`
- Labor associated:
  - `prepress-labor` — upstream
  - `press-operator-labor` — operating the press (separate entry needed, currently un-drafted)
- Alternative print workflow:
  - `latex-print-hp-latex` — alternative roll-to-roll path
- Reference documents:
  - `3m-mcs-warranty-bulletin` — MCS warranty system; specific Canon Colorado ink/press combinations require verification against the current 3M MCS Warranty Printer List

## Notes and history

Canon's UVgel technology was introduced as a differentiating alternative to HP Latex around 2017-2018 (originally branded under the Océ Colorado name before Canon acquired and rebranded). The MCS warranty approvals (1650 in 2022, M-series in 2023) elevated UVgel from "alternative ink technology" to "first-class MCS-eligible print path" alongside HP Latex.

For shops running both HP Latex and Canon Colorado, the typical decision logic is:

- Substrate-driven where one has clear advantages (heat-sensitive media → Colorado; certain banner substrates → Latex)
- Schedule-driven when both are options (whichever queue is shorter)
- Output-handling-driven for the most rapid-turnaround jobs (Colorado is dry the instant cured; Latex needs cooling dwell after takeup on heavy work)

**Action items before this entry supports customer-facing claims:**

1. Confirm HONBLUE's specific Canon Colorado model (1630? 1640? 1650? M-series?) with press operator
2. Confirm whether HONBLUE Colorado has white ink option
3. Confirm Caldera/Onyx/ProductionHouse RIP configuration
4. Verify MCS Warranty Matrix entries for HONBLUE's specific Colorado generation
5. Document HONBLUE-specific Colorado profile names for each frequently-run substrate
6. Document HONBLUE decision logic for Colorado vs. HP Latex routing on a given job
