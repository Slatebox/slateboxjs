import { test, expect, type Page } from "@playwright/test";

// A frame stays behind the notes it holds (owner bug 2026-12-03: "you can see i moved it and messed up
// z index here" — dragging the "verify" frame on a Living architecture slate raised it over the routes
// it held). Real mouse gestures on a real canvas: a slate saved with its frame over its notes opens
// with the notes on top, a frame dragged or raised stays under them, a note dropped on a frame comes
// in front of it. And what a person may not move or delete stays put: a locked note and a note its
// host holds still (events.nodeCapabilities canMove/canDelete false) are left behind by a group drag,
// a nudge and the Delete key.

async function open(page: Page, { held = [] as string[] } = {}) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async ({ held }) => {
    const w = window as any;
    const div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:1000px;height:760px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const hold = new Set(held);
    const facade = await new w.Slatebox.slate(
      { container: "slateCanvas", allowCollaboration: false },
      { nodeCapabilities: (node: any) => (hold.has(node.options.id) ? { canMove: false, canDelete: false } : null) }
    ).init();
    w.facade = facade;
    w.slate = facade.v2;
    w.sent = [];
    const orig = facade.v2.broadcast.bind(facade.v2);
    facade.v2.broadcast = (type: string, data: any) => {
      w.sent.push({ type, data });
      return orig(type, data);
    };
  }, { held });
}

/** A slate as stored with its frame LAST in the list (drawn over the two notes it holds). */
async function storedWithFrameOnTop(page: Page): Promise<string> {
  return page.evaluate(async () => {
    const w = window as any;
    const s = w.slate;
    const notes = [
      s.addNode({ id: "A", x: 260, y: 260, width: 140, height: 70, text: "GET /verify", backgroundColor: "#ffffff" }),
      s.addNode({ id: "B", x: 440, y: 260, width: 140, height: 70, text: "POST /verify", backgroundColor: "#ffffff" }),
      s.addNode({ id: "F", x: 200, y: 180, width: 460, height: 220, text: "verify", backgroundColor: "#dbeafe" }),
    ];
    await Promise.all(notes.map((n: any) => n.ready));
    const json = JSON.parse(w.facade.exportJSON());
    return JSON.stringify(json);
  });
}

const drawn = (page: Page) =>
  page.evaluate(() => Array.from(document.querySelectorAll("#slateCanvas [data-node-id]")).filter((g) => !g.parentElement?.closest("[data-node-id]")).map((g) => g.getAttribute("data-node-id")));
const listed = (page: Page) => page.evaluate(() => (window as any).slate.nodes.allNodes.map((n: any) => n.options.id));
/** The note on top at the centre of `id` on screen. */
const onTop = (page: Page, id: string) =>
  page.evaluate((id) => {
    const r = (document.querySelector(`#slateCanvas [data-node-id="${id}"]`) as SVGGraphicsElement).getBoundingClientRect();
    const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return hit?.closest("[data-node-id]")?.getAttribute("data-node-id") ?? null;
  }, id);
const screenOf = (page: Page, id: string) =>
  page.evaluate((id) => {
    const r = (document.querySelector(`#slateCanvas [data-node-id="${id}"]`) as SVGGraphicsElement).getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  }, id);

async function drag(page: Page, from: { x: number; y: number }, by: { x: number; y: number }, { midCheck }: { midCheck?: () => Promise<void> } = {}) {
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  for (let i = 1; i <= 8; i++) {
    await page.mouse.move(from.x + (by.x * i) / 8, from.y + (by.y * i) / 8);
    if (i === 4 && midCheck) await midCheck();
  }
  await page.mouse.up();
  await page.waitForTimeout(150);
}

