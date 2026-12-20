/**
 * A legacy shape (svgContent) is made again from the elements and attributes a shape is drawn with.
 * (Its sheet, which jsdom does not read, and the page: tests/e2e/legacy-shapes.spec.ts.)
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
});
