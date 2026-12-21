import { test, expect } from "@playwright/test";

// U7: onNodeImageChanged was a stub (console.log) — picking an image did nothing.
// It now sets an image pattern fill on the node (and clears back to the solid
// color when the image is removed).
test.describe("node image fill applies + clears (§U7)", () => {
  test("setting an image fills the node with a pattern; clearing restores color", async ({
    page,
  }) => {
    await page.goto("/test.html");
    await page.waitForFunction(() => (window as any).Slatebox);

    const res = await page.evaluate(async () => {
      const sb = (window as any).Slatebox;
      const div = document.createElement("div");
      div.id = "slateCanvas";
      div.style.cssText =
        "width:900px;height:600px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
      document.body.appendChild(div);
      const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
      s.nodes.add(new sb.node({ id: "N", xPos: 300, yPos: 250, width: 160, height: 100, text: "N", backgroundColor: "#123456" }));
      await new Promise((r) => setTimeout(r, 300));

      const shape = () =>
        document.querySelector(
          '#slateCanvas [data-node-id="N"] path[data-shape-path]'
        ) as SVGElement;
      const fillBefore = shape().getAttribute("fill");

      const img =
        "data:image/svg+xml;base64," +
        btoa('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="orange"/></svg>');
      s.v2.invoker.onNodeImageChanged({ data: { id: "N", img, w: 40, h: 40 } });
      await new Promise((r) => setTimeout(r, 300));
      const fillAfter = shape().getAttribute("fill");
      const optImage = !!s.v2.nodes.one("N").options.image;

      s.v2.invoker.onNodeImageChanged({ data: { id: "N", img: null } });
      await new Promise((r) => setTimeout(r, 200));
      const fillCleared = shape().getAttribute("fill");
      const optCleared = s.v2.nodes.one("N").options.image;

      return { fillBefore, fillAfter, optImage, fillCleared, optCleared };
    });

    expect(res.fillBefore).not.toContain("url(");
    // Image applied → fill references an SVG pattern.
    expect(res.fillAfter).toContain("url(");
    expect(res.optImage).toBe(true);
    // Cleared → back to a solid color, no pattern reference, option removed.
    expect(res.fillCleared).not.toContain("url(");
    expect(res.optCleared).toBeFalsy();
  });
});