test.describe("frames stay behind the notes they hold", () => {
  test("a slate saved with its frame on top opens with the notes over it", async ({ page }) => {
    await open(page);
    const json = await storedWithFrameOnTop(page);
    expect(JSON.parse(json).nodes.map((n: any) => n.options.id)).toEqual(["A", "B", "F"]);
    await open(page);
    await page.evaluate(async (json) => (window as any).facade.loadJSON(json), json);
    await page.waitForTimeout(300);
    expect(await drawn(page)).toEqual(["F", "A", "B"]);
    expect(await listed(page)).toEqual(["F", "A", "B"]);
    expect(await onTop(page, "A")).toBe("A");
    expect(await onTop(page, "B")).toBe("B");
    // Opening sends nothing: the next save keeps the order.
    expect(await page.evaluate(() => (window as any).sent.filter((p: any) => /ToBack|ToFront/.test(p.type)))).toEqual([]);
  });

  test("dragging the frame by its title keeps it under its notes, during the drag and after", async ({ page }) => {
    await open(page);
    const json = await storedWithFrameOnTop(page);
    await open(page);
    await page.evaluate(async (json) => (window as any).facade.loadJSON(json), json);
    await page.waitForTimeout(300);
    const f = await screenOf(page, "F");
    // The frame's own space: its top-left corner, clear of both notes.
    await drag(page, { x: f.x + 20, y: f.y + 20 }, { x: 24, y: 16 }, {
      midCheck: async () => {
        const order = await drawn(page);
        expect(order.indexOf("F")).toBeLessThan(order.indexOf("A"));
        expect(order.indexOf("F")).toBeLessThan(order.indexOf("B"));
      },
    });
    const moved = await page.evaluate(() => (window as any).slate.getNode("F").options.x);
    expect(moved).toBeGreaterThan(200);
    expect(await onTop(page, "A")).toBe("A");
    expect(await onTop(page, "B")).toBe("B");
    const order = await listed(page);
    expect(order.indexOf("F")).toBeLessThan(order.indexOf("A"));
  });

  test("bring to front on a frame leaves it behind what it holds", async ({ page }) => {
    await open(page);
    await storedWithFrameOnTop(page);
    await page.evaluate(() => (window as any).slate.getNode("F").toFront());
    await page.waitForTimeout(100);
    expect((await drawn(page)).indexOf("F")).toBeLessThan((await drawn(page)).indexOf("A"));
    expect(await onTop(page, "A")).toBe("A");
    const sent = await page.evaluate(() => (window as any).sent.filter((p: any) => p.type === "onNodeToFront"));
    expect(sent.length).toBe(1);
  });

  test("a note dropped onto a frame comes in front of it, and the order is sent", async ({ page }) => {
    await open(page);
    await page.evaluate(async () => {
      const s = (window as any).slate;
      const notes = [
        s.addNode({ id: "N", x: 720, y: 520, width: 120, height: 60, text: "note", backgroundColor: "#ffffff" }),
        s.addNode({ id: "F", x: 120, y: 120, width: 420, height: 300, text: "frame", backgroundColor: "#dbeafe" }),
      ];
      await Promise.all(notes.map((n: any) => n.ready));
    });
    await page.waitForTimeout(150);
    const n = await screenOf(page, "N");
    const f = await screenOf(page, "F");
    await drag(page, { x: n.x + n.width / 2, y: n.y + n.height / 2 }, { x: f.x + 120 - n.x, y: f.y + 100 - n.y });
    expect(await drawn(page)).toEqual(["F", "N"]);
    expect(await onTop(page, "N")).toBe("N");
    const toBack = await page.evaluate(() => (window as any).sent.filter((p: any) => p.type === "onNodeToBack"));
    expect(toBack.at(-1)?.data?.order).toEqual(["F", "N"]);
  });
});

test.describe("a note a person may not move stays put", () => {
  test("a group drag, a nudge and the Delete key leave a locked note and a held note alone", async ({ page }) => {
    await open(page, { held: ["H"] });
    await page.evaluate(async () => {
      const s = (window as any).slate;
      const notes = [
        s.addNode({ id: "C", x: 100, y: 100, width: 120, height: 60, text: "free" }),
        s.addNode({ id: "L", x: 300, y: 100, width: 120, height: 60, text: "locked" }),
        s.addNode({ id: "H", x: 500, y: 100, width: 120, height: 60, text: "kept" }),
      ];
      await Promise.all(notes.map((n: any) => n.ready));
      s.getNode("L").lock();
    });
    await page.waitForTimeout(150);
    const pos = () => page.evaluate(() => Object.fromEntries(["C", "L", "H"].map((id) => [id, [(window as any).slate.getNode(id)?.options.x, (window as any).slate.getNode(id)?.options.y]])));
    await page.evaluate(() => {
      const s = (window as any).slate;
      s.selectNodes(["C", "L", "H"].map((id) => s.getNode(id)), false);
    });
    const c = await screenOf(page, "C");
    await drag(page, { x: c.x + c.width / 2, y: c.y + c.height / 2 }, { x: 40, y: 120 });
    let p = await pos();
    expect(p.C[1]).toBeGreaterThan(150);
    expect(p.L).toEqual([300, 100]);
    expect(p.H).toEqual([500, 100]);

    // A held note on its own does not start a drag at all.
    const h = await screenOf(page, "H");
    await drag(page, { x: h.x + h.width / 2, y: h.y + h.height / 2 }, { x: 60, y: 60 });
    expect((await pos()).H).toEqual([500, 100]);

    // Nudge.
    await page.evaluate(() => {
      const s = (window as any).slate;
      s.selectNodes(["C", "L", "H"].map((id) => s.getNode(id)), false);
    });
    const before = await pos();
    await page.evaluate(() => document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true })));
    await page.waitForTimeout(100);
    p = await pos();
    expect(p.C[0]).toBeGreaterThan(before.C[0]);
    expect(p.L).toEqual(before.L);
    expect(p.H).toEqual(before.H);

    // Delete key: only the free note goes.
    await page.evaluate(() => {
      const s = (window as any).slate;
      s.selectNodes(["C", "L", "H"].map((id) => s.getNode(id)), false);
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Delete", bubbles: true, cancelable: true }));
    });
    await page.waitForTimeout(100);
    expect(await listed(page)).toEqual(["L", "H"]);
    // And through the slate's own deleteSelection (the note bar's Delete).
    await page.evaluate(() => {
      const s = (window as any).slate;
      s.selectNodes(["L", "H"].map((id) => s.getNode(id)), false);
      s.deleteSelection();
    });
    expect(await listed(page)).toEqual(["L", "H"]);
  });
});
