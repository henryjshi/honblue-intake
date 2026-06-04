#!/usr/bin/env node
// Cross-platform runner for the KB linter (lfg-knowledge-base/_lint.py).
//
// Why a wrapper instead of `python lfg-knowledge-base/_lint.py` directly:
//   - On Windows, bare `python` hits the Microsoft Store alias; `py` works.
//   - On CI / Vercel / macOS / Linux, `python3` (or `python`) is the binary.
// So we probe interpreters in order and run the first that launches.
//
// Exit behavior:
//   - Linter runs clean (0) or finds errors (1) -> propagate. Hard gate on real
//     lint errors.
//   - Linter setup error (2: PyYAML missing / KB folders not found) -> warn and
//     exit 0. Vercel's build image has python3 but not PyYAML, and we don't want
//     a missing dev dependency to brick the deploy.
//   - No interpreter found -> warn and exit 0.
// In the skip cases the authoritative gate is the kb-lint GitHub Action, which
// always has Python 3 + PyYAML.

import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const linter = path.join(root, "lfg-knowledge-base", "_lint.py");
const candidates =
  process.platform === "win32"
    ? ["py", "python", "python3"]
    : ["python3", "python"];

for (const bin of candidates) {
  const result = spawnSync(bin, [linter], { stdio: "inherit", cwd: root });
  if (result.error && result.error.code === "ENOENT") continue; // not installed
  if (result.error) {
    console.error(`kb:lint — failed to run ${bin}: ${result.error.message}`);
    process.exit(1);
  }
  const status = result.status ?? 0;
  if (status === 2) {
    console.warn(
      "kb:lint — linter reported a setup error (exit 2; e.g. PyYAML not installed " +
        "in this environment). Skipping local lint; the kb-lint GitHub Action is the " +
        "authoritative gate."
    );
    process.exit(0);
  }
  process.exit(status);
}

console.warn(
  "kb:lint — no Python interpreter found (tried: " +
    candidates.join(", ") +
    "). Skipping local KB lint; the kb-lint GitHub Action is the authoritative gate."
);
process.exit(0);
