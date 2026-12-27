// What a note is made of (glossy, glass, metal, glow) is seen in the 3D view as soon as it is chosen, on a computer and on a
// phone; and a slate where nobody chose one is drawn as it always was, without the file that draws them.
import { expect, test, type Page } from "@playwright/test";

test.use({ launchOptions: async ({ browserName }, use) => { await use(browserName === "chromium" ? { args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])] } : {}); } });
const SIZES = [["a computer", { width: 1440, height: 900 }, ""], ["a phone", { width: 390, height: 844 }, "&phone"]] as const;
const SURFACES = ["glossy", "glass", "metal", "glow"];

let wrong: string[] = [], fetched: string[] = [];
test.beforeEach(() => { wrong = []; fetched = []; });
test.afterEach(() => { expect(wrong).toEqual([]); });

const note = (id: string, xPos: number, yPos: number, width: number, height: number, more = {}) => ({ options: { id, text: "", xPos, yPos, width, height, shape: "roundedrectangle", vectorPath: "roundedrectangle", backgroundColor: "#dbe4f0", borderWidth: 0, fontSize: 44, fontColor: "#101010", fontFamily: "Arial", ...more }, relationships: { associations: [] } });
const still = async (page: Page, surfaces = false) => {
  await page.waitForFunction((wanted) => { const { engine, view } = (window as any).harness; return document.querySelector<HTMLElement>(".sbv")?.dataset.state === "still" && engine.builds > 0 && view.opened && !view.anim && (!wanted || view.scene.surfaces); }, surfaces);
  await page.waitForTimeout(500);
};
const open = async (page: Page, query: string, nodes: object[], background = "#ffffff", presents = false) => {
  page.on("pageerror", (error) => wrong.push(error.message.slice(0, 300)));
  page.on("console", (message) => { if (/shader|webgl|could not be loaded/i.test(message.text()) && message.type() !== "info") wrong.push(message.text().slice(0, 300)); });
  page.on("request", (request) => { if (/solid-surfaces/.test(request.url())) fetched.push(request.url()); });
  await page.goto(`/tests/harness/solid-view/index.html?bare&wait${query}`);
  await page.waitForFunction(() => (window as any).harness?.ready);
  await page.evaluate((slate) => { const { harness } = window as any; harness.slate = slate; harness.mount(); }, { options: { id: "s", name: "S", containerStyle: { backgroundColor: background }, viewPort: { gridSize: 10, snapToGrid: false } }, nodes });
  if (!presents) await still(page); // (a view that presents is prepared, step by step)
};
const choose = async (page: Page, ids: string[], form: string | null) => {
  await page.evaluate(([some, word]) => (window as any).harness.apply({ operations: [{ kind: "update_nodes", target: { ids: some }, changes: { solid: { form: word } } }] }), [ids, form] as const);
  await still(page, Boolean(form) && form !== "matte"); // (matte is how a note looks anyway: nothing is fetched for it)
};
/** The share of a note's box on the screen that differs by more than 12 of 255, and the pixels of a kind in a picture. */
const looked = (page: Page, id: string, shots: Buffer[]) => page.evaluate(async ([id, ...all]) => {
  const { view } = (window as any).harness, s = view.camera, t = (s.turn * Math.PI) / 180, k = (s.tilt * Math.PI) / 180, scale = innerHeight / 2 / s.half;
  const on = view.content.corners(new Set([id])).map(([x, y, z]: number[]) => { const p = [x - s.x, y - s.y, z - s.z]; return [innerWidth / 2 + (p[0] * Math.cos(t) + p[1] * Math.sin(t)) * scale, innerHeight / 2 - (-p[0] * Math.sin(t) * Math.cos(k) + p[1] * Math.cos(t) * Math.cos(k) + p[2] * Math.sin(k)) * scale]; });
  const [x0, y0, x1, y1] = [Math.min(...on.map((p: number[]) => p[0])), Math.min(...on.map((p: number[]) => p[1])), Math.max(...on.map((p: number[]) => p[0])), Math.max(...on.map((p: number[]) => p[1]))].map((v) => Math.round(v * devicePixelRatio));
  const read = async (data: string) => { const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0); return pen.getImageData(x0, y0, x1 - x0, y1 - y0).data; };
  const [one, two] = await Promise.all(all.map(read));
  let far = 0, dark = 0, red = 0;
  for (let i = 0; i < one.length; i += 4) {
    if (two && Math.max(...[0, 1, 2].map((c) => Math.abs(one[i + c] - two[i + c]))) > 12) far++;
    if (Math.max(one[i], one[i + 1], one[i + 2]) < 90) dark++;
    if (one[i] > 1.35 * one[i + 1] && one[i] > 1.35 * one[i + 2] && one[i] > 100) red++;
  }
  return { changed: far / (one.length / 4), dark, red };
}, [id, ...shots.map((shot) => shot.toString("base64"))]);

