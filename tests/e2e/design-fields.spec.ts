// What a slate says of its pages and designs, between people: set on one screen, seen on the other, kept by an undo and a
// redo, there for someone who joins later and after a reload. And a slate with no page fetches none of the design part.
import { test, expect, type Browser, type BrowserContext, type Page } from "@playwright/test";
import { designFixtures } from "../fixtures/design/index.mjs";
import { needsRelay, RELAY_WS } from "./relay.shared";

type Client = { context: BrowserContext; page: Page; fetched: string[] };
const FIELDS = ["page", "pageName", "pageIndex", "pageSet", "set", "look", "pageId", "partName", "slot", "imageCrop", "textFit", "textSet", "styleRefs"];
const plain = {
  options: { id: "SEED", name: "Plain" },
  nodes: ["a", "b"].map((id, i) => ({ options: { id, text: id, shape: "rectangle", vectorPath: "rectangle", xPos: 80 + i * 300, yPos: 100, width: 160, height: 100, backgroundColor: "#dbeafe", borderWidth: 0 }, relationships: { associations: [] } })),
};

/** A page on the room with its own copy of the slate, as an app opens one; with no room, on its own. */
async function open(browser: Browser, doc: any, room?: string): Promise<Client> {
  const context = await browser.newContext({ viewport: { width: 1000, height: 700 } });
  const page = await context.newPage(), fetched: string[] = [];
  page.on("request", (request) => { if (/\/src\/design\//.test(request.url())) fetched.push(new URL(request.url()).pathname); });
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(
    async ({ room, doc, ws }) => {
      const w = window as any;
      const container = document.createElement("div");
      container.id = "slateCanvas";
      container.style.cssText = "width:1000px;height:700px";
      document.body.prepend(container);
      const id = room ?? "alone";
      w.slate = await new w.Slatebox.slate(
        { container: "slateCanvas", id, allowCollaboration: Boolean(room) },
        room ? { onInitCollaboration: async () => ({ websocketUrl: ws, websocketParams: {}, userName: "P", color: "#3366ff" }), onSlateChanged: () => {} } : {},
      ).init();
      w.live = w.slate.v2;
      await w.slate.loadJSON(JSON.stringify({ ...doc, options: { ...doc.options, id } }));
      await w.live.whenBuilt?.();
      w.live.undoRedo.clear();
      w.live.undoRedo.forceSnapshot();
    },
    { room, doc, ws: RELAY_WS },
  );
  if (room) await page.waitForFunction(() => (window as any).live.collab.isCollabConnected(), undefined, { timeout: 20_000 });
  return { context, page, fetched };
}
const json = ({ page }: Client) => page.evaluate(() => JSON.parse((window as any).live.exportJSON()));
const fieldsIn = (doc: any) => Object.fromEntries(doc.nodes.map(({ options }: any) => [options.id, Object.fromEntries(FIELDS.filter((key) => options[key] !== undefined).map((key) => [key, options[key]]))]));
const said = async (client: Client) => fieldsIn(await json(client));
/** A plan as a page applies one: it waits for the design part first. */
const plan = ({ page }: Client, ...operations: any[]) =>
  page.evaluate(async (operations) => {
    const w = window as any;
    const { applySlateOperations } = await import(/* @vite-ignore */ "/src/core/SlateOperations.ts" as string);
    const { designReady } = await import(/* @vite-ignore */ "/src/design/planKeys.ts" as string);
    await designReady({ operations });
    await applySlateOperations(w.live, { message: "Done.", operations }, { userMessage: "change it" }).applied;
    w.live.undoRedo.forceSnapshot();
  }, operations);
const step = ({ page }: Client, which: "undo" | "redo") => page.evaluate((which) => (window as any).live.undoRedo[which](), which);
const change = (id: string, changes: any) => ({ kind: "update_nodes", target: { ids: [id] }, changes });

test("every field of every fixture is there after a load, a save and a reload in a browser", async ({ browser }) => {
  test.setTimeout(120_000);
  for (const { id, slate } of designFixtures()) {
    const first = await open(browser, slate);
    const saved = await json(first);
    expect(fieldsIn(saved), id).toEqual(fieldsIn(slate));
    await first.context.close();
    const again = await open(browser, saved);
    expect(await said(again), id).toEqual(fieldsIn(slate));
    await again.context.close();
  }
});

test("a slate with no page fetches none of the design part, and draws a page's slate only after it asks", async ({ browser }) => {
  const without = await open(browser, plain);
  await without.page.evaluate(() => { const { live } = window as any; live.nodes.one("a").setText("typed"); live.undoRedo.forceSnapshot(); });
  await without.page.waitForTimeout(1500);
  expect(without.fetched.filter((path) => !/\/(link|planKeys)\.ts$/.test(path))).toEqual([]);
  await plan(without, change("a", { design: { part: "Vase" } }));
  expect(without.fetched).toContain("/src/design/index.ts");
  await without.context.close();
  const withOne = await open(browser, designFixtures()[0].slate);
  await expect.poll(() => withOne.fetched).toContain("/src/design/index.ts");
  await withOne.context.close();
});

test("two people: a page and its parts arrive, go with an undo, come back with a redo, and are there for a newcomer", async ({ browser }) => {
  test.setTimeout(90_000);
  await needsRelay();
  const room = `design-${Math.random().toString(36).slice(2)}`;
  const clients = [await open(browser, plain, room), await open(browser, plain, room)];
  const [a, b] = clients;
  // (where the words broke is written with each edit: tests/e2e/design-content.spec.ts)
  const fields = async (client: Client) => Object.fromEntries(Object.entries(await said(client)).map(([id, { textSet: _, ...rest }]: any) => [id, rest]));
  const all = async (want: any) => { for (const each of clients) await expect.poll(() => fields(each)).toEqual(want); };
  try {
    await all({ a: {}, b: {} });
    const crop = { x: 0.1, y: 0.2, w: 0.5, h: 0.5, rotate: 12, flipX: true };
    await plan(a,
      change("a", { page: { unit: "in", w: 4, h: 3, margin: 0.25, name: "Cover", index: 1.5, set: "b" } }),
      change("b", { page: { set: { purpose: "Posts" }, look: { name: "Day", tokens: { paper: "#fffaf0", ink: "#223344" } } }, design: { page: "a", part: "Vase", slot: "picture", crop, fit: "shrink", wears: { fill: "paper" } } }),
    );
    const made = {
      a: { page: { v: 1, unit: "in", w: 4, h: 3, margin: 0.25 }, pageName: "Cover", pageIndex: 1.5, pageSet: "b" },
      b: { set: { v: 1, purpose: "Posts" }, look: { v: 1, name: "Day", tokens: { paper: "#fffaf0", ink: "#223344" } }, pageId: "a", partName: "Vase", slot: "picture", imageCrop: crop, textFit: "shrink", styleRefs: { fill: "paper" } },
    };
    await all(made);
    const drawn = async (client: Client) => { const { nodes } = await json(client); return nodes.map(({ options }: any) => [options.id, options.width, options.height, options.backgroundColor]); };
    for (const each of clients) expect(await drawn(each)).toEqual([["a", 384, 288, "#dbeafe"], ["b", 160, 100, "#fffaf0"]]);

    // Two people on one note: b's name for the part and a's slot both stand.
    await Promise.all([plan(a, change("b", { design: { slot: "logo" } })), plan(b, change("b", { design: { part: "Bowl" } }))]);
    const both = { ...made, b: { ...made.b, slot: "logo", partName: "Bowl" } };
    await all(both);
    // a takes back the slot, then the page: b's name for the part is b's.
    expect(await step(a, "undo")).toBe(true);
    await all({ ...made, b: { ...made.b, partName: "Bowl" } });
    expect(await step(a, "undo")).toBe(true);
    await all({ a: {}, b: { partName: "Bowl" } });
    expect(await step(a, "redo")).toBe(true);
    await all({ ...made, b: { ...made.b, partName: "Bowl" } });
    clients.push(await open(browser, plain, room));
    await all({ ...made, b: { ...made.b, partName: "Bowl" } });
  } finally {
    await Promise.all(clients.map(({ context }) => context.close()));
  }
});
