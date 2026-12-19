import { test, expect, type Page } from "@playwright/test";

// A shape that wears a filter (an effect, an elevation, a glow) is drawn whole, in every browser and in its pictures.
// The filter was on the shape's nested <svg>: Firefox cut the shape off at its viewBox's size (a 240 px star at 125, a
// sticky note not drawn at all) and Safari cut its shadow off at the note's box (src/core/shapeFilter.ts). Run in all
// three: npx playwright test shape-filter-whole
//
// Each shape is drawn twice, plain and with a filter. Wherever the plain one has ink, the other has it too.

const WIDTH = 240;
const HEIGHT = 160;
const CELL = { width: 300, height: 220 };
const ACROSS = 8;
const FILTERS: Record<string, any> = {
  dropShadow: { filters: { vect: "dropShadow" } },
  postItNote: { filters: { vect: "postItNote" } },
  pencil: { filters: { vect: "pencil" } },
  elevation: { elevation: "e2" },
  glow: { glow: { color: "#0088ff", radius: 10, opacity: 0.8 } },
};
// One a person drew, in a box of its own that does not start at 0.
const OWN = { vectorPath: "M40 40 L60 40 L60 52 L52 52 L50 60 L48 52 L40 52 Z", fillRule: "nonzero" };

const at = (i: number) => ({ x: 30 + (i % ACROSS) * CELL.width, y: 30 + Math.floor(i / ACROSS) * CELL.height });

/** Every shape on one slate, plain then with the filter (cells 2i and 2i + 1). The shapes' names, and the slate's size. */
async function draw(page: Page, paint: any) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  const shapes: string[] = await page.evaluate(() => [...(window as any).ShapeRegistry.getShapeNames(), "custom"]);
  const size = { width: ACROSS * CELL.width, height: Math.ceil((shapes.length * 2) / ACROSS) * CELL.height };
  await page.setViewportSize(size);
  const notes = shapes.flatMap((shape, i) =>
    [{}, paint].map((look, k) => ({
      id: `n${2 * i + k}`, xPos: at(2 * i + k).x, yPos: at(2 * i + k).y, width: shape === "circle" ? HEIGHT : WIDTH, height: HEIGHT,
      shape, text: "", backgroundColor: "#000000", borderWidth: 0, ...(shape === "custom" && OWN), ...look,
    })),
  );
  await page.evaluate(
    async ({ notes, size }) => {
      const sb = (window as any).Slatebox;
      const div = document.createElement("div");
      div.id = "whole";
      div.style.cssText = `width:${size.width}px;height:${size.height}px;position:fixed;top:0;left:0;z-index:1000;background:#fff`;
      document.body.appendChild(div);
      const slate = await new sb.slate(
        { container: "whole", allowCollaboration: false, showZoom: false, showBirdsEye: false, viewPort: { originalWidth: size.width, originalHeight: size.height } },
        {},
      ).init();
      (window as any).whole = slate.v2;
      for (const note of notes) slate.nodes.add(new sb.node(note));
      await new Promise((r) => setTimeout(r, 500));
      document.querySelector("#whole > svg")!.setAttribute("viewBox", `0 0 ${size.width} ${size.height}`);
    },
    { notes, size },
  );
  return { shapes, size };
}

/** By shape: of the plain one's ink in a picture of the slate, the share the one with the filter has too. */
async function inkKept(page: Page, png: string, shapes: string[], size: { width: number }) {
  const cells = shapes.map((_, i) => [at(2 * i), at(2 * i + 1)]);
  const kept = await page.evaluate(
    async ({ png, cells, size, WIDTH, HEIGHT }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${png}`;
      await image.decode();
      const scale = image.width / size.width;
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext("2d")!;
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0);
      const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
      const black = (x: number, y: number) => data[(Math.round(y * scale) * canvas.width + Math.round(x * scale)) * 4] < 60;
      return cells.map(([plain, worn]) => {
        let ink = 0;
        let both = 0;
        for (let x = 0; x < WIDTH; x += 3)
          for (let y = 0; y < HEIGHT; y += 3) {
            if (!black(plain.x + x, plain.y + y)) continue;
            ink++;
            if (black(worn.x + x, worn.y + y)) both++;
          }
        return { ink, share: both / ink };
      });
    },
    { png, cells, size, WIDTH, HEIGHT },
  );
  return Object.fromEntries(shapes.map((shape, i) => [shape, kept[i]]));
}

// The least of a shape's ink that is whole. The pencil moves the edge about, in the shape's own units: 12 px on the drawn
// shape above, whose box is 20 wide. (The cuts took a third of a shape or more.)
const whole = (name: string) => (name === "pencil" ? 0.9 : 0.97);

for (const [name, paint] of Object.entries(FILTERS)) {
  test(`${name}: every shape is whole on the canvas and in its SVG and PNG`, async ({ page }) => {
    const { shapes, size } = await draw(page, paint);
    const frame = { x: 0, y: 0, ...size };
    const look = async () => (await page.screenshot({ scale: "css" })).toString("base64");
    const canvas = await look();
    const png = await page.evaluate(async (frame) => String(await (window as any).Export.exportPNG((window as any).whole, { base64: true, scale: 1, frame })).replace(/^data:[^,]*,/, ""), frame);
    // the SVG file, opened by this browser
    await page.evaluate(async (frame) => {
      const svg = (window as any).Export.exportSVG((window as any).whole, { frame });
      const image = new Image();
      image.src = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
      image.style.cssText = "position:fixed;top:0;left:0;z-index:2000;background:#fff";
      document.body.appendChild(image);
      await image.decode();
    }, frame);
    const file = await look();

    for (const [picture, data] of Object.entries({ canvas, png, file }))
      for (const [shape, { ink, share }] of Object.entries(await inkKept(page, data, shapes, size))) {
        expect(ink, `${shape} is drawn (${picture})`).toBeGreaterThan(300);
        expect.soft(share, `${shape} is whole (${picture})`).toBeGreaterThan(whole(name));
      }
  });
}

test("a shape's shadow is whole too, and goes with its effect", async ({ page }) => {
  await draw(page, FILTERS.postItNote);
  // under a rectangle's bottom edge: 3 px past its box, where the shadow is at its darkest
  const under = async (i: number) => {
    const box = at(i);
    const shot = await page.screenshot({ scale: "css", clip: { x: box.x + WIDTH / 2, y: box.y + HEIGHT + 3, width: 1, height: 1 } });
    return page.evaluate(async (png) => {
      const image = new Image();
      image.src = `data:image/png;base64,${png}`;
      await image.decode();
      const context = document.createElement("canvas").getContext("2d")!;
      context.drawImage(image, 0, 0);
      return context.getImageData(0, 0, 1, 1).data[0];
    }, shot.toString("base64"));
  };
  const names: string[] = await page.evaluate(() => (window as any).ShapeRegistry.getShapeNames());
  for (const shape of ["roundedrectangle", "trapezium", "triangle"]) {
    const i = names.indexOf(shape);
    expect(await under(2 * i), `${shape}, plain`).toBe(255);
    expect(await under(2 * i + 1), `${shape}, with its shadow`).toBeLessThan(200);
    await page.evaluate((id) => (window as any).whole.nodes.one(id).filters.remove("postItNote"), `n${2 * i + 1}`);
    expect(await under(2 * i + 1), `${shape}, its effect taken off`).toBe(255);
  }
});