for (const [where, viewport, query] of SIZES) test.describe(`on ${where}`, () => {
  test.use({ viewport, deviceScaleFactor: 1 });

  test("every surface is seen where it is chosen, no other note changes, and Automatic brings back the same picture", async ({ page }) => {
    await open(page, query, [note("a", 0, 0, 260, 160, { text: "Word", backgroundColor: "#2f6fed", fontColor: "#ffffff" }), note("white", 0, 220, 260, 160, { text: "Word", backgroundColor: "#ffffff" }), note("other", 460, 0, 160, 160, { text: "Me", backgroundColor: "#f97316" })]);
    expect(fetched).toEqual([]);
    const before = await page.screenshot();
    await choose(page, ["a", "white"], "matte");
    expect(fetched, "matte is how a note looks anyway").toEqual([]);
    expect((await page.screenshot()).equals(before)).toBe(true);
    const seen: Buffer[] = [];
    for (const surface of SURFACES) {
      await choose(page, ["a", "white"], surface);
      const shot = await page.screenshot({ path: test.info().outputPath(`${surface}.png`) });
      for (const id of ["a", "white"]) {
        const { changed } = await looked(page, id, [shot, before]);
        console.log(where, surface, id, changed.toFixed(3));
        expect(changed, `${surface} on ${id}`).toBeGreaterThan(0.12);
        for (const [i, one] of seen.entries()) expect((await looked(page, id, [shot, one])).changed, `${surface} is not ${SURFACES[i]} on ${id}`).toBeGreaterThan(0.1);
      }
      if (surface !== "glow") expect((await looked(page, "other", [shot, before])).changed, `${surface} beside`).toBe(0);
      seen.push(shot);
    }
    expect(fetched.length).toBeGreaterThan(0);
    await choose(page, ["a", "white"], null);
    expect((await page.screenshot()).equals(before), "to the pixel").toBe(true);
  });

  test("words on glass and on metal can be read, on white and on a dark slate, and a note behind glass is seen", async ({ page }) => {
    for (const background of ["#ffffff", "#141a28"]) {
      const light = background === "#ffffff", ink = light ? "#101010" : "#ffffff";
      await open(page, query, [note("a", 0, 0, 300, 180, { text: "Word", backgroundColor: light ? "#ffffff" : "#dbe4f0", fontColor: "#101010" }), note("red", 0, 260, 200, 130, { backgroundColor: "#ff2222" }), note("plate", 70, 320, 240, 150, { backgroundColor: "#e8eef8", solidBase: 80, solidThickness: 16, fontColor: ink })], background);
      const plain = await page.screenshot(), { dark } = await looked(page, "a", [plain]), covered = (await looked(page, "plate", [plain])).red;
      expect(dark).toBeGreaterThan(150);
      for (const surface of ["glass", "metal", "glossy"]) {
        await choose(page, ["a"], surface);
        const now = (await looked(page, "a", [await page.screenshot()])).dark;
        console.log(where, background, surface, "word", dark, now);
        expect(now, `${surface} on ${background}`).toBeGreaterThan(0.6 * dark);
        if (light) expect(now, `${surface} on ${background}`).toBeLessThan(1.7 * dark);
      }
      await choose(page, ["plate"], "glass");
      const through = (await looked(page, "plate", [await page.screenshot({ path: test.info().outputPath(`through-${light ? "light" : "dark"}.png`) })])).red;
      console.log(where, background, "red through glass", covered, through);
      expect(through).toBeGreaterThan(1.2 * covered + 100);
    }
  });
});