// A round dot in a picture is round on every note. A rectangle's outline is 100 x 60 units stretched to the note, and the
// picture was fitted to the outline: a square icon on a square note lost its top and bottom and was drawn 5:3 too tall,
// and so was every photo that was not 5:3 (AWS icons on TEST, 2026-12-21).
test.describe("a picture keeps its proportions", () => {
  const picture = (w: number, h: number) =>
    "data:image/svg+xml;base64," + Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#0000ff"/><circle cx="${w / 2}" cy="${h / 2}" r="${Math.min(w, h) / 5}" fill="#ff0000"/><rect width="${w}" height="${h / 20}" fill="#00ff00"/></svg>`,
    ).toString("base64");

  for (const [name, shape, fit, pic, size, resized, turned] of [
    ["a square icon", "rectangle", "cover", [48, 48], [160, 160], [260, 130], "circle"],
    ["a portrait photo", "rectangle", "cover", [900, 1200], [180, 240], [240, 180], "ellipse"],
    ["a wide photo on a rounded note", "roundedrectangle", "cover", [1200, 500], [240, 100], [120, 200], "circle"],
    ["a fitted picture", "rectangle", undefined, [100, 100], [220, 140], [120, 220], "circle"],
    ["a tall photo cropped from the start", "rectangle", "cover", [600, 1200], [240, 120], [160, 160], "roundedrectangle"],
    ["a picture in an ellipse", "ellipse", "cover", [300, 300], [160, 160], [240, 120], "rectangle"],
    // drawn round inside a note that is not square, as a note whose shape was changed to a circle is
    ["a picture in a circle on a wide note", "circle", "cover", [48, 48], [240, 120], [180, 180], "rectangle"],
    ["a tall photo in a circle on a wide note", "circle", "cover", [600, 1200], [240, 120], [180, 180], "ellipse"],
    ["a fitted picture in a circle on a tall note", "circle", undefined, [100, 100], [140, 220], [180, 180], "rectangle"],
  ] as const) {
    test(name, async ({ page }) => {
      await page.goto("/test.html");
      await page.waitForFunction(() => (window as any).Slatebox);
      await page.evaluate(async (note) => {
        const sb = (window as any).Slatebox;
        const div = document.createElement("div");
        div.id = "slateCanvas";
        div.style.cssText = "width:900px;height:600px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
        document.body.appendChild(div);
        const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
        s.nodes.add(new sb.node({ id: "N", xPos: 300, yPos: 200, text: "", backgroundColor: "#ffffff", borderWidth: 0, ...note }));
        (window as any).__s = s;
      }, { width: size[0], height: size[1], shape, vectorPath: shape, image: picture(pic[0], pic[1]), imageOrigWidth: pic[0], imageOrigHeight: pic[1], imageFit: fit });

      const seen = async () => {
        await page.waitForTimeout(250);
        const box = await page.evaluate(() => {
          const r = document.querySelector('#slateCanvas [data-node-id="N"] path[data-node-background-path]')!.getBoundingClientRect();
          return { width: r.width, height: r.height };
        });
        const shot = (await page.screenshot({ clip: { x: 0, y: 0, width: 900, height: 600 } })).toString("base64");
        return { box, ...(await page.evaluate(async (png) => {
          const img = new Image();
          img.src = `data:image/png;base64,${png}`;
          await img.decode();
          const c = document.createElement("canvas");
          c.width = img.width; c.height = img.height;
          const g = c.getContext("2d")!;
          g.drawImage(img, 0, 0);
          const d = g.getImageData(0, 0, c.width, c.height).data;
          const of = (is: (r: number, gr: number, b: number) => boolean) => {
            let [l, t, r, b] = [Infinity, Infinity, -1, -1];
            for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {
              const i = (y * c.width + x) * 4;
              if (is(d[i], d[i + 1], d[i + 2])) { l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y); }
            }
            return { width: (r - l + 1) / devicePixelRatio, height: (b - t + 1) / devicePixelRatio };
          };
          return { dot: of((r, gr, b) => r > 200 && gr < 80 && b < 80), top: of((r, gr, b) => gr > 200 && r < 80 && b < 80) };
        }, shot)) };
      };
      const scaleOf = (w: number, h: number) => (fit === "cover" ? Math.max : Math.min)(w / pic[0], h / pic[1]);
      const check = ({ box, dot }: any, when: string) => {
        const across = (Math.min(pic[0], pic[1]) / 5) * 2 * scaleOf(box.width, box.height);
        expect(Math.abs(dot.width - dot.height), `${when}: the dot is round (${dot.width} x ${dot.height})`).toBeLessThanOrEqual(2);
        expect(Math.abs(dot.width - across), `${when}: at the picture's own scale (${dot.width}, not ${across})`).toBeLessThanOrEqual(2.5);
      };
      const first = await seen();
      check(first, "drawn");
      if (Math.abs(pic[0] / pic[1] - size[0] / size[1]) < 0.01 && shape !== "ellipse" && shape !== "circle") expect(first.top.height, "nothing is cut off its top").toBeGreaterThan(1);

      await page.evaluate(([w, h]) => { (window as any).__s.v2.nodes.one("N").setSize(w, h); }, resized as any);
      check(await seen(), "resized");

      // Another shape: the picture is on it at once, not only once the slate is opened again.
      await page.evaluate((to) => { (window as any).__s.v2.nodes.one("N").setShape(to); }, turned);
      check(await seen(), `turned into a ${turned}`);
    });
  }
});
