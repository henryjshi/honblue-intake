// KB parser — reads every Markdown entry under lfg-knowledge-base/ and parses
// YAML frontmatter (gray-matter) + body sections (bodyParser). Pure I/O + parse;
// cross-reference validation lives in validator.js, memoization in cache.js.

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import yaml from "js-yaml";
import { parseEntryBody } from "./bodyParser.js";

// gray-matter's default js-yaml engine throws on duplicate mapping keys. The KB
// linter is PyYAML (safe_load), which tolerates duplicate keys (last value wins).
// To match the linter's "this file is clean" contract, parse with json: true,
// which makes js-yaml override duplicate keys instead of throwing. (Targeted
// option — it does not change scalar type resolution.)
const grayMatterOpts = {
  engines: {
    yaml: {
      parse: (str) => yaml.load(str, { json: true }),
      stringify: (obj) => yaml.dump(obj),
    },
  },
};

/**
 * The nine entry-type folders the loader reads. `type` is the singular key used
 * by the API (`/api/kb/entry/:entryType/:entryId`), `folder` is the on-disk
 * directory, `statKey` is the key used in the `/api/kb/stats` payload.
 *
 * @typedef {Object} EntryTypeDef
 * @property {string} type     Singular entry-type key (e.g. "substrate")
 * @property {string} folder   On-disk folder under lfg-knowledge-base/
 * @property {string} statKey  Key used in the stats response
 */

/** @type {EntryTypeDef[]} */
export const ENTRY_TYPES = [
  { type: "substrate", folder: "substrates", statKey: "substrates" },
  { type: "workflow", folder: "workflows", statKey: "workflows" },
  { type: "labor", folder: "labor", statKey: "labor" },
  { type: "fulfillment", folder: "fulfillment", statKey: "fulfillment" },
  { type: "product", folder: "products", statKey: "products" },
  { type: "industry", folder: "industries", statKey: "industries" },
  { type: "useCase", folder: "use-cases", statKey: "useCases" },
  { type: "reference", folder: "_references", statKey: "references" },
  { type: "hardware", folder: "hardware", statKey: "hardware" },
];

/** Absolute path to the KB root. Vercel Node runtime cwd is the project root. */
export const KB_ROOT = path.join(process.cwd(), "lfg-knowledge-base");

/**
 * One parsed KB entry.
 *
 * @typedef {Object} Entry
 * @property {string} id            Entry ID (matches filename, kebab-case)
 * @property {string} entryType     Singular entry-type key (see ENTRY_TYPES)
 * @property {string} displayName   frontmatter.display_name (falls back to id)
 * @property {Object} frontmatter   Full parsed YAML frontmatter
 * @property {string} body          Raw Markdown body (frontmatter stripped)
 * @property {import('./bodyParser.js').BodySection[]} bodySections  H2 sections
 * @property {string|null} tooltipBlurb  First non-heading paragraph of the body
 * @property {string} sourceFile    Folder-relative path (for diagnostics)
 */

/**
 * Read + parse every entry under a single folder. Skips `_`-prefixed files
 * (templates, progress docs) and non-`.md` files. `_references` is itself an
 * entry folder, so its non-underscored files are read normally.
 *
 * @param {EntryTypeDef} def
 * @returns {Promise<Entry[]>}
 */
async function loadFolder(def) {
  const dir = path.join(KB_ROOT, def.folder);
  let files;
  try {
    files = await readdir(dir);
  } catch (err) {
    throw new Error(
      `KB folder not found: ${def.folder} (looked in ${dir}). ${err.message}`
    );
  }

  const mdFiles = files.filter(
    (f) => f.endsWith(".md") && !path.basename(f).startsWith("_")
  );

  return Promise.all(
    mdFiles.map(async (file) => {
      const full = path.join(dir, file);
      const raw = await readFile(full, "utf8");
      const { data: frontmatter, content: body } = matter(raw, grayMatterOpts);
      const idFromFile = file.replace(/\.md$/, "");
      const { sections, tooltipBlurb } = parseEntryBody(body);

      return {
        id: frontmatter.id || idFromFile,
        entryType: def.type,
        displayName: frontmatter.display_name || frontmatter.id || idFromFile,
        frontmatter,
        body,
        bodySections: sections,
        tooltipBlurb,
        sourceFile: `${def.folder}/${file}`,
      };
    })
  );
}

/**
 * Load + parse the entire KB from disk. Does NOT validate (see validator.js)
 * and does NOT cache (see cache.js).
 *
 * @returns {Promise<{ byType: Record<string, Map<string, Entry>>, all: Entry[] }>}
 */
export async function loadKB() {
  const folders = await Promise.all(ENTRY_TYPES.map(loadFolder));

  /** @type {Record<string, Map<string, Entry>>} */
  const byType = {};
  /** @type {Entry[]} */
  const all = [];

  ENTRY_TYPES.forEach((def, i) => {
    const map = new Map();
    for (const entry of folders[i]) {
      map.set(entry.id, entry);
      all.push(entry);
    }
    byType[def.type] = map;
  });

  return { byType, all };
}
