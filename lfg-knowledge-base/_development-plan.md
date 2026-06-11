# HONBLUE KB — LFG Division Development Plan (post-B9 / post-P-Taxo)

**Status as of 2026-06-10 (P-Taxo close):** 115 substrate entries (84 → 115 in P-Taxo Step 4) across the 10-family taxonomy with full JET#### inventory cross-reference and stocking_status flags. 21+ product entries at Phase 1A-1B confidence (P1 refresh complete; 3 pilot products at enriched Phase 1B schema). 9 industries + 9 use-cases at Phase 1A confidence. 14 workflows (+ premask-application from P-Taxo Step 5) + 8 labor entries (P2-1 added wallcovering-install + floor-graphic-install). 9+ reference docs.

**Total KB:** 207 entries / 0 validator errors / 129 intentional warnings.

**P-Taxo (substrate taxonomy implementation) — ✅ COMPLETE** (2026-05-29 → 2026-06-10). See `_p-taxo-completion-report.md` for full close-out. Established: 10-family substrate taxonomy, master/specialization pattern (commercial-wallcovering + mounting-adhesive-family added), JET#### inventory bridge, P3 hardware catalog routing doc, premask workflow consumable layer.

**Bottleneck:** SME availability (Stan / Install Lead / Finishing Operator / Sales). Defer SME review until SMEs are available.

**This plan covers everything Henry can drive without waiting on SMEs**, then SME review last.

---

## Phase 2 — Layer build-out (no SME dependency)

### P1 — Products layer refresh **(CURRENT)**

**Scope:** Pull the 21 product entries forward to match the new substrate truth from B1-B9.

**Why first:** Products are how customers ASK ("I need a wall graphic"); substrates are how production THINKS. The intake bot and sales tool live at the product layer. Currently the products reference substrate IDs that have been renamed across B4-B7 (`type-ii-vinyl-wallcovering` → `commercial-wallcovering`, `pvc-sintra` → `pvc-sheet`, `acm-dibond` → `aluminum-composite-material`, `coroplast` → `corrugated-polypropylene`, `18oz-blockout-banner` → `blockout-banner`, `13oz-scrim-banner` → `scrim-banner`).

**Per-entry refresh checklist:**

- Cross-references — verify every substrate / workflow / labor reference resolves to current ID; update stale ones
- Substrate composition — refresh the documented composition pattern using new substrate-layer truth (which substrate options HONBLUE actually carries; tier positioning)
- Workflow + labor composition — verify the workflows / labor types reference current entries
- Aliases — capture customer search language for the eventual B2C alignment (placeholder; deep alignment in P6)
- Confidence — raise to 8-9 where the substrate-layer evidence supports it
- Legal implications — populate per the post-B1 schema
- Source documents — link to relevant substrate sources via cross-reference, not duplicated text

**21 products to refresh:**

| Product | Notes |
|---|---|
| `ada-signage` | Refresh with B1 vinyl + ADA tactile substrate options |
| `backlit-signage` | Refresh with B1 3M 3635 light management film + 3630 translucent (referenced in B1 entries) |
| `banner-fabric` | Refresh with B6 fabric SEG banner |
| `banner-mesh` | Refresh with B6 mesh banner |
| `banner-vinyl` | Refresh with B6 scrim banner + blockout banner family |
| `barricade-graphic` | Refresh with B1 3M barricade vinyl + B5 corrugated polypropylene |
| `building-wrap` | Refresh with B1 wrap films + B5 honeycomb / lightweight construction wrap |
| `dimensional-letters` | Refresh with B4 acrylic + ACM + B5 foam-board + B9 wood |
| `flat-sign` | Refresh with B4 ACM + acrylic + PVC + B5 corrugated PP + foam board + B9 wood |
| `fleet-wrap` | Refresh with B1 3M IJ180Cv3 + IJ40 + IJ48C; cross-ref Avery / Orafol placeholder pending stubs |
| `floor-graphic` | Refresh with B2 3M 3645/3647 + B8 Drytac / Legacy / SEAL Floor Guard + Jessup Matador (reusable variant) |
| `kiosk-wrap` | Refresh with B1 wrap films + B4 ACM substrate |
| `pop-retail` | Refresh with B1 vinyl + B4 acrylic + B5 foam board + B8 SEAL Print Shield Polycarbonate / Deep Crystal |
| `pos-menu-signage` | Refresh with B4 acrylic + ACM + B8 SEAL Write dry-erase + HB Dry Erase |
| `t3versaframe` | Specific T3 hardware frame — refresh hardware compatibility list per P3 hardware catalog |
| `tradeshow-display` | Refresh with B1 vinyl + B5 foam board / Falconboard + B8 SEAL heat-set lamination + B9 Polysorb graphic-wrap |
| `vehicle-decal` | Refresh with B1 vinyl + Drytac Polar Grip (textured surfaces) |
| `wall-graphic` | Refresh with B1 IJ40 + B2 8519/8520 lamination + B3 textured wall guide |
| `wallpaper-b2b` | Refresh with full B7 wallcovering family (DreamScape, Walltalkers, Wall Armor, Roman adhesives, textile, peel-and-stick) — substantial uplift |
| `wayfinding-system` | Refresh with B4 ACM + B5 foam board + B6 Plasticade A-frame family |
| `window-graphic` | Refresh with B3 8170 perforated + 8150 ClearView + Fasara + B8 FLEXcon 6180 two-part + JETbond UVJ210 |

