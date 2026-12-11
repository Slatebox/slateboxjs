import { defineConfig } from "vitest/config";
import base from "./vitest.config";

// Timing benches: real budgets, run on a quiet machine (`npm run bench`), never inside `npm test`, where load from
// the rest of the suite made them flaky. Same environment and aliases as the unit suite; only the files differ.
export default defineConfig({
  ...base,
  test: { ...base.test, include: ["tests/bench/**/*.bench.test.ts"], fileParallelism: false },
});
