// Somebody plays with a slate in 3D: random slates, random hands, with real pointer events, and after every frame that is
// drawn the question whether a person would call it wonky (tests/harness/solid-view/play.ts has the questions).
//
//   npx playwright test solid-play --project=chromium                       a few fixed seeds, about a minute
//   PLAY_SEED=41 npx playwright test solid-play -g random --project=chromium      one seed again
//   PLAY_BODIES=1: with half of the notes standing as cylinders and boxes, beside any of these
//   PLAY_CASE='{"slate":...,"steps":...}' npx playwright test solid-play -g random --project=chromium   the short list a failure prints
//      (PLAY_SHOTS=folder: a picture after every step of it)
//   PLAY_MINUTES=20 [PLAY_LANES=4] [PLAY_FROM=1000] [PLAY_OUT=folder] npx playwright test solid-play -g random --project=chromium --workers=4   the long one: goes on after a finding, writes each to PLAY_OUT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { slateOf as plainOf, standing, stepsOf } from "../harness/solid-view/playbook.mjs";
import { Player, tell, type Case, type Step, type Wonky } from "../harness/solid-view/player";

test.use({ viewport: { width: 1200, height: 800 }, hasTouch: true, launchOptions: async ({ browserName }, use) => { await use(browserName === "chromium" ? { args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", "--font-render-hinting=none", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])] } : {}); } });
test.skip(({ browserName }) => browserName !== "chromium", "fingers are made with Chrome's own protocol");

const again = (one: Case) => `PLAY_CASE='${JSON.stringify(one).replace(/'/g, "\\u0027")}' npx playwright test solid-play -g random --project=chromium`;

// ─── What the owner met, by name ─────────────────────────────────────
// (2026-12-24, playing on a test server for some minutes. Every walk with a script had missed them.)

const box = (id: string, x: number, y: number, more: object = {}) => ({ id, x, y, w: 180, h: 110, shape: "roundedrectangle", fill: "#12a594", ink: "#ffffff", text: "", ...more });
const named = (name: string, one: Case, only?: (found: Wonky) => boolean) => test(name, async ({ page }) => {
  const player = new Player(page);
  await player.start();
  const { all, done } = await player.play(one, { on: true });
  await page.screenshot({ path: test.info().outputPath("at-the-end.png") });
  expect(done, "every step could be done").toBe(one.steps.length);
  expect(all.filter((each) => !only || only(each)).map(({ step, check, what }) => `step ${step}, ${check}: ${what}`)).toEqual([]);
});

const straight = (x: number, y: number, moves = 10) => Array.from({ length: moves }, (_, i) => [Math.round((x * (i + 1)) / moves), Math.round((y * (i + 1)) / moves)]);
const CYLINDER = { shape: "cylinder", w: 130, h: 150, fill: "#ffc53d", ink: "#33260a" };
/** A drag over the slate, in its own units: the same at every zoom. */
const over = (id: string, x: number, y: number, moves = 10): Step => ({ do: "drag", id, spot: 0.5, style: "slow", path: [[0, 0]], over: straight(x, y, moves) });
const two = { notes: [box("a", 0, 0), box("b", 300, 0, { fill: "#2f6fed" })], lines: [] };
for (const [side, x, y] of [["towards the eye", 0, 330], ["away from it", 0, -330], ["to the side", 420, 60]] as const) for (const tilt of [60, 76])
  named(`a note that is dragged ${side} is never cut open by the camera, tilt ${tilt}`, { slate: two, steps: [{ do: "turn", turn: 20, tilt }, { do: "zoom", at: [0.5, 0.5], dy: 120, times: 3 }, { do: "drag", id: "a", spot: 0.5, style: "slow", path: straight(x, y) }] }, ({ check }) => check === "cut open");
named("a note does not shoot away when the slate is seen from its side", { slate: two, steps: [{ do: "turn", turn: 0, tilt: 86 }, { do: "drag", id: "a", spot: 0.5, style: "slow", path: straight(20, -70) }] }, ({ check }) => /runs away|cut open|goes up/.test(check));
const HEIGHT = ({ check }: Wonky) => /high|height|grows|label|number|jumps|undo|reload/.test(check);
const raised = { notes: [box("raised", 0, 0, { base: 200, w: 240, h: 160 }), box("db", 420, 20, CYLINDER)], lines: [] };
named("a cylinder that is dragged past a raised note stays as high as it was", { slate: raised, steps: [{ do: "turn", turn: 0, tilt: 50 }, over("db", -240, 0), over("db", -60, 0), over("db", -200, 40)] }, HEIGHT);
named("a cylinder that is dropped wholly under a raised note stays where it is", { slate: { notes: [box("raised", 0, 0, { base: 300, w: 420, h: 300 }), box("db", 620, 80, CYLINDER)], lines: [] }, steps: [{ do: "turn", turn: 0, tilt: 40 }, over("db", -480, 0)] }, HEIGHT);
named("undo brings back a cylinder that was dragged past a raised note, and a reload shows the same", { slate: raised, steps: [over("db", -240, 0), { do: "reload" }, { do: "undo" }] }, HEIGHT);
named("a cylinder does not grow because somebody else raises the note beside it", { slate: { notes: [box("other", 0, 0, { w: 240, h: 160 }), box("db", 180, 20, CYLINDER)], lines: [] }, steps: [{ do: "theirs", id: "other", what: "base", value: 260 }] }, HEIGHT);
named("a cylinder does not grow when somebody else raises the note beside it in the middle of a drag", { slate: raised, steps: [{ ...over("db", -240, 0), theirs: { id: "raised", what: "base", value: 420, live: true } }] }, HEIGHT);
named("a cylinder that is dragged halfway over a thick note does not become as thick", { slate: { notes: [box("thick", 0, 0, { thickness: 240, w: 240, h: 160 }), box("db", 420, 20, CYLINDER)], lines: [] }, steps: [{ do: "turn", turn: 0, tilt: 50 }, over("db", -240, 0)] }, HEIGHT);

// (found by random play, on the base: the shared place is torn between both colors, and jumps with every move)
const STRIPES = ({ check }: Wonky) => check === "two colors in one place", high = (thickness?: number) => ({ w: 200, h: 130, ...(thickness && { thickness }) });
named("a note that is dragged over another as high as it lies wholly over it", { slate: { notes: [box("b", 300, 0, { ...high(), fill: "#2f6fed" }), box("a", 0, 0, high())], lines: [] }, steps: [over("a", 230, 40)] }, STRIPES);
// (which places are torn depends on the graphics card: so from several sides)
named("two notes that both have the number 40 are not torn where they overlap", { slate: { notes: [box("a", 0, 0, high(40)), box("b", 120, 50, { ...high(40), fill: "#2f6fed" })], lines: [] }, steps: [{ do: "pan", path: [[30, 10]] }, ...[[33, 20], [120, 62], [250, 45], [0, 5]].map(([turn, tilt]): Step => ({ do: "turn", turn, tilt })), { do: "zoom", at: [0.5, 0.5], dy: 150, times: 3 }] }, STRIPES);
named("a small note on the floor stays there when a raised one is dragged over it", { slate: { notes: [box("a", 420, 130, { w: 135, h: 135, shape: "circle" }), box("b", 330, 440, { w: 640, h: 620, base: 160, fill: "#2f6fed" })], lines: [] }, steps: [over("b", -85, -340)] }, ({ check }) => /jumps|others/.test(check));

// ─── Random play ─────────────────────────────────────────────────────

const SEEDS = [1, 2, 3, 4, 5, 6];
const { PLAY_BODIES, PLAY_SEED, PLAY_CASE, PLAY_MINUTES, PLAY_FROM, PLAY_OUT, PLAY_LANES, PLAY_SHOTS } = process.env, minutes = Number(PLAY_MINUTES) || 0;
const slateOf = (seed: number, bodies = Boolean(PLAY_BODIES)) => (bodies ? standing(seed, plainOf(seed)) : plainOf(seed));

if (minutes) for (const lane of Array.from({ length: Number(PLAY_LANES) || 1 }, (_, i) => i)) test(`random play, the long one, hand ${lane + 1}`, async ({ page }) => {
  test.setTimeout((minutes * 3 + 12) * 60_000);
  const player = new Player(page), known = new Map<string, any>(), began = Date.now(), out = join(PLAY_OUT ?? test.info().outputDir, `hand-${lane + 1}`), softly = new Map<string, any>();
  mkdirSync(out, { recursive: true });
  const write = () => writeFileSync(join(out, "findings.json"), JSON.stringify({ minutes: (Date.now() - began - shortening) / 60_000, seeds, steps, findings: [...known.values()].sort((a, b) => b.times - a.times), soft: [...softly.values()] }, null, 1));
  await player.start();
  // (the minutes are minutes of play: looking for the shortest way there comes on top)
  let seed = (Number(PLAY_FROM) || 1000) + 10_000 * lane, seeds = 0, steps = 0, shortening = 0;
  for (; Date.now() - began - shortening < minutes * 60_000; seed++) {
    const slate = slateOf(seed), one: Case = { slate, steps: stepsOf(seed, slate, 16) }, short: Array<{ key: string; check: string; step: number }> = [];
    try {
      const { all, soft, done } = await player.play(one, { on: true, seen: async (step, list) => {
        for (const each of list) {
          const key = `${each.check} / ${step ? one.steps[step - 1].do : "open"}`, is = known.get(key);
          if (is) { is.times++; if (is.seeds.length < 12 && !is.seeds.includes(seed)) is.seeds.push(seed); if (each.size > is.size) Object.assign(is, { size: each.size, what: each.what }); continue; }
          const name = `${String(known.size + 1).padStart(2, "0")}-${key.replace(/[^a-z]+/gi, "-")}`;
          known.set(key, { key, check: each.check, what: each.what, size: each.size, seeds: [seed], times: 1, after: Math.round((Date.now() - began - shortening) / 1000), picture: `${name}.png` });
          await page.screenshot({ path: join(out, `${name}.png`) });
          if (short.length < 3) short.push({ key, check: each.check, step });
        }
      } });
      seeds++; steps += done;
      for (const each of soft) if ((softly.get(each.check)?.size ?? 0) < each.size) softly.set(each.check, { ...each, seed });
      void all;
      const from = Date.now();
      for (const { key, check, step } of short) { const less = await player.shorten(one, check, Math.max(step, 0), 30), is = known.get(key), { all: last } = await player.play(less, { on: true }), same = last.filter((each) => each.check === check); Object.assign(is, { short: tell(less), again: again(less), shortWhat: same[0]?.what ?? "(not every time)" }); await page.screenshot({ path: join(out, is.picture.replace(".png", "-short.png")) }); write(); }
      shortening += Date.now() - from;
    } catch (error: any) {
      const key = `the page or the test stopped: ${String(error.message).split("\n")[0].slice(0, 120)}`;
      known.set(key, { key, seeds: [seed], times: 1, what: String(error.stack).slice(0, 800) });
      if (page.isClosed()) throw error;
      await player.start();
    }
    write();
  }
  console.log(`${seeds} slates, ${steps} steps in ${minutes} minutes: ${known.size} kinds of findings\n` + [...known.values()].map((each) => `- ${each.key} (${each.times} x, seeds ${each.seeds.join(" ")}): ${each.what}\n${each.short ?? ""}`).join("\n"));
  expect([...known.keys()]).toEqual([]);
});
else for (const [seed, bodies] of PLAY_CASE ? [[0, false] as const] : PLAY_SEED ? PLAY_SEED.split(/[ ,]+/).map((each) => [Number(each), Boolean(PLAY_BODIES)] as const) : [...SEEDS.map((seed) => [seed, false] as const), ...SEEDS.map((seed) => [seed, true] as const)]) test(`random play, ${PLAY_CASE ? "a case" : `seed ${seed}${bodies ? ", with cylinders and boxes" : ""}`}`, async ({ page }) => {
  test.setTimeout(150_000);
  const slate = PLAY_CASE ? null : slateOf(seed, bodies), one: Case = PLAY_CASE ? JSON.parse(PLAY_CASE) : { slate, steps: stepsOf(seed, slate) }, player = new Player(page);
  await player.start();
  // (a case can be looked at: a picture after every step)
  let shots = 0;
  if (PLAY_SHOTS) { mkdirSync(PLAY_SHOTS, { recursive: true }); player.after = player.midway = async () => { await page.screenshot({ path: join(PLAY_SHOTS, `${String(shots++).padStart(2, "0")}.png`) }); }; }
  const { all, done } = await player.play(one, { on: Boolean(PLAY_CASE) });
  if (!all.length) { expect(done, "it did something").toBeGreaterThanOrEqual(PLAY_CASE ? 0 : 5); return; }
  await page.screenshot({ path: test.info().outputPath("wonky.png") });
  const [{ check, what, step }] = all, less = PLAY_CASE ? one : await player.shorten(one, check, step);
  throw new Error(`${PLAY_CASE ? "" : `seed ${seed}, `}step ${step}: ${check}: ${what}\nall: ${all.map((each) => `${each.step} ${each.check}: ${each.what}`).join("\n     ")}\nthe shortest way there:\n${tell(less)}\nagain: ${bodies ? "PLAY_BODIES=1 " : ""}PLAY_SEED=${seed}, or\n${again(less)}`);
});

