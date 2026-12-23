// A slate with SVG pictures held in their addresses opens with everything on it: a picture is drawn as before, and one
// that repeats its parts too often is left out, on a note, in an icon and behind the slate. What is stored stays.
import { expect, test } from "@playwright/test";

test("a slate opens with its held pictures, and without one that repeats too much", async ({ page }) => {
  await page.goto("/test.html");
  const got = await page.evaluate(async () => {
    const { Slate } = await import(/* @vite-ignore */ "/src/index.ts" as string);
    const often = (n: number) => `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><g id="a">${'<rect width="20" height="20" fill="#00aa00"/>'.repeat(n)}</g>${'<use href="#a"/>'.repeat(n)}</svg>`)}`;
    const open = async (n: number) => {
      const el = document.createElement("div");
      el.style.cssText = "position:fixed;left:0;top:0;width:900px;height:600px";
      document.body.replaceChildren(el);
      const slate = new Slate(el, { viewPort: { originalWidth: 900, originalHeight: 600 }, showZoom: false, showBirdsEye: false, containerStyle: { backgroundColor: "#ffffff", backgroundImage: often(n) } });
      const box = { y: 40, width: 90, height: 90, text: "" };
      slate.addNode({ id: "words", x: 20, y: 200, width: 160, height: 60, text: "Still here" });
      slate.addNode({ id: "note", x: 20, ...box, image: often(n), imageOrigWidth: 20, imageOrigHeight: 20 });
      slate.addNode({ id: "icon", x: 140, ...box, svgContent: `<svg><rect width="20" height="20"/><image width="20" height="20" href="${often(n)}"/></svg>` });
      await new Promise((r) => setTimeout(r, 500));
      const group = (id: string) => slate.getNode(id).svgGroup.node as SVGElement;
      return {
        words: group("words").textContent!.trim(),
        note: el.querySelectorAll("pattern image").length,
        icon: [group("icon").querySelectorAll("rect").length > 0, group("icon").querySelectorAll("image").length],
        behind: el.style.backgroundImage.length > 100,
        kept: [slate.getNode("note").options.image === often(n), slate.getNode("icon").options.svgContent.includes(often(n)), slate.options.containerStyle.backgroundImage === often(n)],
        fitted: slate.getNode("icon").nestedSvg.node.getAttribute("viewBox"),
      };
    };
    return { few: await open(10), many: await open(300) };
  });
  expect(got.few).toMatchObject({ words: "Still here", note: 1, icon: [true, 1], behind: true, kept: [true, true, true], fitted: "0 0 20 20" });
  expect(got.many).toMatchObject({ words: "Still here", note: 0, behind: false, kept: [true, true, true] });
  expect(got.many.icon[1]).toBe(0);
});
