// A slate that holds a drawing with too many repeated parts opens with everything else on it, as an icon and as artwork
// (src/operations/svg-parts.ts); and each icon is drawn with its own parts, whatever another one calls its own.
import { expect, test } from "@playwright/test";

test("the rest of a slate opens beside a drawing that repeats too much", async ({ page }) => {
  await page.goto("/test.html");
  const got = await page.evaluate(async () => {
    const { Slate } = await import(/* @vite-ignore */ "/src/index.ts" as string);
    const stage = () => {
      const el = document.createElement("div");
      el.style.cssText = "position:fixed;left:0;top:0;width:900px;height:600px;background:white";
      document.body.replaceChildren(el);
      return new Slate(el, { viewPort: { originalWidth: 900, originalHeight: 600 }, showZoom: false, showBirdsEye: false });
    };
    const often = (uses: number) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9"><defs><pattern id="a" width="2" height="2" patternUnits="userSpaceOnUse">${'<rect width="1" height="1"/>'.repeat(300)}</pattern></defs>${'<rect width="9" height="9" fill="url(#a)"/>'.repeat(uses)}</svg>`;
    const dot = (color: string) => `<svg xmlns="http://www.w3.org/2000/svg"><defs><pattern id="a" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="${color}"/></pattern></defs><rect width="40" height="40" fill="url(#a)"/></svg>`;
    const artwork = { fit: "meet", align: "xMidYMid", tokens: {}, viewBox: [0, 0, 9, 9], v: 1 };
    const box = { y: 40, width: 90, height: 90, text: "" };
    const first = stage();
    first.addNode({ id: "words", x: 20, y: 200, width: 160, height: 60, text: "Still here" });
    first.addNode({ id: "red", x: 20, ...box, svgContent: dot("#ff0000") });
    first.addNode({ id: "blue", x: 140, ...box, svgContent: dot("#0000ff") });
    first.addNode({ id: "icon", x: 260, ...box, svgContent: often(100) });
    first.addNode({ id: "art", x: 380, ...box, svgContent: often(100), artwork });
    // As a slate stored before: the same notes, with the last two holding more than is drawn.
    const text = (from: any) => { const json = from.exportJSON(); return typeof json === "string" ? json : JSON.stringify(json); };
    const stored = JSON.parse(text(first).split(JSON.stringify(often(100)).slice(1, -1)).join(JSON.stringify(often(300)).slice(1, -1)));
    const slate = stage();
    const start = performance.now();
    await slate.loadJSON(stored);
    await new Promise((r) => setTimeout(r, 300));
    const group = (id: string) => slate.getNode(id).svgGroup.node as SVGElement;
    const own = (id: string) => {
      const shape = Array.from(group(id).querySelectorAll("rect")).find((el) => /url/.test(el.getAttribute("fill") ?? ""))!;
      return document.getElementById(/#([^"')]+)/.exec(shape.getAttribute("fill")!)![1])!.closest("[data-node-id]")!.getAttribute("data-node-id");
    };
    slate.getNode("words").move?.(30, 210);
    return {
      ms: performance.now() - start,
      notes: slate.getAllNodes().length,
      parts: ["red", "blue", "icon", "art"].map((id) => group(id).querySelectorAll("pattern").length),
      own: [own("red"), own("blue")],
      words: group("words").textContent,
      uses: JSON.stringify(stored).split("url(#a)").length - 1,
      kept: text(slate).split("url(#a)").length - 1,
    };
  });
  expect(got.uses).toBeGreaterThanOrEqual(2 * 300);
  expect(got.notes).toBe(5);
  expect(got.words).toContain("Still here");
  expect(got.parts).toEqual([1, 1, 0, 0]);
  expect(got.own).toEqual(["red", "blue"]);
  // what is stored stays as it was
  expect(got.kept).toBe(got.uses);
  expect(got.ms).toBeLessThan(3000);
});
