// What a slate says in 3D, between people: set on one screen, seen on the others, kept by an undo, there for someone who
// joins later, and drawn as a dashed edge on screen only.
//
// The last test holds the same with a page that runs an engine from before 3D. It needs that engine's built dist/ (any
// slateboxjs at or before 04f24e8b, built with `vite build`), named by SLATEBOX_OLDER_DIST, and is skipped without it.
import { join } from "node:path";
import { test, expect } from "@playwright/test";
import { needsRelay } from "./relay.shared";
import { closing, newRoom, OLDER, open, plan, said, seed, solid, step, type } from "./solid.shared";

test("two people: a hole and the real size arrive, go with an undo, come back with a redo, and are there for a newcomer", async ({ browser }) => {
  test.setTimeout(90_000);
  await needsRelay();
  const room = newRoom();
  const clients = [await open(browser, room), await open(browser, room)];
  const [a, b] = clients;
  try {
    const before = { solid: { plate: { solidKind: "add", solidThickness: 12 }, hole: {}, words: {} }, space3d: { v: 1, mmPerUnit: 0.5 }, words: "words" };
    expect(await said(b)).toEqual(before);
    await plan(a, solid("hole", { kind: "cut", depth: 6 }), solid("plate", { thickness: 20 }), { kind: "update_slate", changes: { space3d: { unit: "in" } } });
    const after = { solid: { plate: { solidKind: "add", solidThickness: 20 }, hole: { solidKind: "cut", solidDepth: 6 }, words: {} }, space3d: { v: 1, mmPerUnit: 0.5, unit: "in" }, words: "words" };
    for (const each of clients) await expect.poll(() => said(each)).toEqual(after);

    // Two people on one note: b's base and a's thickness both stand.
    await Promise.all([plan(a, solid("plate", { thickness: 25 })), plan(b, solid("plate", { base: 3 }))]);
    const both = { ...after, solid: { ...after.solid, plate: { solidKind: "add", solidThickness: 25, solidBase: 3 } } };
    for (const each of clients) await expect.poll(() => said(each)).toEqual(both);

    // a takes back the thickness, then the hole and the size: b's base is b's.
    expect(await step(a, "undo")).toBe(true);
    for (const each of clients) await expect.poll(() => said(each)).toEqual({ ...both, solid: { ...both.solid, plate: { solidKind: "add", solidThickness: 20, solidBase: 3 } } });
    expect(await step(a, "undo")).toBe(true);
    const undone = { ...before, solid: { ...before.solid, plate: { ...before.solid.plate, solidBase: 3 } } };
    for (const each of clients) await expect.poll(() => said(each)).toEqual(undone);
    const late = await open(browser, room);
    clients.push(late);
    await expect.poll(() => said(late)).toEqual(undone);
    expect(await step(a, "redo")).toBe(true);
    const redone = { ...after, solid: { ...after.solid, plate: { ...after.solid.plate, solidBase: 3 } } };
    for (const each of clients) await expect.poll(() => said(each)).toEqual(redone);
  } finally {
    await closing(clients);
  }
});

test("a hole's edge is dashed on screen, with or without a border of its own, and in no export", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1000, height: 700 } });
  const page = await context.newPage();
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async (doc) => {
    const w = window as any;
    // The app loads the engine's stylesheet on its own; so does this page.
    await import(/* @vite-ignore */ "/src/styles/slateboxjs.css" as string);
    const container = document.createElement("div");
    container.id = "slateCanvas";
    container.style.cssText = "width:1000px;height:700px";
    document.body.prepend(container);
    w.slate = await new w.Slatebox.slate({ container: "slateCanvas", id: "dashes" }, {}).init();
    w.live = w.slate.v2;
    const shaped = (id: string, xPos: number, shape: string, extra: any) => ({ options: { ...doc.nodes[0].options, id, xPos, yPos: 350, width: 140, height: 140, shape, vectorPath: shape, solidThickness: undefined, ...extra }, relationships: { associations: [] } });
    await w.slate.loadJSON(JSON.stringify({ ...doc, nodes: [...doc.nodes, shaped("round", 80, "ellipse", { solidKind: "cut", borderWidth: 3, borderColor: "#dc2626" }), shaped("solidRound", 300, "ellipse", { solidKind: "add", borderWidth: 3, borderColor: "#dc2626" })] }));
    await w.live.whenBuilt?.();
    w.live.invoker.onNodeOptionsChanged({ type: "onNodeOptionsChanged", data: { id: "hole", options: { solidKind: "cut" } } });
  }, seed);
  const edge = (id: string) =>
    page.evaluate((id) => {
      const path = (window as any).live.nodes.one(id).svgGroup.node.querySelector("[data-node-background-path]");
      const { strokeDasharray, stroke, strokeWidth, strokeOpacity, vectorEffect } = getComputedStyle(path);
      return { dashed: strokeDasharray !== "none", stroke, look: [strokeWidth, strokeOpacity, vectorEffect], drawn: stroke !== "none" && parseFloat(strokeWidth) > 0 && Number(strokeOpacity) > 0 };
    }, id);
  await expect.poll(() => edge("hole")).toMatchObject({ dashed: true, drawn: true });
  // A border the note has keeps its color and width: only the dashes are new.
  expect(await edge("round")).toEqual({ ...(await edge("solidRound")), dashed: true, stroke: "rgb(220, 38, 38)" });
  for (const id of ["plate", "words", "solidRound"]) expect((await edge(id)).dashed, id).toBe(false);
  // Resizing's own box is not the note's edge.
  expect(await page.evaluate(() => [...document.querySelectorAll("[data-resize-proxy]")].every((el) => getComputedStyle(el).strokeDasharray === "none"))).toBe(true);
  if (process.env.SLATEBOX_SHOTS) await page.screenshot({ path: join(process.env.SLATEBOX_SHOTS, "solid-dashed.png") });

  // The pictures are the ones the same slate gives without a hole.
  const pictures = () =>
    page.evaluate(async () => {
      const { live } = window as any;
      const { exportSVGFile, exportPNG } = await import(/* @vite-ignore */ "/src/core/Export.ts" as string);
      const svg: Record<string, string> = {};
      for (const mode of ["canvas", "portable", "designTools"]) svg[mode] = (await exportSVGFile(live, { mode })).svg;
      return { svg, png: await exportPNG(live) };
    });
  const holed = await pictures();
  await page.evaluate(() => {
    const { live } = window as any;
    for (const id of ["hole", "round"]) live.invoker.onNodeOptionsChanged({ type: "onNodeOptionsChanged", data: { id, options: { solidKind: null } } });
  });
  expect((await edge("hole")).dashed).toBe(false);
  const plain = await pictures();
  for (const [mode, svg] of Object.entries(holed.svg)) {
    expect(svg.length, mode).toBeGreaterThan(500);
    expect(svg, mode).not.toContain("data-sb-solid");
    expect(svg, mode).toBe(plain.svg[mode]);
  }
  expect(holed.png.length).toBeGreaterThan(5000);
  expect(holed.png).toBe(plain.png);
  await context.close();
});

