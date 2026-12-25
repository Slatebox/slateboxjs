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

/** Run check-bundle-budget.mjs over a copy of dist/'s modules and wasm, changed by `change` first. */
function checkCopy(change) {
  const copy = mkdtempSync(join(tmpdir(), "slatebox-budget-"));
  try {
    for (const file of readdirSync(dist)) if (/\.(mjs|wasm)$|^solid-view\.cjs$/.test(file)) copyFileSync(join(dist, file), join(copy, file));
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
  // The room each ceiling has left, as the check itself measures it on the committed build: a fixed amount stopped
  // crossing the raw ceiling once slateboxjs.mjs got smaller (4,100 bytes added, 4,362 left), so the padding follows it.
  const base = checkCopy(() => {});
  const row = base.stdout.match(/'slateboxjs\.mjs'\s*│\s*(\d+)\s*│\s*(\d+)\s*│\s*(\d+)\s*│\s*(\d+)/);
  const plain = base.stdout.match(/A plain slate \([^)]*\): (\d+) bytes gzip \(ceiling (\d+)\)/);
  assert.ok(row && plain, "the check prints slateboxjs.mjs's sizes and the plain slate's");
  const [raw, rawCeiling, gzip, gzipCeiling] = row.slice(1).map(Number);
  // random bytes as base64: 4 characters for every 3 bytes, and gzip keeps about the 3 bytes. Each ceiling is passed by 1 KB.
  const bytes = Math.max(Math.ceil(((rawCeiling - raw + 1024) * 3) / 4), gzipCeiling - gzip + 1024, Number(plain[2]) - Number(plain[1]) + 1024);
  const run = checkCopy((copy) => {
    // that much that gzip cannot shrink, appended as a comment: past slateboxjs.mjs's raw and gzip ceilings and the plain slate's
    const file = join(copy, "slateboxjs.mjs");
    writeFileSync(file, readFileSync(file, "utf8") + "\n// " + randomBytes(bytes).toString("base64") + "\n");
  });
  assert.equal(run.status, 1);
  assert.match(run.stderr, /slateboxjs\.mjs is \d+ bytes raw, over its ceiling/);
  assert.match(run.stderr, /slateboxjs\.mjs is \d+ bytes gzip, over its ceiling/);
  assert.match(run.stderr, /A plain slate .* over its ceiling/);
});

test("a kernel wasm of the same size with one byte changed fails the check", () => {
  const run = checkCopy((copy) => {
    const file = join(copy, "manifold.wasm"), bytes = readFileSync(file);
    bytes[bytes.length - 1] ^= 1;
    writeFileSync(file, bytes);
  });
  assert.equal(run.status, 1);
  assert.match(run.stderr, /manifold\.wasm is not the one its size was measured for/);
});

test("a wasm file without a ceiling, and a canvas file that loads 3D, fail the check", () => {
  const run = checkCopy((copy) => {
    writeFileSync(join(copy, "other.wasm"), randomBytes(4096));
    const file = join(copy, "slateboxjs.mjs");
    writeFileSync(file, readFileSync(file, "utf8") + '\nimport("./solid.mjs");\n');
  });
  assert.equal(run.status, 1);
  assert.match(run.stderr, /other\.wasm \(4096 bytes\) has no ceiling/);
  assert.match(run.stderr, /slateboxjs\.mjs imports solid\.mjs/);
});

test("a 3D entry that brings its work along at once, instead of on first use, fails the check", () => {
  const run = checkCopy((copy) => {
    const core = readdirSync(copy).find((file) => /^solid-core-.*\.mjs$/.test(file)), file = join(copy, "solid.mjs");
    writeFileSync(file, `import "./${core}";\n` + readFileSync(file, "utf8"));
  });
  assert.equal(run.status, 1);
  assert.match(run.stderr, /slateboxjs\/solid as it is imported .* over the 30,000 of the 3D plan/);
});
