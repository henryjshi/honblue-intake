# HONBLUE Knowledge Base

Internal reference for HONBLUE production. The source of truth for what we make, how we make it, and what works in Hawaii conditions.

**Current scope: LFG division.** Schema supports all 8 divisions via the `division` field (`lfg`, `reprographics`, `digital_print`, `offset_print`, `promotional_items`, `rentals`, `managed_print_services`, `direct_mail`). All 145 entries currently flagged `division: lfg`; reprographics is the next-most-ready expansion lever.

## What this is

A structured, ops-first reference organized along three axes that the eventual intake assistant, estimator, and chatbot all consume:

- **Industries** — who the buyer is (9 ICP-aligned segments)
- **Products** — what they buy (single-form-factor outputs with known composition)
- **Use cases** — the buying occasion (projects, programs, events, cycles that bundle multiple products)

Underneath products sit the atomic units: **substrates**, **workflows**, **labor**, and **fulfillment**.

This is the **parts bin**. SKUs and quotes get composed from it later. Collateral, SOPs, and an eventual chatbot/FAQ all derive from it.

## What this is NOT

- Not a SKU catalog (that lives in Supabase eventually)
- Not a price list (price bands appear as reference, not authoritative pricing)
- Not customer-facing (this is internal; collateral is derived, not written here)
- Not authoritative until SME-reviewed (see `source_type` discipline below)

## Tech-team reference

The formal schema contract for downstream consumers (intake UI, estimator, chatbot) lives in `_schema.md`. That file is the authoritative reference for: field shapes per entry type, cross-reference rules, naming conventions, enum sources, what's NOT in the schema, and versioning policy. Schema version 1.0 as of sub-batch 20.

## Structure

Three axis folders plus four atomic folders:

```
lfg-kb/
├── industries/      # WHO buys (9 ICP segments; AEC, hospitality, healthcare, etc.)
├── products/        # WHAT they buy (single-form-factor outputs: fleet wrap, wall graphic, ADA, etc.)
├── use-cases/       # The BUYING OCCASION (sales-center buildout, donor wall, event backdrop, etc.)
├── substrates/      # Materials we print on or assemble with
├── workflows/       # Production steps (print, finish, cut, fabricate, mount)
├── labor/           # Human work (file prep, install, finishing labor)
└── fulfillment/     # How finished work gets to the customer
```

**Three axes (the consumer-facing layer):**

- **Industries** describe the buyer's segment with ICP-aligned operational context (decision-makers, trigger moments, typical use cases and products, gotchas, pricing program fit)
- **Products** are the SKU-able outputs with a known composition of substrate + workflow + labor + fulfillment
- **Use cases** are the buying occasions that bundle multiple products (a sales center buildout = wall graphics + dimensional letters + window graphics + ...)

**Four atomic folders (the building blocks under products):**

- **Substrates / workflows / labor / fulfillment** are the components that products compose from. Estimating, SKU-ification, and capacity planning operate at this layer.

Cross-references between axes are explicit ID lists. Products tag their `typical_industries:` and `appears_in_use_cases:`. Use cases tag their `typical_industries:` and `typical_products:`. Industries derive their typical product mix and use cases from the entries that reference them.

## How entries work

Every entry is a single Markdown file with two parts:

1. **YAML frontmatter** at the top: structured, queryable fields (machine readable)
2. **Markdown body** below: prose detail (human + AI readable)

Filename = the `id` field, lowercase, hyphenated, `.md` extension.

Example: `substrates/3m-ij180cv3.md` has `id: 3m-ij180cv3` in its frontmatter.

## Two-level taxonomies on products and use cases

Products and use cases each carry a parent + subtype structure:

```yaml
# product entry
product_type:
  parent: rigid_signs
  subtype: yard_sign

# use case entry
use_case_type:
  parent: recognition_honors
  subtype: donor_recognition_wall
  subtype_variant: optional_l3_variant   # optional L3
```

For products, the 13 L1 parents (`banners`, `rigid_signs`, `dimensional_signs`, `illuminated_signs`, `ada_and_wayfinding`, `vehicle_graphics`, `wall_graphics_and_coverings`, `window_graphics`, `floor_graphics`, `stickers_and_labels`, `tradeshow_and_event`, `pop_and_retail`, `services`) mirror how customers shop in print/sign ecommerce catalogs. For use cases, the 7 L1 parents are intended to be near-MECE (`new_build_projects`, `refresh_rebrand_programs`, `promotional_cycles`, `recognition_honors`, `compliance_regulatory`, `specialty_events`, `multi_location_rollouts`); use cases that feel like they want two parents typically should be two use cases. See `_vocabularies.md` for full taxonomies and `_schema.md` for the formal field shapes.

Industries are a flat single-level vocab (one entry per ICP).

## Master / specialization pattern (products)

Within each product L1 parent, entries fall into three roles:

- **Master product** (`master_product: true`) — substrate-and-workflow-centered entry that handles "any X printed and cut" intake (example: `rigid-board-print` is the master under `rigid_signs`, handles direct-print-on-rigid intake regardless of substrate).
- **Specialization** (`specialization_of: <master-id>`) — use-case-tuned product that inherits its master's atomic composition but layers specific buyer / use-case / fabrication detail (example: `yard-sign` specializes from `rigid-board-print` with Coroplast default + H-wire stake).
- **Standalone** (neither flag set) — single product with its own composition; most products fall here.

