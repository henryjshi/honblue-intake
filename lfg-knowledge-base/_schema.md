# HONBLUE KB — Schema Reference

**Audience:** tech team building the sales intake UI, estimating engine, and other downstream consumers of the KB.

**Purpose:** authoritative contract for what fields exist on each entry type, what's required vs. optional, what types they are, and how cross-references work. The KB content can evolve; this schema contract evolves more slowly.

**Schema version:** `1.0` (sub-batch 20, 2026-05-28). Breaking schema changes increment the major version. Field additions increment minor. Bug-level edits are unversioned.

---

## Entry types

Seven entry-type folders. Each entry is a single Markdown file with YAML frontmatter + Markdown body. The body is human-readable detail; the frontmatter is what tooling reads.

```
substrates/    — atomic: materials we print on or assemble with
workflows/     — atomic: production steps (prepress, print, finish, cut, fabricate, mount)
labor/         — atomic: human work types (prepress, press operator, finishing, install, design)
fulfillment/   — atomic: handoff modes (will-call, install delivery, neighbor-island freight)
products/      — three-axis: SKU-able outputs with composition (substrate + workflow + labor + fulfillment)
industries/    — three-axis: ICP-aligned segments (the buyer's segment, 9 entries)
use-cases/     — three-axis: buying occasions that bundle multiple products
_references/   — reference documents (3M MCS warranty bulletin, etc.)
_templates/    — entry templates (one per type)
```

Folder names are stable across schema versions. Adding a new entry-type folder is a major version bump.

---

## Field conventions

### Naming

- **File IDs and entry IDs are kebab-case:** `rigid-board-print.md`, `id: rigid-board-print`
- **Enum values are snake_case:** `product_type.subtype: rigid_board_print`, `use_case_type.parent: new_build_projects`
- **Cross-reference fields are arrays of entry IDs** (kebab-case): `typical_products: [yard-sign, flat-sign]`
- **Industry IDs are kebab-case:** `aec`, `hospitality`, `nonprofit-education`, `financial-services` (kebab even where the enum is `industry_type: aec` / `nonprofit_education`)

### ID stability

Once an entry has been referenced by other entries, its `id` is frozen. Renames go in the `aliases:` list as deprecated old IDs, never silently break references.

### Source layering

Every entry carries content tagged by source layer in the body sections:

- `[manufacturer_stated]` — directly from manufacturer datasheets/bulletins
- `[industry_standard]` — from PDAA, WIA, PRINTING United Alliance, federal specs, etc.
- `[honblue_standard]` — HONBLUE internal practice (the defensible moat layer)

These appear as inline tags in section headers, not as frontmatter fields. The frontmatter's `source_type:` indicates the primary sourcing for the entry as a whole.

### Confidence and status

Two independent frontmatter fields on every entry:

- `confidence_score:` integer 1-10. Below 5 is NOT safe for customer-facing collateral or downstream consumers.
- `status:` one of `draft` / `sme-reviewed` / `verified`. Set by content owner; `verified` requires at least one real completed-job validation.

---

## Common frontmatter (all entry types)

