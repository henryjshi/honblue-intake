# SME Questions Log

Running log of unresolved questions for HONBLUE SMEs. Organized by SME owner and priority.

This log is the source of truth for what needs to be answered during Phase 1B (SME refinement). Each question references the entry that flagged it; entries' `confidence_notes` and "Action items" sections are the detailed context.

**How to use this log:**

- SMEs review their assigned section (their name as the owner)
- For each question: answer in a structured way; the answer should be added to the relevant entry's `honblue_standard` section AND the question marked complete here
- Priority tiers indicate impact on customer-facing usability — `critical` items block accurate customer-facing claims; `high` items affect operational planning; `medium` and `low` items refine the KB but don't block use

**Status legend:**

- 🔴 open — needs SME input
- 🟡 in-progress — SME has been asked; awaiting response
- 🟢 closed — answer captured in relevant entry; honblue_standard section updated

---

# Phase 1B SME Review — consolidated by owner

**Updated 2026-06-01 (post-sub-batch-25).** This is the actual SME-review document. Each owner section consolidates all items from B1-B9 + P1-1 through P1-4 + P6 + sub-batches 22-25 surfaced for that owner. The chronological batch-closure archive (below) retains the audit trail of when each item surfaced.

## Top-priority MULTI-PRODUCT blockers

These 3 items each block confidence-8 elevation across multiple products. Resolving any one of these unblocks 2-3 products. **Phase 1B SME review should target these first.**

| Blocker | Owner | Blocks |
|---|---|---|
| 🔴 **HONBLUE Walltalkers ≥3-yr documented installer roster compliance** | Install Lead | `dry-erase-wall-system`, `wallpaper-b2b` |
| 🔴 **HONBLUE Marabu StarLam 1600R Roll-to-Roll availability** | Install Lead / Finishing | `wall-protection-coating`, `wallpaper-b2b` (Wall Armor Type II Certification) |
| 🔴 **HONBLUE dye-sub print path (in-house vs outsourced)** | Stan / Finishing | `step-and-repeat-backdrop`, `banner-fabric`, `tradeshow-display` |

## Other RED items (single-product critical blockers)

| Blocker | Owner | Affects |
|---|---|---|
| 🔴 HONBLUE heated roller laminator at 185-215°F availability | Finishing | SEAL Print Guard heat-set composition viability (`tradeshow-display`, `pop-retail`) |
| 🔴 HONBLUE ADA production capability (in-house vs outsourced) | Stan | `ada-signage` confidence cap |
| 🔴 HONBLUE T3VersaFrame proprietary system documentation | Stan / Marketing | `t3versaframe` confidence cap |
| 🔴 HONBLUE Artist Photo Paper distributor / manufacturer attribution | Stan | `artist-photo-paper` substrate + `wall-art-poster-print` product confidence cap |
| 🔴 HONBLUE shop.honblue.com → 4 material variants → specific stocked products mapping | Stan | B2C production pipeline activation (4 variants × Suede/Fabric/Canvas) |

## Confidence-cap status

Of **40 product entries** (32 LFG products + 8 services after sub-batch 20): **24 at confidence 8 / 7 capped at confidence 7 pending SME / 8 services not yet confidence-scored**.

Capped-at-7 entries: `ada-signage`, `banner-fabric`, `t3versaframe` (production-mode unresolved), `acoustic-panel`, `step-and-repeat-backdrop`, `dry-erase-wall-system`, `wall-protection-coating`, `wall-art-poster-print` (substrate stocking + workflow capability + recurring blockers).

## Sub-batch 24-25 product-fields SME validation queue (NEW)

Sub-batches 24-25 added 6 product schema fields. Each needs per-product SME validation before downstream consumers (intake UI, estimator, chatbot) can rely on the values. **40 products × 6 fields = 240 cells to validate**, but most settle to defaults quickly — the exceptions are the work.

| Field | Validation question | Owner | Volume |
|---|---|---|---|
| `default_production_mode` | For each of 28 in_house products: is it actually in_house, or is some portion quietly outsourced? | Stan | 28 confirmations |
| `default_outsource_partners` | For each of 11 hybrid products: which partner(s)? | Sales / Stan | 11 to populate (listed below) |
| `eligible_substrates` | For each product: is the list complete? Are tier tags (budget/standard/premium/specialty) right for HONBLUE's positioning? | Stan + Sales | 40 reviews |
| `size_constraints` | For each printed product: max-unsemmed-in (press width), seaming trigger, max-practical-in (multi-panel ceiling), oversize handling | Finishing / Press | 18 print-path products |
| `site_survey.requirement` | For each install-required product: never / conditional / always? When conditional, what triggers a visit? | Install Lead | 22 install-path products |
| `customization_scope` | For each product: custom_size / custom_shape / custom_finish / custom_substrate — yes / no / limited? | Sales | 40 reviews |

**11 hybrid products needing `default_outsource_partners`**: `a-frame-sign`, `ada-signage`, `backlit-signage`, `banner-fabric`, `dimensional-letters`, `flat-sign`, `pop-retail`, `step-and-repeat-backdrop`, `t3versaframe`, `tradeshow-display`, `window-graphic`. *(Sub-batch 24 carry-forward.)*

