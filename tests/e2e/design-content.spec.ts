// Pictures and words of a design in a browser: a crop in frames of every shape, the hands on it (mouse, wheel, keys,
// fingers), a picture swapped in its frame, an empty slot's mark, words that keep their lines, two people at once, undo,
// exports, and a slate that is only looked at staying as it was.
//
// The test pictures are maps of themselves: a pixel's red says how far across the picture it is and its green how far
// down. A screenshot of a frame then tells which part of the picture it shows, turned and flipped, in every browser.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test, expect, type Browser, type BrowserContext, type Page } from "@playwright/test";
import { needsRelay, RELAY_WS } from "./relay.shared";

type Client = { context: BrowserContext; page: Page };
type Crop = { x: number; y: number; w: number; h: number; rotate?: number; flipX?: boolean; flipY?: boolean };
const CONTENT = "/src/design/link.ts";
const PAGE = { id: "p", x: 0, y: 0, width: 800, height: 600, text: "", backgroundColor: "#ffffff", page: { v: 1, unit: "px", w: 800, h: 600 } };
const note = ({ x, y, ...options }: any) => ({ options: { shape: "rectangle", vectorPath: "rectangle", xPos: x, yPos: y, borderWidth: 0, backgroundColor: "#dddddd", fontColor: "#111111", foregroundColor: "#111111", fontFamily: "Arial", fontSize: 40, textXAlign: "middle", textYAlign: "middle", ...options }, relationships: { associations: [] } });
const on = (options: any) => note({ pageId: "p", text: "", ...options });
const doc = (...nodes: any[]) => ({ options: { id: "SEED", name: "Design" }, nodes: [note(PAGE), ...nodes] });

async function open(browser: Browser, json: any, { room, readOnly = false, touch = false, before }: { room?: string; readOnly?: boolean; touch?: boolean; before?: (page: Page) => Promise<void> } = {}): Promise<Client> {
  const context = await browser.newContext({ viewport: { width: 1000, height: 720 }, deviceScaleFactor: 1, hasTouch: touch });
  const page = await context.newPage();
  page.on("pageerror", (error) => console.log("pageerror", error.message));
  await before?.(page);
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(
    async ({ room, json, ws, readOnly, content }) => {
      const w = window as any, container = document.createElement("div");
      container.id = "slateCanvas";
      container.style.cssText = "position:fixed;left:0;top:0;z-index:9;width:1000px;height:720px;background:#fff";
      document.body.prepend(container);
      const id = room ?? "alone";
      w.sent = [];
      w.slate = await new w.Slatebox.slate(
        { container: "slateCanvas", id, allowCollaboration: Boolean(room) },
        {
          ...(room && { onInitCollaboration: async () => ({ websocketUrl: ws, websocketParams: {}, userName: "P", color: "#3366ff" }) }),
          onSlateChanged: (pkg: any) => void w.sent.push(JSON.parse(JSON.stringify(pkg))), isReadOnly: () => readOnly,
          onPictureCrop: (session: any) => void (w.crop = session),
        },
      ).init();
      w.live = w.slate.v2;
      await w.slate.loadJSON(JSON.stringify({ ...json, options: { ...json.options, id } }));
      await w.live.whenBuilt?.();
      w.content = await (await import(/* @vite-ignore */ content)).loadContent();
      w.live.canvas.viewbox(-100, -60, 1000, 720);
      w.live.undoRedo.clear();
      w.live.undoRedo.forceSnapshot();
      w.sent.length = 0;
    },
    { room, json, ws: RELAY_WS, readOnly, content: CONTENT },
  );
  if (room) await page.waitForFunction(() => (window as any).live.collab.isCollabConnected(), undefined, { timeout: 20_000 });
  return { context, page };
}
const option = ({ page }: Client, id: string, key: string) => page.evaluate(([id, key]) => { const value = (window as any).live.nodes.one(id)?.options[key]; return value === undefined ? undefined : JSON.parse(JSON.stringify(value)); }, [id, key]);
const sent = ({ page }: Client) => page.evaluate(() => (window as any).sent.map((pkg: any) => pkg.type));
const step = ({ page }: Client, which: "undo" | "redo") => page.evaluate(async (which) => { const { live } = window as any; const did = live.undoRedo[which](); await live.whenBuilt?.(); return did; }, which);
const steps = ({ page }: Client) => page.evaluate(() => { const { undoRedo } = (window as any).live; if (undoRedo.hasPending()) undoRedo.forceSnapshot(); return undoRedo.undoStack.length; });
const saved = ({ page }: Client) => page.evaluate(() => JSON.parse((window as any).live.exportJSON()));
const settled = ({ page }: Client) => page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(done, 60)))));
/** The canvas was put at one unit to the pixel with its corner at -100, -60. */
const at = (x: number, y: number) => ({ x: x + 100, y: y + 60 });

/** A picture that is a map of itself, `width` x `height`, as a jpeg of the usual quality. */
const picture = (page: Page, width: number, height: number) =>
  page.evaluate(([width, height]) => {
    const small = document.createElement("canvas"), canvas = document.createElement("canvas");
    small.width = small.height = 256;
    const pen = small.getContext("2d")!, map = pen.createImageData(256, 256);
    for (let i = 0; i < 65536; i += 1) map.data.set([i % 256, i >> 8, 90, 255], i * 4);
    pen.putImageData(map, 0, 0);
    [canvas.width, canvas.height] = [width, height];
    canvas.getContext("2d")!.drawImage(small, 0, 0, width, height);
    return canvas.toDataURL("image/jpeg", 0.9);
  }, [width, height]);

