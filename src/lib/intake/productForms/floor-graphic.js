// floor-graphic — hand-coded form generator (P7-B). Discriminator over the main
// floor compositions. The UL410 floor laminate is a REQUIRED finish (surfaced by
// the form from eligible_substrates), not a discriminator branch.
import { findComp, hasPrintWorkflow } from "./_shared.js";

export const productId = "floor-graphic";

export const discriminatorQuestions = [
  {
    id: "use",
    label: "What kind of floor graphic?",
    help: "All indoor floor graphics require a UL410-rated slip-resistant floor laminate.",
    options: [
      { value: "standard", label: "Standard indoor floor graphic", note: "3M IJ40 + UL410 laminate" },
      { value: "premium_green", label: "Premium sustainable (GREENGUARD Gold)" },
      { value: "event", label: "Short-term event floor graphic" },
      { value: "outdoor", label: "Outdoor-capable (Drytac paired solution)" },
      { value: "riser", label: "Staircase riser wrap" },
    ],
  },
];

export function resolveComposition(answers, compositions) {
  switch ((answers || {}).use) {
    case "premium_green": return findComp(compositions, "Premium Sustainability Floor Graphic");
    case "event": return findComp(compositions, "Short-Term Event Floor Graphic");
    case "outdoor": return findComp(compositions, "Drytac Paired-Solution");
    case "riser": return findComp(compositions, "Staircase Riser Wrap");
    case "standard": return findComp(compositions, "Standard Indoor Floor Graphic");
    default: return null;
  }
}

export const defaultIndoorOutdoor = "indoor";
export function isFileUploadRelevant(composition, ctx) { return hasPrintWorkflow(composition, ctx); }

export default { productId, discriminatorQuestions, resolveComposition, defaultIndoorOutdoor, isFileUploadRelevant };
