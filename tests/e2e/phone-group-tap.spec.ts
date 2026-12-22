import { test, expect, Page } from "@playwright/test";

// A quick double-tap with a finger on a note inside a group edits that note, as a double-click does on a
// desktop (group editing, v2.17.0). A finger is not a mouse: it rests for a tenth of a second, rolls a
// pixel or two while it rests, and the browser picks the note under its whole contact patch. The roll
// starts a drag that raises the pressed note, which ends the finger's pointer capture, so the lift could
// go to the card or the note beside it and neither tap counted: the group was selected, no editor opened.
// (A dragged note keeps its depth since 2026-12-22, so the finger keeps its capture and the lift reaches the note.)
test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
// Real touch input comes through Chromium (CDP Input.dispatchTouchEvent); other engines have no such channel.
test.skip(({ browserName }) => browserName !== "chromium", "Uses Chromium device input for real touch events");

async function boot(page: Page) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async () => {
    const sb = (window as any).Slatebox;
    const div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:390px;height:844px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    (window as any).__s = s;
    // A card with a title and a line of words resting on it, as an infographic step is drawn.
    s.nodes.add(new sb.node({ id: "C", xPos: 40, yPos: 200, width: 300, height: 160, text: "" }));
    s.nodes.add(new sb.node({ id: "T", xPos: 60, yPos: 220, width: 200, height: 40, text: "Gap assessment" }));
    s.nodes.add(new sb.node({ id: "W", xPos: 60, yPos: 261, width: 260, height: 22, text: "Which systems and data" }));
    const v2 = s.v2;
    v2.groupNodes([v2.nodes.one("C"), v2.nodes.one("T"), v2.nodes.one("W")]);
    v2.clearSelection();
    for (const type of ["pointerdown", "pointerup"]) {
      document.addEventListener(type, (e: any) => {
        (window as any).__presses.push(type + ":" + (e.target.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? ""));
      }, true);
    }
    (window as any).__presses = [];
    await new Promise((r) => setTimeout(r, 300));
  });
}

let lifted = 0;
/**
 * One fingertip tap: down, rest `hold` ms while rolling `roll` px, lift. Each touch says when it happened, as a phone's
 * does, and the engine reads that: `gap` is the time since the last lift by the finger's own clock, however slow the machine.
 */
async function fingerTap(page: Page, x: number, y: number, hold = 90, roll = 2, gap?: number) {
  const start = gap === undefined ? Date.now() : lifted + gap;
  const cdp = await page.context().newCDPSession(page);
  const at = (dx: number, dy: number) => [{ x: x + dx, y: y + dy, radiusX: 11, radiusY: 11, force: 1 }];
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: at(0, 0), timestamp: start / 1000 });
  for (let k = 1; k <= 4; k++) {
    await page.waitForTimeout(hold / 4);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: at((roll * k) / 4, 0), timestamp: (start + (hold * k) / 4) / 1000 });
  }
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [], timestamp: (start + hold) / 1000 });
  lifted = start + hold;
  await cdp.detach();
}

const state = (page: Page) =>
  page.evaluate(() => {
    const v2 = (window as any).__s.v2;
    return {
      entered: v2.getEnteredGroupId(),
      sel: v2.getSelectedNodes().map((n: any) => n.id),
      editing: v2.nodes.allNodes.filter((n: any) => n.editor?.isInlineEditing?.()).map((n: any) => n.id),
    };
  });

const reset = (page: Page) =>
  page.evaluate(() => {
    const v2 = (window as any).__s.v2;
    v2.exitGroup?.();
    v2.clearSelection();
    (window as any).__presses = [];
  });

const rectOf = (page: Page, id: string) =>
  page.evaluate((id) => {
    const r = document.querySelector(`#slateCanvas [data-node-id="${id}"]`)!.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height };
  }, id);

/**
 * Taps along W's top edge: the first point where the finger presses W, and any point where its lift went to another
 * note. That split came from the drag raising the pressed note, which ended the finger's capture; a dragged note now
 * keeps its depth (2026-12-22), so the lift reaches the note pressed.
 */
async function edgeTaps(page: Page) {
  const r = await rectOf(page, "W");
  let onW: { x: number; y: number } | null = null;
  let split: { x: number; y: number } | null = null;
  for (let dy = -1; dy <= 1; dy += 0.25) {
    const p = { x: r.x + r.w * 0.4, y: r.y + dy };
    await reset(page);
    await fingerTap(page, p.x, p.y, 90, 3);
    await page.waitForTimeout(450);
    const presses: string[] = await page.evaluate(() => (window as any).__presses);
    if (presses[0] === "pointerdown:W") {
      onW ??= p;
      if (presses[1] && presses[1] !== "pointerup:W") split ??= p;
    }
  }
  return { onW, split };
}

