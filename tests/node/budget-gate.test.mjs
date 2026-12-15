// `npm run check:budget` is a blocking step of the engine's CI (.github/workflows/ci.yml, after the build): a build
// past any ceiling fails the run. It had been an informational step (continue-on-error) and stayed red from dfd4911c to
// 892a78df (2026-12-15) without anyone seeing it. These run the same script on a copy of the built files.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = join(import.meta.dirname, "..", "..");
const dist = join(root, "dist");

/** Run check-bundle-budget.mjs over a copy of dist/'s modules, changed by `change` first. */
function checkCopy(change) {
  const copy = mkdtempSync(join(tmpdir(), "slatebox-budget-"));
  try {
    for (const file of readdirSync(dist)) if (file.endsWith(".mjs")) copyFileSync(join(dist, file), join(copy, file));
    change(copy);
    return spawnSync(process.execPath, [join(root, "scripts", "check-bundle-budget.mjs")], {
      cwd: root,
      env: { ...process.env, SLATEBOX_BUDGET_DIST: copy },
      encoding: "utf8",
    });
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
}

test("CI runs the budget as a blocking step, after the build", () => {
  const ci = readFileSync(join(root, ".github", "workflows", "ci.yml"), "utf8");
  const steps = ci.split(/\n\s*- (?=name:|uses:)/);
  const budget = steps.findIndex((step) => /run: npm run check:budget\b/.test(step));
  const build = steps.findIndex((step) => /run: npm run build\b/.test(step));
  assert.ok(budget > 0, "a step runs npm run check:budget");
  assert.ok(build > 0 && build < budget, "the budget runs on the build it checks");
  assert.doesNotMatch(steps[budget], /continue-on-error/, "the budget step fails the run");
});

test("the committed build is within every ceiling", () => {
  const run = checkCopy(() => {});
  assert.equal(run.status, 0, run.stderr);
});

test("a build past a ceiling fails the check", () => {
  const run = checkCopy((copy) => {
    // 4 KB that gzip cannot shrink, appended as a comment: past slateboxjs.mjs's raw and gzip ceilings
    const file = join(copy, "slateboxjs.mjs");
    writeFileSync(file, readFileSync(file, "utf8") + "\n// " + randomBytes(3072).toString("base64") + "\n");
  });
  assert.equal(run.status, 1);
  assert.match(run.stderr, /slateboxjs\.mjs is \d+ bytes raw, over its ceiling/);
  assert.match(run.stderr, /slateboxjs\.mjs is \d+ bytes gzip, over its ceiling/);
  assert.match(run.stderr, /A plain slate .* over its ceiling/);
});