This pattern lets intake route either way: customer says "print on PVC" → master entry. Customer says "I need a yard sign" → specialization entry. Specializations inherit master defaults; the specialization layer captures only what's specialization-specific.

## Services as a first-class L1

The 13th product L1, `services`, covers customer-facing services that compose labor + fulfillment without producing a substrate-based deliverable. Seven L2 subgroups: `finishing_services` (lamination, contour cut, mounting), `install_services` (install-only, removal), `delivery_services` (delivery as a sellable scope), `design_services` (logo, brand, sign-system planning, layout), `rental_programs` (tradeshow / event hardware rental), `consultation_services` (permitting, ADA review, substrate spec), `maintenance_programs`.

Services products use the same schema as production products — they just typically have empty `substrates:` in their compositions because the deliverable is labor + fulfillment, not a substrate-based output.

## Source provenance — the critical discipline

Every entry has a `source_type` field. This is the single most important convention in the KB. It tells the reader where the content came from:

- `manufacturer_stated` — directly from manufacturer datasheet, warranty doc, or technical bulletin
- `industry_standard` — generally accepted LFG industry practice, taught in certification programs, documented in trade publications (PRINTING United Alliance, PDAA, 3M certification materials)
- `honblue_standard` — HONBLUE's internal practice, settings, expectations, or field-verified observations. **This is the layer that makes the KB defensible and proprietary.**

**Why this matters:** the first pass of every entry is built from manufacturer and industry sources (the easy, fast layer). The HONBLUE field reality (the hard, irreplaceable layer) gets added in SME review. Without `source_type`, those layers blur and confidently-wrong content reads like floor truth. With it, you always know what's claim vs. what's verified.

Mark each major content section with `[manufacturer_stated]`, `[industry_standard]`, or `[honblue_standard]` so the source is visible at the section level, not just the entry level.

## Cross-references

Entries reference each other by `id`. References live in YAML.

Example — a workflow entry referencing a substrate:
```yaml
runs_substrates:
  - 3m-ij180cv3
  - 3m-8519-laminate
```

Always reference by id, never by display name. Display names can change; ids are stable.

## Status field

Every entry has a `status:` field with one of three values:

- `draft` — written from manufacturer/industry sources, not yet reviewed by SME
- `sme-reviewed` — reviewed by Stan, Dave, install lead, or relevant SME, with HONBLUE-standard content added
- `verified` — sme-reviewed and validated against at least one real job

The build-then-review approach: first pass produces `draft` entries with manufacturer/industry sourcing. SME review promotes to `sme-reviewed` by adding the `honblue_standard` layer. Verification happens against real jobs over time.

## How to add or edit an entry

1. Copy the appropriate template from `_templates/`
2. Fill in YAML fields — required fields are marked with ★ in the template
3. Write the prose body, marking each section with its `source_type`
4. Set `status: draft`, fill `last_verified` with today's date and your name
5. Save in the appropriate folder with filename matching the `id` field

## Controlled vocabularies

Several YAML fields require values from a fixed list. See `_vocabularies.md` for the full set. The current enums are:

- `application_type` — parent + subtype (two-level taxonomy)
- `use_context` — fixed list of buyer situations
- `machine` — fixed list of HONBLUE equipment
- `workflow_category` — fixed list of process types
- `environment` — indoor / outdoor / fleet / marine_adjacent
- `durability_class` — HONBLUE field expectation in Hawaii conditions
- `complexity` — standard / custom / high-touch
- `status` — draft / sme-reviewed / verified
- `source_type` — manufacturer_stated / industry_standard / honblue_standard
- `certifications` — fixed list of relevant industry certifications

Do not invent new values for these fields. If a real-world entry doesn't fit, raise it and we extend the vocabulary deliberately.

## Phase 1 target — the 10 applications

Phase 1 targets 10 applications across 6 parent categories, expected ~30-40 component entries total:

| Parent category | Subtype/application |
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

## Order to populate

Build in this order so cross-references resolve:

1. Substrates (no dependencies) — primary source: manufacturer datasheets
2. Workflows (reference substrates) — primary source: equipment manuals + industry-standard practice
3. Labor (no dependencies) — primary source: industry-standard practice
4. Fulfillment (no dependencies) — primary source: HONBLUE current practice + carrier docs
5. Applications (reference all four above) — primary source: industry-standard composition logic

## The two-phase build approach

**Phase 1A — Self-driven first pass (Henry + reference materials).** Build entries from manufacturer datasheets, equipment manuals, and industry-standard practice. Mark everything as `source_type: manufacturer_stated` or `industry_standard`. Status stays `draft`. No SME calendar dependency.

**Phase 1B — SME refinement (Stan, Dave, install lead).** Reviewers add the `honblue_standard` layer: actual press settings, real field lifespans, install gotchas, failure modes we've seen. Reviewing is fast; authoring from scratch is slow. SMEs react to drafts in much less time than they'd take to dictate from blank.

This sequencing converts the bottleneck from SME calendar (slow, gated) to Henry's authoring time (self-controlled) plus SME review (fast). It also gives SMEs something concrete to react to, which produces sharper feedback than open interviews.

## Future migration

This entire structure is designed to migrate cleanly into Supabase later. Each folder becomes a table. YAML fields become columns. The Markdown body becomes a long-text field. Cross-references become foreign keys. The two-level application taxonomy maps to a parent/subtype column pair or a category lookup table. Send the tech team this README when they're past their current sprint; the ingestion path is obviou