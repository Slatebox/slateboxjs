import { test, expect, type Page } from "@playwright/test";

// Owner 2026-12-06. (1) The Living architecture's Overview opened on a phone showed its boxes without the
// line between them: the app narrows every note to canConnect false on a phone, and the load refused every
// stored line. (2) Lines crossed a frame's title ("Main app service [Meteor on Node]") and ran down a
// frame's border. A slate of each is stored, then opened on a fresh page as the app opens it.

type Box = { x: number; y: number; width: number; height: number };
const TITLE = "Main app service [Meteor on Node]";
const BOXES: Record<string, Box & { frame?: boolean }> = {
  frame: { x: 40, y: 300, width: 900, height: 500, frame: true },
  member: { x: 80, y: 420, width: 160, height: 90 },
  other: { x: 600, y: 600, width: 160, height: 90 },
  above: { x: 80, y: 40, width: 160, height: 90 },
};
// member -> above runs straight up through the frame's title
const LINES: [string, string][] = [["member", "above"], ["member", "other"]];

async function stored(page: Page, extra: (slate: any) => void = () => {}): Promise<string> {
  const scratch = await page.context().newPage();
  await scratch.goto("/test.html");
  await scratch.waitForFunction(() => (window as any).Slatebox);
  const json = await scratch.evaluate(
    async ({ boxes, lines, title }) => {
      const host = document.createElement("div");
      host.id = "slateCanvas";
      host.style.cssText = "width:1200px;height:1000px;position:fixed;top:0;left:0;background:#fff";
      document.body.appendChild(host);
      const facade = await new (window as any).Slatebox.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
      const slate = facade.v2;
      const made: any[] = [];
      for (const [id, b] of Object.entries(boxes) as any)
        made.push(slate.addNode({ id, x: b.x, y: b.y, width: b.width, height: b.height, text: b.frame ? title : id, fontSize: b.frame ? 16 : 14, textXAlign: b.frame ? "left" : undefined, textYAlign: b.frame ? "top" : undefined, backgroundColor: b.frame ? "#f3f6fa" : "#ffffff" }));
      await Promise.all(made.map((n: any) => n.ready));
      for (const [a, b] of lines) slate.getNode(a).relationships.addAssociation(slate.getNode(b), { lineType: "orthogonal", lineWidth: 3, lineColor: "#333333" });
      return facade.exportJSON() as string;
    },
    { boxes: BOXES, lines: LINES, title: TITLE }
  );
  await scratch.close();
  return json;
}

async function open(page: Page, json: string, phone: boolean) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async ({ json, phone }) => {
    const host = document.createElement("div");
    host.id = "slateCanvas";
    host.style.cssText = "width:1200px;height:1000px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(host);
    const w = window as any;
    // as the app opens a slate on a phone (Canvas.jsx nodeCapabilities: PHONE_NOTE_LIMITS)
    const events = phone ? { nodeCapabilities: () => ({ canConnect: false, canRotate: false }) } : {};
    const facade = await new w.Slatebox.slate({ container: "slateCanvas", allowCollaboration: false, events }, {}).init();
    w.slate = facade.v2;
    if (phone) w.slate.options.events = { ...(w.slate.options.events || {}), ...events };
    await facade.loadJSON(json);
  }, { json, phone });
  await page.waitForTimeout(500);
}

const linePoints = (page: Page) =>
  page.evaluate(() => {
    const root = (window as any).slate.canvas.node as SVGSVGElement;
    return Array.from(root.querySelectorAll('path[connectortype="default"]')).map((p) => {
      const nums = (p.getAttribute("d") || "").match(/-?\d+(\.\d+)?(e-?\d+)?/g)!.map(Number);
      const pts: [number, number][] = [];
      for (let i = 0; i + 1 < nums.length; i += 2) pts.push([nums[i], nums[i + 1]]);
      return { from: p.getAttribute("data-source-node-id"), to: p.getAttribute("data-target-node-id"), pts };
    });
  });

test("a slate opened where notes may not connect (a phone) still draws its stored lines", async ({ page }) => {
  await page.setViewportSize({ width: 1300, height: 1100 });
  const json = await stored(page);
  await open(page, json, true);
  const state = await page.evaluate(() => {
    const s = (window as any).slate;
    return { canConnect: s.capabilitiesOf(s.getNode("member")).canConnect, stored: s.getNode("member").relationships.getAssociations().length };
  });
  expect(state.canConnect).toBe(false);
  expect(state.stored).toBe(LINES.length);
  expect((await linePoints(page)).length).toBe(LINES.length);
  await page.screenshot({ path: test.info().outputPath("phone-lines.png") });
});

test("a line leaves a frame around its title, not through it", async ({ page }) => {
  await page.setViewportSize({ width: 1300, height: 1100 });
  const json = await stored(page);
  await open(page, json, false);
  await page.waitForTimeout(800); // the routing chunk arrives and the lines draw again
  // the title as drawn: its text's box on the canvas, in canvas units
  const title = await page.evaluate(() => {
    const s = (window as any).slate;
    const t = s.getNode("frame").textElement.node as SVGGraphicsElement;
    const b = t.getBBox();
    const m = (t.getCTM() as DOMMatrix);
    const root = s.canvas.node as SVGSVGElement;
    const toCanvas = (root.getCTM() as DOMMatrix).inverse().multiply(m);
    const p0 = new DOMPoint(b.x, b.y).matrixTransform(toCanvas);
    const p1 = new DOMPoint(b.x + b.width, b.y + b.height).matrixTransform(toCanvas);
    return { x: p0.x, y: p0.y, width: p1.x - p0.x, height: p1.y - p0.y };
  });
  expect(title.width).toBeGreaterThan(100);
  const lines = await linePoints(page);
  const up = lines.find((l) => l.from === "member" && l.to === "above")!;
  const through = up.pts.slice(1).some((b, i) => {
    const a = up.pts[i];
    const x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1]);
    return x1 > title.x && x0 < title.x + title.width && y1 > title.y && y0 < title.y + title.height;
  });
  await page.screenshot({ path: test.info().outputPath("frame-title.png") });
  expect(through).toBe(false);
});
