# Phase 1 Build Guide

How to populate the KB without waiting on Stan or Dave.

## The approach

Phase 1 is split into two sub-phases that decouple authoring from review:

**Phase 1A — Self-driven first pass.** Henry (with Claude) builds entries from manufacturer datasheets, equipment manuals, and industry-standard practice. Every entry is `status: draft` with `source_type` clearly marking what's manufacturer-stated vs. industry-standard. The `honblue_standard` layer is left as placeholders for SME review.

**Phase 1B — SME refinement.** Stan, Dave, install lead, press operator, and dispatch review the drafts and add the `honblue_standard` layer. Reviewing drafts is fast; authoring from blank is slow. The asymmetry is the whole point of the approach.

This converts the bottleneck from "Stan's calendar" to "Henry's authoring time + asynchronous SME review."

## The Phase 1 target

10 applications across 6 parent categories, roughly 30-40 component entries total:

| Parent category | Subtype |
|---|---|
| `wraps_and_vehicle_graphics` | Fleet wrap |
| `wall_and_window_graphics` | Wall graphic |
| `wall_and_window_graphics` | Window graphic |
| `floor_graphics` | Floor graphic |
| `banners` | Banner (vinyl/fabric) |
| `signage` | Rigid signage (flat) |
| `signage` | Dimensional letters / routed signage |
| `signage` | ADA signage |
| `tradeshow_and_event` | Tradeshow display |
| `building_and_construction` | Building wrap / barricade |

## Phase 1A — building from sources

### Source hierarchy

When drafting an entry, use sources in this order:

1. **Manufacturer documentation** for the specific product or equipment — datasheets, technical bulletins, warranty documents. Highest authority for spec. Tag this content `[manufacturer_stated]`.

2. **Industry-standard references** — PRINTING United Alliance technical guides, 3M MCS warranty program documentation, PDAA installer curriculum, ASI / Big Picture trade publication consensus. Authoritative for general practice. Tag this content `[industry_standard]`.

3. **Industry-standard Hawaii-environment heuristics** for the `honblue_standard` placeholders — apply the general "drop one tier for Hawaii UV + humidity + salt" adjustment as a starting point. Mark clearly that these are first-pass estimates pending SME review.

