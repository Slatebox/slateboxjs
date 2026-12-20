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
    const slate = s.v2;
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

test("a drawing's own sheet colors its own shapes", async ({ page }) => {
  await draw(page, [
    { svgContent: '<svg viewBox="0 0 10 10"><style>.t{fill:rgb(255, 0, 0);opacity:.5} path{fill:rgb(0, 0, 255);stroke:rgb(0, 0, 255)} .t{opacity:.7}</style><path class="t" d="M0 0h9v9z"/><path d="M1 1h3v3z" style="stroke:rgb(0, 255, 0)"/></svg>' },
    { svgContent: '<svg viewBox="0 0 10 10"><path class="t" d="M0 0h9v9z" fill="rgb(1, 2, 3)"/></svg>' },
  ]);
  const read = (id: string) => page.evaluate((id: string) => [...document.querySelectorAll(`#slateCanvas [data-node-id="${id}"] path[d^="M"]:is([d="M0 0h9v9z"],[d="M1 1h3v3z"])`)].map((el) => { const c = getComputedStyle(el); return [c.fill, c.stroke, c.opacity]; }), id);
  expect(await read("stored0")).toEqual([["rgb(255, 0, 0)", "rgb(0, 0, 255)", "0.7"], ["rgb(0, 0, 255)", "rgb(0, 255, 0)", "1"]]);
  expect((await read("stored1"))[0][0]).toBe("rgb(1, 2, 3)");
});
