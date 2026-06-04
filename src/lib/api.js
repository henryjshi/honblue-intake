// Typed fetch wrapper for the Hono KB-loader API (api/[...route].js). Thin layer
// over fetch with JSON parsing + error surfacing; pair with @tanstack/react-query
// for caching (see queryKeys + example useQuery usage below).

/** @typedef {import('./kb-shapes.js').Entry} Entry */

const BASE = "/api/kb";

/**
 * Fetch JSON from the KB API, throwing a useful Error on non-2xx so React Query
 * routes it to the error state.
 * @param {string} path
 * @param {RequestInit} [init]
 * @returns {Promise<any>}
 */
async function getJSON(path, init) {
  const res = await fetch(path, {
    headers: { Accept: "application/json" },
    ...init,
  });
  let payload = null;
  try {
    payload = await res.json();
  } catch {
    /* non-JSON body */
  }
  if (!res.ok) {
    const detail =
      payload && (payload.detail || payload.error)
        ? `: ${payload.detail || payload.error}`
        : "";
    throw new Error(`KB API ${res.status} ${res.statusText}${detail}`);
  }
  return payload;
}

/**
 * GET /api/kb/stats — entry counts by type.
 * @returns {Promise<{ substrates:number, products:number, workflows:number, labor:number, fulfillment:number, industries:number, useCases:number, references:number, total:number }>}
 */
export function fetchStats() {
  return getJSON(`${BASE}/stats`);
}

/**
 * GET /api/kb/all — full KB (frontmatter + tooltipBlurb per entry) for picker init.
 * @returns {Promise<{ stats: Record<string,number>, entries: Entry[] }>}
 */
export function fetchAll() {
  return getJSON(`${BASE}/all`);
}

/**
 * GET /api/kb/entry/:entryType/:entryId — one entry with full body + bodySections.
 * @param {string} entryType
 * @param {string} entryId
 * @returns {Promise<Entry>}
 */
export function fetchEntry(entryType, entryId) {
  return getJSON(
    `${BASE}/entry/${encodeURIComponent(entryType)}/${encodeURIComponent(entryId)}`
  );
}

/**
 * GET /api/kb/by-parent/:parent — products filtered by product_type.parent.
 * @param {string} parent
 * @returns {Promise<{ parent:string, count:number, products:Array<{id:string,displayName:string,productType:object,masterProduct:boolean,specializationOf:string|null,tooltipBlurb:string|null}> }>}
 */
export function fetchProductsByParent(parent) {
  return getJSON(`${BASE}/by-parent/${encodeURIComponent(parent)}`);
}

/**
 * GET /api/kb/search?q= — fuzzy match across product display_name + aliases.
 * @param {string} q
 * @returns {Promise<{ query:string, count:number, results:Array<{id:string,entryType:string,displayName:string,parent:string|undefined,matchedOn:string,tooltipBlurb:string|null}> }>}
 */
export function searchKB(q) {
  return getJSON(`${BASE}/search?q=${encodeURIComponent(q)}`);
}

/**
 * React Query key factory — keeps cache keys consistent across the app.
 * Example:
 *   import { useQuery } from "@tanstack/react-query";
 *   import { queryKeys, fetchStats } from "../lib/api.js";
 *   const { data } = useQuery({ queryKey: queryKeys.stats(), queryFn: fetchStats });
 */
export const queryKeys = {
  stats: () => ["kb", "stats"],
  all: () => ["kb", "all"],
  entry: (type, id) => ["kb", "entry", type, id],
  byParent: (parent) => ["kb", "by-parent", parent],
  search: (q) => ["kb", "search", q],
};