/** What is on the screen at some places: how far across and down the picture each pixel lies, or its plain color. */
async function seen({ page }: Client, places: Array<[number, number]>): Promise<number[][]> {
  const shot = (await page.screenshot()).toString("base64");
  return page.evaluate(async ({ shot, places }) => {
    const image = new Image();
    image.src = `data:image/png;base64,${shot}`;
    await image.decode();
    const canvas = document.createElement("canvas");
    [canvas.width, canvas.height] = [image.width, image.height];
    const pen = canvas.getContext("2d", { willReadFrequently: true })!;
    pen.drawImage(image, 0, 0);
    return places.map(([x, y]) => [...pen.getImageData(Math.round(x), Math.round(y), 1, 1).data.slice(0, 3)]);
  }, { shot, places });
}
/** Where in the picture (0 to 1) a frame shows at a place from its middle: worked out here on its own, from the words of the contract. */
function shown(crop: Crop, frame: [number, number], [dx, dy]: [number, number], [pw, ph]: [number, number]): [number, number] {
  const angle = (-(crop.rotate ?? 0) * Math.PI) / 180;
  const x = (dx * Math.cos(angle) - dy * Math.sin(angle)) * (crop.flipX ? -1 : 1), y = (dx * Math.sin(angle) + dy * Math.cos(angle)) * (crop.flipY ? -1 : 1);
  return [crop.x + crop.w / 2 + (x / frame[0]) * crop.w, crop.y + crop.h / 2 + (y / frame[1]) * crop.h];
}
async function showsPart(client: Client, crop: Crop, frame: { x: number; y: number; width: number; height: number }, size: [number, number], about: string) {
  const places: Array<[number, number]> = [[0, 0], [frame.width * 0.12, 0], [0, frame.height * 0.12], [-frame.width * 0.1, frame.height * 0.08]];
  const middle = at(frame.x + frame.width / 2, frame.y + frame.height / 2);
  const pixels = await seen(client, places.map(([dx, dy]) => [middle.x + dx, middle.y + dy]));
  places.forEach((place, i) => {
    const [u, v] = shown(crop, [frame.width, frame.height], place, size);
    expect(Math.abs(pixels[i][0] / 255 - u), `${about}: across at ${place}, ${pixels[i]}`).toBeLessThan(0.025);
    expect(Math.abs(pixels[i][1] / 255 - v), `${about}: down at ${place}, ${pixels[i]}`).toBeLessThan(0.025);
  });
}
const SIZES: Array<[number, number]> = [[640, 480], [4032, 3024], [3024, 4032], [6000, 1500], [1080, 1080]];
/** A crop of that size in the frame's proportions. */
const part = ([pw, ph]: [number, number], frame: { width: number; height: number }, share: number, more: Partial<Crop> = {}): Crop => {
  const w = Math.min(1, (ph * frame.width) / frame.height / pw) * share, h = (w * pw * frame.height) / frame.width / ph;
  return { x: (1 - w) * 0.35, y: (1 - h) * 0.6, w, h, ...more };
};

test("a crop shows its part, turned and flipped, in frames of every shape and for pictures of every size", async ({ browser }) => {
  test.setTimeout(120_000);
  const client = await open(browser, doc());
  const frames = ["rectangle", "ellipse", "roundedRectangle", "triangle", "circle"].map((shape, i) => ({ id: `f${i}`, shape, x: 10 + (i % 3) * 262, y: 20 + Math.floor(i / 3) * 290, width: shape === "circle" ? 220 : 240, height: shape === "circle" ? 220 : 260 - i * 20 }));
  for (const size of SIZES) {
    const url = await picture(client.page, ...size);
    for (const turned of [{}, { rotate: 24, flipX: true }, { rotate: -90, flipY: true }]) {
      const crops = frames.map((frame) => part(size, frame, 0.5, turned));
      const json = doc(...frames.map(({ x, y, ...frame }, n) => on({ x, y, ...frame, vectorPath: frame.shape, image: url, imageOrigWidth: size[0], imageOrigHeight: size[1], imageCrop: crops[n] })));
      await client.page.evaluate(async (json) => { const w = window as any; await w.slate.loadJSON(json); await w.live.whenBuilt?.(); w.live.canvas.viewbox(-100, -60, 1000, 720); }, JSON.stringify(json));
      // (a browser may paint a large picture a moment after it says it has it)
      for (const [n, frame] of frames.entries()) await expect(() => showsPart(client, crops[n], frame, size, `${size.join("x")} in a ${frame.shape} ${JSON.stringify(turned)}`)).toPass({ timeout: 10_000 });
    }
  }
  await client.context.close();
});

test("a copy keeps its crop to the digit while its picture's size is still unknown", async ({ browser }) => {
  const maker = await open(browser, doc()), url = await picture(maker.page, 1200, 800);
  await maker.context.close();
  // A square part of a 3:2 picture whose size its note does not say (an agent placed it).
  const crop = { x: 0.35, y: 0.1, w: 0.3, h: 0.45 }, client = await open(browser, doc(on({ id: "photo", x: 0, y: 0, width: 300, height: 300, image: url, imageCrop: crop })));
  await client.page.waitForTimeout(400);
  await client.page.evaluate(() => { const { live } = window as any; live.selectNodes([live.nodes.one("photo")], false); });
  await client.page.keyboard.press("ControlOrMeta+d");
  await expect.poll(() => client.page.evaluate(() => (window as any).live.nodes.allNodes.filter((node: any) => node.options.image).length)).toBe(2);
  await client.page.waitForTimeout(500);
  expect(await client.page.evaluate(() => (window as any).live.nodes.allNodes.filter((node: any) => node.options.image).map((node: any) => node.options.imageCrop))).toEqual([crop, crop]);
  expect((await sent(client)).filter((each: any) => each.data?.options?.imageCrop)).toEqual([]);
  await client.context.close();
});

