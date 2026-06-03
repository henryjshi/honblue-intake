# Controlled Vocabularies

The fixed value lists for enum fields across all entry types. Do not invent new values without raising — extend deliberately, not ad hoc.

---

## `product_type` — two-level taxonomy with master/specialization pattern

Products use a parent + subtype structure (L1 + L2). Parents are buyer-recognizable categories that mirror how customers shop in print/sign ecommerce catalogs. Subtypes are the specific products within each parent.

Schema history: renamed from `application_type` in sub-batch 18 when the 3-axis split moved single-form-factor entries from `applications/` to `products/`. Taxonomy restructured in sub-batch 20 to align with customer-facing catalog conventions and to introduce the master/specialization pattern. See "Legacy migration table" at the end of this section for old-to-new enum mappings.

### Master / specialization pattern

Within each L1 parent, products fall into one of three roles:

- **Master product** (`master_product: true`) — substrate-and-workflow-centered entry that handles "any X printed and cut" intake. Example: `rigid-board-print` is the master under `rigid_signs` and handles direct-print-on-rigid intake regardless of substrate. The master inherits no other product.
- **Specialization** (`specialization_of: <master-id>`) — use-case-tuned product that inherits its master's atomic composition but layers specific buyer / use-case / fabrication detail. Example: `yard-sign` is `specialization_of: rigid-board-print` — same direct-print-on-rigid mechanics, specialized buyer (real estate / political / event) and specialized fabrication (H-wire stake, Coroplast default).
- **Standalone** (neither flag set) — single product with its own composition; no master/specialization relationship. Most products fall here.

Intake routes either direction: customer says "print on PVC" → master entry. Customer says "I need a yard sign" → specialization entry. Specializations inherit the master's defaults; the specialization layer captures only what's specialization-specific.

### L1 parent categories (13)

The first 12 parents are production products (substrate-based deliverables). The 13th (`services`) covers customer-facing services that compose labor + fulfillment without producing a substrate-based deliverable.

#### Production products

- `banners` — banner-format outdoor and indoor printed graphics
- `rigid_signs` — direct-print-on-rigid panel products
- `dimensional_signs` — 3D letters, channel letters, monument identification
- `illuminated_signs` — backlit, halo-lit, light-box signage
- `ada_and_wayfinding` — code-compliant tactile signage and coordinated wayfinding programs
- `vehicle_graphics` — wraps, decals, lettering, perforated window on vehicles
- `wall_graphics_and_coverings` — printed wall graphics, wallcoverings, acoustic, wall protection, dry-erase, wall art
- `window_graphics` — clear, perforated, frosted, privacy window film
- `floor_graphics` — printed floor decals, floor murals
- `stickers_and_labels` — die-cut, kiss-cut, sheet stickers, product labels, non-vehicle magnetic signs
- `tradeshow_and_event` — booth backdrops, modular displays, retractable banners, step-and-repeat backdrops, T3VersaFrame, event floor mats
- `pop_and_retail` — POP graphics, POS / menu signage, endcap, shelf, aisle, hang tags

#### Services

- `services` — customer-facing services (finishing, install, delivery, design, rental, consultation, maintenance) — see L2 subgroups below

### L2 subtypes under each parent

**`banners`**
- `banner_vinyl` — vinyl banner, hung or grommeted
- `banner_fabric` — fabric banner, SEG-framed or tensioned
- `banner_mesh` — mesh banner for high-wind exterior
- `building_wrap` — large-scale building exterior wrap (architectural-scale banner)
- `barricade_graphic` — construction barricade wraps, jobsite signage
- *(future: `pole_banner`, `backlit_banner`)*

**`rigid_signs`**
- `rigid_board_print` — **MASTER** product; direct-print on any rigid substrate (PVC / foam / Coroplast / Falconboard / ACM / acrylic / polycarbonate / aluminum / wood)
- `flat_sign` — durable rigid panel signage with longer service life (specialization_of: rigid_board_print)
- `yard_sign` — Coroplast yard signage with H-wire stake (specialization_of: rigid_board_print)
- `a_frame_sign` — sidewalk A-frame / sandwich board (specialization_of: rigid_board_print)
- *(future: `real_estate_sign`, `political_sign`)*

**`dimensional_signs`**
- `dimensional_letters` — routed or fabricated dimensional letters
- *(future: `monument_sign`, `dimensional_logo`, `channel_letter_non_illuminated`)*

**`illuminated_signs`**
- `backlit_signage` — backlit channel letters, light boxes, halo-lit, backlit window
- *(future: `light_box`, `channel_letter_illuminated`, `halo_lit`, `digital_led_display`)*

**`ada_and_wayfinding`**
- `ada_signage` — ADA-compliant tactile + Braille signage
- `wayfinding_system` — coordinated wayfinding programs (Vista System partner)
- *(future: `regulatory_posting`, `code_required_posting`)*

**`vehicle_graphics`**
- `fleet_wrap` — full or partial vehicle vinyl wrap
- `vehicle_decal` — spot graphics, lettering, smaller-scale vehicle work
- `kiosk_wrap` — wraps on stationary equipment, ATMs, kiosks
- *(future: `vehicle_magnetic`, `vehicle_window_perf`, `boat_wrap`)*

**`wall_graphics_and_coverings`**
- `wall_graphic` — printed adhesive wall graphics
- `wallpaper_b2b` — B2B commercial wallcovering
- `acoustic_panel` — sound-absorption panels with graphic
- `wall_protection` — anti-graffiti coating and protective films
- `dry_erase_wall_system` — writable / magnetic / projectable wallcovering systems
- `wall_art_poster_print` — fine-art reproduction / poster print
- *(future: `wall_mural` if distinct from `wall_graphic`)*

**`window_graphics`**
- `window_graphic` — printed adhesive window graphic (clear, perforated, frosted variants differentiated by substrate not subtype)
- *(future: `window_decoration_specialty`, `privacy_film_specialty`)*

**`floor_graphics`**
- `floor_graphic` — printed floor decals and floor murals (note: reusable event floor mats sit under `tradeshow_and_event`)

**`stickers_and_labels`**
- `custom_sticker` — **MASTER** product; die-cut, kiss-cut, sheet stickers, product labels
- `magnetic_sign` — non-vehicle magnetic signs (printed magnetic substrate)
- *(future: `product_label`, `roll_label`, `bumper_sticker`, all specialization_of: custom_sticker)*

