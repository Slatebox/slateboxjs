import { test, expect, type Page } from "@playwright/test";

// Owner report (slatebox.com, the "Listening lesson" slate, 2026-11-30): a wide rounded
// rectangle drew its corners as long ellipses, because one 100 x 60 path was stretched to
// the note's box. Each corner must be a quarter circle of 10px on screen at any size,
// after a resize, zoomed, and in the SVG export.

async function boot(page: Page) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async () => {
    const sb = (window as any).Slatebox;
    const div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:1200px;height:800px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    (window as any).s = s;
    s.nodes.add(new sb.node({ id: "Q", xPos: 100, yPos: 200, width: 732, height: 76, text: "Which two sounds ring longest?",
      shapeHint: "roundedRectangle", backgroundColor: "#2b4b3c", foregroundColor: "#fffbed", borderColor: "#2b4b3c", borderWidth: 1 }));
    await new Promise((r) => setTimeout(r, 400));
  });
}

/**
 * The top-right corner of note Q measured on screen, in canvas units: samples the outline
 * between the top edge and the right edge and returns the largest distance of any sample
 * from a 10px circle centred 10px in from both edges (0 for an exact corner), and the
 * corner's width and height.
 */
async function corner(page: Page) {
  return page.evaluate(() => {
    const path = document.querySelector('#slateCanvas [data-node-id="Q"] path[data-shape-path]') as SVGGeometryElement;
    const svg = document.querySelector("#slateCanvas svg") as SVGSVGElement;
    const rootInv = svg.getScreenCTM()!.inverse();
    const ctm = path.getScreenCTM()!;
    const toCanvas = (p: DOMPoint) => {
      const dp = svg.createSVGPoint();
      dp.x = p.x; dp.y = p.y;
      return dp.matrixTransform(ctm).matrixTransform(rootInv);
    };
    const total = path.getTotalLength();
    // About ten samples per pixel of outline, so the bend is measured to a tenth of a pixel.
    const n = Math.ceil(total * 10);
    const pts = Array.from({ length: n }, (_, i) => toCanvas(path.getPointAtLength((i / n) * total)));
    const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
    const left = Math.min(...xs), right = Math.max(...xs), top = Math.min(...ys), bottom = Math.max(...ys);
    // Canvas units per screen pixel undone: the canvas's own zoom.
    const zoom = svg.getScreenCTM()!.a;
    // The corner: the samples near the top-right that are on neither straight edge.
    const bend = pts.filter((p) => p.x > right - 30 && p.y < top + 30 && p.x < right - 1e-3 && p.y > top + 1e-3);
    const cx = right - 10, cy = top + 10;
    const off = Math.max(...bend.map((p) => Math.abs(Math.hypot(p.x - cx, p.y - cy) - 10)));
    const width = right - Math.min(...bend.map((p) => p.x));
    const height = Math.max(...bend.map((p) => p.y)) - top;
    return { off, width, height, box: [right - left, bottom - top], zoom, nested: path.closest("svg")!.getAttribute("viewBox") };
  });
}

test.describe("rounded rectangle corners", () => {
  test("a wide note's corners are 10px quarter circles: drawn, resized, zoomed", async ({ page }) => {
    await boot(page);
    const drawn = await corner(page);
    expect(drawn.nested).toBe("0 0 732 76");
    expect(drawn.box[0]).toBeCloseTo(732, 0);
    expect(drawn.off).toBeLessThan(0.05);
    expect(drawn.width).toBeCloseTo(10, 0);
    expect(drawn.height).toBeCloseTo(10, 0);

    await page.evaluate(() => (window as any).s.nodes.one("Q").v2.setSize(1400, 120));
    const resized = await corner(page);
    expect(resized.nested).toBe("0 0 1400 120");
    expect(resized.off).toBeLessThan(0.05);
    expect(resized.width).toBeCloseTo(10, 0);
    expect(resized.height).toBeCloseTo(10, 0);

    await page.evaluate(() => (window as any).s.v2.zoom(0.5));
    await page.waitForTimeout(300);
    const zoomed = await corner(page);
    expect(zoomed.off).toBeLessThan(0.05);
    expect(zoomed.width).toBeCloseTo(10, 0);

    await page.locator("#slateCanvas").screenshot({ path: test.info().outputPath("wide-rounded.png") });
  });

  test("the SVG export carries the exact corners", async ({ page }) => {
    await boot(page);
    const svg = await page.evaluate(() => (window as any).s.v2.svg());
    const d = await page.evaluate((text) => {
      const doc = new DOMParser().parseFromString(text, "image/svg+xml");
      const nested = [...doc.querySelectorAll("svg svg")].find((el) => el.getAttribute("viewBox") === "0 0 732 76");
      return nested?.querySelector("path")?.getAttribute("d") ?? null;
    }, svg);
    expect(d).not.toBeNull();
    const arcs = [...d!.matchAll(/A\s*([\d.]+)\s+([\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
    expect(arcs).toEqual([[10, 10], [10, 10], [10, 10], [10, 10]]);
  });
});
