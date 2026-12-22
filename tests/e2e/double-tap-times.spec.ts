import { test, expect, type Browser, type Page } from "@playwright/test";

// A double-tap is told by when the finger touched and lifted (the events' own times), not by when the engine gets to
// run: on a busy page one double-tap was taken for two taps, and two taps for one. A tap that rests on the glass counts
// too: only the pause between the taps is timed, as a phone times it.
type Kind = "touch" | "pen" | "mouse";
/** press and lift in ms from the start of the first press; dx: how far the pointer has moved by the lift. */
interface Tap { press: number; lift: number; kind?: Kind; dx?: number }
interface Case { name: string; taps: Tap[]; opens: boolean; busy?: [from: number, ms: number] }

const pair = (rest: number, pause: number, kind?: Kind): Tap[] => [{ press: 0, lift: rest, kind }, { press: rest + pause, lift: 2 * rest + pause, kind }];
const CASES: Case[] = [
  { name: "a quick double-tap", taps: pair(70, 150), opens: true },
  { name: "a pause of 300 ms, each tap 200 ms on the glass", taps: pair(200, 300), opens: true },
  { name: "a quick double-tap while the page is busy", taps: pair(70, 150), opens: true, busy: [150, 600] },
  { name: "two taps 700 ms apart", taps: pair(90, 700), opens: false },
  { name: "two taps 700 ms apart, the page busy over the first lift", taps: pair(90, 700), opens: false, busy: [60, 500] },
  { name: "a tap, then a long press", taps: [{ press: 0, lift: 80 }, { press: 230, lift: 1130 }], opens: false },
  { name: "a tap, then a drag", taps: [{ press: 0, lift: 80 }, { press: 230, lift: 400, dx: 60 }], opens: false },
];
const MOUSE: Case[] = [
  { name: "a quick double click", taps: pair(60, 120, "mouse"), opens: true },
  { name: "a quick double click while the page is busy", taps: pair(60, 120, "mouse"), opens: true, busy: [120, 600] },
  { name: "two clicks 700 ms apart, the page busy over the first lift", taps: pair(60, 700, "mouse"), opens: false, busy: [30, 500] },
  { name: "a finger's tap, then a click 700 ms later", taps: [{ press: 0, lift: 80 }, { press: 780, lift: 840, kind: "mouse" }], opens: false },
  { name: "a click, then a quick double-tap", taps: [{ press: 0, lift: 60, kind: "mouse" }, { press: 860, lift: 930 }, { press: 1080, lift: 1150 }], opens: true },
];

async function boot(page: Page, options: { grouped?: boolean; viewOnly?: boolean } = {}) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async ({ grouped, viewOnly }) => {
    const sb = (window as any).Slatebox, w = window as any;
    const div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:390px;height:700px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, viewOnly ? { isReadOnly: () => true } : {}).init();
    s.nodes.add(new sb.node({ id: "C", xPos: 40, yPos: 200, width: 300, height: 160, text: "" }));
    s.nodes.add(new sb.node({ id: "T", xPos: 60, yPos: 220, width: 200, height: 40, text: "Gap assessment" }));
    const v2 = (w.__v2 = s.v2), note = v2.nodes.one("T");
    if (grouped) v2.groupNodes([v2.nodes.one("C"), note]);
    v2.clearSelection();
    // How often a double-tap was acted on: one double-tap, one time.
    w.__acts = 0;
    const act = note.handleDoubleClickEdit.bind(note);
    note.handleDoubleClickEdit = () => { w.__acts++; act(); };
    await new Promise((r) => setTimeout(r, 300));
  }, options);
}

const middle = (page: Page) =>
  page.evaluate(() => {
    const r = document.querySelector('#slateCanvas [data-node-id="T"]')!.getBoundingClientRect();
    return { x: r.x + r.width * 0.4, y: r.y + r.height / 2 };
  });
const result = (page: Page) =>
  page.evaluate(() => ({ acts: (window as any).__acts, editing: (window as any).__v2.nodes.allNodes.some((n: any) => !!n.editor?.isInlineEditing?.()) }));

