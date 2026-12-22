import { expect, test, type Browser } from "@playwright/test";
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { needsRelay, RELAY_WS } from "./relay.shared";

// A full copy of the slate (onSlateReplaced: an undo, a redo, a style) may name slate fields it does not carry, in
// data.leftOut. Each page in the room keeps its own value of those, so its next save stores what it had; a copy that
// names none behaves as before. Through the relay, with a page on this engine, one that joins after the copy, and one
// on the engine as committed in dist/ (the one before this change), in the same room. Nobody sends leftOut yet: the
// copy here is made by hand. Once dist/ is rebuilt with this change, its page is this engine too and keeps its own.

test.beforeEach(async () => { await needsRelay(RELAY_WS) });

const FIELDS = ["styleOriginal", "ai", "templatePrompt"];
const stored = {
  options: {
    name: "Plan",
    styleOriginal: { options: { name: "Plan" }, nodes: [{ options: { id: "first", text: "first" }, relationships: { associations: [] } }] },
    ai: { documents: [{ name: "notes.txt" }] },
    templatePrompt: "a plan for the week",
  },
  nodes: [{ options: { id: "a", text: "a", xPos: 100, yPos: 100, width: 140, height: 80 }, relationships: { associations: [], isLocked: false } }],
};

/** One person on the slate, on this engine (src) or on the one committed in dist/. */
async function join(browser: Browser, room: string, engine: "src" | "dist") {
  const context = await browser.newContext({ viewport: { width: 900, height: 600 } });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  const said: string[] = [];
  page.on("console", (m) => { if (m.type() !== "debug") said.push(`${m.type()}: ${m.text()}`.slice(0, 200)); });
  await page.goto(engine === "dist" ? "/tests/e2e/dist-engine.html" : "/test.html");
  await page.waitForFunction(() => (window as any).Slatebox?.slate);
  await page.evaluate(async ({ room, relay, json }) => {
    const host = document.createElement("div");
    host.id = "slateCanvas";
    host.style.cssText = "width:900px;height:600px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(host);
    const w = window as any;
    const facade = await new w.Slatebox.slate(
      { container: "slateCanvas", id: room, allowCollaboration: true },
      { onInitCollaboration: async () => ({ websocketUrl: relay, websocketParams: {}, userName: "x", color: "#3366ff" }) },
    ).init();
    w.facade = facade;
    w.slate = facade.v2;
    await facade.loadJSON(json);
  }, { room, relay: RELAY_WS, json: JSON.stringify(stored) });
  try {
    await page.waitForFunction(() => (window as any).slate.collab.isCollabConnected(), undefined, { timeout: 20000 });
  } catch (error) {
    const state = await page.evaluate(() => ({ slate: Boolean((window as any).slate), url: location.href })).catch((e) => String(e));
    throw new Error(`${engine} page never joined the room: ${JSON.stringify(state)}\n${said.slice(-25).join("\n")}\n${errors.join("\n")}`);
  }
  await page.waitForTimeout(400);
  return { context, page, errors };
}

/** The slate fields a page holds, and the ones its save would store. */
const fields = (page: import("@playwright/test").Page) =>
  page.evaluate((names) => {
    const w = window as any;
    const saved = JSON.parse(w.facade.exportJSON()).options;
    const pick = (o: any) => Object.fromEntries(names.map((k: string) => [k, o[k] ?? null]));
    return { name: w.slate.options.name, held: pick(w.slate.options), saved: pick(saved) };
  }, FIELDS);

/** Someone's full copy of the slate, sent to the room: renamed, without the three fields, naming them or not. */
const sendCopy = (page: import("@playwright/test").Page, name: string, leftOut: string[] | null) =>
  page.evaluate(({ name, leftOut, names }) => {
    const w = window as any;
    const copy = JSON.parse(w.facade.exportJSON());
    for (const k of names) delete copy.options[k];
    copy.options.name = name;
    w.slate.broadcast("onSlateReplaced", leftOut ? { snapshot: JSON.stringify(copy), leftOut } : { snapshot: JSON.stringify(copy) });
  }, { name, leftOut, names: FIELDS });

/** Whether the engine committed in dist/ already has this change (dist/ rebuilt after it). */
const dist = resolve(__dirname, "../../dist");
const distKeeps = readdirSync(dist).some((file) => file.endsWith(".mjs") && readFileSync(resolve(dist, file), "utf8").includes("leftOut"));
const own = { styleOriginal: stored.options.styleOriginal, ai: stored.options.ai, templatePrompt: stored.options.templatePrompt };

test("a full copy that names the fields it leaves out: every page keeps its own, saved too; one that names none acts as before", async ({ browser }) => {
  const room = `replaced-left-out-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const sender = await join(browser, room, "src");
  const other = await join(browser, room, "src");
  const older = await join(browser, room, "dist");
  for (const p of [sender, other, older]) expect((await fields(p.page)).held).toEqual(own);

  await sendCopy(sender.page, "Undone", FIELDS);
  await expect.poll(async () => (await fields(other.page)).name).toBe("Undone");
  await expect.poll(async () => (await fields(older.page)).name).toBe("Undone");
  const now = await fields(other.page);
  expect(now.held).toEqual(own);
  expect(now.saved).toEqual(own);

  // The engine before this change applies the copy as a whole: its style original goes (why the sending side waits
  // for every page to have this change); the two others it merges, so they stay. A dist/ rebuilt with it keeps all three.
  expect((await fields(older.page)).held).toEqual(distKeeps ? own : { ...own, styleOriginal: null });

  // Someone who joins after the copy loads the stored slate, then the room's copy over it: keeps the stored fields.
  const late = await join(browser, room, "src");
  await expect.poll(async () => (await fields(late.page)).name).toBe("Undone");
  expect((await fields(late.page)).held).toEqual(own);
  expect((await fields(late.page)).saved).toEqual(own);

  // A copy that names nothing left out acts as it always has: a page without the style original in it has none.
  await sendCopy(sender.page, "Redone", null);
  for (const p of [other, late]) {
    await expect.poll(async () => (await fields(p.page)).name).toBe("Redone");
    expect((await fields(p.page)).held).toEqual({ ...own, styleOriginal: null });
  }

  for (const p of [sender, other, older, late]) {
    expect(p.errors).toEqual([]);
    await p.context.close();
  }
});