**14 substrate IDs referenced in `eligible_substrates` but not yet authored in substrates/**: `13oz-scrim-banner`, `18oz-blockout-banner`, `acm-dibond`, `acoustic-substrate`, `canvas`, `coroplast`, `dreamscape-suede`, `e-panel`, `jessup-matador`, `photo-paper`, `pvc-sintra`, `type-ii-vinyl-wallcovering`, `walltalkers-dry-erase`, `walltalkers-mag-rite`. Some are alias-rename problems (existing entries under different canonical IDs — e.g., `coroplast` → `corrugated-polypropylene`, `pvc-sintra` → `pvc-sheet`); some are true authoring gaps (`canvas`, `dreamscape-suede`, `e-panel`). Resolution is KB-authoring work, not SME work — but tier assignments and "is this substrate actually offered for this product" answers ARE SME work. *(Sub-batch 25 carry-forward.)*

---

# 🟦 Stan (Operations / Stocking) — consolidated review list

## Critical (RED)

- 🔴 shop.honblue.com 4-variant substrate confirmation (Peel & Stick Suede / Peel & Stick Fabric / Paste the Wall Suede / Paste the Wall Canvas → specific stocked products). Without confirmation production pipeline can't auto-route Shopify orders. *(P6)*
- 🔴 HONBLUE dye-sub print path — in-house OR outsourced. Blocks 3 products. *(B6 / P1-3 / P1-4)*
- 🔴 HONBLUE ADA production capability — in-house photopolymer? in-house raster Braille on PVC? outsourced premium? Determines `ada-signage` cap. *(P1-3)*
- 🔴 HONBLUE T3VersaFrame proprietary system documentation + component sourcing. *(P1-3)*
- 🔴 HONBLUE Artist Photo Paper distributor + manufacturer attribution (LexJet? Sihl? MagicInkjet? FDC?). Affects `artist-photo-paper` substrate + `wall-art-poster-print` product. *(B9 / P1-4)*

## 3M family stocking (B1-B3, P1-1 through P1-3)

- HONBLUE 3M IJ180Cv3 + IJ40 + IJ180mC-10UR + IJ48C + Envision LX480mC stocking quantities
- HONBLUE 3M IJ35 positioning — confirmed Basic Warranty (NOT MCS); update sales positioning
- HONBLUE 3M 1080 color-change wrap catalog colors / finishes stocked vs special order
- HONBLUE 3M 680CR engineer-grade reflective stocking + customer base (emergency / utility / school bus / commercial)
- HONBLUE 3M Scotchcal 7125 (premium) / 7725 (intermediate) cut vinyl color stocking
- HONBLUE 3M Barricade Vinyl stocking — retail / hospitality construction-period customer base
- HONBLUE 3M 3635 Light Management Film series stocking + project-driven ordering pattern (LEF / Day-Night / Dual Colour)
- HONBLUE 3M 8519 / 8520 / 8518 laminate stocking
- HONBLUE 3M 8991 / 8993 anti-graffiti polyester hardcoat stocking
- HONBLUE 3M DI-NOC stocking + popular SKU catalog (wood grain / stone / metal / abstract)
- HONBLUE 3M IJ8624 textured-wall film + Textured Surface Applicator Tools availability
- HONBLUE 3M IJ8150 ClearView stocking + white-ink press capability (affects visual outcome)
- HONBLUE 3M 8170 P40 / P50 perforated stocking
- HONBLUE 3M Fasara catalog SKU stocking + wet-application install scope (in-house vs subcontractor)

## Rigid substrate stocking (B4-B5, P1-2)

- HONBLUE ACM brand variants stocking (Dibond / E-Panel / MAXmetal / Compbond / Alumalite / Acmlite)
- HONBLUE PVC sheet brand stocking (Sintra / Celtec / others) + thickness range
- HONBLUE acrylic brand stocking (Lucite / Optix / Acrylite) + cast vs extruded preference
- HONBLUE polycarbonate stocking
- HONBLUE foam-board variants stocking (FOME-COR / EnCore Extreme / FiberMark DuoBoard)
- HONBLUE Falconboard honeycomb-paperboard stocking (eco-positioning differentiator)
- HONBLUE Coroplast brand variants stocking (Cor-X / Signflute) + 4mm / 6mm
- HONBLUE aluminum-sheet stocking
- HONBLUE wood substrate (Baltic Birch Sveza) stocking + grade

## Banner family stocking (B6)

- HONBLUE UltraFlex scrim + blockout + mesh banner family stocking
- HONBLUE Arlon DPF 8000 vs Avery DPF 8000 vs equivalent stocking
- HONBLUE 2037 heavyweight blockout stocking
- HONBLUE banner finishing inventory (grommets, pole pockets, wind slits)

## Wallcovering stocking (B7)

- HONBLUE DreamScape product family stocking — Type II vinyl / Terralon / Suede / Matte / antimicrobial / textile variants
- HONBLUE Koroseal Walltalkers stocking — 6 sub-variants (Nu-Vu-Rite / Project-Rite / Matte-Rite / Projectable Mag-Rite / Mag-Rite / Mag-Rite 59)
- HONBLUE ClearShield Wall Armor stocking + cure-time management
- HONBLUE Roman PRO-880 / PRO-838 / PRO-999 adhesive stocking
- HONBLUE Roman primer pairing (which primer goes with which substrate)

## Floor / specialty / new substrates (B8-B9)

- HONBLUE Drytac Polar Grip + Floortex 200 + Emerytex stocking
- HONBLUE Legacy Floorguard (FDA 21 CFR 177.1975 food-contact) + Polycarb stocking
- HONBLUE SEAL Print Guard heat-set family stocking (DEPENDS ON heated roller laminator)
- HONBLUE SEAL Print Shield PS family stocking (12 variants documented)
- HONBLUE SEAL Write dry-erase laminate stocking
- HONBLUE HB Dry Erase Film stocking (FDC promotional grade)
- HONBLUE FLEXcon 6180 + DF492211 two-part system stocking
- HONBLUE FLEXcon JETbond UVJ210 single-part stocking
- HONBLUE Jessup Matador stocking (texture: fine 6511 / coarse 6512; backer: clear 6015 / white 6025)
- HONBLUE Polysorb stocking (1/2" + 1" thickness; color palette)
- HONBLUE Plasticade A-frame stocking (Signicade Deluxe / MDX / Simpo II + bundle vs hardware-only pricing)
- HONBLUE magnetic-sheet stocking + bulk-pack pricing for high-volume

## Sub-batches 22-25 carry-forward (production posture + intake routing)

- 🟡 **`default_outsource_partners` for 11 hybrid products** — sub-batch 24 left these empty pending Sales / Stan input. Products: `a-frame-sign`, `ada-signage`, `backlit-signage`, `banner-fabric`, `dimensional-letters`, `flat-sign`, `pop-retail`, `step-and-repeat-backdrop`, `t3versaframe`, `tradeshow-display`, `window-graphic`. Each can have multiple partners (capacity overflow / specialty fit). *(Sub-batch 24)*
- 🟡 **In-house production-mode confirmation for 28 products currently flagged `in_house`** — quick sanity check: is any of this work actually quietly outsourced (e.g., specialty cuts to a sub, oversized work to mainland partner)? *(Sub-batch 24)*
- 🟡 **Rotary-engraving capability + scope** — sub-batch 22 created the workflow entry. In-house or outsourced? Used for: ADA awards / nameplates / control-panel labels / trophies? *(Sub-batch 22)*
- 🟡 **Eligible-substrate tier assignments per product** — sub-batch 25 inferred tier tags (budget/standard/premium/specialty) from LFG knowledge; Stan should validate these reflect actual HONBLUE positioning + stocked availability. *(Sub-batch 25)*

## Sourcing / equipment / business operations

- HONBLUE preferred default floor-graphic warranty path for sales when customer doesn't specify (3M MCS / Drytac paired / Legacy / others)
- HONBLUE food-service customer base targeting opportunity (Legacy Floorguard FDA differentiator)
- HONBLUE channel letter electrical contractor relationships — sub coordination model for backlit installs
- HONBLUE Vista System Partner formal status + Vista product catalog stocking
- HONBLUE LED module sourcing (vendor relationships, module specs stocked)
- HONBLUE Orbus / WS Display / Testrite SEG frame vendor relationships
- HONBLUE Hyble Menumaker pipeline status + Southern Glazers B2B distributor POS partnership
- HONBLUE Caldera RIP profile names per substrate / press combination (B2C 4 material variants + B2B equivalents)
- HONBLUE production turnaround reconciliation — shop.honblue.com FAQ says 1-3 days; homepage says 3-5 days. Real lead time?

---

# 🟧 Install Lead — consolidated review list

## Critical (RED)

- 🔴 **HONBLUE Walltalkers ≥3-yr documented installer roster compliance** per Spec §1.4 B. Blocks `dry-erase-wall-system` + `wallpaper-b2b`. *(B7 / P1-1 / P1-4)*
- 🔴 **HONBLUE Marabu StarLam 1600R Roll-to-Roll availability** — determines Wall Armor Type II Certification viability. Blocks `wall-protection-coating` + `wallpaper-b2b`. *(B7 / P1-1 / P1-4)*

## Hawaii-specific install protocols

- HONBLUE Hawaii humidity install protocol for DreamScape (65°F+ for 4 days before / throughout / 4-7 days after — humidity adjustment per project)
- HONBLUE Hawaii trade-wind A-frame placement discipline (sand ballast at MAX recommended for outdoor; placement on lee side of buildings)
- HONBLUE Hawaii trade-wind H-stake placement for yard sign (placement depth; secondary anchor for high-wind areas)
- HONBLUE Hawaii marine-adjacent fastener selection protocol (316 stainless or equivalent for coastal ACM / aluminum installs)
- HONBLUE Hawaii salt-air corrosion service-life observations for exterior signage
- HONBLUE Hawaii volcanic / vog exposure observations

## Floor graphic install (carryover B2 + B8)

- HONBLUE floor-graphic warranty path discipline at sales conversation — six NON-INTERCHANGEABLE paths (3M MCS / Drytac paired / Legacy multi-standard / Drytac premium 5-yr / Jessup reusable / SEAL UL 410); sales training implication
- HONBLUE Drytac paired-solution install sequence (Polar Grip + Floortex 200)
- HONBLUE Jessup Matador placement discipline (no adhesive; gauge weight; customer-facing placement guidance)
- HONBLUE jurisdictional documentation discipline (BS 476 vs ASTM E-84 per project; EN 13036-4 vs UL 4R14 vs ANSI B101.3 vs ASTM D-2047)

## Wall + window install (B3 / B7 / P1-1)

- HONBLUE textured-wall install discipline (3M IJ8624 + Textured Surface Applicator Tools + heat-gun activation)
- HONBLUE DI-NOC install discipline (squeegee technique + conformability + edge-trim discipline)
- HONBLUE FLEXcon Two-Part interior-mounted install (removable-to-glass / permanent-to-print sequence)
- HONBLUE Fasara wet-application install — in-house OR subcontractor (affects window-graphic composition)
- HONBLUE Roman PRO-880 6-week cure-time discipline for strippable removal
- HONBLUE Roman primer pairing protocol
- HONBLUE HB Dry Erase Film install workflow (dry-only application; flat-surface limitation)
- HONBLUE wallcovering install team capacity for multi-room hospitality programs

## Specialty install (B9 + P1-2 + P1-4)

- HONBLUE acoustic-panel install discipline (Z-clip / impalement clip / frame mount per project) — flag for P3 hardware catalog
- HONBLUE acoustic baffle overhead install + lift / scaffold capability
- HONBLUE A-frame hardware delivery / placement customer-facing guidance
- HONBLUE step-and-repeat on-site event setup capacity + venue load-in coordination
- HONBLUE face-mount acrylic install (stand-off mount) for wall-art-poster-print
- HONBLUE wood dimensional letter Hawaii humidity protocol (finish + mount + expansion allowance)

## Vehicle + building install (B1 + P1-2)

- HONBLUE 3M Barricade Vinyl removal protocol at end of construction period
- HONBLUE multi-story building wrap scaffold coordination with GC scaffolding contractor
- HONBLUE wind-load engineering process — engineer-of-record arrangement for multi-story installs
- HONBLUE OSHA compliance discipline for high-elevation installs

## Wayfinding + ADA + dimensional install (P1-3)

- HONBLUE ADA install protocol + compliance documentation standards
- HONBLUE ADA mounting-height customer coordination (48-60" centerline; 9-12" baseline per door type)
- HONBLUE Vista System modular wayfinding install discipline
- HONBLUE multi-building campus wayfinding program coordination (healthcare campus / hospitality resort)
- HONBLUE backlit channel letter electrical contractor coordination protocol
- HONBLUE Halo-lit dimensional letter stand-off depth specification

## Specialty access scopes

- HONBLUE ATM wrap bank-coordinated access protocol
- HONBLUE equipment wrap OEM warranty verification protocol
- HONBLUE banker / financial-services access coordination

## Sub-batches 22-25 carry-forward (install dimensions + site-survey routing)

- 🟡 **Site-survey requirement per product** (sub-batch 25): confirm the never / conditional / always classification per product. For products marked `conditional`, populate the `conditions:` body — what specific factors trigger a site visit (substrate-on-substrate uncertainty, elevation, electrical scope, ADA compliance, surface prep ambiguity, multi-vendor coordination). *(Sub-batch 25)*
- 🟡 **`install_environment`, `install_scope_modifiers`, `mounting_method` tagging** (sub-batch 22): backfill these three dimensions across existing labor entries. Provides the routing axis the intake UI uses to match crew skill + travel scope + access requirements. *(Sub-batch 22)*
- 🟡 **`roman-wallcovering-adhesives` substrate identification** (sub-batch 21 carryover, surfaced again by linter): 6 wallpaper-b2b compositions reference this nonexistent substrate ID. Decision: which Roman adhesive does HONBLUE actually stock (PRO-880 strippable / PRO-838 clear / PRO-999 heavy-duty / others)? Then either author the substrate entry, split into multiple primer-specific entries, or rename the references. *(Sub-batch 21)*
- 🟡 **Wall-art-poster-print install scope** — face-mount acrylic stand-off install + ACM-backed mount discipline (sub-batch 25 surfaced these in customization_scope as `limited` for custom_finish) — confirm install crew comfort + tool inventory for stand-off mounts. *(Sub-batch 25)*

---

# 🟨 Finishing Operator — consolidated review list

## Critical (RED)

- 🔴 **HONBLUE heated roller laminator at 185-215°F availability** — SEAL Print Guard heat-set composition viability across multiple products. *(B8 / P1-1 / P1-2 / P1-4)*
- 🔴 **HONBLUE dye-sub print path + SEG silicone-edge-sewing capability** (in-house vs outsourced). Blocks 3 products. *(B6 / P1-3 / P1-4)*

## Workflow constraints to document

- HONBLUE FLEXcon Two-Part System workflow — NO UV varnish on print side that bonds to mounting film; NO drying powder on conventional offset (press operator training)
- HONBLUE 3M 1080 color-change wrap install workflow (no print/laminate step; install-only)
- HONBLUE reflective vinyl print workflow for 3M 680CR branded reflective applications
- HONBLUE 3M Fasara wet-application workflow (if in-house)
- HONBLUE Wall Armor application method preference (StarLam Roll-to-Roll Type II Certified path vs manual / HVLP non-certified path)

## Press settings + Caldera profiles

- HONBLUE Caldera profile names per substrate × press combination (HP Latex L360 / R2000 / Canon Colorado)
- HONBLUE photo paper print parameters (pre/post heater at ~30°C; humidity 30-60%; drying discipline; Artist Paper guidelines)
- HONBLUE floor-laminate roll lamination settings by gauge (Drytac Floortex 200 8 mil / Drytac Emerytex 4 mil / Legacy Floorguard 5 mil / SEAL Floor Guard PS 6 mil / 3M 3645 8 mil)
- HONBLUE Polysorb CNC routing parameters (PET fiber acoustic substrate)
- HONBLUE foam board / Falconboard R2000 flatbed print parameters
- HONBLUE CNC routing wood parameters (hardwood vs PVC vs acrylic — different feed rates / tooling)

## White-ink + specialty workflows

- HONBLUE white-ink press capability for 3M IJ8150 ClearView visual outcome
- HONBLUE white-ink workflow on photo paper (backlit applications)
- HONBLUE Jessup Matador REVERSE-print workflow (image on back; viewing surface is protected face; orientation discipline)
- HONBLUE Matador white-backer (item 6025) 2nd-pass white-ink elimination
- HONBLUE Zünd contour cut precision for solid-color cut vinyl (7125 / 7725 letters and logos)
- HONBLUE custom sticker kiss-cut vs die-cut Zünd workflow
- HONBLUE sheet sticker multi-up layout + kiss-cut workflow

## Cut + fabricate + assembly

- HONBLUE flame-polish vs buff-polish acrylic edge protocol — which method, which projects
- HONBLUE channel letter assembly capability (in-house vs specialty channel letter shop coordination)
- HONBLUE T3VersaFrame magnetic ACM insert fabrication discipline
- HONBLUE acoustic-panel graphic-wrap on PET fiber workflow (P4 dependency)
- HONBLUE 3M 3635 Light Management Film install / lamination (block-out / diffuser / day-night / LEF / dual-colour variants)
- HONBLUE liquid-coating-application workflow for ClearShield Wall Armor (P4 dependency)
- HONBLUE SEAL Write dry-erase conversion lamination workflow
- HONBLUE face-mount acrylic + ACM-backed workflows for wall-art-poster-print

## Sub-batches 22-25 carry-forward (workflow sub-modes + size routing)

- 🟡 **Size-constraint validation per print-path product** (sub-batch 25): for each printed product, confirm `max_unsemmed_in` (press width limit before seaming required), `seaming_required_above` (the trigger threshold), `max_practical_in` (multi-panel assembly upper bound), and `oversize_handling` (what happens when a quote exceeds the limits — partner referral, decline, alternative substrate suggestion). HP Latex 360 / R2000 flatbed / Canon Colorado / Zünd cutter dimensions are the source of truth. *(Sub-batch 25)*
- 🟡 **Zünd contour-cut sub-mode assignment** (sub-batch 22): the workflow body documents kiss-cut / die-cut / through-cut / contour-cut / plotter-cut sub-modes. Confirm which sub-modes are used per product family (e.g., custom-sticker → kiss-cut + die-cut; flat-sign → through-cut; cut-vinyl decals → contour-cut). *(Sub-batch 22)*
- 🟡 **Laminate sub-mode assignment** (sub-batch 22): cold roll / heat-set / liquid-coat / hand-applied — confirm which sub-mode applies per product/composition. Especially: heat-set laminator availability (already a RED blocker) gates SEAL Print Guard compositions. *(Sub-batch 22)*
- 🟡 **Finishing-labor sub-mode assignment** (sub-batch 22): grommeting / pole-pocket / hemming / edge-finishing / hardware-install / hinge-fold — confirm which sub-modes apply per product family for accurate labor estimation. *(Sub-batch 22)*

## Storage discipline (Hawaii)

- HONBLUE climate-controlled storage discipline — humidity below 50-55% RH required for:
  - Legacy Floorguard (1-yr shelf life @ 50-55% RH)
  - HB Dry Erase Film (1-yr @ 50% RH)
  - FLEXcon 6180 base film (6-month @ 50% RH)
  - Artist Photo Paper (1-yr @ 50% RH)
  - Polysorb (PET fiber moisture-sensitive)

---

# 🟩 Sales / Estimating — consolidated review list

## Customer intake script library (per-product elicitation)

These are the customer-intake scripts that need finalization for sales-conversation use. Each script maps customer language to the right product / composition.

### Wall + window + wallcovering
- **Wall-graphic intake**: smooth-wall vs textured-wall vs DI-NOC surface conversion (three different products)
- **Window-graphic intake**: five non-interchangeable substrate types (perforated / clear-view / Fasara / FLEXcon two-part / FLEXcon JETbond) — script to elicit customer's actual visual goal
- **Wallpaper-b2b intake**: DreamScape default vs Walltalkers premium dry-erase vs Wall Armor protective coating add-on
- **Dry-erase wall system intake**: 3-tier (Walltalkers commercial vs HB Dry Erase promo vs SEAL Write conversion)
- **Wall protection intake**: 3-tier (ClearShield Type II Certified via StarLam vs manual+HVLP vs 3M 8991 anti-graffiti film)
- **Wall art intake**: 4-tier (standard poster vs face-mount acrylic vs ACM-backed vs local artist Design Partners)

### Floor + vehicle + signage
- **Floor-graphic intake**: six non-interchangeable warranty paths (3M MCS / Drytac paired / Legacy / Drytac Emerytex / Jessup reusable / SEAL UL 410) + jurisdictional slip-rating code path + food-contact requirement (FDA path)
- **Fleet-wrap intake**: standard custom print vs color-change (3M 1080) vs reflective (3M 680CR) vs ultra-removable (IJ180mC-10UR) vs marine-adjacent (Primer 94)
- **Vehicle decal intake**: full wrap vs partial wrap vs spot graphics vs cut vinyl vs perforated window vs magnetic
- **Dimensional letter intake**: material tier (PVC mid / Acrylic premium / ACM exterior / Wood specialty / Channel letter backlit)
- **Backlit signage intake**: channel letter / halo-lit / light box / backlit window / indoor premium architectural
- **ADA signage tier intake**: photopolymer in-house vs raster Braille entry-tier vs outsourced premium
- **Wayfinding program intake**: Vista System modular vs custom flat-sign approach; ADA inclusion scope

### Banners + tradeshow + events
- **Banner intake**: scrim vs blockout vs heavyweight blockout vs mesh vs SEG fabric — by weight tier + duration + indoor/outdoor
- **Tradeshow display intake**: SEG vs heat-set lam vs branded acoustic backwall vs retractable banner stand
- **Event backdrop intake (step-and-repeat)**: corporate / press / wedding / fundraiser / awards / single-use vs reusable
- **Event floor mat intake (Matador)**: event vs car dealer vs counter mat vs retail rotation
- **T3VersaFrame intake**: when proprietary T3 wins vs standard SEG / modular display

### POP + retail + small format
- **A-frame sign intake**: size + duration + Sign Rider (real estate) + ballast for outdoor
- **Yard sign intake**: real estate / political / event / residential consumer / small business
- **Custom sticker intake**: volume tier + service life + die-cut vs kiss-cut vs sheet
- **Magnetic sign intake**: business card high-volume vs promotional vs large POS
- **Acoustic-panel intake**: acoustic spec primary (1") vs branded environment primary (1/2")
- **Pos-menu-signage intake**: bar / restaurant menu board / distributor POS (Southern Glazers) / Hyble pipeline / QSR chain rollout

### Sub-batches 22-25 intake-routing scripts (NEW)

- 🟡 **Substrate-tier intake script** (sub-batch 25): for each product family, surface the budget / standard / premium / specialty options at quoting time. The customer-asks-for-cheaper-alternative or wants-to-trade-up-to-premium conversation should be standardized — script needs SME validation of which substrates count as each tier per product family.
- 🟡 **Oversize-job intake script** (sub-batch 25): when does the quoted size trigger "needs seaming," "needs multi-panel assembly," or "we can't produce this — partner referral"? Driven by `size_constraints` field per product; needs SME confirmation that the limits match actual press / cutter capability.
- 🟡 **Site-survey intake script** (sub-batch 25): when intake fields say `conditional`, what does the rep ask to determine if a site visit is needed? Script needs sales-lead authorship per product. Drives a key cost item in the estimate.
- 🟡 **Customization-scope intake script** (sub-batch 25): for each product, what's the standard quote vs. what's a "custom up-charge" vs. what HONBLUE doesn't do at all? The `customization_scope.pricing_implication` body needs sales-lead language per product.
- 🟡 **Production-mode customer-facing language** (sub-batch 24): for `outsourced` and `hybrid` products, what does the customer hear? "Sourced through a vetted partner," "produced via our partner network," or transparent partner attribution? Affects warranty, lead-time, and complaint-routing scripting.

### Warranty / quality / scope clarifications
- **MCS warranty positioning**: 3M Components required; substitution voids MCS — sales positioning per project
- **Hawaii MCS Zone 2 correction**: Hawaii is Zone 2 not Zone 3 per Feb 2020 bulletin; warranty period adjustment
- **3M IJ35 Basic-only positioning** (NOT MCS) — correction propagation in sales materials
- **Building wrap scope clarification at quote**: permit + wind-load engineering + scaffold + OSHA scope
- **Customer expectation-setting on Drytac 12-month outdoor floor durability** (floor-traffic dependent)
- **Customer-facing dry-erase marker care guidance** (permanent markers damage surface)
- **Customer-facing Matador reusable mat care + placement guidance**

## Pricing positioning (deferred to P7 / separate team per Henry)

- Three-tier dry-erase positioning
- Six-path floor-graphic warranty positioning
- Heat-set vs PS lamination positioning
- Polycarbonate vs PVC display lamination positioning
- Polysorb 1/2" vs 1" Hz-band tradeoff
- DreamScape family pricing tier matrix
- 3M cast vinyl tier matrix
- A-frame hardware + sign blank bundle pricing
- Hardware-only vs bundle pricing across products

## B2C / Trade Partners (P6)

- Trade discount structure for interior designers / architects / contractors on shop.honblue.com
- Trade-to-B2B upsell process — trade customer needs scope beyond peel-and-stick / non-woven → routes to `wallpaper-b2b` with full B7 family
- B2C customer install lead capture — FAQ mentions customer can hire installer; HONBLUE lead capture process

---

# 🟪 Marketing / Design Partners — consolidated review list

## shop.honblue.com (P6)

- Design Partners (artist licensing) program structure
- Process for adding new local artist collections to shop.honblue.com
- Collection taxonomy maintenance (7 collections currently)
- B2C → B2B trade upsell marketing journey
- B2C non-toxic / phthalate-free / NSF-342 claim verification (DreamScape Terralon equivalent)

## Positioning + tier-mapping (cross-batch)

- Local artist Design Partners → B2B hospitality / corporate decor sales channel alignment (wall-art-poster-print)
- T3VersaFrame customer-facing positioning vs standard SEG modular display
- Non-vehicle magnetic sign vs vehicle-decal Magnetic Vehicle Sign product separation
- Custom sticker vs vehicle-decal positioning in product hierarchy
- Dry-erase wall system vs aesthetic wallpaper-b2b separation
- Acoustic panel branded environment upsell to corporate / hospitality / retail
- Falconboard eco-positioning customer-facing sustainability story (SFI-certified + LEED + recyclable)

---

# Standing items (cross-cutting)

## Open

- 🟢 ~~shop.honblue.com B2C alias alignment~~ — CLOSED by P6 (alias additions + `_b2c-shopify-mapping.md` complete; pending Stan 4-variant confirmation to fully activate)

## Vocab gaps to document in `_vocabularies.md` (deferred to P5 housekeeping)

- `acoustic_panel` substrate_category (introduced B9)
- `sign_hardware` substrate_category (introduced B9)
- `paper_print_media` substrate_category (introduced B9)
- `floor_mat` substrate_category (introduced B8)

## Substrate authoring + alias-rename queue (sub-batch 25)

KB-authoring backlog surfaced by `eligible_substrates` linter warnings. **14 substrate IDs referenced but missing from `substrates/`.** Resolution mix: ~7 are alias-rename problems (existing entry under different canonical ID), ~5 are true authoring gaps, ~2 may be split-into-multiple-entries decisions. *Not SME work — KB authoring queue. Listed here so it doesn't get lost.*

| Referenced ID | Likely resolution | Existing canonical / status |
|---|---|---|
| `coroplast` | Rename references → `corrugated-polypropylene` | Existing: `corrugated-polypropylene.md` |
| `pvc-sintra` | Rename references → `pvc-sheet` (Sintra is a brand alias) | Existing: `pvc-sheet.md` |
| `acm-dibond` | Rename references → `aluminum-composite-material` | Existing: `aluminum-composite-material.md` |
| `13oz-scrim-banner` | Rename references → `scrim-banner` | Existing: `scrim-banner.md` |
| `18oz-blockout-banner` | Rename references → `blockout-banner` | Existing: `blockout-banner.md` |
| `jessup-matador` | Rename references → `jessup-matador-floor-mat` | Existing: `jessup-matador-floor-mat.md` |
| `acoustic-substrate` | Rename references → `polysorb-acoustic-panel` | Existing: `polysorb-acoustic-panel.md` |
| `e-panel` | Decide: alias of `aluminum-composite-material` (brand) or separate entry | Existing brand alias possible |
| `photo-paper` | Rename references → `artist-photo-paper` | Existing: `artist-photo-paper.md` |
| `type-ii-vinyl-wallcovering` | Rename references → `commercial-wallcovering` | Existing: `commercial-wallcovering.md` |
| `walltalkers-dry-erase` | Rename references → `koroseal-walltalkers-wallcovering` (or split family) | Existing: `koroseal-walltalkers-wallcovering.md` |
| `walltalkers-mag-rite` | Rename references → `koroseal-walltalkers-wallcovering` (or split family) | Existing: `koroseal-walltalkers-wallcovering.md` |
| `canvas` | Author new substrate entry | TRUE GAP — canvas-print-media |
| `dreamscape-suede` | Author new substrate entry OR alias of DreamScape Suede SKU | Possibly inside existing `peel-and-stick-wallcovering.md` |

**P-Taxo Step 3 update (2026-06-10):** ✅ `commercial-vinyl-wallcovering` → `commercial-wallcovering` (master) Tier 1 rename complete. Master entry now declares 4 surface specializations (vinyl-smooth / dreamscape-suede / matte / caviar) per Option B collapse. `dreamscape-suede` authored as own substrate file (sub-batch 29) with `specialization_of: commercial-wallcovering` back-pointer. All 19 cross-references across products/, substrates/, _b2c-shopify-mapping.md, _development-plan.md, _references/ updated. Legacy ID `commercial-vinyl-wallcovering` retained as alias for back-compat.

**P-Taxo Step 4 update (2026-06-10):** ✅ 31 new substrate entries scaffolded from Item Inventory cross-reference. Substrate folder count: 84 → 115. Validator state: 206 entries / 0 errors / 129 warnings / 92 info.

New entries by family cluster (all `confidence_score: 6`, stub-tier body pending SME enrichment):

- **3M vehicle wraps:** `3m-ij280cv4` (JET1151-7/-8), `3m-2080-color-change-wrap` (JET1154), `3m-8428` (JET0757-1/-2)
- **3M specialty lams:** `3m-8993-scotchgard-anti-graffiti` (JET1327), `3m-8914-optically-clear-perf-lam` (JET1320), `3m-8915-ultra-matte-lam` (JET1218), `3m-8524-rough-surface-lam` (JET0759)
- **3M extras:** `3m-ij63-translucent-vinyl` (JET0761), `3m-40c-114r-clear-controltac` (JET1155), `3m-ij180mc-10lse` (JET1150), `3m-ij180mc-10sls` (JET1150-1)
- **Rigid display foams:** `gatorfoam` (JET0120/0121/0130/0131), `styrene-hips-sheet` (JET0133-0136), `ecoboard` (JET0080)
- **Mounting adhesive family (master + 4 specializations):** `mounting-adhesive-family` (master), `3m-7966mws-mounting-adhesive` (JET0012/0013), `3m-468mp-adhesive-transfer-tape` (JET0014-0016), `legacy-promount` (JET0024/0027), `legacy-crystal-clear-mounting-adhesive` (JET0025)
- **Briteline print media:** `briteline-backlit-film` (JET0706-1), `briteline-im2201-calendered-matte-vinyl` (JET1219), `briteline-printable-static-cling` (JET375-CC/-CW)
- **Specialty films:** `psa-velvet-polycarbonate` (JET0536), `legacy-silverback-pet` (JET0777), `easy-on-spot-on-repositionable` (JET1149-01C/-01F/-01W), `imageperfect-id5-walltex` (JET1149-02F), `jessup-texwalk-floor-graphic` (JET1199)
- **Premium wraps:** `avery-sf-100-conform-chrome` (JET1177), `magnum-magnetics-digimaxx-engage` (JET0152)
- **Other:** `tango-sbs-coated-board` (JET0056), `samba-backlit` (JET1169-SBA-53/-102)

SME enrichment punch list (Stan / production lead): verify manufacturer specs, HONBLUE positioning + typical use cases, customer expectation per category, application discipline notes, source documents in `Material Spec Sheets/` folder for each new entry.

**P-Taxo Step 5 update (2026-06-10):** ✅ Workflow + P3 hardware routing complete. New: `workflows/premask-application.md` captures the ABI TransferRite premask family (JET1170/1171-48/1172-48/1175-48/1176-24) at workflow consumable layer with tack-tier selection guide (low/medium/high). New: `_p-taxo-step5-routing.md` documents ~40 hardware/lighting/T3 inventory SKUs flagged for P3 hardware catalog build (Task #26): sign hardware (easel backs, step stakes, retractable stands, sign posts, pole brackets, F-track extrusions), finishing hardware (grommets, Velcro, weldable hook-loop), T3 channel ecosystem (~30 SKUs across channel/fittings/connectors/LED/supports), LED5 lighting (~14 SKUs). Validator state: 207 entries / 0 errors / 129 warnings / 92 info.

**P-Taxo Step 6 — CLOSE-OUT (2026-06-10):** ✅ P-Taxo complete. See `_p-taxo-completion-report.md` for full summary: 10-family substrate taxonomy, master/specialization pattern (commercial-wallcovering + mounting-adhesive-family added), JET#### inventory bridge across 115 substrate entries, P3 hardware catalog routing doc, premask workflow consumable layer. Substrate folder grew 84 → 115; total KB grew 175 → 207. Final validator: 0 errors / 129 intentional pending stubs. `_development-plan.md` updated with P-Taxo close status. P-Taxo parent task #39 closed.

**P8 — Products + Use Cases expansion (2026-06-10):** ✅ Built on top of P-Taxo Step 4 substrates. 11 existing products enriched with new composition tiers + eligible_substrates (window-graphic, pop-retail, pos-menu-signage, backlit-signage, wallpaper-b2b, floor-graphic, event-floor-mat, dry-erase-wall-system, ada-signage, dimensional-letters, wall-graphic, fleet-wrap). 5 net-new products authored: 2 Tier 1 (anti-graffiti-wrap, interpretive-panel) + 3 Tier 2 outsourced (channel-letters, lightbox-cabinet-sign, monument-sign) — outsourced products marked `default_production_mode: outsourced` + `default_outsource_partners: [TBD-Hawaii-fab-SME-blocker]`. 12 net-new use cases authored organized by industry family (Hospitality: hotel-resort-refresh, restaurant-opening, resort-exterior-refresh / Healthcare: medical-wayfinding-ada / Education: school-athletics-package, campus-wayfinding-refresh / Retail: retail-new-store-opening / Cultural-Civic: cultural-center-exhibit-refresh, park-trail-interpretive, transit-shelter-graphics, civic-place-making / Marine-Tourism: charter-boat-wrap). franchisee-onboarding-kit deferred per Henry. Total KB: 207 → 224 entries (5 products + 12 use cases added). Validator: 0 errors / 129 warnings / 92 info.

P8 SME enrichment punch list:
- (anti-graffiti-wrap) HONBLUE existing civic/transit/utility customer roster + Hawaii city/county procurement vehicles + multi-year service contract structure
- (interpretive-panel) HONBLUE existing cultural/museum/parks customer roster + Hawaii museum lighting standards + multi-language workflow + Native Hawaiian cultural review process
- (channel-letters, lightbox-cabinet-sign, monument-sign) Hawaii fabrication partner identification + electrical contractor partnerships + permit + UL listing workflow per AHJ + mainland-vs-local lead time + cost markup
- (use cases) HONBLUE existing customer roster per industry family + Hawaii procurement/sales motion + per-package vs per-product pricing + multi-product crew availability

**P2 — Install discipline deep-build (2026-06-10):** ✅ 4 existing labor entries refreshed (`rigid-sign-install`, `vehicle-wrap-install-full-2-person`, `finishing-labor`, `prepress-labor`) with P-Taxo Step 4 substrate truth + P8 product cross-references appended. 3 NEW install labor entries authored for P8 products: `anti-graffiti-wrap-install` (boom truck + traffic control + permit + anti-graffiti chemistry handoff), `monument-sign-install` (face mount only — fab partner builds foundation + masonry), `channel-letter-install` (electrical contractor coordination + UL listing + AHJ inspection workflow). All confidence_score 6 with SME punch list per entry.

**P3 — Hardware catalog NEW LAYER (2026-06-10):** ✅ New `hardware/` folder added as Layer 3 of LFG four-layer model. 5-dimension schema documented in `hardware/_hardware-schema.md` (load_bearing_rating / environment / removability / attachment_surface / dimensions). 12 hardware entries created covering ~63 inventory SKUs from `_p-taxo-step5-routing.md`: `easel-back-family` (JET0200-0205), `yard-sign-stake` (JET0206), `retractable-banner-stand` (JET338), `rock-it-sign-post` (JET1651-18/24), `pole-bracket` (JET1656), `f-track-extrusion` (JET1660), `grommet-family` (JET0226), `velcro-family` (JET1127-32), `t3-channel-system` MASTER (~30 SKUs), `t3-integrated-lighting` specialization, `led5-strip-lighting` MASTER, `led5-connectors-controllers` specialization. Validator updated to register `hardware/` folder. Total KB: 224 → 239 entries (3 install labor + 12 hardware = 15 new). Validator: 0 errors / 129 warnings / 92 info.

P2 + P3 SME enrichment punch list:
- (P2 anti-graffiti install) Boom truck access strategy (own / rent / partner); traffic control workflow; multi-year service contract install cadence; anti-graffiti customer handoff materials
- (P2 monument install) Outsourced fab partner coordination; Hawaii AHJ permit + setback workflow; hurricane bracing standards
- (P2 channel letter install) Electrical contractor partner identification; UL listing + AHJ inspection workflow; lift / boom truck access
- (P3 hardware) Manufacturer spec details per SKU; HONBLUE pricing tier; cross-pairing with substrates + products; T3 + LED5 ecosystem configuration guide per use case

## Workflow gaps (deferred to P4)

- `laminate-heat-set-overlaminate` — heat-set lamination workflow
- `liquid-coating-application` — ClearShield Wall Armor + StarLam application
- `acoustic-panel-graphic-wrap` — Polysorb graphic-wrap
- `reverse-print-rigid-substrate` — Jessup Matador + FLEXcon 6180
- `two-sided-window-graphic-print` — FLEXcon 6180 two-part
- `backlit-sign-construction` — 3M 3635 + 3630 + acrylic face
- `eco-solvent-print` — Artist Photo Paper
- `screen-print-3m-1900-ink` — 3M 3635 family

## Hardware gaps (deferred to P3 — Henry's 5-dimension schema)

- Standoffs (ACM / acrylic flat sign)
- Edge grips / clamps (acrylic / polycarb display)
- Z-clips / French cleats (acoustic / framed art)
- Impalement clips (acoustic / lightweight panel)
- Banner grommets / pole pockets / wind slits
- Banner brackets (storefront / pole-mount)
- A-frame holders (covered B9 / new product P1-4A)
- H-stakes / sign stakes (yard sign)
- Post brackets / sign-post systems
- Monument bases
- Channel letter mounting (raceway / flush / halo)
- Dimensional letter mounting (pin / flush / halo)
- Sandblast-resistant anchors (marine-adjacent)
- Ballast systems (A-frames + outdoor portables)
- Frame systems (SEG / Versaframe / snap frames)
- Anchor selection matrix by wall substrate
- Sealants / adhesives (architectural)
- Wind clips / tab-locks (outdoor tension hardware)
- Marine-grade hardware (316 stainless)

---

# ARCHIVE — chronological batch closures

The sections below are the chronological audit trail. Each batch closure documents what surfaced at that time. The consolidated owner-organized view above is the actual review document; the archive preserves the audit history.

---

## Sub-batches 22-25 closures (workflow taxonomy + division enum + production posture + intake fields, 2026-05-30 → 2026-06-01)

Framework + schema layer additions. **145 KB entries total (unchanged count — these sub-batches added FIELDS, not entries). Sub-batch 25 final linter run: 6 errors, 54 warnings.** The 6 errors are the carried-forward `roman-wallcovering-adhesives` content gap from sub-batch 21; the warnings are the 11 hybrid-products partner-empty + 43 substrate-ID-misalignment items detailed above.

### Sub-batch 22 — workflow + finishing taxonomy expansion (ecommerce-catalog-driven)

Research input: Signs.com, Build-A-Sign, 4OVER, Vistaprint, FastSigns, StickerYou — looking for catalog-level patterns in workflow variants and finishing options. Result: workflow taxonomy expanded with sub-modes in entry bodies rather than separate entries.

Shipped:

- **`workflows/dye-sublimation-print.md`** — NEW. Heat-transfer dye-sub for SEG fabric + soft signage applications.
- **`workflows/rotary-engraving.md`** — NEW. Mechanical engraving for ADA tactile / nameplates / control-panel labels / awards / trophies.
- **`workflows/zund-contour-cut.md`** — body expanded with sub-modes section documenting kiss-cut / die-cut / through-cut / contour-cut / plotter-cut workflows.
- **`workflows/laminate-roll-overlaminate.md`** — body expanded with sub-modes section: cold roll / heat-set / liquid-coat / hand-applied.
- **`labor/finishing-labor.md`** — body expanded with sub-modes: grommeting / pole-pocket / hemming / edge-finishing / hardware-install / hinge-fold.
- **Install dimensions added to vocab + schema + labor template** — `install_environment` (interior_office / interior_retail / interior_industrial / exterior_at_grade / exterior_elevated / vehicle / specialty_venue), `install_scope_modifiers` (after_hours / phased_rollout / multi_vendor_coordination / permit_required / electrical_scope), `mounting_method` (adhesive / mechanical_fastener / magnetic / hook_velcro / standoff / impalement / cleat / pin / suspension / freestanding).

NEW Sub-batch 22 SME items (surfaced in owner sections above):

- 🟡 Rotary-engraving in-house vs outsourced; scope (Stan)
- 🟡 Zünd / laminate / finishing-labor sub-mode assignment per product (Finishing Operator)
- 🟡 install_environment, install_scope_modifiers, mounting_method tagging across existing labor entries (Install Lead)

### Sub-batch 23 — division enum (multi-division readiness)

Schema-only change. Added `division` field across all entries to support future cross-division roll-up. Enum: `lfg`, `reprographics`, `digital_print`, `offset_print`, `promotional_items`, `rentals`, `managed_print_services`, `direct_mail`. All 145 current entries set to `lfg` (since LFG was the first authored division). Future division authoring is the next-most-ready expansion lever (reprographics first per Henry).

No SME items surfaced — this is framework only; SME work happens when other divisions get authored.

### Sub-batch 24 — production posture (product-entry default)

New field block at product-entry level summarizing in-house vs. outsource posture. Composition-level `production_mode` (already existed) remains the operational source of truth per recipe; product-level fields provide the portfolio-roll-up answer.

Shipped:

- `default_production_mode` (in_house / outsourced / hybrid) — added to product template + backfilled across all 40 products
- `default_outsource_partners` (array, possibly multiple) — added with the understanding that hybrid products often have multiple partner relationships (capacity overflow + specialty fit)

NEW Sub-batch 24 SME items (surfaced in owner sections above):

- 🟡 Populate `default_outsource_partners` for 11 hybrid products: `a-frame-sign`, `ada-signage`, `backlit-signage`, `banner-fabric`, `dimensional-letters`, `flat-sign`, `pop-retail`, `step-and-repeat-backdrop`, `t3versaframe`, `tradeshow-display`, `window-graphic` (Stan / Sales)
- 🟡 Confirm 28 in_house products are correctly classified (Stan)
- 🟡 Production-mode customer-facing language for outsourced + hybrid (Sales)

### Sub-batch 25 — product intake fields (HONBLUE LFG expert critique → schema)

Henry surfaced 5 LFG-expert gaps in the catalog: (1) substrate breadth at intake (LFG rigid sign defaults to PVC but should offer ACM / Coroplast / many more); (2) machine + substrate limits surfacing for oversize jobs; (3) site survey requirement varies per product; (4) custom cut / shape / substrate visibility at intake; (5) budget-conscious vs. luxurious substrate alternatives. Sub-batch 25 turned all 5 into structured schema.

Shipped:

- `eligible_substrates` — flat list of `{id, tier, use_context, notes}` per product. Tier enum: `budget` / `standard` / `premium` / `specialty`. Surfaces cheaper / more-luxurious swaps for budget-conscious or luxury-tier customers.
- `size_constraints` — product-entry-level fields: `max_unsemmed_in`, `seaming_required_above`, `max_practical_in`, `oversize_handling`. Triggers the "10ft × 100ft banner" routing answer.
- `site_survey.requirement` — enum: `never` / `conditional` / `always`. Plus `conditions:` body for `conditional` cases.
- `customization_scope` — four sub-flags: `custom_size`, `custom_shape`, `custom_finish`, `custom_substrate` (each: yes / no / limited). Plus `pricing_implication:` body.

NEW Sub-batch 25 SME items (surfaced in owner sections above + the validation queue table near top of doc):

- 🟡 Validate eligible_substrates tier assignments per product (Stan + Sales)
- 🟡 Confirm size_constraints values per print-path product (Finishing / Press)
- 🟡 Confirm site_survey.requirement per install-path product; populate `conditions:` for conditional cases (Install Lead)
- 🟡 Confirm customization_scope flags per product (Sales)

### Linter restoration + YAML quoting note (operational)

Sub-batch 25's intake-fields validator surfaced a YAML quirk worth a note: unquoted `yes`/`no` parse as YAML 1.1 booleans (`True`/`False`) under PyYAML. The linter accepts both boolean and quoted-string forms; this is documented in `_vocabularies.md` next to the customization-flag enum so downstream consumers (intake UI, estimator) know how to read the field. *No SME work — operational note for tech-team consumers.*

### Catalog status post-sub-batch-25

- **40 product entries** (32 LFG products + 8 services)
- **145 KB entries total** across 7 sibling folders (substrates / workflows / labor / fulfillment / products / industries / use-cases)
- **Schema v1.0 fields added in sub-batches 22-25**: install_environment, install_scope_modifiers, mounting_method, division, default_production_mode, default_outsource_partners, eligible_substrates, size_constraints, site_survey, customization_scope — 10 new fields total

---

## P1-5 closures (rigid-board-print master product entry, 2026-05-29)

1 new master product entry added per Henry's directive that rigid boards become the master printed category. **142 KB entries total (+1 from P1-4's 141). 0 errors, 33 warnings, 83 info notes (+1 — rigid-board-print at confidence 8).**

### Shipped

**`products/rigid-board-print.md`** (confidence 8) — Master product for direct-print on rigid substrate work. Covers 9 rigid substrate categories as compositions: Coroplast / foam board / Falconboard / PVC / ACM / acrylic / polycarbonate / aluminum sheet / wood. **Material-first customer-language aliases** captured (~150 aliases including PVC sign / Sintra / foam board / Coroplast / Dibond / acrylic / Plexiglass / Lexan / Baltic Birch + all customer-language variations).

### Strategic positioning

- `rigid-board-print` is the master / meta product for material-first customer intake
- Existing 9 use-case-specific products (`flat-sign`, `pop-retail`, `yard-sign`, `a-frame-sign`, `dimensional-letters`, `backlit-signage`, `tradeshow-display`, `wall-art-poster-print`, `barricade-graphic`) retain their compositions for their scope
- Decision matrix documented in entry: when customer intake is material-first → `rigid-board-print`; when intake is use-case-first → use-case-specific product
- "Generic 'I need printed boards'" routes to `rigid-board-print`

### NEW P1-5 items for Stan / Sales

- 🟡 HONBLUE rigid-board-print volume capacity per shift / per day (high-volume category)
- 🟡 HONBLUE typical customer-segment intake for material-first orders (real estate / educational / event / presentation / hospitality)
- 🟡 HONBLUE rigid-board intake script — "what material?" first; "what use case?" second
- 🟡 HONBLUE Caldera profile names per substrate × R2000 flatbed combination

### Catalog status post-P1-5

**Total products: 32** (P1 grand total — 21 original refresh + 10 P1-4 new + 1 P1-5 new master). Pattern across P1 phases:
- P1-1: 4 products refreshed
- P1-2: 8 products refreshed
- P1-3: 9 products refreshed
- P1-4: 10 NEW products
- P1-5: 1 NEW master product (rigid-board-print)

**P1 GRAND TOTAL: 32 product entries.**

---

## P1-4 closures (NEW product entries from catalog audit — 10 entries, 2026-05-29)

10 new product entries added per Henry's audit directive. **141 KB entries total (+10 from P6's 131). 0 errors, 33 warnings, 82 info notes (+5 — 6 of 10 P1-4 entries now visible at confidence 8).**

### Tier 1 — 5 strong-candidate products (distinct buyer + intake)

1. **`acoustic-panel`** (confidence 7 → cap; SME-pending) — Polysorb-based; interior designer / facility manager / hospitality designer buyer. 4 compositions (raw / graphic-wrapped / hanging baffle / consultant tuned). 7 legal clauses + 3 value-prop axes.

2. **`a-frame-sign`** (confidence 8) — Plasticade hardware + Coroplast/foam/aluminum blank. Restaurant / retail storefront / real estate / event buyer. 4 compositions (Signicade Deluxe / MDX / Simpo II Sign Rider / premium aluminum). 7 legal clauses + 3 value-prop axes.

3. **`yard-sign`** (confidence 8) — Coroplast + H-wire stake. Real estate / political / event / residential consumer / small business buyer. 4 compositions (real estate / political campaign / event-promotional / premium brokerage). 8 legal clauses + 3 value-prop axes.

4. **`event-floor-mat`** (confidence 8) — Jessup Matador 40 mil reverse-print. Event producer / tradeshow exhibitor / car dealer / counter mat customer. 3 compositions (tradeshow booth / counter mat / car dealer showroom). 8 legal clauses + 3 value-prop axes.

5. **`step-and-repeat-backdrop`** (confidence 7 → cap; SME-pending) — SEG fabric + scrim banner + frame hardware. Event planner / PR / corporate communications / wedding planner buyer. 4 compositions (standard SEG / vinyl entry-tier / multi-panel red carpet / photo booth). 9 legal clauses + 3 value-prop axes.

### Tier 2 — 5 borderline products (worth having)

6. **`custom-sticker`** (confidence 8) — Non-vehicle adhesive vinyl stickers. Marketing / brand / event / small business / tech buyer. 4 compositions (standard sticker / premium outdoor / cut vinyl / sheet sticker). 7 legal clauses + 3 value-prop axes.

7. **`dry-erase-wall-system`** (confidence 7 → cap; SME-pending Walltalkers installer roster) — Walltalkers premium + HB Dry Erase promo + SEAL Write conversion laminate. Corporate L&D / education / training / healthcare buyer. 4 compositions (Walltalkers premium / HB Dry Erase promo / SEAL Write conversion / projectable+magnetic+dry-erase combined). 10 legal clauses + 3 value-prop axes.

8. **`wall-protection-coating`** (confidence 7 → cap; SME-pending Marabu StarLam) — ClearShield Wall Armor + 3M 8991 anti-graffiti film. Facility manager / property manager / hospitality / healthcare / education buyer. 3 compositions (Type II Certified StarLam / manual+HVLP / 3M 8991 anti-graffiti film). 8 legal clauses + 3 value-prop axes.

9. **`magnetic-sign`** (confidence 8) — Non-vehicle magnetic-sheet substrate. Real estate / service business / marketing / school / retail / nonprofit buyer. 3 compositions (business card magnet / promotional / large magnetic sign). 7 legal clauses + 3 value-prop axes.

10. **`wall-art-poster-print`** (confidence 7 → cap; SME-pending Artist Photo Paper attribution) — Artist Photo Paper + acrylic face-mount + ACM-backed + local artist licensing. Interior designer / hospitality / residential / corporate / photographer buyer. 4 compositions (standard poster / face-mount acrylic / ACM-backed / local artist Design Partners program). 9 legal clauses + 3 value-prop axes.

### Findings from P1-4

**1. Catalog audit was high-leverage** — 10 distinct customer / intake patterns were buried as composition rows inside other product entries, hidden from sales conversations + customer-facing communications. Surfacing these as standalone product entries makes them visible to intake / quoting / cataloging.

**2. 4 entries capped at confidence 7 by SME blockers** — all 4 (`acoustic-panel`, `step-and-repeat-backdrop`, `dry-erase-wall-system`, `wall-protection-coating`, `wall-art-poster-print` — actually 5) carry SME-pending operational truth that prevents confidence 8 elevation:
   - acoustic-panel: Polysorb stocking + graphic-wrap workflow + Z-clip / impalement hardware + acoustic consultant referral
   - step-and-repeat-backdrop: dye-sub print path + SEG frame vendor + on-site setup capacity
   - dry-erase-wall-system: Walltalkers ≥3-yr installer roster (CRITICAL — also blocks `wallpaper-b2b`)
   - wall-protection-coating: Marabu StarLam 1600R availability (CRITICAL — also blocks `wallpaper-b2b`)
   - wall-art-poster-print: Artist Photo Paper distributor / manufacturer attribution (carryover from B9)

**3. 3 NEW substrate-related SME blockers surfaced as critical because they now block MULTIPLE products:**
   - **Walltalkers ≥3-yr installer roster** → blocks `dry-erase-wall-system` AND `wallpaper-b2b`
   - **Marabu StarLam 1600R availability** → blocks `wall-protection-coating` AND `wallpaper-b2b`
   - **HONBLUE dye-sub print path** → blocks `step-and-repeat-backdrop` AND `banner-fabric` AND `tradeshow-display`

**4. Pattern of cross-product SME blockers** — single SME items (heat-set laminator, StarLam, Walltalkers installer, dye-sub path) now visibly block MULTIPLE products' confidence elevation. SME review prioritization should target these multi-product-blocking items.

**5. Catalog now has 31 products** (21 original + 10 P1-4). Hierarchical organization unchanged:
   - wraps_and_vehicle_graphics: fleet-wrap, vehicle-decal, kiosk-wrap, building-wrap (4)
   - wall_and_window_graphics: wall-graphic, window-graphic, wallpaper-b2b, acoustic-panel, dry-erase-wall-system, wall-protection-coating, wall-art-poster-print (7)
   - floor_graphics: floor-graphic (1)
   - banners: banner-vinyl, banner-mesh, banner-fabric (3)
   - signage: flat-sign, dimensional-letters, backlit-signage, ada-signage, pop-retail, pos-menu-signage, wayfinding-system, barricade-graphic, a-frame-sign, yard-sign, custom-sticker, magnetic-sign (12)
   - tradeshow_and_event: tradeshow-display, t3versaframe, event-floor-mat, step-and-repeat-backdrop (4)

### NEW P1-4 items for Stan (Operations / Stocking)

1. 🔴 **HONBLUE dye-sub print path** — in-house OR outsourced (recurring blocker: step-and-repeat-backdrop + banner-fabric + tradeshow-display)
2. 🟡 HONBLUE Polysorb stocking pattern + color palette for acoustic-panel
3. 🟡 HONBLUE Plasticade A-frame stocking + bundle pricing for a-frame-sign
4. 🟡 HONBLUE Coroplast 4mm + 6mm + H-wire stake stocking for yard-sign
5. 🟡 HONBLUE Jessup Matador texture + backer stocking for event-floor-mat
6. 🟡 HONBLUE SEG frame vendor relationships (Orbus / WS Display / Testrite) for step-and-repeat-backdrop
7. 🟡 HONBLUE Walltalkers stocking + sub-variant availability for dry-erase-wall-system
8. 🟡 HONBLUE HB Dry Erase + SEAL Write stocking
9. 🟡 HONBLUE ClearShield Wall Armor + 3M 8991 stocking for wall-protection-coating
10. 🟡 HONBLUE magnetic-sheet stocking + bulk-pack pricing for magnetic-sign
11. 🟡 HONBLUE Artist Photo Paper distributor / manufacturer attribution (recurring blocker: wall-art-poster-print + B9 substrate)
12. 🟡 HONBLUE 3M IJ40 / 7125 / 7725 / 8519 stocking volumes for custom-sticker high-volume work

### NEW P1-4 items for Install Lead

1. 🔴 **HONBLUE Walltalkers ≥3-yr installer roster compliance** (CRITICAL — blocks dry-erase-wall-system + wallpaper-b2b; carryover from B7)
2. 🔴 **HONBLUE Marabu StarLam 1600R availability** (CRITICAL — blocks wall-protection-coating + wallpaper-b2b; carryover from B7)
3. 🟡 HONBLUE acoustic-panel install discipline (Z-clip / impalement clip / frame mount per project)
4. 🟡 HONBLUE A-frame hardware delivery / placement guidance
5. 🟡 HONBLUE H-stake placement Hawaii trade-wind guidance for yard-sign
6. 🟡 HONBLUE step-and-repeat-backdrop on-site event setup capacity
7. 🟡 HONBLUE acoustic baffle overhead install + lift / scaffold capability
8. 🟡 HONBLUE face-mount acrylic install (stand-off mount) for wall-art-poster-print

### NEW P1-4 items for Finishing Operator

1. 🟡 HONBLUE reverse-print workflow for event-floor-mat (Matador orientation)
2. 🟡 HONBLUE acoustic-panel graphic-wrap on PET fiber workflow (P4 dependency)
3. 🟡 HONBLUE liquid-coating-application workflow for wall-protection-coating (P4 dependency)
4. 🟡 HONBLUE face-mount workflow + ACM-backed workflow for wall-art-poster-print
5. 🟡 HONBLUE custom sticker kiss-cut vs die-cut Zünd workflow
6. 🟡 HONBLUE sheet sticker multi-up layout + kiss-cut workflow

### NEW P1-4 items for Sales / Estimating

1. 🟡 Acoustic-panel intake (acoustic spec primary vs branded environment primary)
2. 🟡 A-frame sign intake (size + duration + Sign Rider + ballast for outdoor)
3. 🟡 Yard sign intake (real estate / political / event / residential consumer / small business)
4. 🟡 Event floor mat intake (event vs car dealer vs counter mat vs retail rotation)
5. 🟡 Step-and-repeat backdrop intake (corporate / press / wedding / fundraiser / awards / single-use vs reusable)
6. 🟡 Custom sticker intake (volume tier + service life + die-cut vs kiss-cut vs sheet)
7. 🟡 Dry-erase wall system 3-tier intake (Walltalkers premium / HB Dry Erase promo / SEAL Write conversion)
8. 🟡 Wall protection 3-tier intake (Type II Certified via StarLam / manual + HVLP / 3M 8991 anti-graffiti film)
9. 🟡 Magnetic sign intake (business card high-volume / promotional / large POS)
10. 🟡 Wall art 4-tier intake (poster / face-mount acrylic / ACM-backed / local artist Design Partners)

### Catalog status post-P1-4

**Total products: 31** (P1-4 added 10 to the original 21). Pattern across P1 phases:
- P1-1: 4 products refreshed (wall + window + floor + wallcovering — high-substrate-churn)
- P1-2: 8 products refreshed (vehicle + building + rigid signage families)
- P1-3: 9 products refreshed (final 9 of original 21 — 6 to conf 8 / 3 capped at 7)
- P1-4: 10 NEW products added (5 Tier 1 strong + 5 Tier 2 borderline; 6 to conf 8 / 4 capped at 7)

**P1 GRAND TOTAL: 31 product entries, all refreshed or newly authored against B1-B9 substrate truth.**

---

## P6 closures (shop.honblue.com B2C alias alignment + production pipeline mapping, 2026-05-29)

P6 complete. **0 errors, 33 warnings, 77 info notes (unchanged).**

### Deliverables

1. **B2C aliases added to 3 KB entries:**
   - `peel-and-stick-wallcovering` — added "Peel & Stick Suede" / "Peel & Stick Fabric" B2C material variants + ~12 customer-language aliases (rental wallpaper, apartment wallpaper, made-to-order, etc.)
   - `non-woven-wallcovering` — added "Paste the Wall Suede" / "Paste the Wall Canvas" B2C material variants + ~10 customer-language aliases
   - `wallpaper-b2b` product entry — added ~30 B2C aliases (collection categories + texture variants + customer-language)

2. **NEW reference doc: `_b2c-shopify-mapping.md`** — strategic SKU-to-composition mapping document fulfilling Henry's directive that B2C Shopify orders flow into the same production pipeline as B2B without a severe translation layer. Contains:
   - 4 material variants mapped to KB substrate IDs
   - End-to-end production pipeline for peel-and-stick AND paste-the-wall B2C orders
   - Composition tables matching B2B structure (substrate / workflow / labor / fulfillment)
   - Workflow gates / production team checklist
   - Design collection taxonomy (7 collections)
   - Size variants
   - Production claims sourced from shop.honblue.com
   - Trade-to-B2B hand-off bridge

### Key findings

**1. B2C scope is narrower than initially understood.** shop.honblue.com sells ONLY peel-and-stick + paste-the-wall wallpaper. Not the full LFG B2B catalog. This means the alias-alignment work was concentrated on 2 substrates + 1 product entry, not the entire wallcovering family.

**2. 4-variant rosetta stone identified for production handoff:**
- Peel & Stick Suede → peel-and-stick-wallcovering
- Peel & Stick Fabric → peel-and-stick-wallcovering
- Paste the Wall Suede → non-woven-wallcovering
- Paste the Wall Canvas → non-woven-wallcovering

**3. Production pipeline is IDENTICAL between B2C and B2B custom wallcovering work.** Same substrate → same prepress-file-prep → same latex-print-hp-latex → same fulfillment. Only differences: order source channel (Shopify vs sales conversation) and customer install scope (DIY for most B2C / HONBLUE-install option for B2B).

**4. Trade Partners run through shop.honblue.com SAME platform** — interior designers, architects, contractors get trade discount on the same SKUs. Trade-to-B2B hand-off path documented for trade customers needing scope beyond peel-and-stick / non-woven (premium Type II vinyl, Walltalkers dry-erase, Wall Armor, antimicrobial).

**5. Customer-facing production claims aligned with substrate spec evidence from B7.** UV resistance, scratch resistance, washable, strippable, eco-friendly inks, suitable for painted walls / smooth drywall — all backed by DreamScape Type II + Terralon spec from B7. Non-toxic / phthalate-free / NSF-342 claims documented for commercial-wallcovering (B7) but need verification for B2C Terralon equivalent (Stan SME).

### NEW P6 items for Stan (Operations / Stocking) — 🔴 CRITICAL for production pipeline

1. 🔴 **Confirm shop.honblue.com Peel & Stick Suede substrate** — DreamScape Suede? PhotoTex Suede equivalent? Other? Without this confirmation, production can't route Shopify orders to the right stocked substrate.
2. 🔴 **Confirm shop.honblue.com Peel & Stick Fabric substrate**
3. 🔴 **Confirm shop.honblue.com Paste the Wall Suede substrate** — DreamScape Terralon Suede? Other?
4. 🔴 **Confirm shop.honblue.com Paste the Wall Canvas substrate** — DreamScape Terralon Canvas? Other?
5. 🟡 HONBLUE Caldera profile name per B2C material variant — operational truth for press
6. 🟡 Production turnaround claim reconciliation — 1-3 days (FAQ) vs 3-5 days (homepage)
7. 🟡 Sample orders produced on SAME substrate + ink as full orders per FAQ — confirm operationally
8. 🟡 B2C Terralon non-woven non-toxic / phthalate-free / NSF-342 spec claims — verify equivalence with commercial-wallcovering documented claims

### NEW P6 items for Sales / Trade Partners

1. 🟡 Trade discount structure for interior designers / architects / contractors on shop.honblue.com
2. 🟡 Trade-to-B2B upsell process — trade customer browses shop.honblue.com, needs scope beyond peel-and-stick / non-woven, contacts HONBLUE Trade Partner team → routes to `wallpaper-b2b` with full B7 wallcovering family
3. 🟡 B2C customer install lead capture — FAQ mentions customer can hire installer; how does HONBLUE capture leads from B2C customers who want install scope?

### NEW P6 items for Marketing / Design Partners

1. 🟡 Design Partners (artist licensing) program structure
2. 🟡 Process for adding new local artist collections to shop.honblue.com
3. 🟡 Collection taxonomy maintenance (7 collections currently)

### Standing item — shop.honblue.com B2C alignment (CLOSED in P6)

The standing item from B7 (added 2026-05-29) is now closed by P6. Original text retained below for reference:

---

## Standing item — shop.honblue.com B2C alias alignment (added 2026-05-29; CLOSED by P6)

🔴 **Eventual alignment task**: wallcovering entry aliases need to be updated to match B2C product naming on shop.honblue.com. Currently aliases reflect manufacturer naming (DreamScape Vinyl, DreamScape Terralon, Koroseal Walltalkers, etc.). The B2C customer-language layer (what customers actually type when shopping) lives on shop.honblue.com and should drive alias additions/refinements so the eventual intake chatbot maps customer queries to the right entry. Affects: `commercial-wallcovering`, `non-woven-wallcovering`, `peel-and-stick-wallcovering`, `textile-wallcovering`, `antimicrobial-wallcovering`, `koroseal-walltalkers-wallcovering`, `clearshield-wall-armor`. (Source: B7 close, Henry directive 2026-05-29.)

**Status (2026-05-29):** ADDRESSED by P6. B2C aliases added to `peel-and-stick-wallcovering` and `non-woven-wallcovering` (the two B2C-scope substrates) + `wallpaper-b2b` product entry. `commercial-wallcovering` + `textile-wallcovering` + `antimicrobial-wallcovering` + `koroseal-walltalkers-wallcovering` + `clearshield-wall-armor` are NOT on shop.honblue.com (B2B-only premium / commercial substrates) — no B2C alias additions needed for those entries.

---

## P1-3 closures (Products refresh batch 3 — final 9 products, 2026-05-29)

9 final products refreshed. **0 errors, 33 warnings, 77 info notes (+6 from P1-2's 71 — 6 of 9 entries newly visible at confidence 8).** **P1 COMPLETE: 21 of 21 product entries refreshed.**

### Refreshed (9 product entries)

- **`ada-signage` (6 → 7)** — Capped at 7 pending HONBLUE production-mode resolution (in-house photopolymer vs raster Braille vs outsourced). 7 legal_implications + 3 value_props axes.
- **`backlit-signage` (7 → 8)** — Added 3M 3635 Light Management Film series ref to Standard Backlit Channel Letters composition (Block-Out / Diffuser / Day-Night / LEF / Dual Colour effects). 8 legal_implications + 3 value_props axes.
- **`banner-fabric` (6 → 7)** — Capped at 7 pending HONBLUE dye-sub production mode resolution (in-house vs outsourced). 6 legal_implications + 3 value_props axes.
- **`banner-mesh` (7 → 8)** — 9 legal_implications (wind-load engineering + mesh required + Hawaii trade-wind + multi-section coordination) + 3 value_props axes.
- **`banner-vinyl` (7 → 8)** — 8 legal_implications (wind slits + weight tiers + grommet finishing + Hawaii trade-wind + blockout double-sided print) + 3 value_props axes.
- **`kiosk-wrap` (7 → 8)** — 8 legal_implications (ATM bank-coordinated access + equipment OEM warranty impact + color match multi-location) + 3 value_props axes.
- **`pos-menu-signage` (7 → 8)** — Added Dry-Erase Menu Board composition (HB Dry Erase promo grade + SEAL Write conversion laminate). 9 legal_implications + 3 value_props axes.
- **`t3versaframe` (6 → 7)** — Capped at 7 pending Vista System Partner status confirmation + T3 proprietary system warranty terms. 7 legal_implications + 3 value_props axes.
- **`wayfinding-system` (7 → 8)** — 9 legal_implications (Vista Partner warranty + ADA + multi-building coordination + color-coding spec) + 3 value_props axes.

### Findings from P1-3

**1. Three products capped at confidence 7 instead of 8** — all three (`ada-signage`, `banner-fabric`, `t3versaframe`) have UNRESOLVED HONBLUE production-mode questions that materially affect compositions and warranty terms. Cap is appropriate — confidence 8 requires production-mode resolution. SME review items propagated forward.

**2. 3M 3635 Light Management Film series cross-referenced in two products now** — `dimensional-letters` (P1-2) AND `backlit-signage` (P1-3) both reference the 3M Series 3635 family for backlit construction. Operational pattern: same substrate family threads through multiple products' compositions.

**3. POS menu signage dry-erase composition closes the three-tier dry-erase loop** — wallpaper-b2b documents Walltalkers (premium commercial wallcovering), pos-menu-signage now documents HB Dry Erase Film (promo) + SEAL Write (conversion laminate). The customer intake conversation has documented mapping across all three tiers.

**4. Pattern of B-batch substrate uplift across products fully visible across P1.** Substrates that didn't exist in Phase 1A are now embedded in their relevant product compositions:
- B1 3M vinyl family — embedded in fleet-wrap, vehicle-decal, wall-graphic, window-graphic, floor-graphic, building-wrap, barricade-graphic, kiosk-wrap, backlit-signage
- B2 3M laminate family — embedded in fleet-wrap, wall-graphic, floor-graphic, pop-retail
- B3 3M window family — embedded in window-graphic
- B4 ACM / acrylic / PVC / polycarbonate — embedded in dimensional-letters, flat-sign, pop-retail, backlit-signage, kiosk-wrap, t3versaframe, wayfinding-system, ada-signage
- B5 Foam board / Falconboard / Coroplast — embedded in flat-sign, pop-retail, barricade-graphic, tradeshow-display
- B6 Banner family + Arlon DPF 8000 — embedded in banner-vinyl, banner-mesh, banner-fabric, building-wrap, barricade-graphic, tradeshow-display
- B7 Wallcovering family — embedded in wallpaper-b2b
- B8 Floor laminates + dry-erase + FLEXcon + Matador — embedded in floor-graphic, window-graphic, wallpaper-b2b, pos-menu-signage, pop-retail, tradeshow-display
- B9 Polysorb + Plasticade + photo paper — embedded in pop-retail, pos-menu-signage, tradeshow-display

### NEW P1-3 items for Stan (Operations / Stocking)

1. 🔴 **HONBLUE ADA production capability** — in-house photopolymer? in-house raster Braille on PVC? outsourced premium fabrication? Determines ada-signage confidence cap.
2. 🔴 **HONBLUE dye-sub print path** — in-house dye-sub on SEG fabric? Outsourced to specialty printer? Determines banner-fabric confidence cap.
3. 🔴 **HONBLUE T3VersaFrame system documentation** — formal product warranty terms; component sourcing for magnetic ACM inserts / SEG inserts / Litebox LED modules.
4. 🟡 HONBLUE Vista System Partner status confirmation + Vista product catalog stocking
5. 🟡 HONBLUE LED module sourcing (vendor relationships, module specs stocked)
6. 🟡 HONBLUE 3M 3635 Light Management Film series stocking + project-driven ordering pattern
7. 🟡 HONBLUE dry-erase board substrate stocking (HB Dry Erase + SEAL Write laminate)
8. 🟡 HONBLUE Hyble Menumaker pipeline status + Southern Glazers B2B distributor POS partnership
9. 🟡 HONBLUE Orbus / WS Display / Testrite SEG frame vendor relationships

### NEW P1-3 items for Install Lead

1. 🟡 HONBLUE ADA install protocol + compliance documentation standards
2. 🟡 HONBLUE ADA mounting-height customer coordination (48-60" centerline + 9-12" baseline per door type)
3. 🟡 HONBLUE Vista System modular wayfinding install discipline
4. 🟡 HONBLUE multi-building campus wayfinding program coordination (healthcare campus, hospitality resort)
5. 🟡 HONBLUE banner finishing capability (hemming, grommet, pole pocket, wind slit) discipline
6. 🟡 HONBLUE backlit channel letter electrical contractor coordination protocol
7. 🟡 HONBLUE Halo-lit dimensional letter stand-off depth specification per project
8. 🟡 HONBLUE Litebox / Wandlite illuminated display install protocol
9. 🟡 HONBLUE ATM wrap bank-coordinated access protocol
10. 🟡 HONBLUE equipment wrap OEM warranty verification protocol

### NEW P1-3 items for Finishing Operator

1. 🟡 HONBLUE 3M 3635 Light Management Film install / lamination protocol (block-out / diffuser / day-night / LEF / dual-colour variants)
2. 🟡 HONBLUE dye-sub workflow + SEG silicone-edge-sewing capability
3. 🟡 HONBLUE T3VersaFrame magnetic ACM insert fabrication discipline
4. 🟡 HONBLUE SEAL Write dry-erase conversion lamination workflow

### NEW P1-3 items for Sales / Estimating

1. 🟡 ADA signage tier intake script (photopolymer in-house vs raster Braille entry-tier vs outsourced premium)
2. 🟡 Backlit signage tier intake (channel letter / halo-lit / light box / backlit window / indoor premium)
3. 🟡 Wayfinding program intake (Vista System vs custom flat-sign approach; ADA inclusion scope)
4. 🟡 T3VersaFrame customer intake — when does proprietary T3 win vs standard SEG / modular display?
5. 🟡 Dry-erase product tier intake — promotional grade HB / laminate conversion SEAL Write / commercial Walltalkers

### P1 COMPLETE — cumulative SME items

Across P1-1 + P1-2 + P1-3 (12 batches of work consolidated into 3 cumulative P1 batches), the following CRITICAL SME items recur across multiple products (carryover to Phase 1B SME review):

🔴 **Top-priority blockers for confidence 9 elevation**:
1. HONBLUE heated roller laminator at 185-215°F (SEAL Print Guard heat-set — affects tradeshow-display, pop-retail)
2. HONBLUE Marabu StarLam 1600R Roll-to-Roll availability (Wall Armor Type II Certification — affects wallpaper-b2b)
3. HONBLUE Walltalkers ≥3-yr installer roster compliance (Walltalkers Spec §1.4 B — affects wallpaper-b2b)
4. HONBLUE ADA production capability (in-house vs outsourced — affects ada-signage)
5. HONBLUE dye-sub print path (in-house vs outsourced — affects banner-fabric, tradeshow-display)
6. HONBLUE T3VersaFrame proprietary system documentation
7. HONBLUE Marabu StarLam (Wall Armor) — same as #2 above
8. HONBLUE channel letter electrical contractor relationship (affects backlit-signage, dimensional-letters)

---

## P1-2 closures (Products refresh batch 2 — vehicle + building + rigid signage families, 2026-05-29)

8 products refreshed from confidence 6-7 → 8. **0 errors, 33 warnings, 71 info notes (+8 from P1-1's 63 — 8 newly visible refreshed products).**

### Refreshed (8 product entries)

A-family (vehicle + building + construction):
1. **`fleet-wrap`** (7 → 8) — Added 3M 1080 color-change wrap composition + 3M 680CR engineer-grade reflective composition. 8 legal clauses + 3 value-prop axes populated.
2. **`vehicle-decal`** (7 → 8) — Cut Vinyl Lettering refreshed with B1 3M 7125 / 7725 explicit refs (previously placeholder). Magnetic Vehicle Sign now references magnetic-sheet substrate. 6 legal clauses + 3 value-prop axes.
3. **`building-wrap`** (7 → 8) — Substrate refs (mesh-banner, scrim-banner) confirmed clean. 9 legal clauses (permits + wind-load engineering + mesh required + scaffold + OSHA + Hawaii + jurisdictional) + 3 value-prop axes.
4. **`barricade-graphic`** (7 → 8) — Added Premium Removable Barricade Vinyl composition (3M Barricade Vinyl — engineered for plywood / OSB construction barricades). 7 legal clauses + 3 value-prop axes.

B-family (rigid signage):
5. **`pop-retail`** (7 → 8) — Sidewalk A-Frame refreshed with B9 plasticade-a-frame-sign-holder substrate ref (was placeholder "Sanzo Specialties"). Added Premium Handling-Heavy POP composition (SEAL Print Shield Polycarbonate + Deep Crystal — fingerprint-masking, rolled-storage tunneling-resistance). 7 legal clauses + 3 value-prop axes.
6. **`dimensional-letters`** (7 → 8) — Backlit Channel Letter composition expanded to reference 3M 3635 Light Management Film series (LEF / Day-Night / Dual Colour effects). Added Premium Wood Dimensional Letters composition (Baltic Birch Sveza). 8 legal clauses + 3 value-prop axes.
7. **`flat-sign`** (7 → 8) — Added Foam Board / Falconboard Interior POP / Display composition (B5 substrates — Falconboard eco-positioning + SFI-certified). 9 legal clauses + 3 value-prop axes.
8. **`tradeshow-display`** (6 → 8) — Largest confidence jump in P1-2. Added Premium Heat-Set Laminated (SEAL Print Guard) + Branded Acoustic Tradeshow Backwall (Polysorb graphic-wrap) compositions. 8 legal clauses + 3 value-prop axes.

### Findings from P1-2

**1. Phase 1A products were drafted from honblue.com + industry-standard logic BEFORE the substrate family was built.** Pattern from P1-1 (wallpaper-b2b empty arrays) repeats: every B-family product had at least one composition reflecting a substrate that didn't exist in Phase 1A. Tradeshow-display had the deepest gap (confidence 6 → 8) — B5 foam board / Falconboard, B8 SEAL Print Guard heat-set, B9 Polysorb acoustic were all unavailable when first drafted.

**2. Pre-existing placeholder substrate references resolved cleanly.** vehicle-decal cut vinyl (was placeholder for "3M Scotchcal Series 50/100") now resolves to 3m-7125 / 3m-7725 explicit. pop-retail A-frame (was placeholder "Sanzo Specialties") now resolves to plasticade-a-frame-sign-holder. dimensional-letters channel letter (was placeholder for "aluminum coil-stock") now adds 3M 3635 Light Management Film ref.

**3. Two new SME-critical capability gates surfaced in product compositions:**
   - **HONBLUE heated roller laminator at 185-215°F** (SEAL Print Guard heat-set composition viability) — carryover from B8; now embedded in tradeshow-display Premium Heat-Set composition
   - **HONBLUE acoustic-panel graphic-wrap workflow on PET fiber** — embedded in tradeshow-display Branded Acoustic Backwall composition; depends on P4 workflow drafting

**4. Cumulative value-prop axes pattern shaping up.** Across P1-1 + P1-2 (12 products refreshed), every value_props block follows the standard 3-axis pattern (vs_mainland_psp / vs_local_competitor / vs_diy_or_inhouse) — useful for downstream sales-script + tier-positioning synthesis at P7.

**5. Cumulative legal_implications pattern emerging.** Common clauses across most products: customer-art-ip-indemnification, color-match-batch-tolerance, surface-prep-customer-scope, hawaii-trade-wind / salt-air, mcs-substitution. Specialty clauses per product (electrical-scope-split for backlit, wind-load engineering for building wrap, slip-rating jurisdictional for floor graphic, ≥3-yr installer for Walltalkers). These cluster into 5-7 universal clauses + 3-5 product-specific clauses — useful pattern for downstream legal review.

### NEW P1-2 items for Stan (Operations / Stocking)

1. 🟡 HONBLUE 3M 1080 color-change wrap stocking pattern — which catalog colors / finishes does HONBLUE stock vs special order? Owner-operator / luxury-vehicle customer base targeting opportunity.
2. 🟡 HONBLUE 3M 680CR reflective stocking — emergency / utility / school bus / commercial vehicle customer base
3. 🟡 HONBLUE 3M Scotchcal 7125 / 7725 cut vinyl color stocking pattern
4. 🟡 HONBLUE magnetic-sheet stocking + magnetic vehicle sign customer base
5. 🟡 HONBLUE 3M Barricade Vinyl stocking — retail / hospitality construction-period customer base
6. 🟡 HONBLUE foam-board / Falconboard stocking — eco-positioning sustainability customer base targeting opportunity
7. 🟡 HONBLUE wood substrate (Baltic Birch Sveza) stocking + finishing capability (CNC routing on hardwood; edge sanding; stain / seal / paint application)
8. 🟡 HONBLUE Plasticade A-frame stocking carryover from B9 + bundle vs hardware-only pricing
9. 🟡 HONBLUE channel letter electrical contractor relationships — sub coordination model for backlit channel letter installs

### NEW P1-2 items for Install Lead

1. 🟡 HONBLUE Hawaii trade-wind A-frame placement discipline (sand-ballast at MAX recommended for outdoor placement; placement on lee side of buildings)
2. 🟡 HONBLUE marine-adjacent fastener selection protocol for ACM / aluminum / dimensional letter exterior installs (316 stainless or equivalent)
3. 🟡 HONBLUE wood dimensional letter Hawaii humidity protocol (finish + mount + expansion / contraction allowance)
4. 🟡 HONBLUE 3M Barricade Vinyl removal protocol at end of construction period — clean removal vs surface damage
5. 🟡 HONBLUE multi-story building wrap scaffold coordination protocol with GC scaffolding contractor
6. 🟡 HONBLUE wind-load engineering process — engineer-of-record arrangement for multi-story installs
7. 🟡 HONBLUE OSHA compliance discipline for high-elevation installs
8. 🟡 HONBLUE Plasticade A-frame customer-facing placement guidance (no-adhesive; gauge weight; rotating content)
9. 🟡 HONBLUE Polysorb acoustic panel mount discipline (Z-clip / impalement clip / frame mount per project) — carryover from B9

### NEW P1-2 items for Finishing Operator

1. 🟡 HONBLUE 3M 1080 color-change wrap install workflow (no print/laminate step; install-only)
2. 🟡 HONBLUE reflective vinyl print workflow for 3M 680CR branded reflective applications
3. 🟡 HONBLUE Zünd contour cut precision for solid-color cut vinyl (7125 / 7725 letters and logos)
4. 🟡 HONBLUE flame-polish vs buff-polish acrylic edge protocol — which method, which projects
5. 🟡 HONBLUE CNC routing parameters for wood substrate (hardwood vs PVC vs acrylic — different feed rates / tooling)
6. 🟡 HONBLUE channel letter assembly capability (in-house vs specialty channel letter shop coordination)
7. 🟡 HONBLUE heated roller laminator capability for SEAL Print Guard heat-set (185-215°F activation) — carryover from B8 and P1-1
8. 🟡 HONBLUE Polysorb acoustic panel CNC + graphic-wrap workflow — carryover from B9
9. 🟡 HONBLUE foam board / Falconboard direct R2000 flatbed print parameters
10. 🟡 HONBLUE dye-sub print path for SEG fabric tradeshow backwalls — in-house or outsourced?

### NEW P1-2 items for Sales / Estimating

1. 🟡 Color-change wrap (3M 1080) sales-conversation intake — distinct from custom printed wrap; catalog SKU selection + customer aesthetic preference
2. 🟡 Reflective vehicle wrap (3M 680CR) sales-conversation intake — jurisdiction code path verification before specifying
3. 🟡 Dimensional letter material tier intake (PVC mid-tier / Acrylic premium / ACM exterior / Wood specialty) — guide customer through cost vs presentation tier
4. 🟡 Tradeshow display SEG vs heat-set lam vs acoustic backwall tier positioning + intake
5. 🟡 Building wrap permit + wind-load + scaffold + OSHA scope clarification at quote stage
6. 🟡 A-frame hardware + sign blank bundle pricing approach

---

## P1-1 closures (Products refresh batch 1 — wall + window + floor + wallcovering, 2026-05-29)

Products layer refresh — pulled 4 high-churn product entries forward to match B1-B9 substrate truth. **0 errors, 33 warnings, 63 info notes (+4 from B9 — 4 newly refreshed products now visible).** All 4 raised from Phase 1A confidence 6-7 → P1 confidence 8.

### Refreshed (4 product entries)

1. **`products/wall-graphic.md`** (7 → 8) — Added two new compositions: **Textured Wall Graphic** (IJ8624 + Textured Surface Applicator Tools — common in Hawaii commercial) and **Architectural Surface Wrap** (DI-NOC for columns / doors / casework facelift — catalog-selected by SKU). Populated `legal_implications` (9 clauses) and `value_props` (3 axes).

2. **`products/window-graphic.md`** (7 → 8) — Added two new compositions from B8: **Two-Sided Right-Read Interior-Mounted (FLEXcon 6180 + DF492211)** and **Retail / POP / Tradeshow Opaque (FLEXcon JETbond UVJ210)**. Now covers FIVE non-interchangeable substrate types vs Phase 1A's three. Populated `legal_implications` (10 clauses) and `value_props` (3 axes).

3. **`products/floor-graphic.md`** (7 → 8) — Added FOUR new compositions from B8: **Drytac Paired-Solution** / **Legacy Floorguard Multi-Standard + FDA** / **SEAL Print Shield Floor Guard UL 410** / **Jessup Matador Reusable** / **Drytac Protac Emerytex Premium 5-Yr**. Six warranty paths documented; sales-conversation elicitation discipline emphasized. Populated `legal_implications` (6 clauses) and `value_props` (3 axes).

4. **`products/wallpaper-b2b.md`** (6 → 8) — MAJOR uplift. Filled previously-empty `substrates: []` arrays in all 4 Phase 1A compositions with B7 wallcovering family. Added 2 new compositions: **Koroseal Walltalkers Premium Dry-Erase / Magnetic** (≥3-yr installer experience required per Spec §1.4 B) and **ClearShield Wall Armor Type II Protective Coating Add-On** (StarLam 1600R dependency for certification). Roman PRO-880 adhesive cross-ref in every composition. Populated `legal_implications` (7 clauses) and `value_props` (3 axes).

### Findings from P1-1

**1. Products layer carries substantial composition uplift potential.** Each refreshed product gained 2-4 new compositions reflecting B1-B9 substrate-family expansion. The Phase 1A compositions captured the dominant patterns; B1-B9 substrate work surfaced specialty / premium / Hawaii-specific compositions that warrant their own composition rows.

**2. `legal_implications` and `value_props` were uniformly empty across products in Phase 1A.** P1-1 populated these on all 4 entries using the substrate-layer evidence (manufacturer warranty disclaimers, jurisdiction-specific code paths, Hawaii field conditions). Pattern applies to remaining 17 product entries in subsequent P1 batches.

**3. Wallpaper-b2b is now operationally complete at the substrate layer.** All compositions resolve to real B7 substrate entries. The product entry is now SME-review-ready vs the prior placeholder state. CRITICAL SME items propagated forward: Marabu StarLam 1600R availability (Wall Armor Type II Cert dependency), Walltalkers ≥3-yr installer experience compliance, DreamScape family stocking confirmation, Roman primer pairing.

**4. Floor-graphic six warranty paths require sales-conversation discipline.** P1-1 documented six non-interchangeable warranty paths (3M MCS / Drytac paired / Legacy multi-standard / Drytac premium / Jessup reusable / SEAL UL 410). Sales script discipline emphasized in legal_implications. Pricing tier-positioning matrix flagged for P7.

**5. Wall-graphic textured-wall and DI-NOC compositions unblock customer scenarios that were previously gap-flagged.** IJ8624 textured-wall now resolves cleanly; DI-NOC architectural surface wrap is documented as distinct from printed wall graphic (catalog SKU selection vs custom print).

### NEW P1-1 items for Stan (Operations / Stocking)

1. 🟡 HONBLUE textured-wall (IJ8624) install protocol — does HONBLUE have 3M Textured Surface Applicator Tools? Stocking pattern? Common project profile (Hawaii commercial stucco / concrete block / brick)?
2. 🟡 HONBLUE DI-NOC stocking + popular SKU catalog — which catalog SKUs does HONBLUE stock vs order to job? (wood grain / stone / metal / abstract aesthetics)
3. 🟡 HONBLUE Fasara wet-application install — in-house crew OR subcontractor? (window-graphic composition decision)
4. 🟡 HONBLUE white-ink press capability for IJ8150 visual outcome — confirms whether `white-ink-printing` workflow is operationally available
5. 🟡 HONBLUE FLEXcon stocking (6180 + DF492211 two-part system AND JETbond UVJ210)
6. 🟡 HONBLUE preferred default floor-graphic warranty path for sales conversation when customer doesn't specify (3M MCS? Drytac paired? Legacy?)
7. 🟡 HONBLUE DreamScape product family stocking — which variants (Type II vinyl / Terralon / Matte / Suede / antimicrobial / textile)?
8. 🟡 HONBLUE Koroseal Walltalkers stocking — which 6 sub-variants (Nu-Vu-Rite / Project-Rite / Matte-Rite / Projectable Mag-Rite / Mag-Rite / Mag-Rite 59)?

### NEW P1-1 items for Install Lead

1. 🔴 **Marabu StarLam 1600R Roll-to-Roll availability** — CRITICAL for ClearShield Wall Armor Type II Certification; carryover from B7, now embedded in wallpaper-b2b ClearShield composition
2. 🔴 **Walltalkers ≥3-yr documented installer experience compliance** — HONBLUE WIA-aligned installer roster review per Spec §1.4 B (carryover from B7)
3. 🟡 HONBLUE textured-wall install discipline documentation (IJ8624 + Textured Surface Applicator Tools + heat-gun activation protocol)
4. 🟡 HONBLUE DI-NOC install discipline documentation (squeegee technique; conformability to compound surfaces; edge-trim discipline)
5. 🟡 HONBLUE FLEXcon two-part interior-mounted install protocol (removable-to-glass / permanent-to-print sequence)
6. 🟡 HONBLUE Hawaii humidity install protocol for DreamScape (65°F+ for 4 days before / throughout / 4-7 days after — humidity adjustment required) — carryover from B7
7. 🟡 HONBLUE Roman primer pairing (PRO-880 + which primer)
8. 🟡 HONBLUE wallcovering install team capacity for multi-room hospitality programs

### NEW P1-1 items for Finishing Operator

1. 🟡 HONBLUE FLEXcon Two-Part System workflow constraints — NO UV varnish on print side that bonds to mounting film; NO drying powder on conventional offset. Press operator training implication.
2. 🟡 HONBLUE floor-laminate roll lamination settings — varies by laminate gauge (Drytac Floortex 200 8 mil / Drytac Emerytex 4 mil / Legacy Floorguard 5 mil / SEAL Floor Guard PS 6 mil / 3M 3645 8 mil)
3. 🟡 HONBLUE white-ink workflow for IJ8150 clear view visual outcome
4. 🟡 HONBLUE Wall Armor application method preference (StarLam Roll-to-Roll Type II Certified path vs manual / HVLP non-certified path)

### NEW P1-1 items for Sales / Estimating

1. 🟡 Floor-graphic sales-conversation elicitation script:
   - "What slip-rating standard does your project specify? (UL / EN / DIN / ANSI / ASTM)"
   - "What warranty path do you prefer? (3M MCS / Drytac paired / Legacy multi-standard / Drytac premium / Jessup reusable)"
   - "Is food-contact compliance required? (Legacy FDA path)"
   - "Indoor or outdoor? (1 yr 3M / 12 mo Drytac / 5 yr Legacy or Drytac Emerytex)"
2. 🟡 Wall-graphic intake script — smooth-wall vs textured-wall vs DI-NOC surface conversion (three different products)
3. 🟡 Window-graphic intake script — five substrate types map to different visual goals; question script to elicit customer's actual goal
4. 🟡 Wallcovering intake script — DreamScape default vs Walltalkers premium dry-erase vs Wall Armor protective coating add-on; brand specification vs custom print intake

---

## B9 closures (Specialty — acoustic + A-frame + photo paper, 2026-05-29)

131 KB entries total (+3 from B8's 128). 0 errors, 33 warnings, 59 info notes, 29 unique pending stubs. **`acoustic_panel` substrate_category vocab value introduced** per pre-B1 decision 7a (also `sign_hardware` and `paper_print_media` used as new vocab values; validator doesn't enforce enum so no validator error).

### Shipped (3 NEW substrate entries)

1. **`substrates/polysorb-acoustic-panel.md`** (confidence 9) — Polyester-fiber acoustic absorption panel family. Two thickness variants in body (1/2" smooth-face NRC 0.45 Class D / 1" ironed-face NRC 0.85 Class A). Class A FSI both variants. ISO 354 / ISO 11654 / ASTM C423 tested. Indoor commercial / institutional / hospitality sound treatment. Per pre-B1 pick 7a, introduces `acoustic_panel` substrate_category value.

2. **`substrates/plasticade-a-frame-sign-holder.md`** (confidence 9) — Plasticade A-frame / sandwich-board SIGN HARDWARE family (NOT a printable substrate). Three variants documented in body: Signicade Deluxe (24x36), Signicade MDX (18x24), Simpo II (22x28). Quick-Change slot design accepts rigid sign blanks up to 3/16" thick. Internal sand ballast (variant-dependent). Made in USA. Uses new `sign_hardware` substrate_category value.

3. **`substrates/artist-photo-paper.md`** (confidence 8, not 9) — Eco-sol / latex photo paper. Gloss (item 2063) + Matte (item 2064) variants at 230g, 195 micron caliper. Multi-printer compatible. Confidence 8 pending HONBLUE distributor / manufacturer attribution (2063 / 2064 SKU pattern suggests LexJet-style distributor catalog). Uses new `paper_print_media` substrate_category value.

### Findings from B9

**1. Polysorb 1/2" actually has higher LOW-FREQUENCY absorption than 1"** — 1/2" αp 0.44 at 125 Hz / 0.80 at 250 Hz vs 1" αp 0.07 at 125 Hz / 0.28 at 250 Hz. Variant selection for tuned acoustic applications should be Hz-band-specific, not NRC-single-number-based. Acoustic consultant engagement recommended for tuned projects (corporate / hospitality / theater / open-office RT60 + STI targeting).

**2. Plasticade is HARDWARE, not substrate.** HONBLUE produces the printed sign blank that goes IN the frame; the frame is a long-life capital purchase that the customer reuses across content rotations. Sign blank substrates: Coroplast (4mm typical), foamboard 3/16", aluminum 0.040". Simpo II has Sign Rider compatibility — real-estate / open-house use case.

**3. Artist Photo Paper 2063/2064 SKU pattern suggests distributor catalog (LexJet-style), not manufacturer SKU.** Verify HONBLUE sourcing path with Stan to identify the actual manufacturer attribution — confidence raises to 9 once known. Matte data sheet (2064) appears to replicate gloss (2063) values for gloss measurements; possible data sheet typo flagged for supplier verification.

**4. Three new substrate_category vocab values introduced in B9**: `acoustic_panel` (Polysorb), `sign_hardware` (Plasticade), `paper_print_media` (Artist Photo Paper). Validator doesn't enforce substrate_category enum; flag for `_vocabularies.md` update.

**5. Hawaii climate-controlled storage discipline is a cross-batch pattern.** B8 already documented Legacy Floorguard (1-yr @ 50% RH), HB Dry Erase Film, FLEXcon 6180; B9 adds Artist Photo Paper (1-yr @ 50% RH). Polysorb is moisture-sensitive PET fiber in storage. Operational implication: HONBLUE storage room humidity discipline below 50-55% RH is a baseline requirement for media shelf-life preservation in Hawaii ambient (typically 60-85% RH).

### NEW B9 items for Stan (Operations / Stocking)

1. 🔴 **HONBLUE distributor / sourcing path for Artist Photo Paper items 2063 / 2064** — confirms manufacturer attribution; confidence raises 8 → 9 once known.
2. 🟡 HONBLUE Polysorb stocking (thicknesses 1/2" / 1"; color palette per project / customer): TBD
3. 🟡 HONBLUE Plasticade A-frame stocking pattern (Signicade Deluxe / MDX / Simpo II — quantities and colors)
4. 🟡 HONBLUE photo-paper print path (latex vs eco-solvent press): TBD
5. 🟡 HONBLUE acoustic-panel consultant referral network: TBD

### NEW B9 items for Install Lead

1. 🟡 HONBLUE Polysorb mounting discipline (Z-clip / impalement clip / frame mount?): TBD
2. 🟡 HONBLUE Polysorb graphic-wrap workflow on PET face: TBD
3. 🟡 HONBLUE Hawaii outdoor A-frame wind / placement discipline — sand ballast at MAX recommended for outdoor placement
4. 🟡 HONBLUE poster paper install / display protocol — typically rolled/shipped vs flat-mounted

### NEW B9 items for Finishing Operator

1. 🟡 HONBLUE photo paper print parameters (pre/post heater at ~30°C; humidity 30-60%; drying discipline)
2. 🟡 HONBLUE Polysorb CNC routing parameters (PET fiber acoustic substrate cutting)
3. 🟡 HONBLUE white-ink workflow on photo paper if needed for backlit / specialty applications

### NEW B9 items for Sales / Estimating

1. 🟡 Customer intake question: "Do you need acoustic performance (specify 1") OR graphic-wrap with acoustic benefit (1/2" smoother face for tighter wrap)?"
2. 🟡 Plasticade pricing positioning — bundle A-frame + initial sign blank vs hardware-only pricing
3. 🟡 Photo paper positioning — fine-art-grade reproduction tier vs commodity poster paper tier

### Vocab gap punch list (added in B9)

Add to `_vocabularies.md` substrate_category enum (currently the validator doesn't enforce, but vocab list should be expanded for consistency and future enforcement):
- `acoustic_panel` (B9 — Polysorb)
- `sign_hardware` (B9 — Plasticade A-frame; non-substrate signage hardware family)
- `paper_print_media` (B9 — Artist Photo Paper)
- `floor_mat` (B8 — Jessup Matador; adhesive-free)

---

## B8 closures (floor laminates non-3M + other laminates, 2026-05-29)

128 KB entries total (+12 from B7's 116). 0 errors, 33 warnings, 56 info notes, 29 unique pending stubs. No Tier 1 renames in B8 — all entries created as new brand-prefixed substrate entries per meta-principle (brand-specific specialty chemistries justify own entry; categorical concepts get generic names with brands as aliases).

**Shipped (12 NEW substrate entries):**

1. `drytac-polar-grip` (3.2 mil PVC floor/wall print film, GREY adhesive)
2. `drytac-protac-floortex-200` (8 mil PVC floor laminate, paired with Polar Grip)
3. `drytac-protac-emerytex` (4 mil premium PVC laminate, 5 yr outdoor)
4. `legacy-floorguard-laminate` (5 mil multi-standard slip + FDA 21 CFR 177.1975 floor laminate)
5. `legacy-polycarb-laminate` (10 mil polycarbonate velvet display laminate)
6. `seal-print-guard-heat-set-laminate` (4 finish variants + Floor Guard heat-set)
7. `seal-print-shield-pressure-sensitive-laminate` (12 variants: Standard UV / Base / Anti-Graffiti / Floor Guard PS / Polycarbonate / Deep Crystal)
8. `seal-write-dry-erase-laminate` (2 mil PP dry-erase laminate)
9. `hb-dry-erase-vinyl` (FDC HB Dry Erase Film, promotional grade direct-application)
10. `flexcon-6180-window-system` (FLEXmark 6180 + FLEXmount SELECT DF492211 two-part interior-mounted system)
11. `flexcon-jetbond-uvj210` (single-part retail / POP / tradeshow window film)
12. `jessup-matador-floor-mat` (40 mil reverse-print reusable floor / counter mat, NO adhesive, ASTM D-2047 PASSED — justifies new `floor_mat` substrate_category value)

**B8 closures applied to SME log structure:** Stan, Install Lead, and Finishing Operator sections gain 12 new items below.

### NEW B8 items for Stan (Operations / Stocking)

1. 🔴 **HONBLUE heat-set laminator availability** — CRITICAL prerequisite for SEAL Print Guard family. If HONBLUE has heated roller laminator capable of 185-215°F, Print Guard + Floor Guard (heat-set) are operationally viable. If not, only the cold-roll Print Shield PS family is viable; Print Guard family becomes a customer-spec referral.
2. 🟡 HONBLUE Drytac product stocking pattern — which of Polar Grip / Protac Floortex 200 / Protac Emerytex are in regular inventory vs ordered to job?
3. 🟡 HONBLUE Legacy product stocking pattern — Floorguard 5 mil and Polycarb 10 mil — regular inventory?
4. 🟡 HONBLUE SEAL Print Guard heat-set family stocking — which finishes (Gloss / Luster / Satin Matte / Ultra Matte / Floor Guard) does HONBLUE keep in inventory?
5. 🟡 HONBLUE SEAL Print Shield PS family stocking — Print Shield Standard UV (Gloss / Luster / Matte) AND Print Shield Base AND specialty variants (Anti-Graffiti, Floor Guard PS, Polycarbonate 5/10 mil, Deep Crystal) — which are in inventory?
6. 🟡 HONBLUE SEAL Write stocking — dry-erase laminate (2 mil PP)
7. 🟡 HONBLUE HB Dry Erase Film stocking — FDC promotional grade
8. 🟡 HONBLUE FLEXcon 6180 + DF492211 two-part system stocking
9. 🟡 HONBLUE FLEXcon JETbond UVJ210 stocking
10. 🟡 HONBLUE Jessup Matador stocking — which texture grade (fine 6511 / coarse 6512), which backer (none / clear 6015 / white 6025)?
11. 🟡 HONBLUE pricing tier positioning for these 12 new substrates relative to existing inventory — especially:
    - Floor graphic warranty path positioning (3M MCS vs Drytac paired vs Legacy)
    - Dry-erase tier positioning (HB promo vs SEAL Write laminate vs Walltalkers commercial)
    - Heat-set vs PS lamination positioning by use case
12. 🟡 HONBLUE food-service customer base targeting — Legacy Floorguard's FDA 21 CFR 177.1975 PASS is a differentiator worth marketing if HONBLUE has restaurant / commercial kitchen customers.

### NEW B8 items for Install Lead (Field discipline)

1. 🔴 **Floor-graphic warranty path discipline at sales conversation** — three NON-INTERCHANGEABLE paths (3M MCS / Drytac paired / Legacy) require documenting customer warranty preference and jurisdictional slip-rating code path (EN 13036-4 / UL 4R14 / UL 410 / ANSI B101.3 / DIN 51130 / ASTM D-2047) BEFORE specifying. Sales training implication.
2. 🟡 HONBLUE Drytac paired-solution install discipline (Polar Grip + Floortex 200 sequence) — verify install lead has documented Drytac install protocol.
3. 🟡 HONBLUE jurisdiction documentation discipline — Hawaii customers may require ASTM (US) standards verification; Class 0 BS 476 alone may not satisfy local code. Document the per-project verification process.
4. 🟡 HONBLUE Walltalkers ≥3-yr-experienced installer roster (carryover from B7) — verify roster compliance.
5. 🟡 Direct-application HB Dry Erase Film install workflow — wall prep, dry-only application (wet causes adhesive clouding), flat-surface limitation. Verify install lead has documented protocol.
6. 🟡 Two-part FLEXcon 6180 + DF492211 system install protocol — interior-mounted window install with removable adhesive on the glass side, permanent adhesive between print and mounting film. Two-sided right-read graphic install discipline. Verify install lead has documented protocol.
7. 🟡 Jessup Matador placement discipline — no adhesive; mat held by gauge weight. Verify install lead documents customer-facing placement guidance (high-shear traffic may shift mat; mat is reusable / moveable).

### NEW B8 items for Finishing Operator

1. 🔴 **Heat-set lamination capability inventory** — does HONBLUE have a heated roller laminator capable of 185-215°F activation? Determines SEAL Print Guard family operational viability.
2. 🟡 Standard roller-laminator settings for:
    - 8 mil Drytac Floortex 200 (heavier than typical 3-4 mil laminates)
    - 4 mil Drytac Emerytex
    - 5 mil Legacy Floorguard
    - 10 mil Legacy Polycarb (heavy gauge — pressure adjustment likely)
    - 6 mil SEAL Print Shield Floor Guard PS (textured vinyl, ultra-aggressive adhesive)
    - 5 / 10 mil SEAL Print Shield Polycarbonate
3. 🟡 FLEXcon Two-Part System workflow constraints — NO UV varnish on print side that bonds to mounting film; NO drying powder on conventional offset path. Prepress / press operator training implication.
4. 🟡 Two-pass conventional offset workflow for FLEXcon 6180 — print → rack and dry thoroughly → print → rack and dry thoroughly. Sequencing implication for production scheduling.
5. 🟡 Jessup Matador REVERSE print workflow — print on back; viewing surface is the protected face. White backer (item 6025) eliminates 2nd-pass white ink. Workflow setup discipline.
6. 🟡 Hawaii climate-controlled storage discipline — Legacy Floorguard (1-yr shelf life @ 50-55% RH), HB Dry Erase Film (1-yr @ 50% RH), FLEXcon 6180 base film (6-month @ 50% RH) all require humidity-controlled storage below typical Hawaii ambient.

### NEW B8 items for Sales / Estimating

1. 🟡 Sales conversation script update — floor-graphic warranty path elicitation question for customer intake.
2. 🟡 Dry-erase tier elicitation question for customer intake (promo / laminate / wallcovering).
3. 🟡 Customer-facing care document — dry-erase marker care (permanent markers damage surface) for all dry-erase entries.
4. 🟡 Customer-facing care document — Jessup Matador reusable mat care + placement guidance.
5. 🟡 Customer expectation-setting on Drytac 12-month outdoor floor durability (floor-traffic dependent — heavy traffic compresses the rating).

---

## B7 closures (wallcovering, 2026-05-29)

- 🟢 **`type-ii-vinyl-wallcovering` → `commercial-wallcovering`** — renamed per Henry's pick 3c. "Type II" / CCC-W-408D / WA-101 classification folded as aliases. Weight (13/20/22+ oz/sq yd, equivalent to Type II/III) is body-level variant. DreamScape 20oz IS the canonical Type II at 13 oz/sq yd weight — captured in body, NOT a fork. Confidence 7 → 9 from DreamScape Type II Specification Sheet + DreamScape Architect's Spec + InVinci ING-0009 Shanghai Grass + UltraFlex Wallscapes Application Instructions.
- 🟢 **`non-woven-wallcovering` updated (7 → 9)** — DreamScape Terralon Architect's Specs confirmed as the manufacturer-stated layer. CCC-W-408D Type II PVC-Free certification. ASTM E96 Wet Cup ≥60 perms for mold/mildew. CA IAQ 1350. LEED 4.1 / 4.2 / v4 credits.
- 🟢 **InVinci Shanghai Grass chemistry clarification** — folded on `commercial-wallcovering` (it's Type II vinyl with grasscloth aesthetic, NOT a true textile / natural-fiber product). The `textile-wallcovering` entry covers TRUE natural-fiber and woven textile products. Real grasscloth vs vinyl-look-grasscloth is a meaningful customer-facing distinction (now documented in `textile-wallcovering` confidence_notes).
- 🟢 **`koroseal-walltalkers-wallcovering` NEW (confidence 9)** — Walltalkers Specification October 2020 (Division 09 72 00, 439 lines) + Installation Instructions. 6 sub-product variants documented: Nu-Vu-Rite, Project-Rite, Matte-Rite, Projectable Mag-Rite, Mag-Rite, Mag-Rite 59. **Installer experience requirement: ≥3 years documented experience installing dry-erase wallcovering** per spec §1.4 B.
- 🟢 **`clearshield-wall-armor` NEW (confidence 9)** — ClearShield Wall Armor Product Info 7.6.17. Liquid coating (not film overlaminate). ASTM F793 **Type II Certified Solution** based specifically on HP Latex Gen I/II/III on DreamScape Matte / Suede / KoroGraphics Abaco Beach. **Type II Certification REQUIRES Marabu StarLam 1600R Roll-to-Roll application** — manual / HVLP application doesn't carry the certification.
- 🟢 **`_references/roman-wallcovering-adhesives` NEW (confidence 9)** — Roman PRO-880 / PRO-838 / PRO-999 reference doc. PRO-880 is 0% VOC per EPA Method 24 (LEED claim basis). 6-week cure time for strippable removal. Referenced in DreamScape and UltraFlex Wallscapes install instructions.

---

## B6 closures (banners, 2026-05-29)

- 🟢 **`18oz-blockout-banner` → `blockout-banner`** — renamed per meta-principle (pick 4b). UltraFlex UltraBlockout Pro 15oz + Legacy 2037 Polypropylene 8-mil + Duratex / Greenstar 18oz brand variants all folded as aliases. Weight (15/18 oz scrim vs 8-mil polypropylene) is body-level variant. Confidence 7 → 9 from UltraFlex TDS + Legacy datasheet.
- 🟢 **`13oz-scrim-banner` → `scrim-banner`** — renamed per meta-principle (parallel to 4b). UltraFlex full front-lit catalog folded as aliases: Ultima Pro FL / Ultima Supreme-R FL / Normandy Pro FL / Normandy Eclipse FL / JetFlex FL / ProFlex FL / SuperPrint Smooth / UltraBanner FL / BillBoard Plus Eclipse / SuperPrint Economy FL / SuperPrint Economy Eclipse / Vulite Pro BL. Weight (7/8/10/13/15 oz) is body-level variant. Confidence 7 → 9 from UltraFlex Ultima Pro 13oz TDS + Vulite Pro 15oz TDS + Front-lit Banner catalog.
- 🟢 **`mesh-banner` updated (7 → 9)** — UltraFlex Strip Mesh Pro LTX (9oz / 25% airflow / higher tensile) + Strip Mesh Plus (8oz / 37% airflow / lighter) both documented with full spec tables. UltraMesh Plus added as alias (TDS notes Strip Mesh Plus is spec-equivalent to UltraMesh Plus).
- 🟢 **`arlon-dpf-8000` NEW (full entry from pending stub)** — Arlon DPF 8000 Product Information Bulletin + Avery DPF 8000 PIB. Confidence 9. Avery DPF 8000 folded as alias (Avery PIB references "applied according to Arlon recommendations" — Arlon is the originator). RESOLVES TWO pending stubs (`arlon-dpf-8000` AND `avery-dpf-8000`). 3.5-mil PVC for hard-to-stick / low-energy / masonry surfaces — 7-year general outdoor, 6-MONTH vertical masonry caveat.

---

## B5 closures (foam board family + Falconboard fork + Coroplast rename, 2026-05-29)

- 🟢 **Foam board family entry** — updated from FOME-COR collection brochure, EnCore Extreme White datasheet, FiberMark DuoBoard Eclipse 011 spec. Confidence 7 → 9. Brand aliases on `foam-board`: FOME-COR (+ FOME-COR WITH ENCORE TECHNOLOGY, FOME-COR FOUNDATION variants), EnCore Extreme White, FiberMark DuoBoard / DuoBoard Eclipse, Gator Board, Ultra Board.
- 🟢 **Falconboard FORK** — new `honeycomb-paperboard` entry created from Hexacomb Falconboard Full-Line Brochure. Confidence 9. Variants in body: Falconboard Print, Falconboard Luminous, Falconboard All White. Eco-positioning (SFI sourcing, recyclable, renewable forest resources) documented. Alternative brands as aliases: Xanita, Re-board (Stora Enso), Bencel, Greencore.
- 🟢 **InteFoam folded as alias on `pvc-sheet`** — InteFoam (Inteplast) is marketed as "expanded PVC foam board" but the chemistry is expanded PVC, NOT polystyrene foam. Per meta-principle, folded as alias on `pvc-sheet` (NOT on `foam-board`). UL94 V0/5V/UL48 standards; gauges 1-12.7mm.
- 🟢 **Coroplast → `corrugated-polypropylene`** — entry renamed per meta-principle. Coroplast, Signflute, Cor-X folded as aliases. Pending-stub IDs `cor-x-corrugated-plastic` and `signflute-corrugated-plastic` RESOLVED. Twin-wall polypropylene category now generically named.

---

## B4 closures (rigid signage axis, 2026-05-29)

These items closed by the rigid-substrate spec sheets in HONBLUE's folder. Downstream propagation tasks remain open.

- 🟢 **ACM (`acm-dibond` → `aluminum-composite-material`)** — entry renamed per meta-principle. Folded brand variants (Dibond, E-Panel, MAXmetal, Compbond, Compbond Valuepanel, Compbond X12, Alumalite, ACMlite) as aliases. Phase 1A `e-panel` entry DELETED. Authoritative spec table now in entry: facer thickness per brand (Dibond 0.012" / E-Panel 0.008" / MAXmetal 0.006" / Compbond 0.005-0.012" depending on tier).
- 🟢 **PVC sheet (`pvc-sintra` → `pvc-sheet`)** — entry renamed per meta-principle. Vycom Celtec User Manual (Rev D 2016) now the authoritative source. Brand aliases: Sintra, Celtec (likely HONBLUE-stocked), Komatex, Palight, Versacel. UL 1975 fire-test compliance confirmed. Bend radius, heat-conform dwell, die-cut thickness limits all documented.
- 🟢 **Acrylic sheet** — entry stays at generic `acrylic-sheet`. Plaskolite OPTIX / OPTIX NG, ACRYLITE (Roehm America), Plexiglas, Lucite all folded as aliases. Pending-stub IDs `optix-acrylic`, `acrylite-acrylic`, `lucite-acrylic` RESOLVED (no longer dangling refs; rolled into the generic entry). Full OPTIX NG Non-Glare spec table now in entry (tensile 11030 psi, Rockwell M-95, abrasion change-in-haze data per ASTM D-1044, etc.).
- 🟢 **Polycarbonate** — entry stays at generic `polycarbonate`. Lexan 9034 standard-grade datasheet now operative. Brand aliases: Lexan, Makrolon, Tuffak, Hyzod. Full Lexan 9034 spec table (tensile, Rockwell M70, impact 12-16 ft-lb/in, heat deflection 270-280°F, brittle temperature 211°F). UV-stabilized variants (Margard, XL10) flagged as alternative grades.

---

## B1-B3 closures (resolved by spec-sheet inventory work, 2026-05-29)

These items were OPEN at the start of B1; closed by the actual manufacturer PDFs in HONBLUE's `Material Spec Sheets/` folder. No further SME input needed for the closures themselves; downstream propagation tasks remain open.

- 🟢 **HP Latex model identified: HP Latex L360** (per `Material Spec Sheets/HP Latex L360.pdf`). Component 1 ink set (HP 831/871) of the MCS chain applies per `_references/3m-mcs-hp-latex-components`. **Downstream:** verify ink set actually loaded (HP 831 vs HP 871) — moved to Press Operator queue below.
- 🟢 **Hawaii's MCS geographic zone: Zone 2** (per Feb 2020 MCS-HP Latex Component bulletins). Phase 1A heuristic placed Hawaii in Zone 3 — INCORRECT. Zone 2 warranty periods are longer than Zone 3. **Downstream:** propagate correction across customer-facing collateral — Sales Lead queue below (CRITICAL).
- 🟢 **3M Graphics Warranty Bulletin Release F (September 2016)** confirmed as operative in HONBLUE folder. Newer Revision I (December 2024) flagged in web evidence; obtain from 3M rep at convenience but Release F operative now.
- 🟢 **3M IJ180/180C Product Bulletin Release O (October 2013)** confirmed in HONBLUE folder.
- 🟢 **3M IJ8150 Clear View Product Bulletin Release I (July 2015)** confirmed. **3-vs-7-year durability question resolved: 7-year vertical outdoor unwarranted** per the bulletin.
- 🟢 **3M 8170 Perforated Window Product Bulletin Release A (July 2014)** confirmed. P40 and P50 variants documented.
- 🟢 **3M 3645/3647 joint Product Bulletin Release A (August 2015)** confirmed. **UL ® 4R14** is the correct UL designation (Phase 1A had "UL410" — INCORRECT).
- 🟢 **3M Fasara Glass Finishes TDS Release C (July 2013)** confirmed. **Catalog is 50+ designs** (Phase 1A said 100+ — INCORRECT). Mat Crystal 2 + Milky Crystal are the only exterior-approved variants; not warranted exteriorly.
- 🟢 **3M IJ35C Product Bulletin Release C (April 2013)** confirmed. **IJ35C is 3M Basic Product Warranty ONLY — NOT MCS-eligible. NOT Performance Guarantee.** Phase 1A had listed `3m_mcs` cert on IJ35 entry — CORRECTED. **Downstream:** Sales Lead must correct any sales conversations that pitched IJ35C as MCS-warranted (CRITICAL).
- 🟢 **3M IJ8624 (textured surfaces) classification correction**: Phase 1A inventory tentatively classified as a laminate. Per Product Bulletin IJ8624 Revision E (September 2017), IJ8624 is a **print substrate** (2-mil cast removable graphic film). Carries 3M Basic Product Warranty ONLY.
- 🟢 **3M IJ39 High Tack** confirmed Basic Product Warranty only per Product Bulletin Revision D (June 2015). For MCS coverage on low-energy surfaces, use IJ40C + Primer 94 instead.
- 🟢 **3M 3M Cleaning and Maintenance Instruction Bulletin 6.5 Revision F (November 2019)** present in folder; available as reference for customer-facing care document derivation.
- 🟢 **3M Product Bulletin GP-1 Release M (February 2015)** present in folder; master overlaminate / clear catalog.
- 🟢 **3M MCS-HP Latex Component Bulletins (Feb 2020)** for all three ink families (HP 831/871, HP 881, HP 872/882/886) present in folder; consolidated into `_references/3m-mcs-hp-latex-components`.

---

## Stan (LFG SME — vinyl, wrap, banner substrates; applications)

### Critical

- 🟢 **HP Latex model + ink set + Caldera version** — model L360 confirmed (see B1-B3 closures). Specific HP 831 vs HP 871 ink set loaded remains a press operator question.
- 🔴 **Canon Colorado specific model and ink** (1650? M-series? older?) — MCS eligibility differs by generation. (Source: `workflows/uvgel-print-canon-colorado`)
- 🔴 **HONBLUE Fasara wet-application install capability** — in-house or subcontracted? Affects `window-graphic` Fasara composition. (Source: `substrates/3m-fasara-glass-finishes`, `applications/window-graphic`)
- 🔴 **HONBLUE dye-sub production capability for SEG fabric** — in-house or outsourced? Affects entire `banner-fabric` application. (Source: `substrates/fabric-seg-banner`, `applications/banner-fabric`)
- 🔴 **HONBLUE current 3M MCS manufacturing certification status** — verify current and renewal date. (Source: `_references/3m-mcs-warranty-bulletin`)

### Critical — B1-B3 additions (CORRECTIONS)

- 🔴 **CORRECTION: IJ35C is NOT MCS-eligible.** Any sales conversations or customer-facing collateral that pitched IJ35C as MCS-warranted needs correction. Per 3M Product Bulletin PIJ35C Release C, IJ35C carries 3M Basic Product Warranty only. (Source: `substrates/3m-ij35`)
- 🔴 **CORRECTION: Hawaii is MCS Zone 2, not Zone 3.** Sales has been potentially understating mainland-equivalent warranty in customer conversations. Per Feb 2020 MCS Component bulletins, Zone 3 is reserved for USA "desert south west area only" — all other USA is Zone 2 (longer warranty). (Source: `_references/3m-mcs-hp-latex-components`)

### High

- 🔴 **Substrate stocking confirmations** — which 3M variants does HONBLUE inventory vs. order to job?
  - IJ40 family variants (12+ SKUs in the family; verify which are stocked)
  - Envision LX480mC (specialty or stocked?)
  - IJ180mC-10UR (specialty or stocked?)
  - 3M 8170 perforated (P40 and P50 both, or one?)
  - 3M IJ8150 clear view (stocked or special-order?)
  - 3M 3645 luster floor laminate (stocked or special-order?)
- 🔴 **HONBLUE Caldera profile names per substrate** — currently TBD across all print-substrate combinations
- 🔴 **Banner vendor preference** — primary 13oz scrim supplier, 18oz blockout supplier, mesh banner supplier, SEG fabric supplier
- 🔴 **HONBLUE typical customer segmentation** per application (fleet, wall, window, banner, floor)

### High — B1-B3 additions (new substrate entries — stocking + use case confirmation)

- 🔴 **3M 1080 color wrap film** — which colors / finishes does HONBLUE stock (catalog has 100+ across matte / satin / gloss / carbon fiber / brushed metal)? (Source: `substrates/3m-1080`)
- 🔴 **3M 1080 + 8900 wrap overlaminate stocking** — 8900 is the MCS-matched overlam (entry not yet drafted; verify HONBLUE stocking) (Source: `substrates/3m-1080`)
- 🔴 **3M 680CR engineer-grade reflective vinyl** — stocked colors (11 in catalog) and screen-print capability (in-house or outsource?) (Source: `substrates/3m-680cr`)
- 🔴 **3M 7125 vs 7725 ElectroCut stocking preference** — kraft liner (7125) vs synthetic liner (7725); operational preference TBD (Source: `substrates/3m-7125`, `substrates/3m-7725`)
- 🔴 **3M Envision 48C non-PVC stocking** — which of 4 variants (48-20, 48-20R, 48C-20, 48C-20R)? Also 8048G / 8050M Envision overlaminate stocking (matched MCS pair) (Source: `substrates/3m-ij48c`)
- 🔴 **3M IJ39 High Tack stocking** — specialty product for low-energy surfaces (PE/PP/powder-coat); HONBLUE stocked or special-order? (Source: `substrates/3m-ij39`)
- 🔴 **3M 3635 Light Management Film stocking** — which variants (block-out, diffuser, day/night, LEF 100, dual-colour) does HONBLUE stock for backlit sign work? (Source: `substrates/3m-3635`)
- 🔴 **3M 3662 Scotchprint Pavement Graphics + 3647 overlaminate stocking** — specialty pavement-graphic system; HONBLUE active production or special-order only? (Source: `substrates/3m-3662`, `substrates/3m-3647-matte-floor-laminate`)
- 🔴 **3M IJ8624 textured-surface film** — does HONBLUE have heat-conform application capability and tools for concrete block / brick / stucco / tile work? (Source: `substrates/3m-ij8624`)
- 🔴 **3M Scotchgard 8991 / 8991R / 8993 protection film stocking** — anti-graffiti / anti-vandalism polyester hardcoat overlaminate family; volume / customer base TBD (Source: `substrates/3m-8991-protection-film`)
- 🔴 **3M 8170 P40 vs P50 stocking** — which perforation pattern stocked (or both)? (Source: `substrates/3m-8170-perforated-window`)
- 🔴 **3M IJ8150 stocking** — clear view window film; volume customer? (Source: `substrates/3m-ij8150-clearview`)
- 🔴 **3M Fasara design SKU stocking** — which designs does HONBLUE actively quote vs. order on demand; relationship with Designtex (primary distributor) (Source: `substrates/3m-fasara-glass-finishes`)
- 🔴 **3M DI-NOC pattern catalog** — which DI-NOC pattern series does HONBLUE actively quote; HONBLUE-Designtex relationship status (Source: `substrates/3m-di-noc`)
- 🔴 **3M 8520 matte laminate stocking** — currently in inventory or special-order? (Source: `substrates/3m-8520-laminate`)

### Medium

- 🔴 **HONBLUE field-observed lifespans by substrate and use context** — replaces heuristic-based Hawaii adjustments with actual data across all entries
- 🔴 **HONBLUE substrate shelf-life tracking practices** — particularly cast vinyl (3-year max from manufacture)
- 🔴 **HONBLUE color-management workflow on multi-batch projects** — fleet rollouts across months/years
- 🔴 **HONBLUE outsource partner relationships** — for Fasara install, SEG dye-sub, channel letter fabrication if applicable

---

## Dave (rigid substrates, fabrication, dimensional letter SME)

### High — B7 additions (wallcovering)

- 🔴 **HONBLUE primary commercial vinyl wallcovering supplier** — DreamScape (documented in folder)? Koroseal? Wolf-Gordon? Levey? Multi-source? (Source: `substrates/commercial-wallcovering`)
- 🔴 **HONBLUE DreamScape product family stocking** — DreamScape Vinyl (20oz Type II) / DreamScape Matte / DreamScape Suede / DreamScape Terralon (PVC-free non-woven)? (Source: `substrates/commercial-wallcovering` + `substrates/non-woven-wallcovering`)
- 🔴 **HONBLUE Koroseal Walltalkers stocking and customer base** — presentation-surface dry-erase wallcovering; specialty premium product. Hawaii corporate / education / hospitality conference customer base? (Source: `substrates/koroseal-walltalkers-wallcovering`)
- 🔴 **HONBLUE Walltalkers installer experience compliance** — spec §1.4 B requires installer with ≥3 years documented experience installing dry-erase wallcovering. HONBLUE WIA-aligned installer roster review against this requirement. (Source: `substrates/koroseal-walltalkers-wallcovering`)
- 🔴 **HONBLUE Marabu StarLam 1600R Roll-to-Roll laminator availability** — CRITICAL for ClearShield Wall Armor Type II Certification. Without this equipment, manual / HVLP application = NO Type II certification. (Source: `substrates/clearshield-wall-armor`)
- 🔴 **HONBLUE ClearShield Wall Armor stocking** — specialty liquid coating; volume by customer demand for Type II Certified commercial wall covering protection. (Source: `substrates/clearshield-wall-armor`)
- 🔴 **HONBLUE Roman PRO adhesive stocking** — PRO-880 (Ultra Clear, 0% VOC)? PRO-838? PRO-999? Multi-product? Roman is referenced in DreamScape and UltraFlex Wallscapes install instructions. (Source: `_references/roman-wallcovering-adhesives`)
- 🔴 **HONBLUE Hawaii humidity-adjusted wallcovering install protocol** — Roman drying time varies with temperature/humidity; install conditions per DreamScape Arch Spec require 65°F+ for 4 days before / throughout / 4-7 days after. Hawaii tropical conditions may require protocol adjustment. (Source: `substrates/commercial-wallcovering`, `substrates/non-woven-wallcovering`, `_references/roman-wallcovering-adhesives`)
- 🔴 **HONBLUE textile / true grasscloth supplier relationships** — Phillip Jeffries (premium reference brand) trade-account status. Distinct from InVinci Shanghai Grass (vinyl with grasscloth look). (Source: `substrates/textile-wallcovering`)

### High — B6 additions (banners + DPF 8000)

- 🔴 **HONBLUE primary banner supplier** — UltraFlex (most TDS / catalog data is UltraFlex)? Sun Supply? Grimco? 4 Star? Multiple? (Source: `substrates/scrim-banner`, `substrates/blockout-banner`, `substrates/mesh-banner`)
- 🔴 **HONBLUE scrim banner sub-brand stocking** — which UltraFlex sub-brand does HONBLUE volume? Ultima Pro FL (13oz matte, the workhorse)? Normandy Pro FL (premium 1000x1000 high-tenacity)? JetFlex FL? ProFlex FL (economical)? (Source: `substrates/scrim-banner`)
- 🔴 **HONBLUE blockout banner weight + chemistry stocking** — 15oz UltraBlockout Pro? 18oz Duratex/Greenstar? 8-mil Legacy 2037 polypropylene? Each serves a different use case. (Source: `substrates/blockout-banner`)
- 🔴 **HONBLUE mesh banner stocking** — Strip Mesh Pro LTX (9oz / 25% airflow) vs Strip Mesh Plus (8oz / 37% airflow) — wind-exposure-driven choice. (Source: `substrates/mesh-banner`)
- 🔴 **HONBLUE Vulite Pro backlit banner stocking** — 15oz backlit banner for illuminated indoor / short-term outdoor. (Source: `substrates/scrim-banner` aliases)
- 🔴 **HONBLUE DPF 8000 stocking and customer base** — Arlon DPF 8000 (originator) or Avery DPF 8000 (co-branded)? Customer base for masonry / low-energy / hard-to-stick applications? (Source: `substrates/arlon-dpf-8000`)
- 🔴 **HONBLUE banner finishing capability** — UltraFlex MillerWeldmaster welding equipment referenced; banner finishing (grommets / hemming / pole pockets / RF welding) capability needs documentation. (Source: `substrates/scrim-banner`, `labor/finishing-labor`)

### High — B5 additions (foam board family + honeycomb paperboard + corrugated PP)

- 🔴 **HONBLUE foam-board brand stocking** — FOME-COR? EnCore Extreme White? Gator Board? Both major brands have datasheets in HONBLUE folder. (Source: `substrates/foam-board`)
- 🔴 **HONBLUE FOME-COR specialty-variant stocking** — FOME-COR WITH ENCORE TECHNOLOGY (memory foam — die-cut edges remain open vs pillowing) and FOME-COR FOUNDATION (archival acid-free) are specialty variants for specific use cases. (Source: `substrates/foam-board`)
- 🔴 **HONBLUE FiberMark DuoBoard Eclipse 011 stocking** — cellulose-fiber blockout two-sided POS variant; specialty product. (Source: `substrates/foam-board`)
- 🔴 **HONBLUE Falconboard / honeycomb paperboard stocking and customer base** — eco-positioned alternative; likely premium pricing. Which customers ask for sustainable signage? (Source: `substrates/honeycomb-paperboard`)
- 🔴 **HONBLUE Falconboard variant stocking** — Print, Luminous, All White have different use cases. (Source: `substrates/honeycomb-paperboard`)
- 🔴 **HONBLUE corrugated polypropylene brand and color stocking** — Coroplast / Signflute / Cor-X functionally equivalent; brand choice is distributor-driven. Most-stocked thicknesses (4mm / 6mm / 10mm) and colors (white default; standard color range). (Source: `substrates/corrugated-polypropylene`)
- 🔴 **HONBLUE InteFoam stocking** — Inteplast expanded PVC marketed as "foam board"; folded as alias on `pvc-sheet` per chemistry. Verify whether HONBLUE actually carries InteFoam-branded PVC or stocks only Celtec. (Source: `substrates/pvc-sheet`)

### Critical — B4 additions (rigid substrate stocking + brand confirmation)

- 🔴 **HONBLUE primary ACM brand** — Dibond? E-Panel? MAXmetal? Compbond? All four spec sheets in folder; HONBLUE may stock multiple. Material spec differences: facer thickness 0.005-0.012" range — affects routing/bending/dent-resistance behavior. (Source: `substrates/aluminum-composite-material`)
- 🔴 **HONBLUE-stocked ACM thicknesses** — 2mm / 3mm / 4mm / 6mm? E-Panel offers 6mm; Dibond does not. (Source: `substrates/aluminum-composite-material`)
- 🔴 **HONBLUE FR-core ACM stocking** — Dibond Signage FR / Alumalite FR for fire-rated commercial interior installations. (Source: `substrates/aluminum-composite-material`)
- 🔴 **HONBLUE primary expanded PVC brand** — Celtec (likely per User Manual in folder)? Sintra? Komatex? Palight? (Source: `substrates/pvc-sheet`)
- 🔴 **HONBLUE-stocked PVC thicknesses** — Celtec manual specifies bend technique varies with thickness. Most common signage 3mm and 6mm; outdoor permanent 10mm+. (Source: `substrates/pvc-sheet`)
- 🔴 **HONBLUE PVC fire-rated variant stocking** — Celtec offers fire-rated version (separate Celtec User Manual FIRE document in folder). (Source: `substrates/pvc-sheet`)
- 🔴 **HONBLUE primary acrylic brand** — Plaskolite OPTIX / OPTIX NG? ACRYLITE? Plexiglas? Lucite? Multiple Plaskolite documents in folder including OPTIX NG Non-Glare datasheet AND comprehensive fabrication guide. (Source: `substrates/acrylic-sheet`)
- 🔴 **HONBLUE cast vs extruded acrylic stocking** — critical decision for premium vs cost-efficient signage. Both ACRYLITE and OPTIX available in both. (Source: `substrates/acrylic-sheet`)
- 🔴 **HONBLUE OPTIX NG Non-Glare stocking** — explicitly called out on honblue.com signage page; verify active inventory. (Source: `substrates/acrylic-sheet`)
- 🔴 **HONBLUE polycarbonate stocking** — Lexan 9034 standard-grade datasheet in folder; verify stocking. Is HONBLUE on-demand or inventoried? UV-stabilized Margard / XL10 for outdoor permanent? (Source: `substrates/polycarbonate`)
- 🔴 **HONBLUE acrylic edge-finishing capability** — flame polish, buff polish, machine polish? Critical for premium dimensional letters (cast acrylic). Plaskolite Fabrication Guide covers technique. (Source: `substrates/acrylic-sheet`)
- 🔴 **HONBLUE CNC routing parameters per substrate** — different feeds/speeds for PVC (Celtec) vs ACM (Dibond) vs acrylic (cast vs extruded) vs polycarbonate (PC scratches more readily). (Source: all 4 B4 entries)

### Critical

- 🔴 **HONBLUE channel letter fabrication capability** — in-house can fabrication vs. outsourced? Affects `dimensional-letters` channel letter composition. (Source: `applications/dimensional-letters`)
- 🔴 **HONBLUE ADA fabrication capability** — in-house photopolymer? Raster Braille? Outsourced? Affects entire `ada-signage` application. (Source: `workflows/ada-tactile-fabrication`, `applications/ada-signage`)
- 🔴 **HONBLUE CNC router make/model and tooling library** — affects all dimensional/routing work. (Source: `workflows/cnc-router-fabricate`)
- 🔴 **HONBLUE HP Latex R2000 variant** — original R2000 vs. R2000 Plus; ink set determines MCS eligibility. (Source: `workflows/flatbed-print-hp-r2000`)

### High

- 🔴 **HONBLUE rigid substrate suppliers and brand preferences** — ACM (Dibond? Alumalite?), PVC (Sintra? Komatex?), acrylic (Plexiglas? Optix?)
- 🔴 **HONBLUE rigid substrate stocking pattern** — thicknesses, sheet sizes, core types (PE vs. FR for ACM)
- 🔴 **HONBLUE acrylic edge-polishing capability** — flame polish, buff polish, both?
- 🔴 **HONBLUE laser cut capability if any** — for premium acrylic edge finish
- 🔴 **HONBLUE direct flatbed vs. print-and-mount routing logic** — decision criteria for rigid signage jobs
- 🔴 **HONBLUE V-groove and fold capability for ACM dimensional construction** — equipment and skill

### Medium

- 🔴 **HONBLUE typical job profiles** per rigid substrate (channel letter backs? monument faces? dimensional letters? mounting substrate?)
- 🔴 **HONBLUE CAM software stack** — Vectric VCarve, SAi EnRoute, Aspire, manufacturer-native?
- 🔴 **HONBLUE CNC router operator skill profile and depth of capability**
- 🔴 **HONBLUE rigid substrate edge-finishing standards** (sanded? primed? raw?)
- 🔴 **HONBLUE Hawaii-specific rigid sign lifespan observations** — marine-adjacent, UV fade patterns

---

## Press operator (HP Latex, Canon Colorado, R2000)

### Critical

- 🔴 **Caldera profile names per substrate + mode combination** across all print workflows
- 🔴 **White ink configuration on R2000 and Canon Colorado M-series** — affects clear-substrate compositions (IJ8150 clear view especially)

### Critical — B1-B3 additions

- 🔴 **Specific HP Latex ink set loaded on L360** — HP 831 or HP 871? Both are HP 831/871 family per the MCS-HP Latex 831/871 Component bulletin, but the actual inkjet print head loadout determines per-job behavior. (Source: `_references/3m-mcs-hp-latex-components`, `substrates/3m-ij180cv3`)
- 🔴 **HP Latex L360 outgassing dwell time** before lamination — industry standard is 24h for latex; confirm HONBLUE practice. (Source: `substrates/3m-ij180cv3`, `workflows/latex-print-hp-latex`)
- 🔴 **HP Latex R2000 vs R2000 Plus generation** — Component 3 matrix (HP 872/882/886) applies; verify which generation HONBLUE has loaded. (Source: `_references/3m-mcs-hp-latex-components`, `workflows/flatbed-print-hp-r2000`)

### High

- 🔴 **Print mode selection logic per job type** — when to use Outdoor mode vs. High Quality mode etc.
- 🔴 **Typical throughput per print mode per substrate** — for capacity planning and quoting
- 🔴 **HONBLUE press maintenance cadence** — daily/weekly/monthly maintenance schedule
- 🔴 **Test-pattern standards** — when to test (first run of substrate batch, new profile, color-critical job)

### Medium

- 🔴 **Hawaii shop-humidity effects on cure dwell time** — observed thresholds for adjustment
- 🔴 **Ink batch variation tracking** — color management discipline for multi-batch jobs
- 🔴 **Banner substrate handling on Latex/Colorado** — heavier banner stocks may require different tension/cure

---

## Install lead

### Critical

- 🔴 **HONBLUE current PDAA Master + 3M MCS manufacturing + 3M install certifications** — verify all three current and renewal dates. (Source: `labor/vehicle-wrap-install-full-2-person`, `applications/fleet-wrap`)
- 🔴 **HONBLUE crew structure** — single crew or specialized (vehicle vs. wall/window vs. rigid)?
- 🔴 **HONBLUE ADA install protocol** — particularly the compliance verification documentation at install. (Source: `labor/rigid-sign-install`, `applications/ada-signage`)

### Critical — B1-B3 additions (install-method distinctions per substrate)

- 🔴 **3M IJ8150 (wet-preferred) vs 3M 8170 (dry-only) install discipline** — different technique per window-graphic substrate. Bulletin §1.D for 8170 EXPLICITLY excludes wet application. (Source: `substrates/3m-8170-perforated-window`, `substrates/3m-ij8150-clearview`)
- 🔴 **3M IJ8624 textured-surface heat-conform install training** — Bulletin specifies heat-conform technique with 3M application tools/techniques. HONBLUE crew capability and tool inventory TBD. (Source: `substrates/3m-ij8624`)
- 🔴 **3M Fasara wet-application install certification** — separate workflow from dry-applied vinyl. Is HONBLUE crew Fasara-certified or wet-application trained? (Source: `substrates/3m-fasara-glass-finishes`)
- 🔴 **3M IJ8624 outdoor mold/mildew removal PPE protocol** — bulletin caution per §CAUTION: "graphics installed outdoors can develop mold or mildew on top of or behind the graphic, which may be a health concern for some individuals, especially during graphic removal." Hawaii's humidity makes this a Real Thing. (Source: `substrates/3m-ij8624`)
- 🔴 **3M 3662 Scotchprint Pavement Graphics special-event removal protocol** — parades/marathons MUST be removed before normal traffic resumes per bulletin §Important Note. Customer-facing contractual obligation. (Source: `substrates/3m-3662`)

### High — B1-B3 additions

- 🔴 **3M Light Management Film backlit sign assembly experience** — HONBLUE clearly does backlit (9-story Day/Night Backlit Koi proof point) but specific Light Management stack construction skills TBD. (Source: `substrates/3m-3635`, `products/backlit-signage`)
- 🔴 **3M Hawaii Zone 2 field-life observations** — replace PLACEHOLDER 5-6 year outdoor / 4-5 year fleet estimates in `3m-ij180cv3` and other 3M substrates with actual install-history data. (Source: 14 confidence-9 entries flagged below in punch list)
- 🔴 **3M IJ8150 + 8528 / 8548G horizontal vehicle warranty install** — horizontal vehicle windows require the specific horizontal-warranty overlams (per `_references/3m-mcs-warranty-bulletin` §3.B: 8528, 8548G, 8549L). (Source: `substrates/3m-ij8150-clearview`, `substrates/3m-8170-perforated-window`)
- 🔴 **3M 680CR reflective vinyl screen-print + install** — engineer-grade retroreflective; in-house screen print or outsource? Install on bus / rail / non-DOT signage. (Source: `substrates/3m-680cr`)
- 🔴 **3M 7125/7725 cut-vinyl install + premasking standards** — HONBLUE Zund + premasking tape (SCPM-3, SCPM-44X) preferences. (Source: `substrates/3m-7125`)

### High

- 🔴 **HONBLUE pre-install checklist** for each install type
- 🔴 **HONBLUE customer-facing post-install care document** — what HONBLUE delivers at install handoff
- 🔴 **HONBLUE after-shot documentation standard** — install QC and warranty documentation
- 🔴 **HONBLUE typical install duration data** by vehicle type, wall size, sign type — for accurate quoting
- 🔴 **HONBLUE customer-site access patterns** — common challenges by industry (hospitals, ports, military, hotels)
- 🔴 **HONBLUE high-elevation install partnerships** — scaffold/lift partner for multi-story building wraps
- 🔴 **HONBLUE Hawaii-specific install gotchas** — trade-wind protocols, hurricane preparedness, marine fasteners
- 🔴 **HONBLUE active jobsite install protocols** — GC coordination, safety briefing, work-around scheduling for construction barricade install
- 🔴 **HONBLUE storm-prep / hurricane removal protocols** — for outdoor building wraps, large mesh installations, and construction signage

### Medium

- 🔴 **HONBLUE color-match challenge handling** — multi-batch fleet, multi-location chain rollouts
- 🔴 **HONBLUE install-site documentation** for re-skin and refresh cycles
- 🔴 **HONBLUE dimensional letter install spacing standards** — visual alignment, measurement tools
- 🔴 **HONBLUE rigid sign anchor selection guidance** — substrate-to-anchor compatibility

---

## Dispatch / customer service

### High

- 🔴 **HONBLUE will-call pickup hours and after-hours options** (Source: `fulfillment/will-call-oahu`)
- 🔴 **HONBLUE customer notification process** when work is ready
- 🔴 **HONBLUE packaging standards** for will-call vs. neighbor-island vs. install-delivery
- 🔴 **HONBLUE install vehicle capacity** and configuration (cargo van? box truck?)
- 🔴 **HONBLUE customer-site arrival window communication standard** for install crews
- 🔴 **HONBLUE primary inter-island freight carrier** preferences (Young Brothers default? Aloha Air Cargo for rush?)
- 🔴 **HONBLUE packaging standards** for ocean and air freight by output type
- 🔴 **HONBLUE destination handoff procedure** by neighbor island
- 🔴 **HONBLUE neighbor-island install delivery policy** — crew travel vs. local partner?

### Medium

- 🔴 **HONBLUE pricing approach** for neighbor-island freight (passthrough? markup? bundled?)
- 🔴 **HONBLUE handling for delayed customer pickup** and abandoned work
- 🔴 **HONBLUE transport-mishap customer service approach** (post-handoff incidents)
- 🔴 **HONBLUE typical lead times to each neighbor island** by job type

---

## Finishing operator

### High

- 🔴 **HONBLUE laminator make/model** — affects dwell-time standards and substrate compatibility
- 🔴 **HONBLUE outgassing dwell-time standards** between print and lamination
- 🔴 **HONBLUE post-lamination dwell-time standards** between lamination and install
- 🔴 **HONBLUE laminator settings per overlaminate + base film combination**
- 🔴 **HONBLUE Zund series and equipped modules** — drag knife, EOT, POT, router, etc.
- 🔴 **HONBLUE Zund cut method settings per substrate**
- 🔴 **HONBLUE banner finishing standards** — grommet placement, hemming type, pole pocket fabrication
- 🔴 **HONBLUE mounting equipment and adhesive preferences** for print-to-rigid work

### High — B1-B3 additions (new laminate / chemistry distinctions)

- 🔴 **3M 8520 matte overlaminate lamination settings** — same family as 8518 gloss / 8519 luster; settings should mirror but confirm matte-specific dwell. (Source: `substrates/3m-8520-laminate`)
- 🔴 **3M 8991 / 8991R / 8993 polyester hardcoat lamination** — DIFFERENT chemistry from cast vinyl 8518/8519/8520. Lamination temperature 60-100°F per bulletin; 5-mil applied shrinkage. Verify HONBLUE laminator can handle polyester chemistry vs. cast vinyl. (Source: `substrates/3m-8991-protection-film`)
- 🔴 **3M 3647 matte pavement overlaminate handling** — 19-mil thick (vs. 3645's 8-mil) — laminator dwell / pressure may differ materially. (Source: `substrates/3m-3647-matte-floor-laminate`)
- 🔴 **3M Envision 8048G / 8050M overlaminate stocking** — matched MCS pairing for 3M 48C (non-PVC). Different chemistry from PVC cast overlams. (Source: `substrates/3m-ij48c`)
- 🔴 **3M IJ8624 + Envision 8549L / 8548G overlaminate pairing** — IJ8624 is a textured-surface substrate; recommended overlams are Envision wrap (non-PVC) overlams. Different from standard cast overlam pairing. (Source: `substrates/3m-ij8624`)

### Medium

- 🔴 **HONBLUE finishing role structure** — single operator or team
- 🔴 **HONBLUE QC standards** at each finishing station
- 🔴 **HONBLUE typical finishing throughput** per job type
- 🔴 **HONBLUE work-order verification process** for MCS-warranted assemblies

---

## Prepress lead

### High

- 🔴 **HONBLUE prepress tool stack** — Caldera version, color management suite, proofing system
- 🔴 **HONBLUE color management standard** — G7-aligned? GRACoL? custom?
- 🔴 **HONBLUE customer file intake workflow** and acceptance criteria
- 🔴 **HONBLUE customer-facing proof approval process** — delivery method, change-control

### Medium

- 🔴 **HONBLUE prepress role structure** (single operator? team?)
- 🔴 **HONBLUE prepress skill tiering** for different job types
- 🔴 **HONBLUE customer file requirements document** (file prep guide for customers)

---

## Sales lead / production manager

### Critical — B1-B3 additions (CORRECTIONS to propagate across customer-facing collateral)

- 🔴 **PROPAGATE: Hawaii is MCS Zone 2, not Zone 3** — update all customer-facing warranty quotes / collateral / proposals to use Zone 2 (longer) warranty periods. Phase 1A understatement may have cost competitive deals. (Source: B1-B3 closures section above)
- 🔴 **PROPAGATE: IJ35C is NOT MCS-eligible** — review any active proposals / sales conversations that pitched IJ35C with MCS warranty; correct to Basic Product Warranty disclosure. Most affected use case: barricade work (Skechers Barricade proof point). (Source: `substrates/3m-ij35`)
- 🔴 **PROPAGATE: IJ39 and IJ8624 are also Basic Product Warranty only** — neither carry MCS. IJ39 (high-tack for low-energy surfaces) and IJ8624 (textured surfaces). Verify no MCS misrepresentation in active sales. (Source: `substrates/3m-ij39`, `substrates/3m-ij8624`)
- 🔴 **NEW: 3M 8170 / 8150 glass thermal stress disclosure required** — high-opacity / dark-colored ink on sunlit glass = thermal stress / glass breakage risk per both 8150 and 8170 bulletins. Add to customer-facing window-graphic proposal language and customer-acknowledgment. (Source: `substrates/3m-ij8150-clearview`, `substrates/3m-8170-perforated-window`)
- 🔴 **NEW: 3M 3662 pavement-graphic removal contract clause** — vehicle-roadway special-event applications (parades/marathons) MUST be removed before normal traffic resumes per the bulletin. Customer accepts removal obligation OR HONBLUE provides removal as scoped line item. (Source: `substrates/3m-3662`)

### Critical

- 🔴 **HONBLUE service line capabilities and outsource decisions:**
  - Dye-sub print (SEG fabric) — in-house or outsourced?
  - ADA fabrication — in-house or outsourced?
  - Channel letter fabrication — in-house or outsourced?
  - Decision affects pricing, lead time, and competitive position in those segments

### High

- 🔴 **HONBLUE outsource partner relationships**:
  - SEG dye-sub printers (Indy Imaging? Fabric Sign Guys? other?)
  - SEG frame systems (Orbus? WS Display? Testrite? per vocab)
  - ADA specialty fabricators (if outsourced)
  - Channel letter shops (if outsourced)
  - Mainland concrete/electrical subcontractors for monument and illuminated work
  - High-elevation install partners (scaffolding, lift equipment vendors) for multi-story building wraps
  - Tradeshow venue install partners for inter-island and mainland event installations
- 🔴 **HONBLUE pricing approach per application** — passthrough, markup, volume-discount, bundled
- 🔴 **HONBLUE customer segmentation** — fleet customers, hospitality, healthcare, retail, institutional, construction

### Medium

- 🔴 **HONBLUE upsell patterns** — which applications cross-sell to which
- 🔴 **HONBLUE recurring-revenue programs** — fleet refresh, floor graphic 1-year cycles, banner refresh cycles, multi-phase construction signage refresh
- 🔴 **HONBLUE positioning vs. mainland online competitors** (banner printers, ADA shops, yard sign specialty, tradeshow display vendors)
- 🔴 **HONBLUE Hawaii-specific market intelligence** — seasonality, election cycles, tourism patterns, construction pipeline, local tradeshow venue calendar
- 🔴 **HONBLUE construction industry customer relationships** — recurring contractor accounts, GC partnerships, multi-project pricing
- 🔴 **HONBLUE tradeshow customer segmentation** — Hawaii local tradeshow exhibitors, hospitality industry events, mainland-bound shipments

---

## Vocabulary extensions to consider

Issues flagged across multiple entries that need vocabulary decisions before extensions create silent breaks:

- 🔴 **`substrate_category` enum** — needs `polymer_cast_nonpvc` value for Envision LX480mC class (currently miscoded as `vinyl_cast` for functional grouping). Also needs `non_pvc_polymer` for the 3M 48C class (currently miscoded as `vinyl_calendered`).
- 🔴 **`substrate_category` enum** — needs `film_architectural` value for DI-NOC class (currently miscoded as `film_window`)
- 🔴 **`substrate_category` enum** — needs `acoustic_panel` value for Polysorb (B9 — not yet authored; pre-confirmed in `_batch-playbook.md`)
- 🔴 **`substrate_category` enum** — needs `light_management_film` value for 3M 3635 family (currently miscoded as `film_window`)
- 🔴 **`substrate_category` enum** — needs `retroreflective` value for 3M 680CR (currently miscoded as `vinyl_cast`)
- 🔴 **`machine` enum** — needs `prepress_workstation` or `no_machine` value (prepress workflows currently use placeholder)
- 🔴 **`workflow_category` enum** — needs `wet_apply_install` for Fasara workflow (currently using `mount` as nearest fit)
- 🔴 **`workflow_category` enum** — needs `screen_print` for 3M 680CR / 7125 / 7725 / 3635 (currently flagged as `prepress-file-prep` placeholder; these substrates are screen-print not inkjet)
- 🔴 **`certifications` enum** — needs `g7_certified`, `ul_listed`, `greenguard`, `iso_22196`, `epa_registered`, `facts_certified` (all already in the validator; pending formal addition to `_vocabularies.md`)
- 🔴 **`certifications` enum** — possibly `3m_pcaw` separated from `pdaa_certified` (these merged in 2023 per UASG)

---

## Stale labels / data consistency items

Issues that don't need SME input but need clean-up:

- 🟢 **8519/8518/8520 laminate label correction** — fixed across `substrates/3m-ij180cv3.md` and `_references/3m-mcs-warranty-bulletin.md` (closed in sub-batch 6)
- 🔴 **Confirm bulletin revision letters and dates** with 3M rep for all 3M substrate entries (broad gap from PDF fetch block)

---

## Reference documents to obtain from 3M rep

Per repeated flagging across substrate entries — refreshed after B1-B3 closures:

- 🟢 Current 3M Graphics Warranty Bulletin — **Release F September 2016 confirmed in HONBLUE folder.** Newer Revision I (December 2024) may exist; obtain at convenience.
- 🔴 Current 3M MCS Warranty Matrix — **US-specific Zone 2 (Hawaii) warranty periods** per substrate + ink + overlam combination. Component bulletins in HONBLUE folder give Zone 3 numbers only; obtain US-specific Matrix for exact Zone 2.
- 🟢 Current Product Bulletin IJ180/180C — **Release O October 2013 confirmed in HONBLUE folder.** Newer revision (Revision U March 2020 per web evidence) may exist; obtain at convenience. Core specs unlikely to have moved.
- 🔴 Current Product Bulletin 8518/8519/8520/8914/8915/8528 (Revision D February 2022 per web; HONBLUE folder has 8518 Article Info Letter + 8520 SDS only; full standalone bulletin not in folder)
- 🟢 Current Product Bulletin Series 40C — **Revision D February 2016 confirmed in HONBLUE folder.**
- 🔴 Current Product Bulletin LX480mC/SV480mC (Release A surfaced; newer may exist)
- 🔴 Current Product Bulletin IJ180mC-10UR (revision unknown)
- 🟢 Current Product Bulletin 8170 — **Release A July 2014 confirmed in HONBLUE folder.**
- 🟢 Current Product Bulletin 8150 / IJ8150 — **Release I July 2015 confirmed in HONBLUE folder.** 7-year vertical outdoor (unwarranted) — Phase 1A 3-vs-7 discrepancy RESOLVED.
- 🟢 Current Fasara Product Bulletin — **TDS Release C July 2013 confirmed in HONBLUE folder.** Newer revision may exist; obtain at convenience.
- 🔴 Current Fasara Warranty Document (separate from MCS — not in HONBLUE folder)
- 🟢 Current Product Bulletin 3645/3647 — **Release A August 2015 confirmed in HONBLUE folder.** UL ® 4R14 classification number confirmed.
- 🟢 Confirmation of Hawaii's geographic exposure zone classification — **Zone 2 confirmed.**

### B1-B3 net-new "obtain at convenience" 3M docs

- 🔴 Per-variant Product Bulletins for 3M 3635 Light Management Film series (each of 9 variants has its own bulletin)
- 🔴 Per-variant Product Bulletins for 3M 1080 Wrap Film Series (color-specific bulletins)
- 🔴 US-region Product Bulletin for 3M Envision 48C (HONBLUE folder has the European 3M bulletin — US bulletin may have different warranty matrix entries)
- 🔴 US-region Product Bulletin for 3M 3662-10 Pavement Graphics (HONBLUE folder has UK 2007 release; US bulletin may have updated specs)
- 🔴 3M DI-NOC current Product Bulletin (HONBLUE folder has 2013 marketing brochure only; per-pattern series bulletins have detailed specs)
- 🔴 3M 200MP Adhesive Technical Datasheet (HONBLUE folder has marketing brochure only — for spec-level depth on mounting adhesive)
- 🔴 3M Instruction Bulletin 5.37 — comprehensive wall-graphics film selection and application (referenced from IJ180Cv3 bulletin)
- 🔴 3M Performance Guarantee Matrix — for 3M Performance Guarantee tier compositions (separate from MCS Warranty Matrix)

---

## Reference documents worth drafting for the KB

- 🔴 **ADA Standards summary reference entry** (similar to `3m-mcs-warranty-bulletin`) — federal ADA Standards for Accessible Design, signage sections (28 CFR Part 36 + ADA Standards Chapter 7); referenced in `ada-signage` application

---

## Sub-batch 17 additions (install differentiation + wayfinding/POS/magnetic/press operator/wallcovering substrates)

### Install lead — install dimension verification

- 🔴 **HONBLUE wallcovering install crew structure** — separate from vinyl wall install crew, or same crew with different skill set? (Source: `labor/wallcovering-install`)
- 🔴 **HONBLUE WIA-certified installer count** — actual head count of WIA-trained or certified installers (Source: `labor/wallcovering-install`)
- 🔴 **HONBLUE neighbor-island install travel capability per install type** — vinyl crew? rigid crew? wallcovering crew? (Source: install labor entries with `travel_capability` field)
- 🔴 **HONBLUE security-cleared installer roster** — Pearl Harbor, HNL airport, secure facilities; verify which crew members are cleared (Source: install labor entries with `security_clearance` field)
- 🔴 **HONBLUE healthcare wallcovering install protocols** — infection-control during install, after-hours scheduling, clean-room procedures (Source: `substrates/antimicrobial-wallcovering`)
- 🔴 **HONBLUE wallcovering paste system preferences and supplier** (Source: `labor/wallcovering-install`)
- 🔴 **HONBLUE wallcovering removal as a separate service** — offered or not? (Source: `labor/wallcovering-install`)

### Press operator — role definition

- 🔴 **HONBLUE press operator count and shift coverage** (Source: `labor/press-operator-labor`)
- 🔴 **HONBLUE operator cross-training across presses** — all operators handle HP Latex + Canon Colorado + R2000? or specialized per press? (Source: `labor/press-operator-labor`)
- 🔴 **HONBLUE operator skill tiering** — entry / standard / lead / specialist (Source: `labor/press-operator-labor`)
- 🔴 **HONBLUE white-ink operator capability** — which operators can run white-ink mode (Source: `labor/press-operator-labor`)
- 🔴 **HONBLUE Caldera profile library ownership and update process** (Source: `labor/press-operator-labor`)

### Stan + sales lead — Vista System Partner

- 🔴 **HONBLUE Vista System Partner status** — tier, scope, training, products covered (Source: `applications/wayfinding-system`)
- 🔴 **HONBLUE Vista System product depth** — which Vista product families HONBLUE actively quotes (modular frames, ADA, slide-in, premium architectural)
- 🔴 **HONBLUE wayfinding project pipeline** — healthcare? hospitality? commercial TI? mix?
- 🔴 **HONBLUE wayfinding project lead time standards** (Source: `applications/wayfinding-system`)

### Stan + sales lead — B2B POS / menu signage

- 🔴 **HONBLUE Hyble Menumaker pipeline integration depth** — artwork-receive API, SKU catalog, automated routing (Source: `applications/pos-menu-signage`)
- 🔴 **HONBLUE Southern Glazers (and other liquor distributor) recurring program scope** — SKUs, cadence, account list (Source: `applications/pos-menu-signage`)
- 🔴 **HONBLUE multi-location ship-direct fulfillment standards** — typical ship-to count per order, carrier preferences (Source: `applications/pos-menu-signage`)
- 🔴 **HONBLUE per-account kitting capability and labor profile** (Source: `applications/pos-menu-signage`)
- 🔴 **HONBLUE QSR menu board capability** — translite menu boards, drive-thru menu boards, menu rail inserts (Source: `applications/pos-menu-signage`)

### Stan — wallcovering substrate sourcing

- 🔴 **HONBLUE primary Type II vinyl wallcovering supplier(s)** — Koroseal, Wolf-Gordon, Levey, multi-source? (Source: `substrates/type-ii-vinyl-wallcovering`)
- 🔴 **HONBLUE custom-print-on-Type-II capability** — HP Latex-compatible Type II products in Caldera profile library (Source: `substrates/type-ii-vinyl-wallcovering`)
- 🔴 **HONBLUE primary non-woven wallcovering supplier (HP PVC-free?)** — for custom-print B2B wallpaper work (Source: `substrates/non-woven-wallcovering`)
- 🔴 **HONBLUE peel-and-stick media (Photo Tex?)** — primary product and Caldera profile (Source: `substrates/peel-and-stick-wallcovering`)
- 🔴 **HONBLUE trade-account status with Phillip Jeffries and other premium textile brands** (Source: `substrates/textile-wallcovering`)
- 🔴 **HONBLUE primary antimicrobial wallcovering supplier(s)** — Koroseal Sym-Tex? Wolf-Gordon? Levey BioPruf? (Source: `substrates/antimicrobial-wallcovering`)
- 🔴 **HONBLUE healthcare facility relationships** — Queens, Kaiser, Straub, Kapiolani, etc. (Source: `substrates/antimicrobial-wallcovering`)

### Stan + Dave — magnetic substrate

- 🔴 **HONBLUE primary magnetic sheet supplier and stocked grades** (Magnets4Less confirmed; verify others) (Source: `substrates/magnetic-sheet`)
- 🔴 **HONBLUE direct-print capability on magnetic substrate vs. print-and-mount workflow** (Source: `substrates/magnetic-sheet`)
- 🔴 **HONBLUE magnetic-receptive paper sourcing** for menu board reverse case (Source: `substrates/magnetic-sheet`)
- 🔴 **HONBLUE typical magnetic project profile** — vehicle? T3VersaFrame? menu boards? (Source: `substrates/magnetic-sheet`)

### Vocabulary extensions to consider (sub-batch 17)

- 🔴 **`substrate_category` enum** — needs `wallcovering` value; possibly `magnetic` value (currently both forced into `adhesive`)
- 🔴 **`install_type` enum** — added in sub-batch 17 (vinyl, mechanical, electrical, wallcovering, hybrid); verify SME endorsement
- 🔴 **`install_complexity` / `travel_capability` / `security_clearance` enums** — added in sub-batch 17; verify SME endorsement and rosters

---

## How this log gets updated

- When a new entry is drafted, any SME questions it flags get added to this log
- When an SME answers a question, mark 🟢 closed and reference the entry where the answer landed (typically the `honblue_standard` section of the relevant entry)
- New items appear at the top of each SME section so the most recent gaps are visible
- **B1-B3 closure / new-item summary** appears at the top of the log for visibility

---

## B1-B3 priority SME review punch list

**28 entries** are at confidence ≥8 with status `draft` — they have authoritative manufacturer-source content but await the `honblue_standard` SME layer (stocking, field lifespans, Caldera profiles, gotchas). These are the candidates Stan / Dave / install lead / press operator can review NOW in parallel without waiting for B4-B10:

### From B1 (3M vinyl + MCS docs)

| Entry | Owner(s) | Headline SME ask |
|---|---|---|
| `3m-ij180cv3` | Stan + install lead + press operator | HONBLUE field-observed lifespans; Caldera profile names; ink set on L360 |
| `3m-ij40` | Stan + press operator | Stocked variants; HONBLUE Caldera profiles |
| `3m-ij35` | Stan + sales lead | **CRITICAL: correct any MCS sales positioning** |
| `3m-1080` | Stan | Colors / finishes stocked; 8900 overlam stocking |
| `3m-680cr` | Stan + install lead | Screen-print capability; stocked colors |
| `3m-7125`, `3m-7725` | Stan + finishing operator | 7125 vs 7725 preference; Zund profiles |
| `3m-3635` | Stan + Dave (Light Management for backlit) | Stocked variants; channel letter stack patterns |
| `3m-3662` | Stan + install lead + sales lead | Screen-print capability; pavement-graphic customer base; T&C removal clause |
| `_references/3m-mcs-warranty-bulletin` | Sales lead | **Hawaii Zone 2 propagation** |
| `_references/3m-mcs-hp-latex-components` | Press operator | Specific HP 831 vs 871 ink set on L360 |
| `_references/3m-ib-6-5-cleaning-maintenance` | Install lead | Derive HONBLUE customer-care document |

### From B2 (3M laminates)

| Entry | Owner(s) | Headline SME ask |
|---|---|---|
| `3m-3645-floor-laminate` | Stan + install lead | Hawaii indoor-floor service life; stocking |
| `3m-3647-matte-floor-laminate` | Stan + install lead | Pavement-graphic operational profile; HONBLUE stocking |
| `3m-8518-laminate` | Stan + finishing operator | Stocking; lamination settings |
| `3m-8520-laminate` | Stan + finishing operator | Stocking; matte-specific lamination settings |
| `3m-ij8624` | Stan + install lead + sales lead | Heat-conform install capability; Hawaii mold/mildew protocol; Basic Warranty disclosure |
| `3m-8991-protection-film` | Stan + finishing operator + sales lead | Polyester hardcoat lamination chemistry; Hawaii public-facing vandalism use cases |
| `_references/3m-laminates-overview` (GP-1) | Stan + finishing operator | HONBLUE overlaminate inventory subset |

### From B3 (3M window films + DI-NOC + Fasara)

| Entry | Owner(s) | Headline SME ask |
|---|---|---|
| `3m-8170-perforated-window` | Stan + install lead | P40 vs P50 stocking; dry-only install discipline |
| `3m-ij8150-clearview` | Stan + install lead | Stocking; wet-application install procedure; 7-year mainland warranty |
| `3m-fasara-glass-finishes` | Stan + install lead | Catalog SKU stocking; Designtex relationship; Fasara wet-application install |
| `3m-di-noc` | Stan + install lead | Pattern catalog; Designtex relationship; heat-assist install |

**Recommended SME review approach:** Stan can work through his column independently; Dave's items are mostly fabrication-side (less affected by B1-B3 which is vinyl-side). Install lead has the cross-cutting items that touch every batch. Sales lead has the most time-sensitive items (Hawaii Zone 2 + IJ35C correction).

---

Last updated: 2026-05-29 (B1-B7 complete — 41 entries from spec sheets; B7 wallcovering — commercial vinyl rename + Walltalkers + ClearShield + Roman adhesives reference; SME items propagated; closures marked).