test("a picture whose stored size is wrong, or whose frame was resized by a program that knows no crops, is never stretched", async ({ browser }) => {
  const maker = await open(browser, doc()), url = await picture(maker.page, 1600, 800);
  await maker.context.close();
  const crop = { x: 0.25, y: 0, w: 0.5, h: 1 };
  const client = await open(browser, doc(
    on({ id: "a", x: 0, y: 0, width: 300, height: 300, image: url, imageOrigWidth: 1, imageOrigHeight: 1, imageCrop: crop }),
    on({ id: "b", x: 400, y: 0, width: 400, height: 200, image: url, imageOrigWidth: 1600, imageOrigHeight: 800, imageCrop: crop }),
  ));
  await client.page.waitForTimeout(400);
  await showsPart(client, crop, { x: 0, y: 0, width: 300, height: 300 }, [1600, 800], "its own size is read");
  // Twice as wide as high now: as much of it as before, about the same middle.
  const h = Math.sqrt(0.5), w = h;
  await showsPart(client, { x: 0.5 - w / 2, y: 0.5 - h / 2, w, h }, { x: 400, y: 0, width: 400, height: 200 }, [1600, 800], "a frame of other proportions");
  expect(await sent(client)).toEqual([]);
  expect(await option(client, "b", "imageCrop")).toEqual(crop);
  await client.context.close();
});

const FRAME = { x: 200, y: 150, width: 400, height: 300 };
const START: Crop = { x: 0.25, y: 0.25, w: 0.5, h: 0.5 };
async function withPhoto(browser: Browser, more: any = {}, options: any = {}) {
  const maker = await open(browser, doc()), url = await picture(maker.page, 2000, 1500);
  await maker.context.close();
  const client = await open(browser, doc(on({ id: "photo", ...FRAME, image: url, imageOrigWidth: 2000, imageOrigHeight: 1500, imageCrop: START, partName: "Photo", ...more })), options);
  await client.page.waitForTimeout(200);
  return { client, url };
}
const middle = at(FRAME.x + FRAME.width / 2, FRAME.y + FRAME.height / 2);
const opened = ({ page }: Client) => page.waitForFunction(() => (window as any).crop && document.querySelector("[data-crop-tool]"));
const closed = ({ page }: Client) => expect(page.locator("[data-crop-tool]")).toHaveCount(0);

test("double-click opens the crop; drag, wheel, keys and the knob work it; Escape puts back, Enter keeps, as one step", async ({ browser }) => {
  const { client } = await withPhoto(browser), { page } = client;
  const view = () => page.evaluate(() => JSON.parse(JSON.stringify(document.querySelector("#slateCanvas svg")!.getAttribute("viewBox"))));
  const camera = await view(), before = await steps(client);
  await page.mouse.dblclick(middle.x, middle.y);
  await opened(client);
  await page.mouse.move(middle.x, middle.y);
  await page.mouse.down();
  await page.mouse.move(middle.x + 60, middle.y - 30, { steps: 5 });
  await page.mouse.up();
  // The picture follows the pointer: 60 of the frame's 400 are 0.15 of the half shown.
  let now: Crop = await page.evaluate(() => (window as any).crop.crop());
  expect(now.x).toBeCloseTo(0.25 - 0.075, 2);
  expect(now.y).toBeCloseTo(0.25 + 0.05, 2);
  await settled(client);
  await showsPart(client, now, FRAME, [2000, 1500], "while it is dragged");
  // Nothing of it is stored, sent or a step yet, and the note and the camera stay where they were.
  expect(await option(client, "photo", "imageCrop")).toEqual(START);
  expect(await option(client, "photo", "x")).toBe(FRAME.x);
  expect(await view()).toBe(camera);
  await page.keyboard.press("Escape");
  await closed(client);
  await settled(client);
  await showsPart(client, START, FRAME, [2000, 1500], "after Escape");
  expect(await sent(client)).toEqual([]);

  await page.mouse.dblclick(middle.x, middle.y);
  await opened(client);
  await page.mouse.move(middle.x + 100, middle.y + 50);
  await page.mouse.wheel(0, -200);
  await expect.poll(() => page.evaluate(() => (window as any).crop.crop().w)).toBeLessThan(0.45);
  now = await page.evaluate(() => (window as any).crop.crop());
  // What was under the pointer still is.
  const under = (crop: Crop) => shown(crop, [400, 300], [100, 50], [2000, 1500]);
  expect(under(now)[0]).toBeCloseTo(under(START)[0], 2);
  expect(under(now)[1]).toBeCloseTo(under(START)[1], 2);
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("h");
  await page.keyboard.press("}");
  await page.keyboard.press("Delete");
  now = await page.evaluate(() => (window as any).crop.crop());
  expect(now).toMatchObject({ rotate: 15, flipX: true });
  // The knob, under the frame: a quarter turn, stopped at 90 when near it.
  const knob = (await page.locator("[data-crop-turn]").boundingBox())!, grip = { x: knob.x + knob.width / 2, y: knob.y + knob.height / 2 };
  await page.keyboard.press("{");
  await page.mouse.move(grip.x, grip.y);
  await page.mouse.down();
  await page.mouse.move(middle.x - 100, middle.y + 100, { steps: 4 });
  await page.mouse.move(middle.x - 190, middle.y + 3, { steps: 4 });
  await page.mouse.up();
  now = await page.evaluate(() => (window as any).crop.crop());
  expect(now.rotate).toBe(90);
  await page.keyboard.press("Enter");
  await closed(client);
  expect(await option(client, "photo", "imageCrop")).toEqual(now);
  expect(await sent(client)).toEqual(["onNodeOptionsChanged"]);
  await settled(client);
  await showsPart(client, now, FRAME, [2000, 1500], "after Enter");
  expect(await steps(client)).toBe(before + 1);
  expect(await step(client, "undo")).toBe(true);
  await expect.poll(() => option(client, "photo", "imageCrop")).toEqual(START);
  expect(await step(client, "redo")).toBe(true);
  await expect.poll(() => option(client, "photo", "imageCrop")).toEqual(now);
  await client.context.close();
});

