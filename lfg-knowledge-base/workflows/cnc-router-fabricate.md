---
id: cnc-router-fabricate
display_name: CNC Router Fabricate (rigid substrate cutting, routing, V-grooving)
workflow_category: fabricate
machine: cnc_router
source_type: industry_standard
confidence_score: 7
confidence_notes: |
  Sourced from industry-standard CNC router practice as documented in trade publications
  (Signs of the Times, Graphics Pro), CNC router manufacturer documentation (AXYZ Automation,
  MultiCam), and ACM machining guidance (SendCutSend). The category is well-documented at
  the industry-practice level; HONBLUE-specific equipment (which CNC router make/model, which
  tooling, which software) needs SME review.
  GAPS that need verification:
  (1) HONBLUE's specific CNC router make and model (MultiCam? AXYZ? Other?)
  (2) HONBLUE's CNC router work-envelope dimensions (4x8 standard? 5x10? larger?)
  (3) HONBLUE's tooling library (V-tool, ballnose, upward-spiral profile cutters, etc.)
  (4) HONBLUE's CAM software (Vectric VCarve, SAi EnRoute, Enroute Pro, Aspire, etc.)
  (5) HONBLUE's operator skill and CNC-routing capability scope
  (6) HONBLUE's vacuum table or fixturing system
  (7) Whether HONBLUE handles aluminum, wood, or other materials beyond plastic/ACM
  RECOMMEND: confirm CNC router setup with Dave (rigid fabrication SME per Phase 1 build guide).
status: draft
last_verified: 2026-05-27
last_verified_by: Henry (Phase 1A draft from industry-standard CNC router practice)

runs_substrates:
  - aluminum-composite-material
  - pvc-sheet
  - acrylic-sheet
  - corrugated-polypropylene (thinner stock; less common but supported)
  - wood (NOT YET DRAFTED as substrate entry)
  - aluminum-sheet (NOT YET DRAFTED as substrate entry)

not_for_substrates:
  - 3m-fasara-glass-finishes (pre-decorated film; not routed)
  - fabric-seg-banner (fabric; not routed)
  - scrim-banner (flexible banner; not routed)
  - blockout-banner (flexible; not routed)
  - mesh-banner (flexible; not routed)
  - All 3M vinyl films (vinyl is cut on Zund, not routed on CNC)

typical_input:
  - rigid substrate sheet (typically 4x8 or 5x10)
  - cut file (vector geometry — typically DXF, AI, or CAM-software-native format) from prepress
  - work order specifying material, thickness, cut depth, tool selection, finished dimensions

typical_output:
  - cut shapes — dimensional letters, monument sign components, custom-shape panels
  - routed features — V-grooves for folding, recesses for inset assembly, decorative routing
  - drilled holes for mounting hardware
  - edge-routed details (chamfer, roundover, V-bevel)

upstream_workflows:
  - prepress-file-prep (cut file generation)
  - flatbed-print-hp-r2000 (when print-then-route sequence is used)
  - mount-rigid-to-substrate (when mount-then-route sequence is used)

downstream_workflows:
  - sign-assembly (NOT YET DRAFTED) — multi-piece dimensional letter or sign assembly
  - rigid-sign-install (downstream labor, separate entry)

typical_run_time_band:
  small_job: 20-45 min including setup (single sheet, simple cuts)
  medium_job: 1-3 hours (multiple parts, mixed operations)
  large_job: 3-8 hours (complex dimensional letter sets, multi-sheet jobs, multi-operation work)

operator_skill_required: specialist-only
complexity: custom
caldera_profile: N/A (Caldera is RIP for print workflows; CNC routing uses CAM software)
caldera_profile_notes: |
  CNC routing is driven by CAM software (Vectric VCarve, SAi EnRoute, Aspire, etc.) — the
  CAM toolpath file is the equivalent of a Caldera print profile. SME review should document
  HONBLUE's CAM software and toolpath conventions per material.

division: lfg

