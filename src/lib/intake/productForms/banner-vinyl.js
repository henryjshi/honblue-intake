// banner-vinyl — hand-coded form generator (P7-B). One discriminator exposing
// all 4 typical_compositions from products/banner-vinyl.md.
import { findComp, hasPrintWorkflow } from "./_shared.js";

export const productId = "banner-vinyl";

export const discriminatorQuestions = [
  {
    id: "use",
    label: "How will this banner be used?",
    options: [
      { value: "outdoor_standard", label: "Standard outdoor banner (single-sided)", note: "scrim vinyl; hemmed + grommeted" },
      { value: "pole_double", label: "Double-sided pole banner", note: "blockout — no show-through" },
      { value: "indoor_hanging", label: "Indoor hanging / display banner" },
      { value: "outdoor_event", label: "Short-term outdoor event banner" },
    ],
  },
];

export function resolveComposition(answers, compositions) {
  switch ((answers || {}).use) {
    case "pole_double": return findComp(compositions, "Double-Sided Pole Banner", "blockout");
    case "indoor_hanging": return findComp(compositions, "Indoor Hanging", "Display Banner");
    case "outdoor_event": return findComp(compositions, "Short-Term Outdoor Event");
    case "outdoor_standard": return findComp(compositions, "Standard Outdoor Vinyl Banner");
    default: return null;
  }
}

export const defaultIndoorOutdoor = "outdoor";
export function isFileUploadRelevant(composition, ctx) { return hasPrintWorkflow(composition, ctx); }

export default { productId, discriminatorQuestions, resolveComposition, defaultIndoorOutdoor, isFileUploadRelevant };
