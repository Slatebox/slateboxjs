import { expect, test, type Page } from "@playwright/test";

// The canvas by keyboard in a real browser: which note a key acts on, and where the focus is.

const where = (page: Page) => page.evaluate(() => {
  const at = document.activeElement as Element, slate = (window as any).slate;
  if (at === document.body) return "page";
  if (at === slate.canvas.node) return "canvas";
  return at.closest("[data-node-id]")?.getAttribute("data-node-id") ?? at.className;
});
const state = (page: Page) => page.evaluate(() => {
  const slate = (window as any).slate;
  return {
    chosen: slate.getSelectedNodes().map((n: any) => n.id),
    writing: slate.getAllNodes().filter((n: any) => n.editor?.isInlineEditing?.()).map((n: any) => n.id),
  };
});
const clickNote = async (page: Page, id: string) => {
  const box = (await page.locator(`[data-node-id="${id}"]`).first().boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(500);
};

test.beforeEach(async ({ page }) => {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).SlateboxJS);
  await page.evaluate(async () => {
    const s = (window as any).SlateboxJS("#app", { viewPort: { originalWidth: 1200, originalHeight: 800 } });
    (window as any).slate = s;
    for (const [i, id] of ["a", "b", "c"].entries()) await s.addNode({ id, text: id, x: 150 + i * 220, y: 200, width: 120, height: 80 }).ready;
    s.undoRedo.forceSnapshot();
  });
  await page.waitForTimeout(400);
});

test("Enter acts on the note with the focus, and on the note just clicked", async ({ page }) => {
  await page.evaluate(() => (window as any).slate.getNode("a").svgGroup.node.focus());
  await page.keyboard.press("Enter");
  expect(await state(page)).toEqual({ chosen: ["a"], writing: [] });
  await page.evaluate(() => (window as any).slate.getNode("b").svgGroup.node.focus());
  await page.keyboard.press("Enter");
  expect(await state(page)).toEqual({ chosen: ["b"], writing: [] });
  // the mouse chooses another: Enter is for that one, wherever the keyboard was
  await clickNote(page, "c");
  expect((await state(page)).chosen).toEqual(["c"]);
  expect(await where(page)).not.toBe("b");
  await page.keyboard.press("Enter");
  expect(await state(page)).toEqual({ chosen: ["c"], writing: ["c"] });
});

for (const [name, keys] of Object.entries({ "Control+D": ["ControlOrMeta+d"], "Control+C and Control+V": ["ControlOrMeta+c", "ControlOrMeta+v"] })) {
  test(`${name}, Enter and typing: the words are the copy's, and so is the focus`, async ({ page }) => {
    await page.evaluate(() => (window as any).slate.getNode("a").svgGroup.node.focus());
    await page.keyboard.press("Enter");
    for (const key of keys) await page.keyboard.press(key);
    await page.waitForFunction(() => (window as any).slate.getAllNodes().length === 4);
    await page.waitForTimeout(300);
    const { chosen: [copy] } = await state(page);
    expect(["a", "b", "c"]).not.toContain(copy);
    expect(await where(page)).toBe(copy);
    await page.keyboard.press("Enter");
    expect(await state(page)).toEqual({ chosen: [copy], writing: [copy] });
    await page.keyboard.type("new words");
    await page.keyboard.press("Escape");
    await page.waitForTimeout(200);
    const texts = await page.evaluate((id) => ["a", id].map((each) => (window as any).slate.getNode(each).options.text), copy);
    expect(texts[0]).toBe("a");
    expect(texts[1]).toContain("new words");
  });
}

test("a note the page chooses while the focus is on another: Enter is for the chosen one", async ({ page }) => {
  await page.evaluate(() => { const s = (window as any).slate; s.getNode("a").svgGroup.node.focus(); s.selectNodes([s.getNode("b")]); });
  await page.waitForTimeout(100);
  expect(await where(page)).toBe("a");
  await page.keyboard.press("Enter");
  expect(await state(page)).toEqual({ chosen: ["b"], writing: ["b"] });
});

