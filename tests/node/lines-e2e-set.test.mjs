// `npm run test:e2e:lines` (scripts/e2e-lines.mjs) is the Playwright set a lines or geometry change runs (CLAUDE.md).
// On 2026-12-15 engine 3def0a01 changed where the canvas ends its lines and only a `connector` filter ran before it
// landed, so slate-lines-parity (the canvas vs slateboxjs/lines) went red on main.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { linesSpecs } from "../../scripts/e2e-lines.mjs";

const root = join(import.meta.dirname, "..", "..");

test("npm run test:e2e:lines runs the lines set", () => {
  assert.equal(JSON.parse(readFileSync(join(root, "package.json"), "utf8")).scripts["test:e2e:lines"], "node scripts/e2e-lines.mjs");
});

test("the set holds the parity spec and the line, connector, export and presenter specs", () => {
  const specs = linesSpecs(root);
  for (const f of ["slate-lines-parity", "architecture-lines", "native-workshop-lines", "connectors", "connector-custom-shape-edge",
    "connector-path-outline", "line-layering", "orthogonal-aligned-straight", "parallel-edges", "resize-rotate-geometry", "export",
    "export-svg-clean", "presentation", "presentation-layout"]) {
    assert.ok(specs.includes(`tests/e2e/${f}.spec.ts`), f);
  }
  assert.ok(specs.every((f) => !f.startsWith("tests/e2e/app-")));
});
