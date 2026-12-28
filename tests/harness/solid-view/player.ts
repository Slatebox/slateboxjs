/**
 * Two hands on a page with a slate in 3D, and what they do: a step of the playbook. tests/e2e/solid-play.spec.ts has them
 * on the harness page, a walk of the real app may have its own page (it gives the same `harness` and `play` on window).
 */
import type { CDPSession, Page } from "@playwright/test";
import { GRAPHICS_REMARK } from "./graphics-remark";
import { inWords } from "./playbook.mjs";

export type Step = Record<string, any>;
export interface Wonky { check: string; about: string; what: string; size: number }
export interface Case { slate: any; steps: Step[] }

/** Two hands on a page: what is asked of them is a step of the playbook. */
export class Player {
  readonly wrong: string[] = [];
  private finger: CDPSession | null = null;
  /** After every step (a picture, say). */
  after?: () => Promise<unknown>;
  /** Something to do in the middle of a drag, as a picture. */
  midway?: () => Promise<unknown>;
  /** Where the slate in 3D is in the window. */
  room = { left: 0, top: 0, right: 1200, bottom: 800 };
  constructor(readonly page: Page, /** What such a page says anyway. */ private readonly usual = /^$/) {
    page.on("pageerror", (error) => this.wrong.push(error.message.slice(0, 300)));
    page.on("console", (message) => { if (!this.usual.test(message.text()) && !GRAPHICS_REMARK.test(message.text()) && (message.type() === "error" || (message.type() === "warning" && /shader|webgl|could not/i.test(message.text())))) this.wrong.push(message.text().slice(0, 300)); });
  }
  async start() {
    await this.page.goto("/tests/harness/solid-view/index.html?bare&wait");
    await this.page.waitForFunction(() => (window as any).harness?.ready);
    await this.page.evaluate(() => import("/tests/harness/solid-view/play.ts" as any).then(() => {}));
    await this.sit();
  }
  /** The hands are at the page, and know how large the slate is there. */
  async sit() { this.finger ??= await this.page.context().newCDPSession(this.page); this.room = await this.call("room"); }
  protected call = (name: string, arg?: unknown): Promise<any> => this.page.evaluate(([name, arg]) => (window as any).play[name as string](arg), [name, arg] as const);
  protected told = (out: { wonky: Wonky[]; soft: Wonky[] }) => { for (const what of this.wrong.splice(0)) out.wonky.push({ check: "an error", about: "", what, size: 1 }); return out; };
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
    for (let i = 0; i < 4; i++) {
      const [chosen, many] = await this.page.evaluate((id) => { const s = (window as any).harness.view.content.selected; return [s.has(id), s.size]; }, id);
      if (chosen && many === 1) return true;
      // (from far away a finger beside a small note meets the arrows of the last one, as the browser helps it to: then this can't be done)
      if (i === 3) break;
      if (chosen) { await this.page.evaluate(() => (window as any).harness.view.root.focus()); await this.page.keyboard.press("Escape"); }
      if (!(await this.tap(id, { touch }))) return false;
      // Two taps on one place are a double-click, which opens the note in 2D.
      await this.page.evaluate(() => { (window as any).harness.view.lastTap = { at: 0, id: "", x: 0, y: 0 }; });
    }
    return false;
  }

  // What a page has its own way for: the walk in the real app (play-walk.mjs) has others.
  protected reload(): Promise<any> { return this.call("reload"); }
  protected theirs(what: any): Promise<unknown> { return this.call("theirs", what); }
  protected press(what: string, more?: unknown): Promise<unknown> { return what === "fit" ? this.call("fit") : what === "layers" ? this.call("layers", more) : this.call("view", what); }
  protected back(again: boolean): Promise<unknown> { return this.call("back", again); }

  /** → what was wonky, or null when the step could not be done (nothing there to take hold of) */
  async step(step: Step): Promise<{ wonky: Wonky[]; soft: Wonky[] } | null> {
    const { page, room } = this, { mouse } = page, rest = () => page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(null)))));
    if (step.do === "reload") return this.told(await this.reload());
    if (step.do === "drag") {
      // A finger moves what is chosen, a mouse too when it holds others.
      const holds = await page.evaluate((id) => { const { content } = (window as any).harness.view, part = content.partOf(id); return Boolean(part && content.holdsOthers(part)); }, step.id);
      if (step.with && step.with !== step.id) { if (!(await this.choose(step.with))) return null; if (!(await this.tap(step.id, { shift: true }))) return null; } else if (step.touch || holds) { if (!(await this.choose(step.id, step.touch))) return null; }
      const to = await this.call("begin", step);
      if (to.skip) return null;
      const { at } = to, out = { left: [-40, at.y], right: [page.viewportSize()!.width + 40, at.y], top: [at.x, -40], bottom: [at.x, page.viewportSize()!.height + 40] } as Record<string, [number, number]>, ways: Array<[number, number]> = [...(to.over ?? step.path).map(([x, y]: number[]) => [at.x + x, at.y + y]), ...(step.outside ? [out[step.outside]] : [])];
      const middle = Math.floor(ways.length / 2);
      // Inside the window unless the step says otherwise.
      const inside = ([x, y]: [number, number], last: boolean): [number, number] => (last && step.outside ? [x, y] : [Math.min(room.right - 3, Math.max(room.left + 3, x)), Math.min(room.bottom - 3, Math.max(room.top + 3, y))]);
      if (step.touch) await this.touch("touchStart", [at]); else { await mouse.move(at.x, at.y); await mouse.down(); }
      for (const [i, way] of ways.entries()) {
        const [x, y] = inside(way, i === ways.length - 1);
        if (step.touch) await this.touch("touchMove", [{ x, y }]); else await mouse.move(x, y);
        if (step.style !== "flick") await rest();
        if (step.theirs && i === middle) await this.theirs(step.theirs);
        if (i === middle) await this.midway?.();
      }
      if (step.touch) await this.touch("touchEnd", []); else await mouse.up();
      return this.told(await this.call("end"));
    }
    if (step.do === "thick" || step.do === "raise") {
      if (!(await this.choose(step.id))) return null;
      // A person sees the arrows of the note they chose before they take hold of one: until then the last note's stand there.
      await rest();
      const to = await this.call("begin", step);
      if (to.skip) return null;
      if (step.touch) await this.touch("touchStart", [to.at]); else { await mouse.move(to.at.x, to.at.y); await mouse.down(); }
      for (const [x, y] of step.path) { const p = { x: to.at.x + x, y: Math.min(room.bottom - 3, Math.max(room.top + 3, to.at.y + y)) }; if (step.touch) await this.touch("touchMove", [p]); else await mouse.move(p.x, p.y); await rest(); }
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
        const { at } = to, x = Math.min(room.right - 3 - at.x, Math.max(room.left + 3 - at.x, dx)), y = Math.min(room.bottom - 3 - at.y, Math.max(room.top + 3 - at.y, dy)), button = to.right ? "right" as const : "left" as const;
        await mouse.move(at.x, at.y); await mouse.down({ button });
        for (const t of [0.05, 0.4, 0.75, 1]) { await mouse.move(at.x + Math.round(x * t), at.y + Math.round(y * t)); await rest(); }
        await mouse.up({ button });
        if (Math.abs(x) < 3 && Math.abs(y) < 3) break;
      }
    } else if (step.do === "pan") {
      await mouse.move(to.at.x, to.at.y); await mouse.down({ button: "middle" });
      for (const [x, y] of step.path) { await mouse.move(to.at.x + x, to.at.y + y); await rest(); }
      await mouse.up({ button: "middle" });
    } else if (step.do === "scroll") { await mouse.move((room.left + room.right) / 2, (room.top + room.bottom) / 2); for (let i = 0; i < step.times; i++) await mouse.wheel(step.dx, step.dy);
    } else if (step.do === "zoom") {
      await mouse.move(to.at.x, to.at.y); await page.keyboard.down("Control");
      for (let i = 0; i < step.times; i++) { await mouse.wheel(0, step.dy); await rest(); }
      await page.keyboard.up("Control");
    } else if (step.do === "pinch") {
      const wide = 80, two = (t: number) => { const half = wide * (1 + (step.by - 1) * t), x = to.at.x + step.dx * t, y = to.at.y + step.dy * t; return [{ x: x - half, y }, { x: x + half, y }]; };
      await this.touch("touchStart", [two(0)[0]]); await this.touch("touchStart", two(0));
      for (const t of [0.3, 0.7, 1]) { await this.touch("touchMove", two(t)); await rest(); }
      await this.touch("touchEnd", [two(1)[0]]); await this.touch("touchEnd", []);
    } else if (step.do === "view") await this.press(step.name);
    else if (step.do === "fit") await this.press("fit");
    else if (step.do === "layers") await this.press("layers", step.spread);
    else if (step.do === "undo" || step.do === "redo") await this.back(step.do === "redo");
    else if (step.do === "theirs") await this.theirs(step);
    else if (step.do === "keys") { await page.evaluate(() => (window as any).harness.view.root.focus()); for (let i = 0; i < step.times; i++) { await page.keyboard.press(step.key); await rest(); } }
    return this.told(await this.call("end"));
  }

  /** Plays a case. `on`: goes on after a finding. → each finding with the number of its step (0: opening the slate) */
  async play({ slate, steps }: Case, { on = false, seen = (_: number, __: Wonky[]): Promise<unknown> | void => {} } = {}) {
    const all: Array<Wonky & { step: number }> = [], soft = new Map<string, Wonky>(), first = await this.open(slate), still = new Set<string>();
    let done = 0;
    const take = async (out: { wonky: Wonky[]; soft: Wonky[] }, step: number) => { 
      // What is wrong and stays wrong is one finding, at the step that brought it.
      out = { ...out, wonky: out.wonky.filter((each) => { const key = `${each.check} ${each.about}`, is = still.has(key); still.add(key); return !is; }) };
      all.push(...out.wonky.map((each) => ({ ...each, step }))); for (const each of out.soft) if ((soft.get(each.check)?.size ?? 0) < each.size) soft.set(each.check, each); if (out.wonky.length) await seen(step, out.wonky); };
    await take(first, 0);
    await this.after?.();
    for (const [i, step] of steps.entries()) {
      if (all.length && !on) break;
      const out = await this.step(step);
      if (out) { done++; await take(out, i + 1); await this.after?.(); }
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

export const tell = (one: Case) => [`${one.slate.notes.length} notes: ${one.slate.notes.map((n: any) => `${n.id} ${n.shape} ${n.w}x${n.h} at ${n.x},${n.y}${n.base !== undefined ? ` raised ${n.base}` : ""}${n.thickness !== undefined ? ` ${n.thickness} thick` : ""}${n.group ? " grouped" : ""}${n.locked ? " locked" : ""}${n.cut ? " (a hole)" : ""}`).join("; ")}`, ...one.steps.map((s, i) => `  ${i + 1}. ${inWords(s)}`)].join("\n");
