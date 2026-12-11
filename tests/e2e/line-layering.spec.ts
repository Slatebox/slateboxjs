import { test, expect, type Page } from "@playwright/test";
import { needsRelay } from "./relay.shared";

// Lines paint under the notes (owner bug 2026-11-30: "opening a slate always shows the connecting
// lines over the top of the nodes"). The lines group was made lazily when the first line was drawn,
// and a slate loads its notes before its lines, so it landed after every note in the canvas. Order,
// back to front: background → frames → lines → notes → handles (core/lineLayer.ts).
//
// A slate with lines crossing over notes is loaded, then changed every way the rule must survive:
// a note and a line added, a drag, undo and redo, presentation mode, an export, and a peer's edits
// through the relay (tests/collab-server-standalone.cjs, started by playwright.config.ts).

const RELAY = process.env.SLATEBOX_COLLAB_WS || "ws://localhost:1234";

/** A 3×3 grid of notes; the long lines cross the middle row and column, over notes E, B, D, F and H. */
const GRID: Record<string, [number, number]> = {
  A: [100, 100], B: [400, 100], C: [700, 100],
  D: [100, 330], E: [400, 330], F: [700, 330],
  G: [100, 560], H: [400, 560], I: [700, 560],
};
const LINES: [string, string][] = [["A", "I"], ["C", "G"], ["A", "C"], ["G", "I"], ["A", "G"], ["C", "I"], ["D", "F"], ["B", "H"]];

/**
 * The slate as stored: built on a page of its own (notes, then lines, as an author draws them) and
 * exported. Opening it is a separate, fresh page that loads it once, as the app opens a saved slate.
 */
async function storedSlate(page: Page): Promise<string> {
  const scratch = await page.context().newPage();
  await scratch.goto("/test.html");
  await scratch.waitForFunction(() => (window as any).Slatebox);
  const json = await scratch.evaluate(
    async ({ grid, lines }) => {
      const host = document.createElement("div");
      host.id = "slateCanvas";
      host.style.cssText = "width:1000px;height:760px;position:fixed;top:0;left:0;background:#fff";
      document.body.appendChild(host);
      const facade = await new (window as any).Slatebox.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
      const slate = facade.v2;
      const notes = Object.entries(grid).map(([id, [x, y]]: any) => slate.addNode({ id, x, y, width: 180, height: 90, text: id + ".ts", backgroundColor: "#ffffff" }));
      await Promise.all(notes.map((n: any) => n.ready));
      for (const [a, b] of lines) slate.getNode(a).relationships.addAssociation(slate.getNode(b), { lineWidth: 6, lineColor: "#d00000" });
      return facade.exportJSON() as string;
    },
    { grid: GRID, lines: LINES }
  );
  await scratch.close();
  return json;
}

/** Open the stored slate on a fresh page (with the relay when `collab`). */
async function open(page: Page, room: string, { collab = false, load = null as string | null } = {}): Promise<string> {
  const json = load ?? (await storedSlate(page));
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(
    async ({ room, collab, relay, json }) => {
      const host = document.createElement("div");
      host.id = "slateCanvas";
      host.style.cssText = "width:1000px;height:760px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
      document.body.appendChild(host);
      const w = window as any;
      const facade = await new w.Slatebox.slate(
        { container: "slateCanvas", id: room, allowCollaboration: collab },
        collab ? { onInitCollaboration: async () => ({ websocketUrl: relay, websocketParams: {}, userName: "x", color: "#3366ff" }) } : {}
      ).init();
      w.facade = facade;
      w.slate = facade.v2;
      await facade.loadJSON(json);
    },
    { room, collab, relay: RELAY, json }
  );
  await page.waitForTimeout(300);
  return json;
}

/**
 * The paint order, read from the document: every line (and its label) must come before every note
 * that is not a frame. Also probes the screen: at the centre of each note a line crosses, the topmost
 * element is the note, not the line.
 */