test("a press elsewhere keeps the crop, the host's own controls work it, and a viewer or a locked note opens none", async ({ browser }) => {
  const { client, url } = await withPhoto(browser), { page } = client;
  await page.evaluate(() => (window as any).content.openCrop((window as any).live.nodes.one("photo")));
  await opened(client);
  await page.evaluate(() => { const { crop } = window as any; crop.turnTo(10); crop.flip(false); crop.zoomTo(3); });
  expect(await page.evaluate(() => (window as any).crop.zoom())).toBeCloseTo(3, 3);
  await page.mouse.click(middle.x, 700);
  await closed(client);
  // (a turned picture seen from its other side leans the other way)
  expect(await option(client, "photo", "imageCrop")).toMatchObject({ rotate: -10, flipY: true });
  await page.evaluate(() => (window as any).live.nodes.one("photo").lock());
  expect(await page.evaluate(() => (window as any).content.openCrop((window as any).live.nodes.one("photo")))).toBe(false);
  await client.context.close();
  const viewer = await open(browser, doc(on({ id: "photo", ...FRAME, image: url, imageOrigWidth: 2000, imageOrigHeight: 1500, imageCrop: START })), { readOnly: true });
  await viewer.page.mouse.dblclick(middle.x, middle.y);
  await viewer.page.waitForTimeout(400);
  await closed(viewer);
  expect(await sent(viewer)).toEqual([]);
  await viewer.context.close();
});

test("fingers: one moves the picture, two zoom it, a double tap opens it", async ({ browser, browserName }) => {
  const { client } = await withPhoto(browser, {}, { touch: true }), { page } = client;
  await page.touchscreen.tap(middle.x, middle.y);
  await page.touchscreen.tap(middle.x, middle.y);
  await opened(client);
  // Chromium takes real touches from outside the page; the other two are given the pointer events a touch makes.
  const cdp = browserName === "chromium" ? await client.context.newCDPSession(page) : null;
  const touch = async (type: "touchStart" | "touchMove" | "touchEnd", points: Array<[number, number]>) => {
    if (cdp) return void (await cdp.send("Input.dispatchTouchEvent", { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) }));
    await page.evaluate(({ type, points }) => {
      const w = window as any, layer = document.querySelector("[data-crop-tool]")!, was: number = (w.fingers ??= 0);
      const fire = (name: string, id: number, [x, y]: number[]) => layer.querySelector("rect")!.dispatchEvent(new PointerEvent(name, { bubbles: true, cancelable: true, pointerId: 40 + id, pointerType: "touch", isPrimary: !id, clientX: x, clientY: y }));
      points.forEach((point, id) => fire(id < was ? "pointermove" : "pointerdown", id, point));
      for (let id = points.length; id < was; id += 1) fire("pointerup", id, [0, 0]);
      w.fingers = points.length;
    }, { type, points });
  };
  const crop = (): Promise<Crop> => page.evaluate(() => (window as any).crop.crop());
  await touch("touchStart", [[middle.x, middle.y]]);
  await touch("touchMove", [[middle.x + 20, middle.y + 10]]);
  await touch("touchMove", [[middle.x + 40, middle.y + 20]]);
  await expect.poll(async () => (await crop()).x).toBeCloseTo(0.2, 2);
  const moved = await crop();
  await touch("touchStart", [[middle.x + 40, middle.y + 20], [middle.x + 90, middle.y + 20]]);
  await touch("touchMove", [[middle.x + 15, middle.y + 20], [middle.x + 115, middle.y + 20]]);
  await expect.poll(async () => (await crop()).w).toBeCloseTo(moved.w / 2, 2);
  // Zoomed about the place between the fingers.
  const between: [number, number] = [65, 20], now = await crop();
  expect(shown(now, [400, 300], between, [2000, 1500])[0]).toBeCloseTo(shown(moved, [400, 300], between, [2000, 1500])[0], 2);
  await touch("touchEnd", []);
  expect(await page.evaluate(() => document.querySelector("#slateCanvas svg")!.getAttribute("viewBox"))).toBe("-100 -60 1000 720");
  await page.touchscreen.tap(middle.x, 690);
  await closed(client);
  expect((await option(client, "photo", "imageCrop")).w).toBeCloseTo(moved.w / 2, 2);
  await client.context.close();
});