**Tier 1 product renames** (Henry to confirm — analogous to substrate Tier 1 renames):
- None identified yet; surface during P1 if any products carry brand prefixes that should be generic, or category names that conflict with customer language

**Deliverable:** all 21 product entries refreshed to confidence 8-9, validator clean. Estimated: 5-7 batches similar to B-series cadence.

---

### P2 — Install discipline deep-build (specialty considerations per material × environment)

**Scope:** Build out the install/labor layer with the specialty considerations that surfaced across B1-B9. Currently 7 labor entries; many install disciplines documented in substrate `confidence_notes` and `application` sections but not yet captured in dedicated labor entries.

**Why second:** Install is where the customer's expectation meets HONBLUE's operational reality. The specialty considerations are real differentiators (and real failure modes if mis-specified).

**Specialty install considerations surfaced in B1-B9 that need dedicated entries or labor-entry deep-builds:**

| Install discipline | Source batch | Specialty consideration |
|---|---|---|
| Wallcovering install (commercial vinyl) | B7 | DreamScape humidity protocol (65°F+ for 4 days before / throughout / 4-7 days after); Roman adhesive cure-time discipline |
| Wallcovering install (Walltalkers) | B7 | ≥3-year documented installer experience requirement per Division 09 72 00 §1.4 B |
| Wallcovering install (textile/grasscloth) | B7 | Vinyl-look vs true textile distinction; install method differs |
| Floor graphic install (3M MCS path) | B2 | UL 4R14 slip-resistance verification; IJ40 + 3645 composition |
| Floor graphic install (Drytac paired) | B8 | Polar Grip + Floortex 200 sequence; -5°F installable (Hawaii irrelevant) |
| Floor graphic install (Legacy multi-standard) | B8 | Documented slip-rating standard per jurisdiction (EN/DIN/AS-NZS/ANSI/FDA) |
| Floor mat placement (Matador) | B8 | No-adhesive placement; high-shear traffic may shift mat |
| Two-sided window install (FLEXcon 6180) | B8 | Interior-mount sequence; permanent-to-print + removable-from-glass |
| Window film install (perforated) | B3 | Dry application only; first-surface only; not for heated/wipered/coated windows |
| ADA tactile install | (workflow exists; review) | Photopolymer resin specifics; touchable raster compliance |
| Acoustic panel install (Polysorb) | B9 | Z-clip / impalement clip / frame mount selection per project |
| A-frame placement (Plasticade) | B9 | Hawaii trade-wind ballast discipline; sand-fill protocol |
| Channel letter mounting | (gap) | Raceway / flush / halo mount discipline; electrical scope |
| Dimensional letter mounting | (gap) | Pin mount / flush mount / halo mount; anchor system per wall substrate |
| Liquid coating application (Wall Armor) | B7 | StarLam 1600R Roll-to-Roll required for Type II Certification |
| Heat-set lamination (SEAL Print Guard) | B8 | 185-215°F activation; heated roller laminator required |
| Reverse-print workflow (Matador, FLEXcon 6180) | B8 | Print on back / view through front; orientation discipline |
| Outdoor sign install — wind load | (gap) | Anchor / ballast / foundation per environment |
| High-rise wallcovering install | (gap) | Scaffold scope, OSHA compliance |
| Vehicle wrap install (full vs partial) | B1 | 2-person crew required for full wrap |
| Marine-adjacent install | (gap) | Salt-air anchor selection, sealant choice |

