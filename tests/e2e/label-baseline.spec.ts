import { expect, test, type Page } from "@playwright/test";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A note's lines carry the text's baseline themselves (2026-12-22). WebKit (Safari on iPhone, iPad and Mac) does not
// pass dominant-baseline from a text to its lines, so there every centred label sat about a third of its size too high,
// and top-aligned ones too, on the canvas and in exported pictures. Chromium's drawing is the reference and must not
// change by a pixel.

const notes: any[] = [];
for (const [r, size] of [16, 32].entries()) for (const [c, lines] of [1, 3].entries()) for (const [k, align] of ["top", "middle", "bottom"].entries())
  notes.push({ options: { id: `${align}-${lines}-${size}`, text: lines === 1 ? "Gap" : "One\nTwo\nThree", x: 20 + (c * 3 + k) * 140, y: 20 + r * 250, width: 130, height: size === 16 ? 110 : 230, shape: "rectangle", fontSize: size, textYAlign: align } });

async function mount(page: Page) {
  await page.setViewportSize({ width: 900, height: 520 });
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async (nodes) => {
    const sb = (window as any).Slatebox, div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:900px;height:520px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false, viewPort: { showGrid: false } }, {}).init();
    (window as any).__s = s;
    await s.loadJSON(JSON.stringify({ options: { id: "grid", name: "grid" }, nodes }));
    for (const n of s.v2.nodes.allNodes) { n.backgroundRect.attr({ fill: "#ffffff", stroke: "#ffffff" }); n.textElement.attr({ fill: "#000000" }); }
    await new Promise((r) => setTimeout(r, 500));
  }, notes);
}

const boxes = (page: Page) => page.evaluate(() => (window as any).__s.v2.nodes.allNodes.map((n: any) => { const r = n.backgroundRect.node.getBoundingClientRect(); return { id: n.id, x: r.x, y: r.y, w: r.width, h: r.height }; }));

/** The first and last rows with ink inside each note, in CSS px from the note's top. */
const ink = (page: Page, png: Buffer, list: any[]) =>
  page.evaluate(async ({ data, list }) => {
    const img = new Image();
    img.src = "data:image/png;base64," + data;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.width; c.height = img.height;
    const g = c.getContext("2d")!;
    g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data, k = img.width / 900;
    return Object.fromEntries(list.map((b: any) => {
      let top = -1, bottom = -1;
      for (let y = Math.round((b.y + 3) * k); y < Math.round((b.y + b.h - 3) * k); y++)
        for (let x = Math.round((b.x + 4) * k); x < Math.round((b.x + b.w - 4) * k); x++) { const i = (y * c.width + x) * 4; if (d[i] < 110 && d[i + 1] < 110 && d[i + 2] < 110) { if (top < 0) top = y; bottom = y; break } }
      return [b.id, { top: top / k - b.y, bottom: bottom / k - b.y, h: b.h }];
    }));
  }, { data: png.toString("base64"), list });

test("every line of a label carries the text's baseline", async ({ page }) => {
  await mount(page);
  const odd = await page.evaluate(() => (window as any).__s.v2.nodes.allNodes.flatMap((n: any) => {
    const text = n.textElement.node, want = getComputedStyle(text).dominantBaseline;
    return [...text.querySelectorAll("tspan")].filter((t: any) => getComputedStyle(t).dominantBaseline !== want).map(() => n.id);
  }));
  expect(odd).toEqual([]);
});

/** Chromium's ink rows, from the note's top, for the top and bottom notes. */
const INK: Record<string, [number, number]> = {
  "top-1-16": [4.2, 16.2], "bottom-1-16": [84.2, 94.2], "top-3-16": [4.2, 51.2], "bottom-3-16": [47.2, 93.2],
  "top-1-32": [4, 30], "bottom-1-32": [181, 202], "top-3-32": [4, 99], "bottom-3-32": [106, 201],
};