Every entry, regardless of type, has these fields:

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (kebab-case) | yes | Unique entry ID, matches filename |
| `display_name` | string | yes | Human-readable name |
| `source_type` | enum | yes | `manufacturer_stated` / `industry_standard` / `honblue_standard` |
| `confidence_score` | int 1-10 | yes | Confidence rubric in `_vocabularies.md` |
| `confidence_notes` | string | yes | Sources accessed, gaps, what needs SME verification |
| `status` | enum | yes | `draft` / `sme-reviewed` / `verified` |
| `last_verified` | date | yes | ISO date `YYYY-MM-DD` |
| `last_verified_by` | string | yes | Who validated last and in what capacity |
| `aliases` | array of strings | optional | Customer-language variations, vendor jargon, deprecated old IDs |
| `division` | enum | yes | One of: `lfg` / `reprographics` / `digital_print` / `offset_print` / `promotional_items` / `rentals` / `managed_print_services` / `direct_mail`. See `_vocabularies.md` `division` section. Schema is multi-division by design; LFG is the only authored division as of schema v1.0 but expansion path is documented. |
| `sme_questions` | array of dicts | optional (sub-batch 30) | Open SME review items attached to this entry. Each item has `id`, `question`, `context`, `owner`, `priority`, `answer_format`, optional `answer_schema`, `estimated_time_min`, `status`. The SME quiz app (see `_sme-feedback-design.md`) reads these arrays to assign + render bite-sized questions to SMEs. Empty array OK; absent field OK. Full structure documented in `_vocabularies.md` `sme_questions` section. |
| `review_history` | array of dicts | optional (sub-batch 30) | Audit trail of SME reviews per entry. Each entry: `date`, `reviewer` (SME role), `action` (`validated` / `validated_and_clarified` / `denied`), `questions` (array of question IDs), `edit_id` (link to `_sme-feedback/accepted/`). Populated by the reviewer app on accept. |

---

## Entry-type-specific frontmatter

### substrates/

The materials. Atomic.

| Field | Type | Required | Description |
|---|---|---|---|
| `manufacturer` | string | yes | Brand or "multiple" |
| `substrate_category` | enum | yes | See `_vocabularies.md` `substrate_category` |
| `environment` | array | yes | `[indoor]`, `[outdoor]`, `[indoor, outdoor]` |
| `durability_class` | enum | yes | `short` / `medium` / `long` |
| `suitable_use_contexts` | array | optional | From `use_context` enum |
| `not_suitable_for` | array | optional | Negative space for the intake assistant |
| `typical_workflows` | array of workflow IDs | optional | Which workflows pair with this substrate |
| `certifications` | array | optional | `class_a_fire`, `3m_mcs`, `ul_410`, etc. |
| `manufacturer_warranty_mainland` | object | optional | Years indoor / outdoor / removability |
| `typical_widths` | array | optional | Substrate roll widths or sheet sizes |
| `adhesive_type` | string | optional | When applicable |
| `removability` | string | optional | When applicable |
| `preferred_supplier` | string | optional | HONBLUE-specific |
| `substitute_substrates` | object | optional | `direct_equivalent` / `acceptable_substitute` / `emergency_substitute` |
| `substitute_notes` | string | optional | Warranty implications of substitution |
| `variants` | array of dicts | optional (sub-batch 29) | SKU-level variation within a use-case-tuned entry. Common fields per variant: `id`, `thickness`, `surface`, `color`, `cast_or_extruded`, `grade`, `manufacturer_sku`, `notes`. See `_vocabularies.md` `variants` section for full rubric + when-to-use guidance. |

### workflows/

The production steps. Atomic.

| Field | Type | Required | Description |
|---|---|---|---|
| `workflow_category` | enum | yes | `prepress` / `print` / `finish` / `cut` / `fabricate` / `mount` / `assemble` |
| `machine` | enum | yes | From `machine` enum (`hp_latex`, `canon_colorado`, `hp_r2000`, `zund`, `cnc_router`, etc.) |
| `compatible_substrates` | array of substrate IDs | optional | Which substrates this workflow can run |
| `typical_throughput_band` | string | optional | Rough throughput band; not for estimator |
| `caldera_profile` | string | optional | HONBLUE Caldera profile name (SME-populated) |

### labor/

The human work types. Atomic.

| Field | Type | Required | Description |
|---|---|---|---|
| `labor_category` | enum | yes | `prepress` / `press_operator` / `finishing` / `install` / `production` |
| `crew_size` | int | yes | Typical crew size for this labor type |
| `certifications` | array | optional | What certs apply (PDAA, 3M MCS, UASG, WIA, etc.) |
| `required_skills` | array | optional | Skills the labor type requires |
| `required_tools` | array | optional | Tools / kit |
| `typical_workflows` | array of workflow IDs | optional | Which workflows this labor pairs with |
| `complexity` | enum | optional | `simple` / `standard` / `complex` / `high_touch` / `custom_simplex` / `custom_complex` |

