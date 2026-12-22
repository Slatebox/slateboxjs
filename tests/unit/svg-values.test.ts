// The one rule for what a drawn value may call (src/operations/svg-value.ts), where artwork is checked, where an older
// shape is made again, and where svg.js writes a note's or a line's paint.
import { describe, expect, it } from "vitest";
import { SVG } from "@svgdotjs/svg.js";
import { parseArtwork, sanitizeArtwork } from "../../src/operations";
import { loadsNothing } from "../../src/operations/svg-value";
import { artworkMarkup } from "../../src/core/ArtworkDraw";
import { legacySvgMarkup } from "../../src/core/legacySvg";
import { scopeSvgjsIds } from "../../src/core/svgjsIds";

const AT = "//elsewhere.example/x";
const xml = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const art = (attr: string, value: string) => `<svg viewBox="0 0 9 9"><path d="M0 0h9v9z" ${attr}="${value}"/></svg>`;

/** Every presentation attribute the sanitizer keeps. */
const KEPT = [
  "fill", "fill-opacity", "fill-rule", "stroke", "stroke-width", "stroke-opacity", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit",
  "stroke-dasharray", "stroke-dashoffset", "opacity", "color", "visibility", "display", "clip-path", "clip-rule", "mask", "filter", "stop-color",
  "stop-opacity", "offset", "vector-effect", "shape-rendering", "color-interpolation", "color-interpolation-filters", "paint-order", "transform",
  "gradientTransform", "patternTransform", "flood-color", "flood-opacity", "in", "in2", "result", "values", "operator", "mode", "type", "x", "width", "rx",
];

/** Values that name an address, or could. */
const REFUSED = [
  `url(https:${AT}#f)`, `url("https:${AT}#f")`, `url( 'https:${AT}#f' )`, `URL(https:${AT}#f)`, `uRl(${AT}#f)`, "url(x.svg#f)", "url()", "url(", "url(#a", "url(#a b)",
  `\\75rl(https:${AT}#f)`, `\\75 rl(https:${AT}#f)`, `\\000075rl(https:${AT}#f)`, `u\\72l(https:${AT}#f)`, `\\url(https:${AT}#f)`, `ur\\l(https:${AT}#f)`, "\\", "red\\9",
  `image-set("https:${AT}" 1x)`, `IMAGE-SET('https:${AT}' 1x)`, `-webkit-image-set(url(https:${AT}) 1x)`, `image-set("#a" 1x, "https:${AT}" 2x)`, `image-set(url(#a) 1x, "https:${AT}" 2x)`,
  `image("https:${AT}")`, `cross-fade(url(#a), "https:${AT}")`, `-webkit-cross-fade(url(https:${AT}), url(#a), 50%)`, `src("https:${AT}")`, `src(var(--x))`,
  "element(#a)", "-moz-element(#a)", "paint(worklet)", "attr(data-x type(<url>))", "env(x)", "expression(alert(1))", "unknown-fn(1)", "rgb (1, 2, 3)", "url (#a)", "translatex y(1)", "translate (1) other (2)", `light-dark(url(https:${AT}), red)`, `translate (url(https:${AT}))`, "light-dark(\\72 ed, red)", "linear-gradient(red, blue)",
  `url(#a) url(https:${AT}#f)`, `url(#a), url(https:${AT}#f)`, `url("#a) , url("https:${AT}")`, `rgb(url(https:${AT}))`, `translate(1) url(${AT})`,
  `url/**/(https:${AT})`, `u/**/rl(https:${AT})`, `/*(*/url(${AT})`,
  "ｕrl(https://elsewhere.example/x)", "uʀl(https://elsewhere.example/x)", "url（https://elsewhere.example/x）", "url\u0000(x)", "u\u200brl(https://elsewhere.example/x)", "url\u00a0(x)",
];
/** Not a call, and no part of a drawing's own values either: refused in artwork. */
const NOT_PLAIN = [`https:${AT}`, AT + ":", "javascript:alert(1)", "data:image/png,x", '@import "x"', "x.png?a", "red;fill:blue", "red}", "\u0001", "\u000b", "/* x */", "'x'", "é", "‎red"];
const PLAIN = [
  "none", "red", "currentColor", "inherit", "#fff", "#FFAA0080", "rgb(1, 2, 3)", "RGB(1 2 3 / 50%)", "rgba(1,2,3,.5)", "hsl(120, 50%, 50%)", "hsla(120deg 50% 50% / .3)",
  "color(display-p3 1 .3 .1)", "oklch(60% .1 20)", "lab(50% 1 2)", "hwb(1 2% 3%)", "color-mix(in srgb, red 40%, #fff)", "url(#a)", "url( '#a' )", 'url("#SVGID_1_")', "url(#a) #fff", "url(#a.b-c_1) none", "1", "-1.5e-3", "50%", "2px", "4 2 1", "4,2,1", "M0 0h1v1z",
  "translate(1, 2) rotate(45 5 5) scale(-1,1)", "matrix(1 0 0 1 .5 -.5)", "skewX(10) skewY(-3)", "scaleX(2)", "normal stroke fill", "blur(2px)", "drop-shadow(1px 2px 3px rgba(0,0,0,.3))",
  "light-dark(#fff, rgb(1 2 3))", "translate (1 2) rotate\n(45) matrix  (1 0 0 1 2 2)", "circle(40% at 50% 50%)", "polygon(0 0, 100% 0, 50% 100%)", "var(--ink, #123456)", "xMidYMid slice", "",
];

