import { test, expect, type Page } from "@playwright/test";

// The first drag on a just-selected note's handle always resizes (or turns) it. The walk on TEST (2026-12-15) saw a
// 160x68 note stay 160x68 in about one drag in two, and once stop after its first step. Clicking a note ends a
// zero-distance drag, and that drag's settle timer draws the selection's handles again a moment later. A host that
// paints its own selection UI on that click (the app's bars and panels) keeps the page busy past the timer, and the
// browser runs the person's next press before the overdue timer: the press starts a resize, then the timer's redraw
// took the gesture down with the old handles, and the note's size stopped where it was. Each trial here is that
// person: a host busy for a moment after the click, and a press on the corner right away.
const TRIALS = 30;

async function setup(page: Page) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async () => {
    const sb = (window as any).Slatebox;
    const div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:900px;height:600px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    (window as any).__s = s;
    s.nodes.add(new sb.node({ id: "A", xPos: 300, yPos: 220, width: 160, height: 68, text: "A" }));
    await new Promise((r) => setTimeout(r, 300));
    // The host's own work on the click that selects the note (a React render of its bars, say): 150 ms busy.
    addEventListener("mouseup", () => setTimeout(() => {
      const end = performance.now() + 150;
      while (performance.now() < end);
    }, 0), { capture: true, once: true });
  });
}

for (const kind of ["resize", "rotate"] as const) {
  test.describe(`the first ${kind} drag on a just-selected note always takes`, () => {
    for (let i = 1; i <= TRIALS; i++) {
      test(`${kind} trial ${i}`, async ({ page }) => {
        await setup(page);
        const before = await page.evaluate(() => {
          const o = (window as any).__s.v2.nodes.one("A").options;
          return { w: o.width, h: o.height, angle: o.rotate?.rotationAngle ?? 0 };
        });
        // Where the handles are drawn once the note is selected (learned on a first selection, then put away).
        const { centre, handle } = await page.evaluate(async (kind) => {
          const s = (window as any).__s.v2;
          const r = document.querySelector('#slateCanvas [data-node-id="A"]')!.getBoundingClientRect();
          s.selectNodes([s.nodes.one("A")]);
          const el =
            kind === "resize"
              ? document.querySelector(".svg_select_handle_rb")
              : document.querySelector("g.svg_select_handle_rot circle") ?? document.querySelector("g.svg_select_handle_rot");
          const h = el?.getBoundingClientRect();
          s.clearSelection?.() ?? s.selectNodes([]);
          await new Promise((done) => setTimeout(done, 100));
          return {
            centre: { x: r.x + r.width / 2, y: r.y + r.height / 2 },
            // The resize handle is an L: the middle of its box is the L's inner edge, which WebKit, rounding the pointer
            // down to whole pixels, misses. 2 px right and down is inside the L in both browsers.
            handle: h ? { x: h.x + h.width / 2 + (kind === "resize" ? 2 : 0), y: h.y + h.height / 2 + (kind === "resize" ? 2 : 0) } : null,
          };
        }, kind);
        expect(handle, "a selected note draws its handle").not.toBeNull();
        expect(await page.locator(".svg_select_handle").count(), "nothing is selected before the click").toBe(0);
        // Select with a real click, then go straight for the handle.
        await page.mouse.click(centre.x, centre.y);
        await page.mouse.move(handle!.x, handle!.y);
        await page.mouse.down();
        if (kind === "resize") {
          for (let s = 1; s <= 10; s++) await page.mouse.move(handle!.x + s * 8, handle!.y + s * 6);
        } else {
          // A quarter turn round the note's centre, from where the knob was pressed.
          const r = Math.hypot(handle!.x - centre.x, handle!.y - centre.y);
          const a0 = Math.atan2(handle!.y - centre.y, handle!.x - centre.x);
          for (let s = 1; s <= 10; s++) {
            const a = a0 + (s / 10) * (Math.PI / 4);
            await page.mouse.move(centre.x + r * Math.cos(a), centre.y + r * Math.sin(a));
          }
        }
        await page.mouse.up();
        await page.waitForTimeout(150);
        const after = await page.evaluate(() => {
          const o = (window as any).__s.v2.nodes.one("A").options;
          return { w: o.width, h: o.height, angle: o.rotate?.rotationAngle ?? 0 };
        });
        if (kind === "resize") {
          // 80 x 60 screen px at zoom 1: the whole drag, not only its first step.
          expect(after.w - before.w, JSON.stringify({ before, after })).toBeGreaterThan(70);
          expect(after.h - before.h, JSON.stringify({ before, after })).toBeGreaterThan(50);
        } else {
          expect(Math.abs(after.angle - before.angle), JSON.stringify({ before, after })).toBeGreaterThan(30);
        }
      });
    }
  });
}
