// P12 customer-language scrub test (Batch 5). Guards that rep-internal jargon (partner,
// outsource, hybrid, vendor, …) never reaches the customer-facing copy the Customer Quote
// renders — including for outsourced + hybrid products. Fails if a dev pipes rep language
// into the customer copy (e.g. a partner-named pricing reason).
//
// Note: the Customer Quote is rendered deep inside the monolithic App (password gate +
// react-query + multi-stage navigation), so a full DOM mount isn't practical to drive
// headlessly. This test instead exercises the exact customer-copy functions/strings the
// quote uses (customerReasonText + the per-state price lines) — the surface a leak comes
// through — plus a positive control proving the scrub detects planted terms.

import { describe, it, expect } from "vitest";
import { BLOCKLIST, scrubText, customerReasonText } from "../lib/scrub.js";
import { getEstimate } from "../lib/estimator/index.js";

// Mirror the per-product customer-facing pricing line rendered on the Customer Quote.
function customerPriceLine(est) {
  if (est.state === "PRICED") return `$${est.amount} Confirmed`;
  if (est.state === "PRELIMINARY") return `From $${est.rangeLow} — final ${customerReasonText(est)}`;
  return "Pricing to follow — your rep will confirm before production begins";
}

const baseProduct = { site_survey: { requirement: "never" }, size_constraints: {}, customization_scope: {} };
const fa = { qtyNew: 1, qtyReprint: 0, widthIn: 48, heightIn: 36 };
const scenarios = {
  outsourced: { product: baseProduct, composition: { production_mode: "outsourced", complexity: "standard", outsource_partner: "ws_display" }, formAnswers: fa, customer: {} },
  hybrid: { product: baseProduct, composition: { production_mode: "hybrid", complexity: "standard", outsource_partner: "orbus" }, formAnswers: fa, customer: {} },
  in_house: { product: baseProduct, composition: { production_mode: "in_house", complexity: "standard" }, formAnswers: fa, customer: {} },
};

// Static customer-facing copy the quote renders verbatim.
const STATIC_CUSTOMER_COPY = [
  "Pricing provided by your representative. Items shown as “From …” or “pricing to follow” are finalized before production begins.",
  "Lifespans are typical Hawaii ranges — UV, salt air, and humidity reduce outdoor lifespans versus mainland estimates.",
  "Pricing to follow — your rep will confirm before production begins",
  "* Subject to confirmation by your rep.",
];

describe("customer-language scrub", () => {
  it("detects planted blocklist terms (positive control)", () => {
    expect(scrubText("Produced by our partner; some work is outsourced to a third-party vendor.").sort())
      .toEqual(["outsourced", "partner", "third-party", "vendor"]);
    expect(scrubText("clean customer copy with no jargon")).toEqual([]);
    // whole-word: "partnership" should NOT match "partner"
    expect(scrubText("a strong partnership")).toEqual([]);
  });

  it("customer price line is clean for every production mode (incl. outsourced/hybrid)", () => {
    for (const [name, req] of Object.entries(scenarios)) {
      const est = getEstimate(req);
      const line = customerPriceLine(est);
      expect(scrubText(line), `scenario ${name} → "${line}"`).toEqual([]);
    }
  });

  it("hybrid PRELIMINARY reason does not leak 'partner'/'hybrid'", () => {
    const est = getEstimate(scenarios.hybrid);
    expect(est.state).toBe("PRELIMINARY");
    expect(scrubText(customerReasonText(est))).toEqual([]);
  });

  it("static customer-facing copy is clean", () => {
    expect(scrubText(STATIC_CUSTOMER_COPY.join(" "))).toEqual([]);
  });

  it("BLOCKLIST includes the rep-internal terms", () => {
    for (const t of ["partner", "outsource", "outsourced", "hybrid", "vendor", "subcontract", "sme-pending", "third-party"]) {
      expect(BLOCKLIST).toContain(t);
    }
  });
});
