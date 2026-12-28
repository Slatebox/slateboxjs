import { test, expect, type Page } from "@playwright/test";
import { wideFont } from "../fixtures/wideFont";

// Words are drawn in the font they name, and measured in it. document.fonts.check() says yes for a font nobody has
// (seen in Chromium and Safari's engine), so it is never taken as an answer: a font the page does not declare
// is asked for after the words are drawn, and they are fitted again once it is here. One that cannot be had is drawn,
// measured and exported in one named stand-in, and the host is told. Run it in all three:
//   npx playwright test fonts-really-here --project=chromium --project=firefox --project=webkit
const TEXT = "Quarterly plan for the whole team";

/** Open the page with Google Fonts answered here. → the addresses asked for. */
async function open(page: Page, fonts: "here" | "gone" | "no file"): Promise<string[]> {
  const asked: string[] = [];
  await page.route(/fonts\.(googleapis|gstatic)\.com/, async (route) => {
    const url = new URL(route.request().url());
    asked.push(url.hostname.split(".")[1] + url.pathname);
    if (fonts === "gone") return route.abort();
    await new Promise((r) => setTimeout(r, 250));
    const headers = { "access-control-allow-origin": "*" };
    if (url.hostname === "fonts.gstatic.com") return fonts === "no file" ? route.fulfill({ status: 404, headers }) : route.fulfill({ contentType: "font/ttf", headers, body: Buffer.from(wideFont("Wide")) });
    const family = url.searchParams.get("family")!.split(":")[0];
    return route.fulfill({ contentType: "text/css", headers, body: `@font-face{font-family:'${family}';src:url(https://fonts.gstatic.com/wide.ttf)}` });
  });
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async (text) => {
    const w = window as any;
    const div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:900px;height:600px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    w.s = await new w.Slatebox.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    w.told = [];
    const events = (w.s.v2.options.events ??= {});
    events.onFontStandIn = (standIn: any) => w.told.push(standIn);
    w.add = (id: string, fontFamily: string, xPos = 40) => w.s.nodes.add(new w.Slatebox.node({ id, xPos, yPos: 60, width: 200, height: 60, text, fontSize: 20, fontFamily }));
    w.look = (id: string) => {
      const el = document.querySelector(`#slateCanvas [data-node-id="${id}"] text`) as SVGTextElement;
      return { lines: Array.from(el.querySelectorAll("tspan"), (t) => t.textContent), width: Math.round(el.getBBox().width), family: el.getAttribute("font-family"), height: w.s.v2.nodes.one(id).options.height };
    };
  }, TEXT);
  return asked;
}
const look = (page: Page, id: string) => page.evaluate((id) => (window as any).look(id), id);
const wait = (page: Page, ms: number) => page.evaluate((ms) => new Promise((r) => setTimeout(r, ms)), ms);

