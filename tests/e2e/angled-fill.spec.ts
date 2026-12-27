import { test, expect, type Page } from "@playwright/test";

// A first slate's fill of several colors, "90-#ff0000-#0000ff": the angle Slatebox 1 drew it at, counterclockwise from
// left to right (90 runs from the bottom up), then its colors, each with its place in percent when it says one. Read as
// pixels: on the canvas (loaded, and changed while it is open), in its SVG and PNG exports and in 3D, all the same.
test.use({ viewport: { width: 1200, height: 675 }, deviceScaleFactor: 1, launchOptions: async ({ browserName }, use) => { await use(browserName === "chromium" ? { args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"] } : {}); } });

type Rgb = [number, number, number];
const RED: Rgb = [255, 0, 0], GREEN: Rgb = [0, 255, 0], BLUE: Rgb = [0, 0, 255], WHITE: Rgb = [255, 255, 255], PALE: Rgb = [219, 234, 254];
/** How far along its colors a place of the note is (x and y from its top left corner, 0 to 1). */
const up = (_x: number, y: number) => 1 - y, right = (x: number) => x, left = (x: number) => 1 - x, corner = (x: number, y: number) => (x + 1 - y) / 2;
const FILLS: Array<{ fill: string; along: (x: number, y: number) => number; stops: Array<[number, Rgb]> }> = [
  { fill: "90-#ffffff-#dbeafe", along: up, stops: [[0, WHITE], [1, PALE]] },
  { fill: "90-#ff0000-#0000ff", along: up, stops: [[0, RED], [1, BLUE]] },
  { fill: "0-#ff0000-#0000ff", along: right, stops: [[0, RED], [1, BLUE]] },
  { fill: "180-#ff0000-#0000ff", along: left, stops: [[0, RED], [1, BLUE]] },
  { fill: "45-#ff0000-#0000ff", along: corner, stops: [[0, RED], [1, BLUE]] },
  { fill: "#ff0000-#0000ff", along: right, stops: [[0, RED], [1, BLUE]] },
  { fill: "90-#ff0000-#00ff00-#0000ff", along: up, stops: [[0, RED], [0.5, GREEN], [1, BLUE]] },
  { fill: "90-#ff0000-#00ff00:20-#0000ff", along: up, stops: [[0, RED], [0.2, GREEN], [1, BLUE]] },
];
const SIZE = 200, FRAME = { x: 0, y: 0, width: 1200, height: 675 };
const boxOf = (i: number) => ({ x: 60 + (i % 4) * 280, y: 60 + Math.floor(i / 4) * 300 });
const PLACES = [[0.5, 0.95], [0.5, 0.8], [0.5, 0.5], [0.5, 0.05], [0.05, 0.5], [0.95, 0.5]] as const;

const slateOf = (fills: string[]) => ({
  options: { id: "angled", name: "Angled", containerStyle: { backgroundColor: "#ffffff" } },
  nodes: fills.map((fill, i) => ({ options: { id: `n${i}`, ...boxOf(i), width: SIZE, height: SIZE, shape: "rectangle", text: "", borderWidth: 0, borderColor: "transparent", backgroundColor: fill }, relationships: { associations: [] } })),
});
const wanted = ({ along, stops }: (typeof FILLS)[number], [x, y]: readonly [number, number]) => {
  const t = along(x, y), k = Math.max(1, stops.findIndex(([at]) => at >= t)), [a, from] = stops[k - 1], [b, to] = stops[k];
  return from.map((c, i) => Math.round(c + ((to[i] - c) * (t - a)) / (b - a)));
};
type Box = { x: number; y: number; width: number; height: number };
/** The colors of a picture at each place of each note, which stand in it at `boxes` (shares of the picture). */
const read = (page: Page, url: string, boxes: Box[]) => page.evaluate(async ({ url, boxes, places }) => {
  const image = new Image(); image.src = url; await image.decode();
  const c = document.createElement("canvas"); c.width = image.width; c.height = image.height;
  const pen = c.getContext("2d")!; pen.fillStyle = "#fff"; pen.fillRect(0, 0, c.width, c.height); pen.drawImage(image, 0, 0);
  return boxes.map((b) => places.map(([x, y]) => [...pen.getImageData(Math.round((b.x + x * b.width) * c.width), Math.round((b.y + y * b.height) * c.height), 1, 1).data.slice(0, 3)]));
}, { url, boxes, places: PLACES.map(([x, y]) => [x, y]) });
/** Where the notes stand in a picture of this part of the slate. */
const standIn = (part: Box) => FILLS.map((_, i) => ({ x: (boxOf(i).x - part.x) / part.width, y: (boxOf(i).y - part.y) / part.height, width: SIZE / part.width, height: SIZE / part.height }));
/** Where the canvas shows them, as shares of the page. */
const onCanvas = (page: Page): Promise<Box[]> => page.evaluate((count) => Array.from({ length: count }, (_, i) => {
  const n = (window as any).__s.v2.nodes.allNodes.find((one: any) => one.id === `n${i}`), b = ((n.contentPath ?? n.backgroundRect).node as Element).getBoundingClientRect();
  return { x: b.x / innerWidth, y: b.y / innerHeight, width: b.width / innerWidth, height: b.height / innerHeight };
}), FILLS.length);
/** Which places are more than `near` of 255 off, as sentences. */
const off = (seen: number[][][], near: number) => FILLS.flatMap((one, i) => PLACES.flatMap((place, k) => {
  const want = wanted(one, place), is = seen[i][k];
  return want.some((c, j) => Math.abs(c - is[j]) > near) ? [`${one.fill} at ${place}: ${is}, not ${want}`] : [];
}));
const told = (what: string, seen: number[][][]) => console.log(`${what}: ${FILLS.map(({ fill }, i) => `${fill} bottom ${seen[i][0]} middle ${seen[i][2]} top ${seen[i][3]} left ${seen[i][4]} right ${seen[i][5]}`).join(" | ")}`);
const shot = async (page: Page) => `data:image/png;base64,${(await page.screenshot({ path: test.info().outputPath(`${Date.now()}.png`) })).toString("base64")}`;

async function open(page: Page, fills: string[]) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async ({ slate, FRAME }) => {
    const div = document.createElement("div"); div.id = "slateCanvas";
    div.style.cssText = `width:${FRAME.width}px;height:${FRAME.height}px;position:fixed;top:0;left:0;z-index:1000;background:#fff`;
    document.body.appendChild(div);
    const s = await new (window as any).Slatebox.slate({ container: "slateCanvas", allowCollaboration: false, viewPort: { showGrid: false } }, {}).init();
    (window as any).__s = s;
    await s.loadJSON(JSON.stringify(slate));
    await new Promise((r) => setTimeout(r, 500));
  }, { slate: slateOf(fills), FRAME });
}

test("the canvas draws an older fill at its angle, with all of its colors where they stand", async ({ page }) => {
  await open(page, FILLS.map(({ fill }) => fill));
  const seen = await read(page, await shot(page), await onCanvas(page));
  told("canvas", seen);
  expect(off(seen, 10)).toEqual([]);
  // stored as it was
  expect(await page.evaluate(() => JSON.parse((window as any).__s.v2.exportJSON()).nodes.map((n: any) => n.options.backgroundColor))).toEqual(FILLS.map(({ fill }) => fill));
});

test("a fill changed to one while the slate is open is drawn the same", async ({ page }) => {
  await open(page, FILLS.map(() => "#888888"));
  await page.evaluate((fills) => fills.forEach((fill, i) => (window as any).__s.v2.nodes.allNodes.find((n: any) => n.id === `n${i}`).setColors(fill)), FILLS.map(({ fill }) => fill));
  expect(off(await read(page, await shot(page), await onCanvas(page)), 10)).toEqual([]);
});

test("its SVG and PNG exports show what the canvas shows", async ({ page }) => {
  await open(page, FILLS.map(({ fill }) => fill));
  const made = await page.evaluate(async () => { const v2 = (window as any).__s.v2; const png = String(await v2.png({ scale: 1 })); return { svg: v2.svg({}) as string, png: png.startsWith("data:") ? png : `data:image/png;base64,${png}` }; });
  const [x, y, width, height] = /viewBox="([^"]+)"/.exec(made.svg)![1].split(/[\s,]+/).map(Number), boxes = standIn({ x, y, width, height });
  const svg = await read(page, `data:image/svg+xml;charset=utf-8,${encodeURIComponent(made.svg)}`, boxes), png = await read(page, made.png, boxes);
  told("svg", svg); told("png", png);
  expect({ svg: off(svg, 10), png: off(png, 10) }).toEqual({ svg: [], png: [] });
});

test("3D shows it as the canvas does", async ({ page }) => {
  await page.goto("/tests/harness/solid-view/index.html?bare&present&wait&slate=system");
  await page.waitForFunction(() => (window as any).harness?.ready);
  await page.evaluate(async ({ slate, FRAME }) => {
    const { harness } = window as any;
    harness.slate = slate;
    harness.mount().invalidate = () => {};
    const shot = { frame: FRAME, rise: 0, turn: 0 };
    await harness.view.prepare({ ...shot, rise: 1, tilt: 30 }, {});
    await harness.view.shot(shot, { ms: 0 });
  }, { slate: slateOf(FILLS.map(({ fill }) => fill)), FRAME });
  const seen = await read(page, await shot(page), standIn(FRAME));
  told("3D", seen);
  expect(off(seen, 14)).toEqual([]);
});

test("the ghost of the next note, at a plug, is filled with its first color", async ({ page }) => {
  await open(page, FILLS.map(({ fill }) => fill));
  const at = await page.evaluate(async () => {
    const { v2 } = (window as any).__s;
    v2.selectNodes([v2.nodes.allNodes.find((n: any) => n.id === "n1")]);
    await new Promise((r) => setTimeout(r, 300));
    const box = document.querySelector("#slateCanvas .connection-handle-right")!.getBoundingClientRect();
    return [box.x + box.width / 2, box.y + box.height / 2];
  });
  await page.mouse.move(at[0], at[1]);
  await expect.poll(() => page.evaluate(() => {
    const ghost = (window as any).__s.v2.nodes.allNodes.find((n: any) => n.id === "n1").connectionPreview?.node?.node as Element | undefined;
    return ghost && [ghost, ...ghost.querySelectorAll("path")].map((el) => el.getAttribute("fill")).filter(Boolean);
  })).toEqual(["#ff0000"]);
});