test("labels sit where Chromium draws them: centred in the middle, hanging from the top, standing on the bottom", async ({ page }) => {
  await mount(page);
  const at = await ink(page, await page.screenshot(), await boxes(page));
  for (const n of notes) {
    const { id, textYAlign: align, fontSize: size } = n.options, r = at[id];
    expect(r.top, `${id} has ink`).toBeGreaterThan(0);
    if (align === "middle") expect(Math.abs((r.top + r.bottom) / 2 - r.h / 2), `${id} centred`).toBeLessThan(2.5);
    // A top label hangs under the top, a bottom one stands over the bottom: their ink where Chromium draws it (measured
    // there, 2026-12-22). The defect moved a top label's ink up against the edge and cut it off.
    const want = INK[id];
    if (want) {
      expect(Math.abs(r.top - want[0]), `${id} ink starts where Chromium's does`).toBeLessThan(2.5);
      expect(Math.abs(r.bottom - want[1]), `${id} ink ends where Chromium's does`).toBeLessThan(2.5);
    }
  }
});

test("an exported picture, drawn by this browser, has the labels where the canvas has them", async ({ page }) => {
  await mount(page);
  const list = await boxes(page);
  const canvas = await ink(page, await page.screenshot(), list);
  // The slate's own picture (exportPNG draws the exported SVG through an image like this), placed over the canvas.
  const png = await page.evaluate(async () => {
    const s = (window as any).__s.v2, svg: string = s.svg({});
    const host = document.createElement("img");
    host.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    await host.decode();
    const vb = (svg.match(/viewBox="([^"]+)"/) || [])[1]!.split(/[ ,]+/).map(Number);
    const first = s.nodes.allNodes[0].backgroundRect.node.getBoundingClientRect(), o = s.nodes.allNodes[0].options;
    const z = first.width / o.width;
    host.style.cssText = `position:fixed;z-index:5000;background:#fff;left:${first.x - (o.x - vb[0]) * z}px;top:${first.y - (o.y - vb[1]) * z}px;width:${vb[2] * z}px;height:${vb[3] * z}px`;
    document.body.appendChild(host);
    await new Promise((r) => setTimeout(r, 100));
    return true;
  });
  expect(png).toBe(true);
  const exported = await ink(page, await page.screenshot(), list);
  for (const n of notes) {
    const id = n.options.id;
    expect(Math.abs(exported[id].top - canvas[id].top), `${id} top`).toBeLessThan(2);
    expect(Math.abs(exported[id].bottom - canvas[id].bottom), `${id} bottom`).toBeLessThan(2);
  }
});

test("in Chromium the lines' own baseline changes no pixel", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Chromium is the reference drawing");
  await mount(page);
  const withIt = await page.screenshot();
  const count = await page.evaluate(() => { let k = 0; for (const t of document.querySelectorAll("#slateCanvas tspan[dominant-baseline]")) { t.removeAttribute("dominant-baseline"); k++ } return k; });
  expect(count).toBeGreaterThan(20);
  await page.waitForTimeout(100);
  expect((await page.screenshot()).equals(withIt)).toBe(true);
});

/**
 * The label's box in the note's own frame (so a turned note counts as upright) against the middle of the note's text
 * area (a linked note keeps room for its link; the shape's own box is where the area starts).
 */
const middles = (page: Page) => page.evaluate(() => Object.fromEntries((window as any).__s.v2.nodes.allNodes.map((n: any) => {
  const b = n.textElement.node.getBBox(), area = n.placeArea(), top = (n.backgroundRect.y?.() ?? 0) + area.y;
  return [n.id, +((b.y + b.height / 2) - (top + area.h / 2) - (n.options.textOffset?.y || 0)).toFixed(1)];
})));

