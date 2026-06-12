// P-KB-REGEN1 — guards the KB-derived catalogs in App.jsx. Confirms the regen
// script is in sync with lfg-knowledge-base/ (kb:check), that the new P8 products
// and P-Taxo substrates surfaced, that the new family/stocking fields are present,
// that the brevity-tag format is preserved, that regen is idempotent, and that
// PRODUCT_FINISHING is (intentionally) NOT regenerated this PR.
import { describe, test, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.join(__dirname, "..", "..");

const readApp = () =>
  fs.readFileSync(path.join(REPO_ROOT, "src", "App.jsx"), "utf8");
const extract = (src, name) => {
  const re = new RegExp(
    `REGEN-START ${name}.*?const ${name} = (\\{.*?\\});\\s*// REGEN-END`,
    "s"
  );
  const m = src.match(re);
  expect(m).toBeTruthy();
  return JSON.parse(m[1]);
};

describe("regen-catalogs.mjs", () => {
  test("--check passes on a clean repo (regen output matches App.jsx)", () => {
    // Should not throw; exits 0 silently.
    execSync("node scripts/regen-catalogs.mjs --check", { cwd: REPO_ROOT });
  });

  test("PRODUCT_SUBSTRATES contains all 5 new P8 products", () => {
    const ps = extract(readApp(), "PRODUCT_SUBSTRATES");
    expect(ps).toHaveProperty("anti_graffiti_wrap");
    expect(ps).toHaveProperty("interpretive_panel");
    expect(ps).toHaveProperty("channel_letters");
    expect(ps).toHaveProperty("lightbox_cabinet_sign");
    expect(ps).toHaveProperty("monument_sign");
  });

  test("SUBSTRATE_DETAIL contains all 31 new P-Taxo substrate IDs (sample check)", () => {
    const sd = extract(readApp(), "SUBSTRATE_DETAIL");
    // Spot-check a handful of new entries from P-Taxo Step 4:
    expect(sd).toHaveProperty("3m-ij280cv4");
    expect(sd).toHaveProperty("gatorfoam");
    expect(sd).toHaveProperty("styrene-hips-sheet");
    expect(sd).toHaveProperty("ecoboard");
    expect(sd).toHaveProperty("tango-sbs-coated-board");
  });

  test("SUBSTRATE_DETAIL entries have new family + stocking fields", () => {
    const sd = extract(readApp(), "SUBSTRATE_DETAIL");
    expect(sd["3m-ij40"]).toHaveProperty("n");
    expect(sd["3m-ij40"]).toHaveProperty("s");
    expect(sd["3m-ij40"]).toHaveProperty("family");
    expect(sd["3m-ij40"]).toHaveProperty("stocking");
    // Confirm at least one entry has a non-empty stocking value.
    const withStocking = Object.values(sd).filter((v) => v.stocking);
    expect(withStocking.length).toBeGreaterThan(50);
  });

  test("brevity tag `s` format preserved on a known entry", () => {
    const sd = extract(readApp(), "SUBSTRATE_DETAIL");
    // 3m-ij40 should match the existing format exactly:
    expect(sd["3m-ij40"].s).toBe(
      "3M; medium durability; indoor/outdoor/fleet; certs: 3m_mcs"
    );
  });

  test("idempotency: running regen twice produces identical output", () => {
    execSync("node scripts/regen-catalogs.mjs", { cwd: REPO_ROOT });
    const src1 = readApp();
    execSync("node scripts/regen-catalogs.mjs", { cwd: REPO_ROOT });
    const src2 = readApp();
    expect(src1).toBe(src2);
  });

  test("PRODUCT_FINISHING is NOT regenerated this PR (still hand-maintained)", () => {
    // Should NOT have REGEN markers around PRODUCT_FINISHING.
    expect(readApp()).not.toMatch(/REGEN-START PRODUCT_FINISHING/);
  });
});