test("a page from before 3D: what it cannot say is not cleared by its undo and redo, here, in the room, or in what is saved", async ({ browser }) => {
  test.skip(!OLDER, "needs SLATEBOX_OLDER_DIST, the dist/ of an engine from before 3D");
  test.setTimeout(120_000);
  await needsRelay();
  const room = newRoom();
  const clients = [await open(browser, room), await open(browser, room), await open(browser, room, { older: true })];
  const [a, b, older] = clients;
  try {
    await plan(a, solid("hole", { kind: "cut", depth: 6 }), solid("plate", { thickness: 20 }), { kind: "update_slate", changes: { space3d: { unit: "in" } } });
    const now = { plate: { solidKind: "add", solidThickness: 20 }, hole: { solidKind: "cut", solidDepth: 6 }, words: {} };
    const space3d = { v: 1, mmPerUnit: 0.5, unit: "in" };
    for (const each of [a, b]) await expect.poll(() => said(each)).toEqual({ solid: now, space3d, words: "words" });
    // The older page is one: it did not take the hole, the thickness or the size.
    await type(a, "typed by a");
    await expect.poll(async () => (await said(older)).words).toBe("typed by a");
    expect(await said(older)).toMatchObject({ solid: { hole: {}, plate: { solidThickness: 12 } }, space3d: null });

    // It types, and takes that back: the words go, and nothing else does.
    await type(older, "typed by the older page");
    for (const each of [a, b]) await expect.poll(async () => (await said(each)).words).toBe("typed by the older page");
    const saves = await a.page.evaluate(() => (window as any).saves.length);
    expect(await step(older, "undo")).toBe(true);
    for (const each of [a, b]) await expect.poll(() => said(each)).toEqual({ solid: now, space3d, words: "typed by a" });
    // The older page saved the slate without them; a page that has them saves it again.
    const saved = () => a.page.evaluate((from) => (window as any).saves.slice(from).at(-1) ?? null, saves);
    await expect.poll(async () => (await saved())?.action).toBe("superseded");
    const again = JSON.parse((await saved()).json);
    expect(again.options.space3d).toEqual(space3d);
    expect(again.nodes.find((n: any) => n.options.id === "hole").options).toMatchObject(now.hole);

    // Someone joins from what the older page saved: the room gives them the rest.
    const stale = JSON.parse(await older.page.evaluate(() => (window as any).live.exportJSON()));
    expect(stale.options.space3d).toBeUndefined();
    const late = await open(browser, room, { doc: stale });
    clients.push(late);
    await expect.poll(() => said(late)).toEqual({ solid: now, space3d, words: "typed by a" });

    expect(await step(older, "redo")).toBe(true);
    for (const each of [a, b, late]) await expect.poll(() => said(each)).toEqual({ solid: now, space3d, words: "typed by the older page" });

    // A clear someone means, by an undo on a page that knows 3D, is for everyone. (The older page has changed the words
    // since, so a's undo passes over a's own and takes back what a did before.)
    expect(await step(a, "undo")).toBe(true);
    for (const each of [a, b, late]) {
      await expect.poll(() => said(each)).toEqual({ solid: { plate: { solidKind: "add", solidThickness: 12 }, hole: {}, words: {} }, space3d: { v: 1, mmPerUnit: 0.5 }, words: "typed by the older page" });
    }
    // And the older page still works: it has the words, and no error stopped it.
    expect(await older.page.evaluate(() => (window as any).live.nodes.allNodes.length)).toBe(3);
  } finally {
    await closing(clients);
  }
});