test("Delete, Undo and Redo by keyboard never lose the focus", async ({ page }) => {
  await page.evaluate(() => (window as any).slate.getNode("b").svgGroup.node.focus());
  await page.keyboard.press("Enter");
  await page.keyboard.press("Delete");
  await page.waitForTimeout(800);
  expect(await where(page)).toBe("canvas");
  await page.keyboard.press("Control+z");
  await page.waitForTimeout(800);
  expect(await where(page)).toBe("b");
  await page.keyboard.press("Control+Shift+z");
  await page.waitForTimeout(800);
  expect(await where(page)).toBe("canvas");
});

test("after a delete, Tab and Shift+Tab go on from where the note was", async ({ page }) => {
  await page.evaluate(() => (window as any).slate.getNode("b").svgGroup.node.focus());
  await page.keyboard.press("Enter");
  await page.keyboard.press("Delete");
  await page.waitForTimeout(300);
  await page.keyboard.press("Tab");
  expect(await where(page)).toBe("c");
  await page.keyboard.press("Enter");
  await page.keyboard.press("Delete");
  await page.waitForTimeout(300);
  await page.keyboard.press("Shift+Tab");
  expect(await where(page)).toBe("a");
});

test("the tree a screen reader is given: no nameless drawings, a pressed note, a named field", async ({ page }) => {
  await page.evaluate(async () => {
    const s = (window as any).slate;
    for (let i = 0; i < 5; i += 1) await s.addNode({ id: `m${i}`, text: `m${i}`, x: 150 + i * 200, y: 420, width: 120, height: 80 }).ready;
    const ids = ["a", "b", "c", "m0", "m1", "m2", "m3", "m4"];
    ids.slice(1).forEach((id, i) => s.getNode(ids[i]).relationships.addAssociation(s.getNode(id)));
    s.clearSelection();
  });
  await page.waitForTimeout(600);
  const cdp = await page.context().newCDPSession(page);
  const tree = async () => ((await cdp.send("Accessibility.getFullAXTree" as any)) as any).nodes.filter((n: any) => !n.ignored)
    .map((n: any) => ({ role: n.role?.value, name: n.name?.value ?? "", pressed: n.properties?.find((p: any) => p.name === "pressed")?.value.value }));
  const nameless = (await tree()).filter((n: any) => /^graphics|^image$|^img$/i.test(n.role) && !n.name);
  expect(nameless).toEqual([]);
  await page.evaluate(() => (window as any).slate.getNode("b").svgGroup.node.focus());
  await page.keyboard.press("Enter");
  expect((await tree()).filter((n: any) => n.pressed === "true").map((n: any) => n.name)).toEqual(["b"]);
  await page.keyboard.press("Enter");
  await page.waitForTimeout(200);
  expect((await tree()).filter((n: any) => n.role === "textbox").map((n: any) => n.name)).toEqual(["Words of the note"]);
});

test("a line by keyboard, from a button beside the canvas: Tab to the other note, Enter", async ({ page }) => {
  await page.evaluate(() => {
    const slate = (window as any).slate, button = document.body.appendChild(document.createElement("button"));
    button.id = "line";
    button.onclick = () => { slate.startLineFrom("a").then((r: any) => { (window as any).result = r.result; }); };
    slate.getNode("a").svgGroup.node.focus();
  });
  const lines = () => page.evaluate(() => (window as any).slate.getAllNodes().flatMap((n: any) => n.relationships.associations.map((l: any) => `${l.parentId}>${l.childId}`)));
  await page.keyboard.press("Enter");
  await page.locator("#line").focus();
  await page.keyboard.press("Enter");
  // the keyboard is on the note the line starts from, and the other notes are one Tab away
  expect(await where(page)).toBe("a");
  await page.keyboard.press("Tab");
  expect(await where(page)).toBe("b");
  await page.keyboard.press("Tab");
  expect(await where(page)).toBe("c");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(300);
  expect(await lines()).toEqual(["a>c"]);
  expect(await page.evaluate(() => (window as any).slate._liveRegion.textContent)).toBe("Line from a to c");
  expect(await where(page)).toBe("c");
  // given up: nothing is made, and the focus is still on a note
  await page.locator("#line").focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => (window as any).result)).toBe("cancelled");
  expect(await lines()).toEqual(["a>c"]);
  // by mouse the focus stays as it was
  await page.locator("#line").click();
  expect(await where(page)).not.toBe("a");
  await clickNote(page, "b");
  expect(await lines()).toEqual(["a>c", "a>b"]);
});
