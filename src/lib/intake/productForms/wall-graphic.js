// wall-graphic — hand-coded form generator (P7-B). Q1 interior/exterior, then a
// detail question reaching the main compositions in products/wall-graphic.md.
// The DI-NOC architectural surface wrap has no print workflow → no printed file.
import { findComp, hasPrintWorkflow } from "./_shared.js";

export const productId = "wall-graphic";

export const discriminatorQuestions = [
  {
    id: "io",
    label: "Interior or exterior wall?",
    options: [
      { value: "interior", label: "Interior" },
      { value: "exterior", label: "Exterior" },
    ],
  },
  {
    id: "interior_kind",
    label: "What kind of interior wall application?",
    showIf: { io: ["interior"] },
    options: [
      { value: "permanent", label: "Permanent wall mural", note: "IJ40 — long-term" },
      { value: "removable", label: "Removable / lease-friendly campaign", note: "IJ180mc-10ur" },
      { value: "green", label: "Premium sustainable (GREENGUARD Gold)", note: "Envision LX480mc" },
      { value: "ceiling", label: "Ceiling wrap" },
      { value: "elevator", label: "Elevator wrap" },
      { value: "dinoc", label: "Architectural surface wrap (columns / doors / casework)", note: "DI-NOC — no print" },
    ],
  },
  {
    id: "exterior_kind",
    label: "What kind of exterior wall application?",
    showIf: { io: ["exterior"] },
    options: [
      { value: "architectural", label: "Premium architectural wall wrap (long-term)", note: "IJ180Cv3" },
      { value: "barricade", label: "Construction barricade / short-term outdoor" },
      { value: "textured", label: "Textured surface (stucco / block / brick)", note: "IJ8624" },
    ],
  },
];

export function resolveComposition(answers, compositions) {
  const a = answers || {};
  if (a.io === "interior") {
    switch (a.interior_kind) {
      case "removable": return findComp(compositions, "Removable Wall Campaign");
      case "green": return findComp(compositions, "Premium Sustainability Wall Graphic");
      case "ceiling": return findComp(compositions, "Ceiling Wrap");
      case "elevator": return findComp(compositions, "Elevator Wrap");
      case "dinoc": return findComp(compositions, "Architectural Surface Wrap", "DI-NOC");
      case "permanent": return findComp(compositions, "Commercial Interior Wall Mural");
      default: return null;
    }
  }
  if (a.io === "exterior") {
    switch (a.exterior_kind) {
      case "barricade": return findComp(compositions, "Construction Barricade");
      case "textured": return findComp(compositions, "Textured Wall Graphic");
      case "architectural": return findComp(compositions, "Premium Architectural Wall Wrap");
      default: return null;
    }
  }
  return null;
}

export const defaultIndoorOutdoor = null; // spans interior + exterior
export function isFileUploadRelevant(composition, ctx) { return hasPrintWorkflow(composition, ctx); }

export default { productId, discriminatorQuestions, resolveComposition, defaultIndoorOutdoor, isFileUploadRelevant };
