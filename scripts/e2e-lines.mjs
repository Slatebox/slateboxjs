#!/usr/bin/env node
// npm run test:e2e:lines: the Playwright set (Chromium) a change to how lines are drawn or where they end must pass:
// every spec about lines, connectors, geometry, outlines, export or the presenter, slate-lines-parity always among
// them (the canvas vs slateboxjs/lines; engine 3def0a01 went red on main after only a `connector` filter ran,
// 2026-12-15). Extra arguments go to Playwright.
import { readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const LINES_SPEC = /line|connector|orthogonal|arrow|edge|geometry|outline|export|present/i;

export function linesSpecs(root) {
  return readdirSync(join(root, "tests", "e2e"))
    .filter((f) => f.endsWith(".spec.ts") && !f.startsWith("app-") && LINES_SPEC.test(f))
    .sort()
    .map((f) => `tests/e2e/${f}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const specs = linesSpecs(root);
  if (!specs.includes("tests/e2e/slate-lines-parity.spec.ts")) throw new Error("slate-lines-parity.spec.ts is missing");
  const run = spawnSync("npx", ["playwright", "test", "--project=chromium", ...process.argv.slice(2), ...specs], { cwd: root, stdio: "inherit" });
  process.exit(run.status ?? 1);
}
