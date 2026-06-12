// Locks the KB industry dual-vocabulary convention so future edits can't drift:
//
//   - KB industry IDs  (filenames + cross-reference targets): KEBAB-case
//       e.g. financial-services, nonprofit-education
//   - industry_type enum (KB frontmatter values):             SNAKE_case
//       e.g. financial_services, nonprofit_education
//
// (The other 7 industries are single words with no separator.) Both forms live
// side-by-side in src/lib/kb-shapes.js INDUSTRY_TYPES as { id, enumValue }, and
// the split is documented in lfg-knowledge-base/_schema.md. App.jsx references
// KB industries by their KEBAB id (cross-ref form) and must never use the
// snake_case enum. This is the P-KB-INDUSTRY1 foundation-set closer — pure
// audit + regression test; no production code changes.
//
// NB: this project is ESM ("type": "module"), so __dirname is derived from
// import.meta.url and vitest globals are imported explicitly.
import { describe, test, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Read App.jsx source to scan for industry-related strings.
const APP_SRC = fs.readFileSync(path.join(__dirname, "..", "App.jsx"), "utf8");

// The 9 KB industry IDs (KEBAB-case — match lfg-knowledge-base/industries/*.md filenames).
const KB_INDUSTRY_IDS = [
  "aec", "agencies", "corporate", "financial-services",
  "government", "healthcare", "hospitality", "nonprofit-education",
  "retail",
];

describe("industry ID convention is locked", () => {
  test("App.jsx contains no stale underscore industry enums (financial_services / nonprofit_education)", () => {
    // The snake_case form is the industry_type *enum* value — it lives only in
    // kb-shapes.js as enumValue and must never leak into App.jsx.
    expect(APP_SRC).not.toMatch(/"financial_services"/);
    expect(APP_SRC).not.toMatch(/"nonprofit_education"/);
  });

  test("App.jsx references KB industries by their kebab id (cross-ref form), never the snake enum", () => {
    // App.jsx's INDUSTRY_LABEL_TO_KB_ID maps customer labels -> KB industry IDs,
    // which are KEBAB-case (the cross-reference target form). "Education" and
    // "Nonprofit / Government" both map to "nonprofit-education".
    //
    // Positive lock: the kebab cross-ref is present (catches someone renaming it
    // to the snake enum thinking it should match industry_type).
    expect(APP_SRC).toMatch(/"nonprofit-education"/);
    // Negative lock: the snake enum form never appears as a string in App.jsx.
    expect(APP_SRC).not.toMatch(/"nonprofit_education"/);
    // (financial-services is intentionally absent from App.jsx — no customer
    // label maps to it — so it is not asserted here.)
  });

  test("kb-shapes.js INDUSTRY_TYPES retains the dual vocabulary (id kebab + enumValue snake)", () => {
    const SHAPES_SRC = fs.readFileSync(
      path.join(__dirname, "..", "lib", "kb-shapes.js"),
      "utf8"
    );
    // Each multi-word row must carry BOTH the kebab id and the snake enumValue.
    expect(SHAPES_SRC).toMatch(/id:\s*"financial-services".*enumValue:\s*"financial_services"/s);
    expect(SHAPES_SRC).toMatch(/id:\s*"nonprofit-education".*enumValue:\s*"nonprofit_education"/s);
  });

  test("KB industries folder matches the 9 expected kebab IDs", () => {
    const dir = path.join(__dirname, "..", "..", "lfg-knowledge-base", "industries");
    const files = fs.readdirSync(dir)
      .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
      .map((f) => f.replace(/\.md$/, ""))
      .sort();
    expect(files).toEqual([...KB_INDUSTRY_IDS].sort());
  });

  test("yard-sign wizard Use Case discriminator includes `real_estate` (NOT an industry)", () => {
    // Lock in the fact that this string is wizard business logic — not a stale
    // industry ID. If this assertion fires later, someone is "fixing" a non-bug.
    expect(APP_SRC).toMatch(/value:\s*"real_estate".*Real estate listing/s);
  });
});