For install-category labor entries, additional dimensions tag the install context:

**Sub-batch 17 dimensions** (existing):

| Field | Type | Description |
|---|---|---|
| `install_type` | array | `vinyl` / `mechanical` / `electrical` / `wallcovering` / `hybrid` |
| `install_complexity` | enum | `simple` / `standard` / `complex` / `high_touch` |
| `travel_capability` | enum | `oahu_only` / `neighbor_island_capable` / `mainland_capable` |
| `security_clearance` | enum | `none` / `controlled_access` / `security_cleared` |

**Sub-batch 22 dimensions** (new):

| Field | Type | Description |
|---|---|---|
| `install_environment` | array | `interior` / `exterior_standard` / `exterior_high_elevation` / `exterior_marine_adjacent` / `active_business` / `active_clinical` / `active_jobsite` |
| `mounting_method` | enum | `adhesive_mount` / `vhb_tape` / `through_bolt` / `stand_off` / `french_cleat` / `pad_mount` / `magnetic` / `flag_mount` / `post_mount` / `direct_print` (where applicable to labor entry default) |

**Composition-level install modifiers** (sub-batch 22):

Composition entries (inside `products[].typical_compositions[].labor[]`) may carry `install_scope_modifiers` as an array of optional add-on tags that apply for that specific composition. Tags: `surface_prep`, `existing_removal`, `permit_pulling`, `electrical_coordination`, `structural_engineering`, `high_elevation_equipment`, `night_install`, `infection_control`, `traffic_control`.

These modifiers are composition-scoped, not labor-entry-scoped: an `install_only_service` product composition might tag `existing_removal` and `night_install` for a specific hospitality refresh use case, while the labor entry itself stays generic.

### fulfillment/

The handoff / logistics modes. Atomic.

| Field | Type | Required | Description |
|---|---|---|---|
| `fulfillment_mode` | enum | yes | `will_call` / `local_fulfillment` / `install_fulfillment` / `neighbor_island_freight` |
| `geographic_scope` | string | optional | Oahu / neighbor islands / mainland |
| `carrier_options` | array | optional | When applicable |

### products/

The SKU-able outputs. Three-axis layer.

| Field | Type | Required | Description |
|---|---|---|---|
| `product_type` | object | yes | `{ parent, subtype }` — see `_vocabularies.md` `product_type` enum |
| `master_product` | bool | optional, default false | Whether this is a master product handling "any X" intake |
| `specialization_of` | string (product ID) | optional | Master product this specializes from |
| `default_production_mode` | enum | yes (sub-batch 24) | `in_house` / `outsourced` / `hybrid` — product-level summary of production posture. Composition-level `production_mode` overrides per recipe. |
| `default_outsource_partners` | array of strings | optional (sub-batch 24) | Partner names HONBLUE uses for outsourced or hybrid scope. Empty when `in_house`. Multiple partners allowed for specialty + capacity-overflow patterns. |
| `eligible_substrates` | array of dicts | optional (sub-batch 25) | Full substrate roster for this product family with `tier` (budget / standard / premium / specialty), `use_context`, and `notes`. Drives intake substrate-selection conversation. |
| `size_constraints` | dict | optional (sub-batch 25) | `max_unsemmed_in` / `seaming_required_above` / `max_practical_in` / `oversize_handling`. Surfaces seaming requirements and oversize routing. |
| `site_survey` | dict | optional (sub-batch 25) | `requirement` (never / conditional / always) + `conditions` prose. Drives quote-flow routing. |
| `customization_scope` | dict | optional (sub-batch 25) | `custom_size`, `custom_shape`, `custom_finish`, `custom_substrate` flags (yes / no / limited) + `pricing_implication`. Surfaces intake discriminators. |
| `typical_use_contexts` | array | optional | From `use_context` enum |
| `typical_buyers` | array | optional | Buyer roles |
| `typical_industries` | array of industry IDs | optional | Cross-reference to industries this product serves |
| `typical_industries_notes` | array of strings | optional | Prose context per industry (sales-rep oriented) |
| `appears_in_use_cases` | array of use-case IDs | optional | Cross-reference to use cases that bundle this product |
| `size_range` | object | optional | `{ smallest, largest }` |
| `typical_lead_time_band` | string | optional | Rough lead time |
| `typical_price_band` | enum | optional | `low` / `medium` / `high` |
| `certifications` | array | optional | Cert programs applicable to this product |
| `legal_implications` | array of clause IDs | optional | T&C clauses this product implies (populated by SME/legal review) |
| `value_props` | array of objects | optional | Competitive positioning per axis; populated by sales/marketing |
| `typical_compositions` | array of composition objects | yes | The recipes (see composition shape below) |