test("another picture dropped on a frame keeps the frame, its shape and its place in the order; an empty slot says so quietly", async ({ browser }) => {
  const maker = await open(browser, doc()), url = await picture(maker.page, 2000, 1500), other = await picture(maker.page, 1000, 3000);
  await maker.context.close();
  const json = doc(
    on({ id: "photo", ...FRAME, shape: "ellipse", vectorPath: "ellipse", image: url, imageOrigWidth: 2000, imageOrigHeight: 1500, imageCrop: { ...START, rotate: 9 } }),
    on({ id: "title", x: 250, y: 260, width: 300, height: 80, text: "Over it", backgroundColor: "transparent", opacity: 0 }),
    on({ id: "empty", x: 20, y: 20, width: 140, height: 100, slot: "picture" }),
  );
  const client = await open(browser, json), { page } = client;
  const mark = page.locator('[data-node-id="empty"] [data-empty-slot]');
  await expect(mark).toHaveCount(1);
  const drop = (place: { x: number; y: number }, url: string) => page.evaluate(({ place, url }) => { const w = window as any, frame = w.content.pictureFrameAt(w.live, place); return frame && [frame.id, w.content.swapPicture(w.live, frame.id, { url, width: 1000, height: 3000 })]; }, { place, url });
  expect(await drop(at(700, 550), other)).toBeNull();
  const order = (await saved(client)).nodes.map(({ options }: any) => options.id);
  expect(await drop(middle, other)).toEqual(["photo", true]);
  const crop = { x: 0, y: 0.375, w: 1, h: 0.25 };
  expect(await option(client, "photo", "imageCrop")).toEqual(crop);
  await page.waitForTimeout(400);
  await showsPart(client, crop, { ...FRAME }, [1000, 3000], "the new picture");
  const after = await saved(client), photo = after.nodes.find(({ options }: any) => options.id === "photo").options;
  expect(after.nodes.map(({ options }: any) => options.id)).toEqual(order);
  expect([photo.shape, photo.width, photo.height, photo.xPos, photo.yPos]).toEqual(["ellipse", 400, 300, 200, 150]);
  expect(await step(client, "undo")).toBe(true);
  await expect.poll(async () => [(await option(client, "photo", "image")) === url, await option(client, "photo", "imageCrop")]).toEqual([true, { ...START, rotate: 9 }]);
  // No export shows the mark, and a filled slot has none.
  const pictures = await page.evaluate(async () => { const { exportSVG } = await import(/* @vite-ignore */ "/src/index.ts" as string); return ["canvas", "portable", "designTools"].map((mode) => exportSVG((window as any).live, { mode })); });
  for (const svg of pictures) expect(svg).not.toMatch(/data-empty-slot|data-crop-tool|M3 5h18v14H3z/);
  expect(await drop(at(60, 60), other)).toEqual(["empty", true]);
  await expect(mark).toHaveCount(0);
  await client.context.close();
  const viewer = await open(browser, json, { readOnly: true });
  await expect(viewer.page.locator("[data-empty-slot]")).toHaveCount(0);
  await viewer.context.close();
});

test("resizing a frame shows the picture in its new proportions and stores the part with the size", async ({ browser }) => {
  const { client } = await withPhoto(browser);
  await client.page.evaluate(() => { const { live } = window as any, node = live.nodes.one("photo"); node.setSize(300, 300); live.broadcast("onNodeResized", { id: "photo", width: 300, height: 300 }); });
  expect(await sent(client)).toEqual(["onNodeResized", "onNodeOptionsChanged"]);
  const crop = await option(client, "photo", "imageCrop");
  expect((crop.w * 2000) / (crop.h * 1500)).toBeCloseTo(1, 3);
  await settled(client);
  await showsPart(client, crop, { x: 200, y: 150, width: 300, height: 300 }, [2000, 1500], "resized");
  await client.context.close();
});

// ─── Words ───────────────────────────────────────────────────────────

const LONG = "Fresh bread and rolls from our own oven, every morning from six until the last loaf is gone";
/** Each note's words as they are drawn: the lines, their size, and how far they reach against the box. */
const drawn = ({ page }: Client) =>
  page.evaluate(() => {
    const { live } = window as any, scale = 1;
    return Object.fromEntries(live.nodes.allNodes.filter((node: any) => node.options.text).map((node: any) => {
      const el = node.textElement.node, box = el.getBoundingClientRect(), frame = live.worldToClient({ x: node.options.x, y: node.options.y });
      return [node.id, { lines: [...el.querySelectorAll("tspan")].map((span: any) => span.textContent), size: parseFloat(getComputedStyle(el).fontSize) * scale, over: Math.max(frame.x - box.left, box.right - frame.x - node.options.width, frame.y - box.top, box.bottom - frame.y - node.options.height) }];
    }));
  });
const FITS = doc(
  on({ id: "grow", x: 0, y: 0, width: 260, height: 60, text: LONG, fontSize: 24 }),
  on({ id: "shrink", x: 300, y: 0, width: 240, height: 120, text: LONG, textFit: "shrink" }),
  on({ id: "fill", x: 560, y: 0, width: 240, height: 240, text: "Open", textFit: "fill" }),
  on({ id: "fixed", x: 300, y: 200, width: 240, height: 200, text: "Two short\nlines", textFit: "fixed", fontSize: 30, textXAlign: "left", textYAlign: "top" }),
  on({ id: "styled", x: 560, y: 300, width: 240, height: 200, text: "Title\nand some words below it", textFit: "shrink", fontSize: 30, letterSpacing: 0.05, textTransform: "uppercase", textLines: [{ fontSize: 60, color: "#b5179e", weight: "bold" }, null] }),
);
const change = ({ page }: Client, ...operations: any[]) =>
  page.evaluate(async (operations) => {
    const w = window as any, { applySlateOperations } = await import(/* @vite-ignore */ "/src/core/SlateOperations.ts" as string), { designReady } = await import(/* @vite-ignore */ "/src/design/planKeys.ts" as string);
    await designReady({ operations });
    await applySlateOperations(w.live, { message: "Done.", operations }, { userMessage: "change it" }).applied;
  }, operations);

