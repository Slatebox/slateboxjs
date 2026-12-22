import { createServer } from "node:http";
import { test, expect } from "@playwright/test";

// A note's older drawing (svgContent) comes out of stored slates, from anyone. It is drawn from the elements and
// attributes a shape has, its sheet goes onto its own elements only, and nothing in a note's data runs or is loaded.

const MARK = "window.__ran = (window.__ran || 0) + 1";

const draw = (page: any, notes: any[]) =>
  page.evaluate(async (notes: any[]) => {
    const sb = (window as any).Slatebox;
    const div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:900px;height:640px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    const slate = ((window as any).__drawn = s.v2);
    // both ways in: from storage, and from another person in the room
    const json = JSON.parse(await slate.exportJSON());
    json.nodes = notes.map((options, i) => ({ options: { id: `stored${i}`, xPos: 40, yPos: 40, width: 120, height: 120, text: "", ...options }, relationships: { associations: [] } }));
    await slate.loadJSON(JSON.stringify(json)).catch(() => {});
    notes.forEach((options, i) => {
      try { slate.invoker.onNodeAdded({ type: "onNodeAdded", data: { nodeOptions: [{ id: `room${i}`, xPos: 240, yPos: 40, width: 120, height: 120, text: "", ...options }] } }); } catch { /* not drawn */ }
    });
    await new Promise((r) => setTimeout(r, 500));
    const events = [...document.querySelectorAll("#slateCanvas *")].flatMap((el) => el.getAttributeNames().filter((name) => /^on/i.test(name)));
    return { ran: (window as any).__ran || 0, events, stored: slate.nodes.allNodes.filter((n: any) => n.id.startsWith("stored")).length, shown: getComputedStyle(document.body).display };
  }, notes);

test.beforeEach(async ({ page }) => {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
});

test("a stored drawing runs nothing and loads nothing from elsewhere", async ({ page }) => {
  const asked: string[] = [];
  await page.route("**/*", (route: any) => (route.request().url().includes("elsewhere") ? (asked.push(route.request().url()), route.abort()) : route.continue()));
  const elsewhere = "https://elsewhere.example";
  const shapes = [
    `<svg><image href="/none"onerror="${MARK}"/></svg>`, `<svg><image/href="/none"/onerror="${MARK}"/></svg>`, `<svg/onload="${MARK}"><path d="M0 0h9v9z"/></svg>`,
    `<svg><desc><img src="/none" onerror="${MARK}"></desc></svg>`, `<svg><foreignObject><img src="/none" onerror="${MARK}"></foreignObject></svg>`, `<svg><animate onbegin="${MARK}" attributeName="x" dur="1s"/></svg>`,
    `<img src="/none" onerror="${MARK}">`, `<svg><style>@import "${elsewhere}/a.css";body{display:none!important}</style><rect width="9" height="9"/></svg>`,
    `<svg><rect width="9" height="9" style="mask:url(${elsewhere}/m.svg#a);cursor:url(${elsewhere}/c.png),auto"/></svg>`, `<svg><use href="${elsewhere}/u.svg#a"/></svg>`, `<svg><desc><link rel="stylesheet" href="${elsewhere}/l.css"></desc></svg>`,
  ];
  const res = await draw(page, shapes.map((svgContent) => ({ svgContent })));
  expect(res).toEqual({ ran: 0, events: [], stored: shapes.length, shown: "block" });
  expect(asked).toEqual([]);
});

test("a value of another kind where a word or a number belongs writes no event attribute", async ({ page }) => {
  const value = { onload: MARK, onerror: MARK, onclick: MARK, href: "/none" };
  const res = await draw(page, ["image", "lineColor", "backgroundColor", "borderWidth", "opacity"].map((key) => ({ [key]: value })));
  expect(res.ran).toBe(0);
  expect(res.events).toEqual([]);
  expect(await draw(page, [{ height: value }]).then((r: any) => [r.ran, r.events])).toEqual([0, []]);
});

