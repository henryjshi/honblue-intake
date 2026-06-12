// P-KB-HW1 — hardware layer wired into the KB API. Verifies the parser loads the
// 12 hardware/ entries (4th LFG layer: substrate + workflow + labor + hardware)
// and that getHardwareByProduct() resolves product -> hardware pairings used by
// the "Suggested hardware" cross-sell panel. Exercises the public index.js API
// (getKB + getHardwareByProduct) directly — the same surface the Hono routes use.
import { describe, test, expect } from "vitest";
import { getKB, getHardwareByProduct } from "../../api/_lib/kb/index.js";

describe("hardware layer in KB API", () => {
  test("getKB() stats include hardware count", async () => {
    const kb = await getKB();
    expect(kb.stats.hardware).toBe(12);
  });

  test("getHardwareByProduct('yard-sign') returns the yard-sign-stake", async () => {
    const hardware = await getHardwareByProduct("yard-sign");
    const ids = hardware.map((h) => h.frontmatter.id);
    expect(ids).toContain("yard-sign-stake");
  });

  test("getHardwareByProduct('backlit-signage') returns both T3 and LED5 ecosystem hardware", async () => {
    const hardware = await getHardwareByProduct("backlit-signage");
    const ids = hardware.map((h) => h.frontmatter.id);
    expect(ids).toContain("t3-channel-system");
    expect(ids).toContain("led5-strip-lighting");
  });
});
