import { test, expect, type Page } from "@playwright/test";

// Freehand ink on a live slate: with the ink tool on, a press on the canvas draws a stroke
// (a note whose outline is the stroke) instead of panning or selecting; each stroke is one
// undo step; the eraser rubs strokes out; Escape turns the tool off; tidy ink turns a drawn
// box into a rectangle note. The stroke is saved like any note (exportJSON) and drawn in an export.

async function open(page: Page) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).SlateboxJS);
  await page.evaluate(async () => {
    (window as any).ink = await import("/src/index.ts" as any);
    const s = (window as any).SlateboxJS("#app", {
      viewPort: { originalWidth: 1200, originalHeight: 800 },
      showUndoRedo: true,
      events: { onInkToolChanged: (tool: any) => ((window as any).inkEvents ||= []).push(tool) },
    });
    (window as any).slate = s;
    const n = s.addNode({ id: "A", x: 600, y: 150, width: 140, height: 90, text: "A" });
    if (n.ready) await n.ready;
    await new Promise((r) => setTimeout(r, 50));
    s.undoRedo.clear();
    s.undoRedo.snap(true);
  });
}

const inkNotes = (page: Page) =>
  page.evaluate(() => (window as any).slate.nodes.allNodes.filter((n: any) => n.options.ink).map((n: any) => ({ id: n.id, tool: n.options.ink.tool, x: Math.round(n.options.x), y: Math.round(n.options.y), w: Math.round(n.options.width), h: Math.round(n.options.height), shape: n.options.shape })));

async function draw(page: Page, points: Array<[number, number]>) {
  await page.mouse.move(points[0][0], points[0][1]);
  await page.mouse.down();
  for (const [x, y] of points.slice(1)) await page.mouse.move(x, y, { steps: 4 });
  await page.mouse.up();
  await page.waitForTimeout(120);
}

/** Screen points of a canvas point. */
const toScreen = (page: Page, x: number, y: number) =>
  page.evaluate(([x, y]) => (window as any).slate.worldToClient({ x, y }), [x, y] as const);

test("the pen draws strokes as notes, one undo step each, without panning or selecting", async ({ page }) => {
  await open(page);
  const panBefore = await page.evaluate(() => (window as any).slate.getPan());
  expect(await page.evaluate(() => !!((window as any).pen = (window as any).ink.startInkTool((window as any).slate, { tool: "pen", color: "#c03030", size: 6 })))).toBe(true);
  expect(await page.getAttribute("#app", "data-ink-tool")).toBe("pen");
  await draw(page, [[150, 300], [200, 330], [260, 310], [320, 360]]);
  // A stroke that starts on a note draws over it: the note is neither dragged nor selected.
  const a = await toScreen(page, 670, 195);
  await draw(page, [[a.x, a.y], [a.x + 80, a.y + 60]]);
  const strokes = await inkNotes(page);
  expect(strokes).toHaveLength(2);
  expect(strokes[0]).toMatchObject({ tool: "pen", shape: "custom" });
  const after = await page.evaluate(() => {
    const s = (window as any).slate;
    const A = s.nodes.one("A");
    return { pan: s.getPan(), selected: s.getSelectedNodes().length, ax: Math.round(A.options.x), ay: Math.round(A.options.y) };
  });
  expect(after.pan).toEqual(panBefore);
  expect(after.selected).toBe(0);
  expect([after.ax, after.ay]).toEqual([600, 150]);
  // Saved like any note: the stroke and its points are in the slate's JSON.
  const saved = await page.evaluate(() => JSON.parse((window as any).slate.exportJSON()).nodes.filter((n: any) => n.options?.ink || n.ink).length);
  expect(saved).toBe(2);
  // Drawn in an export.
  const svg = await page.evaluate(async () => {
    const out = await (window as any).slate.svg();
    return typeof out === "string" ? out : out?.svg ?? "";
  });
  expect(svg).toContain("#c03030");

  // Undo takes back one stroke at a time; redo brings it back.
  await page.evaluate(() => (window as any).slate.undo());
  await page.waitForTimeout(200);
  expect(await inkNotes(page)).toHaveLength(1);
  await page.evaluate(() => (window as any).slate.redo());
  await page.waitForTimeout(200);
  expect(await inkNotes(page)).toHaveLength(2);
});

