// A saved run that is drawn on an open canvas (send: false: the server holds it already) gives words on a page their size at once, as
// the same slate loaded anew does. 2026-12-27: a certificate's title made bigger in the app's chat and kept was drawn 393 px wide, where
// its preview had shown 441 and a reload 446: fitted to the box of the smaller letters.
import { test, expect, type Page } from "@playwright/test";

const PAGE = { id: "p", x: 0, y: 0, width: 1056, height: 816, text: "", backgroundColor: "#fffdf6", page: { v: 1, unit: "px", w: 1056, h: 816 } };
const note = ({ x, y, ...options }: any) => ({ options: { shape: "rectangle", vectorPath: "rectangle", xPos: x, yPos: y, borderWidth: 0, backgroundColor: "transparent", fontColor: "#111111", foregroundColor: "#111111", fontFamily: "Arial", ...options }, relationships: { associations: [] } });
const title = (more: any = {}) => note({ id: "t", x: 200, y: 160, width: 656, height: 112, text: "Certificate", fontSize: 84, pageId: "p", ...more });
const doc = (...nodes: any[]) => ({ options: { id: "SEED", name: "Design" }, nodes: [note(PAGE), ...nodes] });

async function open(page: Page, json: any) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await load(page, json);
}
const load = (page: Page, json: any) => page.evaluate(async (json) => {
  const w = window as any;
  document.getElementById("slateCanvas")?.remove();
  const container = document.createElement("div");
  container.id = "slateCanvas";
  container.style.cssText = "position:fixed;left:0;top:0;z-index:9;width:1200px;height:900px;background:#fff";
  document.body.prepend(container);
  w.slate = await new w.Slatebox.slate({ container: "slateCanvas", id: "alone", allowCollaboration: false }, { onSlateChanged() {}, isReadOnly: () => false }).init();
  await w.slate.loadJSON(JSON.stringify(json));
  await w.slate.v2.whenBuilt?.();
  await w.slate.v2.pagesReady;
  w.slate.v2.canvas.viewbox(0, 0, 1200, 900);
}, json);
const later = (page: Page) => page.evaluate(() => new Promise((done) => setTimeout(done, 700)));
/** How wide and how high the title's words are drawn. */
const drawn = (page: Page) => page.evaluate(() => { const live = (window as any).slate.v2, el = live.nodes.one("t").textElement.node, r = el.getBoundingClientRect(), zoom = live.canvas.node.getScreenCTM().a; return { width: Math.round(r.width / zoom), height: Math.round(r.height / zoom), transform: el.getAttribute("transform"), size: el.getAttribute("font-size"), box: live.nodes.one("t").options.height }; });
/** The plan as a saved run is drawn by the app (executeSlateOperations). */
const keep = (page: Page, changes: any, how: any) => page.evaluate(async ([changes, how]) => {
  const { applySlateOperations } = await import(/* @vite-ignore */ "/src/core/SlateOperations.ts" as string);
  await applySlateOperations((window as any).slate.v2, { message: "Bigger", operations: [{ kind: "update_nodes", target: { ids: ["t"] }, changes }] }, how).applied;
}, [changes, how]);
const stored = (page: Page) => page.evaluate(() => JSON.parse((window as any).slate.v2.exportJSON()));

for (const [name, more, changes] of [
  ["the letters alone", {}, { fontSize: 118 }],
  ["the letters and a wider, taller box", {}, { fontSize: 118, width: 760, height: 160, x: 148 }],
  ["letters of a note with its own line height", { lineHeight: 1.1 }, { fontSize: 118 }],
  ["a title whose lines were stored", { textFit: "grow" }, { fontSize: 118 }],
  ["a title on no page", { pageId: undefined }, { fontSize: 118 }],
  ["a title on no page, with a box of its own size too", { pageId: undefined }, { fontSize: 118, width: 700, height: 116 }],
  ["a title on no page in a lower box alone", { pageId: undefined, fontSize: 118, height: 160 }, { height: 90 }],
] as const) {
  for (const how of [{ replay: true, send: false, as: "own" }, { replay: true, send: false, as: "others" }]) {
    test(`${name}, kept (${how.as}): drawn at once as it is after a reload`, async ({ page }) => {
      await open(page, doc(title(more)));
      await later(page);
      const before = await drawn(page);
      await keep(page, changes, how);
      await later(page);
      const now = await drawn(page), json = await stored(page);
      await load(page, json);
      await later(page);
      const fresh = await drawn(page);
      console.log(JSON.stringify({ name, as: how.as, before, now, fresh }));
      if ("fontSize" in changes) expect(now.width).toBeGreaterThan(before.width * 1.35);
      expect(now.transform).toBe(fresh.transform);
      expect(now.box).toBe(fresh.box);
      expect(Math.abs(now.width - fresh.width)).toBeLessThanOrEqual(2);
      expect(Math.abs(now.height - fresh.height)).toBeLessThanOrEqual(2);
    });
  }
}
