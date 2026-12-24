// Somebody plays with a slate in 3D: random slates, random hands, with real pointer events, and after every frame that is
// drawn the question whether a person would call it wonky (tests/harness/solid-view/play.ts has the questions).
//
//   npx playwright test solid-play --project=chromium                       a few fixed seeds, about a minute
//   PLAY_SEED=41 npx playwright test solid-play -g random --project=chromium      one seed again
//   PLAY_CASE='{"slate":...,"steps":...}' npx playwright test solid-play -g random --project=chromium   the short list a failure prints
//   PLAY_MINUTES=20 [PLAY_FROM=1000] [PLAY_OUT=folder] npx playwright test solid-play -g random --project=chromium --workers=1   the long one: goes on after a finding, writes each to PLAY_OUT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test, type CDPSession, type Page } from "@playwright/test";
import { inWords, slateOf, stepsOf } from "../harness/solid-view/playbook.mjs";

test.use({ viewport: { width: 1200, height: 800 }, hasTouch: true, launchOptions: async ({ browserName }, use) => { await use(browserName === "chromium" ? { args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])] } : {}); } });
test.skip(({ browserName }) => browserName !== "chromium", "fingers are made with Chrome's own protocol");

type Step = Record<string, any>;
interface Wonky { check: string; what: string; size: number }
interface Case { slate: any; steps: Step[] }
const WIDE = 1200, TALL = 800;

/** Two hands on a page: what is asked of them is a step of the playbook. */
class Player {
  readonly wrong: string[] = [];
  private finger: CDPSession | null = null;
  constructor(readonly page: Page) {
    page.on("pageerror", (error) => this.wrong.push(error.message.slice(0, 300)));
    page.on("console", (message) => { if (message.type() === "error" || (message.type() === "warning" && /shader|webgl|could not/i.test(message.text()))) this.wrong.push(message.text().slice(0, 300)); });
  }
  async start() {
    await this.page.goto("/tests/harness/solid-view/index.html?bare&wait");
    await this.page.waitForFunction(() => (window as any).harness?.ready);
    await this.page.evaluate(() => import("/tests/harness/solid-view/play.ts" as any).then(() => {}));
    this.finger = await this.page.context().newCDPSession(this.page);
  }
  private call = (name: string, arg?: unknown): Promise<any> => this.page.evaluate(([name, arg]) => (window as any).play[name as string](arg), [name, arg] as const);
  private told = (out: { wonky: Wonky[]; soft: Wonky[] }) => { for (const what of this.wrong.splice(0)) out.wonky.push({ check: "an error", what, size: 1 }); return out; };
  open = async (slate: any) => this.told(await this.call("open", slate));
  touch = (type: string, points: Array<{ x: number; y: number; id?: number }>) => this.finger!.send("Input.dispatchTouchEvent", { type: type as any, touchPoints: points.map((p, i) => ({ id: i, ...p })) });

  private async tap(id: string, { shift = false, touch = false, spot = 0.5 } = {}): Promise<any> {
    const to = await this.call("begin", { do: "choose", id, spot });
    if (to.skip) return null;
    if (touch) { await this.touch("touchStart", [to.at]); await this.touch("touchEnd", []); } else { if (shift) await this.page.keyboard.down("Shift"); await this.page.mouse.click(to.at.x, to.at.y); if (shift) await this.page.keyboard.up("Shift"); }
    return to;
  }
  /** Only this note is chosen, whatever was. */
  private async choose(id: string, touch = false) {
    for (let i = 0; i < 3; i++) {
      const [chosen, many] = await this.page.evaluate((id) => { const s = (window as any).harness.view.content.selected; return [s.has(id), s.size]; }, id);
      if (chosen && many === 1) return true;
      if (chosen) { await this.page.evaluate(() => (window as any).harness.view.root.focus()); await this.page.keyboard.press("Escape"); }
      if (!(await this.tap(id, { touch }))) return false;
      // Two taps on one place are a double-click, which opens the note in 2D.
      await this.page.evaluate(() => { (window as any).harness.view.lastTap = { at: 0, id: "", x: 0, y: 0 }; });
    }
    return true;
  }

