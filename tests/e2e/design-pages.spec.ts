// A page on the canvas (src/design/view.ts), used as a person uses it: notes dropped on and off it, the page moved, copied,
// deleted and resized in one undo step each, what its edge cuts on screen and in every export, guides with distances, its
// label, two people at once, and a finger.
import { test, expect, type Browser, type BrowserContext, type Page } from "@playwright/test";
import { needsRelay, RELAY_WS } from "./relay.shared";

const note = (id: string, x: number, y: number, width: number, height: number, more: any = {}) => ({
  options: { id, name: id, text: "", shape: "rectangle", vectorPath: "rectangle", xPos: x, yPos: y, width, height, backgroundColor: "#1d4ed8", borderWidth: 0, opacity: 1, ...more },
  relationships: { associations: [] },
});
const sheet = (id: string, x: number, y: number, w: number, h: number, more: any = {}) => note(id, x, y, w, h, { backgroundColor: "#ffffff", page: { v: 1, unit: "px", w, h, ...more.page }, pageName: id, ...(({ page, ...rest }) => rest)(more) });
/** A page with a panel, a locked note, one that crosses its edge; a note beside it; a second page. */
const slate = (...more: any[]) => ({
  options: { id: "SEED", name: "Pages", containerStyle: { backgroundColor: "#e5e7eb" }, viewPort: { snapToObjects: true } },
  nodes: [
    sheet("P", 100, 100, 300, 400, { page: { margin: 20 } }),
    note("panel", 130, 130, 240, 120, { pageId: "P", backgroundColor: "#16a34a" }),
    note("held", 130, 420, 60, 40, { pageId: "P", isLocked: true, backgroundColor: "#f59e0b" }),
    note("cross", 60, 300, 100, 60, { pageId: "P", backgroundColor: "#dc2626" }),
    note("loose", 480, 180, 80, 60),
    sheet("Q", 640, 100, 300, 400),
    ...more,
  ],
});

