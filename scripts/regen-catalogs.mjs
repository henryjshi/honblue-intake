#!/usr/bin/env node
// Regenerate the two KB-derived catalog constants in src/App.jsx from
// lfg-knowledge-base/ — PRODUCT_SUBSTRATES and SUBSTRATE_DETAIL. Replaces the
// content between the REGEN-START/REGEN-END marker comments only; everything
// else in App.jsx (incl. the hand-maintained PRODUCT_FINISHING) is preserved.
//
// This is a BUILD-TIME script. It deliberately does NOT import api/_lib/kb/*
// (the runtime API parser has different concerns). The ~5-line gray-matter read
// loop is duplicated on purpose.
//
//   node scripts/regen-catalogs.mjs            # rewrite App.jsx (single-line constants)
//   node scripts/regen-catalogs.mjs --check    # exit 0 if up-to-date, 1 if drift (CI)
//   node scripts/regen-catalogs.mjs --pretty    # print multi-line constants to stdout (debug; no write)
//
// Hard-fails (exit 1) on a missing folder, a YAML parse error, or absent markers.
//
// KB -> constant mappings:
//   PRODUCT_SUBSTRATES  key = App.jsx product key (kbIdToAppKey: kebab->snake +
//                             the two overrides the wizard already uses); value =
//                             eligible_substrates[] as {id, tier, notes} in KB order.
//   SUBSTRATE_DETAIL    key = substrate KB id (kebab); value = {n, s, family, stocking}.
//
// Run after ANY KB change. vercel-build gates on `kb:check`.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import yaml from "js-yaml";

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(__dirname, "..");
const KB_ROOT = join(REPO_ROOT, "lfg-knowledge-base");
const APP_JSX = join(REPO_ROOT, "src", "App.jsx");

const args = process.argv.slice(2);
const CHECK = args.includes("--check");
const PRETTY = args.includes("--pretty");

// gray-matter's default js-yaml engine throws on duplicate mapping keys (e.g.
// substrates/blockout-banner.md). The PyYAML linter tolerates them (last wins);
// json: true makes js-yaml override duplicates instead of throwing, matching the
// linter's "this file is clean" contract. (Targeted — does not change scalar typing.)
const GRAY_MATTER_OPTS = {
  engines: {
    yaml: {
      parse: (str) => yaml.load(str, { json: true }),
      stringify: (obj) => yaml.dump(obj),
    },
  },
};

function fail(msg) {
  console.error(`regen-catalogs: ${msg}`);
  process.exit(1);
}

/** Read every non-`_` .md in a KB folder → [{ fileId, fm }]. */
function readFolder(folder) {
  const dir = join(KB_ROOT, folder);
  let files;
  try {
    files = readdirSync(dir);
  } catch (err) {
    fail(`KB folder not found: ${folder}/ (${err.message})`);
  }
  return files
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => {
      const full = join(dir, f);
      try {
        const { data } = matter(readFileSync(full, "utf8"), GRAY_MATTER_OPTS);
        return { fileId: f.replace(/\.md$/, ""), fm: data || {} };
      } catch (err) {
        fail(`YAML parse error in ${folder}/${f}: ${err.message.split("\n")[0]}`);
      }
    });
}

// The wizard's product-key convention, already encoded in App.jsx. Most KB
// product ids are a straight kebab->snake swap; two diverge.
const PRODUCT_KEY_OVERRIDES = {
  "wallpaper-b2b": "wallpaper",
  "dry-erase-wall-system": "dry_erase_wall",
};
const kbIdToAppKey = (kbId) =>
  PRODUCT_KEY_OVERRIDES[kbId] || String(kbId || "").replace(/-/g, "_");

// Drop a trailing " (...)" qualifier from a display_name / manufacturer so the
// brevity tag + name stay terse (the existing SUBSTRATE_DETAIL convention).
const terse = (str) => String(str ?? "").split(" (")[0].trim();

/** Sort an object's keys alphabetically (deterministic diffs). */
function sortKeys(obj) {
  const out = {};
  for (const k of Object.keys(obj).sort()) out[k] = obj[k];
  return out;
}