/** Those that hold a call or an escape. (A look-alike bracket or letter makes no call: a browser reads it as plain words.) */
const CALLS = REFUSED.filter((value) => /[\\(]/.test(value));

describe("what a value may call", () => {
  it("keeps a transform's name and its bracket together in stored artwork", () => {
    const { svg } = sanitizeArtwork(art("transform", "translate (1 2)\trotate\n (45)")) as { svg: string };
    expect(svg).toContain('transform="translate(1 2)\trotate(45)"');
  });

  it("names every known call, and refuses the rest", () => {
    for (const value of PLAIN) expect(loadsNothing(value), value).toBe(true);
    for (const value of CALLS) expect(loadsNothing(value), value).toBe(false);
  });

  it("holds in every attribute artwork keeps, as text or spelled in entities", () => {
    for (const attr of KEPT) {
      for (const value of [...REFUSED, ...NOT_PLAIN]) {
        const spelled = Array.from(value, (c) => `&#x${c.codePointAt(0)!.toString(16)};`).join("");
        for (const written of [xml(value), spelled]) {
          expect(sanitizeArtwork(art(attr, written)).ok, `${attr}=${JSON.stringify(value)}`).toBe(false);
          expect(parseArtwork(art(attr, written))).toBeNull();
        }
      }
    }
    for (const value of PLAIN) expect(sanitizeArtwork(art("fill", xml(value))).ok, value).toBe(true);
  });

  it("holds as stored artwork is drawn, whoever stored it", () => {
    const stored: any = { fit: "meet", align: "xMidYMid", tokens: {}, viewBox: [0, 0, 9, 9], v: 1 };
    expect(artworkMarkup(art("mask", "url(#m)"), "n", stored)).toContain('mask="url(#sbart-n-m)"');
    for (const value of REFUSED) expect(artworkMarkup(art("mask", xml(value)), "n", stored), value).toBeNull();
  });

  it("holds as an older shape is made again: the value is left out and the rest is drawn", () => {
    for (const value of CALLS) {
      const made = legacySvgMarkup(`<svg><path d="M0 0h9" mask="${xml(value)}" fill="${xml(value)}" stroke="red"/></svg>`);
      expect(made, value).toBe('<svg><path d="M0 0h9" stroke="red"></path></svg>');
    }
    expect(legacySvgMarkup('<svg><g transform="translate(1,2) rotate(3)" fill="url(#a)" clip-path="url(\'#b\')"></g></svg>'))
      .toBe('<svg><g transform="translate(1,2) rotate(3)" fill="url(#a)" clip-path="url(\'#b\')"></g></svg>');
  });

  it("holds as svg.js writes a note's or a line's paint, as a word, a list or an object", () => {
    scopeSvgjsIds();
    const draw = SVG().addTo(document.createElement("div"));
    for (const value of [...CALLS, "https://elsewhere.example/x.png", "/x.svg?y", "x.GIF"]) {
      const rect: any = draw.rect(10, 4).fill("#abcdef");
      rect.fill(value).fill([value]).fill({ color: value }).stroke(value).stroke({ color: value }).attr({ filter: value, mask: value, "clip-path": value, cursor: value, style: `mask:${value}`, "marker-end": value });
      expect(rect.node.getAttributeNames().sort(), value).toEqual(["fill", "height", "width"]);
      expect(rect.attr("fill")).toBe("#abcdef");
    }
    expect(draw.find("image").length).toBe(0);
    const line: any = draw.path("M0 0h9").fill("none").stroke({ color: "rgb(1,2,3)", width: 2 }).attr("filter", "drop-shadow(3px 3px 4px rgba(0,0,0,0.3))");
    expect([line.attr("stroke"), line.attr("filter")]).toEqual(["#010203", "drop-shadow(3px 3px 4px rgba(0,0,0,0.3))"]);
    line.fill(draw.gradient("linear", (add: any) => { add.stop(0, "red"); add.stop(1, "blue"); }));
    expect(line.attr("fill")).toMatch(/^url\("?#/);
  });
});

describe("a long value is read in one pass", () => {
  const N = 60000;
  const long: [string, string][] = [
    ["url( and spaces", "url(" + " ".repeat(N)], ["url( again and again", "url( ".repeat(N / 5)], ["url(# and letters", "url(#" + "a".repeat(N)], ["url(#a again", "url(#a".repeat(N / 6)],
    ["spaces", " ".repeat(N) + "!"], ["digits", "1".repeat(N) + "!"], ["letters", "a".repeat(N) + "("], ["calls", "rgb(".repeat(N / 4) + "url("], ["hyphens", "-".repeat(N) + "!"], ["quotes", "url('\"".repeat(N / 6)],
  ];
  const quick = (what: string, run: () => unknown) => {
    // the best of three: a pause of the machine is not the code's
    const took = Math.min(...[0, 1, 2].map(() => { const t = performance.now(); run(); return performance.now() - t; }));
    expect(took, what).toBeLessThan(50);
  };
  it("whatever it holds, under 50 ms", () => {
    for (const [what, value] of long) {
      quick(what, () => loadsNothing(value));
      for (const attr of ["fill", "mask", "transform", "d", "points", "id", "href", "stdDeviation", "viewBox", "data-sb-token-fill"])
        quick(`${what} in ${attr}`, () => expect(sanitizeArtwork(art(attr, xml(value))).ok, `${what} in ${attr}`).toBe(false));
      quick(`${what} as the width`, () => sanitizeArtwork(`<svg width="1${xml(value)}" height="1"/>`));
      quick(`${what} as words`, () => sanitizeArtwork(`<svg viewBox="0 0 1 1"><title>${xml(value)}</title></svg>`));
      quick(`${what} as a tag`, () => sanitizeArtwork(`<svg viewBox="0 0 1 1"><${xml(value)}></svg>`));
      quick(`${what} as an attribute's name`, () => sanitizeArtwork(`<svg viewBox="0 0 1 1" ${xml(value)}`));
    }
    quick("a width in px after spaces", () => sanitizeArtwork(`<svg width="1${" ".repeat(N)}x" height="1"/>`));
    for (const part of ["<!--", "<!-- --", "&amp;", "&", "</", "<svg ", 'a="', "<?xml "]) quick(part, () => sanitizeArtwork(`<svg viewBox="0 0 1 1">${part.repeat(N / part.length)}`));
  });
});