test("looking at a slate never writes: words fit their boxes, and nothing is stored, sent or a step", async ({ browser }) => {
  const client = await open(browser, FITS), before = await saved(client);
  await client.page.waitForTimeout(1500);
  const words: any = await drawn(client);
  for (const id of ["shrink", "fill", "fixed", "styled"]) expect(words[id].over, `${id} ${JSON.stringify(words[id])}`).toBeLessThan(3);
  expect(words.shrink.size).toBeLessThan(40);
  expect(words.fill.size).toBeGreaterThan(70);
  expect(words.fixed).toMatchObject({ lines: ["Two short", "lines"], size: 30 });
  expect(words.styled.lines[0]).toBe("TITLE");
  expect(await sent(client)).toEqual([]);
  expect(await saved(client)).toEqual(before);
  expect(JSON.stringify(before)).not.toContain("textSet");
  expect(before.nodes.find(({ options }: any) => options.id === "grow").options.height).toBe(60);
  expect(await client.page.evaluate(() => (window as any).live.canUndo())).toBe(false);
  await client.context.close();
});

test("an edit stores where the words broke in its own step, and they break there after a reload and in every export", async ({ browser }) => {
  const client = await open(browser, FITS), { page } = client, before = await steps(client);
  for (const id of ["grow", "shrink", "fill", "fixed", "styled"]) await change(client, { kind: "update_nodes", target: { ids: [id] }, changes: { text: id === "styled" ? "Big title\nsmall words, a few more than there were" : `${LONG} ${id}` } });
  await expect.poll(async () => (await saved(client)).nodes.filter(({ options }: any) => options.textSet).length).toBe(5);
  expect(await steps(client)).toBe(before + 1);
  const first: any = await drawn(client), json = await saved(client);
  const of = (doc: any, id: string) => doc.nodes.find(({ options }: any) => options.id === id).options;
  expect(of(json, "grow").height).toBeGreaterThan(100);
  expect(of(json, "shrink").height).toBe(120);
  expect(first.grow.over).toBeLessThan(1);
  for (const id of ["grow", "shrink", "fill"]) expect(of(json, id).textSet.lines.join(" ")).toBe(`${LONG} ${id}`);
  expect(of(json, "styled").textSet.lines[0]).toMatch(/\n$/);
  // On a machine whose font is another one, the words still break in the same places, at the same size.
  const swapped = JSON.parse(JSON.stringify(json));
  const again = await open(browser, swapped, { before: (page) => page.addInitScript(() => { const measure = CanvasRenderingContext2D.prototype.measureText; CanvasRenderingContext2D.prototype.measureText = function (text: string) { const { width } = measure.call(this, text); return { width: width * 1.25 } as TextMetrics; }; }) });
  expect(Object.fromEntries(Object.entries(await drawn(again) as any).map(([id, { lines, size }]: any) => [id, { lines, size }]))).toEqual(Object.fromEntries(Object.entries(first).map(([id, { lines, size }]: any) => [id, { lines, size }])));
  expect(await sent(again)).toEqual([]);
  const files = await again.page.evaluate(async () => { const { exportSVG } = await import(/* @vite-ignore */ "/src/index.ts" as string); return ["canvas", "portable", "designTools"].map((mode) => { const svg = new DOMParser().parseFromString(exportSVG((window as any).live, { mode }), "image/svg+xml"); return [...svg.querySelectorAll("text")].map((text) => [...text.querySelectorAll("tspan")].map((span) => span.textContent)); }); });
  for (const file of files) for (const id of Object.keys(first)) expect(file).toContainEqual(first[id].lines);
  await again.context.close();
  // One undo takes the words and their lines back together.
  expect(await step(client, "undo")).toBe(true);
  await expect.poll(async () => of(await saved(client), "shrink").text).toBe(LONG);
  expect(of(await saved(client), "shrink").textSet).toBeUndefined();
  await client.context.close();
});

test("a line height of their own: a page lays such words out and looking writes nothing, an edit grows a note to its lines, and a note beside the page still fits by its own", async ({ browser }) => {
  const own = { ...FITS, nodes: [...FITS.nodes.map(({ options, ...more }: any) => ({ ...more, options: options.page ? options : { ...options, lineHeight: 0.95 } })), note({ id: "beside", x: 0, y: 640, width: 400, height: 40, text: "Ten", fontSize: 60, lineHeight: 0.95, textYAlign: "top" })] };
  const client = await open(browser, own), height = (id: string) => option(client, id, "height"), had = Object.fromEntries(own.nodes.map(({ options }: any) => [options.id, options.height]));
  // Its lines and no more, once the code that measures them has come (core/ownLines.ts): 57 and 14 of room, where its text's box is 69 high.
  await expect.poll(() => height("beside")).toBe(71);
  await settled(client);
  for (const id of ["grow", "shrink", "fill", "fixed", "styled", "p"]) expect(await height(id), id).toBe(had[id]);
  expect(await sent(client)).toEqual([]);
  expect(JSON.stringify(await saved(client))).not.toContain("textSet");
  // (and the words of the page's notes are where the page put them: in their boxes, at their own size)
  const words: any = await drawn(client);
  for (const id of ["shrink", "fill", "fixed", "styled"]) expect(words[id].over, `${id} ${JSON.stringify(words[id])}`).toBeLessThan(3);
  await change(client, { kind: "update_nodes", target: { ids: ["grow"] }, changes: { text: `${LONG} grow` } });
  await expect.poll(() => option(client, "grow", "textSet")).toBeTruthy();
  const { lines } = await option(client, "grow", "textSet");
  expect(await height("grow")).toBe(Math.ceil(lines.length * 24 * 0.95 + 14));
  await settled(client);
  expect(await height("grow")).toBe(Math.ceil(lines.length * 24 * 0.95 + 14));
  expect(await step(client, "undo")).toBe(true);
  await expect.poll(() => height("grow")).toBe(60);
  await settled(client);
  expect([await height("grow"), await height("beside")]).toEqual([60, 71]);
  await client.context.close();
});

