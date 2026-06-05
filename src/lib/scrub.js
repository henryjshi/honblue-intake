// Customer-language scrub (P12 / Batch 5). Rep-internal terms must never reach the
// Customer Quote / Email / Install Portal. scrubText() powers a dev-mode runtime lint
// and the automated test (src/__tests__/customerQuoteScrub.test.js).

// Whole-word, case-insensitive blocklist of rep-internal jargon.
export const BLOCKLIST = [
  "partner", "outsource", "outsourced", "third-party", "third party",
  "vendor", "subcontract", "subcontracted", "sme-pending", "hybrid",
];

const RE = new RegExp(`\\b(${BLOCKLIST.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "gi");

/** Returns the distinct blocklisted terms found in `text` (lowercased), or []. */
export function scrubText(text) {
  if (!text) return [];
  const hits = String(text).match(RE) || [];
  return [...new Set(hits.map((h) => h.toLowerCase()))];
}

// Customer-facing reason copy (moved here so the scrub test can import it). Prefer the
// estimator's reasonCustomerFacing; else map the rep reasonText to plain customer language
// so no rep jargon ("site survey required", "seaming", "partner") leaks onto the quote.
export function customerReasonText(est) {
  if (!est) return "once we finalize the spec with you";
  if (est.reasonCustomerFacing) return est.reasonCustomerFacing;
  const r = String(est.reasonText || "").toLowerCase();
  if (/site survey|measure on-site/.test(r)) return "once we measure on-site";
  if (/seam|54|dimension|oversize/.test(r)) return "once we confirm final dimensions";
  if (/custom|complex|planner|scope/.test(r)) return "once our planner finalizes the spec";
  if (/partner|outsourc|specialty/.test(r)) return "once we confirm specialty pricing";
  if (/low-e|glass|treated/.test(r)) return "once we verify your glass type";
  return "once we finalize the spec with you";
}
