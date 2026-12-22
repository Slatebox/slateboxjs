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

test("a sheet with far more rules or shapes than any drawing's never holds up the slate, and every drawing is drawn", async ({ page }) => {
  const took = await page.evaluate(() => performance.now());
  await draw(page, [
    { svgContent: `<svg><style>${"*{fill:red;stroke:blue;opacity:1}".repeat(3000)}</style>${"<g/>".repeat(25000)}<path d="M0 0h7v7z"/></svg>` },
    { svgContent: `<svg><style>${"a,".repeat(50000)}g{fill:red}</style>${"<g/>".repeat(25000)}<path d="M0 0h7v7z"/></svg>` },
    { svgContent: '<svg viewBox="0 0 10 10"><path d="M0 0h8v8z"/></svg>' },
  ]);
  expect((await page.evaluate(() => performance.now())) - took).toBeLessThan(8000);
  expect(await page.locator('#slateCanvas path[d="M0 0h7v7z"]').count()).toBeGreaterThan(0);
  // (the first sheet's selector is one that is left out; the second's reaches its 25,000 shapes, drawn from storage and from the room)
  expect(await page.locator("#slateCanvas [style*='blue'], #slateCanvas path[style*='red']").count()).toBe(0);
  expect(await page.locator("#slateCanvas g g[style*='red']").count()).toBe(50_000);
  expect(await page.locator('#slateCanvas path[d="M0 0h8v8z"]').count()).toBeGreaterThan(0);
  // a large drawing with its own classes, as a design tool writes them, is drawn whole
  const classes = Array.from({ length: 400 }, (_, i) => `.c${i}{fill:rgb(${i % 255}, 9, 9);stroke:none}`).join("");
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await draw(page, [{ svgContent: `<svg viewBox="0 0 10 10"><style>${classes}</style>${Array.from({ length: 4000 }, (_, i) => `<path class="c${i % 400}" d="M0 0h1v1z"/>`).join("")}</svg>` }]);
  expect(await page.evaluate(() => [document.querySelectorAll('#slateCanvas path[d="M0 0h1v1z"]').length, getComputedStyle(document.querySelectorAll('#slateCanvas path[d="M0 0h1v1z"]')[123]).fill])).toEqual([8000, "rgb(123, 9, 9)"]);
});

const read = (page: import("@playwright/test").Page, drawings: string[]) => page.evaluate(async (drawings: string[]) => {
  const { legacySvg } = await import(/* @vite-ignore */ "/src/core/legacySvg.ts" as string);
  return drawings.map((svg) => {
    const start = performance.now(), shape = legacySvg(svg);
    return { took: performance.now() - start, red: shape && [...shape.querySelectorAll("*")].filter((el: any) => el.style.fill === "red").map((el: any) => el.id || el.getAttribute("d") || el.localName), styles: shape && shape.querySelectorAll("[style]").length };
  });
}, drawings);

test("a sheet's rules for a tag, a class, an id or several together, up to four steps down, reach their shapes", async ({ page }) => {
  const drawing = '<g id="Layer_1" class="node top"><g class="a"><rect class="a b cls-1" id="r1" width="9"/><rect class="c __proto__" id="r2" fill="none"/></g></g><path d="M0 0"/>';
  const reach: [string, string[]][] = [[".cls-1", ["r1"]], ["#r1", ["r1"]], ["g .a rect.b", ["r1"]], [".a.b", ["r1"]], ["rect", ["r1", "r2"]], [".node.top .a .b", ["r1"]], ["#Layer_1 rect.b", ["r1"]], ["rect.b, .none, path", ["r1", "M0 0"]], [".__proto__", ["r2"]], ["#r1:hover, #r1", ["r1"]], ["g g rect.cls-1", ["r1"]], [".a .node rect", []], [".A", []], [".constructor", []], ["g g g rect", []], ["g g g g rect", []],
    // any other selector is left out
    ...["*", ".a > .b", "g>rect", ".b + .c", ".b ~ .c", "rect:not(.c)", "rect:first-child", ":nth-child(1)", "[id]", ":is(.b)", ":not(.x, .b, .y)", "\\.b", ".\\63 ls-1"].map((one): [string, string[]] => [one, []])];
  const got = await read(page, reach.map(([selector]) => `<svg><style>${selector}{fill:red}</style>${drawing}</svg>`));
  expect(got.map(({ red }, i) => [reach[i][0], red])).toEqual(reach);
  const path = (css: string, more = "") => `<svg><style>${css}</style><path id="p" class="a b" ${more}/></svg>`;
  const order: [string, boolean][] = [["#p{fill:red}.a{fill:blue}path{fill:blue}", true], [".a.b{fill:red}.b{fill:blue}", true], [".a{fill:blue}.b{fill:red}", true], [".a{fill:red!important}#p{fill:blue}", true], [".a{fill:blue}@media all{.a{fill:red}}", false], [".a{fill:url/**/(http://example.com/a)}", false], [".a{fill:red;.b{fill:blue}}", true]];
  expect((await read(page, order.map(([css]) => path(css)))).map(({ red }) => red!.length === 1)).toEqual(order.map(([, red]) => red));
  // a drawing property only; its own style over the sheet's; a sheet for print is not for the screen
  expect((await read(page, [path(".a{position:fixed;inset:0;z-index:9;--x:1}"), path(".a{fill:red}", 'style="fill:blue"'), `<style media="print">.a{fill:red}</style>${path("")}`])).map(({ red, styles }) => [red, styles])).toEqual([[[], 0], [[], 1], [[], 0]]);
});