  /** → what was wonky, or null when the step could not be done (nothing there to take hold of) */
  async step(step: Step): Promise<{ wonky: Wonky[]; soft: Wonky[] } | null> {
    const { page } = this, { mouse } = page, rest = () => page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(null)))));
    if (step.do === "reload") return this.told(await this.call("reload"));
    if (step.do === "drag") {
      // A finger moves what is chosen, a mouse too when it holds others.
      const holds = await page.evaluate((id) => { const { content } = (window as any).harness.view, part = content.partOf(id); return Boolean(part && content.holdsOthers(part)); }, step.id);
      if (step.with && step.with !== step.id) { if (!(await this.choose(step.with))) return null; if (!(await this.tap(step.id, { shift: true }))) return null; } else if (step.touch || holds) { if (!(await this.choose(step.id, step.touch))) return null; }
      const to = await this.call("begin", step);
      if (to.skip) return null;
      const { at } = to, out = { left: [-40, at.y], right: [WIDE + 40, at.y], top: [at.x, -40], bottom: [at.x, TALL + 40] } as Record<string, [number, number]>, ways: Array<[number, number]> = [...(to.over ?? step.path).map(([x, y]: number[]) => [at.x + x, at.y + y]), ...(step.outside ? [out[step.outside]] : [])];
      const middle = Math.floor(ways.length / 2);
      // Inside the window unless the step says otherwise.
      const inside = ([x, y]: [number, number], last: boolean): [number, number] => (last && step.outside ? [x, y] : [Math.min(WIDE - 3, Math.max(3, x)), Math.min(TALL - 3, Math.max(3, y))]);
      if (step.touch) await this.touch("touchStart", [at]); else { await mouse.move(at.x, at.y); await mouse.down(); }
      for (const [i, way] of ways.entries()) {
        const [x, y] = inside(way, i === ways.length - 1);
        if (step.touch) await this.touch("touchMove", [{ x, y }]); else await mouse.move(x, y);
        if (step.style !== "flick") await rest();
        if (step.theirs && i === middle) await this.call("theirs", step.theirs);
      }
      if (step.touch) await this.touch("touchEnd", []); else await mouse.up();
      return this.told(await this.call("end"));
    }
    if (step.do === "thick" || step.do === "raise") {
      if (!(await this.choose(step.id))) return null;
      const to = await this.call("begin", step);
      if (to.skip) return null;
      if (step.touch) await this.touch("touchStart", [to.at]); else { await mouse.move(to.at.x, to.at.y); await mouse.down(); }
      for (const [x, y] of step.path) { const p = { x: to.at.x + x, y: Math.min(TALL - 3, Math.max(3, to.at.y + y)) }; if (step.touch) await this.touch("touchMove", [p]); else await mouse.move(p.x, p.y); await rest(); }
      if (step.touch) await this.touch("touchEnd", []); else await mouse.up();
      return this.told(await this.call("end"));
    }
    if (step.do === "tap") { if (!(await this.tap(step.id, { spot: step.spot }))) return null; return this.told(await this.call("end")); }
    const to = await this.call("begin", step);
    if (to.skip) return null;
    if (step.do === "turn") {
      // As many strokes as the window has room for.
      let { dx, dy } = to;
      for (let i = 0; i < 6 && (Math.abs(dx) > 0 || Math.abs(dy) > 0); i++) {
        if (i) { const again = await this.call("begin", step); to.at = again.at; to.right = again.right; dx = again.dx; dy = again.dy; if (Math.abs(dx) < 3 && Math.abs(dy) < 3) break; }
        const { at } = to, x = Math.min(WIDE - 3 - at.x, Math.max(3 - at.x, dx)), y = Math.min(TALL - 3 - at.y, Math.max(3 - at.y, dy)), button = to.right ? "right" as const : "left" as const;
        await mouse.move(at.x, at.y); await mouse.down({ button });
        for (const t of [0.05, 0.4, 0.75, 1]) { await mouse.move(at.x + Math.round(x * t), at.y + Math.round(y * t)); await rest(); }
        await mouse.up({ button });
        if (Math.abs(x) < 3 && Math.abs(y) < 3) break;
      }
    } else if (step.do === "pan") {
      await mouse.move(to.at.x, to.at.y); await mouse.down({ button: "middle" });
      for (const [x, y] of step.path) { await mouse.move(to.at.x + x, to.at.y + y); await rest(); }
      await mouse.up({ button: "middle" });
    } else if (step.do === "scroll") { await mouse.move(WIDE / 2, TALL / 2); for (let i = 0; i < step.times; i++) await mouse.wheel(step.dx, step.dy);
    } else if (step.do === "zoom") {
      await mouse.move(to.at.x, to.at.y); await page.keyboard.down("Control");
      for (let i = 0; i < step.times; i++) { await mouse.wheel(0, step.dy); await rest(); }
      await page.keyboard.up("Control");
    } else if (step.do === "pinch") {
      const wide = 80, two = (t: number) => { const half = wide * (1 + (step.by - 1) * t), x = to.at.x + step.dx * t, y = to.at.y + step.dy * t; return [{ x: x - half, y }, { x: x + half, y }]; };
      await this.touch("touchStart", [two(0)[0]]); await this.touch("touchStart", two(0));
      for (const t of [0.3, 0.7, 1]) { await this.touch("touchMove", two(t)); await rest(); }
      await this.touch("touchEnd", [two(1)[0]]); await this.touch("touchEnd", []);
    } else if (step.do === "view") await this.call("view", step.name);
    else if (step.do === "fit") await this.call("fit");
    else if (step.do === "layers") await this.call("layers", step.spread);
    else if (step.do === "undo" || step.do === "redo") await this.call("back", step.do === "redo");
    else if (step.do === "theirs") await this.call("theirs", step);
    else if (step.do === "keys") { await page.evaluate(() => (window as any).harness.view.root.focus()); for (let i = 0; i < step.times; i++) { await page.keyboard.press(step.key); await rest(); } }
    return this.told(await this.call("end"));
  }

  /** Plays a case. `on`: goes on after a finding. → each finding with the number of its step (0: opening the slate) */
  async play({ slate, steps }: Case, { on = false, seen = (_: number, __: Wonky[]): Promise<unknown> | void => {} } = {}) {
    const all: Array<Wonky & { step: number }> = [], soft = new Map<string, Wonky>(), first = await this.open(slate);
    let done = 0;
    const take = async (out: { wonky: Wonky[]; soft: Wonky[] }, step: number) => { all.push(...out.wonky.map((each) => ({ ...each, step }))); for (const each of out.soft) if ((soft.get(each.check)?.size ?? 0) < each.size) soft.set(each.check, each); if (out.wonky.length) await seen(step, out.wonky); };
    await take(first, 0);
    for (const [i, step] of steps.entries()) {
      if (all.length && !on) break;
      const out = await this.step(step);
      if (out) { done++; await take(out, i + 1); }
    }
    return { all, soft: [...soft.values()], done };
  }

  /** The shortest list of steps, and the fewest notes, that still show the same thing. */
  async shorten(from: Case, check: string, at: number, most = 45): Promise<Case> {
    let best: Case = { slate: from.slate, steps: from.steps.slice(0, at) }, tries = 0;
    const still = async (one: Case) => { if (++tries > most) return false; const { all } = await this.play(one, { on: true }); return all.some((each) => each.check === check); };
    const better = async (one: Case) => { if (await still(one)) { best = one; return true; } return false; };
    if (best.steps.length > 1) await better({ slate: best.slate, steps: best.steps.slice(-1) });
    for (let size = Math.floor(best.steps.length / 2); size >= 1; size = size > 1 ? Math.floor(size / 2) : 0) for (let i = Math.max(0, best.steps.length - 1 - size); best.steps.length > 1; i -= size) { await better({ slate: best.slate, steps: best.steps.filter((_, k) => k < i || k >= i + size) }); if (i <= 0) break; }
    for (const { id } of [...best.slate.notes].reverse()) if (best.slate.notes.length > 1 && !best.steps.some((s) => s.id === id || s.with === id || s.theirs?.id === id)) await better({ steps: best.steps, slate: { ...best.slate, notes: best.slate.notes.filter((n: any) => n.id !== id), lines: best.slate.lines.filter((l: any) => l.from !== id && l.to !== id) } });
    if (best.slate.lines.length) await better({ ...best, slate: { ...best.slate, lines: [] } });
    for (const [i, step] of best.steps.entries()) if (step.path?.length > 1) await better({ ...best, steps: best.steps.map((s, k) => (k === i ? { ...s, path: [s.path[s.path.length - 1]] } : s)) });
    return best;
  }
}

