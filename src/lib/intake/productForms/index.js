// Registry for the form-from-product engine (P7-B).
//
// HAND-CODED forms (KB-driven discriminator trees) exist for the 8 priority
// products below. Every other product falls back to genericForm() — a single
// "tell us about this product" prompt plus the standard field set, with NO
// product-specific branching. getProductForm(id) always returns a usable
// descriptor, so the picker can route any of the 40 KB products here.

import windowGraphic from "./window-graphic.js";
import wallGraphic from "./wall-graphic.js";
import bannerVinyl from "./banner-vinyl.js";
import flatSign from "./flat-sign.js";
import yardSign from "./yard-sign.js";
import adaSignage from "./ada-signage.js";
import floorGraphic from "./floor-graphic.js";
import dimensionalLetters from "./dimensional-letters.js";
import { genericForm } from "./_shared.js";

/** Hand-coded priority products keyed by KB product id. */
export const PRIORITY_FORMS = {
  "window-graphic": windowGraphic,
  "wall-graphic": wallGraphic,
  "banner-vinyl": bannerVinyl,
  "flat-sign": flatSign,
  "yard-sign": yardSign,
  "ada-signage": adaSignage,
  "floor-graphic": floorGraphic,
  "dimensional-letters": dimensionalLetters,
};

export const PRIORITY_PRODUCT_IDS = Object.keys(PRIORITY_FORMS);

/** True when the product has a hand-coded KB-driven form. */
export function isPriorityProduct(productId) {
  return Object.prototype.hasOwnProperty.call(PRIORITY_FORMS, productId);
}

/** Descriptor for any product id — hand-coded if priority, else the generic fallback. */
export function getProductForm(productId) {
  return PRIORITY_FORMS[productId] || genericForm(productId);
}
