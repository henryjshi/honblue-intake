// window-graphic — hand-coded form generator (P7-B).
// Discriminator tree transcribed verbatim from products/window-graphic.md
// "## Composition decision logic": Q1 (printed vs decorative) → Q2 (selective
// transparency vs full-coverage one-way vision) → Q3 (install location).
// Each answer maps to one of the entry's 7 typical_compositions (matched by name).

import { findComp, hasPrintWorkflow } from "./_shared.js";

export const productId = "window-graphic";

// Q1 → Q2 → Q3. Later questions are gated on earlier answers (the form renders
// them sequentially and only shows a question once its `showIf` is satisfied).
export const discriminatorQuestions = [
  {
    id: "q1_kind",
    label: "Is this a custom printed graphic, or a decorative / privacy pattern?",
    help: "Decorative/privacy patterns are pre-made designs selected from the 3M FASARA catalog by SKU — there is no artwork to print.",
    options: [
      { value: "printed", label: "Custom printed graphic" },
      { value: "decorative", label: "Decorative / privacy pattern from catalog", note: "3M FASARA — pick a design by SKU; no file needed" },
    ],
  },
  {
    id: "q2_coverage",
    label: "Should the unprinted window area stay transparent, or be covered with one-way vision?",
    help: "Selective transparency = some areas printed, the rest clear view-through. One-way vision = full coverage through perforations (P40 richer color / P50 more interior visibility).",
    showIf: { q1_kind: ["printed"] },
    options: [
      { value: "selective", label: "Selective transparency (clear view-through in unprinted areas)" },
      { value: "one_way", label: "Full coverage — one-way vision (perforated)", note: "3M IJ8170 perforated film" },
    ],
  },
  {
    id: "q3_location",
    label: "Where does it install?",
    showIf: { q1_kind: ["printed"], q2_coverage: ["selective"] },
    options: [
      { value: "storefront", label: "Storefront / retail front-of-house", note: "IJ8150 clear-view" },
      { value: "office", label: "Office / interior glass partition", note: "IJ8150; optional laminate" },
      { value: "vehicle", label: "Vehicle window", note: "verify local film regulations" },
    ],
  },
];

/** Map answers → one of the 7 KB compositions (by name). */
export function resolveComposition(answers, compositions) {
  const a = answers || {};
  if (a.q1_kind === "decorative") return findComp(compositions, "Fasara", "Decorative");
  if (a.q2_coverage === "one_way") return findComp(compositions, "One-Way Vision", "perforated");
  if (a.q2_coverage === "selective") {
    if (a.q3_location === "office") return findComp(compositions, "Office Glass Partition", "Indoor Office");
    if (a.q3_location === "vehicle") return findComp(compositions, "Vehicle Window Decal", "Vehicle");
    if (a.q3_location === "storefront") return findComp(compositions, "Storefront Window Branding", "Storefront");
  }
  return null; // unresolved until the tree is answered
}

export const defaultIndoorOutdoor = null; // window graphics span interior + exterior glass

export function isFileUploadRelevant(composition, ctx) {
  // Only the Fasara (decorative) composition has no print workflow → no file needed.
  return hasPrintWorkflow(composition, ctx);
}

export default { productId, discriminatorQuestions, resolveComposition, defaultIndoorOutdoor, isFileUploadRelevant };
