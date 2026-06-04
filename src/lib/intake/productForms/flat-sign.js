// flat-sign — hand-coded form generator (P7-B). Discriminator over the 6
// typical_compositions from products/flat-sign.md (environment + durability tier).
import { findComp, hasPrintWorkflow } from "./_shared.js";

export const productId = "flat-sign";

export const discriminatorQuestions = [
  {
    id: "use",
    label: "What's the sign for, and where does it live?",
    options: [
      { value: "exterior_building", label: "Exterior building identification", note: "ACM — 7–10 yr outdoor" },
      { value: "interior_commercial", label: "Interior commercial signage", note: "PVC — 3–5 yr workhorse" },
      { value: "premium_backlit", label: "Premium backlit / illuminated building sign", note: "ACM + acrylic" },
      { value: "premium_acrylic", label: "Premium architectural acrylic sign", note: "acrylic + vinyl print mount" },
      { value: "short_term", label: "Short-term / construction sign", note: "Coroplast" },
      { value: "foam_pop", label: "Indoor POP / display sign", note: "foam board / Falconboard" },
    ],
  },
];

export function resolveComposition(answers, compositions) {
  switch ((answers || {}).use) {
    case "exterior_building": return findComp(compositions, "Standard Exterior Building Identification");
    case "interior_commercial": return findComp(compositions, "Standard Interior Commercial Signage");
    case "premium_backlit": return findComp(compositions, "Premium Backlit Building Sign");
    case "premium_acrylic": return findComp(compositions, "Premium Architectural Flat Sign");
    case "short_term": return findComp(compositions, "Construction Site", "Coroplast");
    case "foam_pop": return findComp(compositions, "Foam Board", "Falconboard");
    default: return null;
  }
}

export const defaultIndoorOutdoor = null; // flat signs span interior + exterior
export function isFileUploadRelevant(composition, ctx) { return hasPrintWorkflow(composition, ctx); }

export default { productId, discriminatorQuestions, resolveComposition, defaultIndoorOutdoor, isFileUploadRelevant };
