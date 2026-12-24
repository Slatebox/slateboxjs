// Pages, pictures and words of a design together, and what could break them: people editing two pages at random and taking
// their own steps back, an engine from before pages, notes turned over a page's edge, an export against the screen, frames
// and locks round a page, 3D fields on the same notes, words without a space, a font or a picture that never comes, and
// values no person would write, which come from files and agents.
import { readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { test, expect, type Browser, type BrowserContext, type Page } from "@playwright/test";
import { needsRelay, RELAY_WS } from "./relay.shared";

const OLDER = process.env.SLATEBOX_OLDER_DIST;
type Client = { context: BrowserContext; page: Page; errors: string[] };

const note = (id: string, x: number, y: number, width: number, height: number, more: any = {}) => ({
  options: { id, name: id, text: "", shape: "rectangle", vectorPath: "rectangle", xPos: x, yPos: y, width, height, backgroundColor: "#1d4ed8", borderWidth: 0, opacity: 1, fontColor: "#111111", foregroundColor: "#111111", fontFamily: "Arial", fontSize: 24, textXAlign: "middle", textYAlign: "middle", ...more },
  relationships: { associations: [] },
});
const sheet = (id: string, x: number, y: number, w: number, h: number, { page, ...more }: any = {}) => note(id, x, y, w, h, { backgroundColor: "#ffffff", page: { v: 1, unit: "px", w, h, ...page }, pageName: id, ...more });
const doc = (...nodes: any[]) => ({ options: { id: "SEED", name: "Join", containerStyle: { backgroundColor: "#e5e7eb" } }, nodes });
/** Two pages, each with a panel, words that fit two ways, a note over its edge; a note on none. */
const two = (...more: any[]) => doc(
  sheet("P", 60, 60, 300, 400, { page: { margin: 20 } }),
  note("p1", 80, 90, 240, 100, { pageId: "P", backgroundColor: "#bbf7d0" }),
  note("p2", 90, 210, 200, 60, { pageId: "P", backgroundColor: "#fde68a", text: "Words that shrink to fit their box", textFit: "shrink" }),
  note("p3", 30, 330, 90, 50, { pageId: "P", backgroundColor: "#fecaca" }),
  sheet("Q", 560, 60, 300, 400),
  note("q1", 580, 90, 240, 100, { pageId: "Q", backgroundColor: "#bfdbfe", text: "Grows", textFit: "grow" }),
  note("q2", 590, 210, 200, 60, { pageId: "Q", backgroundColor: "#ddd6fe" }),
  note("q3", 820, 330, 90, 50, { pageId: "Q", backgroundColor: "#fbcfe8" }),
  note("loose", 420, 520, 80, 60),
  ...more,
);

async function open(browser: Browser, json: any, { room, older = false, readOnly = false, css }: { room?: string; older?: boolean; readOnly?: boolean; css?: string } = {}): Promise<Client> {
  const context = await browser.newContext({ viewport: { width: 1000, height: 700 }, deviceScaleFactor: 1 });
  const page = await context.newPage(), errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  if (older) {
    const script = (body: string) => ({ contentType: "text/javascript", body });
    await page.route("**/src/index.ts*", (route) => route.fulfill(script(`import * as older from "/older/slateboxjs.mjs"; window.Slatebox = older.Slatebox; export default older.default;`)));
    await page.route("**/older/**", (route) => route.fulfill(script(readFileSync(join(OLDER!, basename(new URL(route.request().url()).pathname)), "utf8").replace(/"(yjs|y-websocket)"/g, '"/@id/$1"'))));
  }
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  if (css) await page.addStyleTag({ content: css });
  await page.evaluate(
    async ({ room, json, ws, readOnly }) => {
      const w = window as any, container = document.createElement("div");
      container.id = "slateCanvas";
      container.style.cssText = "width:1000px;height:700px;position:fixed;left:0;top:0;z-index:9";
      document.body.prepend(container);
      const id = room ?? "alone";
      w.sent = [];
      w.slate = await new w.Slatebox.slate(
        { container: "slateCanvas", id, allowCollaboration: Boolean(room), showBirdsEye: false, showZoom: false },
        { ...(room && { onInitCollaboration: async () => ({ websocketUrl: ws, websocketParams: {}, userName: "P", color: "#3366ff" }) }), onSlateChanged: (pkg: any) => void w.sent.push(JSON.parse(JSON.stringify(pkg))), isReadOnly: () => readOnly },
      ).init();
      w.live = w.slate.v2;
      await w.slate.loadJSON(JSON.stringify({ ...json, options: { ...json.options, id } }));
      await w.live.whenBuilt?.();
      await w.live.pagesReady;
      w.live.undoRedo.clear();
      w.live.undoRedo.forceSnapshot();
      w.sent.length = 0;
    },
    { room, json, ws: RELAY_WS, readOnly },
  );
  if (room) await page.waitForFunction(() => (window as any).live.collab.isCollabConnected(), undefined, { timeout: 20_000 });
  await page.waitForTimeout(600);
  await page.evaluate(() => (window as any).live.canvas.viewbox(0, 0, 1000, 700));
  await page.waitForTimeout(150);
  return { context, page, errors };
}
const reopened = async (browser: Browser, client: Client) => open(browser, await saved(client));
const saved = ({ page }: Client) => page.evaluate(() => JSON.parse((window as any).live.exportJSON()));
/** What a slate says of its notes, in the order they are stacked in. `textSet` is where words broke, which an edit writes after it. */
const said = ({ page }: Client, all = false): Promise<any[]> =>
  page.evaluate((all) => (window as any).live.nodes.allNodes.map(({ options: o }: any) => {
    const keys = ["id", "x", "y", "width", "height", "page", "pageId", "pageName", "groupId", "text", "textFit", "imageCrop", "solidKind", "solidThickness", ...(all ? ["textSet"] : [])];
    return JSON.parse(JSON.stringify(Object.fromEntries(keys.map((key) => [key, typeof o[key] === "number" ? Math.round(o[key] * 10) / 10 : o[key]]))));
  }), all);
const by = (list: any[]): Record<string, any> => Object.fromEntries(list.map((each) => [each.id, each]));
const step = async ({ page }: Client, which: "undo" | "redo") => { const did = await page.evaluate(async (which) => { const { live } = window as any, did = live.undoRedo[which](); await live.undoRedo.whenRestored?.(); await live.whenBuilt?.(); return did; }, which); await page.waitForTimeout(180); return did; };
const select = async ({ page }: Client, ...ids: string[]) => { await page.evaluate((ids) => { const { live } = window as any; live.selectNodes(ids.map((id) => live.nodes.one(id)), false); }, ids); await page.waitForTimeout(60); };
const clear = async ({ page }: Client) => { await page.evaluate(() => (window as any).live.clearSelection()); await page.waitForTimeout(60); };
async function drag({ page }: Client, [x, y]: number[], [toX, toY]: number[]) {
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.waitForTimeout(40);
  for (const f of [0.1, 0.35, 0.7, 0.9, 1]) { await page.mouse.move(x + (toX - x) * f, y + (toY - y) * f); await page.waitForTimeout(18); }
  await page.mouse.up();
  await page.waitForTimeout(120);
}
/** Apply a plan as an agent's is applied. */
const plan = ({ page }: Client, ...operations: any[]) =>
  page.evaluate(async (operations) => {
    const { applySlateOperations, designReady } = await import(/* @vite-ignore */ "/src/core/SlateOperations.ts" as string), { live } = window as any, plan = { message: "Done.", operations };
    await designReady(plan);
    try {
      const { applied, report } = applySlateOperations(live, plan, { userMessage: "change it" });
      await applied;
      return { ok: true, report: JSON.parse(JSON.stringify(report ?? null)) };
    } catch (error: any) {
      return { ok: false, error: `${error.message}` };
    }
  }, operations);

/** What must be true of a drawn slate whatever was done to it: worked out here on its own, from where the notes are. */
const faults = ({ page }: Client): Promise<string[]> =>
  page.evaluate(() => {
    const { live } = window as any, found: string[] = [], canvas = document.querySelector("#slateCanvas svg[data-sb-ids]") ?? document.querySelector("#slateCanvas svg")!, notes: any[] = live.nodes.allNodes;
    const corners = (o: any) => { const a = ((o.rotate?.rotationAngle ?? 0) * Math.PI) / 180, cx = o.x + o.width / 2, cy = o.y + o.height / 2; return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => { const x = (i * o.width) / 2, y = (j * o.height) / 2; return [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]; }); };
    const selected = new Set(live.getSelectedNodes());
    for (const node of notes) {
      const { options: o } = node, group = node.svgGroup?.node as Element | undefined;
      for (const key of ["x", "y", "width", "height"]) if (!Number.isFinite(o[key])) found.push(`${o.id}.${key} is ${o[key]}`);
      if (!group?.isConnected) { found.push(`${o.id} is not drawn`); continue; }
      if (/NaN|undefined|Infinity/.test(group.getAttribute("transform") ?? "")) found.push(`${o.id} is drawn at ${group.getAttribute("transform")}`);
      const page = live.nodes.one(o.pageId), cut = group.getAttribute("clip-path") ?? group.getAttribute("mask");
      if (!o.pageId || !page?.options.page || o.page) { if (cut) found.push(`${o.id} is on no page and is cut`); continue; }
      if (page.options.rotate?.rotationAngle) continue;
      const p = page.options, at = corners(o), xs = at.map(([x]) => x), ys = at.map(([, y]) => y);
      const within = Math.min(...xs) >= p.x - 0.1 && Math.max(...xs) <= p.x + p.width + 0.1 && Math.min(...ys) >= p.y - 0.1 && Math.max(...ys) <= p.y + p.height + 0.1;
      const apart = !(o.rotate?.rotationAngle) && (Math.max(...xs) < p.x || Math.min(...xs) > p.x + p.width || Math.max(...ys) < p.y || Math.min(...ys) > p.y + p.height);
      if ((within || apart) && cut) found.push(`${o.id} is cut and need not be`);
      if (!within && !apart && !o.rotate?.rotationAngle && !cut) found.push(`${o.id} hangs over ${p.id} and is not cut`);
      if (cut && !canvas.ownerDocument.getElementById(cut.replace(/^url\(["']?#|["']?\)$/g, ""))) found.push(`${o.id} is cut by nothing: ${cut}`);
      if (group.hasAttribute("mask") && !selected.has(node)) found.push(`${o.id} is faint and not picked`);
    }
    // (a note on no page that was dragged is drawn in front until a reload: an older fault of the canvas, not looked for here)
    const ours = (node: any) => node && (node.options.page || node.options.pageId);
    const drawn = Array.from(document.querySelectorAll("#slateCanvas svg > [data-node-id]"), (each) => live.nodes.one(each.getAttribute("data-node-id"))).filter(ours).map(({ id }) => id).join(), listed = notes.filter(ours).map(({ id }) => id).join();
    if (drawn !== listed && !selected.size) found.push(`drawn ${drawn}, listed ${listed}`);
    for (const page of notes.filter(({ options }) => options.page)) {
      const at = notes.indexOf(page), under = notes.filter((each, i) => i < at && each.options.pageId === page.id && !each.options.page).map(({ id }) => id);
      if (under.length) found.push(`${under} behind ${page.id}`);
      if (Math.abs(page.options.width - page.options.page.w) > 0.01 && page.options.page.unit === "px") found.push(`${page.id} is ${page.options.width} wide and says ${page.options.page.w}`);
    }
    const ids = Array.from(document.querySelectorAll("#slateCanvas [id^='sb-page-']"), ({ id }) => id);
    if (new Set(ids).size !== ids.length) found.push("two cuts with one name");
    for (const id of ids) if (!document.querySelector(`#slateCanvas [clip-path*="${id}"], #slateCanvas [mask*="${id}"]`)) found.push(`a cut nothing uses: ${id}`);
    return found;
  });
const sound = async (client: Client, about: string) => { expect(await faults(client), about).toEqual([]); expect(client.errors, about).toEqual([]); };

const dice = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/** One thing a person or their agent does to these notes, drawn from the dice; each is one step of theirs. `own` decides which notes are theirs. */
async function act(client: Client, roll: () => number, own: (id: string) => boolean): Promise<string> {
  const { page } = client, pick = <T>(list: T[]) => list[Math.floor(roll() * list.length)], all = (await said(client)).filter(({ id }) => own(id)), parts = all.filter((each) => !each.page), pages = all.filter((each) => each.page);
  const kind = pick(["drag", "drag", "page", "nudge", "copy", "delete", "words", "plan", "resize", "order"]);
  const some = pick(parts), sheet = pick(pages), far = () => Math.round((roll() - 0.5) * 160);
  await clear(client);
  if (kind === "page" && sheet) {
    await select(client, sheet.id);
    await page.keyboard.press(pick(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]));
    await page.waitForTimeout(320);
  } else if (kind === "copy" && all.length < 14) {
    const one = roll() < 0.3 && sheet ? sheet : some;
    if (!one) return "nothing";
    await select(client, one.id);
    await page.keyboard.press("ControlOrMeta+d");
    await page.waitForTimeout(400);
  } else if (!some) return "nothing";
  else if (kind === "drag") {
    const x = some.x + some.width / 2, y = some.y + some.height / 2, top = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest("[data-node-id]")?.getAttribute("data-node-id"), [x, y]);
    if (top !== some.id) return "nothing";
    await drag(client, [x, y], [Math.max(5, Math.min(990, x + far())), Math.max(5, Math.min(690, y + far()))]);
  } else if (kind === "nudge") {
    await select(client, some.id);
    await page.keyboard.press("Shift+ArrowRight");
    await page.waitForTimeout(320);
  } else if (kind === "delete" && parts.length > 2) {
    await select(client, some.id);
    await page.keyboard.press("Delete");
    await page.waitForTimeout(100);
  } else if (kind === "words") await plan(client, { kind: "update_nodes", target: { ids: [some.id] }, changes: { text: `Some ${"more ".repeat(Math.floor(roll() * 6))}words` } });
  else if (kind === "plan" && sheet) await plan(client, { kind: "update_nodes", target: { ids: [sheet.id] }, changes: { x: sheet.x + far() / 4, y: sheet.y + far() / 4 } });
  else if (kind === "resize") await plan(client, { kind: "update_nodes", target: { ids: [some.id] }, changes: { width: Math.round(60 + roll() * 200), height: Math.round(40 + roll() * 100) } });
  else if (kind === "order") await plan(client, { kind: "update_nodes", target: { ids: [some.id] }, changes: { order: pick(["front", "back"]) } });
  // Each act is a step of its own.
  await clear(client);
  await page.evaluate(() => { const { undoRedo } = (window as any).live; if (undoRedo.hasPending()) undoRedo.forceSnapshot(); });
  return `${kind} ${kind === "page" ? sheet?.id : some?.id}`;
}

for (const seed of [11, 27, 58]) {
  test(`two pages edited at random, every step taken back and done again (${seed})`, async ({ browser }) => {
    test.setTimeout(150_000);
    const client = await open(browser, two()), roll = dice(seed), was = by(await said(client)), done: string[] = [];
    for (let i = 0; i < 22; i += 1) {
      done.push(await act(client, roll, () => true));
      await sound(client, done.join(", "));
    }
    await client.page.waitForTimeout(400);
    const end = await said(client);
    let steps = 0;
    while (steps < 60 && (await step(client, "undo"))) { steps += 1; await sound(client, `undo ${steps} of ${done.join(", ")}`); }
    expect(by(await said(client)), done.join(", ")).toEqual(was);
    for (let i = 0; i < steps; i += 1) await step(client, "redo");
    expect(by(await said(client)), done.join(", ")).toEqual(by(end));
    await sound(client, "redone");
    const again = await reopened(browser, client);
    expect(await said(again)).toEqual(await said(client));
    await sound(again, "reopened");
    await again.context.close();
    await client.context.close();
  });
}

for (const seed of [5, 91]) {
  test(`two people, a page each, at random: both see one slate, and an undo takes back only its own person's steps (${seed})`, async ({ browser }) => {
    test.setTimeout(180_000);
    await needsRelay();
    const room = `join-${seed}-${Math.random().toString(36).slice(2)}`, one = await open(browser, two(), { room }), other = await open(browser, two(), { room });
    const first = by(await said(one)), made = (await said(one)).map(({ id }) => id), roll = dice(seed), log: string[] = [];
    const mine = new Set(made.filter((id) => /^p|^P/.test(id))), theirs = new Set(made.filter((id) => /^q|^Q/.test(id)));
    /** What a person makes is theirs. */
    const turn = async (who: Client, ids: Set<string>, name: string) => {
      const before = new Set((await said(who)).map(({ id }) => id));
      log.push(`${name}: ${await act(who, roll, (id) => ids.has(id))}`);
      await who.page.waitForTimeout(150);
      for (const { id } of await said(who)) if (!before.has(id)) ids.add(id);
      await who.page.waitForTimeout(150);
    };
    for (let i = 0; i < 12; i += 1) await (roll() < 0.5 ? turn(one, mine, "one") : turn(other, theirs, "other"));
    await one.page.waitForTimeout(1200);
    expect(by(await said(one, true)), log.join(", ")).toEqual(by(await said(other, true)));
    await sound(one, log.join(", "));
    await sound(other, log.join(", "));
    const others = Object.fromEntries((await said(other)).filter(({ id }) => theirs.has(id)).map((each) => [each.id, each]));
    let steps = 0;
    while (steps < 40 && (await step(one, "undo"))) steps += 1;
    await one.page.waitForTimeout(1500);
    const [a, b] = [by(await said(one)), by(await said(other))];
    expect(a, log.join(", ")).toEqual(b);
    for (const [id, note] of Object.entries(a)) {
      if (theirs.has(id)) expect(note, `${id}, the other's, after ${log.join(", ")}`).toEqual(others[id]);
      else expect(note, `${id}, taken back, after ${log.join(", ")}`).toEqual(first[id]);
    }
    expect(Object.keys(a).filter((id) => mine.has(id)).sort()).toEqual(made.filter((id) => mine.has(id)).sort());
    await sound(one, "taken back");
    await sound(other, "taken back");
    await one.context.close();
    await other.context.close();
  });
}

test("one moves a page, another then moves a note on it: the first one's undo brings the page back and keeps the other's move", async ({ browser }) => {
  await needsRelay();
  const room = `join-${Math.random().toString(36).slice(2)}`, one = await open(browser, two(), { room }), other = await open(browser, two(), { room });
  await select(one, "P");
  await one.page.keyboard.press("Shift+ArrowDown");
  await one.page.waitForTimeout(900);
  await clear(one);
  const after = by(await said(other)), by1 = after.P.y - 60;
  expect(by1).toBeGreaterThan(0);
  await drag(other, [200, 100 + by1], [230, 300]);
  await other.page.waitForTimeout(900);
  const p1 = by(await said(other)).p1;
  await step(one, "undo");
  await one.page.waitForTimeout(1200);
  const [a, b] = [by(await said(one)), by(await said(other))];
  expect(a).toEqual(b);
  expect(a.P).toMatchObject({ x: 60, y: 60 });
  expect(a.p2).toMatchObject({ x: 90, y: 210 });
  expect(a.p1).toMatchObject({ x: p1.x, y: p1.y, pageId: "P" });
  await sound(one, "");
  await one.context.close();
  await other.context.close();
});

test("an engine from before pages draws one, edits on it, takes a step back, saves it: every field is there for the next one", async ({ browser }) => {
  test.skip(!OLDER, "needs SLATEBOX_OLDER_DIST, the dist/ of an engine from before pages");
  test.setTimeout(120_000);
  await needsRelay();
  const room = `join-${Math.random().toString(36).slice(2)}`, base = doc(note("loose", 420, 520, 80, 60)), one = await open(browser, base, { room }), older = await open(browser, base, { room, older: true });
  // The older one has a step to take back from before the page came.
  await drag(older, [460, 550], [500, 600]);
  await older.page.waitForTimeout(700);
  const ten = Array.from({ length: 10 }, (_, i) => ({ kind: "add_nodes", ids: [`n${i}`], count: 1, shape: "rectangle", text: `Note ${i}`, x: 80 + (i % 2) * 130, y: 80 + Math.floor(i / 2) * 70, width: 120, height: 60, style: { design: { page: "A", part: `Part ${i}`, fit: "shrink" } } }));
  const made = await plan(one, { kind: "add_nodes", ids: ["A"], count: 1, shape: "rectangle", x: 60, y: 60, style: { page: { unit: "px", w: 300, h: 400, margin: 20, name: "Cover" } } }, ...ten);
  expect(made).toMatchObject({ ok: true });
  await one.page.waitForTimeout(1500);
  const whole = by(await said(one));
  expect(whole.A.page).toMatchObject({ w: 300, h: 400 });
  expect(await older.page.evaluate(() => (window as any).live.nodes.allNodes.filter((node: any) => node.svgGroup?.node?.isConnected).length)).toBe(12);
  await step(older, "undo");
  await one.page.waitForTimeout(1500);
  const back = by(await said(one));
  expect(Object.keys(back).sort()).toEqual(Object.keys(whole).sort());
  for (const id of ["A", ...ten.map(({ ids }) => ids[0])]) expect(back[id], id).toEqual(whole[id]);
  // It edits a note on the page, and moves the page, which goes alone; the new one shows that, and can take the page back.
  await older.page.evaluate(() => { const { live } = window as any; const node = live.nodes.one("n0"); node.options.text = "Changed by the older one"; live.collab.invoke([{ type: "onNodeTextChanged", data: { id: "n0", text: "Changed by the older one" } }]); live.collab.send([{ type: "onNodeTextChanged", data: { id: "n0", text: "Changed by the older one" } }]); });
  await one.page.waitForTimeout(900);
  expect(by(await said(one)).n0).toMatchObject({ text: "Changed by the older one", pageId: "A", textFit: "shrink" });
  // The lines stored for the old words are not drawn for the new ones.
  expect(await one.page.evaluate(() => (window as any).live.nodes.one("n0").textElement.node.textContent.replace(/\s/g, ""))).toBe("Changedbytheolderone");
  await sound(one, "after the older one's edits");
  // What the older one saves, opened by the new one.
  const later = await reopened(browser, older), kept = by(await said(later));
  for (const id of ["A", ...ten.map(({ ids }) => ids[0])]) for (const key of ["page", "pageId", "textFit", "pageName"]) expect(kept[id][key], `${id}.${key}`).toEqual(whole[id][key]);
  await sound(later, "opened again");
  for (const { context } of [one, older, later]) await context.close();
});

/** How many of a picture's pixels differ from another's by more than a shade, in a hundred, leaving out a hair at each edge. */
const differ = (page: Page, one: string, other: string, threshold = 60): Promise<number> =>
  page.evaluate(async ({ one, other, threshold }) => {
    const read = async (url: string) => {
      const image = new Image();
      image.src = url;
      await image.decode();
      const canvas = Object.assign(document.createElement("canvas"), { width: 1000, height: 700 }), pen = canvas.getContext("2d")!;
      pen.fillStyle = "#e5e7eb";
      pen.fillRect(0, 0, 1000, 700);
      pen.drawImage(image, 0, 0, 1000, 700);
      return pen.getImageData(0, 0, 1000, 700).data;
    };
    const [a, b] = [await read(one), await read(other)];
    let count = 0;
    const off = (i: number, j: number) => Math.max(Math.abs(a[i] - b[j]), Math.abs(a[i + 1] - b[j + 1]), Math.abs(a[i + 2] - b[j + 2]));
    for (let y = 1; y < 699; y += 1) for (let x = 1; x < 999; x += 1) {
      // A pixel counts when none of the nine round it in the other picture is near it.
      const i = (y * 1000 + x) * 4;
      if (off(i, i) <= threshold) continue;
      let least = 255;
      for (let dy = -1; dy <= 1; dy += 1) for (let dx = -1; dx <= 1; dx += 1) least = Math.min(least, off(i, ((y + dy) * 1000 + x + dx) * 4));
      if (least > threshold) count += 1;
    }
    return (count / (1000 * 700)) * 100;
  }, { one, other, threshold });
const testPicture = (page: Page) => page.evaluate(() => {
  const canvas = Object.assign(document.createElement("canvas"), { width: 1200, height: 800 }), pen = canvas.getContext("2d")!;
  for (let i = 0; i < 12; i += 1) for (let j = 0; j < 8; j += 1) { pen.fillStyle = `hsl(${i * 30} 80% ${25 + j * 7}%)`; pen.fillRect(i * 100, j * 100, 100, 100); }
  return canvas.toDataURL("image/png");
});

test("an export is the screen: turned notes and pages, crops, words fitted, round notes, all over the edge", async ({ browser }) => {
  test.setTimeout(90_000);
  const maker = await open(browser, doc()), image = await testPicture(maker.page);
  await maker.context.close();
  const turned = (rotationAngle: number) => ({ rotate: { rotationAngle } }), photo = { image, imageOrigWidth: 1200, imageOrigHeight: 800, text: "" };
  const client = await open(browser, doc(
    sheet("P", 60, 60, 380, 480),
    note("a", 10, 90, 160, 90, { pageId: "P", ...turned(33), backgroundColor: "#dc2626" }),
    note("b", 340, 120, 190, 130, { pageId: "P", ...photo, imageCrop: { x: 0.2, y: 0.1, w: 0.475, h: 0.4875, rotate: 25, flipX: true }, ...turned(-20) }),
    note("c", 90, 470, 220, 120, { pageId: "P", shape: "ellipse", vectorPath: "ellipse", backgroundColor: "#16a34a", borderWidth: 6, borderColor: "#052e16" }),
    note("d", 100, 250, 260, 90, { pageId: "P", text: "These words are far too many for the size they ask for", textFit: "shrink", fontSize: 60, backgroundColor: "#fef3c7" }),
    note("e", 120, 370, 200, 70, { pageId: "P", text: "FILL", textFit: "fill", backgroundColor: "#e0e7ff", ...turned(8) }),
    sheet("Q", 560, 140, 300, 380, turned(15)),
    note("f", 520, 160, 200, 120, { pageId: "Q", backgroundColor: "#7c3aed", ...turned(15) }),
    note("g", 730, 420, 200, 120, { pageId: "Q", ...photo, imageCrop: { x: 0, y: 0, w: 0.8, h: 0.72 } }),
    note("h", 600, 300, 200, 80, { pageId: "Q", text: "Set on a turned page", fontSize: 30, backgroundColor: "#cffafe", ...turned(15) }),
  ));
  // Labels over the pages are for the person who edits and no export has them.
  await client.page.evaluate(() => document.querySelectorAll("[data-sb-page-label]").forEach((each) => each.remove()));
  await client.page.mouse.move(995, 695);
  await client.page.waitForTimeout(200);
  const screen = `data:image/png;base64,${(await client.page.screenshot()).toString("base64")}`;
  for (const how of ["png", "plain", "portable", "design-tools"]) {
    const url = await client.page.evaluate(async (how) => {
      const { exportSVGFile, exportPNG } = await import(/* @vite-ignore */ "/src/index.ts" as string), { live } = window as any, frame = { x: 0, y: 0, width: 1000, height: 700 };
      if (how === "png") { const png = await exportPNG(live, { frame, scale: 1 }); return png.startsWith("data:") ? png : `data:image/png;base64,${png}`; }
      return "data:image/svg+xml;charset=utf-8," + encodeURIComponent((await exportSVGFile(live, { frame, ...(how !== "plain" && { mode: how }) })).svg);
    }, how);
    expect(await differ(client.page, screen, url), how).toBeLessThan(0.25);
  }
  await sound(client, "");
  await client.context.close();
});

test("a frame round pages: it stays behind them, dropping or moving it takes nothing off a page, and a page dropped on it keeps its notes", async ({ browser }) => {
  const client = await open(browser, two(note("frame", 20, 20, 880, 480, { backgroundColor: "#fafafa" })));
  // Loaded in front, it goes behind when a move settles what frames what.
  await plan(client, { kind: "update_nodes", target: { ids: ["frame"] }, changes: { order: "back" } });
  const before = by(await said(client));
  await select(client, "frame");
  await client.page.keyboard.press("Shift+ArrowDown");
  await client.page.waitForTimeout(500);
  await clear(client);
  await drag(client, [480, 480], [490, 470]);
  const after = by(await said(client));
  for (const id of ["P", "p1", "p2", "p3", "Q", "q1", "q2", "q3"]) expect(after[id], id).toEqual(before[id]);
  expect(after.frame.pageId).toBeUndefined();
  await sound(client, "the frame moved");
  await select(client, "P");
  await drag(client, [200, 420], [240, 440]);
  const moved = by(await said(client));
  expect(moved.P.x).toBeGreaterThan(60);
  for (const id of ["p1", "p2", "p3"]) expect([moved[id].x - moved.P.x, moved[id].y - moved.P.y, moved[id].pageId], id).toEqual([before[id].x - 60, before[id].y - 60, "P"]);
  expect((await said(client))[0].id).toBe("frame");
  await clear(client);
  await sound(client, "a page moved in it");
  await client.context.close();
});

test("a locked page stays where it is and whole; notes on it still move, and one dropped there joins", async ({ browser }) => {
  const client = await open(browser, two());
  await plan(client, { kind: "update_nodes", target: { ids: ["P"] }, changes: { locked: true } });
  const before = by(await said(client));
  await select(client, "P");
  await drag(client, [200, 420], [260, 460]);
  await select(client, "P");
  await client.page.keyboard.press("Shift+ArrowDown");
  await client.page.waitForTimeout(400);
  await select(client, "P");
  await client.page.keyboard.press("Delete");
  await client.page.waitForTimeout(200);
  expect(by(await said(client))).toEqual(before);
  // An agent's move and delete leave it, and what is on it, too.
  await plan(client, { kind: "update_nodes", target: { ids: ["P"] }, changes: { x: 200 } });
  await plan(client, { kind: "delete_nodes", target: { ids: ["P"] } });
  expect(by(await said(client))).toEqual(before);
  await clear(client);
  await drag(client, [460, 550], [200, 300]);
  expect(by(await said(client)).loose.pageId).toBe("P");
  await drag(client, [100, 180], [120, 200]);
  expect(by(await said(client)).p1).toMatchObject({ x: 100, y: 110, pageId: "P" });
  await clear(client);
  await sound(client, "");
  await client.context.close();
});

test("a page's notes with 3D fields: they move, copy, undo and export with both kinds of field whole", async ({ browser }) => {
  const client = await open(browser, two());
  expect(await plan(client,
    { kind: "update_nodes", target: { ids: ["p1"] }, changes: { solid: { thickness: 12 } } },
    { kind: "update_nodes", target: { ids: ["p3"] }, changes: { solid: { kind: "cut" } } },
  )).toMatchObject({ ok: true });
  await client.page.waitForTimeout(500);
  const before = by(await said(client));
  expect([before.p1.solidThickness, before.p3.solidKind]).toEqual([12, "cut"]);
  await select(client, "P");
  await client.page.keyboard.press("ControlOrMeta+d");
  await client.page.waitForTimeout(600);
  const copied = await said(client), copy = copied.find(({ id, page }) => page && !before[id]), parts = copied.filter(({ pageId }) => pageId === copy.id);
  expect(parts.map(({ solidThickness, solidKind }) => solidThickness ?? solidKind ?? null)).toEqual([12, null, "cut"]);
  expect(copied.filter(({ page }) => page).every(({ solidKind }) => !solidKind)).toBe(true);
  await clear(client);
  await sound(client, "copied");
  await step(client, "undo");
  expect(by(await said(client))).toEqual(before);
  const again = await reopened(browser, client);
  expect(by(await said(again))).toEqual(before);
  await sound(again, "");
  for (const { context } of [client, again]) await context.close();
});

test("words with no space, and very many, are laid out in time, inside their box where they fit it", async ({ browser }) => {
  test.setTimeout(120_000);
  const long = "Donaudampfschifffahrtselektrizitätenhauptbetriebswerkbauunterbeamtengesellschaft", endless = "x".repeat(1200), many = "word after word ".repeat(100).trim(), emoji = "👩‍👩‍👧‍👦".repeat(60);
  const fits = ["grow", "shrink", "fill", "fixed"], texts = { long, endless, many, emoji };
  const started = Date.now();
  const client = await open(browser, doc(
    sheet("P", 20, 20, 940, 640),
    ...Object.entries(texts).flatMap(([name, text], row) => fits.map((textFit, column) => note(`${name}-${textFit}`, 40 + column * 225, 40 + row * 150, 200, 120, { pageId: "P", text, textFit, backgroundColor: "#ffffff", fontSize: 30 }))),
  ));
  expect(Date.now() - started).toBeLessThan(30_000);
  const boxes = await client.page.evaluate(() => Object.fromEntries((window as any).live.nodes.allNodes.filter(({ options }: any) => options.pageId).map((node: any) => {
    const words = node.textElement.node.getBoundingClientRect(), box = node.backgroundRect.node.getBoundingClientRect();
    return [node.id, { left: words.left - box.left, right: box.right - words.right, top: words.top - box.top, bottom: box.bottom - words.bottom, size: parseFloat(node.textElement.node.getAttribute("font-size")), text: node.textElement.node.textContent.replace(/\s/g, "").length }];
  })));
  for (const [name, text] of Object.entries(texts)) for (const fit of fits) {
    const box = boxes[`${name}-${fit}`];
    expect(box.text, `${name}-${fit} is all there`).toBe(text.replace(/\s/g, "").length);
    expect(box.size, `${name}-${fit}`).toBeGreaterThan(0);
  }
  // Words that shrink or fill are inside their box, or at the smallest size anyone should read, and then the check says so.
  const said = await client.page.evaluate(async () => { const { checkPage } = await import(/* @vite-ignore */ "/src/design/index.ts" as string), { measureWords } = await import(/* @vite-ignore */ "/src/design/content.ts" as string); return checkPage(JSON.parse((window as any).live.exportJSON()), "P", { measure: measureWords }).issues.filter(({ code }: any) => code === "words_too_long").flatMap(({ noteIds }: any) => noteIds); });
  for (const name of Object.keys(texts)) for (const fit of ["shrink", "fill"]) {
    const box = boxes[`${name}-${fit}`], within = Math.min(...["left", "right", "top", "bottom"].map((side) => box[side])) > -3;
    expect(within, `${name}-${fit}: ${JSON.stringify(box)}`).toBe(!said.includes(`${name}-${fit}`));
    if (!within) expect(box.size, `${name}-${fit}`).toBeCloseTo((28 * 940) / 1080, 1);
  }
  expect(boxes["emoji-shrink"].size).toBeGreaterThan(0);
  // One keystroke in the longest of them does not hold the page up.
  const took = await client.page.evaluate(async () => { const { live } = window as any, from = performance.now(); live.collab.invoke([{ type: "onNodeTextChanged", data: { id: "many-shrink", text: `${live.nodes.one("many-shrink").options.text}!` } }]); await live.whenBuilt?.(); return performance.now() - from; });
  expect(took).toBeLessThan(2500);
  await sound(client, "");
  await client.context.close();
});

test("a font and a picture that never come: the words and the frame are drawn, nothing is stored, and an export does not wait for ever", async ({ browser }) => {
  test.setTimeout(90_000);
  const client = await open(browser, doc(
    sheet("P", 60, 60, 400, 500),
    note("w", 80, 90, 300, 100, { pageId: "P", text: "In a font nobody has", textFit: "shrink", fontFamily: "No Such Font 47", backgroundColor: "#fef3c7" }),
    note("i", 80, 220, 300, 200, { pageId: "P", image: "/no/such/picture.jpg", imageOrigWidth: 1200, imageOrigHeight: 800, imageCrop: { x: 0.1, y: 0.1, w: 0.5, h: 0.5 }, backgroundColor: "#c7d2fe" }),
    note("j", 80, 440, 100, 80, { pageId: "P", image: "javascript:void 0", imageCrop: { x: 0, y: 0, w: 1, h: 1 } }),
  ));
  await client.page.evaluate(() => { const { live } = window as any, change = [{ type: "onNodeTextChanged", data: { id: "w", text: "Changed, in that font" } }]; live.collab.invoke(change); live.collab.send(change); });
  await client.page.waitForTimeout(500);
  expect(await client.page.evaluate(() => (window as any).live.nodes.one("w").textElement.node.textContent.replace(/\s/g, ""))).toBe("Changed,inthatfont");
  expect(by(await said(client, true)).w.textSet).toBeUndefined();
  const took = await client.page.evaluate(async () => { const { exportPNG } = await import(/* @vite-ignore */ "/src/index.ts" as string), from = performance.now(); try { await exportPNG((window as any).live, { scale: 1 }); } catch { /* said, not hung */ } return performance.now() - from; });
  expect(took).toBeLessThan(15_000);
  // The crop of a picture that is not there opens and closes like any other.
  await client.page.mouse.dblclick(230, 320);
  await client.page.waitForTimeout(400);
  await client.page.keyboard.press("Escape");
  await sound(client, "");
  await client.context.close();
});

const NASTY = '<image href="x" onerror="window.owned=1"/><animate attributeName="x" dur="1s" onbegin="window.owned=1"/>';
/** Values each field cannot hold, as a file or an agent might give them. */
const HOSTILE: Record<string, any[]> = {
  page: [{ v: 1, unit: NASTY, w: 300, h: 400, margin: 20 }, { v: 1, unit: "px", w: -300, h: 0 }, { v: 1, unit: "px", w: 1e308, h: 1e308 }, { v: 1, unit: "px", w: "300", h: null }, "page", 7, true, [], {}, { v: 1, unit: "constructor", w: 300, h: 400 }, { v: 1, unit: "px", w: 300, h: 400, safe: "__proto__", margin: 1e9 }],
  pageName: [NASTY, 12, { a: 1 }, [], "x".repeat(100000)],
  pageIndex: ["first", 1e400, {}],
  pageSet: ["P", {}, 3],
  set: [true, { v: 1, purpose: 5 }, "x"],
  look: [{ v: 1, name: "x", tokens: { paper: "url(javascript:1)", headFont: NASTY } }, "x", { tokens: null }],
  pageId: ["n", "gone", {}, 5, ["P"], "__proto__", "constructor"],
  partName: [NASTY, 5, {}],
  slot: ["constructor", 5, {}, NASTY],
  imageCrop: [{ x: 0, y: 0, w: 0, h: 0 }, { x: "a" }, { x: 0.9, y: 0.9, w: 0.9, h: 0.9 }, { x: 0, y: 0, w: 1e-300, h: 1 }, 5, [], { x: 0, y: 0, w: 1, h: 1, rotate: 1e300 }],
  textFit: ["huge", 5, {}, "constructor"],
  textSet: [{ k: "x", size: 1e9, lines: ["other words"] }, { k: 5, size: "x", lines: NASTY }, "x", { lines: null }],
  styleRefs: [{ fill: "constructor" }, { fill: { toString: 1 } }, "x", { fill: "paper", text: 5 }],
};
test("values no field can hold, from a file: nothing they say runs, and the slate is drawn and edited as if they were not there", async ({ browser }) => {
  test.setTimeout(150_000);
  const cases = Object.entries(HOSTILE).flatMap(([key, values]) => values.map((value) => [key, value] as const));
  const client = await open(browser, two()), { page } = client;
  for (const [key, value] of cases) {
    const about = `${key}: ${JSON.stringify(value)?.slice(0, 120)}`;
    const json = two(note("n", 420, 100, 100, 80, { text: "Mine", image: key === "imageCrop" ? "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10'/>" : undefined, ...(key === "textSet" && { pageId: "P" }), [key]: value }));
    await page.evaluate(async (json) => { const w = window as any; await w.slate.loadJSON(json); await w.live.whenBuilt?.(); await w.live.pagesReady; w.live.canvas.viewbox(0, 0, 1000, 700); }, JSON.stringify(json).replace("null,\"h\":null", "1e999,\"h\":null"));
    await page.waitForTimeout(60);
    // Drag one note past the other's edge, so the guides measure from it, and put the odd one down on a page.
    await drag(client, [440, 540], [470, 150]);
    await drag(client, [470, 170], [700, 400]);
    await clear(client);
    const now = by(await said(client));
    expect(Object.keys(now).length, about).toBe(10);
    expect(await page.evaluate(() => (window as any).owned), about).toBeUndefined();
    expect(client.errors, about).toEqual([]);
    expect(await page.evaluate(() => Boolean((window as any).live.nodes.one("n").svgGroup.node.isConnected && (window as any).live.nodes.one("p3").svgGroup.node.getAttribute("clip-path"))), `${about}: the rest is drawn`).toBe(true);
    expect(await page.evaluate(() => document.querySelectorAll("#slateCanvas [onerror], #slateCanvas [onbegin]").length), about).toBe(0);
    expect(await page.evaluate(() => /NaN|undefined/.test(Array.from(document.querySelectorAll("#slateCanvas [data-node-id], #slateCanvas [data-node-id] *, #slateCanvas defs *"), (each) => Array.from(each.attributes, ({ name, value }) => (/^(transform|d|x|y|width|height|font-size|viewBox)$/.test(name) ? value : "")).join()).join())), `${about}: a drawn number is none`).toBe(false);
  }
  await client.context.close();
});
test("the same values in a package from the room or in an agent's plan leave what was there", async ({ browser }) => {
  test.setTimeout(150_000);
  const client = await open(browser, two(note("n", 420, 100, 100, 80, { text: "Mine" }))), { page } = client, before = by(await said(client));
  for (const [key, values] of Object.entries(HOSTILE)) for (const value of values) {
    if (["pageId", "pageSet", "pageName", "partName"].includes(key) && typeof value === "string") continue; // (a note's name for its page may be any text)
    const about = `${key}: ${JSON.stringify(value)?.slice(0, 120)}`;
    await page.evaluate(({ key, value }) => (window as any).live.collab.invoke([{ type: "onNodeOptionsChanged", data: { id: "n", options: { [key]: value } } }]), { key, value });
    await page.waitForTimeout(40);
    expect(await page.evaluate((key) => (window as any).live.nodes.one("n").options[key], key), about).toBeUndefined();
    expect(client.errors, about).toEqual([]);
  }
  expect(by(await said(client))).toEqual(before);
  for (const changes of [{ page: { unit: "cm", w: 3, h: 4 } }, { page: { w: 1e9 } }, { page: { w: Number.MAX_VALUE, unit: "in" } }, { design: { crop: { x: 0, y: 0, w: 2, h: 1 } } }, { design: { fit: "huge" } }, { design: { page: "" } }, { design: { wears: { fill: "constructor" } } }, { design: { textSet: { k: "", size: 1, lines: [] } } }]) {
    expect(await plan(client, { kind: "update_nodes", target: { ids: ["n"] }, changes }), JSON.stringify(changes)).toMatchObject({ ok: false });
  }
  expect(by(await said(client))).toEqual(before);
  await sound(client, "");
  await client.context.close();
});

test("stored lines that are not a note's own words are never drawn, and a page that names a page or itself is an ordinary one", async ({ browser }) => {
  const client = await open(browser, two(note("n", 420, 100, 100, 80, { text: "Honest", pageId: "P" })));
  await client.page.evaluate(async () => {
    const { live } = window as any, { wordsKey } = await import(/* @vite-ignore */ "/src/design/index.ts" as string), node = live.nodes.one("n");
    live.collab.invoke([{ type: "onNodeOptionsChanged", data: { id: "n", options: { textSet: { k: wordsKey(node.options), size: 24, lines: ["Forged"] } } } }]);
  });
  await client.page.waitForTimeout(200);
  expect(await client.page.evaluate(() => (window as any).live.nodes.one("n").textElement.node.textContent)).toBe("Honest");
  await plan(client, { kind: "update_nodes", target: { ids: ["Q"] }, changes: { design: { page: "P" } } }, { kind: "update_nodes", target: { ids: ["P"] }, changes: { design: { page: "Q" } } });
  const order = (await said(client)).map(({ id }) => id);
  await drag(client, [460, 550], [440, 560]);
  await drag(client, [440, 560], [460, 550]);
  await clear(client);
  expect((await said(client)).map(({ id }) => id)).toEqual(order);
  await sound(client, "");
  await client.context.close();
});

const grouped = () => two(
  note("t1", 80, 280, 120, 40, { pageId: "P", text: "Grand Opening", textTransform: "uppercase", fontSize: 14, groupId: "g" }),
  note("t2", 210, 280, 120, 40, { pageId: "P", text: "on Friday", fontSize: 14, groupId: "g" }),
);
test("words shown in capitals are typed and kept as they were written", async ({ browser }) => {
  const client = await open(browser, grouped()), { page } = client;
  await page.evaluate(() => (window as any).live.nodes.one("t1").editor.startInline());
  await page.waitForTimeout(100);
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  expect(by(await said(client)).t1.text).toBe("Grand Opening");
  await page.evaluate(() => (window as any).live.nodes.one("t1").editor.startInline());
  await page.waitForTimeout(100);
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.type("Now Open");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(150);
  expect(by(await said(client)).t1.text).toBe("Now Open");
  expect(await page.evaluate(() => (window as any).live.nodes.one("t1").textElement.node.textContent)).toBe("NOW OPEN");
  await sound(client, "");
  await client.context.close();
});

test("a copied page's groups are its own", async ({ browser }) => {
  const client = await open(browser, grouped()), { page } = client;
  await select(client, "P");
  await page.keyboard.press("ControlOrMeta+d");
  await page.waitForTimeout(500);
  const all = await said(client), copy = all.find(({ id, page }) => page && !["P", "Q"].includes(id)), groups = all.filter(({ pageId, groupId }) => pageId === copy.id && groupId).map(({ groupId }) => groupId);
  expect(groups.length).toBe(2);
  expect(new Set(groups).size).toBe(1);
  expect(groups[0]).not.toBe("g");
  expect(all.filter(({ groupId }) => groupId === "g").map(({ id }) => id)).toEqual(["t1", "t2"]);
  await sound(client, "");
  await client.context.close();
});

test("a plan drawn on the canvas leaves the slate the server stores for it, whatever it does to pages and what is on them", async ({ browser }) => {
  test.setTimeout(120_000);
  const client = await open(browser, two()), roll = dice(4), pick = <T>(list: T[]) => list[Math.floor(roll() * list.length)];
  let made = 0;
  for (let i = 0; i < 24; i += 1) {
    const before = await saved(client), ids = (await said(client)).map(({ id }) => id), pages = (await said(client)).filter(({ page }) => page).map(({ id }) => id), id = `m${(made += 1)}`, at = (n: number) => Math.round(roll() * n);
    const operation: any = pick([
      () => ({ kind: "add_nodes", ids: [id], count: 1, shape: "rectangle", text: "Put over a page", x: 80 + at(200), y: 80 + at(300), width: 80, height: 40 }),
      () => ({ kind: "add_nodes", ids: [id], count: 1, shape: "rectangle", text: "On it", x: 80 + at(200), y: 80 + at(300), width: 80, height: 40, style: { design: { page: pick(pages), fit: pick(["shrink", "fill"]) } } }),
      () => ({ kind: "update_nodes", target: { ids: [pick(pages)] }, changes: { x: at(400), y: at(200) } }),
      () => ({ kind: "update_nodes", target: { ids: [pick(ids)] }, changes: { x: at(700), y: at(400) } }),
      () => ({ kind: "update_nodes", target: { ids: [pick(ids)] }, changes: { order: pick(["front", "back"]) } }),
      () => ({ kind: "duplicate_nodes", target: { ids: [pick(ids)] }, ids: Array.from({ length: 20 }, (_, n) => `${id}-${n}`) }),
      () => ({ kind: "arrange_nodes", target: { ids: pages }, layout: pick(["row", "column", "tidy"]) }),
      () => ({ kind: "update_nodes", target: { ids: [pick(pages)] }, changes: { page: { w: 200 + at(200), h: 300 + at(200) } } }),
    ])();
    const { ok, error } = (await plan(client, operation)) as any;
    if (!ok) { expect(error, JSON.stringify(operation)).toMatch(/names 20 ids|ids/); continue; }
    // (a move glides for up to 450 ms)
    await client.page.waitForTimeout(1000);
    const stored = await client.page.evaluate(async ({ before, operation }) => {
      const { applyPlanToJSON } = await import(/* @vite-ignore */ "/src/operations/index.ts" as string);
      return applyPlanToJSON(before, { message: "Done.", operations: [operation] }).slate.nodes.map(({ options: o }: any) => [o.id, Math.round(o.xPos ?? o.x), Math.round(o.yPos ?? o.y), Math.round(o.width), o.pageId ?? null, o.page?.w ?? null]);
    }, { before, operation });
    const live = await client.page.evaluate(() => (window as any).live.nodes.allNodes.map(({ options: o }: any) => [o.id, Math.round(o.x), Math.round(o.y), Math.round(o.width), o.pageId ?? null, o.page?.w ?? null]));
    const sort = (list: any[]) => [...list].sort((a, b) => (a[0] < b[0] ? -1 : 1));
    expect(sort(live), JSON.stringify(operation)).toEqual(sort(stored));
    await sound(client, JSON.stringify(operation));
  }
  await client.context.close();
});

test("a note put on a page has its words laid out by it at once, and one taken off has them back as any other note", async ({ browser }) => {
  const client = await open(browser, two(note("w", 420, 520, 80, 60, { text: "Two words", fontSize: 14 }))), { page } = client;
  // A page places each line itself (y); any other note's lines follow one another (dy).
  const laid = () => page.evaluate(() => { const line = (window as any).live.nodes.one("w").textElement.node.querySelector("tspan"); return ["y", "dy"].filter((name) => line?.hasAttribute(name)).join(); });
  const before = await laid();
  await drag(client, [460, 550], [260, 300]);
  await clear(client);
  expect(by(await said(client)).w.pageId).toBe("P");
  expect(await laid()).toBe("y");
  const at = by(await said(client)).w;
  await drag(client, [at.x + at.width / 2, at.y + at.height / 2], [460, 600]);
  await clear(client);
  expect(by(await said(client)).w.pageId).toBeUndefined();
  expect(before).toBe("dy");
  expect(await laid()).toBe(before);
  await client.context.close();
});