function layering(page: Page) {
  return page.evaluate(() => {
    const root = (window as any).slate.canvas.node as SVGSVGElement;
    const lines = Array.from(root.querySelectorAll('path[connectortype="default"], path[connectortype="hitarea"]'));
    const notes = Array.from(root.querySelectorAll(":scope > [data-node-id]"));
    const FOLLOWING = 4; // Node.DOCUMENT_POSITION_FOLLOWING (the page's global Node may be the engine's)
    const after = (a: Element, b: Element) => Boolean(b.compareDocumentPosition(a) & FOLLOWING);
    const lineAfterNote: string[] = [];
    for (const line of lines)
      for (const note of notes)
        if (after(line, note)) lineAfterNote.push(`${line.getAttribute("data-connection-id") ?? "hit"} after ${note.getAttribute("data-node-id")}`);
    const covered: string[] = [];
    for (const id of ["B", "D", "E", "F", "H"]) {
      const note = root.querySelector(`:scope > [data-node-id="${id}"]`);
      if (!note) continue;
      const r = (note.querySelector("rect, path, ellipse") ?? note).getBoundingClientRect();
      // A point a little off centre, on the note's fill and clear of its text.
      const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height * 0.85);
      if (hit?.closest("[data-node-id]")?.getAttribute("data-node-id") !== id) covered.push(`${id}: ${hit?.tagName}[${hit?.getAttribute("connectortype") ?? ""}]`);
    }
    return { lines: lines.length, notes: notes.length, lineAfterNote: lineAfterNote.slice(0, 5), covered };
  });
}

async function expectLinesUnder(page: Page, step: string) {
  const l = await layering(page);
  expect(l.lines, step).toBeGreaterThan(0);
  expect(l.lineAfterNote, step).toEqual([]);
  expect(l.covered, step).toEqual([]);
  return l;
}

