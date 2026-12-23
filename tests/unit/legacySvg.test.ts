/**
 * A legacy shape (svgContent) is made again from the elements and attributes a shape is drawn with.
 * (In a page: tests/e2e/legacy-shapes.spec.ts.)
 */
import { describe, expect, it } from "vitest";
import { SVG } from "@svgdotjs/svg.js";
import { legacySvg, legacySvgMarkup } from "../../src/core/legacySvg";
import { scopeSvgjsIds } from "../../src/core/svgjsIds";

describe("legacySvg", () => {
  it("keeps what a shape is drawn with, as it was written", () => {
    const inside = '<defs><linearGradient id="a"><stop offset="0" stop-color="#fff"></stop></linearGradient></defs><path d="M0 0h9" fill="url(#a)" stroke-width="2"></path><text font-family="Georgia, serif">Salt &amp; pepper</text>';
    expect(legacySvgMarkup(`<svg viewBox="0 0 9 9">${inside}</svg>`)).toBe(`<svg viewBox="0 0 9 9">${inside}</svg>`);
  });

  it("leaves out an attribute it does not know and one that loads by address", () => {
    const markup = legacySvgMarkup('<svg data-x="1" formaction="x"><rect width="9" fill="url(https://example.com/a.svg#b)" mask="url(#m)" style="fill: red; cursor: url(https://example.com/c.png), auto"/></svg>')!;
    expect(markup).not.toMatch(/data-x|formaction|example\.com/);
    expect(markup).toMatch(/mask="url\(#m\)"/);
    expect(markup).toMatch(/fill: red/);
  });

  it("draws a link without its address, and nothing that names a part elsewhere", () => {
    expect(legacySvgMarkup('<svg><a href="https://example.com"><path d="M0 0"/></a><use href="/x.svg#a"/><use href="#a"/></svg>'))
      .toBe('<svg><a><path d="M0 0"></path></a><use></use><use href="#a"></use></svg>');
  });

  it("reads a style in its own words, and leaves out one with more brackets or mixed colors than any drawing's", () => {
    const own = (style: string) => legacySvg(`<svg><path d="M0 0" STYLE = "${style}"/></svg>`)!.querySelector("path")!.getAttribute("style") ?? "";
    expect(own("fill: red; stroke-width: 2")).toBe("fill: red; stroke-width: 2;");
    expect(legacySvgMarkup('<svg><title>a style = "bold" one</title></svg>')).toContain("bold");
    for (const style of [`fill:red;stroke:${"var(--a,".repeat(500)}`, `--b:${"{".repeat(500)};fill:red`, `fill:red;stroke:${"color-mix(in srgb,".repeat(12)}`]) expect(own(style), style.slice(0, 40)).toBe("");
    expect(legacySvgMarkup(`<svg><path fill="${"var(--a,".repeat(500)}" stroke="${"color-mix(in srgb,".repeat(12)}" d="M0 0"/></svg>`)).toBe('<svg><path d="M0 0"></path></svg>');
  });

  // The styles a sheet gives to: [a path of class a and b in a group g with the id i and the class k, a rect].
  const styled = (sheet: string) => {
    const shape = legacySvg(`<svg><style>${sheet}</style><g id="i" class="k"><path class="a b" d="M0 0"/></g><rect class="a"/></svg>`)!;
    return ["path", "rect"].map((tag) => shape.querySelector(tag)!.getAttribute("style") ?? "");
  };

  it("writes a sheet's rules onto the shapes they are for", () => {
    expect(styled(".a{fill:red}")).toEqual(["fill: red;", "fill: red;"]);
    expect(styled("path.b.a , #i{fill:red;}")).toEqual(["fill: red;", ""]);
    expect(styled("svg g#i.k\n path{fill:red} .a{fill:blue}")).toEqual(["fill: red;", "fill: blue;"]);
    expect(styled("#i path{fill:red} .a.b{fill:blue} path{fill:green}")).toEqual(["fill: red;", ""]);
    expect(styled("/* { */.a/**/{/* ; */fill:red;/* } */stroke:blue}/* the end")).toEqual(["fill: red; stroke: blue;", "fill: red; stroke: blue;"]);
    expect(styled("@import 'x.css';@media print{.a{fill:blue}.b{fill:blue}}@font-face{font-family:x}.a{fill:red")).toEqual(["fill: red;", "fill: red;"]);
    expect(styled("rect{FILL:red;position:fixed;width:9px;.b{fill:blue}stroke:blue}")).toEqual(["", "fill: red; stroke: blue;"]);
  });

  it("leaves out a rule of any other kind alone, and keeps the ones around it", () => {
    for (const other of ["g > path", "path:hover", ".a:not(.x,rect,.y)", "[class=a]", "*", "path + rect", "svg svg g g path", ".\\61", ""])
      expect(styled(`.a{fill:red} ${other}{fill:blue} .a{stroke:red}`), other).toEqual(["fill: red; stroke: red;", "fill: red; stroke: red;"]);
    expect(styled("path:hover, rect{fill:red}")).toEqual(["", "fill: red;"]);
  });

  it("reads a selector of up to 1,000 characters, and leaves out a longer one alone", () => {
    const long = (length: number) => "path" + ".a".repeat(length / 2 - 2);
    expect([long(1000).length, long(1002).length]).toEqual([1000, 1002]);
    expect(styled(`${long(1000)}{fill:red}`)).toEqual(["fill: red;", ""]);
    for (const far of [long(1002), long(80000), ".a ".repeat(40000) + "path", ".a>".repeat(40000) + "path"])
      expect(styled(`${far}{fill:blue} ${far},rect{stroke:blue} .b{fill:red}`), far.slice(0, 9)).toEqual(["fill: red;", "stroke: blue;"]);
  });

  it("reads a sheet in a time that follows its length", () => {
    const { length } = Array.from({ length: 200 });
    const near = "path" + ".a".repeat(494);
    for (const [name, sheet] of Object.entries({
      "many long selectors": Array.from({ length }, (_, i) => `${near}{fill:red}.k${i} ${near}{fill:red}`).join(""),
      "a list": `${"a,".repeat(200000)}b{fill:red}`, "opened": "a{".repeat(200000), "closed": "}".repeat(400000), "ended": ";".repeat(400000) + "a{}", "spaces": " ".repeat(400000) + "a{}", "comments": "/*".repeat(200000), "empty": "a{}".repeat(130000),
    })) {
      const before = performance.now();
      expect(legacySvg(`<svg><style>${sheet}</style>${'<path class="a" d="M0 0"/>'.repeat(200)}</svg>`), name).not.toBeNull();
      expect(performance.now() - before, name).toBeLessThan(3000);
    }
  });

  it("gives a shape put in the page ids of its own, and its parts by them", () => {
    const icon = '<svg><defs><pattern id="a" width="2" height="2"><rect width="1" height="1"/></pattern></defs><path id="b" d="M0 0h9" fill="url(#a)" style="stroke: url(&quot;#a&quot;)"/><use xlink:href="#b"/><path fill="#abc" d="M0 0"/></svg>'.replace("<svg>", '<svg xmlns:xlink="http://www.w3.org/1999/xlink">');
    const [one, two] = [legacySvg(icon, true)!, legacySvg(icon, true)!];
    const ids = (shape: Element) => Array.from(shape.querySelectorAll("[id]"), (el) => el.id);
    expect(ids(one)).toHaveLength(2);
    expect(new Set([...ids(one), ...ids(two)]).size).toBe(4);
    const [a, b] = ids(one);
    expect(one.querySelector("path")!.getAttribute("fill")).toBe(`url(#${a})`);
    expect(one.querySelector("path")!.getAttribute("style")).toContain(`#${a}`);
    expect(one.querySelector("use")!.getAttribute("xlink:href")).toBe(`#${b}`);
    expect(one.querySelectorAll("path")[1].getAttribute("fill")).toBe("#abc");
  });

  it("draws a shape that uses its parts often, and none that comes to too much", () => {
    const icon = (uses: number) => `<svg><defs><g id="a">${"<rect/>".repeat(300)}</g></defs>${'<use href="#a"/>'.repeat(uses)}</svg>`;
    expect(legacySvg(icon(100))).not.toBeNull();
    expect(legacySvg(icon(300))).toBeNull();
    expect(legacySvgMarkup(icon(300))).toBeNull();
  });

  it("is null for anything that is not a shape", () => {
    for (const bad of ['<svg onload="x()"/>', "<svg><foreignObject/></svg>", '<svg><animate attributeName="href"/></svg>', '<svg><set attributeName="x"/></svg>', '<svg><feImage href="x"/></svg>', "<math><mi/></math>", "<svg><svg:script>x()</svg:script></svg>"])
      expect(legacySvg(bad), bad).toBeNull();
  });
});

describe("svg.js in the engine", () => {
  it("writes no event attribute, whatever shape a stored value has", () => {
    scopeSvgjsIds();
    const draw = SVG().addTo(document.createElement("div"));
    const rect: any = draw.rect(10, 4).attr("height", { width: 4, onclick: "x()" } as any);
    rect.attr({ onload: "x()", ONERROR: "x()", opacity: 0.5 }).attr("onclick", "x()");
    expect(rect.node.getAttributeNames().filter((name: string) => /^on/i.test(name))).toEqual([]);
    expect(rect.attr("opacity")).toBe(0.5);
  });

  it("keeps the words people see as they are written", () => {
    const words = (svg: string) => legacySvg(svg)!.textContent;
    for (const said of ["Style = Modern", "STYLE=bold", "style = plain", "my style=x"]) expect(words(`<text>${said}</text>`)).toBe(said);
    const styled = legacySvg('<rect STYLE="fill: red" width="9"/>')!.firstElementChild as SVGElement;
    expect(styled.style.fill).toBe("red");
  });
});