/** Synthesized brevity tag `s` — preserves the existing format exactly. */
function brevityTag(fm) {
  const manufacturer = fm.manufacturer ? terse(fm.manufacturer) : "multiple";
  const durability = fm.durability_class || "unknown";
  let s = `${manufacturer}; ${durability} durability`;
  const env = Array.isArray(fm.environment) ? fm.environment : [];
  if (env.length) s += `; ${env.join("/")}`;
  // Cert values in the KB now carry explanatory " (...)" suffixes; the tag wants
  // the bare codes (class_a_fire, 3m_mcs, …) — strip the qualifier off each.
  const certs = Array.isArray(fm.certifications) ? fm.certifications.map(terse) : [];
  if (certs.length) s += `; certs: ${certs.join(",")}`;
  return s;
}

function buildProductSubstrates() {
  const out = {};
  for (const { fileId, fm } of readFolder("products")) {
    const key = kbIdToAppKey(fm.id || fileId);
    const eligible = Array.isArray(fm.eligible_substrates)
      ? fm.eligible_substrates
      : [];
    // Keep KB order within a product — eligible_substrates[] is curated
    // (often best-fit-first); re-sorting by tier is a UX-layer concern.
    out[key] = eligible.map((e) => ({ id: e.id, tier: e.tier, notes: e.notes }));
  }
  return sortKeys(out);
}

function buildSubstrateDetail() {
  const out = {};
  for (const { fileId, fm } of readFolder("substrates")) {
    const id = fm.id || fileId;
    out[id] = {
      n: terse(fm.display_name || id),
      s: brevityTag(fm),
      family: fm.substrate_family || "",
      stocking: fm.stocking_status || "",
    };
  }
  return sortKeys(out);
}

/** The three-line marked block written back into App.jsx. */
function renderBlock(name, obj) {
  const json = JSON.stringify(obj);
  return (
    `// REGEN-START ${name} — DO NOT EDIT BY HAND. Run \`npm run kb:regen\`.\n` +
    `const ${name} = ${json};\n` +
    `// REGEN-END ${name}`
  );
}

/** Replace the marked region for `name` (markers inclusive) with `block`. */
function replaceMarked(src, name, block) {
  const re = new RegExp(`// REGEN-START ${name}[\\s\\S]*?// REGEN-END ${name}`);
  if (!re.test(src)) {
    fail(
      `REGEN markers for ${name} not found in src/App.jsx. ` +
        `Add "// REGEN-START ${name} ..." / "// REGEN-END ${name}" around the constant first.`
    );
  }
  return src.replace(re, block);
}

// ---------------------------------------------------------------------------

const productSubstrates = buildProductSubstrates();
const substrateDetail = buildSubstrateDetail();

if (PRETTY) {
  // Debug: print the multi-line constants; do not touch App.jsx.
  process.stdout.write(
    `const PRODUCT_SUBSTRATES = ${JSON.stringify(productSubstrates, null, 2)};\n\n`
  );
  process.stdout.write(
    `const SUBSTRATE_DETAIL = ${JSON.stringify(substrateDetail, null, 2)};\n`
  );
  process.exit(0);
}

const src = readFileSync(APP_JSX, "utf8");
let next = src;
next = replaceMarked(next, "PRODUCT_SUBSTRATES", renderBlock("PRODUCT_SUBSTRATES", productSubstrates));
next = replaceMarked(next, "SUBSTRATE_DETAIL", renderBlock("SUBSTRATE_DETAIL", substrateDetail));

if (CHECK) {
  if (next !== src) {
    fail(
      "src/App.jsx catalogs are OUT OF DATE vs lfg-knowledge-base/. " +
        "Run `npm run kb:regen` and commit the result."
    );
  }
  console.log("kb:check — App.jsx catalogs are up to date.");
  process.exit(0);
}

writeFileSync(APP_JSX, next);
console.log(
  `kb:regen — wrote PRODUCT_SUBSTRATES (${Object.keys(productSubstrates).length} products) ` +
    `+ SUBSTRATE_DETAIL (${Object.keys(substrateDetail).length} substrates) into src/App.jsx`
);
