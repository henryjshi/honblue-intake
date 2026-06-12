// Module-level memoization. The first call to getKB() loads the KB from disk,
// validates cross-references, and caches the result for the lifetime of the warm
// serverless instance. Subsequent calls return the cached KB synchronously-fast
// (still async-shaped for a stable API).
//
// On load/validation failure nothing is cached, so the next request re-attempts
// (and re-throws) — a broken cross-reference surfaces as a fresh 500 every cold
// start until the KB is fixed.

import { loadKB } from "./parser.js";
import { validateKB } from "./validator.js";

/** @type {Promise<import('./parser.js').Entry extends any ? any : never>|null} */
let kbPromise = null;

/**
 * Load + validate + cache the KB. Memoized at module scope.
 *
 * @returns {Promise<{ byType: Record<string, Map<string, import('./parser.js').Entry>>, all: import('./parser.js').Entry[], stats: Record<string, number> }>}
 */
export async function getKB() {
  if (kbPromise) return kbPromise;

  kbPromise = (async () => {
    const kb = await loadKB();
    validateKB(kb); // throws with a multi-line unresolved-ref list on failure
    return { ...kb, stats: computeStats(kb) };
  })();

  try {
    return await kbPromise;
  } catch (err) {
    kbPromise = null; // don't cache failures — retry on next request
    throw err;
  }
}

/** Entry counts keyed by stat key (substrates, products, …, useCases, references). */
function computeStats(kb) {
  /** @type {Record<string, number>} */
  const stats = {};
  for (const [type, map] of Object.entries(kb.byType)) {
    stats[type] = map.size;
  }
  // Provide the plural/stat-key aliases the acceptance criteria expect.
  return {
    substrates: kb.byType.substrate.size,
    products: kb.byType.product.size,
    workflows: kb.byType.workflow.size,
    labor: kb.byType.labor.size,
    fulfillment: kb.byType.fulfillment.size,
    industries: kb.byType.industry.size,
    useCases: kb.byType.useCase.size,
    references: kb.byType.reference.size,
    hardware: kb.byType.hardware.size,
    total: kb.all.length,
  };
}

/** Test-only: drop the cache so the next getKB() reloads from disk. */
export function __resetKBCache() {
  kbPromise = null;
}
