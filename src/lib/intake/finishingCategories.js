// Finishing categories (P-UX2). App-side rules: the KB doesn't currently model finishing
// exclusivity, so the app categorizes finishings and enforces single/multi-select here.
// Applicability per product is derived by mapping the product's legacy finishing groups
// (PRODUCT_FINISHING) to these categories (GROUP_TO_CATEGORY).

export const FINISHING_CATEGORIES = {
  laminate: {
    exclusive: true,
    label: "Laminate",
    members: ["3m-8518-laminate", "3m-8519-laminate", "3m-8520-laminate", "3m-8528-laminate", "no-laminate"],
    recommended: "3m-8519-laminate", // luster overlaminate — the common default
  },
  edge_treatment: {
    exclusive: false,
    label: "Edge treatment",
    members: ["hemmed", "grommeted", "pole-pocket", "rod-pocket"],
    recommended: "hemmed",
  },
  cut: {
    exclusive: true,
    label: "Cut / shape",
    members: ["standard-cut", "die-cut", "contour-cut"],
    recommended: "standard-cut",
  },
};

// Display label + rep-facing note (substitutes for KB finishing notes until modeled there).
export const FINISHING_META = {
  "3m-8518-laminate": { label: "Gloss laminate", note: "High-gloss overlaminate — vivid color, easy clean. Scuff + UV protection." },
  "3m-8519-laminate": { label: "Luster laminate", note: "Satin/luster overlaminate — reduced glare, the all-purpose default. Scuff + UV protection." },
  "3m-8520-laminate": { label: "Matte laminate", note: "Matte overlaminate — no glare; ideal for backlit / photographed surfaces." },
  "3m-8528-laminate": { label: "Anti-graffiti laminate", note: "Gloss anti-graffiti — solvent-resistant; for vulnerable / public-facing installs." },
  "no-laminate": { label: "No laminate", note: "Unlaminated — lowest cost; less scuff/UV protection. Fine for short-cycle indoor." },
  hemmed: { label: "Hemmed", note: "Welded/sewn hem — reinforced edge for banners; prevents fraying." },
  grommeted: { label: "Grommeted", note: "Metal grommets for rope/zip-tie hanging; spacing per size." },
  "pole-pocket": { label: "Pole pocket", note: "Sewn sleeve top/bottom for a pole or rod — clean tensioned hang." },
  "rod-pocket": { label: "Rod pocket", note: "Narrow sleeve for a rod — retractable / hanging displays." },
  "standard-cut": { label: "Standard cut", note: "Straight cut to size — the default." },
  "die-cut": { label: "Die cut", note: "Cut to a custom shape with a die — repeatable shaped pieces." },
  "contour-cut": { label: "Contour cut", note: "CNC/plotter contour around the artwork outline — stickers, letters, shapes." },
};

// Legacy finishing-group key → new category. Drives which categories apply to a product.
export const GROUP_TO_CATEGORY = { lamination: "laminate", cut_shape: "cut", banner_edge: "edge_treatment", seg_edge: "edge_treatment" };

export function categoryOf(id) {
  for (const [k, c] of Object.entries(FINISHING_CATEGORIES)) if (c.members.includes(id)) return k;
  return null;
}
export function finishingLabel(id) { return FINISHING_META[id]?.label || id; }
