// Nothing a person or an agent saved is lost by opening a slate, or by what a page on an engine from before 3D does: the
// room's last undo against notes saved since, a hole the older page deletes and takes back, a run it cannot draw.
//
// The tests with an older page need SLATEBOX_OLDER_DIST (solid.shared.ts) and are skipped without it.
import { test, expect } from "@playwright/test";
import { needsRelay } from "./relay.shared";
import { closing, doc, ids, newRoom, OLDER, open, plan, run, said, saves, seed, solid, step, type, type Client } from "./solid.shared";

const box = (id: string, x: number, size: number, style?: any) => ({ kind: "add_nodes", count: 1, shape: "rectangle", ids: [id], x, y: 380, width: size, height: size, ...(style && { style }) });
const HOLE = { solidKind: "cut", solidDepth: 6 };
const sizeOf = async (client: Client, id: string) => {
  const { width, height } = (await doc(client)).nodes.find((n: any) => n.options.id === id).options;
  return [width, height];
};
const remove = ({ page }: Client, id: string) =>
  page.evaluate((id) => {
    const { live } = window as any;
    live.removeNode(id);
    live.undoRedo.forceSnapshot();
  }, id);
/** Long enough for a page that has just joined to have taken in the room and to have saved, if it was going to. */
const quiet = (client: Client) => client.page.waitForTimeout(1500);

test.beforeEach(async () => {
  test.setTimeout(90_000);
  await needsRelay();
});

for (const [name, change, space3d] of [
  ["", undefined, { v: 1, mmPerUnit: 0.5 }],
  [", with the real size taken off since", { space3d: null }, null],
] as const) {
  test(`someone who joins has the note an agent saved after the last undo${name}; opening saves nothing`, async ({ browser }) => {
    const room = newRoom();
    const a = await open(browser, room);
    await type(a, "typed");
    expect(await step(a, "undo")).toBe(true);
    await expect.poll(async () => (await said(a)).words).toBe("words");
    await run(a, [box("agents", 80, 100), ...(change ? [{ kind: "update_slate", changes: change }] : [])]);
    const stored = await doc(a);
    // The server stores a setting taken off as null (native-slate-save.mjs, slate-operations.mjs).
    if (change) stored.options.space3d = null;
    const late = await open(browser, room, { doc: stored });
    await quiet(late);
    expect(await ids(late)).toEqual(["agents", "hole", "plate", "words"]);
    expect((await said(late)).space3d).toEqual(space3d);
    expect(await saves(late)).toBe(0);
    await closing([a, late]);
  });
}

test("a slate stored without its undo marker: the agent's note stays for someone who joins, and what the undo took does not come back", async ({ browser }) => {
  const room = newRoom();
  const a = await open(browser, room);
  await plan(a, box("undone", 300, 100));
  const before = await doc(a);
  expect(await step(a, "undo")).toBe(true);
  await expect.poll(() => ids(a)).toEqual(["hole", "plate", "words"]);
  await run(a, [box("agents", 80, 100), { kind: "connect_nodes", from: { ids: ["plate"] }, to: { ids: ["agents"] }, ids: ["agents-line"] }]);
  const stored = await doc(a);
  stored.options.collabBaseline = null;
  // Read from the store a moment before the undo's own save landed.
  stored.nodes.push(before.nodes.find((n: any) => n.options.id === "undone"));
  const late = await open(browser, room, { doc: stored });
  await quiet(late);
  expect(await ids(late)).toEqual(["agents", "hole", "plate", "words"]);
  expect((await doc(late)).nodes.flatMap((n: any) => n.relationships.associations.map((line: any) => line.id))).toEqual(["agents-line"]);
  expect(await saves(late)).toBe(0);
  await closing([a, late]);
});

