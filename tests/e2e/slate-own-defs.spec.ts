import { test, expect, type Page } from "@playwright/test";

// A photo, a gradient, a glow and an arrowhead are each drawn from a part kept in the slate's own <defs>. A drawing on a
// note may hold a <defs> too, and may come first on the slate: what belongs to the slate never goes there, or nowhere.
const PHOTO = "data:image/svg+xml;base64," + Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="50"><rect width="80" height="50" fill="orange"/></svg>').toString("base64");
const DRAWING = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 60"><defs><linearGradient id="mine"><stop offset="0" stop-color="#00aa00"/><stop offset="1" stop-color="#0000aa"/></linearGradient></defs><rect width="90" height="60" fill="url(#mine)"/></svg>';

const note = (id: string, xPos: number, yPos: number, more: object = {}) => ({ options: { id, xPos, yPos, width: 160, height: 100, text: "", backgroundColor: "#ffffff", ...more }, relationships: { associations: [] as object[] } });
const drawing = () => note("drawing", 100, 100, { svgContent: DRAWING });
const others = () => {
  const two = note("two", 600, 100, { backgroundColor: "#ff0000-#0000ff" });
  two.relationships.associations = [{ id: "line", parentId: "two", childId: "end", isActive: true, lineColor: "#333333", lineWidth: 3, showChildArrow: true }];
  return [
    note("photo", 350, 100, { image: PHOTO, imageOrigWidth: 80, imageOrigHeight: 50 }),
    two,
    note("end", 600, 300),
    note("gradient", 100, 300, { fillGradient: { type: "linear", angle: 90, stops: [{ offset: 0, color: "#ff8800" }, { offset: 1, color: "#8800ff" }] } }),
    note("glow", 350, 300, { glow: { color: "#ff0000", radius: 12, strength: 0.8 } }),
  ];
};

async function open(page: Page, nodes: object[], { ownNode = false } = {}) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async ({ nodes, ownNode }) => {
    // The main entry puts the engine's Node on the window; a page with the canvas entry alone keeps the browser's.
    if (ownNode) (window as any).Node = Object.getPrototypeOf(Element);
    const w = window as any;
    w.make = async (id: string, json: string) => {
      const div = document.createElement("div");
      div.id = id;
      div.style.cssText = "width:900px;height:500px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
      document.body.append(div);
      const made = await new w.Slatebox.slate({ container: id, allowCollaboration: false }, {}).init();
      await made.v2.loadJSON(json);
      return made.v2;
    };
    w.v = await w.make("one", JSON.stringify({ options: { id: "s", name: "s" }, nodes }));
  }, { nodes, ownNode });
  await page.waitForTimeout(400);
}

/** What each part of the slate points at that is not in the slate's own <defs>, and which parts are drawn. */
const look = (page: Page, slate = "v") => page.evaluate((slate) => {
  const root = (window as any)[slate].canvas.node as SVGSVGElement;
  const lost: string[] = [], drawn: string[] = [];
  for (const el of root.querySelectorAll("*")) {
    const name = el.closest("[data-node-id]")?.getAttribute("data-node-id") ?? "line";
    if (name === "drawing") continue;
    for (const attr of ["fill", "filter", "marker-end"]) {
      const id = /url\(["']?#([^"')]+)/.exec(el.getAttribute(attr) || (el as SVGElement).style.getPropertyValue(attr))?.[1];
      if (!id) continue;
      const part = document.getElementById(id);
      (part?.closest("defs")?.parentNode === root ? drawn : lost).push(`${name} ${attr}`);
    }
  }
  return { lost: [...new Set(lost)].sort(), drawn: [...new Set(drawn)].sort() };
}, slate);

const ALL = { lost: [], drawn: ["glow filter", "gradient fill", "line marker-end", "photo fill", "two fill"] };

for (const [where, ownNode] of [["the main entry", false], ["a page with the browser's own Node", true]] as const) {
  test.describe(`with a drawing that has its own <defs>, ${where}`, () => {
    test("a photo, gradients, a glow and an arrowhead are drawn, whichever comes first", async ({ page }) => {
      await open(page, [drawing(), ...others()], { ownNode });
      expect(await look(page)).toEqual(ALL);
      await open(page, [...others(), drawing()], { ownNode });
      expect(await look(page)).toEqual(ALL);
    });

    test("they stay when the drawing goes to the back, is deleted and comes back", async ({ page }) => {
      await open(page, [...others(), drawing()], { ownNode });
      await page.evaluate(() => { const v = (window as any).v; v.nodes.one("drawing").toBack(); v.nodes.one("photo").images.update(); });
      expect(await look(page)).toEqual(ALL);
      await page.evaluate(() => { const v = (window as any).v; v.removeNode("drawing"); });
      await expect.poll(() => page.locator('[data-node-id="drawing"]').count()).toBe(0);
      expect(await look(page)).toEqual(ALL);
      await page.evaluate(() => (window as any).v.undo());
      await expect.poll(() => page.locator('[data-node-id="drawing"]').count()).toBeGreaterThan(0);
      await page.waitForTimeout(400);
      expect(await look(page)).toEqual(ALL);
    });

    test("the photo's color is on the screen, in the export and in a copy, and what is stored is untouched", async ({ page }) => {
      await open(page, [drawing(), ...others()], { ownNode });
      const box = (await page.locator('[data-node-id="photo"]').first().boundingBox())!;
      const color = async (png: string, x: number, y: number) => page.evaluate(async ({ png, x, y }) => {
        const image = new Image(); image.src = png; await image.decode();
        const c = document.createElement("canvas"); c.width = image.width; c.height = image.height;
        const at = c.getContext("2d")!; at.drawImage(image, 0, 0);
        return [...at.getImageData(Math.round(x * image.width), Math.round(y * image.height), 1, 1).data].slice(0, 3);
      }, { png, x, y });
      const shot = "data:image/png;base64," + (await page.screenshot({ clip: box })).toString("base64");
      expect(await color(shot, 0.5, 0.5)).toEqual([255, 165, 0]);

      const { json, exported } = await page.evaluate(() => {
        const v = (window as any).v, out = v.svg({ skipOptimize: true });
        return { json: v.exportJSON() as string, exported: (out.svg ?? out) as string };
      });
      const parts = await page.evaluate((exported) => {
        const doc = new DOMParser().parseFromString(exported, "image/svg+xml");
        const ids = new Set([...doc.querySelectorAll("[id]")].map((e) => e.id));
        const asked = [...exported.matchAll(/url\((?:&quot;|["'])?#([^"')&]+)/g)].map((m) => m[1]);
        return { missing: asked.filter((id) => !ids.has(id)), pictures: doc.querySelectorAll("pattern image").length, arrows: doc.querySelectorAll("marker").length };
      }, exported);
      expect(parts).toEqual({ missing: [], pictures: 1, arrows: 1 });

      const stored = JSON.parse(json).nodes.find((n: any) => n.options.id === "photo").options;
      expect(stored.image).toBe(PHOTO);
      expect(JSON.parse(json).nodes.find((n: any) => n.options.id === "drawing").options.svgContent).toBe(DRAWING);
      await page.evaluate(async (json) => { const w = window as any; w.copy = await w.make("two-slates", json); }, json);
      await page.waitForTimeout(400);
      expect(await look(page, "copy")).toEqual(ALL);
      expect(await look(page)).toEqual(ALL);
    });
  });
}
