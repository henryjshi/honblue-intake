// Cross-reference validator — fails the load (throws) if any cross-reference in
// the KB points at an entry that doesn't exist. Per the schema contract, a broken
// reference must fail the build, not be discovered at runtime.
//
// Validated references (authored direction, per _schema.md):
//   products[].typical_compositions[].{substrates,workflows,labor,fulfillment}[].id
//   products[].typical_industries[]        -> industries
//   products[].appears_in_use_cases[]      -> use-cases
//   products[].specialization_of           -> products (must be master_product)
//   use-cases[].typical_products[]         -> products
//   use-cases[].typical_industries[]       -> industries
//   use-cases[].related_use_cases[]        -> use-cases

/** @param {*} v @returns {any[]} */
function asArray(v) {
  if (Array.isArray(v)) return v;
  if (v === undefined || v === null || v === "") return [];
  return [v];
}

/**
 * @param {Map<string, import('./parser.js').Entry>} map
 * @param {string} id
 */
function has(map, id) {
  return typeof id === "string" && id.length > 0 && map.has(id);
}

/**
 * Validate every cross-reference in the loaded KB. Collects ALL errors and, if
 * any exist, throws a single Error whose message lists every unresolved reference.
 *
 * @param {{ byType: Record<string, Map<string, import('./parser.js').Entry>> }} kb
 */
export function validateKB(kb) {
  const { byType } = kb;
  const substrates = byType.substrate;
  const workflows = byType.workflow;
  const labor = byType.labor;
  const fulfillment = byType.fulfillment;
  const products = byType.product;
  const industries = byType.industry;
  const useCases = byType.useCase;

  /** @type {string[]} */
  const errors = [];

  const checkRefs = (where, ids, map, kindLabel) => {
    for (const id of asArray(ids)) {
      const refId = id && typeof id === "object" ? id.id : id;
      if (!has(map, refId)) {
        errors.push(`${where}: unresolved ${kindLabel} reference "${refId}"`);
      }
    }
  };

  // ---- products ----
  for (const product of products.values()) {
    const fm = product.frontmatter;
    const where = `product/${product.id}`;

    for (const [ci, comp] of asArray(fm.typical_compositions).entries()) {
      const cwhere = `${where} composition[${ci}]${comp?.name ? ` "${comp.name}"` : ""}`;
      checkRefs(cwhere, comp?.substrates, substrates, "substrate");
      checkRefs(cwhere, comp?.workflows, workflows, "workflow");
      checkRefs(cwhere, comp?.labor, labor, "labor");
      checkRefs(cwhere, comp?.fulfillment, fulfillment, "fulfillment");
    }

    checkRefs(where, fm.typical_industries, industries, "industry");
    checkRefs(where, fm.appears_in_use_cases, useCases, "use-case");

    if (fm.specialization_of) {
      const masterId = fm.specialization_of;
      if (!has(products, masterId)) {
        errors.push(
          `${where}: unresolved specialization_of reference "${masterId}"`
        );
      } else if (products.get(masterId).frontmatter.master_product !== true) {
        errors.push(
          `${where}: specialization_of "${masterId}" exists but is not master_product: true`
        );
      }
    }
  }

  // ---- use-cases ----
  for (const uc of useCases.values()) {
    const fm = uc.frontmatter;
    const where = `use-case/${uc.id}`;
    checkRefs(where, fm.typical_products, products, "product");
    checkRefs(where, fm.typical_industries, industries, "industry");
    checkRefs(where, fm.related_use_cases, useCases, "use-case");
  }

  if (errors.length) {
    throw new Error(
      `KB cross-reference validation failed (${errors.length} unresolved reference${
        errors.length === 1 ? "" : "s"
      }):\n` + errors.map((e) => `  - ${e}`).join("\n")
    );
  }
}
