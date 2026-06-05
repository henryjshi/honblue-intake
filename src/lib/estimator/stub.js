// Stubbed estimator (P2-A). Pure function over the EstimateRequest contract — no app
// imports — so the eventual n8n webhook (same request → same response) drops in cleanly.
// State trigger rules: lfg-intake-spec-v3-kb-refined.md §2.2.

/** @typedef {import("./contract.js").EstimateRequest} EstimateRequest */
/** @typedef {import("./contract.js").EstimateResponse} EstimateResponse */

const n = (v) => { const x = parseFloat(v); return isNaN(x) ? 0 : x; };
const firstInt = (s) => { const m = String(s || "").match(/\d+/); return m ? parseInt(m[0], 10) : null; };
const oneLine = (s) => String(s || "").replace(/\s+/g, " ").trim();
const firstWord = (s, d) => String(s || d || "").trim().split(/\s+/)[0] || d;

// rep reason kind → customer-language phrase (Customer Quote uses reasonCustomerFacing).
const CUSTOMER_REASON = {
  survey: "once we measure on-site",
  oversize: "once we confirm seaming for the large-format size",
  outsourced: "your rep will confirm pricing before production begins",
  hybrid: "once we confirm the production plan",
  complexity: "once we finalize the custom scope",
  custom: "your rep will confirm before production begins",
  design: "once we finalize design hours",
  glass: "once we verify your glass type",
  generic: "once we finalize the details",
};

function mkBreakdown(base) {
  // 5 stubbed line items (proportional split of the mock base).
  return [["Material", 0.4], ["Print", 0.2], ["Setup", 0.1], ["Finish", 0.1], ["Install", 0.2]]
    .map(([label, pct]) => ({ label, amount: Math.round(base * pct) }));
}

/**
 * @param {EstimateRequest} req
 * @returns {EstimateResponse}
 */
export function getEstimate(req) {
  const { product = {}, composition = {}, formAnswers = {} } = req || {};
  const mode = firstWord(composition.production_mode || product.default_production_mode, "in_house");
  const complexity = firstWord(composition.complexity, "standard");
  const ss = product.site_survey || {};
  const ssReq = ss.requirement || "never";
  const sc = product.size_constraints || {};
  const cs = product.customization_scope || {};

  // Mock amount: sqft × (qtyNew + qtyReprint) × 12.
  const qty = n(formAnswers.qtyNew) + n(formAnswers.qtyReprint);
  const w = n(formAnswers.widthIn), h = n(formAnswers.heightIn);
  const sqftEach = (w > 0 && h > 0) ? (w * h) / 144 : 0;
  const base = Math.round(sqftEach * (qty || 1) * 12);
  const breakdown = mkBreakdown(base);

  const seamAbove = firstInt(sc.seaming_required_above);
  const overSeam = seamAbove != null && Math.max(w, h) > seamAbove;
  const csLimitedManual = Object.values(cs).some((v) => v === "limited") && /manual|planner|quote/i.test(cs.pricing_implication || "");

  let state, kind, reasonText;
  // STATE 3 — NEEDS MANUAL QUOTE (§2.2)
  if (mode === "outsourced") { state = "NEEDS_QUOTE"; kind = "outsourced"; reasonText = "Outsourced production — no internal rates to apply."; }
  else if (complexity === "custom_complex") { state = "NEEDS_QUOTE"; kind = "complexity"; reasonText = "Custom/complex recipe — new components or workflows required."; }
  else if (ssReq === "always") { state = "NEEDS_QUOTE"; kind = "survey"; reasonText = ss.conditions ? `Site survey required — ${oneLine(ss.conditions)}` : "Site survey required before quoting."; }
  else if (product.isCustom) { state = "NEEDS_QUOTE"; kind = "custom"; reasonText = "Specialist consult — planner will price."; }
  else if (csLimitedManual) { state = "NEEDS_QUOTE"; kind = "complexity"; reasonText = oneLine(cs.pricing_implication); }
  // STATE 2 — PRELIMINARY (§2.2)
  else if (overSeam) { state = "PRELIMINARY"; kind = "oversize"; reasonText = sc.oversize_handling ? oneLine(sc.oversize_handling) : `Exceeds ${seamAbove} in unseamed — seam surcharge to confirm.`; }
  else if (mode === "hybrid") { state = "PRELIMINARY"; kind = "hybrid"; reasonText = "Hybrid production — partner-produced portion to confirm."; }
  else if (ssReq === "conditional" && formAnswers.surveyTriggered) { state = "PRELIMINARY"; kind = "survey"; reasonText = ss.conditions ? oneLine(ss.conditions) : "Site survey advisable — confirm scope on-site."; }
  else if (["custom", "custom_simplex", "high_touch"].includes(complexity)) { state = "PRELIMINARY"; kind = "complexity"; reasonText = cs.pricing_implication ? oneLine(cs.pricing_implication) : "Custom scope adjustments — recipe known."; }
  // STATE 1 — AUTO-PRICED
  else { state = "PRICED"; }

  // Design files → at least PRELIMINARY (hours pending review).
  if (formAnswers.filesState === "design" && state === "PRICED") { state = "PRELIMINARY"; kind = "design"; reasonText = "Design hours pending review"; }
  // P17: glass compatibility verification (Low-E / double-pane) → at least PRELIMINARY.
  if (formAnswers.glassNeedsVerification && state === "PRICED") { state = "PRELIMINARY"; kind = "glass"; reasonText = "Glass compatibility verification needed"; }
  // Site survey waived (rep override) → annotate rep reason; state unchanged.
  if (formAnswers.siteSurveyWaived) reasonText = (reasonText ? reasonText + " · " : "") + "Site survey waived (rep override)";

  // Rush surcharge (estimator-supplied). 30% on the mock base; bumps amount/range.
  const rush = !!formAnswers.isRush;
  const rushSurcharge = rush ? { pct: 30, amount: Math.round(base * 0.30) } : undefined;
  const bump = rush ? 1.3 : 1;

  if (state === "PRICED") return { state, amount: Math.round(base * bump), breakdown, ...(rushSurcharge ? { rushSurcharge } : {}), source: "stub" };
  const reasonCustomerFacing = CUSTOMER_REASON[kind] || CUSTOMER_REASON.generic;
  if (state === "PRELIMINARY") return { state, rangeLow: Math.round(base * 0.8 * bump), rangeHigh: Math.round(base * 1.2 * bump), reasonText, reasonCustomerFacing, breakdown, ...(rushSurcharge ? { rushSurcharge } : {}), source: "stub" };
  return { state, reasonText, reasonCustomerFacing, breakdown, source: "stub" };
}
