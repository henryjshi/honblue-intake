// Estimator contract (P2-A). The stub today and the future n8n webhook BOTH speak
// this single request/response shape, so the swap (src/lib/estimator/index.js) is
// one line. State trigger rules follow lfg-intake-spec-v3-kb-refined.md §2.2.

export const PRICING_STATES = { PRICED: "PRICED", PRELIMINARY: "PRELIMINARY", NEEDS_QUOTE: "NEEDS_QUOTE" };

/**
 * @typedef {Object} EstimateRequest
 * @property {Object} product       Full KB product entry frontmatter (site_survey,
 *                                  size_constraints, customization_scope,
 *                                  default_production_mode, …). `isCustom` flags the
 *                                  Custom / Specialist Consult intake.
 * @property {Object} composition   Resolved composition object (name, production_mode,
 *                                  complexity, substrates).
 * @property {Object} formAnswers   { qtyNew, qtyReprint, widthIn, heightIn,
 *                                  substrateTier, substrateId, finishingId,
 *                                  indoorOutdoor, glassType?, installSide?,
 *                                  surveyTriggered?,
 *                                  glassType?: "standard"|"tinted_standard"|"tinted_anti_reflective"|"tinted_scratch_resistant"|"low_e"|"tempered"|"double_pane"|"not_sure"|null,
 *                                  installSide?: "inside"|"outside"|"not_sure"|null,
 *                                  glassNeedsVerification?: boolean,
 *                                  filesState?: "print_ready"|"partial"|"design"|"catalog"|"none" (quality axis; legacy "send_link"/"upload" → print_ready),
 *                                  siteSurveyWaived?: boolean,
 *                                  isRush?: boolean,
 *                                  standardLeadDays?: number }
 * @property {Object} customer      { industry, installAddress }
 */

/**
 * @typedef {Object} EstimateLine
 * @property {string} label
 * @property {number} amount
 */

/**
 * @typedef {Object} EstimateResponse
 * @property {"PRICED"|"PRELIMINARY"|"NEEDS_QUOTE"} state
 * @property {number} [amount]                 for PRICED
 * @property {number} [rangeLow]               for PRELIMINARY
 * @property {number} [rangeHigh]              for PRELIMINARY
 * @property {string} [reasonText]             rep-facing internal reason
 * @property {string} [reasonCustomerFacing]   customer-language reason (Customer Quote uses this)
 * @property {EstimateLine[]} breakdown        line items (Material / Print / Setup / Finish / Install)
 * @property {{pct:number, amount:number}} [rushSurcharge]  present when request.isRush
 * @property {"stub"|"n8n"|"future"} source
 */

export {};
