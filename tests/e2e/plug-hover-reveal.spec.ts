import { test, expect } from "@playwright/test";

// Miro-style: the connection plug-circles appear when you HOVER a node (not only
// when it's selected), so you can drag-to-connect without selecting first. A hide
// debounce bridges the gap between the node edge and the offset circles; a
// selected node keeps them pinned.
test.describe("plug-circle hover reveal (§node)", () => {
  test("plug-circles reveal on node hover and hide on leave", async ({ page }) => {
    await page.goto("/test.html");
    await page.waitForFunction(() => (window as any).Slatebox);

    const center = await page.evaluate(async () => {
      const sb = (window as any).Slatebox;
      const div = document.createElement("div");
      div.id = "slateCanvas";
      div.style.cssText = "width:800px;height:500px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
      document.body.appendChild(div);
      const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
      const n = s.nodes.add(new sb.node({ id: "N", xPos: 300, yPos: 200, width: 180, height: 100, text: "N" }));
      await new Promise((r) => setTimeout(r, 300));
      const g = document.querySelector('#slateCanvas [data-node-id="N"]') as SVGGElement;
      const r = g.getBoundingClientRect();
      return { x: r.x + r.width / 2, y: r.y + r.height / 2, left: r.x, top: r.y };
    });

    const plugsShown = () =>
      page.evaluate(
        () =>
          Array.from(document.querySelectorAll("#slateCanvas .connection-handle")).filter(
            (h) => {
              const c = h.closest("g");
              return c && getComputedStyle(c).display !== "none";
            }
          ).length
      );

    // Park the pointer away → plugs hidden.
    await page.mouse.move(center.left - 150, center.top);
    await page.waitForTimeout(400);
    expect(await plugsShown()).toBe(0);

    // Hover the node → 4 plugs appear (no selection).
    await page.mouse.move(center.x, center.y);
    await page.waitForTimeout(400);
    expect(await plugsShown()).toBe(4);

    // Leave → plugs hide (after the debounce).
    await page.mouse.move(center.left - 200, center.top - 150);
    await page.waitForTimeout(500);
    expect(await plugsShown()).toBe(0);
  });

  // Group editing on infographic slates (owner report 2026-12-07): the dots showed on every note of a group,
  // on the page behind it, grew with the zoom, and sat on the next row.
  const boot = (page: any) =>
    page.evaluate(async () => {
      const sb = (window as any).Slatebox;
      const div = document.createElement("div");
      div.id = "slateCanvas";
      div.style.cssText = "width:900px;height:640px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
      document.body.appendChild(div);
      const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
      (window as any).__s = s;
      s.nodes.add(new sb.node({ id: "P", xPos: 40, yPos: 40, width: 820, height: 560, text: "" }));
      s.nodes.add(new sb.node({ id: "A", xPos: 200, yPos: 200, width: 140, height: 60, text: "Pick criteria" }));
      s.nodes.add(new sb.node({ id: "B", xPos: 480, yPos: 200, width: 140, height: 60, text: "Map controls" }));
      s.nodes.add(new sb.node({ id: "C", xPos: 340, yPos: 420, width: 140, height: 60, text: "Free" }));
      // The page behind an infographic: its role, as the infographic compiler writes it.
      s.v2.nodes.one("P").options.sbRole = "backdrop";
      await new Promise((r) => setTimeout(r, 300));
    });
  const centerOf = (page: any, id: string) =>
    page.evaluate((id: string) => {
      const r = document.querySelector(`#slateCanvas [data-node-id="${id}"]`)!.getBoundingClientRect();
      return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
    }, id);
  /** The note each shown dot belongs to, and the dots' sizes and gaps from the note's edge, on screen. */
  const shownPlugs = (page: any) =>
    page.evaluate(() =>
      Array.from(document.querySelectorAll("#slateCanvas .connection-handle")).filter((h) => {
        const c = h.closest("g");
        return c && getComputedStyle(c).display !== "none";
      }).map((h) => {
        const r = h.getBoundingClientRect();
        return { cls: h.getAttribute("class"), w: r.width, cx: r.x + r.width / 2, cy: r.y + r.height / 2 };
      }),
    );
  const hoverAndRead = async (page: any, id: string) => {
    await page.mouse.move(5, 630);
    await page.waitForTimeout(350);
    const c = await centerOf(page, id);
    await page.mouse.move(c.x, c.y, { steps: 3 });
    await page.waitForTimeout(350);
    return shownPlugs(page);
  };

  test("a member of a group that is not entered shows no dots; once entered, the hovered member does", async ({ page }) => {
    await page.goto("/test.html");
    await page.waitForFunction(() => (window as any).Slatebox);
    await boot(page);
    await page.evaluate(() => {
      const v2 = (window as any).__s.v2;
      v2.groupNodes([v2.nodes.one("A"), v2.nodes.one("B")]);
      v2.clearSelection();
    });
    expect(await hoverAndRead(page, "A")).toHaveLength(0);
    expect(await hoverAndRead(page, "C")).toHaveLength(4); // a free note still has them

    await page.evaluate(() => {
      const v2 = (window as any).__s.v2;
      v2.enterGroup(v2.nodes.one("A").options.groupId, v2.nodes.one("A"));
    });
    // Entered: the hovered member B shows its own four, round it.
    const onB = await hoverAndRead(page, "B");
    const b = await page.evaluate(() => document.querySelector('#slateCanvas [data-node-id="B"]')!.getBoundingClientRect().toJSON());
    const nearB = onB.filter((d: any) => d.cx > b.x - 30 && d.cx < b.x + b.width + 30 && d.cy > b.y - 30 && d.cy < b.y + b.height + 30);
    expect(nearB).toHaveLength(4);
  });

  test("a note left alone in its group (the rest deleted) keeps its dots", async ({ page }) => {
    await page.goto("/test.html");
    await page.waitForFunction(() => (window as any).Slatebox);
    await boot(page);
    await page.evaluate(() => {
      const v2 = (window as any).__s.v2;
      v2.groupNodes([v2.nodes.one("A"), v2.nodes.one("B")]);
      v2.clearSelection();
      v2.removeNode("B");
    });
    await page.waitForTimeout(200);
    expect(await page.evaluate(() => (window as any).__s.v2.nodes.one("A").options.groupId)).toBeTruthy();
    expect(await hoverAndRead(page, "A")).toHaveLength(4);
  });

  test("the page behind an infographic shows no dots", async ({ page }) => {
    await page.goto("/test.html");
    await page.waitForFunction(() => (window as any).Slatebox);
    await boot(page);
    await page.mouse.move(5, 630);
    await page.waitForTimeout(350);
    // Over the page, away from the notes on it.
    await page.mouse.move(120, 520, { steps: 3 });
    await page.waitForTimeout(350);
    expect(await shownPlugs(page)).toHaveLength(0);
  });

  test("the dots are 9 screen px and sit the same 12 px out from the edge at every zoom", async ({ page }) => {
    await page.goto("/test.html");
    await page.waitForFunction(() => (window as any).Slatebox);
    await boot(page);
    // Selected, C keeps its dots (pinned); each zoom re-sizes them where they are.
    await page.evaluate(() => {
      const v2 = (window as any).__s.v2;
      v2.selectNodes([v2.nodes.one("C")]);
    });
    for (const zoom of [0.5, 1, 2, 3]) {
      await page.evaluate((z: number) => (window as any).__s.v2.zoom(z), zoom);
      await page.waitForTimeout(300);
      const dots = await shownPlugs(page);
      expect(dots, `four dots at ${zoom * 100}%`).toHaveLength(4);
      const box = await page.evaluate(() => (window as any).__s.v2.nodes.one("C").svgGroup.node.getBoundingClientRect().toJSON());
      for (const d of dots) expect(Math.abs(d.w - 9), `dot size at ${zoom * 100}%: ${d.w}`).toBeLessThanOrEqual(1);
      const top = dots.find((d: any) => d.cls.includes("connection-handle-top"))!;
      const bottom = dots.find((d: any) => d.cls.includes("connection-handle-bottom"))!;
      expect(Math.abs(box.y - top.cy - 12), `top gap at ${zoom * 100}%`).toBeLessThanOrEqual(2.5);
      expect(Math.abs(bottom.cy - (box.y + box.height) - 12), `bottom gap at ${zoom * 100}%`).toBeLessThanOrEqual(2.5);
    }
  });

  test("the dots look the same before a line, with it, and after it is deleted and drawn again", async ({ page }) => {
    await page.goto("/test.html");
    await page.waitForFunction(() => (window as any).Slatebox);
    await boot(page);
    const shape = (dots: any[]) => dots.map((d) => `${d.cls}:${Math.round(d.w)}`).sort().join("|");
    const before = await hoverAndRead(page, "C");
    await page.evaluate(() => {
      const v2 = (window as any).__s.v2;
      v2.nodes.one("C").relationships.addAssociation(v2.nodes.one("A"));
    });
    const withLine = await hoverAndRead(page, "C");
    await page.evaluate(() => {
      const v2 = (window as any).__s.v2;
      v2.nodes.one("C").relationships.removeAssociation("A");
    });
    const deleted = await hoverAndRead(page, "C");
    await page.evaluate(() => {
      const v2 = (window as any).__s.v2;
      v2.nodes.one("C").relationships.addAssociation(v2.nodes.one("A"));
    });
    const again = await hoverAndRead(page, "C");
    expect(before).toHaveLength(4);
    expect(shape(withLine)).toBe(shape(before));
    expect(shape(deleted)).toBe(shape(before));
    expect(shape(again)).toBe(shape(before));
  });
});