test("a drawing of any length is read at once, and drawn without its sheet when that asks for too much", async ({ page }) => {
  test.setTimeout(120_000);
  const paths = (n: number, more = "") => `<path${more}/>`.repeat(n), nest = (n: number, inside: string) => '<g class="a">'.repeat(n) + inside + "</g>".repeat(n), sheet = (rule: string, times = 1) => `<style>${`${rule}{fill:red}`.repeat(times)}</style>`;
  const heavy: Record<string, string> = {
    siblings: sheet("[y]+*+*+*~*~*~*") + paths(28_000), "three siblings": sheet("[y]+*~*") + paths(28_000), "by place": sheet(":nth-last-child(3n+1)") + paths(28_000), "by value": sheet('[d*="ab"]'.repeat(8000)) + `<path d="${"a".repeat(100_000)}"/>`, "200 parts": sheet(`[y]+${"*+".repeat(200)}*~*`) + paths(5000), "looks inside": sheet("* :has(*)", 200) + nest(400, paths(20_000)),
    "brackets in brackets": sheet(":is(:is(:is(:is(:is(:is(:empty *) *) *) *) *) *) *") + nest(60, paths(1)), "many rules, many shapes": sheet(".a", 8000) + paths(7000, ' class="a"'), "deep, no match": sheet(".b .a .a path", 400) + nest(450, paths(20_000)), "many selectors": sheet(`${".a,".repeat(30_000)}.a`) + paths(5700, ' class="a"'), "many names": sheet(".a", 8000) + paths(1, ` class="${"a ".repeat(48_000)}"`), "one long rule": `<style>.a{font-family:"${"x".repeat(99_000)}"}</style>` + paths(5700, ' class="a"'),
  };
  const got = await read(page, Object.values(heavy));
  Object.keys(heavy).forEach((what, i) => {
    expect(got[i].took, what).toBeLessThan(2500);
    expect(got[i].red, `${what}: it is drawn`).not.toBeNull();
  });
  for (const what of ["many rules, many shapes", "deep, no match", "one long rule"]) expect(got[Object.keys(heavy).indexOf(what)].styles, `${what}: all or none`).toBe(0);
  const [ordinary] = await read(page, [`<style>${Array.from({ length: 1000 }, (_, i) => `.c${i}{fill:red}`).join("")}</style>${Array.from({ length: 5000 }, (_, i) => `<path class="c${i % 1000}"/>`).join("")}`]);
  expect(ordinary.red).toHaveLength(5000);
  const [mixed] = await read(page, [`<style>${Array.from({ length: 1000 }, (_, i) => `.c${i} { stroke: color-mix(in srgb, rgb(9, 9, ${i % 255}), blue); fill: red }`).join("\n")}</style>${Array.from({ length: 1000 }, (_, i) => `<path class="c${i}"/>`).join("")}`]);
  expect(mixed.red).toHaveLength(1000);
});

