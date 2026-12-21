import { test, expect } from "@playwright/test";

// A note's new shape takes the old one's place, whatever the note wears: an animated note kept its old outline, still
// moving, beside a new one that stood still, and a gradient covered the note's picture (both live until 2026-12-21).
const DOT = "data:image/svg+xml;base64," + Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><rect width="48" height="48" fill="#0000ff"/></svg>').toString("base64");

test.describe("a note's new shape takes the old one's place", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/test.html");
    await page.waitForFunction(() => (window as any).Slatebox);
    await page.evaluate(async () => {
      const sb = (window as any).Slatebox;
      const div = document.createElement("div");
      div.id = "slateCanvas";
      div.style.cssText = "width:900px;height:600px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
      document.body.appendChild(div);
      const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
      const at = { xPos: 300, yPos: 200, width: 240, height: 120, text: "Words" };
      (window as any).__note = (options: any) => { s.nodes.add(new sb.node({ id: "N", ...at, ...options })); return s.v2.nodes.one("N"); };
      (window as any).__outlines = () => {
        const g = document.querySelector('#slateCanvas [data-node-id="N"]')!;
        const hosts = [...g.querySelectorAll("[data-sb-animation-host]")] as SVGGElement[];
        return {
          outlines: g.querySelectorAll("path[data-node-background-path]").length,
          hosts: hosts.length,
          moving: hosts.map((h) => getComputedStyle(h).animationName),
          fill: g.querySelector("path[data-node-background-path]")!.getAttribute("fill"),
        };
      };
    });
  });

  test("an animated note: one outline, and the new one moves", async ({ page }) => {
    const seen = await page.evaluate(async () => {
      const w = window as any;
      const n = w.__note({ shape: "rectangle" });
      await new Promise((r) => setTimeout(r, 300));
      n.filters.applyAnimation("pulse", "vect");
      const out = [w.__outlines()];
      for (const to of ["circle", "hexagon"]) { n.setShape(to); out.push(w.__outlines()); }
      return out;
    });
    for (const [i, one] of seen.entries()) {
      expect(one, `shape ${i + 1}`).toMatchObject({ outlines: 1, hosts: 1, moving: ["sb-pulse"] });
    }
  });

  test("a gradient or a glow put on later leaves the note's picture on it", async ({ page }) => {
    const seen = await page.evaluate(async (image) => {
      const w = window as any;
      const n = w.__note({ shape: "rectangle", image, imageOrigWidth: 48, imageOrigHeight: 48, imageFit: "cover" });
      await new Promise((r) => setTimeout(r, 300));
      const out = [w.__outlines().fill];
      n.slate.invoker.onNodePaintChanged?.({ data: { id: "N", fillGradient: { angle: 90, stops: [{ color: "#ff0000", at: 0 }, { color: "#00ff00", at: 1 }] }, glow: { color: "#ff0000", size: 12 } } });
      await new Promise((r) => setTimeout(r, 300));
      const after = w.__outlines().fill;
      const id = after.match(/#([^)"]+)/)?.[1];
      return { before: out[0], after, holds: document.getElementById(id)?.tagName, options: !!n.options.fillGradient,
        without: (n.images.clear(), document.getElementById(w.__outlines().fill.match(/#([^)"]+)/)?.[1])?.tagName) };
    }, DOT);
    expect(seen.before).toContain("url(");
    expect(seen.options, "the gradient is kept for when the picture is taken away").toBe(true);
    expect(seen.holds, "the outline still shows the picture's pattern").toBe("pattern");
    expect(seen.without, "without its picture the note shows its gradient").toBe("linearGradient");
  });

  test("words are readable on the gradient once the picture is taken away", async ({ page }) => {
    const color = await page.evaluate(async (image) => {
      const w = window as any;
      const n = w.__note({ shape: "rectangle", fontColor: "#000000", image, imageOrigWidth: 48, imageOrigHeight: 48 });
      const dark = { angle: 90, stops: [{ color: "#101030", at: 0 }, { color: "#202020", at: 1 }] };
      await new Promise((r) => setTimeout(r, 300));
      n.slate.invoker.onNodePaintChanged({ data: { id: "N", fillGradient: dark } });
      const onPicture = n.options.fontColor;
      n.images.clear();
      await new Promise((r) => setTimeout(r, 200));
      return { onPicture, drawn: n.textElement.attr("fill") };
    }, DOT);
    expect(color.onPicture, "on the picture the words stay as chosen").toBe("#000000");
    expect(color.drawn.toLowerCase(), "on the dark gradient they are light").toMatch(/^#f/);
  });
});