test.describe("a double-tap on a grouped note edits it (phone)", () => {
  test("on the edge of a note resting on a card, the lift reaches the note pressed, and it opens", async ({ page }) => {
    await boot(page);
    const { onW, split } = await edgeTaps(page);
    expect(onW, "a point on the edge where the finger presses W").not.toBeNull();
    expect(split, "a point where the press and the lift reach different notes").toBeNull();
    await page.waitForTimeout(600);
    await reset(page);
    await fingerTap(page, onW!.x, onW!.y, 90, 3);
    await page.waitForTimeout(150);
    await fingerTap(page, onW!.x, onW!.y, 90, 3, 150);
    await page.waitForTimeout(300);
    expect(await state(page)).toEqual({ entered: expect.any(String), sel: ["W"], editing: ["W"] });
  });

  test("a lift that really lands on another note still counts for the note pressed", async ({ page }) => {
    await boot(page);
    // A finger's lift can reach another note than the one it pressed (the browser gave the press to W from the contact
    // patch, the lift to the note under the patch's center). Device input cannot be made to split so, so each tap here
    // is the pair of pointer events a phone sends: down on W, up on T, the same finger.
    const tap = () => page.evaluate(() => {
      const one = (id: string) => (window as any).__s.v2.nodes.one(id).textElement.node as Element;
      const r = one("W").getBoundingClientRect(), at = { clientX: r.x + r.width * 0.4, clientY: r.y + 1, pointerId: 7, pointerType: "touch", isPrimary: true, bubbles: true, composed: true, button: 0 };
      one("W").dispatchEvent(new PointerEvent("pointerdown", { ...at, buttons: 1 }));
      one("T").dispatchEvent(new PointerEvent("pointerup", { ...at, clientY: at.clientY - 2, buttons: 0 }));
    });
    await tap();
    await page.waitForTimeout(150);
    await tap();
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => (window as any).__presses)).toEqual(["pointerdown:W", "pointerup:T", "pointerdown:W", "pointerup:T"]);
    expect(await state(page)).toEqual({ entered: expect.any(String), sel: ["W"], editing: ["W"] });
  });

  for (const [id, gap, roll] of [["T", 150, 2], ["W", 220, 3], ["T", 300, 1], ["W", 120, 0]] as const) {
    test(`note ${id}, ${gap} ms between taps, finger rolls ${roll} px`, async ({ page }) => {
      await boot(page);
      const r = await rectOf(page, id);
      const p = { x: r.x + r.w * 0.4, y: r.y + r.h * 0.5 };
      await fingerTap(page, p.x, p.y, 90, roll);
      await page.waitForTimeout(gap);
      await fingerTap(page, p.x + 1, p.y, 90, roll, gap);
      await page.waitForTimeout(300);
      expect(await state(page)).toEqual({ entered: expect.any(String), sel: [id], editing: [id] });
    });
  }

  test("one tap still selects the whole group, two slow taps go in on the note, a drag still moves it", async ({ page }) => {
    await boot(page);
    const r = await rectOf(page, "T");
    const p = { x: r.x + r.w * 0.4, y: r.y + r.h * 0.5 };
    await fingerTap(page, p.x, p.y, 90, 2);
    await page.waitForTimeout(700);
    let s = await state(page);
    expect(s.entered).toBeFalsy();
    expect([...s.sel].sort()).toEqual(["C", "T", "W"]);
    expect(s.editing).toEqual([]);
    // A slow second tap on a member of the selected group goes in on it, with no editor.
    await fingerTap(page, p.x, p.y, 90, 2);
    await page.waitForTimeout(300);
    expect(await state(page)).toEqual({ entered: expect.any(String), sel: ["T"], editing: [] });
    // Out again, and a drag of the group moves it.
    await reset(page);
    await page.waitForTimeout(600);
    const before = await rectOf(page, "C");
    await fingerTap(page, p.x, p.y, 240, 60);
    await page.waitForTimeout(400);
    const after = await rectOf(page, "C");
    expect(Math.abs(after.x - before.x)).toBeGreaterThan(20);
    expect((await state(page)).editing).toEqual([]);
  });
});