for (const clock of [-120_000, -4_000, 4_000, 120_000]) {
  test(`an earlier version put back while a page is open whose clock is ${clock / 1000} s off: it stays, and so does what that page types after`, async ({ browser }) => {
    const room = newRoom();
    const mate = await open(browser, room, { clock });
    await type(mate, "before");
    // As the server stores it (server/slate-versions/core.mjs in the app), from what the page's last save said of the room.
    const seen = await mate.page.evaluate(() => (window as any).live.collab.roomTime?.());
    const all = Date.now();
    const version = structuredClone(seed) as any;
    version.nodes.push({ ...structuredClone(seed.nodes[2]), options: { ...seed.nodes[2].options, id: "kept", xPos: 80, yPos: 400 } });
    version.options.collabBaseline = { id: room, t: all, c: 0, k: `restored_${all}`, all, seen };
    const here = await open(browser, room, { doc: version });
    await quiet(here);
    expect((await said(here)).words).toBe("words");
    expect(await ids(here)).toEqual(["hole", "kept", "plate", "words"]);

    await type(mate, "typed since");
    await expect.poll(async () => (await said(here)).words).toBe("typed since");
    // The document someone opens may have been read before that was saved.
    const late = await open(browser, room, { doc: version });
    await expect.poll(async () => (await said(late)).words).toBe("typed since");
    expect(await saves(late)).toBe(0);

    // The page that was open sends its whole old slate, then drops from the room for a moment.
    await plan(mate, box("undone", 300, 100));
    await expect.poll(() => ids(here)).toEqual(["hole", "kept", "plate", "undone", "words"]);
    expect(await step(mate, "undo")).toBe(true);
    await mate.page.evaluate(() => (window as any).live.collab.provider.disconnect());
    await type(mate, "typed away");
    await mate.page.evaluate(() => (window as any).live.collab.provider.connect());
    for (const each of [here, late]) await expect.poll(async () => (await said(each)).words).toBe("typed away");
    for (const each of [here, late]) expect(await ids(each)).toContain("kept");

    // An undo by someone who has the version is everyone's, and keeps what was typed.
    await plan(here, { kind: "update_nodes", target: { ids: ["plate"] }, changes: { x: 90, y: 300 } });
    expect(await step(here, "undo")).toBe(true);
    for (const each of [here, mate, late]) await expect.poll(() => ids(each)).toContain("kept");
    for (const each of [here, mate, late]) expect((await said(each)).words).toBe("typed away");
    await closing([mate, here, late]);
  });
}

test("an undo on a page that was open before a version was put back takes back only its own step, for everyone who has the version", async ({ browser }) => {
  const room = newRoom();
  const mate = await open(browser, room);
  await type(mate, "before");
  const seen = await mate.page.evaluate(() => (window as any).live.collab.roomTime());
  const all = Math.max(Date.now(), seen + 1);
  const version = structuredClone(seed) as any;
  version.options.name = "Then";
  version.options.collabBaseline = { id: room, t: all, c: 0, k: `restored_${all}`, all, seen };
  version.nodes[0].options.text = "plate then";
  const here = await open(browser, room, { doc: version });
  await quiet(here);
  const look = async (client: Client) => { const { options, nodes } = await doc(client); return [options.name, Object.fromEntries(nodes.map(({ options: o }: any) => [o.id, `${o.text} ${Math.round(o.xPos)},${Math.round(o.yPos)}`]))]; };
  const plate = "plate then 80,100", hole = "hole 440,100";
  // For the page that has the version, and for one that opens the slate as it was stored just before this step was.
  let stored = version;
  const both = async (notes: any) => {
    const late = await open(browser, room, { doc: stored });
    for (const each of [here, late]) await expect.poll(() => look(each)).toEqual(["Then", notes]);
    await closing([late]);
    stored = await doc(here);
  };

  // A note deleted by mistake, words typed over, a note moved: each taken back.
  await remove(mate, "hole");
  await both({ plate, words: "words 700,100" });
  expect(await step(mate, "undo")).toBe(true);
  await both({ plate, hole, words: "words 700,100" });
  await type(mate, "by mistake");
  await expect.poll(async () => (await said(here)).words).toBe("by mistake");
  expect(await step(mate, "undo")).toBe(true);
  await both({ plate, hole, words: "before 700,100" });
  expect(await step(mate, "redo")).toBe(true);
  await both({ plate, hole, words: "by mistake 700,100" });
  await plan(mate, { kind: "update_nodes", target: { ids: ["hole"] }, changes: { x: 500, y: 420 } });
  await both({ plate, hole: "hole 500,420", words: "by mistake 700,100" });
  expect(await step(mate, "undo")).toBe(true);
  await both({ plate, hole, words: "by mistake 700,100" });

  // Away from the room: words typed, and the undo of a move after them. Both are there once it is back.
  const link = (on: boolean) => mate.page.evaluate((on) => { const { provider } = (window as any).live.collab; if (on) provider.connect(); else provider.disconnect(); }, on);
  await link(false);
  await type(mate, "typed away");
  await plan(mate, { kind: "update_nodes", target: { ids: ["hole"] }, changes: { x: 500, y: 420 } });
  expect(await step(mate, "undo")).toBe(true);
  await link(true);
  await both({ plate, hole, words: "typed away 700,100" });

  // The version's own undo is everyone's, and has all of it.
  await plan(here, { kind: "update_nodes", target: { ids: ["hole"] }, changes: { x: 90, y: 300 } });
  expect(await step(here, "undo")).toBe(true);
  for (const each of [here, mate]) await expect.poll(() => look(each)).toEqual(["Then", { plate, hole, words: "typed away 700,100" }]);
  expect(await saves(here)).toBeGreaterThan(0);
  await closing([mate, here]);
});