### industries/

The ICP-aligned segments. Three-axis layer.

| Field | Type | Required | Description |
|---|---|---|---|
| `industry_type` | enum | yes | From `industry_type` enum |
| `icp_id` | string | yes | Reference to source ICP cheat sheet (e.g., `"01"`) |
| `seed_source` | string | yes | The ICP batch this entry was seeded from |
| `last_aligned_with_icp` | date | yes | When last reconciled with source ICP |
| `scale_description` | string | optional | Who's in this segment |
| `primary_decision_makers` | array | optional | Role descriptions |
| `trigger_moments` | array | optional | Operational signals fire this segment |
| `typical_use_cases` | array of use-case IDs | optional | Use cases that fire in this industry |
| `typical_products` | array of product IDs | optional | Products this industry typically buys |
| `key_pricing_program` | array | optional | `key_accounts` / `honblue_for_good` / `none` |

### use-cases/

The buying occasions. Three-axis layer.

| Field | Type | Required | Description |
|---|---|---|---|
| `use_case_type` | object | yes | `{ parent, subtype, subtype_variant? }` — see `_vocabularies.md` `use_case_type` |
| `scope` | enum | yes | `project` / `recurring_program` / `one_time` / `event` |
| `typical_duration` | string | yes | Time range for the use case |
| `typical_industries` | array of industry IDs | optional | Cross-reference |
| `typical_buyers` | array | optional | Buyer roles in industry context |
| `trigger_moments` | array | optional | What fires the use case |
| `typical_products` | array of product IDs | yes | The bundle of products this use case typically requires |
| `related_use_cases` | array of use-case IDs | optional | Adjacent or sequenced use cases |
| `legal_implications` | array of clause IDs | optional | Same shape as products |
| `value_props` | array of objects | optional | Same shape as products |

---

## Composition shape (inside products[].typical_compositions[])

Each composition is a named recipe keyed by `use_context`. A product may have multiple compositions.

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | Composition name |
| `use_context` | enum | yes | From `use_context` enum |
| `description` | string | yes | One-line summary |
| `production_mode` | enum | yes | `in_house` / `outsourced` / `hybrid` |
| `outsource_partner` | string | optional | Required if `outsourced` or `hybrid` |
| `substrates` | array of `{ id, role }` | optional | Substrate IDs with role tag |
| `workflows` | array of `{ id, role }` | optional | Workflow IDs with role tag |
| `labor` | array of `{ id, role? }` | optional | Labor IDs |
| `fulfillment` | array of `{ id, role? }` | optional | Fulfillment IDs |
| `durability_expectation` | enum | optional | `short` / `medium` / `long` / `permanent` |
| `complexity` | enum | optional | From `complexity` enum |
| `certifications` | array | optional | Certs applicable when composed this way |

For **service products** (entries under `product_type.parent: services`), `substrates` is typically empty — services compose labor + workflow + fulfillment without producing a substrate-based deliverable.

---

## Cross-division architecture

The KB is built to host multiple HONBLUE operating divisions (LFG, reprographics, digital print, offset print, promotional items, rentals, managed print services, direct mail). Each entry carries a `division` field; the schema enforces the following partitioning:

- **Atomic units (substrates, workflows, labor, fulfillment) are division-tagged.** Each entry belongs to exactly one division. Shared atomic units (e.g., paper stocks used by both reprographics and digital print) are authored once in the most-canonical division and referenced across divisions.
- **Products are division-tagged.** A product belongs to exactly one division; its `product_type.parent` enum value is drawn from that division's L1 parent list. Master / specialization relationships stay within-division.
- **Industries are cross-division.** One entry per ICP segment. Industries' `typical_products:` lists span any divisions that segment buys from.
- **Use cases are cross-division.** Use cases' `typical_products:` lists bundle products across divisions (a "sales-center-buildout" use case bundles LFG wall graphics + reprographics presentation boards + digital print brochures + direct mail).

**Implication for downstream consumers:** the intake UI traverses industries and use cases without dividing; product lookup and atomic-unit lookup pivot on division when routing to backend production. The estimator may apply division-specific pricing logic; the KB carries the division tag, the estimator owns the rates.

**Linter validates:**
- Every entry has a valid `division` enum value
- A product's `product_type.parent` matches its division's L1 parent set
- A specialization's master is in the same division
- Composition atomic-unit references should ideally be in the same division as the product (cross-division composition is permitted; linter flags as warning for review, not error)

---

## Cross-reference rules

### Direction of authoring

Each cross-reference has one authoring direction. The inverse is derived.

| Field | Lives on | Inverse derived from |
|---|---|---|
| `typical_industries` | products, use-cases | industries' `typical_products` / `typical_use_cases` are derived by scanning |
| `appears_in_use_cases` | products | use-cases' `typical_products` is authored; product `appears_in_use_cases` is derived OR authored as a denormalization for fast lookup |
| `typical_products` | use-cases | (authored) |
| `typical_use_cases` | industries | (currently authored, could be derived from product cross-references) |
| `related_use_cases` | use-cases | (authored bidirectionally is acceptable since this is small set) |

**Practical rule for consumers:** treat the *authored* field as source of truth. If a downstream consumer needs the inverse, build a reverse index at load time rather than relying on bidirectional consistency.

### Reference resolution

All cross-references are entry IDs that should resolve to an existing file. Linter or compile step must validate:

- Every ID in a cross-reference field has a corresponding file in the appropriate folder
- Entries marked `specialization_of: <id>` resolve to an entry with `master_product: true` in the same `product_type.parent`
- Substrate / workflow / labor / fulfillment IDs in `typical_compositions` resolve to entries in those folders

Failed reference resolution should fail the build, not silently warn.

---

## Enum sources

All enum field values come from `_vocabularies.md`. The enums in use:

| Enum | Used in | Definition file |
|---|---|---|
| `product_type.parent` and `product_type.subtype` | products | `_vocabularies.md` `product_type` section |
| `use_case_type.parent`, `subtype`, `subtype_variant` | use-cases | `_vocabularies.md` `use_case_type` section |
| `industry_type` | industries | `_vocabularies.md` `industry_type` section |
| `use_context` | products, substrates, compositions | `_vocabularies.md` `use_context` section |
| `machine` | workflows | `_vocabularies.md` `machine` section |
| `workflow_category` | workflows | `_vocabularies.md` `workflow_category` section |
| `labor_category` | labor | `_vocabularies.md` `labor_category` section |
| `install_type`, `install_complexity`, `travel_capability`, `security_clearance` | labor (install entries) | `_vocabularies.md` install labor dimensions |
| `install_environment`, `install_scope_modifiers`, `mounting_method` | labor (install entries) and composition labor blocks | `_vocabularies.md` install labor dimensions (sub-batch 22) |
| `substrate_category` | substrates | `_vocabularies.md` `substrate_category` section |
| `source_type` | all | `_vocabularies.md` `source_type` section |
| `complexity` | products (compositions), labor | `_vocabularies.md` `complexity` section |
| `durability_class` / `durability_expectation` | substrates, compositions | `_vocabularies.md` durability section |
| `fulfillment_mode` | fulfillment | `_vocabularies.md` `fulfillment_mode` section |
| `certifications` | substrates, products, labor | `_vocabularies.md` `certifications` section |