test("a sheet with far more to match than any drawing's is not drawn, and the rest of the slate is", async ({ page }) => {
  const took = await page.evaluate(() => performance.now());
  await draw(page, [
    { svgContent: `<svg><style>${"*{fill:red;stroke:blue;opacity:1}".repeat(3000)}</style>${"<g/>".repeat(25000)}<path d="M0 0h7v7z"/></svg>` },
    { svgContent: `<svg><style>${"a,".repeat(50000)}g{fill:red}</style>${"<g/>".repeat(25000)}<path d="M0 0h7v7z"/></svg>` },
    { svgContent: '<svg viewBox="0 0 10 10"><path d="M0 0h8v8z"/></svg>' },
  ]);
  expect((await page.evaluate(() => performance.now())) - took).toBeLessThan(8000);
  expect(await page.locator('#slateCanvas path[d="M0 0h7v7z"]').count()).toBe(0);
  expect(await page.locator('#slateCanvas path[d="M0 0h8v8z"]').count()).toBeGreaterThan(0);
  // a large drawing with its own classes, as a design tool writes them, is drawn whole
  const classes = Array.from({ length: 400 }, (_, i) => `.c${i}{fill:rgb(${i % 255}, 9, 9);stroke:none}`).join("");
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await draw(page, [{ svgContent: `<svg viewBox="0 0 10 10"><style>${classes}</style>${Array.from({ length: 4000 }, (_, i) => `<path class="c${i % 400}" d="M0 0h1v1z"/>`).join("")}</svg>` }]);
  expect(await page.evaluate(() => [document.querySelectorAll('#slateCanvas path[d="M0 0h1v1z"]').length, getComputedStyle(document.querySelectorAll('#slateCanvas path[d="M0 0h1v1z"]')[123]).fill])).toEqual([8000, "rgb(123, 9, 9)"]);
});

test("a drawing of any length is read at once, whatever its sheet's rules are", async ({ page }) => {
  test.setTimeout(120_000);
  const left = ["* :has(*)", "* :HAS(*)", "* :h\\61s(*)", "* :is(:has(*))", ":not(g g) *", ":is(g > g, g ~ g) *", ":where(g g g) *", ":nth-child(2n+1 of g g) *", ":not(:is(g)) *", "g g g g g g g g", "g > g g > g g > g g > g *",
    "[y]+*+*+*~*~*~*", "[y]+*~*", "g ~ g *", "path + path ~ path", "path:nth-last-child(3n+1)", "path:nth-last-of-type(2)", "path:nth-of-type(3n+1)", ":-webkit-any(g) *", '[d*="ab"]'.repeat(60)];
  for (const rule of [...left, "g g g", "[y]+*+*+*+*", "path + path", ":nth-child(3n+1)", "path:last-of-type", ":not(g) > *", "g:nth-child(2n+1) *"]) for (const length of [20_000, 200_000]) {
    const sheet = `<style>${`${rule}{fill:red}`.repeat(200)}path{stroke:blue}</style>`;
    const paths = "<path/>".repeat((length - sheet.length - 2800) / 7);
    const { took, stroke, fill } = await page.evaluate(async (svg: string) => {
      const { legacySvg } = await import(/* @vite-ignore */ "/src/core/legacySvg.ts" as string);
      const start = performance.now(), shape = legacySvg(svg);
      const style = shape && (shape.querySelector("path") as SVGPathElement).style;
      return { took: performance.now() - start, stroke: style && style.stroke, fill: style && style.fill };
    }, `${sheet}${"<g>".repeat(400)}${paths}${"</g>".repeat(400)}`);
    expect(took, `${rule} at ${length}`).toBeLessThan(2500);
    if (left.includes(rule)) expect([stroke, fill], `${rule}: it is left out, and the other rules are kept`).toEqual(["blue", ""]);
  }
});

test("a rule by place is read as far as it stays quick: a larger drawing is not drawn", async ({ page }) => {
  const drawn = await page.evaluate(async () => {
    const { legacySvg } = await import(/* @vite-ignore */ "/src/core/legacySvg.ts" as string);
    return [5000, 28_000].map((shapes) => Boolean(legacySvg(`<style>:nth-child(3n+1){fill:red}</style>${"<path/>".repeat(shapes)}`)));
  });
  expect(drawn).toEqual([true, false]);
});