test.describe("lines paint under the notes", () => {
  test("load, add, drag, undo, redo, present and export keep every line under every note", async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 800 });
    await open(page, "line-layer-" + Math.random().toString(36).slice(2));
    const loaded = await expectLinesUnder(page, "on load");
    expect(loaded.notes).toBe(9);
    await page.screenshot({ path: test.info().outputPath("1-load.png") });

    // A note and a line added after the load.
    await page.evaluate(async () => {
      const slate = (window as any).slate;
      const n = slate.addNode({ id: "J", x: 850, y: 800, width: 180, height: 90, text: "J.ts" });
      await n.ready;
      slate.getNode("J").relationships.addAssociation(slate.getNode("A"), { lineWidth: 6, lineColor: "#d00000" });
      slate.getNode("G").relationships.addAssociation(slate.getNode("F"), { lineWidth: 6, lineColor: "#d00000" });
    });
    await page.waitForTimeout(200);
    await expectLinesUnder(page, "after adding a note and lines");

    // Drag E a little (a real pointer drag), checking during and after.
    const c = await page.evaluate(() => {
      const r = document.querySelector('#slateCanvas [data-node-id="E"]')!.getBoundingClientRect();
      return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
    });
    const before = await page.evaluate(() => ({ ...(window as any).slate.getNode("E").options }));
    await page.mouse.move(c.x, c.y);
    await page.mouse.down();
    for (let i = 1; i <= 6; i++) await page.mouse.move(c.x + i * 8, c.y + i * 5);
    const during = await layering(page);
    expect(during.lineAfterNote, "during the drag").toEqual([]);
    await page.mouse.up();
    await page.waitForTimeout(300);
    const moved = await page.evaluate(() => ({ ...(window as any).slate.getNode("E").options }));
    expect(moved.x).not.toBe(before.x);
    await expectLinesUnder(page, "after the drag");
    await page.screenshot({ path: test.info().outputPath("2-drag.png") });

    // Undo the drag, then redo it.
    await page.evaluate(() => (window as any).slate.undo());
    await page.waitForFunction((x) => (window as any).slate.getNode("E")?.options.x === x, before.x, { timeout: 5000 });
    await page.waitForTimeout(300);
    await expectLinesUnder(page, "after undo");
    await page.screenshot({ path: test.info().outputPath("3-undo.png") });
    await page.evaluate(() => (window as any).slate.redo());
    await page.waitForFunction((x) => (window as any).slate.getNode("E")?.options.x === x, moved.x, { timeout: 5000 });
    await page.waitForTimeout(300);
    await expectLinesUnder(page, "after redo");

    // Presentation mode: start, step, stop.
    const presented = await page.evaluate(async () => {
      const p = (window as any).slate.presentation ?? (await (window as any).slate.whenPresentation?.());
      if (!p) return false;
      p.start(0);
      p.next(0);
      p.next(0);
      p.stop();
      return true;
    });
    if (presented) {
      await page.evaluate(() => (window as any).slate.fitToContent?.());
      await page.waitForTimeout(300);
      await expectLinesUnder(page, "after presentation mode");
    }

    // Export: in the SVG (which the PNG and PDF draw), every line is painted before every note.
    const exported = await page.evaluate(() => {
      const svg: string = (window as any).slate.svg();
      const doc = new DOMParser().parseFromString(svg, "image/svg+xml");
      const all = Array.from(doc.querySelectorAll('path[connectortype="default"], svg > [data-node-id]'));
      const lastLine = Math.max(...all.map((el, i) => (el.getAttribute("connectortype") === "default" ? i : -1)));
      const firstNote = all.findIndex((el) => el.hasAttribute("data-node-id"));
      return { lastLine, firstNote };
    });
    expect(exported.lastLine).toBeGreaterThanOrEqual(0);
    expect(exported.firstNote).toBeGreaterThan(exported.lastLine);
  });

  test("a frame sent to back stays under the lines; notes in it stay over them", async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 800 });
    await open(page, "line-layer-frame-" + Math.random().toString(36).slice(2));
    await page.evaluate(async () => {
      const slate = (window as any).slate;
      // A frame around the top row, sent to back (as a board's lane or an agent's background note is).
      const frame = slate.addNode({ id: "FRAME", x: 60, y: 60, width: 860, height: 180, text: "", backgroundColor: "#eeeeff" });
      await frame.ready;
      frame.toBack();
    });
    await page.waitForTimeout(200);
    const order = await page.evaluate(() => {
      const root = (window as any).slate.canvas.node as SVGSVGElement;
      const lines = root.querySelector('path[connectortype="default"]')!;
      const frame = root.querySelector(':scope > [data-node-id="FRAME"]')!;
      const FOLLOWING = 4;
      return Boolean(frame.compareDocumentPosition(lines) & FOLLOWING);
    });
    expect(order, "the lines paint over the frame").toBe(true);
    const l = await layering(page);
    expect(l.lineAfterNote.filter((s) => !s.endsWith("FRAME"))).toEqual([]);
    expect(l.covered).toEqual([]);
  });

  test("a peer's notes and lines from the room land under the notes on every screen", async ({ browser }) => {
    await needsRelay(RELAY);
    test.setTimeout(90_000);
    const room = "line-layer-collab-" + Math.random().toString(36).slice(2);
    const a = await (await browser.newContext({ viewport: { width: 1100, height: 800 } })).newPage();
    const b = await (await browser.newContext({ viewport: { width: 1100, height: 800 } })).newPage();
    const stored = await open(a, room, { collab: true });
    await a.waitForFunction(() => (window as any).slate.collab.isCollabConnected(), undefined, { timeout: 20000 });
    // The peer opens the stored slate, then the room is replayed over it.
    await open(b, room, { collab: true, load: stored });
    await b.waitForFunction(() => (window as any).slate.collab.isCollabConnected(), undefined, { timeout: 20000 });
    // The peer adds a note and a line to it; the first screen receives both.
    await b.evaluate(async () => {
      const slate = (window as any).slate;
      const n = slate.addNode({ id: "K", x: 1000, y: 330, width: 180, height: 90, text: "K.ts" });
      await n.ready;
      slate.getNode("K").relationships.addAssociation(slate.getNode("D"), { lineWidth: 6, lineColor: "#d00000" });
    });
    await a.waitForFunction(() => document.querySelectorAll('#slateCanvas [data-connection-id*="K"]').length > 0, undefined, { timeout: 15000 });
    await a.waitForTimeout(300);
    await expectLinesUnder(a, "first screen after the peer's edit");
    await expectLinesUnder(b, "the peer's own screen");
    // And the other way: the first screen adds a note and lines; the peer receives them.
    await a.evaluate(async () => {
      const slate = (window as any).slate;
      const n = slate.addNode({ id: "L", x: 1000, y: 100, width: 180, height: 90, text: "L.ts" });
      await n.ready;
      slate.getNode("L").relationships.addAssociation(slate.getNode("G"), { lineWidth: 6, lineColor: "#d00000" });
    });
    await b.waitForFunction(() => document.querySelectorAll('#slateCanvas [data-connection-id*="L"]').length > 0, undefined, { timeout: 15000 });
    await b.waitForTimeout(300);
    await expectLinesUnder(b, "the peer's screen after the first screen's edit");
    expect(await b.evaluate(() => document.querySelectorAll('#slateCanvas svg > [data-node-id]').length)).toBe(11);
  });
});