**`tradeshow_and_event`**
- `tradeshow_display` — booth backdrops, modular booth systems
- `step_and_repeat_backdrop` — step-and-repeat / photo wall (SEG fabric)
- `t3versaframe` — HONBLUE proprietary modular display system
- `event_floor_mat` — reusable event floor mat (Jessup Matador)
- *(future: `retractable_banner_stand`, `pop_up_display`, `modular_display`, `printed_tablecloth`)*

**`pop_and_retail`**
- `pop_retail` — point-of-purchase displays, shelf talkers, aisle signs
- `pos_menu_signage` — B2B menu boards, table tents, distributor POS
- *(future: `endcap_display`, `hang_tag_signage`, `shelf_strip`, `counter_display`, `cardboard_standee`)*

**`services`** — customer-facing services grouped into 7 L2 sub-groups

L2.a — `finishing_services` (customer brings their own print/file)
- `lamination_service`
- `contour_cut_service`
- `mounting_service`
- *(future: `weeding_service`)*

L2.b — `install_services` (customer brings their own graphics)
- `install_only_service` — HONBLUE crew installs work HONBLUE didn't produce
- `removal_decommission_service`
- `application_only_service` — anti-graffiti coating to existing surface, etc.

L2.c — `delivery_services` (customer-facing delivery as a sellable scope)
- `will_call_pickup_service`
- `local_delivery_oahu_service`
- `neighbor_island_shipping_service`
- `white_glove_delivery_service`
- `installation_delivery_service`

L2.d — `design_services` (creative + prepress work, not just production)
- `logo_brand_design_service`
- `sign_system_design_service` — wayfinding planning, ADA program design
- `layout_artwork_service` — customer brings content; HONBLUE designs
- `prepress_customer_asset_prep_service`
- `mockup_prototype_service`
- `color_management_consulting_service`

L2.e — `rental_programs` (capital-light access)
- `tradeshow_hardware_rental`
- `event_hardware_rental` — banner stands, SEG frames, easels
- `t3versaframe_rental` — hardware-only; customer rotates graphics
- `wayfinding_short_term_rental`

L2.f — `consultation_services`
- `permit_research_consultation`
- `ada_compliance_review`
- `brand_standard_development_service`
- `substrate_spec_consultation` — "what do I need for Hawaii outdoor" conversation

L2.g — `maintenance_programs`
- `recurring_cleaning_service`
- `refresh_cadence_program`
- `ongoing_brand_compliance_monitoring`

### Legacy migration table (sub-batch 18 → sub-batch 20)

For tech-team reference and KB linter scripts. Old `product_type` enum values → new equivalents. Any product entry still referencing a retired parent or subtype gets reassigned during the sub-batch 20 product migration pass.

**Parent migrations:**

| Old parent (sub-batch 18) | Status |
|---|---|
| `wraps_and_vehicle_graphics` | RETIRED → renamed to `vehicle_graphics` |
| `wall_and_window_graphics` | RETIRED → split into `wall_graphics_and_coverings` + `window_graphics` |
| `floor_graphics` | RETAINED (no rename) |
| `banners` | RETAINED + expanded scope (now includes `building_wrap`, `barricade_graphic` migrated from retired `building_and_construction`) |
| `signage` | RETIRED → split into `rigid_signs` + `dimensional_signs` + `illuminated_signs` + `ada_and_wayfinding`; some subtypes migrate to `banners` or `stickers_and_labels` |
| `tradeshow_and_event` | RETAINED + expanded scope |
| `building_and_construction` | RETIRED → products move to `banners` |
| `pop_and_retail_displays` | RETIRED → renamed to `pop_and_retail` |
| — | NEW → `rigid_signs`, `dimensional_signs`, `illuminated_signs`, `ada_and_wayfinding`, `vehicle_graphics`, `wall_graphics_and_coverings`, `window_graphics`, `stickers_and_labels`, `pop_and_retail`, `services` |

**Subtype migrations follow the parent migrations.** Mechanical reassignment per product file is handled by the sub-batch 20 follow-up product migration pass. Linters should treat any entry still referencing a retired parent or subtype as needing migration.

---

## `use_case_type` — two-level taxonomy (parent + subtype)

Use cases describe the buying *occasion* — a project, program, event, or compliance cycle that drives a customer to buy multiple products in coordination. Use cases live in `use-cases/` and reference one or more products in `products/`.

The L1 parents are intended to be near-MECE. Edge cases where a use case fits two parents typically mean it should be split into two use cases; cross-touchpoints get captured via `related_use_cases:` rather than dual parentage.

### L1 parent categories

- `new_build_projects` — tied to opening something new (a sales center, new store, new property, new wing, new branch, new facility)
- `refresh_rebrand_programs` — modifying existing environment or brand (property refresh, branch network refresh, campus rebrand, corporate office refresh)
- `promotional_cycles` — campaigns and seasonal marketing tied to a calendar (seasonal refresh, product launch, new menu rollout, distributor POS program, fundraising campaign)
- `recognition_honors` — donor walls, named spaces, memorials, award displays, capital campaign closeouts
- `compliance_regulatory` — required by code or regulation (ADA compliance update, regulatory posting refresh, HIPAA notice update, accreditation prep)
- `specialty_events` — single events, activations, conferences (gala, wedding, sales mission, conference, experiential brand activation, trade show activation)
- `multi_location_rollouts` — coordinated programs across many locations (chain store rollout, multi-property hospitality program, statewide campaign, multi-branch financial services rollout)

### L2 subtypes

L2 subtypes are added as use case entries are written. Each entry declares its parent + subtype. Current subtypes:

**`new_build_projects`** (project lifecycle: launch → mid-build → closeout, plus presale gallery)
- `sales_center_buildout` — pre-built developer sales gallery for a new residential or commercial project (sub-batch 18)
- `construction_launch_package` — jobsite-graphics bundle that fires at the start of major builds; barricade + jobsite ID + project announcement + temporary wayfinding (sub-batch 19)
- `closeout_signage_package` — package that fires at certificate-of-occupancy; ADA + wayfinding + dimensional letters + environmental + directional signage (sub-batch 19)

**`refresh_rebrand_programs`**
- `environment_refresh` — renovation / refresh bundle for an existing property or facility; wall coverings + window + environmental + wayfinding update + floor + signage. Industry-specific tunings live as L3 `subtype_variant` (sub-batch 19)

**`promotional_cycles`**
- `seasonal_retail_refresh` — recurring campaign-calendar bundle; window + POP + floor + aisle signage + banner + menu signage (sub-batch 19)