test("a sheet's ordinary selectors reach their shapes", async ({ page }) => {
  const drawing = '<g id="Layer_1" class="node top"><g class="a"><rect class="a b cls-1" id="r1" width="9"/><rect class="c" id="c" fill="none"/></g></g><path id="Group_(copy)" d="M7 7"/><path id="1a" class="x:y" d="M0 0"/>';
  const reach: [string, string[]][] = [[".cls-1", ["r1"]], ["#r1", ["r1"]], ["g .a rect.b", ["r1"]], [".a.b", ["r1"]], ["rect:not(.c)", ["r1"]], ["rect:not([fill])", ["r1"]], ["#Layer_1 > g > rect:first-child", ["r1"]], ["rect:nth-child(2n+1)", ["r1"]], ["rect:first-of-type", ["r1"]], ["#r1 + rect", ["c"]], ["#Layer_1>g>.a", ["r1"]], [".node.top .a .b", ["r1"]], ['[class="a b cls-1"]', ["r1"]],
    ["rect.b, path.none", ["r1"]], [":is(.b)", ["r1"]], ["#Group_\\(copy\\)", ["M7 7"]], ["#\\31 a", ["1a"]], [".x\\:y", ["1a"]], ["g:hover, #r1", ["r1"]], ["svg g g rect.cls-1", ["r1"]]];
  const got = await page.evaluate(async ({ drawing, selectors }: { drawing: string; selectors: string[] }) => {
    const { legacySvg } = await import(/* @vite-ignore */ "/src/core/legacySvg.ts" as string);
    return selectors.map((selector) => {
      const shape = legacySvg(`<svg><style>${selector}{fill:red}</style>${drawing}</svg>`);
      return [selector, shape && [...shape.querySelectorAll("rect, path")].filter((el: any) => el.style.fill === "red").map((el: any) => el.id || el.getAttribute("d"))];
    });
  }, { drawing, selectors: reach.map(([selector]) => selector) });
  expect(got).toEqual(reach);
});

test("a drawing's own sheet colors its own shapes", async ({ page }) => {
  await draw(page, [
    { svgContent: '<svg viewBox="0 0 10 10"><style>.t{fill:rgb(255, 0, 0);opacity:.5} path{fill:rgb(0, 0, 255);stroke:rgb(0, 0, 255)} .t{opacity:.7}</style><path class="t" d="M0 0h9v9z"/><path d="M1 1h3v3z" style="stroke:rgb(0, 255, 0)"/></svg>' },
    { svgContent: '<svg viewBox="0 0 10 10"><path class="t" d="M0 0h9v9z" fill="rgb(1, 2, 3)"/></svg>' },
  ]);
  const read = (id: string) => page.evaluate((id: string) => [...document.querySelectorAll(`#slateCanvas [data-node-id="${id}"] path[d^="M"]:is([d="M0 0h9v9z"],[d="M1 1h3v3z"])`)].map((el) => { const c = getComputedStyle(el); return [c.fill, c.stroke, c.opacity]; }), id);
  expect(await read("stored0")).toEqual([["rgb(255, 0, 0)", "rgb(0, 0, 255)", "0.7"], ["rgb(0, 0, 255)", "rgb(0, 255, 0)", "1"]]);
  expect((await read("stored1"))[0][0]).toBe("rgb(1, 2, 3)");
});

