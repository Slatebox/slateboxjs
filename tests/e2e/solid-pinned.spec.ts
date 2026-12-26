// "I don't think the camera is pinned because the shadows of the different objects seem to be cast at different locations"
// (a person who played with it, 2026-12-24). So: three notes at the heights 0, 100 and 200, looked at from every side,
// and read from the pixels where their shadows lie on the floor; and a fixed place of the floor, watched as the slate turns.
import { expect, test } from "@playwright/test";
import { Player, type Step } from "../harness/solid-view/player";

test.use({ viewport: { width: 1200, height: 800 }, hasTouch: true, launchOptions: async ({ browserName }, use) => { await use(browserName === "chromium" ? { args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", "--font-render-hinting=none", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])] } : {}); } });
test.skip(({ browserName }) => browserName !== "chromium", "the hands are made with Chrome's own protocol");

const box = (id: string, x: number, y: number, more: object = {}) => ({ id, x, y, w: 180, h: 110, shape: "rectangle", fill: "#12a594", ink: "#ffffff", text: "", ...more });
const three = { notes: [box("low", 0, 0), box("middle", 480, 120, { base: 100, fill: "#2f6fed" }), box("high", 60, 420, { base: 200, fill: "#f2715a" })], lines: [] };
const IDS = ["low", "middle", "high"], turn = (turn: number, tilt: number): Step => ({ do: "turn", turn, tilt });
interface Edge { id: string; way: string; off: number; pixel: number; dark: number; grain: number }

/** How far inside the edge is read. The strip beside a note that stands on the floor is not much wider than its edge is soft, so its middle is read some units in: the same in every view. */
const READ: Record<string, number> = { low: -3.5 };
/** Every edge that can be seen lies where the light puts it, to 2 units, a pixel, and what the light's own picture can tell (a step and a half of it). */
const amiss = (edges: Edge[], when: string) => edges.filter(({ id, off, pixel, grain }) => !(Math.abs(off - (READ[id] ?? 0)) <= 2 + pixel + 1.5 * grain)).map(({ id, way, off }) => `${when}: the shadow of ${id} ${Number.isNaN(off) ? "is missing" : `ends ${off} units from where it belongs`} (${way})`);

test("each shadow keeps its place on the floor from every side", async ({ page }) => {
  test.setTimeout(120_000);
  const player = new Player(page), wrong: string[] = [], seen = new Map<string, number>(), worst: Record<string, number> = {};
  let shots = 0;
  await player.start();
  await player.open(three);
  const look = async (when: string) => { const edges: Edge[] = await page.evaluate((ids) => (window as any).play.shadows(ids), IDS); for (const { id, off, pixel } of edges) { seen.set(id, (seen.get(id) ?? 0) + 1); if (Number.isFinite(off)) worst[id] = Math.max(worst[id] ?? 0, Math.abs(off - (READ[id] ?? 0))); } const bad = amiss(edges, when); wrong.push(...bad); if (bad.length && shots++ < 6) { await page.screenshot({ path: test.info().outputPath(`${when.replace(/\W+/g, "-")}.png`) }); console.log(when, JSON.stringify(edges)); } };
  const steps: Array<[string, Step]> = [["from the top", { do: "view", name: "top" }], ["corner", { do: "view", name: "corner" }]];
  for (const side of [0, 60, 130, -160, -100, -40]) for (const tilt of [20, 45, 62]) steps.push([`turned to ${side}, tilt ${tilt}`, turn(side, tilt)]);
  steps.push(["nearer", { do: "zoom", at: [0.5, 0.5], dy: -120, times: 2 }], ["panned", { do: "pan", path: [[80, 40], [160, 90]] }], ["much nearer", { do: "zoom", at: [0.6, 0.6], dy: -120, times: 3 }], ["far out", { do: "zoom", at: [0.5, 0.5], dy: 200, times: 4 }]);
  for (const [when, step] of steps) { await player.step(step); await look(when); }
  // …and while the hand is still turning.
  await player.step({ do: "view", name: "corner" });
  await page.mouse.move(1100, 60); await page.mouse.down();
  for (let i = 1; i <= 12; i++) { await page.mouse.move(1100 - 60 * i, 60 + 8 * i); await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))); await look(`while turning, move ${i}`); }
  await page.mouse.up();
  await page.screenshot({ path: test.info().outputPath("at-the-end.png") });
  console.log(`edges read: ${JSON.stringify([...seen])}; furthest from its place: ${JSON.stringify(worst)}`);
  for (const id of IDS) expect(seen.get(id) ?? 0, `edges of the shadow of ${id} that could be read`).toBeGreaterThan(8);
  expect(wrong).toEqual([]);
});

test("no shadow is cut off where the light ends, however near one looks", async ({ page }) => {
  test.setTimeout(120_000);
  const player = new Player(page), wrong: string[] = [];
  let read = 0;
  await player.start();
  await player.open({ ...three, notes: [...three.notes, box("far", 2600, 1500, { base: 400 })] });
  for (const tilt of [0, 40, 62]) for (const id of [...IDS, "far"]) for (const half of [160, 260, 420]) {
    await page.evaluate(([id, half, tilt]) => {
      const { harness, play } = window as any, { view } = harness, b = [...play.read().bodies.values()].find((one: any) => one.ids.includes(id)), z = (b.low[2] + b.high[2]) / 2;
      // Looked at: the shadow itself, on the floor.
      view.camera = { ...view.camera, turn: 30, tilt, half, x: (b.low[0] + b.high[0]) / 2 + 0.6265 * z, y: (b.low[1] + b.high[1]) / 2 - 0.241 * z, z: 0 };
      view.invalidate();
    }, [id, half, tilt] as const);
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    const edges: Edge[] = await page.evaluate((id) => (window as any).play.shadows([id]), id);
    read += edges.length;
    const bad = amiss(edges, `${id}, tilt ${tilt}, ${half * 2} units high`);
    if (bad.length && !wrong.length) await page.screenshot({ path: test.info().outputPath("first.png") });
    wrong.push(...bad);
  }
  expect(read, "edges that could be read").toBeGreaterThan(30);
  expect(wrong).toEqual([]);
});

test("turning goes about one place: it stays where it is, and a whole turn ends where it began", async ({ page }) => {
  const player = new Player(page), wrong: string[] = [];
  await player.start();
  const frame = () => page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  /** Where places of the floor and of the raised note are on the screen. */
  const where = () => page.evaluate(() => { const { play } = window as any; play.read(); return [[0, 0, 0], [570, -175, 0], [150, -475, 200], [900, -900, 0]].map((p) => { const { x, y } = play.seen(p); return [x, y]; }); });
  const middle = () => page.evaluate(() => { const { x, y, z } = (window as any).harness.view.camera; return [x, y, z]; });
  for (const tilt of [35, 55, 74]) for (const at of [[1150, 40], [40, 760]]) {
    await player.open(three);
    await player.step(turn(27, tilt));
    const before = await where(), px = 1 / 0.35;
    let first: number[] | null = null;
    // Four strokes of 90 degrees, all the same way, as a hand turns a thing round.
    for (let stroke = 0; stroke < 4; stroke++) {
      const way = at[0] > 600 ? -1 : 1, [x, y] = at;
      await page.mouse.move(x, y); await page.mouse.down({ button: "right" });
      let own: number[] | null = null;
      for (let i = 1; i <= 6; i++) {
        await page.mouse.move(x + (way * 90 * px * i) / 6, y); await frame();
        const now = await middle();
        own ??= now; first ??= now;
        const off = Math.hypot(...now.map((v, k) => v - own![k]));
        if (off > 0.01) wrong.push(`tilt ${tilt}, stroke ${stroke + 1}: the middle of the turn moved by ${off.toFixed(1)} units under the hand`);
      }
      await page.mouse.up({ button: "right" });
      const now = await middle(), off = Math.hypot(...now.map((v, k) => v - first![k]));
      if (off > 1) wrong.push(`tilt ${tilt}, stroke ${stroke + 1}: turns about another place than the first stroke, ${off.toFixed(0)} units away`);
    }
    const after = await where(), most = Math.max(...after.map(([x, y], i) => Math.hypot(x - before[i][0], y - before[i][1])));
    if (most > 6) wrong.push(`tilt ${tilt}: after a whole turn the slate is ${most.toFixed(0)} px from where it was`);
  }
  expect(wrong).toEqual([]);
});

test("a raised note has no shade in the air round its foot, as if it stood there", async ({ page }) => {
  const player = new Player(page);
  await player.start();
  await player.open(three);
  await player.step(turn(0, 55));
  const [low, middle, high] = await Promise.all(IDS.map((id) => page.evaluate((id) => (window as any).play.footShade(id) as number, id)));
  await page.screenshot({ path: test.info().outputPath("at-the-end.png") });
  expect(low, "what stands on the floor has one").toBeGreaterThan(0.02);
  expect({ middle: middle.toFixed(3), high: high.toFixed(3) }).toEqual({ middle: "0.000", high: "0.000" });
});

// Two notes as high as each other share the plane of their tops, and where they line up that of a side: the graphics card
// can't tell which is in front, and tears what they share in stripes of both.
test("notes as high as each other show one color where they lie over each other, from every side and from near and far", async ({ page }) => {
  test.setTimeout(120_000);
  const player = new Player(page), wrong: string[] = [], forty = (id: string, x: number, y: number, fill: string) => box(id, x, y, { w: 200, h: 130, thickness: 40, fill });
  let places = 0;
  await player.start();
  await player.open({ notes: [forty("a", 0, 0, "#ffc53d"), forty("b", 120, 50, "#2f6fed"), forty("c", 40, 90, "#12a594")], lines: [] });
  for (const held of [null, "a"]) for (const tilt of [0, 20, 45, 62, 80]) for (const turn of [0, 33, 120]) for (const half of [150, 400, 1500]) {
    const seen: Array<{ front: string; back: string; one: number; two: number }> = await page.evaluate(([held, tilt, turn, half]) => {
      const { harness: { view }, play } = window as any;
      // (somebody else has it in the hand: what is drawn is the same as for one's own)
      view.setPeers(held ? [{ id: "p1", name: "Ada", color: "#ff0000", cursor: { x: -9000, y: 0 }, drag: { ids: [held], dx: 0, dy: 0 } }] : []);
      view.camera = { ...view.camera, tilt, turn, half };
      view.content.place();
      return play.torn(held ? [held] : undefined);
    }, [held, tilt, turn, half] as const);
    for (const { front, back, one, two } of seen) { places += one; if (two > 0.01 * (one + two)) wrong.push(`${held ? "in a hand, " : ""}tilt ${tilt}, turn ${turn}, ${half * 2} units high: ${back} shows through ${front} on ${two} of ${one + two} places`); }
  }
  await page.screenshot({ path: test.info().outputPath("at-the-end.png") });
  expect(places, "places that could be read").toBeGreaterThan(20_000);
  expect(wrong).toEqual([]);
});

// (found by a reader: a note was drawn nearer than it is to be in front of its equals, and came through what really stands before it)
test("what stands before a note hides it, also when that note lies over others as high as it is", async ({ page }) => {
  test.setTimeout(120_000);
  const player = new Player(page), wrong: string[] = [], forty = (id: string, x: number, y: number, fill: string) => box(id, x, y, { w: 200, h: 130, thickness: 40, fill });
  let places = 0;
  await player.start();
  // Three of one height over each other on a frame, a tall one close before them and one close beside, and one as high as they are before them.
  await player.open({ notes: [box("frame", -150, -60, { w: 900, h: 640, thickness: 12, fill: "#8a63d2" }), forty("a", 0, 0, "#ffc53d"), forty("b", 120, 50, "#2f6fed"), forty("c", 40, 90, "#12a594"), box("tall", 10, 226, { w: 240, h: 40, thickness: 110, fill: "#f2715a" }), box("beside", 326, 40, { w: 40, h: 150, thickness: 90, fill: "#5bd2f0" }), forty("equal", 270, 226, "#d6409f")], lines: [] });
  for (const held of [null, "a"]) for (const tilt of [0, 30, 45, 62, 74, 86]) for (const turn of [0, 20, 90, 200, 320]) for (const half of [200, 500, 1400]) {
    const { read, out }: { read: number; out: Record<string, number> } = await page.evaluate(([held, tilt, turn, half]) => {
      const { harness: { view }, play } = window as any;
      // (black: her frame round the note has a white rim, and red smoothed into white is the color of the tall note)
      view.setPeers(held ? [{ id: "p1", name: "Ada", color: "#000000", cursor: { x: -9000, y: 0 }, drag: { ids: [held], dx: 0, dy: 0 } }] : []);
      view.camera = { ...view.camera, tilt, turn, half, x: 160, y: -120, z: 20 };
      view.content.place();
      return play.strangers();
    }, [held, tilt, turn, half] as const);
    places += read;
    const when = `${held ? "in a hand, " : ""}tilt ${tilt}, turn ${turn}, ${half * 2} units high`;
    if (Object.values(out).some((many) => many > Math.max(1, 0.0006 * read)) && wrong.length < 6) await page.screenshot({ path: test.info().outputPath(`${when.replace(/\W+/g, "-")}.png`) });
    // (single places where a shade or a soft edge makes one note's color that of another are there with nothing behind them, too)
    for (const [what, many] of Object.entries(out)) if (many > Math.max(1, 0.0006 * read)) wrong.push(`${when}: ${what} at ${many} of ${read} places`);
  }
  console.log(`places read: ${places}`);
  expect(places, "places that could be read").toBeGreaterThan(100_000);
  expect(wrong).toEqual([]);
});

test("the note in front is one color from edge to edge: no line where a note under it ends", async ({ page }) => {
  const player = new Player(page), wrong: string[] = [], forty = (id: string, x: number, y: number, fill: string) => box(id, x, y, { w: 200, h: 130, thickness: 40, fill });
  let read = 0;
  await player.start();
  // Under the front one the first note ends at y 130, and the second one begins at x 120.
  await player.open({ notes: [forty("a", 0, 0, "#ffc53d"), forty("b", 120, -30, "#2f6fed"), forty("front", 40, 60, "#12a594")], lines: [] });
  for (const tilt of [0, 30, 45, 55, 62, 74]) for (const turn of [0, 20, 32, 90, 200, 320]) for (const half of [120, 200, 420]) {
    const { many, other }: { many: number; other: number } = await page.evaluate(([tilt, turn, half]) => {
      const { harness: { view }, play } = window as any;
      view.camera = { ...view.camera, tilt, turn, half, x: 140, y: -125, z: 40 };
      view.content.place();
      return play.across("front", 90, [-80, -170]);
    }, [tilt, turn, half] as const);
    read += many;
    if (other) wrong.push(`tilt ${tilt}, turn ${turn}, ${half * 2} units high: ${other} of ${many} pixels have another color`);
  }
  await page.screenshot({ path: test.info().outputPath("at-the-end.png") });
  expect(read).toBeGreaterThan(5000);
  expect(wrong).toEqual([]);
});

// (found by the same reader: tilted, wedges of one see-through note stood in the other, with the rims of what it covers)
test("of see-through notes as high as each other the one in front shows whole, and no rim or word of one under it", async ({ page }) => {
  test.setTimeout(120_000);
  const player = new Player(page), wrong: string[] = [], forty = (id: string, x: number, y: number, fill: string, more: object = {}) => box(id, x, y, { w: 200, h: 130, thickness: 40, fill, ...more });
  let read = 0;
  await player.start();
  for (const [what, clear] of [["all see-through", ["a", "b", "word", "front"]], ["a solid one before see-through ones", ["a", "b", "word"]], ["a see-through one between solid ones", ["b"]]] as const) {
    // On the way down the front one: the end of the first note, a long one with words that lies half under it, and the edge of the second.
    await player.open({ notes: [forty("a", 0, 0, "#ffc53d"), forty("b", 60, 150, "#2f6fed"), box("word", 50, 45, { w: 200, h: 70, thickness: 40, fill: "#f2715a", text: "WWWWWWWWWWWWW", ink: "#000000" }), forty("front", 40, 60, "#12a594")], lines: [] });
    await page.evaluate(async (clear) => {
      const { harness } = window as any;
      harness.view.destroy();
      for (const node of harness.slate.nodes) node.options.opacity = clear.includes(node.options.id) ? 0.5 : 1;
      harness.mount();
      while (!harness.view.opened || !harness.view.content.entries?.length) await new Promise((done) => setTimeout(done, 50));
      await new Promise((done) => setTimeout(done, 1200));
    }, clear as readonly string[]);
    for (const tilt of [0, 30, 45, 62, 74]) for (const turn of [0, 25, 90, 200, 320]) for (const half of [120, 260, 700]) {
      const { many, other }: { many: number; other: number } = await page.evaluate(([tilt, turn, half]) => {
        const { harness: { view }, play } = window as any;
        view.camera = { ...view.camera, tilt, turn, half, x: 140, y: -125, z: 40 };
        view.content.place();
        return play.across("front", 105, [-70, -180]);
      }, [tilt, turn, half] as const);
      read += many;
      if (other) wrong.push(`${what}, tilt ${tilt}, turn ${turn}, ${half * 2} units high: ${other} of ${many} pixels have another color`);
    }
    await page.evaluate(() => { const { view } = (window as any).harness; view.camera = { ...view.camera, tilt: 45, turn: 25, half: 260 }; view.content.place(); view.draw(performance.now()); });
    await page.screenshot({ path: test.info().outputPath(`${what.replace(/\W+/g, "-")}.png`) });
  }
  expect(read).toBeGreaterThan(8000);
  expect(wrong).toEqual([]);
});
