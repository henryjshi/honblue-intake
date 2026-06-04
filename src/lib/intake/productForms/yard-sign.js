// yard-sign — hand-coded form generator (P7-B). No complex branching: all
// compositions are coroplast + H-stake variants, so per the spec we expose no
// discriminator questions and resolve to the default (first) composition.
import { hasPrintWorkflow } from "./_shared.js";

export const productId = "yard-sign";

export const discriminatorQuestions = []; // no branching

export function resolveComposition(_answers, compositions) {
  return (compositions && compositions[0]) || null; // Standard Real Estate Yard Sign
}

export const defaultIndoorOutdoor = "outdoor";
export function isFileUploadRelevant(composition, ctx) { return hasPrintWorkflow(composition, ctx); }

export default { productId, discriminatorQuestions, resolveComposition, defaultIndoorOutdoor, isFileUploadRelevant };