test("a new note made from a hole's handle is not a hole; a copy of one is", async ({ browser }) => {
  const a = await open(browser, newRoom());
  await plan(a, solid("hole", { kind: "cut", depth: 6 }));
  await a.page.evaluate(async () => {
    const { live } = window as any;
    live.nodes.one("hole").createConnectedNode("bottom");
    await live.whenBuilt?.();
  });
  await expect.poll(async () => (await ids(a)).length).toBe(4);
  const made = Object.entries((await said(a)).solid).filter(([id]) => !["plate", "hole", "words"].includes(id));
  expect(made.map(([, fields]) => fields)).toEqual([{}]);
  await closing([a]);
});

test.describe("with a page from before 3D", () => {
  test.skip(!OLDER, "needs SLATEBOX_OLDER_DIST, the dist/ of an engine from before 3D");

  test("after its undo, someone who joins has the note an agent saved since; so do its fields, and a hole taken off since stays off", async ({ browser }) => {
    const room = newRoom();
    const [a, older] = [await open(browser, room), await open(browser, room, { older: true })];
    await plan(a, solid("hole", { kind: "cut", depth: 6 }));
    await type(older, "older");
    await expect.poll(async () => (await said(a)).words).toBe("older");
    expect(await step(older, "undo")).toBe(true);
    await expect.poll(async () => (await said(a)).words).toBe("words");
    await expect.poll(async () => (await said(a)).solid.hole).toEqual(HOLE);
    const byOlder = await doc(older);
    await older.context.close();

    // What the older page saved, with the agent's note added by the server.
    await run(a, [box("agents", 80, 100, { solid: { kind: "add", thickness: 3 } })]);
    byOlder.nodes.push((await doc(a)).nodes.find((n: any) => n.options.id === "agents"));
    const one = await open(browser, room, { doc: byOlder });
    await quiet(one);
    expect(await ids(one)).toEqual(["agents", "hole", "plate", "words"]);
    expect((await said(one)).solid).toMatchObject({ hole: HOLE, agents: { solidKind: "add", solidThickness: 3 } });
    expect(await saves(one)).toBe(0);

    await run(a, [solid("hole", null)]);
    const two = await open(browser, room, { doc: await doc(a) });
    await quiet(two);
    expect(await ids(two)).toEqual(["agents", "hole", "plate", "words"]);
    expect((await said(two)).solid.hole).toEqual({});
    await closing([a, one, two]);
  });

  test("a hole it deletes and takes back is a hole again, for those who saw it go, those who joined since, and those who join later", async ({ browser }) => {
    const room = newRoom();
    const [a, older] = [await open(browser, room), await open(browser, room, { older: true })];
    await plan(a, solid("hole", { kind: "cut", depth: 6 }));
    await type(a, "typed");
    await expect.poll(async () => (await said(older)).words).toBe("typed");
    await remove(older, "hole");
    await expect.poll(() => ids(a)).toEqual(["plate", "words"]);
    const between = await open(browser, room, { doc: await doc(a) });
    expect(await step(older, "undo")).toBe(true);
    for (const each of [a, between]) await expect.poll(async () => (await said(each)).solid.hole).toEqual(HOLE);
    const late = await open(browser, room, { doc: await doc(older) });
    await expect.poll(async () => (await said(late)).solid.hole).toEqual(HOLE);
    // And once more, by its redo and its undo.
    expect(await step(older, "redo")).toBe(true);
    for (const each of [a, between, late]) await expect.poll(() => ids(each)).toEqual(["plate", "words"]);
    expect(await step(older, "undo")).toBe(true);
    for (const each of [a, between, late]) await expect.poll(async () => (await said(each)).solid.hole).toEqual(HOLE);
    await closing([a, older, between, late]);
  });

  // Its whole slate does not say which notes it takes away (no removedInFull), so no page guesses: one that is open may be
  // without them until it opens the slate again. The store keeps them (the app's saves: "a note nobody took away").
  test("notes an agent saved that it could not draw are there for whoever opens the slate, whatever it undoes and redoes, with their lines", async ({ browser }) => {
    const room = newRoom();
    const [a, older] = [await open(browser, room), await open(browser, room, { older: true })];
    await type(older, "older");
    await expect.poll(async () => (await said(a)).words).toBe("older");
    const saved = [box("bracket", 80, 200, { solid: { kind: "add", thickness: 6 } }), box("bore", 120, 10, { solid: { kind: "cut" } }), { kind: "connect_nodes", from: { ids: ["plate"] }, to: { ids: ["bracket"] }, ids: ["to-bracket"] }];
    expect(await run(a, saved)).toBe("drawn");
    expect(await run(older, saved, true)).not.toBe("drawn");
    const agents = (await doc(a)).nodes.filter((n: any) => ["bracket", "bore"].includes(n.options.id));
    // What the store has after this page saves: its slate, with the agent's notes and the line to them where it has them no more.
    const kept = async () => {
      const now = await doc(a), had = new Set(now.nodes.map((n: any) => n.options.id));
      now.nodes.push(...agents.filter((n: any) => !had.has(n.options.id)));
      const { relationships } = now.nodes.find((n: any) => n.options.id === "plate");
      if (!relationships.associations.some((line: any) => line.id === "to-bracket")) relationships.associations.push({ id: "to-bracket", parentId: "plate", childId: "bracket" });
      return now;
    };
    const opens = async (notes: string[]) => {
      const late = await open(browser, room, { doc: await kept() });
      await quiet(late);
      expect(await ids(late)).toEqual(notes);
      expect((await said(late)).solid).toMatchObject({ bracket: { solidKind: "add", solidThickness: 6 }, bore: { solidKind: "cut" } });
      expect((await doc(late)).nodes.find((n: any) => n.options.id === "plate").relationships.associations.map((line: any) => line.id)).toEqual(["to-bracket"]);
      return late;
    };
    for (const which of ["undo", "redo", "undo"] as const) {
      expect(await step(older, which)).toBe(true);
      await expect.poll(async () => (await said(a)).words).toBe(which === "undo" ? "words" : "older");
      await quiet(a);
      await closing([await opens(["bore", "bracket", "hole", "plate", "words"])]);
    }
    // A note it was seen to delete still goes with its undo and redo.
    const own = async () => (await ids(a)).filter((id: string) => !["bore", "bracket"].includes(id));
    await remove(older, "words");
    await expect.poll(own).toEqual(["hole", "plate"]);
    await step(older, "undo");
    await expect.poll(own).toEqual(["hole", "plate", "words"]);
    await step(older, "redo");
    await expect.poll(own).toEqual(["hole", "plate"]);
    await quiet(a);
    await closing([a, older, await opens(["bore", "bracket", "hole", "plate"])]);
  });

  test("a hole of 10 units it draws at 20 is still 10 for everyone after its undo", async ({ browser }) => {
    const room = newRoom();
    const [a, older] = [await open(browser, room), await open(browser, room, { older: true })];
    await type(older, "older");
    await expect.poll(async () => (await said(a)).words).toBe("older");
    await run(a, [box("bore", 120, 10, { solid: { kind: "cut" } })]);
    expect(await sizeOf(a, "bore")).toEqual([10, 10]);
    // What the server keeps of the run for a page like this one.
    expect(await run(older, [box("bore", 120, 20)], true)).toBe("drawn");
    expect(await step(older, "undo")).toBe(true);
    await expect.poll(async () => (await said(a)).words).toBe("words");
    await quiet(a);
    expect(await sizeOf(a, "bore")).toEqual([10, 10]);
    expect((await said(a)).solid.bore).toEqual({ solidKind: "cut" });
    const late = await open(browser, room, { doc: await doc(older) });
    await expect.poll(() => sizeOf(late, "bore")).toEqual([10, 10]);
    await closing([a, older, late]);
  });
});