/** Pixels of a kind in a place of the slate, given as a note's box is, on top of `id`; seen from above. */
const within = (page: Page, id: string, box: [x: number, y: number, w: number, h: number], shot: Buffer) => page.evaluate(async ([id, [x, y, w, h], data]) => {
  const { view } = (window as any).harness, s = view.camera, scale = innerHeight / 2 / s.half, top = Math.max(...view.content.corners(new Set([id])).map((p: number[]) => p[2])), t = (s.turn * Math.PI) / 180, k = (s.tilt * Math.PI) / 180;
  const on = [[x, -y], [x + w, -y - h]].map(([a, b]) => { const p = [a - s.x, b - s.y, top - s.z]; return [innerWidth / 2 + (p[0] * Math.cos(t) + p[1] * Math.sin(t)) * scale, innerHeight / 2 - (-p[0] * Math.sin(t) * Math.cos(k) + p[1] * Math.cos(t) * Math.cos(k) + p[2] * Math.sin(k)) * scale].map(Math.round); });
  const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0);
  const all = pen.getImageData(on[0][0], on[0][1], on[1][0] - on[0][0], on[1][1] - on[0][1]).data, out = { red: 0, blue: 0, all: all.length / 4, mean: [0, 1, 2].map((c) => Math.round(all.reduce((sum, v, i) => sum + (i % 4 === c ? v : 0), 0) / (all.length / 4))) };
  for (let i = 0; i < all.length; i += 4) { if (all[i] > all[i + 2] + 30) out.red++; if (all[i + 2] > all[i] + 60) out.blue++; }
  return out;
}, [id, box, shot.toString("base64")] as const);

test.describe("beside what is seen through, and in one plane", () => {
  test.use({ viewport: { width: 1200, height: 800 }, deviceScaleFactor: 1 });
  test("a surface is seen on a note that is half see-through itself, and a plain one beside it stays as it was", async ({ page }) => {
    await open(page, "", [note("half", 0, 0, 260, 160, { text: "Word", backgroundColor: "#2f6fed", opacity: 0.5 }), note("clear", 0, 220, 260, 160, { backgroundColor: "rgba(47,111,237,0.5)" }), note("other", 460, 0, 260, 160, { text: "Me", backgroundColor: "#f97316", opacity: 0.5 })]);
    const before = await page.screenshot();
    for (const surface of SURFACES) {
      await choose(page, ["half", "clear"], surface);
      const shot = await page.screenshot({ path: test.info().outputPath(`${surface}.png`) }), much = [];
      for (const id of ["half", "clear", "other"]) much.push((await looked(page, id, [shot, before])).changed);
      console.log("half see-through", surface, much.map((v) => v.toFixed(3)).join(" "));
      expect(Math.min(much[0], much[1]), surface).toBeGreaterThan(0.12);
      if (surface !== "glow") expect(much[2], `${surface} beside`).toBe(0);
    }
    await choose(page, ["half", "clear"], null);
    expect((await page.screenshot()).equals(before), "to the pixel").toBe(true);
  });

  test("glass is seen behind a note that is half see-through, and that one behind glass", async ({ page }) => {
    const [red, blue] = [{ backgroundColor: "#ff2222" }, { backgroundColor: "#2f6fed" }];
    await open(page, "", [note("low", 0, 0, 260, 160, { ...red, solidForm: "glass" }), note("high", 100, 60, 260, 160, { ...blue, opacity: 0.4, solidBase: 80 }), note("under", 600, 0, 260, 160, { ...blue, opacity: 0.6 }), note("lid", 700, 60, 260, 160, { ...red, solidForm: "glass", solidBase: 80 })]);
    await page.evaluate(() => (window as any).harness.view.view("top"));
    await still(page, true);
    const shot = await page.screenshot({ path: test.info().outputPath("both.png") }), seen = [await within(page, "high", [150, 90, 80, 50], shot), await within(page, "high", [280, 90, 60, 100], shot), await within(page, "lid", [750, 90, 80, 50], shot), await within(page, "lid", [880, 90, 60, 100], shot)];
    console.log("one behind the other", JSON.stringify(seen));
    // Where one lies over the other it has another color than beside it.
    const apart = (i: number) => Math.max(...[0, 1, 2].map((c) => Math.abs(seen[i].mean[c] - seen[i + 1].mean[c])));
    expect(apart(0), "the glass under it shows").toBeGreaterThan(20);
    expect(apart(2), "what is under the glass shows").toBeGreaterThan(20);
  });

  test("the rim and the border of a glass note stop where another note as high as it lies over it", async ({ page }) => {
    const flat = { solidBase: 0, solidThickness: 24 };
    await open(page, "", [note("a", 0, 0, 260, 160, { backgroundColor: "#2f6fed", solidForm: "glass", borderWidth: 6, borderColor: "#2f6fed", ...flat }), note("over", 160, 90, 260, 160, { backgroundColor: "#ffffff", ...flat })]);
    for (const angle of ["top", "corner"]) {
      await page.evaluate((to) => (window as any).harness.view.view(to), angle);
      await still(page, true);
      const shot = await page.screenshot({ path: test.info().outputPath(`${angle}.png`) });
      if (angle === "top") expect(await within(page, "over", [180, 110, 200, 100], shot)).toMatchObject({ blue: 0 });
    }
  });
});