test("linked, listed, turned and nudged notes keep their words in the middle", async ({ page }) => {
  await mount(page);
  await page.evaluate(async () => {
    const s = (window as any).__s.v2;
    for (const n of s.nodes.allNodes.slice()) s.removeNode(n.id);
    const add = (o: any) => s.addNode({ width: 180, height: 120, fontSize: 18, ...o }).ready;
    await add({ id: "linked", x: 20, y: 20, text: "Read the plan", link: { show: true, type: "url", data: "https://example.com" } });
    await add({ id: "list", x: 220, y: 20, text: "• one\n• two\n• three" });
    await add({ id: "turned", x: 420, y: 20, text: "Turned\nnote", rotate: { rotationAngle: 30 } });
    await add({ id: "upside", x: 620, y: 20, text: "Upside", rotate: { rotationAngle: 180 } });
    await add({ id: "nudged", x: 20, y: 220, text: "Nudged", textOffset: { x: 0, y: 20 } });
    await add({ id: "serif", x: 220, y: 220, text: "Serif 40", fontSize: 40, fontFamily: "Georgia", width: 260 });
    await add({ id: "mono", x: 520, y: 220, text: "Mono\n24", fontSize: 24, fontFamily: "Courier New" });
    await add({ id: "sizes", x: 20, y: 400, text: "Big\nsmall", textLines: [{ fontSize: 30 }, { fontSize: 13 }] });
    await add({ id: "hebrew", x: 220, y: 400, text: "שלום עולם" });
    await add({ id: "arabic", x: 420, y: 400, text: "مرحبا بالعالم", fontSize: 22 });
    await add({ id: "cjk", x: 620, y: 400, text: "你好世界\n日本語のテキスト", fontSize: 20 });
    await new Promise((r) => setTimeout(r, 400));
  });
  // Paragraphs of different sizes are stepped by their own sizes (applyLineStyles), which places the block off the
  // middle in Chromium too (a separate matter, by an amount that depends on when the fonts arrive): there every line
  // is held to the text's own baseline, which is what Chromium draws with.
  const all = await middles(page);
  for (const [id, off] of Object.entries(all)) if (id !== "sizes") expect(Math.abs(off as number), `${id} words in the middle`).toBeLessThan(2);
  const lines = await page.evaluate(() => { const t = (window as any).__s.v2.getNode("sizes").textElement.node, want = getComputedStyle(t).dominantBaseline; return Array.from(t.querySelectorAll("tspan")).map((l: any) => getComputedStyle(l).dominantBaseline === want); });
  expect(lines.length).toBeGreaterThan(1);
  expect(lines.every(Boolean), "each paragraph of its own size keeps the text's baseline").toBe(true);
});

test("a line's label sits in the middle of its chip", async ({ page }) => {
  await mount(page);
  const at = await page.evaluate(async () => {
    const s = (window as any).__s.v2;
    s.getNode("top-1-16").relationships.addAssociation(s.getNode("middle-3-16"), { id: "yes", label: "Yes" });
    await new Promise((r) => setTimeout(r, 400));
    const text = [...s.canvas.node.querySelectorAll("text")].find((t: any) => !t.closest("[data-node-id]") && t.textContent === "Yes") as SVGTextElement;
    const chip = text?.previousElementSibling as SVGGraphicsElement | null;
    if (!text || !chip) return null;
    const t = text.getBoundingClientRect(), c = chip.getBoundingClientRect();
    return { text: t.y + t.height / 2, chip: c.y + c.height / 2 };
  });
  expect(at, "a drawn line label").not.toBeNull();
  expect(Math.abs(at!.text - at!.chip)).toBeLessThan(2);
});

test("nothing of it is saved: a saved slate holds only what it held, and loads the same", async ({ page }) => {
  await mount(page);
  const saved: string = await page.evaluate(() => (window as any).__s.exportJSON());
  expect(saved).not.toContain("baseline");
  const keys = JSON.parse(saved).nodes.map((n: any) => Object.keys(n.options).sort().join());
  const first = await middles(page);
  await page.evaluate(async (j) => { await (window as any).__s.loadJSON(j); await new Promise((r) => setTimeout(r, 400)); }, saved);
  expect(JSON.parse(await page.evaluate(() => (window as any).__s.exportJSON())).nodes.map((n: any) => Object.keys(n.options).sort().join())).toEqual(keys);
  expect(await middles(page)).toEqual(first);
});

/** How far each top-aligned label's words reach above the line they hang from, as a share of their size. */
const hangs = (page: Page) => page.evaluate(() => (window as any).__s.v2.nodes.allNodes.filter((n: any) => n.options.text && n.options.textYAlign === "top").map((n: any) => {
  const t = n.textElement.node, b = t.getBBox(), size = Number(n.options.fontSize) || 14;
  return { id: n.id, above: +((Number(t.getAttribute("y")) - b.y) / size).toFixed(2) };
}));