test("no value of a stored note, a line or artwork makes the page ask for anything", async ({ page }) => {
  const heard: string[] = [];
  const listener = createServer((request, response) => { heard.push(request.url || ""); response.writeHead(404, { "access-control-allow-origin": "*" }); response.end(); });
  await new Promise<void>((ready) => listener.listen(0, "127.0.0.1", ready));
  try {
    const at = `http://127.0.0.1:${(listener.address() as any).port}`;
    // Proof that the listener hears what a browser loads for such a value, written straight onto an element.
    await page.evaluate((at: string) => {
      document.body.insertAdjacentHTML("beforeend", `<svg width="9" height="9"><rect width="9" height="9" mask="\\75rl(${at}/control-escape#f)"/><rect width="9" height="9" mask="image-set('${at}/control-set' 1x)"/></svg>`);
    }, at);
    await expect.poll(() => heard.filter((url) => url.startsWith("/control")).sort()).toEqual(["/control-escape", "/control-set"]);
    heard.length = 0;

    const values = (n: string) => [`url(${at}/${n}a#f)`, `\\75rl(${at}/${n}b#f)`, `u\\72 l(${at}/${n}c)`, `image-set('${at}/${n}d' 1x)`, `image-set('#a' 9x, '${at}/${n}e' 1x)`, `-webkit-image-set(url(${at}/${n}f) 1x)`,
      `-webkit-cross-fade(url(${at}/${n}g), url(#a), 50%)`, `src('${at}/${n}h')`, `URL( "${at}/${n}i" )`, `${at}/${n}j.png`, `${at}/${n}k.svg?x`];
    const q = (value: string) => value.replace(/"/g, "&quot;");
    const attrs = ["fill", "stroke", "mask", "clip-path", "filter", "marker-start", "marker-end", "cursor", "color"];
    const drawing = (n: string) => values(n).flatMap((value) => attrs.map((attr) => `<path d="M0 0h9v9z" ${attr}="${q(value)}"/><path d="M0 0h9v9z" style="${attr}:${q(value)}"/>`)).join("");
    const sheet = values("sheet").map((value, i) => `.c${i}{mask:${value};fill:${value};cursor:${value}}`).join("");
    const notes: any[] = [{ svgContent: `<svg viewBox="0 0 9 9">${drawing("legacy")}</svg>` }, { svgContent: `<svg viewBox="0 0 9 9"><style>${sheet}</style>${values("").map((_, i) => `<path class="c${i}" d="M0 0h9v9z"/>`).join("")}</svg>` }];
    for (const value of values("art")) for (const attr of attrs) notes.push({ svgContent: `<svg viewBox="0 0 9 9"><path d="M0 0h9v9z" ${attr}="${q(value)}"/></svg>`, artwork: { v: 1, fit: "meet", align: "xMidYMid", viewBox: [0, 0, 9, 9], tokens: {} } });
    for (const value of values("note")) {
      for (const key of ["backgroundColor", "borderColor", "fontColor", "fontFamily", "lineColor", "foregroundColor", "borderStyle", "fontWeight", "textAlign"]) notes.push({ text: "words", [key]: value });
      notes.push(
        { text: "one\ntwo", lineStyles: [{ color: value, weight: value, fontSize: value }, { color: value }] },
        { text: "words", filters: { box: value, line: value, text: value } },
        { text: "words", effects: { shadow: { color: value, blur: 2 }, glow: { color: value } }, shadow: { color: value }, textEffect: value, textOutline: { color: value, width: 1 } },
        { text: "words", backgroundColor: { type: "gradient", colors: [value, value], stops: [{ color: value, offset: 0 }] }, gradient: { stops: [{ color: value, offset: 0 }] } },
        { text: "words", backgroundColor: [value], lineColor: [value] },
      );
    }
    // (a hundred at a time: each lot is drawn on a slate of its own)
    for (let i = 0; i < notes.length; i += 100) {
      await page.evaluate(() => document.getElementById("slateCanvas")?.remove());
      const seen = await draw(page, notes.slice(i, i + 100));
      expect(seen.stored).toBe(Math.min(100, notes.length - i));
    }
    // The same values on lines, in the room's packages and in the box a note's words are typed in.
    const lines = await page.evaluate(async (given: string[]) => {
      const slate = (window as any).__drawn;
      const [a, b] = slate.nodes.allNodes.filter((n: any) => n.options.text === "words");
      const box = document.getElementById("slateCanvas")!;
      const before = box.querySelectorAll('[connectortype="default"]').length;
      let typed = 0;
      for (const value of given) {
        const line = { lineColor: value, lineWidth: 3, lineEffect: value, label: "to", labelColor: value };
        const association = a.relationships.addAssociation(b, line);
        a.relationships.addFloatingAssociation({ x: 300, y: 300 }, line);
        const send = (type: string, data: any) => { try { slate.invoker[type]({ type, data }); } catch { /* not drawn */ } };
        for (const prop of ["lineColor", "lineEffect", "labelColor"]) send("onLinePropertiesChanged", { id: a.id, associationId: association.id, prop, val: value });
        send("onLineColorChanged", { color: value });
        send("onNodeColorChanged", { id: b.id, color: value, borderColor: value });
        send("onNodeTextChanged", { id: b.id, text: "words", fontColor: value, fontFamily: value });
        for (const prop of ["borderColor", "borderStyle", "borderWidth"]) send("onNodeBorderPropertiesChanged", { id: b.id, prop, val: value });
        send("onNodeEffectChanged", { id: b.id, filter: { apply: "vect", id: value } });
        send("onNodePaintChanged", { id: b.id, fillGradient: { type: "linear", stops: [{ color: value, offset: 0 }, { color: value, offset: 1 }] }, elevation: 3, shadowColor: value, glow: { color: value } });
        send("onNodeArtworkChanged", { id: b.id, svgContent: `<svg viewBox="0 0 9 9"><path d="M0 0h9v9z" mask="${value.replace(/"/g, "&quot;")}"/></svg>`, artwork: {} });
        send("onNodeOptionsChanged", { id: b.id, options: { fontColor: value, lineStyles: [{ color: value }] }, lineStyles: [{ color: value }] });
        for (const key of ["fontFamily", "fontColor"]) {
          b.options[key] = `red;background:${value}`;
          if (b.editor.startInline()) typed++;
          b.editor.cancelInline();
        }
      }
      return { drawn: box.querySelectorAll('[connectortype="default"]').length - before, typed };
    }, values("line"));
    expect(lines.drawn).toBeGreaterThanOrEqual(11);
    expect(lines.typed).toBe(22);
    await page.waitForTimeout(1000);
    expect(heard).toEqual([]);
  } finally {
    await new Promise((closed) => listener.close(closed));
  }
});
