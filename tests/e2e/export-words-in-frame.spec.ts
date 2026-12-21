import { test, expect } from "@playwright/test";

// "changes asked" on a line that curves round beside two notes was cut off at the right of a fit and of every exported
// picture: both framed the notes only (2026-12-21). A slate whose words stay near its notes is framed as before.
test("a fit and an export show the words on a line that curves beside its notes", async ({ page }) => {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  const res = await page.evaluate(async () => {
    const sb = (window as any).Slatebox;
    const out: any = {};
    for (const [name, label] of [["long", "changes asked by the reviewer"], ["none", ""]]) {
      const div = document.createElement("div");
      div.id = `slate-${name}`;
      div.style.cssText = "width:300px;height:600px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
      document.body.appendChild(div);
      const s = await new sb.slate({ container: div.id, allowCollaboration: false }, {}).init();
      const line = { id: "l", parentId: "B", childId: "A", sourceAnchor: { x: 1, y: 0.5 }, targetAnchor: { x: 1, y: 0.5 }, lineCurviness: 0.4, ...(label && { label }) };
      s.loadJSON(JSON.stringify({ options: { name }, nodes: [
        { options: { id: "A", xPos: 200, yPos: 200, width: 120, height: 60, text: "Draft" }, relationships: { associations: [] } },
        { options: { id: "B", xPos: 200, yPos: 700, width: 120, height: 60, text: "Review" }, relationships: { associations: [line] } },
      ] }));
      await new Promise((r) => setTimeout(r, 600));
      s.v2.fitToContent();
      await new Promise((r) => setTimeout(r, 200));
      const vb = s.v2.canvas.viewbox();
      const m = (window as any).Export.exportSVG(s.v2).match(/viewBox="([\d.\-]+) ([\d.\-]+) ([\d.\-]+) ([\d.\-]+)"/);
      const chips = s.v2.nodes.allNodes.flatMap((n: any) => n.connector.getConnections().map((c: any) => c.connectable.labelBg?.node)).filter(Boolean);
      out[name] = {
        words: chips[0] ? { x: +chips[0].getAttribute("x"), w: +chips[0].getAttribute("width") } : null,
        fit: { x: vb.x, w: vb.width }, svg: { x: +m[1], w: +m[3] },
      };
      div.remove();
    }
    return out;
  });
  const { words, fit, svg } = res.long;
  expect(words.x + words.w).toBeGreaterThan(320 + 50);
  for (const frame of [fit, svg]) expect(frame.x + frame.w).toBeGreaterThanOrEqual(words.x + words.w + 5);
  expect(res.none.svg).toEqual({ x: 160, w: 200 });
});