const view = async (page: Page, w = 1000, h = 700) => { await page.evaluate(([w, h]) => (window as any).live.canvas.viewbox(0, 0, w, h), [w, h]); await page.waitForTimeout(150); };
type Client = { context: BrowserContext; page: Page; errors: string[] };
async function open(browser: Browser, doc: any, { room, touch }: { room?: string; touch?: boolean } = {}): Promise<Client> {
  const context = await browser.newContext({ viewport: { width: 1000, height: 700 }, hasTouch: Boolean(touch) });
  const page = await context.newPage(), errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(
    async ({ room, doc, ws }) => {
      const w = window as any, container = document.createElement("div");
      container.id = "slateCanvas";
      container.style.cssText = "width:1000px;height:700px;position:fixed;left:0;top:0;z-index:9";
      document.body.prepend(container);
      const id = room ?? "alone";
      w.slate = await new w.Slatebox.slate(
        { container: "slateCanvas", id, allowCollaboration: Boolean(room), showBirdsEye: false, showZoom: false },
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
  await page.waitForFunction(() => (window as any).live.pages);
  if (room) await page.waitForFunction(() => (window as any).live.collab.isCollabConnected(), undefined, { timeout: 20_000 });
  // The fit that follows a load is over: from here one unit is one pixel, from the corner.
  await page.waitForTimeout(500);
  await view(page);
  return { context, page, errors };
}

/** Where every note is, and on which page. */
const notes = ({ page }: Client): Promise<Record<string, any>> =>
  page.evaluate(() => Object.fromEntries((window as any).live.nodes.allNodes.map(({ options: { id, x, y, width, height, pageId, page } }: any) => [id, { x: Math.round(x), y: Math.round(y), width, height, ...(pageId && { pageId }), ...(page && { page }) }])));
const order = ({ page }: Client): Promise<string[]> => page.evaluate(() => (window as any).live.nodes.allNodes.map(({ id }: any) => id));
const drawn = ({ page }: Client): Promise<string[]> => page.evaluate(() => Array.from(document.querySelectorAll("#slateCanvas svg > [data-node-id]"), (group) => group.getAttribute("data-node-id")!));
const undo = async ({ page }: Client) => { await page.waitForTimeout(700); await page.evaluate(() => (window as any).live.undoRedo.undo()); await page.waitForTimeout(500); };
/** Drag from one point of the slate to another (the view is one to one from 0, 0), in uneven steps. */
async function drag({ page }: Client, [x, y]: number[], [toX, toY]: number[], { hold = false } = {}) {
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.waitForTimeout(60);
  for (const f of [0.1, 0.25, 0.45, 0.7, 0.85, 0.93, 0.97, 1]) {
    await page.mouse.move(x + (toX - x) * f, y + (toY - y) * f);
    await page.waitForTimeout(25);
  }
  if (hold) return;
  await page.mouse.up();
  await page.waitForTimeout(250);
}
const select = async ({ page }: Client, ...ids: string[]) => { await page.evaluate((ids) => { const { live } = window as any; live.selectNodes(ids.map((id) => live.nodes.one(id)), false); }, ids); await page.waitForTimeout(80); };
const clear = async ({ page }: Client) => { await page.evaluate(() => (window as any).live.clearSelection()); await page.waitForTimeout(80); };

/** The colors at some points of a picture (a data address), drawn at `size`. */
const colors = (page: Page, url: string, size: [number, number], points: number[][]): Promise<number[][]> =>
  page.evaluate(async ({ url, size: [w, h], points }) => {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h }), context = canvas.getContext("2d")!;
    context.fillStyle = "#e5e7eb";
    context.fillRect(0, 0, w, h);
    context.drawImage(image, 0, 0, w, h);
    return points.map(([x, y]) => Array.from(context.getImageData(x, y, 1, 1).data.slice(0, 3)));
  }, { url, size, points });
const seen = async ({ page }: Client, ...points: number[][]) => {
  await page.mouse.move(990, 690);
  await page.waitForTimeout(80);
  return colors(page, `data:image/png;base64,${(await page.screenshot()).toString("base64")}`, [1000, 700], points);
};
/** The same, of an export framed to what the screen shows. */
const exported = async ({ page }: Client, how: any, ...points: number[][]) => {
  const url = await page.evaluate(async (how) => {
    const { exportSVGFile, exportPNG } = await import(/* @vite-ignore */ "/src/index.ts" as string);
    const { live } = window as any, frame = { x: 0, y: 0, width: 1000, height: 700 };
    if (how.png) return exportPNG(live, { frame, scale: 1 });
    const { svg } = await exportSVGFile(live, { frame, ...how });
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }, how);
  return colors(page, url.startsWith("data:") ? url : `data:image/png;base64,${url}`, [1000, 700], points);
};
const svg = ({ page }: Client, how: any = {}): Promise<string> => page.evaluate(async (how) => (await import(/* @vite-ignore */ "/src/index.ts" as string)).exportSVG((window as any).live, how), how);
const RED = [220, 38, 38], GRAY = [229, 231, 235];
const near = (color: number[], other: number[], by = 6) => color.every((each, index) => Math.abs(each - other[index]) <= by);

test("a note dropped on a page joins it and one dropped off it leaves, each with its undo", async ({ browser }) => {
  const client = await open(browser, slate());
  await drag(client, [520, 210], [330, 330]);
  expect((await notes(client)).loose.pageId).toBe("P");
  expect((await order(client)).indexOf("loose")).toBeGreaterThan((await order(client)).indexOf("cross"));
  await undo(client);
  expect((await notes(client)).loose).toMatchObject({ x: 480, y: 180 });
  expect((await notes(client)).loose.pageId).toBeUndefined();
  await drag(client, [250, 190], [560, 600]);
  expect((await notes(client)).panel.pageId).toBeUndefined();
  await undo(client);
  expect((await notes(client)).panel).toMatchObject({ x: 130, y: 130, pageId: "P" });
  // From one page straight to another.
  await drag(client, [250, 190], [790, 300]);
  expect((await notes(client)).panel.pageId).toBe("Q");
  expect(client.errors).toEqual([]);
  await client.context.close();
});

test("a page moves with its notes, a locked one too, and stays put until it is picked; one undo brings all back", async ({ browser }) => {
  const client = await open(browser, slate()), before = await notes(client);
  // Not picked: a drag on it moves nothing.
  await drag(client, [300, 460], [340, 500]);
  expect((await notes(client)).P).toMatchObject({ x: 100, y: 100 });
  await clear(client);
  await view(client.page);
  // Its label picks it and drags it in one go.
  await drag(client, [112, 88], [152, 141]);
  const after = await notes(client), dx = after.P.x - 100, dy = after.P.y - 100;
  expect(Math.abs(dx - 40) + Math.abs(dy - 53)).toBeLessThan(14);
  for (const id of ["panel", "held", "cross"]) expect(after[id], id).toMatchObject({ x: before[id].x + dx, y: before[id].y + dy, pageId: "P" });
  expect(after.loose).toEqual(before.loose);
  await undo(client);
  expect(await notes(client)).toEqual(before);
  expect(client.errors).toEqual([]);
  await client.context.close();
});

test("arrow keys, copy and delete take a page's notes along, each one step", async ({ browser }) => {
  const client = await open(browser, slate()), before = await notes(client), { page } = client;
  await select(client, "P");
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(300);
  const nudged = await notes(client), by = nudged.P.x - 100;
  expect(by).toBeGreaterThan(0);
  expect([nudged.panel.x, nudged.held.x, nudged.cross.x]).toEqual([130 + by, 130 + by, 60 + by]);
  await undo(client);
  expect(await notes(client)).toEqual(before);

  await select(client, "P");
  await page.keyboard.press("ControlOrMeta+d");
  await page.waitForTimeout(500);
  const all = await notes(client), made = Object.keys(all).filter((id) => !before[id]), copy = made.find((id) => all[id].page)!;
  expect(made).toHaveLength(4);
  expect(made.filter((id) => id !== copy).map((id) => all[id].pageId)).toEqual([copy, copy, copy]);
  // Clear of both pages, its notes where they are on the first.
  expect(all[copy].x).toBeGreaterThan(940);
  expect(made.filter((id) => id !== copy).map((id) => all[id].x - all[copy].x).sort((a, b) => a - b)).toEqual([-40, 30, 30]);
  await undo(client);
  expect(await notes(client)).toEqual(before);

  await select(client, "P");
  await page.keyboard.press("Delete");
  await page.waitForTimeout(400);
  expect(Object.keys(await notes(client)).sort()).toEqual(["Q", "loose"]);
  await undo(client);
  expect(await notes(client)).toEqual(before);
  expect(client.errors).toEqual([]);
  await client.context.close();
});

test("notes on a page keep the order they were stacked in, pressed, moved and dragged off and back", async ({ browser }) => {
  const client = await open(browser, slate(note("big", 110, 110, 280, 380, { pageId: "P", backgroundColor: "#a21caf" }), note("leaf", 300, 400, 40, 40, { pageId: "P" })));
  const was = await order(client);
  // "big" holds others; "cross" holds none and is under it but for a strip at the page's edge.
  for (const [x, y] of [[200, 200], [105, 330]]) {
    await client.page.mouse.click(x, y);
    await client.page.waitForTimeout(150);
    expect([await order(client), await drawn(client)], `${x}, ${y}`).toEqual([was, was]);
  }
  await drag(client, [320, 420], [340, 440]);
  expect([await order(client), await drawn(client)]).toEqual([was, was]);
  await clear(client);
  // Over the other page and back, in one drag: seen on top on its way, and in its place again after.
  await drag(client, [200, 200], [700, 200], { hold: true });
  expect((await drawn(client)).filter((id) => was.includes(id)).at(-1)).toBe("big");
  await client.page.mouse.move(205, 206);
  await client.page.waitForTimeout(40);
  await client.page.mouse.move(204, 206);
  await client.page.mouse.up();
  await client.page.waitForTimeout(250);
  expect((await notes(client)).big.pageId).toBe("P");
  expect([await order(client), await drawn(client)]).toEqual([was, was]);
  await client.context.close();
});

test("the page's edge cuts a note on screen and in every export, turned notes and turned pages too; picked, the rest shows faintly", async ({ browser }) => {
  const turned = [
    note("spun", 380, 150, 120, 30, { pageId: "P", backgroundColor: "#dc2626", rotate: { rotationAngle: 90 } }),
    sheet("R", 700, 120, 200, 200, { rotate: { rotationAngle: 45 } }),
    note("onR", 760, 60, 80, 120, { pageId: "R", backgroundColor: "#dc2626" }),
  ];
  const doc = slate(...turned);
  doc.nodes = doc.nodes.filter(({ options }) => options.id !== "Q" && options.id !== "loose");
  const client = await open(browser, doc);
  // Outside and inside of: the left edge under "cross"; the right edge at x 400, where spun is 425 to 455 (wholly past);
  // and the top corner of the turned page at (800, 79).
  const outside = [[80, 330], [775, 70]], inside = [[130, 330], [800, 120]];
  const check = async (colors: number[][], what: string) => {
    for (const [index, color] of colors.entries()) expect(near(color, index < outside.length ? GRAY : RED), `${what}: point ${index} is ${color}`).toBe(true);
  };
  await check(await seen(client, ...outside, ...inside), "on screen");
  for (const how of [{}, { mode: "portable" }, { mode: "designTools" }, { png: true }]) await check(await exported(client, how, ...outside, ...inside), JSON.stringify(how));
  // No longer touching its page, a note is whole: nothing vanishes.
  const [whole] = await seen(client, [440, 165]);
  expect(near(whole, RED), `spun is ${whole}`).toBe(true);

  await select(client, "cross");
  const [faint, solid] = await seen(client, [80, 330], [130, 330]);
  expect(near(faint, GRAY, 12) || near(faint, RED, 60), `the hidden part is ${faint}`).toBe(false);
  expect(near(solid, RED)).toBe(true);
  // The picture is of the slate, not of what is picked.
  for (const how of [{}, { mode: "portable" }, { png: true }]) await check(await exported(client, how, ...outside, ...inside), `picked, ${JSON.stringify(how)}`);
  // On its own, without its page, the note is whole.
  const alone = await svg(client, { nodes: ["cross"] });
  expect(alone).not.toContain("clip-path=\"url(#sb-page");
  await clear(client);
  await check(await seen(client, ...outside, ...inside), "after");
  expect(client.errors).toEqual([]);
  await client.context.close();
});

test("a cut follows a note as it is dragged, and goes when it is let go inside", async ({ browser }) => {
  const client = await open(browser, slate());
  const cut = () => client.page.evaluate(() => { const group = document.querySelector('#slateCanvas [data-node-id="cross"]')!; return [group.hasAttribute("clip-path"), group.hasAttribute("mask")]; });
  expect(await cut()).toEqual([true, false]);
  await drag(client, [130, 330], [150, 340], { hold: true });
  expect(await cut()).toEqual([false, true]);
  await client.page.mouse.move(230, 350);
  await client.page.waitForTimeout(30);
  await client.page.mouse.move(231, 350);
  await client.page.waitForTimeout(60);
  expect(await cut()).toEqual([false, false]);
  await client.page.mouse.up();
  await client.page.waitForTimeout(200);
  expect(await cut()).toEqual([false, false]);
  expect(await client.page.evaluate(() => document.querySelectorAll("#slateCanvas clipPath[id^='sb-page'], #slateCanvas mask[id^='sb-page']").length)).toBe(0);
  await client.context.close();
});

test("guides meet the margin and equal gaps, and say how far; no export has them or a page's label", async ({ browser }) => {
  const doc = slate(note("one", 130, 130, 60, 40, { pageId: "P" }), note("two", 310, 130, 60, 40, { pageId: "P" }));
  doc.nodes = doc.nodes.filter(({ options }) => options.id !== "panel");
  const client = await open(browser, doc), { page } = client;
  const distances = () => page.evaluate(() => Array.from(document.querySelectorAll("#slateCanvas [data-sb-distance]"), (each) => each.textContent));
  const settle = async (x: number, y: number) => { for (const by of [1.4, -0.6, 0]) { await page.mouse.move(x + by, y); await page.waitForTimeout(60); } };
  // Its left to 2 past the margin (x 120): it is held on the margin, 20 from the page's edge.
  await drag(client, [520, 210], [162, 215], { hold: true });
  await page.waitForTimeout(250);
  await settle(162, 215);
  expect((await notes(client)).loose.x).toBe(120);
  expect(await distances()).toContain("20");
  // Between "one" and "two" (190 to 310), 80 wide: held where 20 is left on each side.
  await settle(253, 150);
  expect((await notes(client)).loose.x).toBe(210);
  expect((await distances()).filter((each) => each === "20").length).toBeGreaterThanOrEqual(2);
  const during = await svg(client);
  expect(during).not.toMatch(/data-sb-distance|data-sb-guide|data-sb-page-label|>[^<]*300 × 400/);
  await page.mouse.up();
  await page.waitForTimeout(200);
  expect(await distances()).toEqual([]);
  expect(await page.evaluate(() => Array.from(document.querySelectorAll("#slateCanvas [data-sb-page-label] text"), (each) => each.textContent))).toEqual(["P · 300 × 400 px", "Q · 300 × 400 px"]);
  // The same size on screen at any zoom.
  const high = () => page.evaluate(() => document.querySelector("#slateCanvas [data-sb-page-label] text")!.getBoundingClientRect().height);
  const was = await high();
  await view(page, 2000, 1400);
  expect(Math.abs((await high()) - was)).toBeLessThan(2);
  await client.context.close();
});

test("resized by hand, a page's size is what it was drawn to, and its notes stay", async ({ browser }) => {
  const client = await open(browser, slate()), { page } = client;
  await select(client, "P");
  await page.waitForTimeout(200);
  await drag(client, [400, 500], [450, 541]);
  const { P, panel } = await notes(client);
  expect(P.width).toBeGreaterThan(330);
  expect([P.page.w, P.page.h]).toEqual([P.width, P.height]);
  expect(Number.isInteger(P.page.w) && Number.isInteger(P.page.h)).toBe(true);
  expect(panel).toMatchObject({ x: 130, y: 130, pageId: "P" });
  await undo(client);
  expect((await notes(client)).P).toMatchObject({ width: 300, height: 400, page: { w: 300, h: 400 } });
  // No knob to turn it and no dots to draw a line from it.
  await select(client, "P");
  expect(await page.evaluate(() => { const { live } = window as any, { canRotate, canConnect } = live.capabilitiesOf(live.nodes.one("P")); return [canRotate, canConnect]; })).toEqual([false, false]);
  await client.context.close();
});

test("two people: one moves the page while the other moves a note on it and drops one there; both end with the same slate", async ({ browser }) => {
  test.setTimeout(90_000);
  await needsRelay();
  const room = `pages-${Math.random().toString(36).slice(2)}`;
  const one = await open(browser, slate(), { room }), two = await open(browser, slate(), { room });
  await select(one, "P");
  await drag(one, [300, 460], [330, 480], { hold: true });
  await drag(two, [250, 190], [280, 300]);
  await drag(two, [520, 210], [330, 380]);
  const theirs = await notes(two);
  expect(theirs.loose.pageId).toBe("P");
  await one.page.waitForTimeout(700);
  await one.page.mouse.move(360, 500);
  await one.page.waitForTimeout(40);
  await one.page.mouse.move(361, 501);
  await one.page.waitForTimeout(40);
  await one.page.mouse.up();
  await one.page.waitForTimeout(1500);
  const [a, b] = [await notes(one), await notes(two)];
  expect(a).toEqual(b);
  // The page went; the note the other one moved and the one they put on it went with it from where they left them.
  const dx = a.P.x - 100, dy = a.P.y - 100;
  expect(dx).toBeGreaterThan(20);
  expect(a.panel).toMatchObject({ x: theirs.panel.x + dx, y: theirs.panel.y + dy, pageId: "P" });
  expect(a.loose).toMatchObject({ x: theirs.loose.x + dx, y: theirs.loose.y + dy, pageId: "P" });
  expect([...one.errors, ...two.errors]).toEqual([]);
  await one.context.close();
  await two.context.close();
});

test("a finger drops a note on a page and moves a page by its label", async ({ browser, browserName }) => {
  test.skip(browserName !== "chromium", "only Chromium takes touches from a test (Input.dispatchTouchEvent)");
  const client = await open(browser, slate(), { touch: true }), session = await client.context.newCDPSession(client.page);
  const touch = async ([x, y]: number[], [toX, toY]: number[]) => {
    const send = (type: string, points: any[]) => session.send("Input.dispatchTouchEvent", { type: type as any, touchPoints: points });
    await send("touchStart", [{ x, y }]);
    await client.page.waitForTimeout(60);
    for (const f of [0.1, 0.3, 0.6, 0.8, 0.95, 1]) { await send("touchMove", [{ x: x + (toX - x) * f, y: y + (toY - y) * f }]); await client.page.waitForTimeout(30); }
    await send("touchEnd", []);
    await client.page.waitForTimeout(400);
  };
  await touch([520, 210], [330, 330]);
  expect((await notes(client)).loose.pageId).toBe("P");
  const before = await notes(client);
  await clear(client);
  await touch([115, 88], [155, 128]);
  const after = await notes(client), dx = after.P.x - 100;
  expect(dx).toBeGreaterThan(20);
  expect(after.loose.x - before.loose.x).toBe(dx);
  expect(after.held.x - before.held.x).toBe(dx);
  expect(client.errors).toEqual([]);
  await client.context.close();
});

test("a picture taken as soon as a slate has loaded is cut at the page's edge too", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1000, height: 700 } }), page = await context.newPage();
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  const [early, file] = await page.evaluate(async (doc) => {
    const w = window as any, container = Object.assign(document.createElement("div"), { id: "slateCanvas" });
    container.style.cssText = "width:1000px;height:700px";
    document.body.prepend(container);
    const slate = await new w.Slatebox.slate({ container: "slateCanvas", id: "alone", allowCollaboration: false }, {}).init();
    await slate.loadJSON(JSON.stringify(doc));
    const early = Boolean(slate.v2.pages);
    const { exportSVGFile } = await import(/* @vite-ignore */ "/src/index.ts" as string);
    return [early, (await exportSVGFile(slate.v2, {})).svg];
  }, slate());
  expect(file).toMatch(/clip-path="url\(#sb-page/);
  // The page's code was still on its way when the picture was asked for, or this proves nothing.
  expect(early).toBe(false);
  await context.close();
});
