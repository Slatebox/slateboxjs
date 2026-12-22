import { expect, test, type Page } from "@playwright/test";

// What a person holds is drawn on top while they drag it, on their screen only, and goes back to its own place in the
// drawing however the drag ends (2026-12-22). A press alone raises nothing. Two clicks on a note open it, fast or slow,
// from a hand or an agent, and a hand slipping a pixel onto the note in front makes nothing new.

async function boot(page: Page, notes: any[]) {
  await page.setViewportSize({ width: 1000, height: 700 });
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async (notes) => {
    const w = window as any, host = document.createElement("div");
    host.id = "slateCanvas";
    host.style.cssText = "width:1000px;height:700px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(host);
    const facade = await new w.Slatebox.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    w.slate = facade.v2;
    for (const n of notes) await w.slate.addNode(n).ready;
    w.slate.clearSelection();
    w.opened = [];
    for (const n of w.slate.getAllNodes()) {
      const open = n.handleDoubleClickEdit.bind(n);
      n.handleDoubleClickEdit = () => { w.opened.push(n.id); open(); };
    }
    await new Promise((r) => setTimeout(r, 400));
  }, notes);
}

const N = (o: any) => ({ width: 160, height: 120, text: o.id, backgroundColor: "#bde0fe", ...o });
const drawn = (page: Page) =>
  page.evaluate(() => {
    const list = (window as any).slate.getAllNodes();
    return [...list].sort((a: any, b: any) => (a.svgGroup.node.compareDocumentPosition(b.svgGroup.node) & 4 ? -1 : 1)).map((n: any) => n.id);
  });
const saved = (page: Page) => page.evaluate(() => (window as any).slate.getAllNodes().map((n: any) => n.id));
const center = (page: Page, id: string, u = 0.5, v = 0.5) =>
  page.evaluate(({ id, u, v }) => {
    const r = (window as any).slate.getNode(id).svgGroup.node.getBoundingClientRect();
    return { x: Math.round(r.left + r.width * u), y: Math.round(r.top + r.height * v) };
  }, { id, u, v });
const top = (page: Page, x: number, y: number) =>
  page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.closest("[data-node-id]")?.getAttribute("data-node-id"), { x, y });
const state = (page: Page) =>
  page.evaluate(() => {
    const w = window as any;
    return { notes: w.slate.getAllNodes().length, opened: w.opened.splice(0), dragging: w.slate.getAllNodes().filter((n: any) => n.isDragging).map((n: any) => n.id) };
  });

// "back" is first in the list, under the rest, and holds "mid" and "front" whole (a frame: never raised over the notes
// it holds); "mid" sits half under "front".
const NOTES = [N({ id: "back", x: 60, y: 60, width: 700, height: 460 }), N({ id: "mid", x: 200, y: 200 }), N({ id: "front", x: 300, y: 240 }), N({ id: "far", x: 800, y: 560, width: 120, height: 80 })];
const ORDER = NOTES.map((n) => n.id);

test("a press raises nothing; a drag raises the note held, past a click's few pixels; the drop puts it back", async ({ page }) => {
  await boot(page, NOTES);
  const at = await center(page, "mid", 0.2, 0.2);
  await page.mouse.move(at.x, at.y);
  await page.mouse.down();
  await page.waitForTimeout(150);
  expect(await drawn(page), "pressed").toEqual(ORDER);
  await page.mouse.move(at.x + 3, at.y);
  expect(await drawn(page), "a click's wobble").toEqual(ORDER);
  await page.mouse.move(at.x + 120, at.y + 60, { steps: 8 });
  expect(await drawn(page), "dragged").toEqual(["back", "front", "far", "mid"]);
  // what is held is what is seen, over the note that was in front of it
  const held = await center(page, "mid");
  expect(await top(page, held.x, held.y)).toBe("mid");
  expect(await saved(page)).toEqual(ORDER);
  await page.mouse.up();
  await page.waitForTimeout(400);
  expect(await drawn(page), "dropped").toEqual(ORDER);
  expect(await saved(page)).toEqual(ORDER);
});

test("Escape during a drag, and a note dragged then let go over another, are both back in place", async ({ page }) => {
  await boot(page, NOTES);
  const at = await center(page, "mid", 0.2, 0.2);
  await page.mouse.move(at.x, at.y);
  await page.mouse.down();
  await page.mouse.move(at.x + 40, at.y + 30, { steps: 6 });
  expect(await drawn(page)).toEqual(["back", "front", "far", "mid"]);
  await page.keyboard.press("Escape");
  await page.mouse.move(at.x + 60, at.y + 40, { steps: 3 });
  await page.mouse.up();
  await page.waitForTimeout(400);
  expect(await drawn(page)).toEqual(ORDER);
  expect((await state(page)).dragging).toEqual([]);
});

test("a note removed while it is dragged lets go of the slate: the others draw in order and show their dots again", async ({ page }) => {
  await boot(page, NOTES);
  const at = await center(page, "mid", 0.2, 0.2);
  await page.mouse.move(at.x, at.y);
  await page.mouse.down();
  await page.mouse.move(at.x + 80, at.y, { steps: 6 });
  await page.evaluate(() => { const s = (window as any).slate; s.removeNode("mid") });
  await page.mouse.up();
  await page.waitForTimeout(400);
  expect(await drawn(page)).toEqual(["back", "front", "far"]);
  expect(await page.evaluate(() => (window as any).slate._moving ?? null)).toBeNull();
  const f = await center(page, "front", 0.8, 0.8);
  await page.mouse.move(f.x, f.y, { steps: 4 });
  await page.waitForTimeout(250);
  expect(await page.evaluate(() => (window as any).slate.getNode("front").connectionHandlesVisible)).toBe(true);
});