test("a drawing that nests or mixes more than any other, and a long value for many shapes, never hold up the slate", async ({ page }) => {
  test.setTimeout(120_000);
  const shape = '<path id="p" class="p" d="M0 0h9v9z"/>';
  const mix = "color-mix(in srgb,", groups = 40;
  const drawings = [
    ...["a{", "@media all{", ":is(", ":not(", "a["].flatMap((open) => [500, 40000].map((times) => `<svg><style>${open.repeat(times)}</style>${shape}</svg>`)),
    ...[500, 40000].flatMap((times) => ["a{", 'a{b:"}";'].map((open) => `<svg><style>${open.repeat(times)}${"}".repeat(times)}</style>${shape}</svg>`)),
    ...["var(--a,", "calc(", "[", "{", mix].flatMap((open) => [`fill:${open.repeat(40000)}`, `--b:${open.repeat(40000)}`].map((style) => `<svg><path style="${style}" d="M0 0h9v9z"/></svg>`)),
    ...["var(--a,", mix].map((open) => `<svg><path fill="${open.repeat(40000)}" d="M0 0h9v9z"/></svg>`),
    `<svg><style>${`.p{fill:var(--x) ${mix.repeat(8)}`}</style><style>${`.p{fill:${mix.repeat(40)}`}</style>${shape}</svg>`,
    `<svg>${`<style>.p{fill:var(--a) ${"var(--a,".repeat(400)}</style>`.repeat(60)}${shape}</svg>`,
    // (each group's color is mixed from the one around it)
    `<svg><g style="--v0:1zz">${Array.from({ length: groups }, (_, i) => `<g style="--v${i + 1}:${mix}var(--v${i}),red)">`).join("")}<path style="fill:var(--v${groups})" d="M0 0h9v9z"/>${"</g>".repeat(groups)}</g></svg>`,
    `<svg><style>${"g,".repeat(100000)}g{font-family:"${"a".repeat(200000)}"}</style><g>${shape}</g></svg>`,
    `<svg>${"<g>".repeat(5000)}${shape}${"</g>".repeat(5000)}</svg>`,
  ];
  for (const svgContent of drawings) {
    await page.evaluate(() => document.getElementById("slateCanvas")?.remove());
    const started = Date.now();
    const seen = await draw(page, [{ svgContent }]);
    expect(seen.stored, svgContent.slice(0, 60)).toBe(1);
    expect(Date.now() - started, svgContent.slice(0, 60)).toBeLessThan(8000);
  }
});

test("a selector of any length never holds up the slate, and one past the limit is left out alone", async ({ page }) => {
  test.setTimeout(120_000);
  const parts = (part: string, length: number) => part.repeat(Math.ceil(length / part.length));
  const shape = '<path id="p" class="a p" d="M0 0h9v9z"/>', drawing = (sheet: string, shapes = shape) => `<svg><style>${sheet}</style>${shapes}</svg>`;
  const near = `path${".a".repeat(498)}`;
  const drawings: [string, number][] = [
    [drawing(`${near}{fill:red}`), 1], [drawing(`${near}.a{fill:blue}.p{fill:red}`), 1],
    ...[".a ", ".a", ".a>", ".a+", "g:not(.b)", "[a]", '.a[b="{,;}"]'].map((part): [string, number] => [drawing(`${parts(part, 200_000)}path{fill:blue}.p{fill:red}`), 1]),
    // (many of them, each just under the limit, for many shapes)
    [drawing(`${near}{fill:red}`.repeat(2000), shape.repeat(5000)), 0], [drawing(`${parts(".a ", 990)}path{fill:blue}`.repeat(2000) + ".p{fill:red}", shape.repeat(5000)), 5000],
  ];
  for (const [svgContent, red] of drawings) {
    const [seen] = await read(page, [svgContent]);
    expect(seen.red, svgContent.slice(0, 60)).toHaveLength(red);
    expect(seen.took, svgContent.slice(0, 60)).toBeLessThan(2500);
  }
});

test("words in a shape are drawn as they are written, and a style in any capitals is a style", async ({ page }) => {
  const said = ["Style = Modern", "STYLE=bold", "style = plain, style=x", "my style='a'"];
  const seen = await page.evaluate(async (said: string[]) => {
    const { legacySvg } = await import(/* @vite-ignore */ "/src/core/legacySvg.ts" as string);
    const words = said.map((text) => legacySvg(`<text>${text}</text>`)?.textContent);
    const fills = ["style", "STYLE", "Style"].map((name) => (legacySvg(`<path ${name}="fill: red" d="M0 0h9"/><path ${name} = "fill: red" d="M0 0h9"/>`)?.innerHTML.match(/fill: red/g) ?? []).length);
    return { words, fills };
  }, said);
  expect(seen).toEqual({ words: said, fills: [2, 2, 2] });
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