**`recognition_honors`**
- `donor_recognition_wall` — donor wall, named-space recognition, capital-campaign-tied installation (sub-batch 18)

**`specialty_events`**
- `event_backdrop` — backdrops, step-and-repeats, photo walls for events, galas, weddings, conferences, sales missions (sub-batch 18)
- `fundraiser_event_package` — full nonprofit gala / fundraiser bundle beyond the backdrop; step-and-repeat + event wayfinding + auction/donor signage + banner + CP cross-sell (sub-batch 19)

**`multi_location_rollouts`**
- `brand_rollout` — one-time coordinated rebrand across N sites; signage + environmental + window + POS, kitted and ship-direct per location (sub-batch 19)

**`compliance_regulatory`** — empty parent; reserved for future when a substantive LFG-side compliance use case is identified (likely candidates: ADA compliance update, regulatory posting refresh — currently mostly commercial-print scope and deferred)

### L3 optional sub-subtypes (subtype_variant)

A use case may carry an optional `subtype_variant:` field when industry-specific tuning meaningfully changes the product mix or specifications. L3 is not required; use it when the canonical recipe holds but the industry context shifts the substrate, scheduling, or compositional details.

**`environment_refresh` variants** (sub-batch 19):
- `hospitality_renovation` — canonical recipe; multi-room hotel / resort refresh; after-hours install; premium non-woven wallcovering preferred
- `healthcare_clinical_refresh` — antimicrobial wallcovering default; infection-control install protocols; after-hours / phased scheduling
- `financial_branch_refresh` — branch network refresh; branch-closure scheduling; rate-card and ATM signage integration
- `corporate_office_refresh` — TI-coordinated; trade-coordination with painters / flooring / electrical; lobby and corridor focus
- `retail_store_refresh` — store-closure window; visual merchandising lead drives; high-traffic durability priority

**`event_backdrop` variants** (optional, not yet authored):
- `gala_backdrop`, `wedding_photo_wall`, `conference_stage_backdrop`, `brand_activation_backdrop` — to be added if material or spec patterns diverge meaningfully

Additional L2 subtypes will be added as the KB expands. Future candidates include `store_opening`, `branch_opening`, `new_menu_rollout`, `distributor_pos_program`, `trade_show_activation`, `capital_campaign_closeout`, `regulatory_posting_refresh`.

---

## `industry_type` — flat (one level)

Industries correspond to HONBLUE's ICP segments. Flat list, one value per industry entry. Industries live in `industries/`.

- `aec` — Architecture, Engineering & Construction (ICP 01)
- `hospitality` — Hospitality, Hotels & Resorts (ICP 02)
- `healthcare` — Healthcare & Medical (ICP 03)
- `government` — Government & Public Sector (ICP 04)
- `nonprofit_education` — Nonprofit & Education (ICP 05)
- `corporate` — Corporate & Marketing Departments (ICP 06)
- `agencies` — Advertising & Creative Agencies (ICP 07)
- `retail` — Retail Chains & Franchises (ICP 08)
- `financial_services` — Financial Services (ICP 09)

When a product or use case references applicable industries, it uses the flat ID list (e.g., `typical_industries: [aec, hospitality, healthcare]`).

---

## `use_context`

Where/why/how the work gets used. The buyer's situation. This is what drives substrate/workflow/durability decisions.

- `indoor_temporary` — trade show booths, pop-up retail, short events (days to weeks)
- `indoor_permanent` — office signage, hotel lobby graphics, permanent retail interiors
- `outdoor_event_short` — 1-7 day outdoor events, concerts, festivals
- `outdoor_temporary` — construction fence wraps, weeks-to-months outdoor
- `outdoor_permanent` — building signage, monument signs, exterior wayfinding (years)
- `fleet` — vehicle wraps and decals
- `marine_adjacent` — harbor-area exterior, high salt exposure
- `wayfinding` — internal/external directional and identification signage
- `floor_traffic` — floor graphics, walked-on surfaces
- `pop_retail` — point-of-purchase displays in retail environments
- `regulated_ada` — ADA-regulated installations requiring code compliance

---

## `machine`

HONBLUE production equipment. The fixed list of what we own.

- `canon_colorado` — Canon Colorado UVgel roll-to-roll
- `hp_latex` — HP Latex roll-to-roll
- `hp_r2000` — HP R2000 flatbed/hybrid latex
- `hp_indigo` — HP Indigo digital press (CP/DP overlap with LFG for some hybrid jobs)
- `xerox_iridesse` — Xerox Iridesse digital press (CP/DP)
- `fuji_j_press` — Fuji Jet Press
- `zund` — Zund digital cutter
- `cnc_router` — CNC router for fabrication (dimensional letters, routed signs)
- `laminator` — flatbed/roll laminator (specify in entry which type)
- `heidelberg_xl75` — Heidelberg XL75 offset (CP — listed for completeness)
- `pur_binder` — PUR binding line (CP — listed for completeness)
- `saddle_stitcher` — saddle stitcher (CP — listed for completeness)
- `folder_gluer` — folder/gluer (CP — listed for completeness)

For LFG specifically, the most relevant: `canon_colorado`, `hp_latex`, `hp_r2000`, `zund`, `cnc_router`.

---

## `workflow_category`

The type of production step the workflow represents.

- `prepress` — file prep, color management, proofing, tiling for large outputs
- `print` — image is laid down (digital print on any of our presses)
- `finish` — laminating, edge sealing, varnishing, post-print surface treatment
- `cut` — die cut, kiss cut, contour cut on Zund or similar (flexible material)
- `fabricate` — routing, dimensional cutting, sign assembly on rigid material (CNC router, dimensional letter cutting, multi-layer assembly)
- `mount` — adhering printed material to a rigid substrate
- `assemble` — multi-piece construction (dimensional signage builds, wayfinding system installs, multi-substrate constructions)
- `install_prep` — pre-install material handling, panel sequencing, kit prep

---

## `environment`

Where the finished work will live. Drives durability and substrate choice.

- `indoor` — climate controlled, low UV
- `outdoor` — UV, weather, wind exposure
- `fleet` — mobile, vibration, wash cycles, road conditions
- `marine_adjacent` — salt air, near-shore exposure

---

## `durability_class`

**HONBLUE's expected lifespan in Hawaii conditions**, not manufacturer's mainland spec. This is our annotation.

- `ephemeral` — under 30 days expected life
- `short` — 1-6 months
- `medium` — 6 months to 2 years
- `long` — 2-5 years
- `permanent` — 5+ years (within failure modes of substrate)