# ===== Legal implications =====
# Names of T&C clauses this entry's operational reality implies. Populated by SME/legal review.
# Examples (depend on entry type): surface-condition-disclaimer, removability-disclaimer,
#   color-match-tolerance, mcs-substitution-disclosure, weather-window-clause,
#   permit-responsibility, ada-compliance-disclaimer, electrical-scope-split,
#   carrier-liability-passthrough, force-majeure-hawaii, customer-art-ip-indemnification
legal_implications: []
---

# CNC Router Fabricate (rigid substrate cutting, routing, V-grooving)

## What it is [industry_standard]

The CNC router workflow handles all subtractive fabrication of rigid signage substrates — cutting flat panels to shape, routing dimensional letters, V-grooving for folded constructions, drilling mounting holes, and decorative edge routing. It is the second of HONBLUE's two cutting workflows (Zund handles flexible roll material and thin rigid; CNC router handles everything else).

Per industry-standard practice documented across trade publications (Signs of the Times, Graphics Pro) and CNC router manufacturers (AXYZ Automation, MultiCam, ShopBot), the typical signage-shop CNC router is a 4x8 or 5x10 flatbed machine with vacuum table, equipped with multiple spindle/tool stations for fast tool changeover. AXYZ and MultiCam dominate the LFG/signage shop market in North America; ShopBot is common in smaller operations.

The CNC router is the workhorse for everything ACM, PVC, acrylic, and wood-based — dimensional letters, monument sign faces with V-groove fold construction, channel letter back panels cut to letter outline, routed/profiled signage of all kinds.

## When to use it [industry_standard]

Required for:

- **Dimensional letters** — routed PVC, acrylic, ACM letters; this is the primary CNC routing application in signage
- **Channel letter back panels** — 3mm ACM cut to letter outline for channel letter construction
- **Monument sign components** — V-grooved ACM faces, routed details
- **Custom-shape rigid signage** — anything non-rectangular cut from ACM, PVC, acrylic, or wood
- **Decorative edge routing** — chamfer, roundover, V-bevel on premium signage edges
- **Mounting hole drilling** — through-bolt and stand-off mounting hardware holes
- **Wood sign blanks** — routed wood signage if HONBLUE handles wood substrate work
- **Recessed assembly features** — pockets and recesses for multi-substrate dimensional builds

Recommended for:

- Thick rigid material that Zund cannot handle (over ~10mm)
- Operations requiring V-grooving capability
- High-volume cut work on rigid material (CNC throughput on rigid > Zund)

## When not to use it [industry_standard]

- **Flexible roll material** — vinyl, banner, fabric — use Zund or specialty cutter
- **Thin rigid material that Zund handles well** — Zund is faster for ≤3mm rigid in many cases; CNC is overkill
- **Fasara decorative film** — not a routing application
- **Print-only work without fabrication** — no need to route a flat printed panel that ships as-is
- **Specialty materials outside HONBLUE's tooling library** — verify before specifying; some exotic materials need specialty tooling

## Equipment specifications [industry_standard]

HONBLUE's specific CNC router make/model and configuration need documentation. Industry-standard CNC router categories:

- **AXYZ Automation** — 6000 / Z series; common in mid-large LFG shops; modular configurations
- **MultiCam** — 1000 / 3000 / Apex series; competitor to AXYZ; multi-tool stations common
- **ShopBot** — smaller-format; common in smaller shops and architectural fabricators
- **Other** — Komo, Thermwood, MasterCAM, specialty manufacturers

Typical signage-shop CNC router configuration:

- **Work envelope**: 4x8 ft minimum; 5x10 ft common; 8x12 ft for premium shops
- **Spindle stations**: 1-3 stations typical; multi-tool changers in higher-end machines
- **Vacuum table**: holds substrate during cutting (essential for ACM and acrylic to prevent movement)
- **CAM software**: Vectric VCarve / Aspire, SAi EnRoute, MasterCAM, or manufacturer-native software
- **Tooling**:
  - V-tool / V-bit for V-grooving ACM (typically 1/4" or 1/2" V-tools)
  - Ballnose for grooving and 3D shaping
  - Upward-spiral straight bit for profile cutting (chip extraction; cleaner cut on top side)
  - Compression bit (combined upward/downward spiral) for premium clean-edge cutting
  - Engraving bits for fine detail
  - Specialty bits for aluminum if HONBLUE cuts metal