test("no other note shows its dots while one is dragged across it", async ({ page }) => {
  await boot(page, [N({ id: "A", x: 100, y: 200, width: 300, height: 200 }), N({ id: "B", x: 460, y: 230 }), N({ id: "C", x: 680, y: 230 })]);
  const a = await center(page, "A", 0.9, 0.5);
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  const seen = new Set<string>();
  for (let k = 1; k <= 30; k++) {
    await page.mouse.move(a.x + k * 12, a.y);
    await page.waitForTimeout(12);
    for (const id of await page.evaluate(() => (window as any).slate.getAllNodes().filter((n: any) => n.connectionHandlesVisible).map((n: any) => n.id))) if (id !== "A") seen.add(id);
  }
  await page.mouse.up();
  expect([...seen]).toEqual([]);
});

test("a finger the system takes away mid-drag ends the drag where it is, and the note is back in place", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Uses Chromium device input for real touch events");
  await boot(page, NOTES);
  const at = await center(page, "mid", 0.2, 0.2);
  const cdp = await page.context().newCDPSession(page);
  const touch = (type: string, x: number, y: number) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchCancel" ? [] : [{ x, y, radiusX: 8, radiusY: 8, force: 1 }] });
  await touch("touchStart", at.x, at.y);
  for (let k = 1; k <= 6; k++) { await page.waitForTimeout(20); await touch("touchMove", at.x + k * 15, at.y) }
  expect(await drawn(page)).toEqual(["back", "front", "far", "mid"]);
  await touch("touchCancel", 0, 0);
  await page.waitForTimeout(400);
  const x = await page.evaluate(() => (window as any).slate.getNode("mid").options.x);
  expect(x).toBeGreaterThan(260);
  expect(await drawn(page)).toEqual(ORDER);
  expect((await state(page)).dragging).toEqual([]);
  // nothing follows a later touch elsewhere, and the next drag works
  await touch("touchStart", 900, 100);
  await touch("touchMove", 950, 120);
  await touch("touchEnd", 0, 0);
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => (window as any).slate.getNode("mid").options.x)).toBe(x);
  await cdp.detach();
});

const twice = async (page: Page, x: number, y: number, gap: number, slip = 0) => {
  await page.mouse.move(x, y);
  for (const c of [1, 2]) {
    await page.mouse.down({ clickCount: c });
    if (slip) await page.mouse.move(x + slip, y);
    await page.waitForTimeout(30);
    await page.mouse.up({ clickCount: c });
    if (c === 1) { if (slip) await page.mouse.move(x, y); await page.waitForTimeout(gap - 30) }
  }
};

for (const [name, go] of [
  ["fast, 120 ms", (p: Page, x: number, y: number) => twice(p, x, y, 120)],
  ["slow, 450 ms", (p: Page, x: number, y: number) => twice(p, x, y, 450)],
  ["one press with clickCount 2 (an agent)", async (p: Page, x: number, y: number) => { await p.mouse.move(x, y); await p.mouse.down({ clickCount: 2 }); await p.mouse.up({ clickCount: 2 }) }],
  ["two presses at once (an agent)", (p: Page, x: number, y: number) => p.mouse.dblclick(x, y)],
] as const) {
  test(`a double click opens the note once: ${name}`, async ({ page }) => {
    await boot(page, NOTES);
    const at = await center(page, "front", 0.8, 0.8);
    await go(page, at.x, at.y);
    await page.waitForTimeout(500);
    expect(await state(page)).toEqual({ notes: 4, opened: ["front"], dragging: [] });
  });
}

test("a double click at 12% zoom opens the note once", async ({ page }) => {
  await boot(page, [N({ id: "A", x: 200, y: 200, width: 1600, height: 1200 })]);
  await page.evaluate(() => (window as any).slate.canvas.zoom(0.12));
  await page.waitForTimeout(200);
  const at = await center(page, "A");
  await twice(page, at.x, at.y, 120);
  await page.waitForTimeout(500);
  expect(await state(page)).toEqual({ notes: 1, opened: ["A"], dragging: [] });
});

for (const slip of [1, 2, 4]) {
  test(`a double click whose hand slips ${slip} px onto the note in front opens the note pressed, and makes no note`, async ({ page }) => {
    await boot(page, [N({ id: "A", x: 100, y: 200, width: 300, height: 200 }), N({ id: "B", x: 340, y: 230 })]);
    const y = 300;
    const x = await page.evaluate((y) => { for (let x = 300; x < 900; x++) if (document.elementFromPoint(x, y)?.closest("[data-node-id]")?.getAttribute("data-node-id") === "B") return x; return -1 }, y);
    expect(x).toBeGreaterThan(0);
    await twice(page, x - 1, y, 120, slip);
    await page.waitForTimeout(500);
    expect(await state(page)).toEqual({ notes: 2, opened: ["A"], dragging: [] });
  });
}
