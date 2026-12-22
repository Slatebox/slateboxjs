import { test, expect, type Page } from "@playwright/test";
import { needsRelay, RELAY_WS } from "./relay.shared";

// A slate with one note this canvas can't draw, open on two pages in one room (tests/unit/load-guard*.test.ts has the
// why): both draw every other note and every line, one page's Undo reaches the other without taking a line, a
// teammate's new words reach the note that couldn't be drawn and survive that Undo, and each page's save holds every
// note and line.

// a path that isn't text: the canvas can't draw the note
const BAD = 5;
const ring = (n: number) => ({
  options: { id: "guard", name: "Guard" },
  nodes: Array.from({ length: n }, (_, i) => ({
    options: { id: `n${i}`, text: `Note ${i}`, xPos: 40 + (i % 5) * 220, yPos: 40 + Math.floor(i / 5) * 200, width: 160, height: 80, backgroundColor: "#ffe08a", borderColor: "#333333", ...(i === 3 ? { vectorPath: BAD } : {}) },
    relationships: { associations: [{ id: `l${i}`, parentId: `n${i}`, childId: `n${(i + 1) % n}`, lineColor: "#d00000", lineWidth: 3 }] },
  })),
});

async function open(page: Page, room: string, doc: unknown) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.setViewportSize({ width: 1200, height: 600 });
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  const loaded = await page.evaluate(async ({ room, relay, doc }: any) => {
    const div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:1200px;height:600px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const w = window as any;
    w.s = await new w.Slatebox.slate({ container: "slateCanvas", id: room, allowCollaboration: true, viewPort: { showGrid: false } }, {
      onInitCollaboration: async () => ({ websocketUrl: relay, websocketParams: { bearer: "test-bearer", timestamp: "1" }, userName: "x", color: "#3366ff" }),
    }).init();
    // the room is the slate's id once it is loaded (the facade joins it after init): one of its own for each run
    const own = { ...doc, options: { ...doc.options, id: room } };
    try { await w.s.loadJSON(JSON.stringify(own)); return "loaded"; } catch (e) { return "threw: " + String(e); }
  }, { room, relay: RELAY_WS, doc });
  return { errors, loaded };
}

/** What the page draws and what its save holds. */
const state = (page: Page) => page.evaluate(() => {
  const s = (window as any).s.v2, root = s.canvas.node as SVGSVGElement;
  const saved = JSON.parse((window as any).s.exportJSON());
  return {
    drawn: s.nodes.allNodes.filter((n: any) => (n.contentPath ?? n.backgroundRect)?.node?.isConnected).length,
    lines: root.querySelectorAll('path[connectortype="default"]').length,
    savedNotes: saved.nodes.length,
    savedLines: saved.nodes.reduce((k: number, n: any) => k + n.relationships.associations.length, 0),
    n3: saved.nodes.find((n: any) => n.options.id === "n3")?.options.text,
  };
});

test("a slate with a note this canvas can't draw, on two pages: every other note and every line drawn, an Undo and a teammate's words lose nothing", async ({ browser }) => {
  await needsRelay();
  test.setTimeout(90_000);
  const room = "guard-" + Math.random().toString(36).slice(2);
  const doc = ring(10);
  const a = await browser.newPage(), b = await browser.newPage();
  const ea = await open(a, room, doc), eb = await open(b, room, doc);
  expect([ea.loaded, eb.loaded]).toEqual(["loaded", "loaded"]);
  await a.waitForTimeout(1500);
  for (const p of [a, b]) expect(await state(p)).toEqual({ drawn: 9, lines: 9, savedNotes: 10, savedLines: 10, n3: "Note 3" });
  // the line from the note that couldn't be drawn is in the save, though it isn't drawn: 10 saved, 9 drawn

  // page B, a teammate, rewords the note that couldn't be drawn; page A then changes a note of its own and undoes it
  await b.evaluate(() => { const s = (window as any).s; s.collab.invoke([{ type: "onNodeTextChanged", data: { id: "n3", text: "THEIRS" } }]); s.collab.send([{ type: "onNodeTextChanged", data: { id: "n3", text: "THEIRS" } }]); });
  await a.waitForTimeout(1500);
  expect((await state(a)).n3).toBe("THEIRS");
  await a.evaluate(async () => {
    const { applySlateOperations } = await import("/src/core/SlateOperations.ts");
    const s = (window as any).s;
    await applySlateOperations(s, { message: "Renamed.", operations: [{ kind: "update_nodes", target: { ids: ["n0"] }, changes: { text: "mine" } }] }, { userMessage: "rename n0 to mine" }).applied;
    await new Promise((r) => setTimeout(r, 700));
    s.v2.undo();
    await s.v2.undoRedo.whenRestored();
  });
  await a.waitForTimeout(2000);
  for (const p of [a, b]) expect(await state(p)).toEqual({ drawn: 9, lines: 9, savedNotes: 10, savedLines: 10, n3: "THEIRS" });

  // a third page that joins later, from what page A now saves
  const saved = await a.evaluate(() => JSON.parse((window as any).s.exportJSON()));
  const c = await browser.newPage();
  const ec = await open(c, "later-" + room, saved);
  expect(ec.loaded).toBe("loaded");
  expect(await state(c)).toEqual({ drawn: 9, lines: 9, savedNotes: 10, savedLines: 10, n3: "THEIRS" });
  expect([...ea.errors, ...eb.errors, ...ec.errors]).toEqual([]);
});
