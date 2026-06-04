// Shared helpers for the form-from-product generators (P7-B).
//
// Each priority product exports a descriptor of this shape:
//   {
//     productId: string,
//     discriminatorQuestions: Question[],            // sequential; [] when no branching
//     resolveComposition(answers, compositions),     // → the matching KB composition (or null)
//     defaultIndoorOutdoor: "indoor" | "outdoor" | null,
//     isFileUploadRelevant(composition, ctx),         // false when no print workflow
//   }
//
// `compositions` is the product entry's typical_compositions[] (from the KB API).
// Generators match compositions by name so they stay aligned with the .md entries.

/**
 * @typedef {Object} Question
 * @property {string} id
 * @property {string} label
 * @property {string} [help]
 * @property {Array<{ value: string, label: string, note?: string }>} options
 */

/** Find a composition by case-insensitive name substring; null if absent. */
export function findComp(compositions, ...nameParts) {
  const list = compositions || [];
  for (const part of nameParts) {
    const hit = list.find((c) => (c.name || "").toLowerCase().includes(String(part).toLowerCase()));
    if (hit) return hit;
  }
  return null;
}

/**
 * Generic file-relevance check (P1-C): a composition needs a print-ready file only
 * if any of its workflows is a `print` workflow. `ctx.isPrintWorkflow(id)` is supplied
 * by the form (it loads workflow entries via the KB API to classify by workflow_category).
 */
export function hasPrintWorkflow(composition, ctx) {
  const wf = composition?.workflows || [];
  const isPrint = ctx?.isPrintWorkflow || (() => true); // default permissive if unknown
  return wf.some((w) => isPrint(w.id));
}

/** Does the product span both indoor_* and outdoor_* use contexts? (drives the I/O field) */
export function spansIndoorOutdoor(compositions) {
  const ucs = (compositions || []).map((c) => String(c.use_context || ""));
  const hasIndoor = ucs.some((u) => u.startsWith("indoor"));
  const hasOutdoor = ucs.some((u) => u.startsWith("outdoor"));
  return hasIndoor && hasOutdoor;
}

/**
 * Generic descriptor for the ~32 non-priority products (P1-B step 5). No product-specific
 * branching: a single "tell us about this product" prompt + the standard field set. The
 * resolved composition is just the entry's first/default composition.
 */
export function genericForm(productId) {
  return {
    productId,
    generic: true,
    discriminatorQuestions: [],
    resolveComposition: (_answers, compositions) => (compositions && compositions[0]) || null,
    defaultIndoorOutdoor: null,
    isFileUploadRelevant: (composition, ctx) => hasPrintWorkflow(composition, ctx),
  };
}
