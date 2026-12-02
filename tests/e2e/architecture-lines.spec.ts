import { test, expect, type Page } from "@playwright/test";

// The owner's Containers view of the Living architecture (2026-12-02): orthogonal lines ran straight
// THROUGH the App server box and the Keycloak octagon and painted ON TOP of them, and ran along a box's
// edge under its label. Each box carries its own icon note (same groupId), which made every box count
// as a frame, so the lines went over the boxes (core/lineLayer.ts); the router took no detours
// (vendor utils/orthoRoute.js). A slate shaped like that view is stored, opened on a fresh page, and
// checked: every line under every box, no line through a box that is not one of its ends.

type Box = { x: number; y: number; width: number; height: number };
const BOXES: Record<string, Box & { shape?: string; frame?: boolean }> = {
  boundary: { x: 40, y: 220, width: 900, height: 640, frame: true },
  users: { x: 440, y: 20, width: 160, height: 90, shape: "ellipse" },
  router: { x: 100, y: 260, width: 160, height: 90 },
  browser: { x: 440, y: 260, width: 160, height: 90 },
  live: { x: 100, y: 480, width: 160, height: 90 },
  app: { x: 440, y: 480, width: 160, height: 90 },
  mongo: { x: 440, y: 700, width: 160, height: 110 },
  keycloak: { x: 700, y: 700, width: 130, height: 120 },
  outside: { x: 1140, y: 980, width: 200, height: 100 },
};
const LINES: [string, string, string][] = [
  ["users", "browser", "works in the browser [HTTPS]"],
  ["users", "app", "signs in [HTTPS]"],
  ["router", "app", "routes requests to [HTTPS]"],
  ["browser", "mongo", "reads and writes [MongoDB]"],
  ["browser", "keycloak", "signs in with [OIDC]"],
  ["live", "mongo", "reads and writes [MongoDB]"],
  ["router", "keycloak", "routes sign-in to [HTTPS]"],
  ["app", "outside", "uses 5 outside services"],
  ["live", "keycloak", "checks tokens [HTTPS]"],
];

async function stored(page: Page): Promise<string> {
  const scratch = await page.context().newPage();
  await scratch.goto("/test.html");
  await scratch.waitForFunction(() => (window as any).Slatebox);
  const json = await scratch.evaluate(
    async ({ boxes, lines }) => {
      const host = document.createElement("div");
      host.id = "slateCanvas";
      host.style.cssText = "width:1400px;height:1100px;position:fixed;top:0;left:0;background:#fff";
      document.body.appendChild(host);
      const facade = await new (window as any).Slatebox.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
      const slate = facade.v2;
      const made: any[] = [];
      // as the recipe draws: the boundary first, then each box and the icon note grouped on it
      for (const [id, b] of Object.entries(boxes) as any) {
        made.push(slate.addNode({ id, x: b.x, y: b.y, width: b.width, height: b.height, text: b.frame ? "" : id, shape: b.shape, backgroundColor: b.frame ? "#eef2f8" : "#ffffff", ...(b.frame ? {} : { groupId: `g-${id}` }) }));
        if (!b.frame) made.push(slate.addNode({ id: `${id}-icon`, x: b.x + b.width / 2 - 14, y: b.y + 8, width: 28, height: 28, text: "", backgroundColor: "#1d4ed8", groupId: `g-${id}` }));
      }
      await Promise.all(made.map((n: any) => n.ready));
      for (const [a, b, label] of lines) slate.getNode(a).relationships.addAssociation(slate.getNode(b), { lineType: "orthogonal", label, lineWidth: 2, lineColor: "#333333" });
      return facade.exportJSON() as string;
    },
    { boxes: BOXES, lines: LINES }
  );
  await scratch.close();
  return json;
}