Adding a new enum value is a non-breaking minor schema version bump. Removing or renaming an existing enum value is a breaking major version bump and requires a migration table (see `product_type` legacy migration table in `_vocabularies.md`).

---

## What's explicitly NOT in the schema (current scope)

These belong to downstream consumers, not the KB:

- **Cost data, throughput rates, pricing formulas** — live in the estimator's private config, not in KB entries. KB describes "what's true about the product"; estimator describes "what's true about the business."
- **Customer records, case studies, account-specific notes** — live in the CRM, not the KB.
- **Discriminator question trees for intake UI** — derived from `aliases`, `typical_use_contexts`, `typical_buyers` plus the L1/L2 taxonomy structure. Not encoded as separate fields yet.
- **Schema versioning at the entry level** — currently the schema version applies to the KB as a whole. Per-entry schema versioning gets added if/when downstream consumers need it.

---

## Versioning policy

- **Major version bump (e.g., 1.0 → 2.0):** removing fields, renaming fields, removing enum values, restructuring folders. Breaks downstream consumers; requires migration.
- **Minor version bump (e.g., 1.0 → 1.1):** adding fields (with backwards-compatible defaults), adding enum values, adding entry types. Safe for downstream consumers.
- **Patch (unversioned):** content updates, typo fixes, prose changes, additions to `aliases:` lists.

Schema version is tracked in this file's header and in the HONBLUE KB project memory.

---

## Tooling expectations

When the tech team builds the compile step / intake UI / estimator:

1. **Read this file first.** All field shapes and cross-reference rules are here.
2. **Read `_vocabularies.md` second.** All enum values are there.
3. **Validate on load.** A broken cross-reference should fail the build, not be discovered at runtime.
4. **Don't write back to the KB.** Authoring stays in markdown; downstream consumers read only.
5. **Schema version pin.** Downstream consumers declare which schema version they support. Major-version mismatches block load.

---

## Running the linter (`_lint.py`)

The KB ships with a Python linter (`_lint.py` in the KB root) that validates every entry against the schema described in this document. Run it before consuming the KB programmatically, before sub-batch closures, or any time you suspect drift.

### Usage

```bash
cd /path/to/lfg-knowledge\ base
python3 _lint.py
```

Requires Python 3.8+ and PyYAML (`pip install pyyaml`).

### What it checks

- YAML frontmatter parses cleanly on every entry
- Required fields are present per entry type (see field tables above)
- `id` field matches filename
- Enum values are valid (`product_type`, `use_case_type`, `industry_type`, `source_type`, `status`, etc.)
- Cross-references resolve: `typical_industries`, `appears_in_use_cases`, `typical_products`, `typical_use_cases`, `related_use_cases`, `specialization_of`, and atomic IDs (substrate / workflow / labor / fulfillment) inside `typical_compositions`
- Master / specialization consistency:
  - cannot be both `master_product: true` AND have `specialization_of` set
  - `specialization_of` must reference an existing product with `master_product: true`
  - specialization should share its master's L1 parent
- No entries still reference retired legacy enum values (sub-batch 18 / 20 migrations)

### Exit codes

- `0` — no errors (warnings allowed)
- `1` — errors found; downstream consumers should not load
- `2` — setup error (PyYAML missing, KB folders not found)

### Output

Human-readable: errors grouped by file with severity tag, followed by a summary line. The linter is intended to be run interactively during authoring and as a CI gate before downstream consumers load the KB.

### When the linter and downstream consumers disagree

The linter implements schema v1.0. Downstream consumers should declare which schema version they support. If a consumer fails to load a file that the linter says is clean, the bug is in the consumer (or the consumer is on an older schema version) — not in the KB.

---

Last updated: 2026-05-28 (sub-batch 20 — initial creation; product_type taxonomy restructured to Option C; master/specialization pattern introduced; services L1 added; tech-team contract formalized)
