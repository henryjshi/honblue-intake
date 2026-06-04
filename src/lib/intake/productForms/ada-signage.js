// ada-signage — hand-coded form generator (P7-B). All compositions are
// fabricated (photopolymer / raster braille) — none have a print workflow, so
// the file upload is never required (handled by the generic print-workflow check).
// site_survey: always → the form flags these for a site survey / specialist.
import { findComp, hasPrintWorkflow } from "./_shared.js";

export const productId = "ada-signage";

export const discriminatorQuestions = [
  {
    id: "tier",
    label: "What ADA scope is this?",
    help: "ADA signage is code-regulated (28 CFR Part 36 / ADA §703). A site survey is required before quoting.",
    options: [
      { value: "standard", label: "Standard room ID (photopolymer, in-house)", note: "acrylic panel" },
      { value: "entry", label: "Entry-tier (raster braille on PVC)" },
      { value: "program", label: "Full-building ADA program (multi-sign)" },
      { value: "outsourced", label: "Outsourced production" },
    ],
  },
];

export function resolveComposition(answers, compositions) {
  switch ((answers || {}).tier) {
    case "entry": return findComp(compositions, "Entry-Tier", "Raster Braille");
    case "program": return findComp(compositions, "Full-Building ADA Program");
    case "outsourced": return findComp(compositions, "Outsourced Production");
    case "standard": return findComp(compositions, "Standard ADA Room Identification");
    default: return null;
  }
}

export const defaultIndoorOutdoor = "indoor";
export function isFileUploadRelevant(composition, ctx) { return hasPrintWorkflow(composition, ctx); }

export default { productId, discriminatorQuestions, resolveComposition, defaultIndoorOutdoor, isFileUploadRelevant };
