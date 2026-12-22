import { expect, test, type Browser, type Page } from "@playwright/test";
import { needsRelay, RELAY_WS } from "./relay.shared";

// A dragged note keeps its own depth (2026-12-22): a background drawing nudged a little was raised in front of
// everything on this screen only, and stayed there until a reload, although the saved order never changed. A note is
// drawn on top only on the screen that drags it, only while it is dragged; after, what is drawn is what is saved, its
// lines keep their place, and the others on the slate see the same throughout.

test.beforeEach(async () => { await needsRelay(RELAY_WS) });

// The background is first in the list, so drawn behind the rest; it partly covers them, holding none of them whole (it
// is no frame: core/frameLayer.ts). "wheel" and "date" are joined by a line.
const notes = [
  { id: "ground", x: 40, y: 40, width: 700, height: 500, text: "ground", backgroundColor: "#bde0fe" },
  { id: "wheel", x: 620, y: 100, width: 200, height: 160, text: "wheel", backgroundColor: "#ffafcc" },
  { id: "date", x: 300, y: 480, width: 500, height: 100, text: "date", backgroundColor: "#cdb4db" },
  { id: "tag", x: 860, y: 400, width: 90, height: 60, text: "tag", backgroundColor: "#a2d2ff" },
];
const SAVED = notes.map((n) => n.id);

async function join(browser: Browser, room: string, store: { json: string | null }) {
  const context = await browser.newContext({ viewport: { width: 1000, height: 700 } });
  const page = await context.newPage();
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async ({ room, load, relay, notes }) => {
    const host = document.createElement("div");
    host.id = "slateCanvas";
    host.style.cssText = "width:1000px;height:700px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(host);
    const w = window as any;
    const facade = await new w.Slatebox.slate(
      { container: "slateCanvas", id: room, allowCollaboration: true },
      { onInitCollaboration: async () => ({ websocketUrl: relay, websocketParams: {}, userName: "x", color: "#3366ff" }) },
    ).init();
    w.facade = facade;
    w.slate = facade.v2;
    if (load) return facade.loadJSON(load);
    w.slate.beginRemoteApply();
    await Promise.all(notes.map((n: any) => w.slate.addNode(n).ready));
    w.slate.getNode("wheel").relationships.addAssociation(w.slate.getNode("date"), { id: "wheel->date" });
    w.slate.endRemoteApply();
    w.saved = facade.exportJSON();
  }, { room, load: store.json, relay: RELAY_WS, notes });
  if (!store.json) store.json = await page.evaluate(() => (window as any).saved);
  await page.waitForFunction(() => (window as any).slate.collab.isCollabConnected(), undefined, { timeout: 20000 });
  await page.waitForTimeout(400);
  return { context, page };
}

/**
 * The notes in the order they are drawn, saved and exported as a picture, and the drawing's layers (each note and each
 * line, in the order they are painted) as indexes of the elements first seen, so one moved or drawn again shows.
 */
const orders = (page: Page) =>
  page.evaluate(() => {
    const w = window as any;
    const list = w.slate.getAllNodes();
    const drawn = [...list].sort((a: any, b: any) => (a.svgGroup.node.compareDocumentPosition(b.svgGroup.node) & 4 ? -1 : 1));
    const svg: string = w.slate.svg({});
    const pictured = [...list].sort((a: any, b: any) => svg.indexOf(`>${a.options.text}<`) - svg.indexOf(`>${b.options.text}<`));
    const layers = Array.from(w.slate.canvas.node.querySelectorAll('[data-node-id], path[connectortype="default"]')) as Element[];
    w.firstLayers ??= layers;
    return {
      saved: list.map((n: any) => n.id),
      drawn: drawn.map((n: any) => n.id),
      pictured: pictured.map((n: any) => n.id),
      layers: layers.map((el) => w.firstLayers.indexOf(el)),
      lines: layers.filter((el) => el.matches("path")).length,
    };
  });

/** A point on note `id` that no note in front of it covers. */
const spot = (page: Page, id: string, corner: "top-left" | "bottom-right") =>
  page.evaluate(({ id, corner }) => {
    const group = (window as any).slate.getNode(id).svgGroup.node as Element;
    const r = group.getBoundingClientRect();
    const at = corner === "top-left" ? { x: Math.round(r.left + 25), y: Math.round(r.top + 25) } : { x: Math.round(r.right - 25), y: Math.round(r.bottom - 25) };
    if (!group.contains(document.elementFromPoint(at.x, at.y))) throw new Error(`${id} is covered at ${at.x},${at.y}`);
    return at;
  }, { id, corner });

test("a note, a group and a note under others are back at their depth after a drag, for everyone", async ({ browser }) => {
  const room = `drag-order-${Date.now()}`;
  const store = { json: null as string | null };
  const me = await join(browser, room, store);
  const other = await join(browser, room, store);
  const first = await orders(me.page);
  expect(first.drawn).toEqual(SAVED);
  expect(first.lines).toBeGreaterThan(0);
  expect((await orders(other.page)).drawn).toEqual(SAVED);
  const layers = first.layers;

  const same = async (when: string) => {
    for (const { page } of [me, other]) {
      const o = await orders(page);
      expect(o.saved, when).toEqual(SAVED);
      expect(o.drawn, when).toEqual(SAVED);
      expect(o.pictured, when).toEqual(SAVED);
      if (page === me.page) expect(o.layers, `${when}: every note and line where it was, none drawn again`).toEqual(layers);
    }
  };
  const drag = async (id: string, corner: "top-left" | "bottom-right") => {
    const at = await spot(me.page, id, corner);
    const before = await me.page.evaluate((id) => (window as any).slate.getNode(id).options.x, id);
    await me.page.mouse.move(at.x, at.y);
    await me.page.mouse.down();
    for (let k = 1; k <= 7; k++) await me.page.mouse.move(at.x + 2 * k, at.y, { steps: 1 });
    // while it is dragged: on this screen only, the note held is drawn on top, so the person sees what they hold
    const during = await orders(me.page);
    expect(during.drawn, `dragging ${id}`).toEqual([...SAVED.filter((n) => n !== id), id]);
    expect(during.saved, `dragging ${id}`).toEqual(SAVED);
    expect((await orders(other.page)).drawn, `${id} dragged by a teammate`).toEqual(SAVED);
    await me.page.mouse.up();
    await me.page.waitForTimeout(300);
    await expect.poll(() => other.page.evaluate((id) => (window as any).slate.getNode(id).options.x, id)).toBeGreaterThan(before + 5);
    return at;
  };

  // one note under all the others: the background, a small drag
  const at = await drag("ground", "top-left");
  await same("after the background was dragged");
  // a click (a drag that never moves)
  await me.page.mouse.click(at.x + 14, at.y);
  await me.page.waitForTimeout(300);
  await same("after a click on the background");
  // a note in the middle that has a line, dragged by itself
  await me.page.evaluate(() => (window as any).slate.selectNodes([]));
  await drag("wheel", "top-left");
  await same("after a note with a line was dragged");
  // a group: "wheel" and "date" selected and dragged together by "date"
  await me.page.evaluate(() => { const s = (window as any).slate; s.selectNodes([s.getNode("wheel"), s.getNode("date")]); });
  const wheelX = await me.page.evaluate(() => (window as any).slate.getNode("wheel").options.x);
  await drag("date", "bottom-right");
  expect(await me.page.evaluate(() => (window as any).slate.getNode("wheel").options.x)).toBeGreaterThan(wheelX + 5);
  await same("after a group was dragged");

  await me.context.close();
  await other.context.close();
});