test("typing: the words are as large in the box as they are drawn, and what is typed goes out with its lines", async ({ browser }) => {
  const client = await open(browser, FITS), { page } = client, before = await steps(client);
  const size = (await drawn(client) as any).shrink.size;
  const place = at(420, 60);
  await page.mouse.dblclick(place.x, place.y);
  const box = page.locator(".sb-inline-editor");
  await expect(box).toBeVisible();
  const typed = () => box.evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  expect(await typed()).toBeCloseTo(size, 1);
  await page.keyboard.type("Bread");
  expect(await typed()).toBe(40);
  await page.keyboard.type(" and rolls, and cakes on Saturday, and coffee");
  expect(await typed()).toBeLessThan(40);
  const last = await typed();
  await page.keyboard.press("Enter");
  await expect(box).toHaveCount(0);
  const set = await option(client, "shrink", "textSet");
  expect(set.size).toBeCloseTo(last, 1);
  expect((await drawn(client) as any).shrink.lines).toEqual(set.lines);
  expect(await sent(client)).toEqual(["onNodeTextChanged", "onNodeOptionsChanged"]);
  expect(await steps(client)).toBe(before + 1);
  await client.context.close();
});

test("a font still on its way: the words are stored once it is here, with no step of their own", async ({ browser }) => {
  let arrive = () => {};
  const wait = new Promise<void>((done) => (arrive = done));
  const client = await open(browser, doc(on({ id: "w", x: 0, y: 0, width: 300, height: 120, text: "Hello", textFit: "shrink", fontFamily: "Late Font" })), {
    before: async (page) => {
      await page.route("**/late.ttf", async (route) => { await wait; await route.fulfill({ contentType: "font/ttf", body: readFileSync(join(process.cwd(), "node_modules/playwright-core/lib/vite/traceViewer", readdirSync(join(process.cwd(), "node_modules/playwright-core/lib/vite/traceViewer")).find((name) => /^codicon.*\.ttf$/.test(name))!)) }); });
      await page.addInitScript(() => addEventListener("DOMContentLoaded", () => { const style = document.createElement("style"); style.textContent = '@font-face { font-family: "Late Font"; src: url(/late.ttf); }'; document.head.append(style); }));
    },
  });
  const before = await steps(client);
  await change(client, { kind: "update_nodes", target: { ids: ["w"] }, changes: { text: "Hello again" } });
  await client.page.waitForTimeout(1200);
  expect(await steps(client)).toBe(before + 1);
  expect(await option(client, "w", "textSet")).toBeUndefined();
  arrive();
  await expect.poll(() => option(client, "w", "textSet")).toMatchObject({ lines: ["Hello again"] });
  expect(await steps(client)).toBe(before + 1);
  expect((await sent(client)).at(-1)).toBe("onNodeOptionsChanged");
  await client.context.close();
});

test("two people: crops made at once, the last to keep has it, an undo gives the other's back; words arrive with their lines", async ({ browser }) => {
  test.setTimeout(90_000);
  await needsRelay();
  const maker = await open(browser, doc()), url = await picture(maker.page, 2000, 1500);
  await maker.context.close();
  const json = doc(on({ id: "photo", ...FRAME, image: url, imageOrigWidth: 2000, imageOrigHeight: 1500, imageCrop: START }), on({ id: "w", x: 0, y: 0, width: 260, height: 90, text: "Hello", textFit: "shrink" }));
  const room = `content-${Math.random().toString(36).slice(2)}`, a = await open(browser, json, { room }), b = await open(browser, json, { room }), clients = [a, b];
  const everywhere = async (id: string, key: string, want: any) => { for (const each of clients) await expect.poll(() => option(each, id, key)).toEqual(want); };
  try {
    for (const { page } of clients) await page.evaluate(() => (window as any).content.openCrop((window as any).live.nodes.one("photo")));
    for (const each of clients) await opened(each);
    await a.page.evaluate(() => (window as any).crop.moveBy(40, 0));
    await b.page.evaluate(() => (window as any).crop.turnTo(20));
    const [one, two]: Crop[] = await Promise.all(clients.map(({ page }) => page.evaluate(() => (window as any).crop.crop())));
    await a.page.keyboard.press("Enter");
    await everywhere("photo", "imageCrop", one);
    // b is still cropping, and sees its own hands.
    expect(await b.page.evaluate(() => (window as any).crop.crop())).toEqual(two);
    await settled(b);
    await showsPart(b, two, FRAME, [2000, 1500], "b's own crop while a's arrives");
    await b.page.keyboard.press("Enter");
    await everywhere("photo", "imageCrop", two);
    await settled(a);
    await showsPart(a, two, FRAME, [2000, 1500], "on a's screen");
    expect(await step(b, "undo")).toBe(true);
    await everywhere("photo", "imageCrop", one);

    // An undo by one while the other crops draws every note again: the crop goes on.
    await a.page.evaluate(() => (window as any).content.openCrop((window as any).live.nodes.one("photo")));
    await opened(a);
    await a.page.evaluate(() => (window as any).crop.turnTo(-30));
    expect(await step(b, "redo")).toBe(true);
    await expect.poll(() => option(a, "photo", "imageCrop")).toEqual(two);
    await a.page.waitForTimeout(300);
    const three = await a.page.evaluate(() => (window as any).crop.crop());
    expect(three.rotate).toBe(-30);
    await a.page.keyboard.press("Enter");
    await everywhere("photo", "imageCrop", three);

    await change(a, { kind: "update_nodes", target: { ids: ["w"] }, changes: { text: LONG } });
    await expect.poll(() => option(b, "w", "textSet")).toBeTruthy();
    await everywhere("w", "textSet", await option(a, "w", "textSet"));
    const lines = async (client: Client) => (await drawn(client) as any).w.lines;
    expect(await lines(b)).toEqual(await lines(a));
    // The one who only watched wrote nothing about the words.
    expect((await b.page.evaluate(() => (window as any).sent)).filter((pkg: any) => pkg.data?.id === "w")).toEqual([]);
  } finally {
    await Promise.all(clients.map(({ context }) => context.close()));
  }
});