4. **Never invent the `honblue_standard` layer.** If something requires HONBLUE-specific knowledge (actual press settings, specific failure cases we've seen, our customer-facing care doc), leave a placeholder. Inventing this layer is worse than leaving it blank — it creates confidently-wrong content that reads like floor truth.

### Build sequence

Build in this order so cross-references resolve:

**1. Substrates (8-12 entries)**

Primary source: manufacturer datasheets.

Phase 1 substrate list (rough):
- `3m-ij180cv3` — cast vinyl, fleet/outdoor
- `3m-8519-laminate` — gloss overlaminate
- `3m-180mc` — wrap film alternative (if used)
- `3m-1080-series` — for spot graphics and decals (if used)
- `13oz-scrim-banner` — standard outdoor banner
- `mesh-banner` — high-wind exterior
- `fabric-banner-seg` — SEG-framed fabric
- `perforated-window-vinyl` — see-through window film
- `floor-graphic-film` — anti-slip rated floor
- `wall-vinyl` — repositionable wall graphic film
- `acm-substrate` — aluminum composite material for rigid signage
- `pvc-substrate` — PVC sheet for rigid signage
- `coroplast` — corrugated plastic for barricades and short-term
- `acrylic-substrate` — for backlit and premium signage
- `dimensional-letter-blank-pvc` / `dimensional-letter-blank-acrylic` / `dimensional-letter-blank-metal` — fabrication blanks
- `3m-primer-94` — surface preparation primer

Trim this list to actual HONBLUE inventory when drafting. Where a substrate isn't currently stocked, defer it.

**2. Workflows (6-10 entries)**

Primary source: equipment manuals + industry-standard practice.

Phase 1 workflow list:
- `prepress-file-prep` — file intake and color management
- `latex-print-hp-latex` — primary roll-to-roll print
- `uvgel-print-canon-colorado` — alternative roll-to-roll print
- `flatbed-print-hp-r2000` — rigid substrate print
- `laminate-roll-overlaminate` — overlaminate application
- `zund-contour-cut` — flexible material cutting
- `cnc-router-fabricate` — dimensional letters and routed signs
- `mount-rigid-to-substrate` — print-to-rigid mounting
- `sign-assembly` — multi-piece sign construction
- `ada-tactile-fabrication` — Grade 2 Braille and tactile element production

**3. Labor (6-8 entries)**

Primary source: industry-standard installer curriculum (3M PCAW, PDAA, UASG).

Phase 1 labor list:
- `prepress-labor` — file prep human work
- `press-operator-labor` — operating presses
- `finishing-labor` — laminating, cutting, finishing in-shop
- `vehicle-wrap-install-full-2-person` — full vehicle install
- `wall-graphic-install` — wall and floor-to-ceiling install
- `rigid-sign-install` — flat signage mounting
- `dimensional-letter-install` — dimensional letter mounting
- `ada-signage-install` — ADA-specific install with compliance verification
- `tradeshow-install-or-onsite` — event venue install

**4. Fulfillment (4-6 entries)**

Primary source: HONBLUE current practice + Hawaii carrier documentation.

Phase 1 fulfillment list:
- `will-call-oahu` — customer pickup
- `local-fulfillment-oahu` — HONBLUE-driven delivery, no install
- `install-fulfillment-oahu` — bundled with install
- `neighbor-island-freight` — Maui, Big Island, Kauai
- `mainland-freight` — outbound to mainland (rare but worth modeling)

**5. Applications (10 entries)**

Primary source: industry-standard composition logic + the substrate/workflow/labor/fulfillment entries already built.

Each application entry references components that already exist. If a composition needs a substrate or workflow that isn't yet drafted, draft it first.

### Roughly how long this takes

Henry + me, working sessions of ~1-2 hours each:

- Substrates batch: 3-4 sessions
- Workflows batch: 2-3 sessions
- Labor batch: 2 sessions
- Fulfillment batch: 1 session
- Applications batch: 3-4 sessions

Total Phase 1A authoring: ~12-15 sessions over ~3-6 weeks depending on cadence. No SME calendar dependency.

## Phase 1B — SME refinement

Once Phase 1A is complete, you have ~30-40 draft entries ready for SME review.

### Reviewer assignments

Reviewers should be assigned per entry, not per session. The KB is the bottleneck-aware pull system; SMEs pull entries when they have 20 minutes free, not when you've booked a 90-minute meeting.

Suggested ownership:

| Entry domain | Primary reviewer |
|---|---|
| Vinyl, wrap, banner substrates | Stan |
| Rigid, fabrication substrates | Dave |
| Print workflows | Press operator |
| Fabrication workflows | Dave |
| Install labor | Install lead |
| Vehicle install labor specifically | Vehicle install lead |
| Fulfillment | Dispatch |
| Application compositions | Stan + Dave collaboratively, you mediating |

### What reviewers do

A reviewer's job is **not** to rewrite the entry. It's to:

1. Read the manufacturer-stated and industry-standard content for correctness (challenge any errors)
2. Replace `honblue_standard` placeholders with actual content where they have knowledge
3. Add failure modes or gotchas missing from the industry-standard list
4. Flag any controlled-vocabulary gaps (a substrate we use that doesn't fit existing categories, etc.)

Promote `status: draft` to `status: sme-reviewed` once the SME has been through the entry and added their layer.

### Review cadence

Async, on the SME's timeline. A weekly check-in (15 min) with each SME to triage pending entries works well. No marathon sessions required.

### What "done with Phase 1" looks like

- All 10 applications have entries with at least one typical composition
- All component entries referenced by those compositions exist as drafts
- At least the top 5 most-frequently-referenced components (cast vinyl, primary laminate, primary print workflow, primary install labor, primary fulfillment) are `sme-reviewed`
- The fleet-wrap example continues to work as a through-line — traceable from application down through all component refs

## Two things that kill productivity

**1. Trying to make Phase 1A perfect.** First pass is supposed to be incomplete in the `honblue_standard` layer. That's the design. Don't fill placeholders with guesses — leave them visible so SMEs know what's needed.

**2. Letting Phase 1A drag on without launching Phase 1B.** Don't wait for all 30-40 entries to be drafted before starting SME review. As soon as the first batch of substrates is drafted, send them to Stan for review. Parallelize.

## When you're done with Phase 1

You have a structured, cross-referenced, ops-first knowledge base covering the top 10 LFG applications, with manufacturer/industry sources clearly distinguished from HONBLUE-specific knowledge, and a clear path for SMEs to incrementally upgrade entries as they have time.

From there, Phase 2 begins: rendering outputs. First sales collateral piece, first SOP, first FAQ batch. All derived from the sa