Performance characteristics:

- V-grooving ACM: up to 1,000 inches per minute (high-speed operation)
- Profile cutting: slower; typically 200-600 ipm depending on material and quality requirement
- Cut accuracy: ±0.005 inch typical for properly-tuned machines

References: AXYZ Automation CNC router signage applications; MultiCam CNC routers; Signs of the Times CNC router signmaker profiles; Graphics Pro CNC market overview; SendCutSend ACM Panel Machining technical guidance.

## Industry-standard production sequence [industry_standard]

The consensus LFG-industry sequence for CNC routing:

1. **Cut file from prepress** — vector geometry (typically DXF, AI, or CAM-native format) with cut paths, tool assignments, and depth specifications
2. **Substrate prep** — sheet placed on vacuum table; vacuum activated; substrate verified flat and secure
3. **Tooling setup** — appropriate bit installed for first operation; tool height calibrated
4. **Test cut on scrap** — verify cut depth, feed rate, and spindle speed produce desired result before running production
5. **Run first operation** — typically V-grooving or roughing pass; CNC follows toolpath
6. **Tool change** — swap to next bit (or auto-change on multi-tool machines)
7. **Run second operation** — typically profile cutting or detail work
8. **Tool change to drill** — if mounting holes are part of the cut file
9. **Run drilling operations**
10. **Vacuum release and remove parts** — pieces lifted from table; small detail parts in cut sheet typically held in place by "tabs" (small uncut bridges) that must be broken/sanded after removal
11. **Tab cleanup and edge finishing** — break tabs; sand or finish cut edges per project specification
12. **QC inspection** — verify dimensions, edge quality, hole placement
13. **Stage for downstream** — assembly, mounting, install, or shipping

Industry-standard cut sequencing for ACM dimensional letters:

- V-groove on back (if folded construction is part of the design)
- Profile cut letter outline with upward-spiral bit
- Tab placement to keep letters in sheet during cutting
- Tab cleanup at unload

## HONBLUE production sequence [honblue_standard]

