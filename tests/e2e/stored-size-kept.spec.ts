import { test, expect } from "@playwright/test";
import { writeFileSync } from "node:fs";

// A size that is meant stands: on a slate with a real size (space3d.mmPerUnit), or for a note given solid values, the
// stored width and height are kept through a load, undo, redo, a copy and a note from the room (a wall 8 deep became 38
// after one undo). Typing grows such a note only where the slate has no real size. Every other note grows as before.
const setUp = async (page: any) => {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async () => {
    const sb = (window as any).Slatebox;
    const div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:1000px;height:700px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const made = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    (window as any).__slate = made.v2 ?? made;
  });
};

test.describe("a meant size stands; other notes grow to their words as before", () => {
  test("solid values: load, undo, redo, copy and a note from the room keep 600 x 8; typing grows it; a plain note still grows", async ({ page }) => {
    await setUp(page);
    const r = await page.evaluate(async () => {
      const slate = (window as any).__slate, wait = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
      const note = (id: string, text: string, x: number, y: number, width: number, height: number, solid: any = {}) =>
        ({ options: { id, text, x, y, xPos: x, yPos: y, width, height, fontSize: 16, vectorPath: "rectangle", backgroundColor: "#ffeecc", ...solid }, relationships: { associations: [] } });
      await slate.loadJSON({ options: { id: "s" }, nodes: [note("wall", "North wall", 100, 100, 600, 8, { solidThickness: 60 }), note("desk", "Desk", 100, 160, 60, 10, { solidKind: "add" }), note("line", "A longer sentence of several words", 100, 260, 160, 20), note("floor", "Floor", 100, 380, 300, 200)] });
      await wait(1500);
      const size = (id: string) => { const o = slate.nodes.one(id)?.options; return o ? `${Math.round(o.width)}x${Math.round(o.height)}` : null; };
      const all = () => ({ wall: size("wall"), desk: size("desk"), lineGrew: slate.nodes.one("line").options.height > 20 });
      const loaded = all();
      const floor = slate.nodes.one("floor");
      floor.options.x += 80;
      floor.applyPositionAndRotation();
      slate.broadcast("onNodePositioned", { id: "floor", x: floor.options.x, y: floor.options.y });
      await wait(800);
      await slate.undoRedo.undo();
      await wait(1500);
      const undone = all();
      await slate.undoRedo.redo();
      await wait(1500);
      const redone = all();
      slate.selectNodes([slate.nodes.one("wall")]);
      slate.duplicateSelection();
      await wait(1500);
      const copies = slate.nodes.allNodes.filter((n: any) => n.options.text === "North wall").map((n: any) => `${Math.round(n.options.width)}x${Math.round(n.options.height)}`);
      slate.beginRemoteApply();
      try { slate.addNode({ id: "theirs", text: "A wall someone else drew", x: 700, y: 400, width: 300, height: 6, fontSize: 16, solidThickness: 40 }); } finally { slate.endRemoteApply(); }
      await wait(1500);
      const theirs = size("theirs");
      slate.nodes.one("wall").setText("North wall, the long one beside the windows");
      await wait(800);
      const named = size("wall");
      return { loaded, undone, redone, copies, theirs, named };
    });
    const want = { wall: "600x8", desk: "60x10", lineGrew: true };
    expect(r.loaded).toEqual(want);
    expect(r.undone).toEqual(want);
    expect(r.redone).toEqual(want);
    expect(r.copies).toEqual(["600x8", "600x8"]);
    expect(r.theirs).toBe("300x6");
    expect(Number(r.named!.split("x")[1])).toBeGreaterThan(8);
  });

  test("with a note of its own line height on the slate (ownLines.ts loaded), typing still grows a solid note without a real size", async ({ page }) => {
    await setUp(page);
    const r = await page.evaluate(async () => {
      const slate = (window as any).__slate, wait = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
      const note = (id: string, text: string, y: number, width: number, height: number, more: any = {}) =>
        ({ options: { id, text, x: 100, y, xPos: 100, yPos: y, width, height, fontSize: 16, vectorPath: "rectangle", ...more }, relationships: { associations: [] } });
      await slate.loadJSON({ options: { id: "o" }, nodes: [note("lines", "Words with their own line height", 300, 200, 80, { lineHeight: 1.6 }), note("wall", "North wall", 100, 600, 8, { solidThickness: 60 })] });
      await wait(2000);
      const loaded = slate.nodes.one("wall").options.height;
      slate.nodes.one("wall").setText("North wall, the long one beside the windows, with a door in the middle of it");
      await wait(800);
      return { loaded, typed: slate.nodes.one("wall").options.height };
    });
    expect(r.loaded).toBe(8);
    expect(r.typed).toBeGreaterThan(8);
  });

  test("a slate with a real size keeps every note's size, typing too; the same slate without one grows them as before", async ({ page }) => {
    await setUp(page);
    const r = await page.evaluate(async () => {
      const slate = (window as any).__slate, wait = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
      const nodes = [{ options: { id: "a", text: "A longer sentence of several words", x: 100, y: 100, xPos: 100, yPos: 100, width: 160, height: 20, fontSize: 16 }, relationships: { associations: [] } }];
      await slate.loadJSON({ options: { id: "r", space3d: { v: 1, mmPerUnit: 10, unit: "mm" } }, nodes });
      await wait(1200);
      const real = slate.nodes.one("a").options.height;
      slate.nodes.one("a").setText("A longer sentence of several words, and a few more typed in");
      await wait(600);
      const typed = slate.nodes.one("a").options.height;
      await slate.loadJSON({ options: { id: "p" }, nodes });
      await wait(1200);
      return { real, typed, plain: slate.nodes.one("a").options.height };
    });
    expect(r.real).toBe(20);
    expect(r.typed).toBe(20);
    expect(r.plain).toBeGreaterThan(20);
  });

  // 200 slates each way, from one seed. A meant size (a real size or solid values): no size may change by a digit. An
  // ordinary note keeps its width and only grows in height, as before.
  for (const meant of [true, false]) {
    test(`200 random slates (${meant ? "a meant size: nothing changes" : "ordinary: they grow as before"}): load, undo, redo, Cmd+D, paste, a restored version`, async ({ page }) => {
      test.setTimeout(400_000);
      await setUp(page);
      const r = await page.evaluate(async (meant: boolean) => {
        const slate = (window as any).__slate, wait = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
        let seed = meant ? 1225 : 2512;
        const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
        const WORDS = ["Wall", "Desk", "North wall", "A longer sentence of several words", "Plan the next release with care", "Ship"];
        const bad: string[] = [], trace: string[] = [];
        const sizes = () => new Map<string, string>(slate.nodes.allNodes.map((n: any) => [n.options.id, `${n.options.width}x${n.options.height}`]));
        const look = (what: string, stored: Map<string, string>) => {
          const now = sizes();
          trace.push(what + ":" + [...now].map(([id, s]) => `${id}=${s}`).sort().join(","));
          for (const [id, size] of now) {
            if (!stored.has(id)) continue;
            const [w, h] = stored.get(id)!.split("x").map(Number), [nw, nh] = size.split("x").map(Number);
            // a meant size: not a digit; an ordinary note keeps its width and only grows in height to its words, as before
            if (meant ? stored.get(id) !== size : nw !== w || nh < h) bad.push(`${what}: ${id} ${stored.get(id)} -> ${size}`);
          }
        };
        for (let k = 0; k < 200 && bad.length < 20; k++) {
          const count = 2 + Math.floor(rnd() * 4), real = meant && rnd() < 0.5;
          const nodes = Array.from({ length: count }, (_, i) => ({ options: { id: `n${k}-${i}`, text: WORDS[Math.floor(rnd() * WORDS.length)], x: 60 + i * 150, y: 60 + (i % 2) * 200, xPos: 60 + i * 150, yPos: 60 + (i % 2) * 200, width: 20 + Math.round(rnd() * 120), height: 4 + Math.round(rnd() * 16), fontSize: 12 + Math.round(rnd() * 12), vectorPath: "rectangle", ...(meant && !real && { solidThickness: 5 + Math.round(rnd() * 50) }) }, relationships: { associations: [] } }));
          const json = { options: { id: `s${k}`, ...(real && { space3d: { v: 1, mmPerUnit: 10, unit: "mm" } }) }, nodes };
          await slate.loadJSON(json);
          await Promise.all(slate.nodes.allNodes.map((n: any) => n.ready));
          await wait(60);
          const stored = new Map<string, string>(nodes.map((n) => [n.options.id, `${n.options.width}x${n.options.height}`]));
          look("load", stored);
          const one = slate.nodes.allNodes[0];
          one.options.x += 30;
          one.applyPositionAndRotation();
          slate.broadcast("onNodePositioned", { id: one.id, x: one.options.x, y: one.options.y });
          await wait(560);
          await slate.undoRedo.undo();
          await wait(120);
          look("undo", stored);
          await slate.undoRedo.redo();
          await wait(120);
          look("redo", stored);
          const pick = slate.nodes.allNodes[Math.floor(rnd() * slate.nodes.allNodes.length)], from = `${pick.options.width}x${pick.options.height}`;
          slate.selectNodes([pick]);
          slate.duplicateSelection();
          await wait(80);
          for (const n of slate.nodes.allNodes) if (!stored.has(n.options.id)) { trace.push(`copy:${n.options.width}x${n.options.height}`); if (meant && `${n.options.width}x${n.options.height}` !== from) bad.push(`Cmd+D: ${from} -> ${n.options.width}x${n.options.height}`); }
          look("after Cmd+D", stored);
          const pasted = slate.addCopies([JSON.parse(JSON.stringify(pick.options))], 40, []);
          await Promise.all(pasted.map((n: any) => n.ready));
          await wait(60);
          for (const n of pasted) { trace.push(`paste:${n.options.width}x${n.options.height}`); if (meant && `${n.options.width}x${n.options.height}` !== from) bad.push(`paste: ${from} -> ${n.options.width}x${n.options.height}`); }
          look("after paste", stored);
          await slate.loadJSON(json);
          await Promise.all(slate.nodes.allNodes.map((n: any) => n.ready));
          await wait(60);
          look("restored version", stored);
        }
        return { bad, trace };
      }, meant);
      // (SIZE_TRACE: a file for every size after every step, to compare one engine with another)
      if (process.env.SIZE_TRACE) writeFileSync(`${process.env.SIZE_TRACE}-${meant ? "meant" : "ordinary"}.txt`, r.trace.join("\n"));
      expect(r.bad).toEqual([]);
    });
  }
});