/** The browser's own input (Chromium). A touch carries the finger's own time; the browser times a mouse and a pen as they arrive. */
async function play(page: Page, { taps, busy }: Case) {
  const { x, y } = await middle(page), cdp = await page.context().newCDPSession(page), t0 = Date.now() + 60, sent: Promise<unknown>[] = [];
  if (busy) await page.evaluate(({ at, ms }) => { setTimeout(() => { const t = performance.now(); while (performance.now() - t < ms); }, Math.max(0, at - Date.now())); }, { at: t0 + busy[0], ms: busy[1] });
  const at = async (ms: number) => { const wait = t0 + ms - Date.now(); if (wait > 0) await new Promise((r) => setTimeout(r, wait)); return (t0 + ms) / 1000; };
  for (const { press, lift, kind = "touch", dx = 0 } of taps) {
    const point = (d: number) => [{ x: x + d, y, radiusX: 11, radiusY: 11, force: 1 }];
    const mouse = { y, button: "left" as const, clickCount: 1, pointerType: (kind === "pen" ? "pen" : "mouse") as "pen" | "mouse" };
    const touch = kind === "touch";
    sent.push(touch ? cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: point(0), timestamp: await at(press) })
      : cdp.send("Input.dispatchMouseEvent", { type: "mousePressed", x, buttons: 1, ...(await at(press), mouse) }));
    if (dx) for (const k of [0.3, 0.6, 1]) sent.push(cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: point(dx * k), timestamp: await at(press + (lift - press) * k * 0.9) }));
    sent.push(touch ? cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [], timestamp: await at(lift) })
      : cdp.send("Input.dispatchMouseEvent", { type: "mouseReleased", x, buttons: 0, ...(await at(lift), mouse) }));
  }
  await Promise.all(sent);
  await page.waitForTimeout(400);
}

const DEVICES = { phone: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, "a laptop with a touch screen": { viewport: { width: 1280, height: 800 }, hasTouch: true } };

for (const [device, options] of Object.entries(DEVICES)) test.describe("real input, " + device, () => {
  test.skip(({ browserName }) => browserName !== "chromium", "Only Chromium takes real touches with their own times");
  const open = async (browser: Browser, slate: Parameters<typeof boot>[1]) => { const page = await (await browser.newContext(options)).newPage(); await boot(page, slate); return page; };
  for (const c of device === "phone" ? CASES : [...CASES, ...MOUSE]) test(c.name, async ({ browser }) => {
    for (const grouped of [true, false]) {
      const page = await open(browser, { grouped });
      await play(page, c);
      expect(await result(page), grouped ? "in a group" : "on its own").toEqual({ acts: c.opens ? 1 : 0, editing: c.opens });
      await page.context().close();
    }
  });
  test("a pen", async ({ browser }) => {
    for (const c of CASES.slice(0, 5)) {
      const page = await open(browser, {});
      await play(page, { ...c, taps: c.taps.map((t) => ({ ...t, kind: "pen" })) });
      expect(await result(page), c.name).toEqual({ acts: c.opens ? 1 : 0, editing: c.opens });
      await page.context().close();
    }
  });
  test("a view-only slate stays as it is", async ({ browser }) => {
    for (const c of CASES.slice(0, 3)) {
      const page = await open(browser, { viewOnly: true });
      expect(await page.evaluate(() => (window as any).__v2.isReadOnly())).toBe(true);
      const before = await page.evaluate(() => JSON.stringify((window as any).__v2.nodes.allNodes.map((n: any) => [n.id, n.options.x, n.options.y, n.options.text])));
      await play(page, c);
      expect((await result(page)).editing, c.name).toBe(false);
      expect(await page.evaluate(() => JSON.stringify((window as any).__v2.nodes.allNodes.map((n: any) => [n.id, n.options.x, n.options.y, n.options.text])))).toBe(before);
      await page.context().close();
    }
  });
});

// Every browser: events that say when they happened, handed over late, as a busy page gets them.
for (const kind of ["touch", "pen", "mouse"] as const) test(`${kind}: the events' own times decide, however late they arrive`, async ({ page }) => {
  for (const c of kind === "mouse" ? MOUSE.slice(0, 3) : CASES.slice(0, 6)) {
    await boot(page);
    const { x, y } = await middle(page);
    // WebKit can answer elementFromPoint with nothing for a moment after the slate is drawn: wait until the note is there.
    await page.waitForFunction(({ x, y }) => !!document.elementFromPoint(x, y), { x, y });
    await page.evaluate(async ({ taps, kind, x, y }) => {
      const t0 = performance.now(), target = document.elementFromPoint(x, y)!;
      for (const tap of taps) for (const type of ["press", "lift"] as const) {
        const e = new PointerEvent(type === "press" ? "pointerdown" : "pointerup", { bubbles: true, cancelable: true, pointerId: 7, isPrimary: true, pointerType: kind, button: 0, clientX: x, clientY: y });
        Object.defineProperty(e, "timeStamp", { value: t0 + tap[type] });
        target.dispatchEvent(e);
        await new Promise((r) => setTimeout(r, type === "lift" ? 520 : 5));
      }
    }, { taps: c.taps, kind, x, y });
    expect(await result(page), c.name).toEqual({ acts: c.opens ? 1 : 0, editing: c.opens });
  }
});
