import { randomBytes } from "node:crypto";
import { expect, test, type Page } from "@playwright/test";
import { deleteDisposableAccounts, disposableHost } from "./app-cleanup.shared";
import { canvasReady } from "./app-host.shared";

// A slate copied with the app's own "Make a copy" (the slates.copy action): the copy is opened from what is stored, and
// its photo, gradient and arrowhead are drawn though a drawing with a <defs> of its own comes first.
const origin = process.env.SLATEBOX_APP_URL || "http://localhost:3000";
deleteDisposableAccounts(test);

const DRAWING = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 60"><defs><linearGradient id="mine"><stop offset="0" stop-color="#00aa00"/><stop offset="1" stop-color="#0000aa"/></linearGradient></defs><rect width="90" height="60" fill="url(#mine)"/></svg>';
const note = (id: string, xPos: number, yPos: number, more: object = {}, associations: object[] = []) =>
  ({ options: { id, xPos, yPos, width: 160, height: 100, text: "", backgroundColor: "#ffffff", ...more }, relationships: { associations } });

const call = (page: Page, method: string, input: object) =>
  page.evaluate(([method, input]) => (window as any).Meteor.callAsync(method, input), [method, input] as const);
const read = async (page: Page, shareId: string) => (await call(page, "slates.open", { shareId })).slateBase;

/** What the slate's notes and lines point at: drawn when it is in the slate's own <defs>, lost when it is not. */
const look = (page: Page) => page.evaluate(() => {
  const root = (window as any).slate.v2.canvas.node as SVGSVGElement;
  const found: Record<string, "drawn" | "lost"> = {};
  for (const el of root.querySelectorAll("*")) {
    const name = el.closest("[data-node-id]")?.getAttribute("data-node-id") ?? "line";
    if (name === "drawing") continue;
    for (const attr of ["fill", "marker-end"]) {
      const id = /url\(["']?#([^"')]+)/.exec(el.getAttribute(attr) || (el as SVGElement).style.getPropertyValue(attr))?.[1];
      if (id) found[`${name} ${attr}`] = document.getElementById(id)?.closest("defs")?.parentNode === root ? "drawn" : "lost";
    }
  }
  return found;
});

test("a copied slate shows its photo, gradient and arrowhead beside a drawing with its own <defs>", async ({ page }) => {
  test.skip(!disposableHost(origin), "Makes a disposable account on a local app or on staging");
  await page.goto(origin + "/plans");
  await page.waitForFunction(() => (window as any).Accounts && (window as any).Meteor.status().connected);
  await page.evaluate((who) => new Promise<void>((resolve, reject) =>
    (window as any).Accounts.createUser(who, (error: Error) => error ? reject(error) : resolve())),
    { email: `copy-photo-${randomBytes(8).toString("hex")}@qa.slatebox.invalid`, password: randomBytes(24).toString("hex") });
  await page.waitForFunction(() => (window as any).Meteor.userId());
  const shareId = randomBytes(5).toString("hex");

  // An orange photo, made by the browser.
  const photo = await page.evaluate(() => {
    const c = document.createElement("canvas"); c.width = 80; c.height = 50;
    const at = c.getContext("2d")!; at.fillStyle = "rgb(255,165,0)"; at.fillRect(0, 0, 80, 50);
    return c.toDataURL("image/png");
  });
  await call(page, "slates.update", { slate: { shareId, options: { id: randomBytes(10).toString("hex"), name: "Photo beside a drawing" }, nodes: [
    note("drawing", 100, 100, { svgContent: DRAWING }),
    note("photo", 350, 100, { image: photo, imageOrigWidth: 80, imageOrigHeight: 50 }),
    note("two", 600, 100, { backgroundColor: "#ff0000-#0000ff" }, [{ id: "line", parentId: "two", childId: "end", isActive: true, lineColor: "#333333", lineWidth: 3, showChildArrow: true }]),
    note("end", 600, 300),
  ] } });
  const stored = (slate: any) => Object.fromEntries(slate.nodes.map((n: any) => [n.options.id, { image: n.options.image, svgContent: n.options.svgContent }]));
  const before = stored(await read(page, shareId));
  expect(before.photo.image).toBeTruthy();
  expect(before.drawing.svgContent).toContain("<defs>");

  const { shareId: copied } = await call(page, "slates.copy", { shareId });
  expect(copied).not.toBe(shareId);
  for (const key of [copied, shareId]) {
    await page.goto(`${origin}/canvas/${key}`);
    await canvasReady(page);
    await expect(page.locator('#slateCanvas [data-node-id="photo"]').first()).toBeVisible();
    await expect.poll(() => look(page)).toEqual({ "photo fill": "drawn", "two fill": "drawn", "line marker-end": "drawn" });
  }
  expect(stored(await read(page, copied))).toEqual(before);
  expect(stored(await read(page, shareId))).toEqual(before);
});