Hawaii adjustment: assume mainland manufacturer durability claims drop by roughly one tier in unprotected outdoor + UV + salt conditions. A "7-year vinyl" on mainland is often a 4-5 year vinyl in Hawaii fleet/outdoor use. Each entry should annotate the actual HONBLUE field expectation.

---

## `complexity`

How standardized the work is. Feeds SKU-ification directly.

- `standard` — repeatable recipe, consistent specs, scope-able from intake
- `custom` — repeatable structure but requires per-job spec adjustment
- `high_touch` — significant custom design, engineering, or install planning per job
- `custom_simplex` — one-off composes from existing KB components in a non-standard arrangement; no new component types needed; e.g., a single staircase riser wrap that combines existing floor laminate + IJ40 substrate + standard install
- `custom_complex` — one-off requires new components, workflows, or fabrication techniques not in the current KB; e.g., the 9-story Day/Night Backlit Koi window installation (multi-layer print on clear film + custom glass construction + back-lighting); does not become a SKU

The two `custom_*` tiers exist for non-standard work that doesn't fit any composition recipe. Use `custom_simplex` when the job can be composed from existing entries but the recipe is unique to that job. Use `custom_complex` when the job requires capabilities the KB doesn't yet model. Both should reference any KB components that ARE used, and explicitly document what's non-standard about the job. These tiers feed the CRM (where the actual project record lives) rather than producing new KB entries.

---

## Install labor differentiation enums

Four dimensions tag install labor entries so the right crew + capability gets matched to each job. Important for: intake form (which install labor applies to this job), pricing (security and travel both add cost), capacity planning (electrical and complex install crews have lower throughput than simple vinyl).

### `install_type`

What KIND of install work the crew does. Multiple values can apply to one labor entry when the crew handles hybrid work.

- `vinyl` — adhesive vinyl application (vehicle wraps, wall vinyl, window vinyl, decals); squeegee technique, heat-set, edge work
- `mechanical` — rigid panel mounting with mounting hardware (through-bolt, stand-offs, French cleat, pad mount); anchor selection, leveling, alignment
- `electrical` — illuminated signage install requiring power coordination (channel letters, light boxes, backlit); HONBLUE crew works alongside licensed electrician for power connection
- `wallcovering` — WIA-aligned wallcovering install (paste-applied or peel-and-stick); pattern matching, seam handling — distinct skill from vinyl wall install
- `hybrid` — multi-discipline jobs (commercial TI projects with vinyl + mechanical + electrical components)

### `install_complexity`

How demanding the install work is — drives crew size, duration estimate, and skill tier required.

- `simple` — small flat sign mount, single vinyl decal, kiosk identification swap-out; 1 person can handle
- `standard` — typical full vehicle wrap, multi-panel wall install, multi-room rigid signage; 2-person certified crew
- `complex` — multi-story scaffolding access, multi-trade coordination (electrical + structural + signage), custom architectural; 2-3 person crew with senior lead, possible sub coordination
- `high_touch` — specialty fabrication on-site, multi-day premium architectural install, project-management-heavy

### `travel_capability`

Where the crew can perform the install.

- `oahu_only` — crew based on O'ahu; does not travel to neighbor islands or mainland
- `neighbor_island_capable` — crew can travel to Maui, Hawai'i (Big Island), Kaua'i, Moloka'i, Lāna'i; HONBLUE coordinates flight, lodging, equipment travel; adds 1-3 day project timeline and travel cost
- `mainland_capable` — crew can travel to mainland US (rare; multi-location chain customer support); meaningful added cost and timeline

### `security_clearance`

What kind of facility access the crew is qualified to work in.

- `none` — standard install access; crew goes in, does install, leaves; no special clearance required
- `controlled_access` — gated facility access (military base general areas, hospital secure zones, government building, port facilities); badging required but no formal security clearance; common for commercial facilities install
- `security_cleared` — formal security clearance required (Pearl Harbor restricted areas, Honolulu Airport AOA / SIDA areas, federal restricted facilities); requires background check, fingerprinting, escort coordination; HONBLUE crew members holding this clearance are a finite resource

These tags drive intake/pricing decisions. Hospitality install on resort property → `controlled_access` is enough. Pearl Harbor base interior signage install → `security_cleared` required and that crew is the limiting factor on lead time.

### `install_environment` (sub-batch 22)

Where the install happens and what environmental constraints apply. Drives substrate selection at the install layer, scheduling constraints, and crew technique. Multiple values can apply to a single labor entry when the crew operates across environments.

- `interior` — controlled climate, standard access; default for most office, retail, healthcare administrative, hospitality interior
- `exterior_standard` — standard outdoor at ground or low elevation; storefront, fence, building first-floor work
- `exterior_high_elevation` — multi-story, scaffolded, or lift / boom-truck required; building wraps, multi-story exterior identification, high-elevation barricade
- `exterior_marine_adjacent` — harbor / beach / waterfront exposure; salt-air corrosion considerations for both substrate spec and install hardware
- `active_business` — customer site operating during install; after-hours / weekend / phased install required to avoid customer-experience disruption; common in hospitality, retail, restaurant
- `active_clinical` — healthcare clinical environment with infection-control protocols; barriers, HVAC isolation, after-hours / phased scheduling around clinical operations
- `active_jobsite` — construction site coordination required; GC safety briefing, hard-hat / vest PPE, work-around-other-trades scheduling

### `install_scope_modifiers` (sub-batch 22)

Optional sub-steps that may be in scope for a given install. Array field — composition or labor entry can list any number. These capture "what's included beyond the standard install" without spawning labor entry variants.

- `surface_prep` — IPA wipe, cleaning, priming wall surface before application
- `existing_removal` — taking down prior graphics (also see services/removal-decommission-service for the standalone-saleable version)
- `permit_pulling` — HONBLUE pulls permit on customer's behalf (also see services/permit-research-consultation for standalone)
- `electrical_coordination` — working alongside licensed electrician for illuminated signage power connection
- `structural_engineering` — mounting requires engineered sign-off (multi-story facade work, monument signs, structural attachment)
- `high_elevation_equipment` — scaffolding rental, boom truck, swing stage, or lift required to reach install location
- `night_install` — after-hours / overnight install premium scope
- `infection_control` — healthcare infection-control protocols (barriers, HVAC isolation, after-hours)
- `traffic_control` — on-street or sidewalk install requiring traffic management coordination

