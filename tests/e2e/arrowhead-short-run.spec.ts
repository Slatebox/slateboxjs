import { test, expect } from "@playwright/test";

// An arrowhead longer than its line's last run pointed away from its note, on the canvas and in every picture made of it
// (2026-12-21): the line was stopped back past its own corner. Thick lines and notes close together, an arrowhead at both
// ends; the canvas, its SVG export and slateboxjs/lines (pictures drawn without a canvas) must agree.

const note = (id: string, xPos: number, yPos: number, lines: any[] = []) => ({
  options: { id, xPos, yPos, width: 140, height: 60, text: id, vectorPath: "rectangle", backgroundColor: "#fde68a" },
  relationships: { associations: lines, isLocked: false },
});
const line = (id: string, parentId: string, childId: string, lineWidth: number, lineType = "orthogonal", lineCurveType = "cubic") => ({
  id, parentId, childId, lineType, lineCurveType, lineWidth, lineColor: "#333333", lineOpacity: 1, lineEffect: "", showParentArrow: true, showChildArrow: true, isActive: true,
});
const slate = {
  options: { name: "Arrowheads" },
  nodes: [
    // side by side and one step down, 24 px apart: a last run of 12 px, an arrowhead of 30
    note("a", 80, 80, [line("thick", "a", "b", 8)]), note("b", 244, 130),
    // the same, a thin line, 14 px apart
    note("c", 80, 280, [line("thin", "c", "d", 3)]), note("d", 234, 330),
    // one under the other, 26 px apart
    note("e", 500, 80, [line("under", "e", "f", 8)]), note("f", 560, 166),
    // a straight line shorter than its two arrowheads
    note("g", 500, 300, [line("short", "g", "h", 8, "straight")]), note("h", 660, 300),
    // and one with all the room it needs
    note("i", 80, 480, [line("roomy", "i", "j", 8)]), note("j", 500, 560),
    // a quadratic curve, whose end was pulled back along its chord rather than its tangent, and a curve 20 px long
    note("k", 900, 80, [line("bow", "k", "l", 8, "curved", "quadratic")]), note("l", 1040, 240),
    note("m", 880, 420, [line("bent", "m", "n", 8, "curved")]), note("n", 1040, 440),
  ],
};

test("arrowheads point at their notes at both ends, on the canvas and in its export, on thick lines and close notes", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 800 });
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  const found = await page.evaluate(async (doc) => {
    const host = document.createElement("div");
    host.id = "slateCanvas";
    host.style.cssText = "width:1200px;height:800px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(host);
    const facade = await new (window as any).Slatebox.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    await facade.loadJSON(JSON.stringify(doc));
    await new Promise((r) => setTimeout(r, 900));
    const { slateLineLayout } = await import("/src/core/slateLines.ts" as any);
    const lines = slateLineLayout(doc).lines;
    const boxes = new Map(doc.nodes.map((n: any) => [n.options.id, n.options]));

    // where each arrowhead is as the browser draws it: from the path's end and direction (orient="auto") and its marker
    const heads = (root: ParentNode, of: string) => Array.from(root.querySelectorAll('path[connectortype="default"]')).flatMap((el) => {
      const path = el as SVGPathElement;
      const id = path.getAttribute("data-connection-id")!;
      const l = lines.find((x: any) => x.id === id);
      const total = path.getTotalLength();
      return (["start", "end"] as const).map((end) => {
        const url = path.getAttribute(`marker-${end}`) || "";
        const marker = root.querySelector(`[id="${url.replace(/^url\(["']?#|["']?\)$/g, "")}"]`);
        if (!marker) return { of, id, end, missing: url };
        const size = Number((marker.getAttribute("viewBox") || "0 0 0 0").split(/\s+/)[2]);
        const step = Math.min(0.2, total / 4);
        const at = path.getPointAtLength(end === "end" ? total : 0);
        const next = path.getPointAtLength(end === "end" ? total - step : step);
        const m = Math.hypot(at.x - next.x, at.y - next.y);
        const [ux, uy] = [(at.x - next.x) / m, (at.y - next.y) / m]; // away from the line: the way the arrowhead points
        const o: any = boxes.get(end === "end" ? l.to : l.from);
        const far = (k: number) => Math.hypot(Math.max(o.xPos - at.x - ux * k, 0, at.x + ux * k - o.xPos - o.width), Math.max(o.yPos - at.y - uy * k, 0, at.y + uy * k - o.yPos - o.height));
        const way = Array.from({ length: 41 }, (_, k) => far((size * k) / 40));
        const tip = [at.x + ux * size, at.y + uy * size];
        const pictured = (end === "end" ? l.arrowEnd : l.arrowStart).tip;
        return { of, id, end, reaches: Math.min(...way) < 1 && way[0] >= Math.min(...way), offPicture: Math.hypot(tip[0] - pictured[0], tip[1] - pictured[1]) };
      });
    });
    const canvas = heads(document.querySelector("#slateCanvas")!, "canvas");
    // (measured where it is in a page: a path that is not drawn has no length)
    const holder = document.createElement("div");
    holder.innerHTML = (facade.v2 ?? facade).svg({});
    document.body.appendChild(holder);
    const exported = heads(holder, "export");
    return [...canvas, ...exported];
  }, slate);
  await page.screenshot({ path: test.info().outputPath("arrowheads.png") });

  expect(found).toHaveLength(28);
  expect(found.filter((h: any) => h.missing !== undefined)).toEqual([]);
  expect(found.filter((h: any) => !h.reaches)).toEqual([]);
  expect(found.filter((h: any) => !(h.offPicture < 1))).toEqual([]);
});