**Deliverable structure:**
- Refresh 7 existing labor entries with specialty considerations from B1-B9
- Add new labor entries where gap is significant (channel letter / dimensional letter mounting, outdoor wind-load, high-rise wallcovering, marine-adjacent)
- Cross-reference each labor entry to the substrate / product entries that depend on it

**Estimated:** 3-4 batches.

---

### P3 — Hardware catalog (mounting / framing / fastening per substrate × product × environment)

**Scope:** NEW layer for substrate/product-specific hardware. Surfaced by Henry as a gap not yet in the KB.

**Why third:** Hardware is where the substrate meets the building. Hawaii's environmental conditions (salt air, trade winds, high UV) make hardware selection consequential. Currently substrates document mounting in narrative form but there's no dedicated hardware catalog.

**Hardware categories observed across B1-B9 substrates + general LFG practice:**

| Hardware category | Use case | Substrate dependency |
|---|---|---|
| **Standoffs** | ACM / acrylic flat sign mounting | `aluminum-composite-material`, `acrylic-sheet` |
| **Edge grips / clamps** | Acrylic / polycarb display mounting | `acrylic-sheet`, `polycarbonate`, `legacy-polycarb-laminate` |
| **Z-clips / French cleats** | Acoustic panel / framed art mounting | `polysorb-acoustic-panel`, framed signage |
| **Impalement clips** | Lightweight panel mounting | `polysorb-acoustic-panel`, foam board |
| **Banner grommets** | Vinyl / fabric banner edge finishing | `scrim-banner`, `blockout-banner`, `mesh-banner`, `banner-fabric` SEG |
| **Pole pockets** | Banner pole/rod attachment | banners |
| **Wind slits** | Outdoor banner wind relief | `mesh-banner`, `scrim-banner` outdoor |
| **Banner brackets** | Storefront / pole-mount banner hardware | banners + building |
| **A-frame holders** | Sandwich-board signage | `plasticade-a-frame-sign-holder` (covered B9) |
| **H-stakes / sign stakes** | Yard / event signage | `corrugated-polypropylene` |
| **Post brackets / sign-post systems** | Wayfinding / parking lot signage | `aluminum-composite-material`, `aluminum-sheet` |
| **Monument bases** | Outdoor wayfinding monument signs | (gap) |
| **Channel letter mounting (raceway / flush / halo)** | Backlit channel letter signage | `3m-3635`, acrylic face, aluminum channel |
| **Dimensional letter mounting (pin / flush / halo)** | Dimensional letter signage | acrylic, ACM, foam board, wood |
| **Pin mounts / studs** | Standoff and flush dimensional letter mount | dimensional letter products |
| **Sandblast-resistant anchors** | Marine-adjacent / outdoor permanent | marine / outdoor products |
| **Ballast systems** | A-frames + outdoor portable signage | Plasticade family + outdoor portables |
| **Frame systems (SEG, Versaframe, etc.)** | Tension-fabric and rigid sign frames | `t3versaframe` (exists), SEG, snap frames |
| **Anchor selection by wall substrate** | Drywall / concrete / brick / wood | install-method decision tree per wall substrate |
| **Sealants / adhesives (architectural)** | Sign-to-substrate bonding | various |
| **Wind clips / tab-locks** | Outdoor banner / sign tension hardware | outdoor banners and rigid signs |
| **Floor-graphic install tools (squeegees, rollers)** | Consumables, not hardware per se | floor graphic install scope |
| **Acrylic edge-polish / chamfer tools** | Edge finishing for acrylic | acrylic substrate |
| **Marine-grade hardware (316 stainless)** | Salt-air-adjacent install | marine product family |