These are composition-level tags. A `wall-window-graphic-install` labor entry doesn't bake in `night_install` — but a composition inside an `environment-refresh` hospitality use case would tag it.

### `mounting_method` (sub-batch 22)

How rigid / mechanical / electrical signage attaches to its mounting surface. Drives hardware spec, structural calc requirements, and install technique. Used on labor entries that handle mechanical install and on compositions where mounting choice differs from labor default.

- `adhesive_mount` — vinyl-style adhesive application (no mechanical fastener)
- `vhb_tape` — 3M VHB or equivalent double-sided pressure-sensitive adhesive for rigid signs
- `through_bolt` — mechanical fastener through substrate and mounting surface
- `stand_off` — decorative spacer hardware standing the sign off the wall
- `french_cleat` — interlocking rail system; sign hangs on wall-mounted cleat
- `pad_mount` — adhesive pad plus spacer for slight offset from wall
- `magnetic` — magnetic mounting (non-vehicle magnetic on steel substrate)
- `flag_mount` — perpendicular / projecting mount for blade signs
- `post_mount` — post-mounted (yard signs, monument signs, freestanding poles)
- `direct_print` — on-substrate, no mounting required (R2000 flatbed direct-print on rigid)

---

## `status`

Review state of the entry itself.

- `draft` — written from manufacturer / industry sources, not yet reviewed by SME
- `sme-reviewed` — reviewed by relevant SME (Stan, Dave, install lead, press operator), with `honblue_standard` content added
- `verified` — sme-reviewed and validated against at least one real completed job

---

## Product intake fields (sub-batch 25)

Four fields added to product entries to surface intake-routing data that wasn't previously captured at the schema layer. Each addresses a specific gap surfaced in product-by-product review.

### `eligible_substrates` — full substrate roster per product family

Captures every substrate the product *can* be produced on (not just the substrates referenced in `typical_compositions`). Flat list of dicts with tier tags so the intake assistant can answer "what's the cheapest option / premium option for this product?"

```yaml
eligible_substrates:
  - id: coroplast
    tier: budget
    use_context: indoor_temporary
    notes: "Cheapest rigid; weeks-to-months service"
  - id: pvc-sintra
    tier: standard
    use_context: indoor_permanent
    notes: "Mid-tier workhorse; 3-5 year service"
  - id: acm-dibond
    tier: premium
    use_context: outdoor_permanent
    notes: "Premium aesthetic; 7-10 year outdoor service"
```

**Tier enum** (`substrate_tier`):
- `budget` — cheapest substrate viable for the product; short-cycle / temporary / prototype use
- `standard` — default substrate; the workhorse for the product family
- `premium` — premium aesthetic / extended service life / brand-critical applications
- `specialty` — narrow-application substrates (marine grade, impact-resistant, antimicrobial, etc.)

### `size_constraints` — max producible dimensions per product

Captures the practical size limits driven by machine, substrate roll width, and assembly capability. Surfaces seaming requirements and oversize routing for intake.

```yaml
size_constraints:
  max_unsemmed_in: "54 x 250"        # before seaming required (typical HP Latex roll width)
  seaming_required_above: 54_width   # what triggers seaming
  max_practical_in: "120 x 500"      # multi-panel assembly upper bound
  oversize_handling: |
    Above max_unsemmed: produced in panels with 2-3 inch overlap seams.
    Above max_practical: refer to building-wrap or outsource.
```

### `machine_constraints` — workflow-level physical limits (workflow entries)

Companion to `size_constraints`. Lives on workflow entries to capture the equipment-driven physical bounds.

```yaml
machine_constraints:
  max_print_width_in: 54
  max_print_length: roll              # "roll" means unlimited via roll feed
  max_substrate_thickness_in: 0.0625
  notes: |
    Usable print width = roll_width - 2in margin (substrate-dependent)
```

### `site_survey` — does this product require a site visit before quoting?

```yaml
site_survey:
  requirement: never | conditional | always
  conditions: |
    (When conditional) — required for exterior building work, multi-story install,
    mounting through-substrate, electrical coordination, unusual surface conditions.
    Not required for standard interior install on prepared surfaces.
```

**Requirement enum** (`site_survey_requirement`):
- `never` — no site visit; quote from spec (yard sign, sticker, lamination service, etc.)
- `conditional` — depends on scope; ask 2-3 qualifying questions during intake
- `always` — site visit before quoting (building wrap, wayfinding system, ADA program, electrical install)

### `customization_scope` — what kinds of customization the product supports

Surfaces customization options that the intake assistant should ask about.

```yaml
customization_scope:
  custom_size: yes              # cut to any size within size_constraints
  custom_shape: yes             # die-cut, contour cut, kiss-cut variants
  custom_finish: yes            # specialty laminate / coating / lamination sub-modes
  custom_substrate: limited     # substrate choice from eligible_substrates list
  pricing_implication: |
    Standard sizes: per-piece pricing.
    Custom size / shape: setup fee + per-piece; quoted separately.
    Custom finish: laminate sub-mode add (gloss / matte / soft-touch / anti-graffiti).
```

**Customization flag values** (`customization_flag`):
- `yes` — fully supported; standard quote
- `no` — not supported for this product family
- `limited` — supported within constraints (e.g., custom substrate within the eligible_substrates list, not arbitrary)