test("the eraser rubs out strokes it passes over, and Escape turns the tool off", async ({ page }) => {
  await open(page);
  await page.evaluate(() => ((window as any).pen = (window as any).ink.startInkTool((window as any).slate, { tool: "pen", size: 10 })));
  await draw(page, [[150, 400], [400, 400]]);
  expect(await inkNotes(page)).toHaveLength(1);
  await page.evaluate(() => (window as any).pen.update({ tool: "eraser" }));
  expect(await page.getAttribute("#app", "data-ink-tool")).toBe("eraser");
  await draw(page, [[270, 360], [272, 440]]);
  expect(await inkNotes(page)).toHaveLength(0);
  await page.keyboard.press("Escape");
  expect(await page.evaluate(() => (window as any).slate._inkTool)).toBeNull();
  expect(await page.getAttribute("#app", "data-ink-tool")).toBeNull();
  const events = await page.evaluate(() => (window as any).inkEvents);
  expect(events[0]).toMatchObject({ tool: "pen" });
  expect(events[events.length - 1]).toBeNull();
  // With the tool off, a press selects again.
  const a = await toScreen(page, 670, 195);
  await page.mouse.click(a.x, a.y);
  expect(await page.evaluate(() => (window as any).slate.getSelectedNodes().map((n: any) => n.id))).toEqual(["A"]);
});

test("tidy ink turns a drawn box into a rectangle note in one undo step", async ({ page }) => {
  await open(page);
  await page.evaluate(() => (window as any).ink.startInkTool((window as any).slate, { tool: "pen", color: "#2050c0" }));
  const box: Array<[number, number]> = [];
  const corners: Array<[number, number]> = [[150, 250], [400, 250], [400, 400], [150, 400]];
  corners.forEach((c, i) => {
    const n = corners[(i + 1) % 4];
    for (let k = 0; k < 10; k += 1) box.push([c[0] + ((n[0] - c[0]) * k) / 10, c[1] + ((n[1] - c[1]) * k) / 10]);
  });
  box.push([153, 252]);
  await draw(page, box);
  await page.keyboard.press("Escape");
  expect(await inkNotes(page)).toHaveLength(1);
  const result = await page.evaluate(() => (window as any).ink.tidyInk((window as any).slate));
  expect(result.tidied).toBe(1);
  await page.waitForTimeout(200);
  expect(await inkNotes(page)).toHaveLength(0);
  const made = await page.evaluate((id) => {
    const n = (window as any).slate.nodes.one(id);
    return { shape: n.options.shape, border: n.options.borderColor, w: Math.round(n.options.width) };
  }, result.ids[0]);
  expect(made.shape).toBe("rectangle");
  expect(made.border).toBe("#2050c0");
  await page.evaluate(() => (window as any).slate.undo());
  await page.waitForTimeout(300);
  expect(await inkNotes(page)).toHaveLength(1);
});

test("a read-only slate cannot turn the ink tool on or tidy ink", async ({ page }) => {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).SlateboxJS);
  const on = await page.evaluate(async () => {
    const ink = await import("/src/index.ts" as any);
    const s = (window as any).SlateboxJS("#app", { viewPort: { originalWidth: 1200, originalHeight: 800 }, events: { isReadOnly: () => true } });
    return { tool: ink.startInkTool(s, { tool: "pen" }), tidy: ink.tidyInk(s) };
  });
  expect(on).toEqual({ tool: null, tidy: { tidied: 0, ids: [] } });
});
