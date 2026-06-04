// Single source of truth for KB enum value lists on the frontend, hardcoded from
// lfg-knowledge-base/_vocabularies.md (schema v1.0). Dropdowns and filter chips
// read from here so the UI and the KB stay in lockstep without a runtime fetch.
//
// When _vocabularies.md changes, update this file to match. The API still serves
// the authoritative entry data; these are the closed value lists the UI offers.
//
// Each labeled list is an array of { id, label } so components can render the
// human label while keying off the canonical enum/entry id.

/**
 * @typedef {{ id: string, label: string }} EnumOption
 */

/**
 * The 13 L1 product parents (product_type.parent). First 12 are production
 * products; `services` is the customer-facing services parent.
 * @type {EnumOption[]}
 */
export const PRODUCT_PARENTS = [
  { id: "banners", label: "Banners" },
  { id: "rigid_signs", label: "Rigid Signs" },
  { id: "dimensional_signs", label: "Dimensional Signs" },
  { id: "illuminated_signs", label: "Illuminated Signs" },
  { id: "ada_and_wayfinding", label: "ADA & Wayfinding" },
  { id: "vehicle_graphics", label: "Vehicle Graphics" },
  { id: "wall_graphics_and_coverings", label: "Wall Graphics & Coverings" },
  { id: "window_graphics", label: "Window Graphics" },
  { id: "floor_graphics", label: "Floor Graphics" },
  { id: "stickers_and_labels", label: "Stickers & Labels" },
  { id: "tradeshow_and_event", label: "Tradeshow & Event" },
  { id: "pop_and_retail", label: "POP & Retail" },
  { id: "services", label: "Services" },
];

/**
 * The 9 ICP-aligned industries. `id` is the KB entry id (kebab-case, matches
 * `typical_industries` cross-references); `enumValue` is the `industry_type`
 * enum (snake_case); `label` is the display name.
 * @type {Array<{ id: string, enumValue: string, label: string }>}
 */
export const INDUSTRY_TYPES = [
  { id: "aec", enumValue: "aec", label: "Architecture, Engineering & Construction" },
  { id: "hospitality", enumValue: "hospitality", label: "Hospitality, Hotels & Resorts" },
  { id: "healthcare", enumValue: "healthcare", label: "Healthcare & Medical" },
  { id: "government", enumValue: "government", label: "Government & Public Sector" },
  { id: "nonprofit-education", enumValue: "nonprofit_education", label: "Nonprofit & Education" },
  { id: "corporate", enumValue: "corporate", label: "Corporate & Marketing" },
  { id: "agencies", enumValue: "agencies", label: "Advertising & Creative Agencies" },
  { id: "retail", enumValue: "retail", label: "Retail Chains & Franchises" },
  { id: "financial-services", enumValue: "financial_services", label: "Financial Services" },
];

/**
 * `use_context` — the buyer's situation; drives substrate/workflow/durability.
 * @type {EnumOption[]}
 */
export const USE_CONTEXT = [
  { id: "indoor_temporary", label: "Indoor — temporary" },
  { id: "indoor_permanent", label: "Indoor — permanent" },
  { id: "outdoor_event_short", label: "Outdoor — short event (1–7 days)" },
  { id: "outdoor_temporary", label: "Outdoor — temporary (weeks–months)" },
  { id: "outdoor_permanent", label: "Outdoor — permanent (years)" },
  { id: "fleet", label: "Fleet (vehicle)" },
  { id: "marine_adjacent", label: "Marine-adjacent" },
  { id: "wayfinding", label: "Wayfinding" },
  { id: "floor_traffic", label: "Floor traffic" },
  { id: "pop_retail", label: "POP / retail" },
  { id: "regulated_ada", label: "ADA-regulated" },
];

/**
 * `durability_class` / `durability_expectation` — HONBLUE expected lifespan in
 * Hawaii conditions (not mainland manufacturer spec).
 * @type {EnumOption[]}
 */
export const DURABILITY_CLASS = [
  { id: "ephemeral", label: "Ephemeral (<30 days)" },
  { id: "short", label: "Short (1–6 months)" },
  { id: "medium", label: "Medium (6 mo–2 yr)" },
  { id: "long", label: "Long (2–5 yr)" },
  { id: "permanent", label: "Permanent (5+ yr)" },
];

/**
 * `production_mode` / `default_production_mode` — in-house vs. outsource posture.
 * @type {EnumOption[]}
 */
export const PRODUCTION_MODE = [
  { id: "in_house", label: "In-house" },
  { id: "outsourced", label: "Outsourced" },
  { id: "hybrid", label: "Hybrid" },
];

/**
 * `complexity` — how standardized the work is (compositions + labor entries).
 * @type {EnumOption[]}
 */