test("an export draws the crop as the canvas does", async ({ browser }) => {
  const { client } = await withPhoto(browser, { imageCrop: { ...START, rotate: 30, flipX: true } }), { page } = client;
  for (const mode of ["canvas", "portable", "designTools"]) {
    await page.evaluate(async (mode) => {
      const { exportSVG } = await import(/* @vite-ignore */ "/src/index.ts" as string), w = window as any, svg = exportSVG(w.live, { mode });
      document.getElementById("copy")?.remove();
      const box = new DOMParser().parseFromString(svg, "image/svg+xml").documentElement.getAttribute("viewBox")!.split(/[\s,]+/).map(Number);
      const image = new Image();
      image.id = "copy";
      // The file as another program opens it, laid over the canvas at the canvas's own scale.
      image.style.cssText = `position:fixed;z-index:99;left:${box[0] + 100}px;top:${box[1] + 60}px;width:${box[2]}px;height:${box[3]}px;max-width:none`;
      image.src = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
      document.body.append(image);
      await image.decode();
    }, mode);
    await page.waitForTimeout(300);
    await showsPart(client, { ...START, rotate: 30, flipX: true }, FRAME, [2000, 1500], `the ${mode} export`);
  }
  await client.context.close();
});

// Photographs of a person's own, from a folder: DESIGN_PHOTOS=<dir>. Each is cropped, and the frame compared with the same part drawn by a 2D canvas.
const PHOTOS = process.env.DESIGN_PHOTOS;
test("real photographs", async ({ browser }) => {
  test.skip(!PHOTOS, "DESIGN_PHOTOS names no folder of pictures");
  test.setTimeout(180_000);
  for (const name of readdirSync(PHOTOS!).filter((name) => /\.(jpe?g|png|webp)$/i.test(name))) {
    const type = /png$/i.test(name) ? "png" : /webp$/i.test(name) ? "webp" : "jpeg", url = `data:image/${type};base64,${readFileSync(join(PHOTOS!, name)).toString("base64")}`;
    const client = await open(browser, doc()), { page } = client;
    const size = await page.evaluate(async (url) => { const image = new Image(); image.src = url; await image.decode(); return [image.naturalWidth, image.naturalHeight] as [number, number]; }, url);
    for (const turned of [{}, { rotate: 17, flipX: true }]) {
      const crop = part(size, FRAME, 0.6, turned);
      await page.evaluate(async (json) => { const w = window as any; await w.slate.loadJSON(json); await w.live.whenBuilt?.(); w.live.canvas.viewbox(-100, -60, 1000, 720); }, JSON.stringify(doc(on({ id: "photo", ...FRAME, image: url, imageOrigWidth: size[0], imageOrigHeight: size[1], imageCrop: crop }))));
      await page.waitForTimeout(700);
      const corner = at(FRAME.x, FRAME.y), shot = (await page.screenshot({ clip: { ...corner, width: 400, height: 300 } })).toString("base64");
      const off = await page.evaluate(async ({ shot, url, crop, size }) => {
        const read = async (src: string) => { const image = new Image(); image.src = src; await image.decode(); return image; };
        const pixels = (draw: (pen: CanvasRenderingContext2D) => void) => { const canvas = document.createElement("canvas"); canvas.width = 400; canvas.height = 300; const pen = canvas.getContext("2d")!; pen.imageSmoothingQuality = "high"; draw(pen); const small = document.createElement("canvas"); small.width = 100; small.height = 75; const sp = small.getContext("2d")!; sp.imageSmoothingQuality = "high"; sp.drawImage(canvas, 0, 0, 100, 75); return sp.getImageData(4, 4, 92, 67).data; };
        const [screen, photo] = [await read(`data:image/png;base64,${shot}`), await read(url)];
        const a = pixels((pen) => pen.drawImage(screen, 0, 0)), b = pixels((pen) => {
          const [w, h] = [400 / (crop as any).w, 300 / (crop as any).h];
          pen.translate(200, 150); pen.rotate((((crop as any).rotate ?? 0) * Math.PI) / 180); pen.scale((crop as any).flipX ? -1 : 1, 1); pen.translate(-200, -150);
          pen.drawImage(photo, -(crop as any).x * w, -(crop as any).y * h, w, h);
        });
        let sum = 0;
        for (let i = 0; i < a.length; i += 1) sum += Math.abs(a[i] - b[i]);
        return sum / a.length;
      }, { shot, url, crop, size });
      console.log(`${browser.browserType().name()} ${name} ${size.join("x")} ${JSON.stringify(turned)}: off by ${off.toFixed(2)} of 255`);
      expect(off, name).toBeLessThan(6);
    }
    await client.context.close();
  }
});