test.describe("a note's font is really here, or said not to be", () => {
  test("a font nobody declared is asked for once, and the words are measured again when it is here", async ({ page }) => {
    const asked = await open(page, "here");
    expect(await page.evaluate(() => document.fonts.size)).toBe(0);
    await page.evaluate(() => (window as any).add("a", "Poppins"));
    await wait(page, 60);
    const before = await look(page, "a");
    // Until it comes the words are in the stand-in, never the browser's own fallback.
    expect(before.family).toBe("'Poppins', Arial, sans-serif");
    await page.evaluate(() => (window as any).add("arial", "Arial", 300));
    await wait(page, 60);
    expect((await look(page, "arial")).width).toBe(before.width);
    await page.waitForFunction(() => Array.from(document.fonts).some((face) => face.status === "loaded"));
    await wait(page, 200);
    const after = await look(page, "a");
    expect(after.lines.length).toBeGreaterThan(before.lines.length);
    expect(after.height).toBeGreaterThan(before.height);
    // As a note drawn with the font already here.
    await page.evaluate(() => (window as any).add("b", "Poppins", 560));
    await wait(page, 100);
    expect(await look(page, "b")).toEqual(after);
    expect(asked).toEqual(["googleapis/css2", "gstatic/wide.ttf"]);
    expect(await page.evaluate(() => (window as any).told)).toEqual([]);
    // A PNG is drawn in it too: only "a" in the picture, whose words in the wide font fill far more of it than in Arial.
    const ink = await page.evaluate(async () => {
      const w = window as any;
      const share = async (family?: string) => {
        if (family) { w.s.v2.nodes.one("a").textElement.attr("font-family", family); }
        const img = new Image();
        img.src = await w.s.v2.png({ nodes: ["a"], noBackground: true, scale: 1 });
        await img.decode();
        const canvas = document.createElement("canvas");
        [canvas.width, canvas.height] = [img.width, img.height];
        const ctx = canvas.getContext("2d")!;
        ctx.drawImage(img, 0, 0);
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let dark = 0;
        for (let i = 0; i < data.length; i += 4) if (data[i] + data[i + 1] + data[i + 2] < 200) dark++;
        return dark;
      };
      return { own: await share(), standIn: await share("Arial, sans-serif") };
    });
    expect(ink.own).toBeGreaterThan(ink.standIn * 2);
  });

  test("a note changed to a font that is not here is measured again too, bold in its own face", async ({ page }) => {
    await open(page, "here");
    await page.evaluate(() => (window as any).add("a", "Arial"));
    await wait(page, 100);
    const before = await look(page, "a");
    await page.evaluate(() => (window as any).s.v2.invoker.onNodeTextChanged({ type: "onNodeTextChanged", data: { id: "a", fontFamily: "Fredoka One", fontWeight: "bold" } }));
    await expect.poll(async () => (await look(page, "a")).lines.length).toBeGreaterThan(before.lines.length);
  });

  test("a font the page already has asks for nothing and moves nothing", async ({ page }) => {
    const asked = await open(page, "here");
    const moved = await page.evaluate(async (bytes) => {
      const w = window as any;
      for (const name of ["Own Face", "Baloo 2"]) document.fonts.add(await new FontFace(name, Uint8Array.from(bytes)).load());
      w.add("a", "Own Face");
      w.add("b", "Baloo 2", 300);
      while (document.querySelectorAll("#slateCanvas text").length < 2) await new Promise((r) => setTimeout(r, 0));
      const first = [w.look("a"), w.look("b")];
      let changes = 0;
      const watch = new MutationObserver((list) => { changes += list.length; });
      for (const text of Array.from(document.querySelectorAll("#slateCanvas text"))) watch.observe(text, { childList: true, subtree: true, characterData: true });
      await new Promise((r) => setTimeout(r, 900));
      return { first, last: [w.look("a"), w.look("b")], changes };
    }, Array.from(wideFont("Wide")));
    expect(moved.last).toEqual(moved.first);
    // A name with a number in it is a font too: its words are as wide as the other's.
    expect(moved.first[1].width).toBe(moved.first[0].width);
    expect(moved.first[0].lines.length).toBeGreaterThan(3);
    expect(moved.changes).toBe(0);
    expect(asked).toEqual([]);
  });

  for (const fonts of ["gone", "no file"] as const) {
    test(`a font that cannot be had (${fonts}) is drawn, measured and exported in one stand-in, and the host is told once`, async ({ page }) => {
      const asked = await open(page, fonts);
      await page.evaluate(() => { const w = window as any; w.add("a", "Poppins"); w.add("b", "Poppins", 300); w.add("serif", "EB Garamond", 560); });
      const before = await look(page, "a");
      await expect.poll(() => page.evaluate(() => (window as any).told.length)).toBe(2);
      // (its notes in the order they were drawn, which is not promised)
      const told = await page.evaluate(() => (window as any).told.map((standIn: any) => ({ ...standIn, notes: [...standIn.notes].sort() })));
      expect(told).toContainEqual({ family: "Poppins", drawnIn: "Arial", notes: ["a", "b"] });
      expect(told).toContainEqual({ family: "EB Garamond", drawnIn: "Georgia", notes: ["serif"] });
      // The words do not move, and what is named is what is on the screen, in the picture too.
      expect(await look(page, "a")).toEqual({ ...before, family: "Arial, sans-serif" });
      const svg = await page.evaluate(() => (window as any).s.v2.svg({}));
      expect(svg).toContain('font-family="Arial, sans-serif"');
      expect(svg).toContain('font-family="Georgia, serif"');
      expect(svg).not.toMatch(/Poppins|EB Garamond/);
      // The note keeps the font it names, and nobody is asked again for the next note.
      const count = asked.length;
      await page.evaluate(() => (window as any).add("c", "Poppins", 40));
      await expect.poll(() => page.evaluate(() => (window as any).told.at(-1))).toEqual({ family: "Poppins", drawnIn: "Arial", notes: ["c"] });
      expect(await page.evaluate(() => (window as any).s.v2.nodes.one("c").options.fontFamily)).toBe("Poppins");
      expect(asked.length).toBe(count);
    });
  }

  test("a host that serves its own fonts is asked, and nobody else", async ({ page }) => {
    const asked = await open(page, "here");
    const own: string[] = [];
    await page.route("**/own-fonts/**", (route) => {
      const path = new URL(route.request().url()).pathname;
      own.push(path);
      return path.endsWith(".ttf") ? route.fulfill({ contentType: "font/ttf", body: Buffer.from(wideFont("Wide")) }) : route.fulfill({ contentType: "text/css", body: "@font-face{font-family:'Rubik';src:url(rubik.ttf)}" });
    });
    await page.evaluate(() => {
      const w = window as any;
      w.SLATEBOX_FONTS = (family: string) => (family === "Rubik" ? "/own-fonts/rubik.css" : null);
      w.add("a", "Rubik");
      w.add("b", "Lemon", 300);
    });
    await expect.poll(() => page.evaluate(() => (window as any).told)).toEqual([{ family: "Lemon", drawnIn: "Arial", notes: ["b"] }]);
    await expect.poll(async () => (await look(page, "a")).lines.length).toBeGreaterThan(3);
    expect(own).toEqual(["/own-fonts/rubik.css", "/own-fonts/rubik.ttf"]);
    expect(asked).toEqual([]);
  });

  const FAMILIES = ["Poppins", "Fredoka One", "EB Garamond", "Permanent Marker", "Bangers", "Rubik"];
  /** Draw a note in each of the families, at once. */
  const drawAll = (page: Page) => page.evaluate((all) => all.forEach((family, i) => (window as any).add(`n${i}`, family, 20 + (i % 4) * 215)), FAMILIES);
  /** Wide (this file's font) is what every one of them is drawn in: four lines, each letter as wide as it is high. */
  const inWide = { lines: ["Quarterly", "plan for", "the whole", "team"], width: 180 };

  // Safari's engine says a stylesheet has loaded before the page has its faces when others load beside it.
  for (const from of ["Google Fonts", "the host"] as const) {
    for (const round of [1, 2, 3]) {
      test(`six fonts asked for at once from ${from} all arrive (${round})`, async ({ page }) => {
        await open(page, "here");
        if (from === "the host") {
          await page.route("**/own-fonts/**", (route) => {
            const file = decodeURIComponent(new URL(route.request().url()).pathname.split("/").pop()!);
            return file.endsWith(".ttf") ? route.fulfill({ contentType: "font/ttf", body: Buffer.from(wideFont("Wide")) }) : route.fulfill({ contentType: "text/css", body: `@font-face{font-family:'${file.replace(".css", "")}';src:url(wide.ttf)}` });
          });
          await page.evaluate(() => { (window as any).SLATEBOX_FONTS = (family: string) => `/own-fonts/${encodeURIComponent(family)}.css`; });
        }
        await drawAll(page);
        for (const i of FAMILIES.keys()) await expect.poll(() => look(page, `n${i}`)).toMatchObject(inWide);
        expect(await page.evaluate(() => (window as any).told)).toEqual([]);
      });
    }
  }

  test("a font whose address never answers holds up none of the others", async ({ page }) => {
    await open(page, "here");
    await page.route(/fonts\.googleapis\.com.*Fredoka/, () => {});
    await drawAll(page);
    for (const i of FAMILIES.keys()) if (FAMILIES[i] !== "Fredoka One") await expect.poll(() => look(page, `n${i}`)).toMatchObject(inWide);
    expect((await look(page, "n1")).family).toBe("'Fredoka One', Arial, sans-serif");
  });

  test("a list that brings its own fallbacks is drawn in them, its words as they were, and the host is told which", async ({ page }) => {
    await open(page, "gone");
    // Not every computer has a Georgia (GitHub's have none): the page brings one, so there is one to fall back to.
    await page.evaluate(async (bytes) => { document.fonts.add(await new FontFace("Georgia", Uint8Array.from(bytes)).load()); }, Array.from(wideFont("Georgia")));
    const lists = { a: "Poppins, 'Courier New', monospace", b: "'EB Garamond', Georgia, serif", c: "Lora, Nobody Has This, Courier New" };
    await page.evaluate((lists) => Object.entries(lists).forEach(([id, list], i) => (window as any).add(id, list, 20 + i * 215)), lists);
    const before = [await look(page, "a"), await look(page, "b"), await look(page, "c")];
    await expect.poll(() => page.evaluate(() => (window as any).told.length)).toBe(3);
    const families = ["'Courier New', monospace", "Georgia, serif", "Nobody Has This, Courier New"];
    expect([await look(page, "a"), await look(page, "b"), await look(page, "c")]).toEqual(before.map((note, i) => ({ ...note, family: families[i] })));
    const told = await page.evaluate(() => (window as any).told);
    expect(told).toContainEqual({ family: "Poppins", drawnIn: "Courier New", notes: ["a"] });
    expect(told).toContainEqual({ family: "EB Garamond", drawnIn: "Georgia", notes: ["b"] });
    expect(told).toContainEqual({ family: "Lora", drawnIn: "Courier New", notes: ["c"] });
  });

  test("the names for a system's own font are never asked for", async ({ page }) => {
    const asked = await open(page, "gone");
    const lists = ["-apple-system, BlinkMacSystemFont, sans-serif", "BlinkMacSystemFont, sans-serif", "ui-monospace, Menlo, monospace"];
    await page.evaluate((lists) => lists.forEach((list, i) => (window as any).add(`n${i}`, list, 20 + i * 215)), lists);
    const before = [await look(page, "n0"), await look(page, "n1"), await look(page, "n2")];
    await wait(page, 500);
    expect([await look(page, "n0"), await look(page, "n1"), await look(page, "n2")]).toEqual(before);
    expect(before.map((note) => note.family)).toEqual(lists);
    expect(asked).toEqual([]);
    expect(await page.evaluate(() => (window as any).told)).toEqual([]);
  });

  for (const lost of ["stylesheet", "file"] as const) {
    for (const how of ["the next slate", "loadAllFonts"] as const) {
      test(`a font lost to a short break (its ${lost}) is asked for again by ${how}, and every note without it is drawn in it`, async ({ page }) => {
        const asked = await open(page, "here");
        const broken = lost === "file" ? /fonts\.gstatic\.com/ : /fonts\.googleapis\.com/;
        await page.route(broken, (route) => route.abort());
        await page.evaluate(() => { const w = window as any; w.add("a", "Poppins"); w.add("b", "Poppins, Courier New, monospace", 300); });
        await expect.poll(() => page.evaluate(() => (window as any).told.length)).toBe(2);
        expect((await look(page, "a")).family).toBe("Arial, sans-serif");
        await page.unroute(broken);
        asked.length = 0;
        await page.evaluate(async (how) => {
          const w = window as any;
          if (how === "loadAllFonts") return w.s.v2.loadAllFonts();
          // Another slate in the same page, as an app that changes pages without loading one makes it.
          const div = document.createElement("div");
          div.id = "second";
          div.style.cssText = "width:900px;height:300px";
          document.body.appendChild(div);
          w.second = await new w.Slatebox.slate({ container: "second", allowCollaboration: false }, {}).init();
          for (const [id, xPos] of [["c", 40], ["d", 300]]) w.second.nodes.add(new w.Slatebox.node({ id, xPos, yPos: 60, width: 200, height: 60, text: "Quarterly plan for the whole team", fontSize: 20, fontFamily: "Poppins" }));
        }, how);
        await expect.poll(() => look(page, "a")).toMatchObject({ ...inWide, family: "'Poppins', Arial, sans-serif" });
        await expect.poll(() => look(page, "b")).toMatchObject({ ...inWide, family: "Poppins, Courier New, monospace" });
        if (how === "the next slate") {
          const second = () => page.evaluate(() => Array.from(document.querySelectorAll("#second [data-node-id] text"), (el) => [el.getAttribute("font-family"), el.querySelectorAll("tspan").length]));
          await expect.poll(second).toEqual([["'Poppins', Arial, sans-serif", 4], ["'Poppins', Arial, sans-serif", 4]]);
        }
        // Once for them all.
        expect(asked).toEqual(["googleapis/css2", "gstatic/wide.ttf"]);
        expect(await page.evaluate(() => (window as any).told.length)).toBe(2);
      });
    }
  }

  test("words in a weight no browser reads are measured again too when the page's own font arrives", async ({ page }) => {
    await open(page, "gone");
    await page.route("**/slow/wide.ttf", async (route) => {
      await new Promise((r) => setTimeout(r, 300));
      return route.fulfill({ contentType: "font/ttf", body: Buffer.from(wideFont("Wide")) });
    });
    await page.addStyleTag({ content: "@font-face{font-family:'Own Slow';src:url(/slow/wide.ttf)}" });
    await page.evaluate(() => {
      const w = window as any;
      w.s.nodes.add(new w.Slatebox.node({ id: "a", xPos: 40, yPos: 60, width: 200, height: 60, text: "Quarterly plan for the whole team", fontSize: 20, fontFamily: "Own Slow", fontWeight: "semibold", fontStyle: "slanted" }));
    });
    await expect.poll(() => look(page, "a")).toMatchObject(inWide);
  });
});
