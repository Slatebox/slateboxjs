// Heights that are numbers (SolidCast.exact, presenting.exact, SolidShot.shadow): what is drawn is the height the slate
// says, to scale at every moment of a move. Read from the triangles that are drawn and from the picture itself.
import { expect, test, type Page } from "@playwright/test";
import { GRAPHICS_REMARK } from "../harness/solid-view/graphics-remark";

test.use({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 1, launchOptions: async ({ browserName }, use) => { await use(browserName === "chromium" ? { args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", "--font-render-hinting=none", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])] } : {}); } });

let wrong: string[] = [];
test.beforeEach(() => { wrong = []; });
test.afterEach(() => { expect(wrong).toEqual([]); });

/** Six columns in a row, each of another height and of a form that a talk would make a dome, a ball, a gem, a cushion or a bar of; a stack of three; a card and a title that would get up; one that lies over the card's edge and would be laid on top of it; and one that is not there yet. */
const TALL: Record<string, number> = { bar: 688, dome: 344, ball: 172, gem: 86, soft: 240, plain: 500, base: 60, middle: 120, top: 30, card: 45, over: 20, late: 300 };
const RED = "#ff0000";
const open = async (page: Page, exact: boolean) => {
  page.on("pageerror", (error) => wrong.push(error.message.slice(0, 300)));
  page.on("console", (message) => { if (/shader|webgl/i.test(message.text()) && message.type() !== "info" && !GRAPHICS_REMARK.test(message.text())) wrong.push(message.text().slice(0, 300)); });
  await page.goto("/tests/harness/solid-view/index.html?bare&present&wait");
  await page.waitForFunction(() => (window as any).harness?.ready);
  await page.evaluate(async ({ TALL, RED, exact }) => {
    const { note, slate } = await import("/tests/harness/solid-view/slates.ts" as any), w = window as any, { harness } = w;
    const column = (id: string, i: number, more: object = {}) => note(id, i * 200, 0, 100, 100, { shape: "rectangle", backgroundColor: RED, solidThickness: TALL[id], solidBase: 0, ...more });
    const nodes = [
      column("bar", 0), column("dome", 1, { shape: "ellipse", solidForm: "dome" }), column("ball", 2, { shape: "circle", solidForm: "ball" }), column("gem", 3, { shape: "diamond", solidForm: "gem" }), column("soft", 4, { shape: "roundedrectangle", solidForm: "puff" }), column("plain", 5),
      column("late", 6), note("base", 0, -900, 300, 200, { solidThickness: TALL.base, solidBase: 0 }), note("middle", 30, -870, 200, 140, { solidThickness: TALL.middle, solidBase: TALL.base }), note("top", 60, -840, 100, 80, { solidThickness: TALL.top, solidBase: TALL.base + TALL.middle }),
      note("card", 500, -900, 400, 240, { text: "A card with words in it", solidThickness: TALL.card, solidBase: 0 }), note("over", 850, -850, 200, 100, { solidThickness: TALL.over, solidBase: 0 }), note("title", 0, 300, 900, 120, { text: "A title", fontSize: 80, backgroundColor: "transparent" }),
    ];
    harness.slate = slate(nodes);
    if (exact) harness.exact = nodes.map((each: any) => each.options.id);
    const view = harness.mount();
    view.invalidate = () => {};
    w.cast = { lit: ["bar", "dome", "base", "middle", "top"], hidden: ["late"], low: ["plain", "gem"], up: { dome: 160, bar: 16 }, exact };
    w.flat = { x: -200, y: -1000, width: 2560, height: 1440 };
    // From the side as low as the camera goes, and with no lens: a height is so many pixels, wherever it stands.
    w.side = { frame: { x: -500, y: -720, width: 2560, height: 1440 }, tilt: 86, turn: 0, lens: 0, rise: 1 };
    await view.prepare(w.side, w.cast);
    view.cast(w.cast);
    await view.shot({ frame: w.flat, rise: 0 }, { ms: 0 });
    w.play = (shot: object) => { const { stage } = view; stage.last = 0; void view.shot(shot); w.began = stage.moving.start; w.long = stage.moving.ms; };
    w.at = (u: number) => view.stage.draw(w.began + u * w.long);
    // The highest and the lowest of the triangles that are drawn for each note, where the shaders put them.
    w.drawn = () => {
      const { stage, scene, content } = view, { position, item } = scene.solid.geometry.attributes, out: Record<string, { foot: number; top: number; seen: number }> = {};
      content.entries.forEach((entry: any, n: number) => {
        if (!entry.part) return;
        let high = -Infinity;
        for (let i = 0; i < item.count; i++) if (item.getX(i) === n) high = Math.max(high, position.getZ(i));
        const { foot, tall, seen } = stage.noteNow(entry.key), hinge = stage.bodies.numbers(n)[0];
        out[entry.part.noteIds[0]] = { foot, top: hinge ? NaN : foot + high * tall, seen };
      });
      return out;
    };
  }, { TALL, RED, exact });
};
/** Where the red of a column begins and ends in a picture, in pixels. */
const columns = async (page: Page, ids: string[]) => {
  const shot = (await page.screenshot({ path: test.info().outputPath(`${ids.length}-${Date.now()}.png`) })).toString("base64");
  return page.evaluate(async ({ shot, ids }) => {
    const { harness } = window as any, { view } = harness, { project } = await import("/src/solid/view/camera.ts" as any), image = new Image();
    image.src = `data:image/png;base64,${shot}`; await image.decode();
    const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0);
    return Object.fromEntries(ids.map((id) => {
      const { xPos, width } = harness.slate.nodes.find((each: any) => each.options.id === id).options, at = project(view.camera, { width: innerWidth, height: innerHeight }, [xPos + width / 2, 0, 0]), { data } = pen.getImageData(Math.round(at.x), 0, 1, image.height), rows: number[] = [];
      for (let row = 0; row < image.height; row++) if (data[4 * row] > 60 && data[4 * row] > 2.5 * data[4 * row + 1] && data[4 * row] > 2.5 * data[4 * row + 2]) rows.push(row);
      return [id, rows.length];
    }));
  }, { shot, ids });
};

const FEET: Record<string, number> = { middle: TALL.base, top: TALL.base + TALL.middle };
test("nothing is raised, lowered, rounded or squashed, at rest and at every moment on the way up and back", async ({ page }) => {
  await open(page, true);
  await page.evaluate(() => { const w = window as any; w.play(w.side); });
  const check = async (what: string) => {
    const { drawn, rise } = await page.evaluate(() => { const w = window as any; return { drawn: w.drawn(), rise: w.harness.view.stage.noteNow("p:bar").tall }; });
    for (const [id, tall] of Object.entries(TALL)) {
      // The one little thing more is what keeps the painting order of things that lie on each other: a tenth of a unit.
      expect.soft(Math.abs(drawn[id].foot - (FEET[id] ?? 0) * rise), `${id} stands where it says, ${what}`).toBeLessThan(0.3);
      expect.soft(Math.abs(drawn[id].top - drawn[id].foot - tall * rise), `${id} is ${tall} high, ${what}`).toBeLessThan(0.01 * tall * rise + 1e-3);
    }
    return rise;
  };
  const rises: number[] = [];
  for (const u of [0, 0.2, 0.35, 0.5, 0.65, 0.8, 1]) { await page.evaluate((u) => (window as any).at(u), u); rises.push(await check(`${u} of the way up`)); }
  expect(rises.some((rise) => rise > 0.3 && rise < 0.7)).toBe(true);
  expect(rises.at(-1)).toBeCloseTo(1, 6);
  // Another step, with others lit and the late one there: nobody moves. And turned back half way down.
  await page.evaluate(() => { const w = window as any; w.harness.view.cast({ lit: ["gem", "late"], exact: true }); w.play(w.side); w.at(0.5); });
  expect(await check("half way to the next step")).toBeCloseTo(1, 6);
  await page.evaluate(() => { const w = window as any; w.at(1); w.play({ ...w.side, rise: 0 }); w.at(0.4); });
  await check("on the way down");
  await page.evaluate(() => { const w = window as any; w.play(w.side); });
  for (const u of [0, 0.3, 0.6]) { await page.evaluate((u) => (window as any).at(u), u); await check(`turned back, ${u} of the way`); }
});

test("in the picture a column is as many pixels high as its number, standing and half way", async ({ page }) => {
  await open(page, true);
  const ids = ["bar", "plain", "soft", "ball", "gem"];
  await page.evaluate(() => { const w = window as any; w.harness.view.cast({ exact: true }); return w.harness.view.shot(w.side, { ms: 0 }); });
  // What a column measures where the camera is now: its height, and its own 100 units from front to back, seen a little too.
  const pixels = (tall: number) => page.evaluate((tall) => { const { half, tilt } = (window as any).harness.view.camera, a = (tilt * Math.PI) / 180; return ((tall * Math.sin(a) + 100 * Math.cos(a)) * innerHeight) / (2 * half); }, tall);
  const standing = await columns(page, ids);
  for (const id of ids) expect.soft(Math.abs(standing[id] - await pixels(TALL[id])), `${id}, standing: ${standing[id]} pixels`).toBeLessThan(3);
  await page.evaluate(() => { const w = window as any; w.play({ ...w.side, rise: 0 }); w.at(0.45); });
  const rise = await page.evaluate(() => (window as any).harness.view.stage.noteNow("p:bar").tall), half = await columns(page, ids);
  expect(rise).toBeGreaterThan(0.2); expect(rise).toBeLessThan(0.8);
  for (const id of ids) expect.soft(Math.abs(half[id] - await pixels(TALL[id] * rise)), `${id}, at ${rise.toFixed(2)} of its height: ${half[id]} pixels`).toBeLessThan(3);
});

test("without it a talk plays as it did: lit ones float, others lie low, and forms are forms", async ({ page }) => {
  await open(page, false);
  const drawn = await page.evaluate(() => { const w = window as any; return w.harness.view.shot(w.side, { ms: 0 }).then(() => w.drawn()); });
  expect(drawn.dome.foot).toBeCloseTo(160, 3);
  expect(drawn.dome.top - drawn.dome.foot).toBeGreaterThan(1.1 * TALL.dome);
  expect(drawn.plain.top).toBeLessThan(0.2 * TALL.plain);
});

test("a step can have no shadow: the floor beside a tall thing is as light as anywhere, in every look", async ({ page }) => {
  await open(page, true);
  for (const look of ["day", "dusk", "paper"]) {
    const [without, dark] = await page.evaluate(async (look) => {
      const w = window as any, { view } = w.harness, out: number[] = [];
      for (const shadow of [false, undefined]) { view.cast({ exact: true }); await view.shot({ frame: w.flat, tilt: 20, rise: 1, look, shadow }, { ms: 0 }); const { u } = view.scene; out.push(Math.max(u.uShadow.value, u.uFloor.value)); }
      return out;
    }, look);
    expect(without).toBe(0); expect(dark).toBeGreaterThan(0.4);
  }
  // Up from the flat slate after a step that had one: none on the way either.
  expect(await page.evaluate(async () => {
    const w = window as any, { view } = w.harness, { u } = view.scene, seen: number[] = [];
    await view.shot({ frame: w.flat, tilt: 20, rise: 1, look: "dusk" }, { ms: 0 });
    await view.shot({ frame: w.flat, rise: 0 }, { ms: 0 });
    w.play({ frame: w.flat, tilt: 20, rise: 1, look: "dusk", shadow: false });
    for (let u01 = 0; u01 <= 1; u01 += 0.1) { w.at(u01); seen.push(u.uShadow.value * u.uLight.value, u.uFloor.value); }
    return Math.max(...seen);
  })).toBe(0);
  // And in the picture: with it there is something on the floor that is not there without it.
  const shots: Buffer[] = [];
  for (const shadow of [false, undefined]) { await page.evaluate((shadow) => { const w = window as any; return w.harness.view.shot({ frame: w.flat, tilt: 20, rise: 1, look: "day", shadow }, { ms: 0 }); }, shadow); shots.push(await page.screenshot({ path: test.info().outputPath(`shadow-${shadow}.png`) })); }
  const floor = await page.evaluate(async (shots) => {
    const read = async (data: string) => { const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0); return pen.getImageData(0, 0, c.width, c.height).data; };
    // White floor in the one, dark in the other.
    const [a, b] = [await read(shots[0]), await read(shots[1])]; let gone = 0;
    for (let i = 0; i < a.length; i += 4) if (a[i] > 235 && a[i + 1] > 235 && a[i + 2] > 235 && b[i] < 200 && b[i + 1] < 200 && b[i + 2] < 200) gone++;
    return gone;
  }, shots.map((shot) => shot.toString("base64")));
  expect(floor).toBeGreaterThan(5000);
});

test("the camera frames the tallest whole, on a wide screen and on a phone", async ({ page }) => {
  await open(page, true);
  for (const [width, height] of [[1440, 810], [390, 844]]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(150);
    const out = await page.evaluate(async ({ TALL }) => {
      const w = window as any, { view } = w.harness, { project } = await import("/src/solid/view/camera.ts" as any), found: string[] = [], room = 24;
      for (const [turn, tilt, lens] of [[0, 34, 0.5], [35, 62, 0.8], [-150, 20, 0.3], [0, 86, 1]]) {
        const cast = { lit: ["bar"], exact: true }, to = { turn, tilt, lens, rise: 1 }, frame = view.frameFor(to, cast, { top: room, right: room, bottom: room, left: room });
        view.cast(cast);
        await view.shot({ ...to, frame }, { ms: 0 });
        for (const x of [0, 100]) for (const y of [0, -100]) for (const z of [0, TALL.bar]) { const p = project(view.camera, { width: innerWidth, height: innerHeight }, [x, y, z]); if (p.x < room - 1.5 || p.y < room - 1.5 || p.x > innerWidth - room + 1.5 || p.y > innerHeight - room + 1.5) found.push(`${turn} ${tilt} ${lens}: ${[x, y, z]} is at ${Math.round(p.x)}, ${Math.round(p.y)}`); }
      }
      return found;
    }, { TALL });
    expect(out).toEqual([]);
  }
});