const tell = (one: Case) => [`${one.slate.notes.length} notes: ${one.slate.notes.map((n: any) => `${n.id} ${n.shape} ${n.w}x${n.h} at ${n.x},${n.y}${n.base !== undefined ? ` raised ${n.base}` : ""}${n.thickness !== undefined ? ` ${n.thickness} thick` : ""}${n.group ? " grouped" : ""}${n.locked ? " locked" : ""}${n.cut ? " (a hole)" : ""}`).join("; ")}`, ...one.steps.map((s, i) => `  ${i + 1}. ${inWords(s)}`)].join("\n");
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

// ─── Random play ─────────────────────────────────────────────────────

const SEEDS = [1, 2, 3, 4, 5, 6];
const { PLAY_SEED, PLAY_CASE, PLAY_MINUTES, PLAY_FROM, PLAY_OUT } = process.env, minutes = Number(PLAY_MINUTES) || 0;

if (minutes) test("random play, the long one", async ({ page }) => {
  test.setTimeout((minutes + 12) * 60_000);
  const player = new Player(page), known = new Map<string, any>(), until = Date.now() + minutes * 60_000, began = Date.now(), out = PLAY_OUT ?? test.info().outputDir, softly = new Map<string, any>();
  mkdirSync(out, { recursive: true });
  const write = () => writeFileSync(join(out, "findings.json"), JSON.stringify({ minutes: (Date.now() - began) / 60_000, seeds, steps, findings: [...known.values()].sort((a, b) => b.times - a.times), soft: [...softly.values()] }, null, 1));
  await player.start();
  let seed = Number(PLAY_FROM) || 1000, seeds = 0, steps = 0;
  for (; Date.now() < until; seed++) {
    const slate = slateOf(seed), one: Case = { slate, steps: stepsOf(seed, slate, 16) }, short: Array<{ key: string; check: string; step: number }> = [];
    try {
      const { all, soft, done } = await player.play(one, { on: true, seen: async (step, list) => {
        for (const each of list) {
          const key = `${each.check} / ${step ? one.steps[step - 1].do : "open"}`, is = known.get(key);
          if (is) { is.times++; if (is.seeds.length < 12 && !is.seeds.includes(seed)) is.seeds.push(seed); if (each.size > is.size) Object.assign(is, { size: each.size, what: each.what }); continue; }
          const name = `${String(known.size + 1).padStart(2, "0")}-${key.replace(/[^a-z]+/gi, "-")}`;
          known.set(key, { key, check: each.check, what: each.what, size: each.size, seeds: [seed], times: 1, after: Math.round((Date.now() - began) / 1000), picture: `${name}.png` });
          await page.screenshot({ path: join(out, `${name}.png`) });
          if (short.length < 3) short.push({ key, check: each.check, step });
        }
      } });
      seeds++; steps += done;
      for (const each of soft) if ((softly.get(each.check)?.size ?? 0) < each.size) softly.set(each.check, { ...each, seed });
      void all;
      for (const { key, check, step } of short) { const less = await player.shorten(one, check, Math.max(step, 0), 30), is = known.get(key), { all: last } = await player.play(less, { on: true }), same = last.filter((each) => each.check === check); Object.assign(is, { short: tell(less), again: again(less), shortWhat: same[0]?.what ?? "(not every time)" }); await page.screenshot({ path: join(out, is.picture.replace(".png", "-short.png")) }); write(); }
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
else for (const seed of PLAY_CASE ? [0] : PLAY_SEED ? PLAY_SEED.split(/[ ,]+/).map(Number) : SEEDS) test(`random play, ${PLAY_CASE ? "a case" : `seed ${seed}`}`, async ({ page }) => {
  test.setTimeout(150_000);
  const slate = PLAY_CASE ? null : slateOf(seed), one: Case = PLAY_CASE ? JSON.parse(PLAY_CASE) : { slate, steps: stepsOf(seed, slate) }, player = new Player(page);
  await player.start();
  const { all, done } = await player.play(one, { on: Boolean(PLAY_CASE) });
  if (!all.length) { expect(done, "it did something").toBeGreaterThan(PLAY_CASE ? 0 : 4); return; }
  await page.screenshot({ path: test.info().outputPath("wonky.png") });
  const [{ check, what, step }] = all, less = PLAY_CASE ? one : await player.shorten(one, check, step);
  throw new Error(`${PLAY_CASE ? "" : `seed ${seed}, `}step ${step}: ${check}: ${what}\nall: ${all.map((each) => `${each.step} ${each.check}: ${each.what}`).join("\n     ")}\nthe shortest way there:\n${tell(less)}\nagain: PLAY_SEED=${seed}, or\n${again(less)}`);
});

