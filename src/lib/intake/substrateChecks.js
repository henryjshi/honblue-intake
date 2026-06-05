// Substrate out-of-spec detection (P-UX4). A substrate is "off-label" when the
// application's resolved use_context appears in the KB substrate's not_suitable_for[]
// (negative-space field; see _schema.md). Warranty does not apply to off-label use.

/**
 * @param {{id?:string, display_name?:string, not_suitable_for?:string[], suitable_use_contexts?:string[]}} substrateEntry  KB substrate frontmatter
 * @param {string} resolvedUseContext  e.g. "indoor_permanent" | "outdoor_permanent" | "floor_traffic" | "fleet"
 * @returns {boolean}
 */
export function isOutOfSpec(substrateEntry, resolvedUseContext) {
  if (!substrateEntry || !resolvedUseContext) return false;
  const ns = substrateEntry.not_suitable_for || [];
  return Array.isArray(ns) && ns.includes(resolvedUseContext);
}

/**
 * Short rep-facing explanation for why a substrate is off-label.
 * @returns {string}
 */
export function getOutOfSpecReason(substrateEntry, resolvedUseContext) {
  const name = substrateEntry?.display_name || substrateEntry?.id || "This substrate";
  const suitable = (substrateEntry?.suitable_use_contexts || []).join(", ") || "n/a";
  return `${name} selected for ${resolvedUseContext} use — not in the substrate's suitable_use_contexts (${suitable}); listed under not_suitable_for.`;
}
