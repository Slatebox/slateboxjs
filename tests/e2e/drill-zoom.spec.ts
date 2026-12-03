import { test, expect } from "@playwright/test";

// Drilling between stacked slates (owner 2026-12-03, Living architecture: "it would be cool if the slates stacked on
// each other, and we kept using the zoom effect for drilling in and out between the stacks"), on a live canvas:
// a note the host says opens another slate is drawn as a pile behind it (no blue dot) and is still the link
// (keyboard and pointer); a web link's badge is outlined; Camera.drill zooms over many frames until the note
// covers the view, and under reduced motion sets the view at once.
test.describe("drill-in piles and the drill zoom", () => {
  test.use({ viewport: { width: 1200, height: 800 } });

  test("a pile on the drill-in note, an outline on the web link, the zoom into the note and back", async ({ page }) => {
    await page.goto("/test.html");
    await page.waitForFunction(() => (window as any).Slatebox);
    const res = await page.evaluate(async () => {
      const sb = (window as any).Slatebox;
      const div = document.createElement("div");
      div.id = "slateCanvas";
      div.style.cssText = "width:1000px;height:600px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
      document.body.appendChild(div);
      const followed: string[] = [];
      const isSlate = (link: any) => String(link?.data || "").includes("/canvas/");
      const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {
        linkStack: (link: any) => (isSlate(link) ? 2 : null),
        linkBadgeLook: (link: any) => (isSlate(link) ? "solid" : "outline"),
        onFollowLink: (link: any) => { followed.push(link.data); return true; },
      }).init();
      const a = s.nodes.add(new sb.node({ id: "IN", xPos: 120, yPos: 160, width: 200, height: 100, text: "Containers ›", backgroundColor: "#fde68a" }));
      const b = s.nodes.add(new sb.node({ id: "WEB", xPos: 520, yPos: 160, width: 200, height: 100, text: "Source" }));
      await new Promise((r) => setTimeout(r, 200));
      a.v2.links.set({ show: true, type: "url", data: `${location.origin}/canvas/abc123` });
      b.v2.links.set({ show: true, type: "url", data: "https://github.com/Slatebox/slatebox" });
      await new Promise((r) => setTimeout(r, 300));
      const pile = document.querySelector('#slateCanvas [data-node-id="IN"] .node-link-badge') as SVGGElement;
      const group = document.querySelector('#slateCanvas [data-node-id="IN"]')!;
      const web = document.querySelector('#slateCanvas [data-node-id="WEB"] .node-link-badge') as SVGGElement;
      const out: any = {
        depth: pile?.getAttribute("data-link-stack"),
        cards: pile?.querySelectorAll(".node-link-stack-card").length,
        dots: pile?.querySelectorAll("circle").length,
        behind: group.firstElementChild === pile,
        cardFill: pile?.querySelector(".node-link-stack-card")?.getAttribute("fill"),
        webLook: web?.getAttribute("data-link-look"),
      };
      // the pile is the link: focused, Enter follows it
      pile.focus();
      out.focused = document.activeElement === pile;
      pile.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
      out.followed = followed.slice();

      // the zoom: many frames, ending with the note covering the view
      const cam = s.v2.camera;
      const widths: number[] = [];
      let live = true;
      const tick = () => { widths.push(Math.round(s.v2.canvas.viewbox().width * 100) / 100); if (live) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
      const rest = cam.current();
      const restWidth = s.v2.canvas.viewbox().width;
      await cam.drill({ kind: "dive", box: cam.boxOf(["IN"]), rest });
      // the note (its own box, not its pile) reaches past every edge of the view
      const vb = s.v2.canvas.viewbox();
      const o = a.v2.options;
      const e = 0.5;
      out.covered = { left: o.x <= vb.x + e, top: o.y <= vb.y + e, right: o.x + o.width >= vb.x + vb.width - e, bottom: o.y + o.height >= vb.y + vb.height - e };
      out.diveFrames = new Set(widths).size;
      // and back out: the slate shrinks into the box the note had, then the view comes back
      widths.length = 0;
      await cam.drill({ kind: "return", box: cam.boxOf(["IN"]), rest });
      out.returnFrames = new Set(widths).size;
      out.backAtRest = Math.abs(s.v2.canvas.viewbox().width - restWidth) < 0.5;
      // reduced motion: the view at once
      widths.length = 0;
      await cam.drill({ kind: "enter", box: cam.boxOf(["IN", "WEB"]), screen: { x: 100, y: 100, width: 200, height: 100 }, rest, reduced: true });
      await new Promise((r) => setTimeout(r, 100));
      live = false;
      out.reducedFrames = new Set(widths).size;
      return out;
    });
    expect(res.depth).toBe("2");
    expect(res.cards).toBe(2);
    expect(res.dots).toBe(0);
    expect(res.behind).toBe(true);
    expect(res.cardFill).toBe("#fde68a");
    expect(res.webLook).toBe("outline");
    expect(res.focused).toBe(true);
    expect(res.followed).toEqual([expect.stringContaining("/canvas/abc123")]);
    expect(res.covered, JSON.stringify(res.covered)).toMatchObject({ left: true, top: true, right: true, bottom: true });
    expect(res.diveFrames).toBeGreaterThan(8);
    expect(res.returnFrames).toBeGreaterThan(8);
    expect(res.backAtRest).toBe(true);
    expect(res.reducedFrames).toBeLessThanOrEqual(1);
  });
});