export const COMPLEXITY = [
  { id: "standard", label: "Standard" },
  { id: "custom", label: "Custom" },
  { id: "high_touch", label: "High-touch" },
  { id: "custom_simplex", label: "Custom — simplex (composes from existing KB)" },
  { id: "custom_complex", label: "Custom — complex (needs new capabilities)" },
];

/**
 * `substrate_tier` — tier tag on a product's eligible_substrates roster.
 * @type {EnumOption[]}
 */
export const SUBSTRATE_TIER = [
  { id: "budget", label: "Budget" },
  { id: "standard", label: "Standard" },
  { id: "premium", label: "Premium" },
  { id: "specialty", label: "Specialty" },
];

/**
 * `site_survey.requirement` — does a product need a site visit before quoting?
 * @type {EnumOption[]}
 */
export const SITE_SURVEY_REQUIREMENT = [
  { id: "never", label: "Never (quote from spec)" },
  { id: "conditional", label: "Conditional (ask qualifying questions)" },
  { id: "always", label: "Always (site visit required)" },
];

/**
 * `status` — entry review state.
 * @type {EnumOption[]}
 */
export const STATUS = [
  { id: "draft", label: "Draft" },
  { id: "sme-reviewed", label: "SME-reviewed" },
  { id: "verified", label: "Verified" },
];

/**
 * `source_type` — provenance discipline (entry-level + per body section).
 * @type {EnumOption[]}
 */
export const SOURCE_TYPE = [
  { id: "manufacturer_stated", label: "Manufacturer-stated" },
  { id: "industry_standard", label: "Industry-standard" },
  { id: "honblue_standard", label: "HONBLUE-standard" },
];

/**
 * `customization_flag` — customization_scope flag values. Note: unquoted yes/no
 * parse as YAML 1.1 booleans true/false; treat true≡"yes", false≡"no".
 * @type {EnumOption[]}
 */
export const CUSTOMIZATION_FLAG = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
  { id: "limited", label: "Limited" },
];

/** Build an id→label lookup from a labeled enum list. */
export function labelMap(options) {
  return Object.fromEntries(options.map((o) => [o.id, o.label]));
}

/** Look up a human label for an enum id, falling back to a humanized id. */
export function labelFor(options, id) {
  const hit = options.find((o) => o.id === id);
  if (hit) return hit.label;
  return String(id ?? "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());
}

// ---------------------------------------------------------------------------
// Shared JSDoc typedefs (shapes returned by the KB API / used across the app).
// ---------------------------------------------------------------------------

/**
 * A parsed body section keyed by H2 heading.
 * @typedef {Object} BodySection
 * @property {string} heading       Heading text, `[source_type]` tag stripped
 * @property {string|null} sourceType  e.g. "honblue_standard"; null if untagged
 * @property {string} content       Section body Markdown (trimmed)
 */

/**
 * A KB entry as returned by GET /api/kb/entry/:type/:id.
 * @typedef {Object} Entry
 * @property {string} id
 * @property {string} entryType     "substrate" | "workflow" | "labor" | "fulfillment" | "product" | "industry" | "useCase" | "reference"
 * @property {string} displayName
 * @property {Object} frontmatter   Full parsed YAML frontmatter
 * @property {string} [body]        Raw Markdown body (entry endpoint only)
 * @property {BodySection[]} bodySections
 * @property {string|null} tooltipBlurb
 */

/**
 * One row of a product's eligible_substrates roster.
 * @typedef {Object} EligibleSubstrate
 * @property {string} id            Substrate entry id
 * @property {("budget"|"standard"|"premium"|"specialty")} tier
 * @property {string} [use_context]
 * @property {string} [notes]
 */

/**
 * A composition recipe inside products[].typical_compositions[].
 * @typedef {Object} Composition
 * @property {string} name
 * @property {string} use_context
 * @property {string} description
 * @property {("in_house"|"outsourced"|"hybrid")} production_mode
 * @property {string} [outsource_partner]
 * @property {Array<{ id: string, role?: string }>} [substrates]
 * @property {Array<{ id: string, role?: string }>} [workflows]
 * @property {Array<{ id: string, role?: string }>} [labor]
 * @property {Array<{ id: string, role?: string }>} [fulfillment]
 * @property {("short"|"medium"|"long"|"permanent")} [durability_expectation]
 * @property {string} [complexity]
 * @property {string[]} [certifications]
 */

/**
 * Quote/pricing UI state (the estimator is stubbed; numbers are mock for now).
 * @typedef {Object} PricingState
 * @property {string} productId
 * @property {string} [substrateId]
 * @property {string} [useContext]
 * @property {number} [quantity]
 * @property {{ widthIn?: number, heightIn?: number }} [dimensions]
 * @property {string[]} [finishing]
 * @property {number} [estimatedTotal]  Mock total from the stubbed estimator
 */

export {};