**YAML parsing note (for authors and tech-team integrators):** unquoted `yes` and `no` parse as the YAML 1.1 booleans `true`/`false` (PyYAML's `safe_load` behavior). That's fine — the linter accepts both the boolean forms and the quoted-string forms (`"yes"`, `"no"`). Downstream consumers should treat boolean `true` as equivalent to `"yes"` and boolean `false` as equivalent to `"no"`. The only string-only value is `"limited"`.

---

## `production_mode` — in-house vs. outsource posture (sub-batch 24)

Captures whether HONBLUE produces a product/composition in-house, sources it from a partner, or operates a mixed model. Lives at both the **product entry level** (`default_production_mode`) and inside each **composition** (`production_mode`). Composition-level overrides product-level when they differ.

- `in_house` — HONBLUE produces this end-to-end. Standard mode for LFG core products.
- `outsourced` — HONBLUE sources from a partner end-to-end. HONBLUE handles intake, quoting, customer relationship; the production work happens at the partner. Margin model is reseller / brokered.
- `hybrid` — Mixed model. HONBLUE produces some of the scope in-house; partner handles the rest. Common patterns: HONBLUE prints + partner does specialty finishing; HONBLUE sources substrate from a supplier + produces and installs; HONBLUE bundles partner-sourced hardware with HONBLUE-printed graphics.

### Product-entry fields (sub-batch 24)

Two new fields on every product entry:

- `default_production_mode:` — single enum value capturing the *primary* production mode for the product. Most products have a dominant mode; the field captures that. Composition-level production_mode can deviate per recipe.
- `default_outsource_partners:` — array. List partners HONBLUE uses for this product when outsourced or hybrid scope applies. Multiple partners are common (different partners for different specialty work or capacity overflow). Each item is a free-text partner name or an ID once partner entries are formalized.

Example:
```yaml
default_production_mode: hybrid
default_outsource_partners:
  - dye-sub-partner-mainland     # for SEG fabric work
  - indy-imaging                 # alternative dye-sub partner
```

When `default_production_mode: in_house`, `default_outsource_partners:` is typically empty `[]`.

### Why both product-level AND composition-level

- **Product level** gives a portfolio-roll-up view ("what percentage of our LFG products run in-house"). One-look answer for strategy / capacity decisions.
- **Composition level** gives operational truth for the estimator and intake assistant. A product mostly produced in-house might have one composition that's outsourced for specialty scope; the estimator needs the composition-level fact to price correctly.

---

## `division` — operating division (sub-batch 23)

The HONBLUE operating division an entry belongs to. Every entry carries this field. The KB scope today is LFG, but the schema is designed for multi-division expansion as HONBLUE adds reprographics, digital print, offset, promo, rentals, and other divisions into the same intake/triage system.

**Division values:**

- `lfg` — Large Format Graphics. Banners, rigid signs, dimensional letters, ADA / wayfinding, vehicle graphics, wall/window/floor graphics, stickers, tradeshow/event, POP, related services. Current KB scope as of sub-batch 22.
- `reprographics` — Construction documents, blueprints, plan sets, spec books, bid packages, document scanning, archival, version control. HONBLUE's foundational business since 1967; AEC primary customer.
- `digital_print` — Digital commercial print (Indigo, Iridesse, short-run color). Annual reports, brochures, business cards, marketing collateral, premium specialty finishes (white toner, clear toner, metallic, fluorescent). Variable-data printing.
- `offset_print` — Offset commercial print (Heidelberg XL75). Long-run color, premium paper stocks, full bindery (PUR, perfect bind, saddle stitch, Wire-O, spiral, coil). Annual reports, books, catalogs, premium collateral.
- `promotional_items` — Branded merchandise, apparel, drinkware, swag. Source-and-imprint workflow; HONBLUE typically sources blank goods from a wholesaler partner and imprints in-house, or fully outsources for items HONBLUE doesn't decorate.
- `rentals` — Event hardware rental, trade show display rental, T3VersaFrame hardware-only rental, SEG frame rental, wayfinding short-term rental. Capital-light access model.
- `managed_print_services` — On-site customer copy room / compliance print operation assessment, supplementation, or full takeover. Service line distinct from job-shop production.
- `direct_mail` — Variable-data print + USPS-compliant mail + EDDM. Often combined with `digital_print` in practice; tagged separately when the mail/distribution scope is the primary deliverable.

**Cross-division rules:**

- **Atomic units (substrates, workflows, labor, fulfillment) and products are division-tagged.** Each entry has exactly one division. When an atomic unit serves multiple divisions (e.g., a paper stock used in both reprographics and digital print), author it once under the most-canonical division and let cross-division product compositions reference it.
- **Industries are cross-division.** One industry entry per ICP. Industries list `typical_products:` that may span multiple divisions (AEC industry references LFG barricade graphics AND reprographics spec books AND digital print presale brochures).
- **Use cases are cross-division.** One use case can bundle products from multiple divisions (sales-center-buildout bundles LFG wall graphics + reprographics presentation boards + digital print brochures).
- **Master / specialization stays within-division.** A product cannot specialize from a master in a different division.

**Authoring directive when a new division is added:**

When the next division is built out (probably `reprographics`), follow this order:
1. Add the division's L1 product-type parents to `product_type` enum
2. Author the division's atomic units (substrates, workflows, labor specific to that division)
3. Author the division's products (each tagged with the new division)
4. Update industry entries with cross-division product references where applicable
5. Update use cases with cross-division product bundling where applicable
6. Run linter to confirm cross-division references resolve

Each new division adds entries; the framework doesn't need restructuring.

**Note on folder naming:** the KB folder is `honblue knowledge base/` (renamed from `lfg-knowledge base/` in sub-batch 26 to get ahead of multi-division reality). All entries currently scoped to `division: lfg`; the directory name no longer constrains the scope.

---

## `variants` — substrate SKU-level variation (sub-batch 29)

For substrate entries that bundle multiple SKU variants under a single use-case-tuned ID, the `variants` array captures the stocking + selection axes. The intake UI reads `variants[]` to populate per-product substrate pickers with thickness / surface / color / cast-vs-extruded discriminators.

**When to use a `variants[]` array vs. authoring separate substrate entries:**

- **Same use case, different SKU**: variants[] (e.g., `acrylic-dimensional` covers 1/4", 3/8", 1/2", 3/4", 1", 1.25", 1.5", 2", 3" all as variants — the use case is "premium routed dimensional letter," and the rep picks thickness during quoting).
- **Different use case, even if same material**: separate entries (e.g., `acrylic-backlit-face` is a separate entry from `acrylic-dimensional` because backlit channel letter face is a different use case with different stocking + workflow + composition).

**Fields commonly present per variant:**

| Field | Type | Notes |
|---|---|---|
| `id` | string | unique within the variants[] array; kebab-case |
| `thickness` | string | e.g., "1/4 in", "4 mm", "10 mil" |
| `surface` | enum or string | gloss / matte / non-glare / brushed / mirror / texture / specialty |
| `color` | string | clear / translucent_white / black / white / opaque-color-family / mirrored |
| `cast_or_extruded` | enum | cast / extruded / N/A (for non-acrylic) |
| `grade` | string | sign_grade / general_purpose / architectural / specialty |
| `manufacturer_sku` | string | brand-specific SKU when known (helps Stan stocking conversations) |
| `notes` | string | one-line stocking / use note |

Not every field applies to every variant — the array is open-form; populate what's known. Variants without spec sheets get a `confidence` flag.

**Example (`acrylic-dimensional.md`):**

```yaml
variants:
  - id: 1-4-clear-cast
    thickness: 1/4 in
    surface: gloss
    color: clear
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Workhorse dimensional letter"
  - id: 1-2-clear-cast
    thickness: 1/2 in
    surface: gloss
    color: clear
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Premium dimensional letter; CNC routed"
  - id: 1-4-colored-cast
    thickness: 1/4 in
    surface: gloss
    color: opaque_color_family
    cast_or_extruded: cast
    grade: sign_grade
    notes: "Branded colors; P95 series typical"
```

Applies to `acrylic-*`, `pvc-*`, `acm-*` substrate entries (sub-batch 29). Other substrate families may adopt variants[] as needed.

---

## `sme_questions` — open SME review items attached to entries (sub-batch 30)

Each KB entry can carry an `sme_questions[]` array of structured open items requiring SME input. The forthcoming SME quiz app reads these arrays to surface bite-sized questions to assigned SMEs and routes their answers back to a review queue. See `_sme-feedback-design.md` for the full design.

**Question item structure:**

```yaml
sme_questions:
  - id: q-stocking-1                       # unique within entry; kebab-case
    question: "<one-sentence SME-facing question>"
    context: |
      What we currently believe + what we need from the SME.
    owner: stan                            # SME role enum (below)
    priority: critical                     # critical / high / medium / low
    answer_format: structured              # see Answer formats below
    answer_schema: { ... }                 # only for structured / multi_select
    estimated_time_min: 3
    status: open                           # open / answered / pending_review / closed
    last_asked: 2026-06-08
    last_asked_to: stan
    answered_at: null
    answered_by: null
    answer: null
    proposed_edit_id: null                 # links to _sme-feedback/pending/
```

**`owner` enum (SME role):**
- `stan` — operations / stocking / substrate inventory
- `dave` — production / press operator / fabrication operator
- `install_lead` — install discipline / Hawaii field reality / mounting protocols
- `finishing_operator` — workflow settings / lamination / sub-mode assignments
- `sales` — customer-facing positioning / intake script wording / pricing tiers
- `marketing` — brand positioning / value props / Design Partners
- `legal` — T&C clauses / compliance language
- `henry` — strategy / cross-cutting decisions

**`priority` enum:**
- `critical` — blocks customer-facing claim accuracy; the SME-pending items that cap confidence at 7
- `high` — blocks operational planning or cross-product confidence elevation
- `medium` — refines an entry but doesn't block use
- `low` — nice-to-have; deferrable

**`answer_format` enum:**
- `yes_no` — single boolean; UI is two buttons
- `validate_only` — confirm whether current entry content is correct; UI shows the content + "Is this correct?"
- `multi_select` — pick one or more from a list; UI is checkboxes
- `structured` — fill specific fields per `answer_schema`; UI is typed form
- `free_text` — open-ended; UI is textarea

**`answer_schema` shape** (required only for `structured` and `multi_select`): an object whose keys name the fields the SME fills, and whose values name field types:
- `yes_no` — boolean button group
- `yes_no_partial` — three-state (yes / partial / no)
- `free_text` — text input
- `integer` — number input
- `[array, of, strings]` — multi-select with these as options

**`status` enum:**
- `open` — awaiting SME response
- `answered` — SME responded; proposed edit drafted
- `pending_review` — proposed edit in Henry's review queue
- `closed` — accepted (edit applied + confidence bumped) OR denied (annotated)

**SME response options (the 4-button set):**
- **Validate** — confirm current content correct; increments confidence_score, marks closed
- **Clarify** — provide corrected / additional detail; opens answer_format input; queues proposed edit
- **Reassign** — not my area; route to SME's nominee; status stays open
- **Defer** — right person but need to check; snoozes 7 days

---

## `source_type` — the provenance discipline

Every entry has `source_type` in YAML, and every major section in the body is tagged with the source type that applies to it.

- `manufacturer_stated` — directly from manufacturer datasheet, warranty doc, or technical bulletin. Authoritative for spec; mainland-condition based unless noted.
- `industry_standard` — generally accepted LFG industry practice. Sources include PRINTING United Alliance materials, PDAA installer certification curriculum, 3M MCS warranty program documentation, and trade publication consensus.
- `honblue_standard` — HONBLUE's internal practice, settings, expectations, or field-verified observations. The proprietary layer. Only this layer is authoritative for Hawaii conditions and HONBLUE-specific outcomes.

In entry bodies, tag each section with the applicable source type like this:

```markdown
## Hawaii field reality [honblue_standard]

(Content sourced from HONBLUE field observation...)

## Manufacturer warranty [manufacturer_stated]

(Content sourced from 3M MCS documentation...)
```

Mixed sources in a single section: use the most-restrictive (i.e., `manufacturer_stated` if any of the content is, since that's most rigorously sourced).

---

## `certifications`

Industry certifications relevant to a substrate, labor type, or application. Used as a YAML list field on relevant entries.

- `3m_mcs` — 3M Matched Component System warranty eligible (substrate-level, applied across the assembly when correctly composed)
- `uasg` — United Application Standards Group certified (installer-level)
- `pdaa_master` — PDAA Master Certified (installer-level, vehicle graphics specialty)
- `pdaa_certified` — PDAA Certified (installer-level, vehicle graphics general)
- `ada_compliant` — meets ADA accessibility code requirements (assembly-level, for applicable signage)
- `class_a_fire` — Class A fire-rated material (substrate-level, for interior commercial applications)
- `astm_slip_resistant` — meets ASTM slip-resistance standards (floor graphic-level)

---

## `confidence_score` — sourcing strength rubric

Every entry has a `confidence_score` field (1-10) that reflects how strongly the entry is sourced. This is independent of `status` (which tracks SME review state) and `source_type` (which tracks the primary source category). Confidence specifically measures: *how much should the reader trust this entry's content before SME review confirms it?*

**Rubric:**

- **9-10:** Sourced from current, official manufacturer/standards documentation actually accessed and cited. Multiple corroborating authoritative sources. Specs cited verbatim with document name and version date.
- **7-8:** Sourced from authoritative documentation but with gaps. The current product bulletin was located and cited, but some referenced documents (warranty matrix, version-specific bulletins) couldn't be verified as current.
- **5-6:** Sourced from a mix of manufacturer documentation snippets and reputable secondary sources (distributor catalogs, industry curriculum descriptions, trade press citing specs). Content is correct on substance but not every spec was verified against the original bulletin.
- **3-4:** Limited authoritative sourcing. Drawing primarily from industry-consensus knowledge and product mentions in trade publications. Treat the entry as a structural placeholder pending SME review or manufacturer doc access.
- **1-2:** No authoritative source confirmed. Entry exists for structural completeness only. Every spec needs verification before use.

**Decision rules:**

- Entries below confidence 5 are NOT safe for customer-facing collateral without SME review.
- Entries below confidence 3 should probably be deferred until better sources are available.
- `confidence_score` can be raised when better sources are added; should be lowered if a previously-cited source is found to be outdated or wrong.
- `confidence_notes` is required when confidence is below 8 — must explain what's driving the score down so future review knows what to address.

**Relationship to `status`:**

Confidence and status track different things. An entry can be confidence 9 (well-sourced from 3M) but still `status: draft` (not yet SME-reviewed for HONBLUE-specific layer). An entry can be confidence 4 (weakly sourced) but `status: sme-reviewed` (Stan saw it and confirmed structure even though the citations are thin). Both fields are tracked independently.

---

## `division`

Which HONBLUE division owns the work. Most LFG entries will be `lfg`, but cross-division work happens.

- `lfg` — Large Format Graphics (primary owner for this KB)
- `aec` — Architectural, Engineering & Construction (some signage overlap)
- `cp` — Commercial Print
- `dp` — Digital Print
- `hb_maui` — Maui location
- `dispatch` — Dispatch division

---

## `production_mode`

For application compositions. Whether HONBLUE produces the work in-house, outsources to a partner, or splits production.

- `in_house` — HONBLUE produces start to finish
- `outsourced` — HONBLUE resells; partner produces
- `hybrid` — HONBLUE produces some components; partner produces others (e.g., HONBLUE prints graphics, partner provides hardware)

When `outsourced` or `hybrid`, the `outsource_partner` field should be populated. Current known outsource partners visible in vendor relationships: `orbus`, `ws_display`, `testrite`. Extend deliberately as new partners surface.

---

## Substitute substrate tiers

For substrate entries. The `substitute_substrates` field is tiered to capture Hawaii's real-world sourcing constraints (backorders, supply gaps, freight delays).

- `direct_equivalent` — functionally identical, same warranty tier, drop-in replacement. Switching does not change customer outcome. Example: Avery MPI 1105 ↔ Orafol 3951 ↔ 3M IJ180Cv3 within their respective warranty systems.
- `acceptable_substitute` — slightly different spec (durability, gloss, conformability) but appropriate for the same use context. Customer outcome marginally affected; document the difference.
- `emergency_substitute` — downgrade tier. Use when nothing better is available; customer should be informed of the durability or quality trade-off. Often calendered vinyl as a stand-in for cast, or a lower-warranty laminate.

**Critical:** the `substitute_notes` field captures warranty implications of substitution. Mixing component systems (3M substrate with Avery laminate) typically breaks the manufacturer's matched-component warranty. The notes field must document this explicitly so reps don't accidentally substitute themselves out of MCS/ICS coverage.

---

## Caldera profiles

For workflow entries (print workflows specifically). The `caldera_profile` field captures the actual profile name in HONBLUE's RIP — this is what drives what the press does for a given substrate.

Why this matters: press settings are not really "in the press" — they're in Caldera. The Caldera profile is the operational truth for a workflow + substrate combination. SMEs reviewing print workflow entries should populate this field with actual profile names.

First-pass: leave as placeholder. SME review (press operator) populates.

---

## Extending vocabularies

If a real-world entry doesn't fit:

1. Don't invent a value silently. Use the closest existing value and flag the gap.
2. Raise it in the next SME session or update batch.
3. If extension is warranted, add the new value here, document why, and update affected entries.

The point of a controlled vocabulary is queryability and SKU-ification. Every silent invention is a silent break in the system.

---

## Aliases and canonical naming

Every entry has an `aliases:` field in its YAML frontmatter. The purpose is to capture all the alternative terms — customer language, vendor jargon, common abbreviations, regional naming variations — that should map to the same canonical entry. This makes the KB robust against the way different buyers, sales reps, and SMEs refer to the same thing.

### What goes in aliases

- **Customer-language variations**: "car wrap" → `fleet-wrap`; "wall wrap" → `wall-graphic`; "yard sign" → `coroplast` or `flat-sign`
- **Industry jargon vs. plain English**: "SEG fabric" / "tensioned fabric display" → `fabric-seg-banner`
- **Vendor brand naming**: "Sintra" → `pvc-sintra`; "Dibond" → `acm-dibond`; "Plexiglas" → `acrylic-sheet`
- **Common abbreviations and short forms**: "ACM" → `acm-dibond`; "PVC" → `pvc-sintra`
- **Regional or Hawaii-specific terms** if they exist

### What does NOT go in aliases

- **Hierarchical relationships** (broader/narrower terms) — these belong in the `application_type` parent + subtype taxonomy, not aliases. "Vehicle graphics" is the parent category that contains `fleet-wrap`, `vehicle-decal`, etc.; it's not an alias for any single subtype.
- **Distinct-but-related concepts** — "wall vinyl" (printed adhesive vinyl, `wall-graphic`) and "wallcovering" (traditional wallpaper/textile, `wallpaper-b2b`) are different products; they should be separate entries with cross-references in their "When not to use" sections, not aliases of each other.
- **Misspellings** — leave those for the chatbot fuzzy-matching layer to handle.

### Canonical naming policy

- The `display_name` uses the canonical industry-standard term. Example: `display_name: 3M Scotchcal Luster Overlaminate 8519` (canonical product name).
- The `id` uses a slug-form of the canonical term that's stable and unambiguous. Example: `id: 3m-8519-laminate`.
- Aliases capture every other term that buyers, reps, or SMEs might use. Example: `aliases: [Scotchcal 8519, 8519 luster, luster laminate, 3M luster laminate]`.

### How aliases get used downstream

- **Intake form**: when a customer types or selects "car wrap" the system maps it to `fleet-wrap` and routes accordingly.
- **Chatbot**: a query for "how durable is Sintra" can match the `pvc-sintra` entry via alias.
- **Sales-rep search**: rep typing "luster lam" finds the laminate entries.

### Maintenance

- Add aliases incrementally as terms surface (customer questions, sales-rep usage patterns, SME conversation). The list grows over time.
- When two entries' aliases would collide (same alias maps to two entries), that's a signal those entries may need disambiguation in the entry text itself, or the alias may need to be more specific.
- Don't add aliases that aren't actually used by anyone — speculative aliases create noise.

---