**Deliverable structure:**
- New top-level folder: `/hardware/` (parallel to `/substrates/`)
- One entry per hardware family with: typical hardware part list, substrate compatibility, environment compatibility, install discipline, manufacturer / supplier, Hawaii-specific considerations (salt air, trade winds), legal implications (anchor pull-out load, wind-load rating per jurisdiction)
- Cross-references from substrate entries via new `compatible_hardware:` field
- Cross-references from product entries via expanded composition pattern

**Estimated:** 4-5 batches.

---

### P4 — Production / workflow deep-build

**Scope:** Draft the missing workflow entries surfaced across B6-B9, plus refresh existing workflows with the new substrate truth.

**Why fourth:** Workflows are the recipe layer. Missing workflows show up as "closest existing" comments in substrate entries; explicit workflow entries replace the comments.

**Missing workflows to draft:**

- **`laminate-heat-set-overlaminate`** (B8 — SEAL Print Guard family) — heat-set lamination process; 185-215°F activation; heated roller laminator equipment
- **`liquid-coating-application`** (B7 — ClearShield Wall Armor) — three application methods (hand-roller / StarLam Roll-to-Roll / HVLP spray); Type II Certification dependency
- **`acoustic-panel-graphic-wrap`** (B9 — Polysorb) — printed face graphic on PET fiber acoustic core; mount-and-wrap discipline
- **`reverse-print-rigid-substrate`** (B8 — Jessup Matador, FLEXcon 6180) — print on back; viewing surface is the protected face; orientation discipline
- **`two-sided-window-graphic-print`** (B8 — FLEXcon 6180) — two-pass print + mounting film lamination; drying-powder + UV-varnish constraints
- **`backlit-sign-construction`** (B1 reference — 3M 3635 + 3630 + acrylic face) — channel letter / sign cabinet build; multi-layer composition
- **`eco-solvent-print`** (B9 — Artist Photo Paper) — eco-solvent press workflow; pre/post heater discipline
- **`screen-print-3m-1900-ink`** (B1 reference — 3M 3635 family) — screen printing path
- **`hp-r2000-flatbed-rigid-print`** (referenced extensively; may exist — verify) — flatbed UV print on rigid substrates

**Existing workflows to refresh:**

- `latex-print-hp-latex` — add substrate compatibility list per B1-B9 substrates
- `flatbed-print-hp-r2000` — verify substrate compatibility list per B4-B5 rigid substrates
- `laminate-roll-overlaminate` — refresh substrate-laminate compatibility matrix per B2 + B8
- `mount-rigid-to-substrate` — refresh substrate matrix per B4-B5 rigids
- `cnc-router-fabricate` — refresh substrate compatibility per B4 rigids + B9 Polysorb
- `zund-contour-cut` — refresh substrate matrix
- `prepress-file-prep` — verify generic; should be substrate-agnostic
- `white-ink-printing` — refresh per B5 foam board + B9 photo paper white-ink workflow
- `subsurface-print` — verify per B4 acrylic
- `uvgel-print-canon-colorado` — verify substrate compatibility
- `ada-tactile-fabrication` — verify substrate / process per ADA product needs

**Estimated:** 2-3 batches.

---

### P5 — B10 housekeeping (backfill incrementally; not its own batch)

Originally planned as B10; deprioritized per Henry 2026-05-29. Backfill incrementally as part of P1-P4.

- Baltic Birch Sveza wood substrate entry (single substrate; 1 hr)
- `_vocabularies.md` substrate_category update with new values (`floor_mat`, `acoustic_panel`, `sign_hardware`, `paper_print_media`) — 30 min
- Reference docs cleanup (3M MCS bulletins consolidation already in `_references/3m-mcs-warranty-bulletin.md` and `3m-mcs-hp-latex-components.md` — verify coverage; add gaps)
- Final validator pass after P1-P4 completion

---

## Phase 3 — Customer-facing prep (no SME dependency)

### P6 — shop.honblue.com B2C alias alignment

**Scope:** Map shop.honblue.com customer search language to KB entries via alias additions across substrates AND products.

**Why before deploy:** Without B2C alias alignment, customer queries miss the right entries. This is the prep step for any customer-facing tool (intake bot, sales rep search, etc.).

**Method:**
- Fetch shop.honblue.com product pages and capture customer-language product names
- Map each B2C product name to one or more KB substrate / product entries
- Add B2C language to the `aliases:` field of the relevant entry
- Verify the alias works as a search hit through the existing alias coverage

