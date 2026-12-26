// A page that plays by a clock of its own (src/solid/view/solid-timed.ts), as it is drawn: what comes inside a shot, a
// thing moved by hand, words the page writes, and light that is seen. Any second is one picture however it is come to.
import { expect, test, type Page } from "@playwright/test";

test.use({ viewport: { width: 1000, height: 640 }, deviceScaleFactor: 1, launchOptions: async ({ browserName }, use) => { await use(browserName === "chromium" ? { args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])] } : {}); } });
let wrong: string[] = [];
test.beforeEach(() => { wrong = []; });
test.afterEach(() => { expect(wrong).toEqual([]); });

const NOTES = [
  { id: "a", x: 0, y: 0, w: 160, h: 100, backgroundColor: "#d92626" }, { id: "b", x: 300, y: 0, w: 160, h: 100, backgroundColor: "#1f9d3a" }, { id: "c", x: 600, y: 0, w: 160, h: 100, backgroundColor: "#2452d8" },
];
const open = async (page: Page) => {
  page.on("pageerror", (error) => wrong.push(error.message.slice(0, 300)));
  page.on("console", (message) => { if (/shader|webgl/i.test(message.text()) && message.type() !== "info") wrong.push(message.text().slice(0, 300)); });
  await page.goto("/tests/harness/solid-view/index.html?bare&present&wait&slate=talk-system");
  await page.waitForFunction(() => (window as any).harness?.ready);
  await page.evaluate(async (notes) => {
    const w = window as any, { harness } = w, { note, slate } = await import("/tests/harness/solid-view/slates.ts" as any);
    harness.slate = slate(notes.map(({ id, x, y, w: width, h, ...more }: any) => note(id, x, y, width, h, more)));
    const view = harness.mount();
    view.invalidate = () => {};
    w.shotOf = { frame: { x: -120, y: -130, width: 1000, height: 640 }, rise: 1, tilt: 30, turn: 10 };
    await view.prepare(w.shotOf, {});
    await view.shot({ ...w.shotOf, rise: 0, tilt: 0, turn: 0 }, { ms: 0 });
    w.timed = await (await view.scenes()).timed();
    view.stage.keeping.add = () => {};
    let now = 1000;
    // A second of a step: made from where it sets out, at its own ms.
    w.second = (ms: number, cast: any = {}, before: any = {}, feel = "smooth") => {
      view.cast(before); void view.shot({ ...w.shotOf, tilt: 20 }, { ms: 0 });
      view.cast(cast); void view.shot(w.shotOf, { ms: 1000, feel, clock: () => ms });
      view.draw(now += 16); view.draw(now += 16);
      const { stage } = view, i = (id: string) => 4 * stage.view.content.entries.findIndex((e: any) => e.part?.noteIds.includes(id));
      return Object.fromEntries(["a", "b", "c"].map((id) => [id, { top: w.timed.top(id), ...w.timed.at(...(({ x, y, w: wide, h }) => [x + wide / 2, y + h / 2] as const)(notes.find((n: any) => n.id === id) as any), w.timed.top(id)), i: i(id) }]));
    };
  }, NOTES);
};
type Seen = Record<"a" | "b" | "c", { top: number; x: number; y: number }>;
const second = (page: Page, ms: number, cast: object = {}, before: object = {}, feel = "smooth"): Promise<Seen> => page.evaluate(([ms, cast, before, feel]) => (window as any).second(ms, cast, before, feel), [ms, cast, before, feel] as const);
/** The mean color of a patch, 9 across, at some places of the picture as it is now. */
const colors = async (page: Page, places: Array<{ x: number; y: number }>) => { const shot = await page.screenshot(); return page.evaluate(async ({ data, places }) => {
  const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode();
  const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0);
  return places.map(({ x, y }) => { const { data } = pen.getImageData(Math.round(x) - 4, Math.round(y) - 4, 9, 9), sum = [0, 0, 0]; for (let i = 0; i < data.length; i += 4) for (const k of [0, 1, 2]) sum[k] += data[i + k] / 81; return sum; });
}, { data: shot.toString("base64"), places }); };
const green = ([r, g, b]: number[]) => g > r + 40 && g > b + 30, blue = ([r, , b]: number[]) => b > r + 50;

