// An SVG picture held in its own address is counted as a browser draws it (src/operations/svg-pictures.ts).
import { describe, expect, it } from "vitest";
import { drawnParts } from "../../src/operations/svg-parts";
import { heldSvg, markupDrawsTooMuch, markupInSteps, roughParts, pictureDrawsTooMuch, svgTree, budget, type Budget } from "../../src/operations/svg-pictures";

const many = "<g/>".repeat(40) + "<path/>";
const P = `<pattern id="p">${many}</pattern>`, D = `<defs><g id="d">${many}</g></defs>`, R = '<rect class="a b" id="r"/>';
const S = (inside: string, head = "") => `${head}<svg xmlns="http://www.w3.org/2000/svg">${inside}</svg>`;
const b64 = (text: string) => btoa(Array.from(new TextEncoder().encode(text), (one) => String.fromCharCode(one)).join(""));
const address = (text: string) => "data:image/svg+xml;base64," + b64(text);
/** What is drawn again, over the drawing's own parts. */
const again = (address: string) => {
  const [drawn, own] = drawnParts(svgTree(heldSvg(address)!)!);
  return drawn - own;
};
const css = (sheet: string, element = R) => S(P + `<style>${sheet}</style>` + element);

describe("the text of a picture held in its address", () => {
  const svg = S('<path id="é"/>');
  const wide = (big: boolean) => btoa(Array.from("\ufeff" + svg, (c) => { const n = c.charCodeAt(0), two = [n & 255, n >> 8]; return String.fromCharCode(...(big ? two.reverse() : two)); }).join(""));
  it.each([
    ["base64", address(svg)],
    ["percent-coded", "data:image/svg+xml," + encodeURIComponent(svg)],
    ["as it is", "data:image/svg+xml," + svg],
    ["with a mark that is coded", "data:image/svg+xml;x=%3Bbase64," + encodeURIComponent(svg)],
    ["with a charset", "data:image/svg+xml;charset=utf-8;base64," + b64(svg)],
    ["in Latin-1", "data:image/svg+xml;charset=iso-8859-1;base64," + btoa(svg)],
    ["in UTF-16", "data:image/svg+xml;base64," + wide(false)],
    ["in UTF-16, the other way round", "data:image/svg+xml;base64," + wide(true)],
    ["in capitals, with spaces", " \n DATA:IMAGE/SVG+XML ; CHARSET=UTF-8 ; BASE64 , " + b64(svg).replace(/.{20}/g, "$& \n")],
  ])("is read %s", (_name, url) => expect(heldSvg(url)!.replace(/^\ufeff/, "")).toBe(svg));
  it("ends at a # that is not coded", () => expect(heldSvg("data:image/svg+xml,<svg/>#a")).toBe("<svg/>"));
  it.each(["data:image/png;base64," + b64(svg), "data:text/xml," + svg, "data:," + svg, "https://example.com/a.svg", "/files/a.svg", "blob:x", "data:image/svg+xml;base64,*", "", undefined, 5])("is null for %s", (url) => expect(heldSvg(url)).toBeNull());
});