**Deliverable:** Updated aliases across affected entries; documented mapping table from B2C name → KB entry ID.

**Estimated:** 1-2 batches.

---

### P7 — Pricing / tier-positioning synthesis document

**Scope:** Synthesize the dozens of tier-positioning insights from B1-B9 into a coherent positioning document for sales.

**Why before deploy:** Sales conversations need a single artifact that captures the "which product when" decision logic. Currently scattered across substrate entries and the SME log.

**Topics surfaced in B1-B9 that need consolidated positioning:**

- **Three-tier dry-erase positioning** (B7-B8): HB Dry Erase Film promo / SEAL Write laminate / Walltalkers commercial wallcovering
- **Six-path floor-graphic warranty positioning** (B2-B8): 3M MCS / Drytac paired / Legacy multi-standard / Drytac premium / Jessup reusable / SEAL UL 410
- **Heat-set vs pressure-sensitive lamination positioning** (B8): equipment-capability question
- **Polycarbonate vs PVC display lamination positioning** (B8): chemistry-class question
- **Polysorb 1/2" vs 1" Hz-band tradeoff** (B9): Hz-band-specific selection vs NRC single-number
- **DreamScape wallcovering family** (B7): commercial vinyl / Terralon non-woven / textile / antimicrobial tier matrix
- **3M ChromaFlow / IJ180Cv3 / IJ40 / IJ48C tier matrix** (B1): cast vinyl tiers
- **MCS vs Basic Warranty positioning** (B1 — IJ35 correction): warranty path elicitation
- **Two-part window system vs single-part** (B8): use-case-driven
- **Hawaii MCS Zone 2 implication** (B1 correction): Hawaii warranty period adjustment
- **Hawaii humidity-adjusted install protocol** (B7): cross-batch pattern
- **Hawaii climate-controlled storage discipline** (B8-B9): cross-batch pattern

**Deliverable:** `_positioning-and-pricing.md` document with decision matrices, customer-intake questions, and tier-positioning rationale.

**Estimated:** 1 batch.

---

## Phase 1B — SME review (LAST — when SMEs available)

### Q1-Q4 — Per-owner SME review docs

**Scope:** Generate review-ready documents for each SME owner, pre-organized so reviewing is fast.

**Per-owner review docs:**

- **Q1 — Stan (Operations / Stocking)** review doc: all Stan items from `_sme-questions.md` consolidated; per-substrate stocking confirmation + supplier path + pricing tier positioning + relationship management
- **Q2 — Install Lead** review doc: all install-discipline items; specialty install protocol verification; Hawaii field reality observations
- **Q3 — Finishing Operator** review doc: all production-workflow items; press settings; lamination protocols; heat-set + reverse-print + two-sided workflows
- **Q4 — Sales / Estimating** review doc: customer-intake question library; tier-positioning scripts; pricing path

**Method:**
- One sit-down per SME owner with the review doc + KB context
- SME answers; Henry (or claude in pair) captures answers in the `honblue_standard` section of each affected entry
- Each answered item raises status from `draft` to `sme-reviewed` on the relevant entry
- Items requiring further verification stay in the SME log

**Deliverable:** entries with completed `honblue_standard` layers; status moves toward `sme-reviewed` and eventually `verified`.

**Estimated:** 4 review sessions (1 per SME owner); plus authoring time to capture answers.

---

## Summary trajectory

| Phase | Item | Effort | SME dependency |
|---|---|---|---|
| 2 | P1 Products refresh | 5-7 batches | No |
| 2 | P2 Install discipline | 3-4 batches | No |
| 2 | P3 Hardware catalog | 4-5 batches | No |
| 2 | P4 Workflow deep-build | 2-3 batches | No |
| 2 | P5 Housekeeping (B10) | incremental | No |
| 3 | P6 B2C alias alignment | 1-2 batches | No |
| 3 | P7 Pricing positioning doc | 1 batch | No |
| 1B | Q1-Q4 SME review | 4 sessions | YES |

**Total batches: ~16-22 batches before SME review.**

Each phase is independent enough that ordering is flexible if a higher-priority customer-facing milestone emerges.