test.describe("in the hand", () => {
  test.use({ viewport: { width: 1200, height: 800 } });
  test("a glass note is pressed, chosen and dragged like any other, and what is chosen is seen on it", async ({ page }) => {
    await open(page, "", [note("low", -80, -60, 200, 130, { backgroundColor: "#ff2222" }), note("plate", 0, 0, 300, 180, { text: "Lid", backgroundColor: "#8fb4ff", solidBase: 70, solidThickness: 16, solidForm: "glass" }), note("far", 420, 0, 160, 120)]);
    await still(page, true);
    const at = () => page.evaluate(() => { const { view } = (window as any).harness, s = view.camera, t = (s.turn * Math.PI) / 180, k = (s.tilt * Math.PI) / 180, scale = innerHeight / 2 / s.half, part = view.content.corners(new Set(["plate"])) as number[][], mid = [0, 1].map((i) => (Math.min(...part.map((p) => p[i])) + Math.max(...part.map((p) => p[i]))) / 2), p = [mid[0] - s.x, mid[1] - s.y, Math.max(...part.map((q) => q[2])) - s.z]; return { x: innerWidth / 2 + (p[0] * Math.cos(t) + p[1] * Math.sin(t)) * scale, y: innerHeight / 2 - (-p[0] * Math.sin(t) * Math.cos(k) + p[1] * Math.cos(t) * Math.cos(k) + p[2] * Math.sin(k)) * scale }; });
    const from = await at(), before = await page.screenshot();
    await page.mouse.click(from.x, from.y);
    await still(page);
    expect(await page.evaluate(() => [...(window as any).harness.view.content.selected])).toEqual(["plate"]);
    expect((await looked(page, "plate", [await page.screenshot(), before])).changed).toBeGreaterThan(0.005);
    await page.mouse.move(from.x, from.y); await page.mouse.down(); await page.mouse.move(from.x + 40, from.y + 30, { steps: 4 }); await page.mouse.move(from.x + 120, from.y + 60, { steps: 6 });
    const during = await page.screenshot();
    await page.mouse.up();
    await still(page);
    const { edits, x } = await page.evaluate(() => { const { harness } = window as any; return { edits: harness.calls.filter(([what]: [string]) => what === "edit").length, x: harness.slate.nodes.find((n: any) => n.options.id === "plate").options.xPos }; });
    expect(edits).toBe(1);
    expect(x).toBeGreaterThan(20);
    expect(during.equals(before)).toBe(false);
  });

  test("notes that go, and come back, leave the words on glass where they belong", async ({ page }) => {
    const all = [note("first", 0, 0, 220, 130, { text: "First", backgroundColor: "#f97316" }), note("a", 300, 0, 220, 130, { text: "MMMM", backgroundColor: "#dbe4f0", solidForm: "glass" }), note("b", 0, 220, 220, 130, { text: "i", backgroundColor: "#dbe4f0", solidForm: "glass" }), note("last", 300, 220, 220, 130, { text: "Last", backgroundColor: "#12a594" })];
    const show = async (ids: string[]) => { await page.evaluate((nodes) => { const { harness } = window as any; harness.slate = { ...harness.slate, nodes }; harness.view.refresh(); }, all.filter(({ options }) => ids.includes(options.id))); await page.waitForTimeout(600); await still(page, true); };
    page.on("console", (message) => { if (/could not build/.test(message.text())) wrong.push(message.text().slice(0, 300)); });
    await open(page, "", all);
    await still(page, true);
    const before = await page.screenshot(), seen = async (id: string, shot: Buffer) => (await looked(page, id, [shot])).dark, words = [await seen("a", before), await seen("b", before)];
    expect(words[0]).toBeGreaterThan(3 * words[1]);
    // The last one, then the first: every item after it has another number. Words are painted again only once the view is still, so that is held back here.
    await page.evaluate(() => { const { content } = (window as any).harness.view; content.painted = content.paint; content.paint = () => false; });
    for (const left of [["first", "a", "b"], ["a", "b"]]) {
      await show(left);
      const shot = await page.screenshot({ path: test.info().outputPath(`left-${left.length}.png`) }), now = [await seen("a", shot), await seen("b", shot)];
      console.log("words on glass", left.join(), words, now);
      for (const i of [0, 1]) expect(Math.abs(now[i] - words[i]), `${left.join()}: ${["a", "b"][i]}`).toBeLessThan(0.15 * words[0]);
    }
    await page.evaluate(() => { const { content } = (window as any).harness.view; content.paint = content.painted; });
    await show(["first", "a", "b", "last"]);
    expect((await page.screenshot()).equals(before), "to the pixel").toBe(true);
    await show(["first"]);
    expect(await page.evaluate(() => (window as any).harness.view.scene.surfaces.panes.visible)).toBe(false);
  });

  test("a word on glass is there while presenting, as it is on a plain note", async ({ page }) => {
    const seen: Record<string, number> = {};
    for (const form of ["slab matte", "slab glass"]) {
      await open(page, "&present", [note("a", 0, 0, 400, 240, { text: "Word", fontSize: 72, backgroundColor: "#ffffff", solidForm: form })], "#ffffff", true);
      await page.evaluate(async () => {
        const { view } = (window as any).harness, cast = { lit: ["a"] }, to = { turn: 13, tilt: 34, lens: 0.5, rise: 1, spread: 0 };
        await view.prepare({ frame: { x: -60, y: -60, width: 600, height: 400 }, rise: 0 }, cast);
        const shot = { ...to, frame: view.frameFor(to, cast, { top: 30, right: 30, bottom: 30, left: 30 }) };
        await view.prepare(shot, cast); view.cast(cast); await view.shot(shot, { ms: 0 });
        await new Promise((done) => setTimeout(done, 800));
      });
      const shot = await page.screenshot({ path: test.info().outputPath(`${form.split(" ")[1]}.png`) });
      seen[form] = await page.evaluate(async (data) => { const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0); const { data: all } = pen.getImageData(0, 0, c.width, c.height); let dark = 0; for (let i = 0; i < all.length; i += 4) if (Math.max(all[i], all[i + 1], all[i + 2]) < 90) dark++; return dark; }, shot.toString("base64"));
    }
    console.log("words while presenting", seen);
    expect(seen["slab matte"]).toBeGreaterThan(500);
    expect(seen["slab glass"]).toBeGreaterThan(0.8 * seen["slab matte"]);
  });
});