describe("what a held picture comes to", () => {
  it.each<[string, string]>([
    ["an attribute", S(P + '<rect fill="url(#p)"/>')],
    ["a style", S(P + '<rect style="fill:url(#p)"/>')],
    ["a style that is not closed", S(P + '<rect style="fill:url(#p"/>')],
    ["a comment and an escape in a style", S(P + '<rect style="f\\69ll/*;*/:u\\72 l(#p)"/>')],
    ["a coded letter", S(P + '<rect fill="url(&#35;p)"/>')],
    ["a named entity", S(P + '<rect fill="&e;"/>', `<!DOCTYPE svg [\n<!ENTITY e "url('#p')">\n<!ENTITY e "none">]>`)],
    ["a blank's name with a meaning of its own", S(P + '<rect fill="&nbsp;"/>', `<!DOCTYPE svg [<!ENTITY nbsp "url(#p)"><!ENTITY nbsp "none">]>`)],
    ["a use", S(D + '<use href="#d"/>')],
    ["a use by another prefix", S(D + '<use xmlns:q="http://www.w3.org/1999/xlink" xmlns:n="n" n:href="#n" q:href="#d"/>')],
    ["a prefixed drawing", `<s:svg xmlns:s="http://www.w3.org/2000/svg"><s:g id="d">${"<s:g/>".repeat(40)}</s:g><s:use href="#d"/></s:svg>`],
    ...[".a{fill:url(#p)}", "#r{fill:url(#p)}", "rect.b{fill:url(#p)}", "svg>.a{fill:url(#p)}", "[class]{fill:url(#p)}", ":is(.a){fill:url(#p)}", "@media all{.a{fill:url(#p)}}", "svg{color:red;.a{fill:url(#p)}}", ".a{fill:url(#p)", "rect{--x:url(#p)}.a{fill:var(--x)}",
      "/* ' */.a{fill:url(#p)}", 'g{content:"/*"}.a{fill:url(#p)}/* */', 'g{content:"\\""}.a{fill:url(#p)}g{content:"\\""}', 'g{content:"\n}.a{fill:url(#p)}', 'g{content:"}{"}.a{fill:url(#p)}', "g{mask:url(a'b)}.a{fill:url(#p)}", ".\\61{fill:url(#p)}", "<![CDATA[.a{fill:url(#p)}]]>"].map((sheet): [string, string] => ["the sheet " + sheet, css(sheet)]),
    ["an animation", S(P + '<rect><set attributeName="fill" to="url(#p)"/></rect>')],
    ["an animation of another part", S(P + '<rect id="r"/><set href="#r" attributeName="fill" to="url(#p)"/>')],
    ["an animated link", S(D + '<use><animate attributeName="xlink:href" values="#x;#d"/></use>')],
    ["an animated class", S(P + '<style>.z{fill:url(#p)}</style><rect><set attributeName="class" to="z"/></rect>')],
    ["an id with a blank in it", S(D.replace('"d"', '"d e"') + '<use href="#d e"/>')],
    ["a custom property", S(P + '<g style="--x:url(#p)"><rect fill="var(--x)"/></g>')],
    ["a custom property in another", S(P + '<g style="--x:url(#p);--Y:var( --x )"><rect style="fill:var(--Y, red)"/></g>')],
    ["a custom property given further on", css(".a{fill:var(--x)}</style><style>svg{--x:url(#p)}")],
    ...["fill:<!-- a -->url(#p)", "fill:<![CDATA[url(#p)]]>", "<?a b?>fill:url(#p)", "<g/>fill:url(#p)", "fill:url(#<!---->p)"].map((own): [string, string] => ["a sheet in pieces: " + own, css(`rect{${own}}`)]),
    ["a custom property's first value", css('@property --x{syntax:"*";inherits:true;initial-value:url(#p)}rect{fill:var(--x)}')],
    ["an escaped id", S(P.replace('"p"', '"p q"') + `<rect fill="url('#p\\71')"/><rect fill="url('#p q')"/>`)],
    ["the paint of what a marker stands on", S(P + '<marker id="m"><rect fill="context-fill"/></marker><g marker-end="url(#m)"><path fill="url(#p)" d="M0 0L1 1"/></g>')],
    ["a part whose name another attribute has as well", S('<g xml:id="p"/><g xmlns:y="y" y:id="p"/>' + P + '<rect fill="url(#p)"/>')],
    ["a filter's picture of a part", S(D + '<filter id="f"><feImage href="#d"/></filter><rect filter="url(#f)"/>')],
  ])("counts %s", (_name, svg) => {
    expect(again(address(svg))).toBeGreaterThanOrEqual(41);
    expect(again(address(svg))).toBeLessThan(1000);
  });

  it("counts a picture in the picture each time it is shown", () => {
    const inner = address(S(many));
    const once = again(address(S(`<image href="${inner}"/>`)));
    expect(once).toBeGreaterThanOrEqual(41);
    for (const shown of [`<image xlink:href=" ${inner}"/>`.repeat(3), `<g id="i"><image href="${inner}"/></g>` + '<use href="#i"/>'.repeat(2), `<rect style="mask-image:url('${inner}')"/>`.repeat(3), `<style>rect{mask-image:url(${inner})}</style>` + "<rect/>".repeat(3)])
      expect(again(address(S(shown))), shown.slice(0, 40)).toBeGreaterThanOrEqual(3 * 41);
    expect(again(address(S(`<image href="${address(S(`<image href="${inner}"/>`))}"/>`)))).toBeGreaterThanOrEqual(41);
  });

  it("counts a custom property each time it is read", () => {
    const filter = `<filter id="f">${"<feOffset/>".repeat(40)}</filter>`;
    expect(again(address(S(`${filter}<g style="--x:url(#f)"><rect style="filter:${"var(--x) ".repeat(5)}"/></g>`)))).toBeGreaterThanOrEqual(5 * 41);
    expect(again(address(S(`${filter}<g style="--x:url(#f);--y:var(--x) var(--x);--z:var(--y) var(--y)"><rect style="filter:var(--z)"/></g>`)))).toBeGreaterThanOrEqual(4 * 41);
  });

  const W3 = 'PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"', shapes = '<rect class="a" width="9" height="9"/><path class="b" d="M0 0h9"/>'.repeat(200);
  it.each<[string, string]>([
    ["a plain document type", S(shapes, `<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n<!DOCTYPE svg ${W3}>\n`)],
    ["SVG 1.0's document type, in single quotes", S(shapes, "<!DOCTYPE svg PUBLIC '-//W3C//DTD SVG 20010904//EN' 'http://www.w3.org/TR/2001/REC-SVG-20010904/DTD/svg10.dtd'>")],
    ["a document type by its address only", S(shapes, '<!DOCTYPE svg SYSTEM "svg11.dtd" >')],
    ["Illustrator's namespaces as entities", `<!DOCTYPE svg ${W3} [\n\t<!ENTITY ns_extend "http://ns.adobe.com/Extensibility/1.0/">\n\t<!ENTITY ns_ai "http://ns.adobe.com/AdobeIllustrator/10.0/">\n\t<!ENTITY ns_svg "http://www.w3.org/2000/svg">\n]>\n<svg xmlns:x="&ns_extend;" xmlns:i="&ns_ai;" xmlns="&ns_svg;" i:viewOrigin="0 9" x:note="&ns_ai;"><g i:layer="yes" i:rgbTrio="#4F00">${shapes}</g></svg>`],
    ["Illustrator's styles as entities", S('<g style="&st0;">' + shapes + '</g><path style="&st1;" d="M0 0h9"/>', '<!DOCTYPE svg [ <!ENTITY st0 "fill:#231F20;stroke:none;"> <!ENTITY st1 "fill:none;stroke:#fff;"> ]>')],
    ["Inkscape's own attributes", S(`<sodipodi:namedview xmlns:sodipodi="s" id="base" sodipodi:cy="9"/><defs id="defs4"><linearGradient id="g1"><stop id="s1"/></linearGradient><linearGradient id="g2" href="#g1"/></defs><g xmlns:inkscape="i" inkscape:label="Layer 1" id="layer1" style="fill:url(#g2)">${shapes}</g>`)],
    ["a theme's colors", css(`:root{--fg:#123;--bg:var(--page,#fff);--line:color-mix(in srgb,var(--fg) 40%,var(--bg))}.a{fill:var(--fg)}.b{stroke:var(--line)}`, shapes)],
    ["a theme's colors, and others in the dark", css(`svg{--ink:#111}@media (prefers-color-scheme:dark){svg{--ink:#eee}}.a{fill:var(--ink)}.b{stroke:var(--ink)}`, shapes)],
    ["a gradient, a clip and an arrow in custom properties", S(`<style>svg{--sky:url(#g);--end:url(#k)}.a{fill:var(--sky)}.b{marker-end:var(--end)}</style><linearGradient id="g"><stop/></linearGradient><marker id="k"><path d="M0 0"/></marker>${shapes}`)],
    ["a pattern and a shadow in custom properties", S(`<style>:root{--main:red;--soft:var(--main);--fill:url(#p);--shade:url(#s)}.a{fill:var(--fill);filter:var(--shade)}.b{stroke:var(--soft)}</style><pattern id="p"><rect/><path style="fill:var(--main)"/></pattern><filter id="s"><feFlood flood-color="var(--soft)"/></filter>${shapes}`)],
  ])("takes an ordinary drawing with %s", (_name, svg) => {
    expect(again(address(svg))).toBeGreaterThanOrEqual(0);
    expect(pictureDrawsTooMuch(address(svg))).toBe(false);
  });

  it("takes a document type only in the forms drawing programs write", () => {
    const typed = (inside: string, name = "svg") => pictureDrawsTooMuch(address(S("<g/>", `<!DOCTYPE ${name}${inside && ` [${inside}]`}>`)));
    expect(typed("")).toBe(false);
    expect(typed(' <!ENTITY a "b"> ')).toBe(false);
    for (const other of ['<!ATTLIST g kind CDATA "a">', "<!ATTLIST g kind CDATA #IMPLIED>", "<!ELEMENT g ANY>", '<!NOTATION a SYSTEM "a">', '<!ENTITY % a "b">', '<!ENTITY a "&#38;">', '<!ENTITY a SYSTEM "b">', "<!-- a -->", "<?a b?>", "%a;", "a"]) expect(typed(other), other).toBe(true);
    for (const name of ["html", 'svg PUBLIC "-//W3C//DTD XHTML 1.1//EN" "a"', "svg a"]) expect(typed("", name), name).toBe(true);
    // (an entity nobody told of, and a text with marks but no element)
    expect(pictureDrawsTooMuch(address(S('<g fill="&a;"/>')))).toBe(true);
    expect([pictureDrawsTooMuch(address("<")), pictureDrawsTooMuch(address(""))]).toEqual([true, false]);
    expect(markupDrawsTooMuch("<svg><text>a&nbsp;b</text></svg>")).toBe(false);
  });

  it("keeps the names of a picture inside apart from the picture's own", () => {
    const inner = address(S('<g id="d"/><use href="#d"/>'));
    expect(again(address(S(D + `<image href="${inner}"/>`)))).toBeLessThan(41);
  });

  it("leaves an ordinary picture alone, and refuses one that comes to too much", () => {
    const sheet = `<style>.a{fill:url(#g);clip-path:url(#c)}</style><linearGradient id="g"><stop/></linearGradient><clipPath id="c"><rect/></clipPath>`;
    expect(pictureDrawsTooMuch(address(S(sheet + '<path class="a"/>'.repeat(5000))))).toBe(false);
    expect(pictureDrawsTooMuch(address(S("<rect/>".repeat(60000))))).toBe(false);
    // (100,000 elements at most, those of the pictures in it among them)
    expect(pictureDrawsTooMuch(address(S("<rect/>".repeat(110000))))).toBe(true);
    const half = (id: string) => `<image id="${id}" href="${address(S(`<g id="${id}"/>` + "<rect/>".repeat(60000)))}"/>`;
    expect(markupDrawsTooMuch(S(half("a")))).toBe(false);
    expect(markupDrawsTooMuch(S(half("a") + half("b")))).toBe(true);
    const often = (n: number) => S(`<g id="a">${"<rect/>".repeat(n)}</g>` + '<use href="#a"/>'.repeat(n));
    expect(pictureDrawsTooMuch(address(often(100)))).toBe(false);
    expect(pictureDrawsTooMuch(address(often(300)))).toBe(true);
    expect(markupDrawsTooMuch(`<svg><image href="${address(often(300))}"/></svg>`)).toBe(true);
    expect(pictureDrawsTooMuch("https://example.com/a.svg")).toBe(false);
  });

  it("has one budget for a drawing and the pictures in it, and says what is left of it", () => {
    expect(roughParts('<svg a="1" style="b:c;d:e"><style>x{}</style></svg>')).toBe(8);
    expect(roughParts("<a/>".repeat(50), 10)).toBe(11);
    const inside = S('<rect width="1"/>'.repeat(10)), whole = S(`<image href="${address(inside)}"/>`);
    const full = budget(), left = budget();
    expect(full.left).toBe(6e6);
    const refused = (its: Partial<Budget>) => {
      const steps = markupInSteps(whole, Object.assign(left, full, its));
      let last = steps.next();
      while (!last.done) last = steps.next();
      return last.value;
    };
    expect(refused({ parts: 100 })).toBe(false);
    expect(left.parts).toBe(100 - roughParts(whole) - roughParts(inside));
    expect(refused({ parts: roughParts(whole) + roughParts(inside) - 1 })).toBe(true);
    // (the work of reading them and of counting them as well, just enough or a little less)
    for (const name of ["work", "left"] as const) {
      refused({});
      const needed = full[name] - left[name];
      expect(needed).toBeGreaterThan(20);
      expect(needed).toBeLessThan(full[name] / 100);
      expect(refused({ [name]: Math.ceil(needed) }), name).toBe(false);
      expect(refused({ [name]: needed / 2 }), name).toBe(true);
    }
  });

  it("takes the reading of every kind of text in a picture off its budget", () => {
    const needed = (markup: string) => {
      const left = budget();
      for (const _ of markupInSteps(markup, left));
      return budget().work - left.work;
    };
    const none = needed(S("")), long = "a".repeat(64000);
    for (const [name, one] of Object.entries({
      words: S(`<text>${long}</text>`), attribute: S(`<g x="${long}"/>`), style: S(`<g style="x:${long}"/>`), sheet: S(`<style>${long}</style>`),
      "document type": `<!DOCTYPE svg [<!ENTITY a "${long}">]>` + S(""), "held picture": S(`<image href="data:image/png;base64,${long}"/>`), animation: S(`<g><set attributeName="x" to="${long}"/></g>`),
    })) expect(needed(one), name).toBeGreaterThan(none + 900);
    // (and each animation with nothing to give)
    const moves = (to: string) => needed(S(`<g><set${' attributeName="class"'.repeat(20)}${` to="${to}"`.repeat(20)}/></g>`));
    expect(moves("") - none).toBeGreaterThan(20 * 20);
    // (and what a rule gives, for each element: its name, and the custom property it reads)
    const given = (name: string, value: string, times: number) => {
      const left = budget();
      for (const _ of markupInSteps(S(`<style>${`rect{${name}:url(#a)}`}g{--x:${value} url(#a)}${"rect{fill:var(--x)}".repeat(times)}</style>` + "<rect/>".repeat(times)), left));
      return budget().work - left.work + budget().left - left.left;
    };
    expect(given("marker-" + long, "", 20) - given("marker-", "", 20)).toBeGreaterThan(20 * 2000);
    expect(given("fill", long, 20) - given("fill", "", 20)).toBeGreaterThan(20 * 2000);
    // (and each name a rule is written for)
    const rule = (names: number) => needed(S(`<style>${"a,".repeat(names)}g{fill:url(#a)}</style><g/>`));
    expect(rule(2000) - rule(1000)).toBeGreaterThan(1000);
  });

  it("stops reading where a drawing's largest size ends", () => {
    for (const one of ["<g/>", '<g a="" b="" c=""/>', "<style>a{}</style>", '<set to="a"/>', "<text>a</text>"]) {
      let steps = 0;
      for (const _ of markupInSteps(S(one.repeat(400000)))) steps++;
      expect(steps, one).toBeLessThan(400);
    }
  });

  it("reads a long picture in a short time, whatever is in it", () => {
    const start = performance.now();
    for (const text of ["<!--", "<a ", '<a "', "<g>", "<!DOCTYPE [", "a", "<text>a"].map((one) => one.repeat(2e5 / one.length)).concat(["(", "{", "a{b:'", "url(", "/*", "\\6", "a{fill:url(#a);", "@import"].map((one) => S(`<style>${one.repeat(2e5 / one.length)}</style>`)))) markupDrawsTooMuch(text);
    expect(performance.now() - start).toBeLessThan(5000);
  });
});