test("architecture view: lines under the boxes, and around the boxes that are not their ends", async ({ page }) => {
  await page.setViewportSize({ width: 1500, height: 1200 });
  const json = await stored(page);
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async (json) => {
    const host = document.createElement("div");
    host.id = "slateCanvas";
    host.style.cssText = "width:1400px;height:1100px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(host);
    const w = window as any;
    const facade = await new w.Slatebox.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    w.slate = facade.v2;
    await facade.loadJSON(json);
  }, json);
  await page.waitForTimeout(400);
  await page.screenshot({ path: test.info().outputPath("architecture-lines.png") });

  const result = await page.evaluate(({ boxes }) => {
    const root = (window as any).slate.canvas.node as SVGSVGElement;
    const FOLLOWING = 4;
    const after = (a: Element, b: Element) => Boolean(b.compareDocumentPosition(a) & FOLLOWING);
    const paths = Array.from(root.querySelectorAll('path[connectortype="default"]')) as SVGPathElement[];
    const notes = Array.from(root.querySelectorAll(":scope > [data-node-id]"));
    // paint order: every line before every note but the boundary (a frame), and after the boundary
    const wrongOrder: string[] = [];
    for (const p of paths)
      for (const n of notes) {
        const id = n.getAttribute("data-node-id")!;
        const isFrame = id === "boundary";
        if (!isFrame && after(p, n)) wrongOrder.push(`${p.getAttribute("data-connection-id")} over ${id}`);
        if (isFrame && after(n, p)) wrongOrder.push(`boundary over ${p.getAttribute("data-connection-id")}`);
      }
    // geometry: the drawn path's points (M/L only for orthogonal lines), each segment against each box
    const through: string[] = [];
    const notSquare: string[] = [];
    for (const p of paths) {
      const src = p.getAttribute("data-source-node-id")!;
      const dst = p.getAttribute("data-target-node-id")!;
      const nums = (p.getAttribute("d") || "").match(/-?\d+(\.\d+)?(e-?\d+)?/g)!.map(Number);
      const pts: [number, number][] = [];
      for (let i = 0; i + 1 < nums.length; i += 2) pts.push([nums[i], nums[i + 1]]);
      for (let i = 0; i + 1 < pts.length; i++) {
        const [a, b] = [pts[i], pts[i + 1]];
        if (Math.abs(a[0] - b[0]) > 0.5 && Math.abs(a[1] - b[1]) > 0.5) notSquare.push(`${src}->${dst}`);
        for (const [id, r] of Object.entries(boxes) as any) {
          if (id === src || id === dst || r.frame) continue;
          // a segment through the box shrunk by 2 (touching an edge is not through)
          const x0 = r.x + 2, x1 = r.x + r.width - 2, y0 = r.y + 2, y1 = r.y + r.height - 2;
          const horizontal = Math.abs(a[1] - b[1]) <= 0.5;
          const crosses = horizontal
            ? a[1] > y0 && a[1] < y1 && Math.max(a[0], b[0]) > x0 && Math.min(a[0], b[0]) < x1
            : a[0] > x0 && a[0] < x1 && Math.max(a[1], b[1]) > y0 && Math.min(a[1], b[1]) < y1;
          if (crosses) through.push(`${src}->${dst} through ${id}`);
        }
      }
    }
    // on screen: the middle of each box is the box, not a line
    const covered: string[] = [];
    for (const id of Object.keys(boxes)) {
      if (id === "boundary") continue;
      const note = root.querySelector(`:scope > [data-node-id="${id}"]`);
      if (!note) { covered.push(`${id}: missing`); continue; }
      const r = (note.querySelector("rect, path, ellipse") ?? note).getBoundingClientRect();
      const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height * 0.8);
      if (!hit?.closest("[data-node-id]")) covered.push(`${id}: ${hit?.tagName}[${hit?.getAttribute("connectortype") ?? ""}]`);
    }
    return { lines: paths.length, wrongOrder: wrongOrder.slice(0, 8), through, notSquare, covered };
  }, { boxes: BOXES });

  expect(result.lines).toBe(LINES.length);
  expect(result.wrongOrder).toEqual([]);
  expect(result.through).toEqual([]);
  expect(result.notSquare).toEqual([]);
  expect(result.covered).toEqual([]);
});
