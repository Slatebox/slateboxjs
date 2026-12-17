import { expect, test, type Page } from "@playwright/test";

// A line's label is drawn at 13 px unless the line names its size (labelFontSize, 8 to 72 px). The
// generated architecture slates (20 px notes) drew their line labels at the hard-coded 13 px, too small
// to read (PROD /canvas/4a3f28d306). The canvas draws the size the line names, a change (the line pane,
// a collaborator) redraws it, a save and a load keep it, the SVG export carries it, and slateboxjs/lines
// (the presenter, published presentations, the server's exports) gives every line the same size at the
// same place as the canvas.

async function openBoard(page: Page) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async () => {
    const w = window as any;
    const sb = w.Slatebox;
    const div = document.createElement("div");
    div.id = "board";
    div.style.cssText = "position:fixed;left:0;top:0;width:1000px;height:700px;background:white";
    document.body.replaceChildren(div);
    const s = await new sb.slate({ container: "board", allowCollaboration: false, showbirdsEye: false, contextToolbar: "host" }, {}).init();
    s.nodes.add(new sb.node({ id: "a", xPos: 100, yPos: 100, width: 150, height: 80, text: "Client" }));
    s.nodes.add(new sb.node({ id: "b", xPos: 700, yPos: 100, width: 150, height: 80, text: "Server" }));
    s.nodes.add(new sb.node({ id: "c", xPos: 100, yPos: 450, width: 150, height: 80, text: "Store" }));
    await Promise.all(s.v2.getAllNodes().map((n: any) => n.ready));
    s.v2.getNode("a").relationships.addAssociation(s.v2.getNode("b"), { id: "a->b", label: "publishes", labelFontSize: 20, lineType: "straight" });
    s.v2.getNode("a").relationships.addAssociation(s.v2.getNode("c"), { id: "a->c", label: "reads", lineType: "straight" });
    await new Promise((r) => setTimeout(r, 300));
    w.s = s;
  });
}

// Each label as drawn: its font size and its centre, in the slate's own units.
const drawnLabels = (page: Page) =>
  page.evaluate(() => {
    const out: Record<string, { size: number; x: number; y: number; height: number }> = {};
    for (const t of Array.from(document.querySelectorAll("#board text"))) {
      const text = t.textContent || "";
      if (!["publishes", "reads"].includes(text)) continue;
      const b = (t as SVGTextElement).getBBox();
      out[text] = { size: Number(t.getAttribute("font-size")), x: b.x + b.width / 2, y: b.y + b.height / 2, height: b.height };
    }
    return out;
  });
const resize = (page: Page, id: string, owner: string, val: number) =>
  page.evaluate(
    ({ id, owner, val }) => {
      const s = (window as any).s;
      const pkg = { type: "onLinePropertiesChanged", data: { id: owner, associationId: id, prop: "labelFontSize", val } };
      s.collab.invoke([pkg]);
      s.collab.send([pkg]);
    },
    { id, owner, val },
  );

test("labelFontSize sizes a line's label on the canvas, in its export and in slateboxjs/lines", async ({ page }) => {
  await openBoard(page);
  const first = await drawnLabels(page);
  expect(first.publishes.size).toBe(20);
  expect(first.reads.size).toBe(13);
  expect(first.publishes.height).toBeGreaterThan(first.reads.height);

  // A change redraws it, still centred where it was on its line.
  await resize(page, "a->b", "a", 26);
  const changed = await drawnLabels(page);
  expect(changed.publishes.size).toBe(26);
  expect(Math.hypot(changed.publishes.x - first.publishes.x, changed.publishes.y - first.publishes.y)).toBeLessThan(1);

  // The export carries the size.
  const exported = await page.evaluate(() => {
    const doc = new DOMParser().parseFromString((window as any).s.v2.svg({}), "image/svg+xml");
    return Array.from(doc.querySelectorAll("text")).filter((t) => t.textContent === "publishes").map((t) => t.getAttribute("font-size"));
  });
  expect(exported).toEqual(["26"]);

  // Kept through a save and a load; a line that never named a size saves none.
  const json = await page.evaluate(() => (window as any).s.exportJSON());
  const stored = JSON.parse(json).nodes.flatMap((n: any) => n.relationships.associations);
  expect(stored.find((l: any) => l.id === "a->b").labelFontSize).toBe(26);
  expect("labelFontSize" in stored.find((l: any) => l.id === "a->c")).toBe(false);
  await page.evaluate(async (json) => {
    await (window as any).s.loadJSON(json);
    await new Promise((r) => setTimeout(r, 300));
  }, json);
  const loaded = await drawnLabels(page);
  expect(loaded.publishes.size).toBe(26);
  expect(loaded.reads.size).toBe(13);

  // slateboxjs/lines: the same size, centred on the same point, for every line.
  const layout = await page.evaluate(async (json) => {
    const { slateLineLayout } = await import("/src/core/slateLines.ts" as any);
    return slateLineLayout(JSON.parse(json)).lines.map((l: any) => ({ label: l.label, size: l.labelSize, at: l.labelAt }));
  }, json);
  expect(layout).toHaveLength(2);
  for (const l of layout) {
    const drawn = loaded[l.label as "publishes" | "reads"];
    expect([l.label, l.size]).toEqual([l.label, drawn.size]);
    expect(Math.hypot(l.at[0] - drawn.x, l.at[1] - drawn.y), l.label).toBeLessThan(1);
  }
});
