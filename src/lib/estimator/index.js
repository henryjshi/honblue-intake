// Estimator router (P2-A). Today → stub. Tomorrow → n8n webhook, one-line swap.
// The stub and the webhook share the contract.js request/response shape exactly.

import { getEstimate as stubGetEstimate } from "./stub.js";

/** Which implementation is live (surfaced as a dev-only "[stub]" / "[n8n]" tag). */
export const ESTIMATOR_SOURCE = "stub";

/**
 * @param {import("./contract.js").EstimateRequest} req
 * @returns {import("./contract.js").EstimateResponse | Promise<import("./contract.js").EstimateResponse>}
 */
export function getEstimate(req) {
  return stubGetEstimate(req);

  // Future — real estimator is an n8n workflow exposed as a webhook. Swap the line
  // above for the fetch below (useQuery already handles the async return):
  //
  // return fetch(import.meta.env.VITE_N8N_ESTIMATE_WEBHOOK, {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(req),
  // }).then((r) => r.json()); // → EstimateResponse with source: "n8n"
}

export { PRICING_STATES } from "./contract.js";
