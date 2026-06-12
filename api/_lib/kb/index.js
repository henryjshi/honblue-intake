// Public KB read API. Everything downstream (the Hono routes, future prompts)
// reads through these helpers rather than touching the parser/cache directly.

import { getKB } from "./cache.js";

export { getKB } from "./cache.js";
export { ENTRY_TYPES } from "./parser.js";

/**
 * Normalize a URL-supplied entry-type into the internal singular key.
 * Accepts the canonical singular ("substrate"), the folder plural
 * ("substrates"), and "use-case"/"usecase"/"usecases" for useCase.
 *
 * @param {string} raw
 * @returns {string|null}
 */
export function normalizeEntryType(raw) {
  if (!raw) return null;
  const key = String(raw).trim().toLowerCase().replace(/[-_\s]/g, "");
  const table = {
    substrate: "substrate",
    substrates: "substrate",
    workflow: "workflow",
    workflows: "workflow",
    labor: "labor",
    fulfillment: "fulfillment",
    product: "product",
    products: "product",
    industry: "industry",
    industries: "industry",
    usecase: "useCase",
    usecases: "useCase",
    reference: "reference",
    references: "reference",
    hardware: "hardware",
    // no plural — "hardware" is already a mass noun
  };
  return table[key] || null;
}

/**
 * Fetch one entry by type + id. Returns the full entry (frontmatter, body,
 * bodySections, tooltipBlurb) or null if the type is unknown or the id is absent.
 *
 * @param {string} entryType
 * @param {string} entryId
 * @returns {Promise<import('./parser.js').Entry|null>}
 */
export async function getEntry(entryType, entryId) {
  const type = normalizeEntryType(entryType);
  if (!type) return null;
  const kb = await getKB();
  return kb.byType[type].get(entryId) || null;
}

/**
 * All products whose product_type.parent matches `parent` (an L1 parent enum
 * value such as "window_graphics").
 *
 * @param {string} parent
 * @returns {Promise<import('./parser.js').Entry[]>}
 */
export async function getProductsByParent(parent) {
  const kb = await getKB();
  return [...kb.byType.product.values()].filter(
    (p) => p.frontmatter?.product_type?.parent === parent
  );
}

/**
 * All hardware entries whose pairs_with_products[] contains the given product id.
 * Results are sorted by hardware display_name for deterministic ordering.
 * Returns an empty array if no pairings exist for the product.
 *
 * Powers the "Suggested hardware" cross-sell panel on the intake wizard.
 *
 * @param {string} productId — KB product id (hyphenated, e.g. "yard-sign")
 * @returns {Promise<import('./parser.js').Entry[]>}
 */
export async function getHardwareByProduct(productId) {
  const kb = await getKB();
  return [...kb.byType.hardware.values()]
    .filter((h) => (h.frontmatter?.pairs_with_products || []).includes(productId))
    .sort((a, b) =>
      (a.frontmatter?.display_name || "").localeCompare(
        b.frontmatter?.display_name || ""
      )
    );
}

/**
 * Fuzzy search across products by display_name + aliases[]. Case-insensitive
 * substring match; results are ranked (display_name hit before alias hit, then
 * alphabetical). Returns a lightweight shape suited to a picker.
 *
 * @param {string} query
 * @returns {Promise<Array<{ id: string, entryType: string, displayName: string, parent: string|undefined, matchedOn: string, tooltipBlurb: string|null }>>}
 */
export async function searchEntries(query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return [];
  const kb = await getKB();

  /** @type {Array<{ entry: import('./parser.js').Entry, rank: number, matchedOn: string }>} */
  const hits = [];
  for (const product of kb.byType.product.values()) {
    const name = String(product.displayName || "").toLowerCase();
    const aliases = (product.frontmatter?.aliases || []).map((a) =>
      String(a).toLowerCase()
    );

    if (name.includes(q)) {
      hits.push({ entry: product, rank: 0, matchedOn: "display_name" });
    } else {
      const alias = aliases.find((a) => a.includes(q));
      if (alias) hits.push({ entry: product, rank: 1, matchedOn: `alias:${alias}` });
    }
  }

  hits.sort(
    (a, b) => a.rank - b.rank || a.entry.displayName.localeCompare(b.entry.displayName)
  );

  return hits.map(({ entry, matchedOn }) => ({
    id: entry.id,
    entryType: entry.entryType,
    displayName: entry.displayName,
    parent: entry.frontmatter?.product_type?.parent,
    matchedOn,
    tooltipBlurb: entry.tooltipBlurb,
  }));
}
