// Hono KB-loader API (P7-A). Single catch-all Vercel serverless function that
// loads the LFG knowledge base at cold start, caches it in memory, validates
// cross-references, and exposes typed read endpoints. Every later prompt reads
// the KB through these routes.
//
// Local dev: `vercel dev` serves this alongside the Vite SPA (plain `vite dev`
// does NOT mount api/ routes). See README.

import { Hono } from "hono";
import { handle } from "hono/vercel";
import {
  getKB,
  getEntry,
  getProductsByParent,
  searchEntries,
  getHardwareByProduct,
} from "./_lib/kb/index.js";

// Node.js runtime (the KB loader needs filesystem access). On Vercel's Node
// runtime the Web-handler interface (Request -> Response, which hono/vercel's
// handle returns) is wired via NAMED HTTP-method exports (see bottom of file),
// not `export default` — a default export is invoked with the legacy (req, res)
// signature and the returned Response is ignored (function hangs -> 504).
export const config = { runtime: "nodejs", maxDuration: 30 };
export const maxDuration = 30;

const app = new Hono().basePath("/api");

// GET /api/kb/stats — entry counts by type.
app.get("/kb/stats", async (c) => {
  const kb = await getKB();
  return c.json(kb.stats);
});

// GET /api/kb/all — full KB for picker init + client-side search. Returns
// frontmatter + tooltipBlurb per entry (raw body omitted to keep the payload
// lean; use /kb/entry/:type/:id for full body + bodySections).
app.get("/kb/all", async (c) => {
  const kb = await getKB();
  const entries = kb.all.map((e) => ({
    id: e.id,
    entryType: e.entryType,
    displayName: e.displayName,
    frontmatter: e.frontmatter,
    tooltipBlurb: e.tooltipBlurb,
  }));
  return c.json({ stats: kb.stats, entries });
});

// GET /api/kb/by-parent/:parent — products filtered by product_type.parent.
app.get("/kb/by-parent/:parent", async (c) => {
  const parent = c.req.param("parent");
  const products = await getProductsByParent(parent);
  return c.json({
    parent,
    count: products.length,
    products: products.map((p) => ({
      id: p.id,
      displayName: p.displayName,
      productType: p.frontmatter?.product_type,
      masterProduct: p.frontmatter?.master_product === true,
      specializationOf: p.frontmatter?.specialization_of || null,
      tooltipBlurb: p.tooltipBlurb,
    })),
  });
});

// GET /api/kb/hardware/:id — single hardware entry with full body.
// Useful for the product-detail panel surfacing one hardware spec.
app.get("/kb/hardware/:id", async (c) => {
  const entry = await getEntry("hardware", c.req.param("id"));
  if (!entry) return c.json({ error: "not_found", id: c.req.param("id") }, 404);
  return c.json({ entry });
});

// GET /api/kb/hardware/by-product/:productId — every hardware entry whose
// pairs_with_products[] includes the given productId. Powers the "Suggested
// hardware" cross-sell panel on the intake wizard.
app.get("/kb/hardware/by-product/:productId", async (c) => {
  const hardware = await getHardwareByProduct(c.req.param("productId"));
  return c.json({
    productId: c.req.param("productId"),
    count: hardware.length,
    hardware: hardware.map((h) => ({
      id: h.frontmatter?.id,
      display_name: h.frontmatter?.display_name,
      hardware_category: h.frontmatter?.hardware_category,
      hardware_family: h.frontmatter?.hardware_family,
      stocking_status: h.frontmatter?.stocking_status,
      pairs_with_substrates: h.frontmatter?.pairs_with_substrates || [],
      pairs_with_workflows: h.frontmatter?.pairs_with_workflows || [],
    })),
  });
});

// GET /api/kb/search?q= — fuzzy match across product display_name + aliases.
app.get("/kb/search", async (c) => {
  const q = c.req.query("q") || "";
  const results = await searchEntries(q);
  return c.json({ query: q, count: results.length, results });
});

// GET /api/kb/entry/:entryType/:entryId — single entry with full body.
app.get("/kb/entry/:entryType/:entryId", async (c) => {
  const { entryType, entryId } = c.req.param();
  const entry = await getEntry(entryType, entryId);
  if (!entry) {
    return c.json(
      { error: `Entry not found: ${entryType}/${entryId}` },
      404
    );
  }
  return c.json({
    id: entry.id,
    entryType: entry.entryType,
    displayName: entry.displayName,
    frontmatter: entry.frontmatter,
    body: entry.body,
    bodySections: entry.bodySections,
    tooltipBlurb: entry.tooltipBlurb,
  });
});

// Anything else under /api → 404 JSON.
app.notFound((c) => c.json({ error: "Not found" }, 404));

// KB load/validation errors (incl. the unresolved-cross-reference list) surface
// as a 500 with the full multi-line message.
app.onError((err, c) => {
  return c.json({ error: "KB load failed", detail: err.message }, 500);
});

// Named method exports → Vercel Node runtime uses the Web-handler interface.
// All verbs route through the one Hono app; a vercel.json rewrite funnels every
// /api/* depth to this catch-all function (Vercel's zero-config catch-all only
// matched a single path segment otherwise).
const handler = handle(app);
export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
export const HEAD = handler;
export const OPTIONS = handler;