test("a library infographic (How MCP works) draws its words where Chromium does", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async (json) => {
    const sb = (window as any).Slatebox, div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:1200px;height:900px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    (window as any).__s = s;
    await s.loadJSON(json);
    s.v2.fitToContent();
    await new Promise((r) => setTimeout(r, 1200));
  }, readFileSync(join(__dirname, "../fixtures/how-mcp-works-slate.json"), "utf8"));
  if (process.env.LABEL_PICTURES) {
    mkdirSync("diag-out", { recursive: true });
    writeFileSync(`diag-out/how-mcp-works-${test.info().project.name}.png`, await page.screenshot());
  }
  const list = await hangs(page);
  expect(list.length).toBeGreaterThan(20);
  // Chromium hangs a line's words about a fifth of their size above its hanging line; WebKit without the lines' own
  // baseline put them a whole line higher.
  for (const { id, above } of list) expect(above, `${id} hangs from its line`).toBeLessThan(0.4);
});

test("top-aligned labels of every size hang from their line", async ({ page }) => {
  await mount(page);
  for (const { id, above } of await hangs(page)) expect(above, id).toBeLessThan(0.4);
});

test("an exported SVG carries the baseline on every line, for Safari, Keynote and Preview", async ({ page }) => {
  await mount(page);
  const svg: string = await page.evaluate(() => (window as any).__s.v2.svg({}));
  const lines = svg.match(/<tspan\b[^>]*>/g) ?? [];
  expect(lines.length).toBeGreaterThan(20);
  expect(lines.filter((t) => !/dominant-baseline="(central|hanging|auto)"/.test(t))).toEqual([]);
});

test("a design's 148-unit headline stays inside its note above the smaller line, on the canvas and in exportPNG's picture", async ({ page }) => {
  await mount(page);
  const r = await page.evaluate(async () => {
    const s = (window as any).__s.v2;
    for (const n of s.nodes.allNodes.slice()) s.removeNode(n.id);
    const add = (o: any) => s.addNode({ textYAlign: "top", backgroundColor: "#ffffff", ...o }).ready;
    await add({ id: "head", x: 0, y: 0, width: 900, height: 190, text: "Launch", fontSize: 148 });
    await add({ id: "sub", x: 0, y: 200, width: 900, height: 60, text: "A smaller line under it", fontSize: 28 });
    await add({ id: "spaced", x: 0, y: 280, width: 900, height: 200, text: "Spaced out\nand airy\nlines", fontSize: 30, letterSpacing: 6, lineHeight: 1.8 });
    for (const n of s.nodes.allNodes) { n.backgroundRect.attr({ fill: "#ffffff", stroke: "#ffffff" }); n.textElement.attr({ fill: "#000000" }); }
    await new Promise((q) => setTimeout(q, 400));
    const vb = (s.svg({}).match(/viewBox="([^"]+)"/) || [])[1].split(/[ ,]+/).map(Number);
    const data: string = await s.png({ scale: 1 });
    const img = new Image();
    img.src = data.startsWith("data:") ? data : "data:image/png;base64," + data;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.width; c.height = img.height;
    const g = c.getContext("2d")!;
    g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data, k = img.width / vb[2];
    // Rows with ink, in slate units.
    const rows: number[] = [];
    for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) { const i = (y * c.width + x) * 4; if (d[i] < 110 && d[i + 1] < 110 && d[i + 2] < 110) { rows.push(y / k + vb[1]); break } }
    const box = (id: string) => { const n = s.getNode(id), t = n.textElement.node.getBBox(); return { top: n.options.y, bottom: n.options.y + n.options.height, inkTop: t.y + n.options.y, inkBottom: t.y + t.height + n.options.y }; };
    return { rows, head: box("head"), sub: box("sub"), spaced: box("spaced") };
  });
  // In the picture: the headline's first ink is where Chromium has it, its tallest letters 0.15 of its size over the
  // note's top (WebKit without the lines' own baseline: 0.8), and between its words and the smaller line there are
  // empty rows.
  expect(Math.min(...r.rows)).toBeGreaterThanOrEqual(r.head.top - 0.25 * 148);
  const inked = new Set(r.rows.map((y) => Math.round(y)));
  const clear = Array.from({ length: r.sub.top + 4 - (r.head.top + 120) }, (_, i) => r.head.top + 120 + i).filter((y) => !inked.has(y));
  expect(clear.length, "empty rows between the headline's words and the smaller line").toBeGreaterThan(2);
  // On the canvas: each label hangs from its line (as in the other notes), and none reaches the next note.
  for (const { id, above } of await hangs(page)) expect(above, id).toBeLessThan(0.4);
  expect(r.head.inkBottom).toBeLessThan(r.sub.top);
  expect(r.sub.inkBottom).toBeLessThan(r.spaced.top);
});