test("a note that comes is not there before its time, is there after it, and any second is one picture however it is come to", async ({ page }) => {
  await open(page);
  // One comes on the way, one stands up a second after the camera has landed.
  const cast = { comes: [{ ids: ["b"], at: 500, ms: 110 }, { ids: ["c"], at: 2000, ms: 110, how: "stand" }] }, before = { hidden: ["b", "c"] };
  const at = await second(page, 3000, cast, before), [, b, c] = await colors(page, [at.a, at.b, at.c]);
  expect(green(b), String(b)).toBe(true); expect(blue(c), String(c)).toBe(true);
  const seen = new Map<number, Buffer>();
  for (const ms of [300, 700, 1500, 2060, 2400, 3000, 1500, 700, 2400, 300, 2060, 3000]) {
    const now = await second(page, ms, cast, before), [, two, three] = await colors(page, [now.a, now.b, now.c]);
    expect(green(two), `b at ${ms}: ${two}`).toBe(ms >= 700); if (ms !== 2060) expect(blue(three), `c at ${ms}: ${three}`).toBe(ms >= 2400);
    const picture = await page.screenshot(), was = seen.get(ms);
    if (was) expect(picture.equals(was), `second ${ms} again`).toBe(true); else seen.set(ms, picture);
  }
  // It goes past its height as it gets up, and lands on it.
  const full = (await second(page, 9000, cast, before)).c.top, tops = []; for (let ms = 2000; ms <= 2620; ms += 40) tops.push((await second(page, ms, cast, before)).c.top);
  expect(tops[0]).toBeLessThan(full * 0.1); expect(Math.max(...tops)).toBeGreaterThan(full * 1.03); expect((await second(page, 2621, cast, before)).c.top).toBeCloseTo(full, 6);
});

test("on a soft move, what comes on the way comes at its own second", async ({ page }) => {
  await open(page);
  const cast = { comes: [{ ids: ["b"], at: 600, ms: 20 }] }, before = { hidden: ["b"] };
  for (const [ms, there] of [[590, false], [640, true]] as const) { const at = await second(page, ms, cast, before, "soft"), [b] = await colors(page, [at.b]); expect(green(b), `${ms}: ${b}`).toBe(there); }
});

test("a thing moved by hand is on its way, and then in its place", async ({ page }) => {
  await open(page);
  const cast = { comes: [{ ids: ["b"], at: 1200, ms: 800, how: "move", by: [0, -260] }] };
  const home = (await second(page, 5000, cast)).b, [there] = await colors(page, [home]);
  expect(green(there)).toBe(true);
  await second(page, 1100, cast);
  const from = await page.evaluate(() => (window as any).timed.at(380, 310, (window as any).timed.top("b"))), [gone, low] = await colors(page, [home, from]);
  expect(green(gone), String(gone)).toBe(false); expect(green(low), String(low)).toBe(true);
  await second(page, 5000, cast);
  expect(green((await colors(page, [home]))[0])).toBe(true);
});

test("light that is seen lights the picture and nothing stays of it, and words the page writes are not drawn", async ({ page }) => {
  await open(page);
  const at = await second(page, 1500), plain = await page.screenshot(), places = [{ x: at.b.x, y: at.b.y }], sum = (c: number[]) => c[0] + c[1] + c[2], [dark] = await colors(page, places);
  await page.evaluate(() => { const w = window as any; w.now = [{ kind: "glow", place: [380, 50, 60], strength: 1, r: 120 }]; w.timed.lights(() => w.now); });
  await second(page, 1500);
  expect(sum((await colors(page, places))[0])).toBeGreaterThan(sum(dark) + 40);
  for (const light of [{ kind: "shaft", place: [380, 50, 500], strength: 1.2, r: 40, long: 480 }, { kind: "beam", place: [-100, 50, 160], strength: 1.2, long: 900, wide: 150, fall: 120, turn: 0 }]) {
    await page.evaluate((light) => { (window as any).now = [light]; }, light);
    await second(page, 1500);
    expect((await page.screenshot()).equals(plain), light.kind).toBe(false);
  }
  await page.evaluate(() => { (window as any).now = []; });
  await second(page, 1500);
  expect((await page.screenshot()).equals(plain)).toBe(true);
});

test("words the page writes are left out of the picture", async ({ page }) => {
  await open(page);
  const drawn = (cast: object) => page.evaluate(async (cast) => { const w = window as any, { stage } = w.harness.view; let words: string[] = []; const was = stage.fill.bind(stage); stage.fill = (sheets: any, todo: any, late: any) => { words = todo.words.map(({ key }: any) => key.split("\n")[1]); return was(sheets, todo, late); }; w.second(1500, cast); stage.fill = was; return words; }, cast);
  expect(await drawn({ quiet: ["b"], hidden: ["c"] })).not.toContain("b");
});
