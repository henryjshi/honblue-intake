// dimensional-letters — hand-coded form generator (P7-B). Most compositions are
// CNC-routed (no print workflow → no printed file); only backlit channel letters
// include a print workflow. site_survey: always.
import { findComp, hasPrintWorkflow } from "./_shared.js";

export const productId = "dimensional-letters";

export const discriminatorQuestions = [
  {
    id: "material",
    label: "Material and illumination?",
    help: "Routed letters are fabricated (no printed file). Backlit channel letters add a printed/illuminated face.",
    options: [
      { value: "pvc", label: "Routed PVC (standard interior)" },
      { value: "acrylic", label: "Routed acrylic (premium / backlit-capable)" },
      { value: "acm", label: "Routed ACM (exterior building ID)" },
      { value: "backlit", label: "Backlit channel letters (illuminated)", note: "printed face" },
      { value: "wood", label: "Wood (architectural / custom)" },
    ],
  },
];

export function resolveComposition(answers, compositions) {
  switch ((answers || {}).material) {
    case "acrylic": return findComp(compositions, "Premium Routed Acrylic");
    case "acm": return findComp(compositions, "Exterior Building Identification - Routed ACM");
    case "backlit": return findComp(compositions, "Backlit Channel Letters");
    case "wood": return findComp(compositions, "Premium Wood Dimensional");
    case "pvc": return findComp(compositions, "Standard Routed PVC");
    default: return null;
  }
}

export const defaultIndoorOutdoor = null;
export function isFileUploadRelevant(composition, ctx) { return hasPrintWorkflow(composition, ctx); }

export default { productId, discriminatorQuestions, resolveComposition, defaultIndoorOutdoor, isFileUploadRelevant };