*(SME-review layer — populated when Dave reviews. CNC routing is the rigid-fabrication SME's primary domain.)*

(HONBLUE-specific CNC router setup, tooling library, CAM software workflow, internal cut-file conventions from prepress, QC standards, tab cleanup and edge-finishing standards.)

## Machine settings [honblue_standard]

*(SME-review layer.)*

Cut parameters per material to be documented:

- **ACM (3mm, 4mm, 6mm)**: V-tool bit, profile bit, feed rate, spindle speed, cut depth per pass
- **PVC sheet (3mm, 6mm, 10mm)**: profile cutting parameters (PVC routes cleanly; lighter feed than ACM)
- **Cast acrylic**: profile cutting parameters; specialty handling to avoid chipping; flame-polish after if needed
- **Extruded acrylic**: more sensitive to chipping; reduced feed rate; sharper tooling
- **Wood (if applicable)**: ballnose for shaping; profile cutting for outlines
- **Aluminum (if applicable)**: specialty tooling; coolant; significantly slower feed rates than plastic

## Run-time observations [honblue_standard]

*(SME-review layer.)*

CNC routing throughput varies widely by:

- Material (ACM faster than acrylic faster than wood faster than aluminum)
- Geometry complexity (simple shapes faster than intricate detail work)
- Tool change requirements (multi-tool machines reduce time)
- Cut depth (deeper cuts = more passes = slower)
- Setup time per sheet (vacuum setup, tool calibration, test cuts)

HONBLUE-specific throughput observations per material and job type to be documented during Dave's review.

## Failure modes [industry_standard]

- **Tab tearout at unload**: tabs that hold parts in the sheet during cutting tear awkwardly at unload, leaving rough edges. Prevention: appropriate tab placement (corners, hidden edges); tab cleanup tooling.
- **Tool breakage on hard material or aggressive feed**: dull or undersized tooling breaks mid-cut. Prevention: tool maintenance schedule; appropriate feed for tooling and material.
- **Substrate movement during cut**: inadequate vacuum or thin/warped substrate moves during cutting, ruining accuracy. Prevention: vacuum verification; appropriate substrate condition.
- **Chipping or rough edges on acrylic**: aggressive feed or dull tooling produces visible chipping at edges. Prevention: appropriate feed; sharp tooling; flame-polish or edge-finish to clean up.
- **Burn marks on wood from dull tooling**: dull bits friction-burn wood instead of cutting cleanly. Prevention: tool maintenance.
- **Incorrect cut depth — through-cut intended or over-cut**: cut goes deeper than spec, may damage vacuum table or substrate adjacent to part. Prevention: depth calibration; test cuts.
- **Material warping after cut release**: large flat panels may warp slightly when stress is released by cutting; usually minor. Prevention: stress-relieved material; minimal stress in cut path.
- **CAM file errors** — wrong tool assignment, wrong cut depth, missing geometry. Prevention: CAM file review before run.

## Hawaii / environmental notes [honblue_standard]

*(SME-review layer.)*

CNC routing is climate-insensitive; HONBLUE shop conditions don't materially affect CNC output. Hawaii-specific operational notes:

- Dust collection important for plastic and wood work; closed-shop HVAC affects extraction
- Tooling supply chain: replacement bits typically ordered from mainland; lead time consideration for tool stock-out events
- HONBLUE-specific observations to be documented during SME review

## Related entries

- Substrates this fabricates:
  - `aluminum-composite-material` — primary rigid; routing and V-grooving
  - `pvc-sheet` — routing for dimensional letters and shapes
  - `acrylic-sheet` — premium routing; flame-polish for premium edges
  - `corrugated-polypropylene` — thinner stock; less common (Zund handles most corrugated-polypropylene cuts)
- Substrates this does NOT fabricate:
  - All flexible roll substrates (vinyl, banner, fabric)
  - Fasara decorative film
  - Films generally
- Upstream workflows:
  - `prepress-file-prep` — cut file generation
  - `flatbed-print-hp-r2000` — when print-then-route sequence is used
  - `mount-rigid-to-substrate` — when mount-then-route sequence is used
- Downstream workflows:
  - sign-assembly (NOT YET DRAFTED) — multi-piece assembly after cutting
- Labor associated:
  - finishing-labor (NOT YET DRAFTED) — operator performs CNC routing and tab cleanup
- Alternative workflows:
  - `zund-contour-cut` — for thinner rigid and all flexible material; not for thick rigid
- Reference documents:
  - none specific (CNC routing is industry-standard practice, not warranty-driven)

## Notes and history

CNC routing capability is the differentiator between LFG shops that handle full rigid signage fabrication and those that limit to print-and-ship. The investment in CNC equipment (typically $30K-$150K depending on size and tooling) plus the operator skill required puts it in the "specialist" category for shop capabilities.

For HONBLUE positioning, CNC router capability enables the dimensional letter, channel letter, monument sign, and custom-shape signage segments — meaningfully higher margin than commodity flat-print work and harder for competitors to replicate without equivalent capability and skill.

**Action items before this entry supports customer-facing operations:**

1. Confirm HONBLUE CNC router make/model and work envelope
2. Document HONBLUE tooling library and material capabilities
3. Document HONBLUE CAM software and toolpath conventions
4. Document HONBLUE operator skill profile and depth of CNC routing capability
5. Document HONBLUE typical CNC project profile (dimensional letters? monuments? custom shapes?)
6. Document HONBLUE QC standards for cut quality, edge finish, and dimensional accuracy
7. Document HONBLUE Hawaii-specific tooling-supply considerations
