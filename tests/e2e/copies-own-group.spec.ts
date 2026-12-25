import { expect, test } from "@playwright/test";

// Copies of notes that were a group are a group of their own, so what is done to one of the two is not done to the other;
// a copy of one of them alone is in no group. One undo takes the whole copy back.
test("copies of a group are a group of their own, and one of them alone is in none", async ({ page }) => {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  const made = await page.evaluate(async () => {
    const sb = (window as any).Slatebox, div = document.createElement("div"), wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    div.id = "slateCanvas"; div.style.cssText = "width:900px;height:600px;position:fixed;top:0;left:0;z-index:1000;background:#fff"; document.body.appendChild(div);
    const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    for (const [id, x, groupId] of [["db", 100, "g"], ["icon", 130, "g"], ["other", 400, "h"], ["mate", 600, "h"], ["free", 100, undefined]] as const) s.nodes.add(new sb.node({ id, xPos: x, yPos: id === "free" ? 400 : 100, width: 90, height: 60, text: id, ...(groupId && { groupId }) }));
    await wait(400);
    const all = () => s.v2.nodes.allNodes, before = new Set(all().map(({ id }: any) => id)), key = (k: string) => document.dispatchEvent(new KeyboardEvent("keydown", { key: k, ctrlKey: true, bubbles: true, cancelable: true }));
    s.v2.selectNodes(["db", "icon", "other", "free"].map((id) => s.v2.nodes.one(id)));
    await wait(100);
    const groups = async (press: string[]) => { for (const each of press) { key(each); await wait(500); } const now = all().filter(({ id }: any) => !before.has(id)); now.forEach(({ id }: any) => before.add(id)); return Object.fromEntries(now.map(({ options }: any) => [options.text, options.groupId ?? null])); };
    const duplicate = await groups(["d"]), paste = await groups(["c", "v"]);
    // One step back takes all copies of the paste away, one more those of the duplicate.
    const left: number[] = [];
    for (let i = 0; i < 2; i++) { s.v2.undo(); await wait(600); left.push(all().length); }
    return { duplicate, paste, left, was: ["db", "icon", "other", "mate"].map((id) => s.v2.nodes.one(id).options.groupId) };
  });
  expect(made.was).toEqual(["g", "g", "h", "h"]);
  for (const copy of [made.duplicate, made.paste]) {
    expect(copy.db).toBeTruthy();
    expect(copy.db).not.toBe("g");
    expect(copy).toEqual({ db: copy.db, icon: copy.db, other: null, free: null });
  }
  expect(made.left).toEqual([9, 5]);
  expect(made.paste.db).not.toBe(made.duplicate.db);
});
