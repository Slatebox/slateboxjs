/** What a drawing comes to once each of its parts is counted where it is used (src/operations/svg-parts.ts). */
import { describe, expect, it } from "vitest";
import { drawnParts, drawsTooMuch, idsIn } from "../../src/operations/svg-parts";
import { parseArtwork, sanitizeArtwork } from "../../src/operations/artwork-sanitize";
import { artworkMarkup } from "../../src/core/ArtworkDraw";
import { legacySvg } from "../../src/core/legacySvg";

const svg = (inner: string) => `<svg viewBox="0 0 9 9">${inner}</svg>`;
const drawn = (inner: string) => drawnParts(parseArtwork(svg(inner))!)[0];
/** The same for an older icon, which is read by the page. */
const icon = (inner: string) => drawnParts(legacySvg(inner) as any)[0];
const dots = (id: string, inner = "<rect/><rect/>", more = "") => `<pattern id="${id}"${more}>${inner}</pattern>`;

describe("drawnParts", () => {
  it("is a plain drawing's own elements", () => {
    expect(drawnParts(parseArtwork(svg("<g><rect/><path d='M0 0'/></g>"))!)).toEqual([4, 4]);
  });

  it("adds a pattern, a mask or a clip each time it is used, and nothing for a gradient", () => {
    // the root, the pattern where it stands (3) and two shapes
    expect(drawn(dots("a") + "<rect/><rect/>")).toBe(6);
    expect(drawn(dots("a") + '<rect fill="url(#a)"/><rect stroke="url(#a)"/>')).toBe(12);
    expect(drawn('<mask id="a"><rect/></mask><rect mask="url(#a)"/><rect mask="url(#a)"/>')).toBe(9);
    expect(drawn('<clipPath id="a"><rect/></clipPath><g clip-path="url(#a)"><rect/><rect/></g>')).toBe(8);
    expect(drawn('<linearGradient id="a"><stop/><stop/></linearGradient><rect fill="url(#a)"/>')).toBe(5);
  });

  it("gives a group's paint to everything in it, and to a pattern that stands in it", () => {
    expect(drawn(dots("a") + '<g fill="url(#a)"><rect/><rect/></g>')).toBe(1 + 3 + 3 + 3 * 3);
    expect(drawn(dots("a") + `<g fill="url(#a)">${dots("b")}</g>` + '<rect fill="url(#b)"/>')).toBeGreaterThan(3 * 3 + 3);
  });

  it("reads a reference however it is written", () => {
    for (const written of ["url(#a)", "url( #a )", "url('#a')", "URL(#a)", "url(#%61)"]) expect(drawn(dots("a") + `<rect fill="${written}"/>`), written).toBe(8);
    for (const none of ["url(#a%)", "url(#%ff)", "url(#b)", "#a"]) expect(drawn(dots("a") + `<rect fill="${none}"/>`), none).toBe(5);
    expect(icon(dots("a") + '<rect style="fill: url(#a)"/>')).toBe(8);
    for (const [id, link] of [["a b", "#a b"], ["a b", "#a%20b "], ["a%", "#a%"], ["ab", "#a\nb"], ["a b%", "#a%20b%"], ["a#b", "#a#b"], [" a", "# a"], ["\u00ff", "#%FF"]]) expect(icon(`<g id="${id}"><rect/><rect/></g><use href="${link}"/>`), link).toBe(1 + 3 + 4);
    expect([`url("#a'b")`, "url('#a b ')", "url(#a%20b)"].map((value) => idsIn(value, () => {})[0][1])).toEqual(["a'b", "a b", "a b"]);
  });

  it("follows a <use>, with the paint it hands down, and a marker on each point", () => {
    expect(icon('<g id="a"><rect/><rect/></g><use href="#a"/><use href=" #a"/>')).toBe(1 + 3 + 2 * 4);
    expect(icon(dots("p") + '<g id="a"><rect/><rect/></g><use href="#a" fill="url(#p)"/>')).toBeGreaterThanOrEqual(1 + 3 + 3 + 4 + 2 * 3);
    const line = (at: string, points: number) => icon(`<marker id="m"><rect/><rect/></marker><path marker-${at}="url(#m)" d="${"L1 1".repeat(points)}"/>`);
    expect(line("end", 100)).toBe(line("end", 1));
    expect(line("mid", 100)).toBeGreaterThanOrEqual(3 * 100);
  });

  it("is Infinity for parts drawn with each other, and names the parts that are missing", () => {
    expect(sanitizeArtwork(svg(dots("a", '<rect fill="url(#b)"/>') + dots("b", '<rect fill="url(#a)"/>')))).toMatchObject({ ok: false, drawn: Infinity });
    const missing = new Set<string>();
    expect(drawnParts(parseArtwork(svg('<rect fill="url(#sky)" stroke="#abc"/>'))!, missing)[0]).toBe(2);
    expect([...missing]).toEqual(["sky"]);
  });

  it("counts what an element takes over from the group around it", () => {
    for (const [name, tag] of [["mask", "mask"], ["clip-path", "clipPath"], ["filter", "filter"]])
      expect(sanitizeArtwork(svg(`<${tag} id="a"/><g ${name}="url(#a)"><rect ${name}="inherit"/></g>`)), name).toMatchObject({ ok: false, message: expect.stringMatching(/too many times/) });
    expect(sanitizeArtwork(svg('<g fill="red"><rect fill="inherit" clip-rule="inherit"/></g>')).ok).toBe(true);
    // (a marker on a group stands on the points of a pattern in it, and may take the paint of what it stands on)
    const line = `<path d="${"L1 1".repeat(100)}"/>`;
    expect(icon(`<marker id="m"><rect/></marker><g marker-mid="url(#m)">${dots("p", line)}</g><rect fill="url(#p)"/>`)).toBeGreaterThan(2 * 2 * 100);
    const marked = (fill: string) => icon(dots("p", "<rect/>".repeat(100)) + `<marker id="m"><rect fill="${fill}"/></marker><g marker-mid="url(#m)"><path fill="url(#p)" d="${"L1 1".repeat(100)}"/></g>`);
    expect(marked("red")).toBeLessThan(1000);
    expect(marked("context-fill")).toBeGreaterThan(100 * 100);
    expect(marked("context-fill")).toBeLessThan(5e4);
  });

  it("is drawn with a pattern or a marker that stands in the group it paints", () => {
    expect(icon(`<g fill="url(#p)"><defs>${dots("p")}</defs><rect/></g>`)).toBeLessThan(50);
    expect(icon(`<g marker-end="url(#m)"><marker id="m"><path d="M0 0L5 5"/></marker><path d="M0 0h20"/></g>`)).toBeLessThan(50);
    expect(sanitizeArtwork(svg(dots("p", '<rect fill="url(#p)"/>')))).toMatchObject({ ok: false, drawn: Infinity });
  });

  it("does a set amount of work at most, and says what is left of it", () => {
    const tree = parseArtwork(svg(dots("a") + '<g fill="url(#a)"><rect/><rect/></g>'))!;
    const work = { left: 1000 };
    expect(drawnParts(tree, undefined, work)).toEqual(drawnParts(tree));
    const needed = 1000 - work.left;
    expect(needed).toBeGreaterThan(50);
    expect(drawnParts(tree, undefined, { left: needed })).toEqual(drawnParts(tree));
    expect(drawsTooMuch(drawnParts(tree, undefined, { left: needed - 1 }))).toBe(true);
    // (every paint a group hands to a part inside it is work; a photo in the drawing is little)
    const inside = (groups: number, parts: number, paint = "<mask") => {
      const its = { left: 1e9 };
      drawnParts(parseArtwork(svg(`${paint} id="a"/>` + '<g fill="url(#a)">'.repeat(groups) + "<mask/>".repeat(parts) + "</g>".repeat(groups)))!, undefined, its);
      return 1e9 - its.left;
    };
    expect(inside(10, 40) - inside(10, 20)).toBeGreaterThan(10 * 20 * 6);
    // (a gradient draws nothing, so it is not walked again for each part)
    expect(inside(10, 40, "<linearGradient") - inside(10, 20, "<linearGradient")).toBeLessThan(10 * 20);
    const photo = { name: "image", attrs: [["href", "data:image/png;base64," + "A".repeat(14e6)]] as Array<[string, string]>, children: [] };
    expect(drawnParts(photo)).toEqual([1, 1]);
  });

  it("does not count a part that names itself, as no browser draws that", () => {
    expect(drawn('<mask id="a" mask="url(#a)"><rect/></mask><rect mask="url(#a)"/>')).toBeLessThan(10);
  });

  it("leaves out what a group hands down to the parts it is drawn with, as a browser does", () => {
    const both = (inside: string, more = "") => `<g fill="url(#a)" marker-${more || "end"}="url(#k)">${inside}<path d="M0 0h9v9"/></g>`;
    const marker = '<marker id="k"><path d="M0 0h1"/></marker>';
    for (const more of ["end", "mid", "start"]) {
      const inside = icon(both(dots("a") + marker, more));
      // (counted as more than the same drawing with its pattern and marker outside the group, never as less)
      expect(inside).toBeGreaterThanOrEqual(icon(dots("a") + marker + both("", more)));
      expect(drawsTooMuch([inside, 0]), more).toBe(false);
    }
    expect(drawsTooMuch([icon(both(dots("a", "<rect/>".repeat(10)) + marker + '<path d="M0 0h9v9h9v9h9"/>'.repeat(5))), 0])).toBe(false);
    // (parts that name each other are still too much)
    expect(icon(dots("a", '<rect fill="url(#b)"/>') + dots("b", '<rect fill="url(#a)"/>') + '<rect fill="url(#a)"/>')).not.toBeLessThan(1e9);
  });

  it("keeps no count that holds only where something was left out", () => {
    // (#b is met inside #a first, where the group's #a is left out of it; everywhere else it is painted with all of #a)
    const some = '<rect fill="red" stroke="red"/>'.repeat(40);
    const used = icon(`<g fill="url(#a)" stroke="url(#b)">${dots("a", some)}${dots("b", '<rect stroke="red"/>')}</g>` + '<rect fill="url(#b)" stroke="red"/>'.repeat(3000));
    // each of the 3,000 draws itself, the rect in #b, and the 40 it is painted with
    expect(used).toBeGreaterThanOrEqual(3000 * 42);
  });

  it("counts coming to a part again as work once something was left out, and a long list for each group in many", () => {
    // (parts as they are: legacySvg gives none for a drawing it refuses)
    const part = (name: string, attrs: Record<string, string> = {}, ...children: any[]): any => ({ name, attrs: Object.entries(attrs), children });
    const many = (n: number, one: () => any) => Array.from({ length: n }, one);
    const pattern = (id: string) => part("pattern", { id }, part("path"));
    const group = part("g", { fill: "url(#p)", "marker-end": "url(#k)" }, pattern("p"), part("marker", { id: "k" }, part("path")));
    // (1,000 times 1,000 comes past the work a count may do; it took minutes for a somewhat larger one)
    expect(drawnParts(part("g", {}, group, part("g", { id: "s" }, ...many(1000, () => part("rect"))), ...many(1000, () => part("use", { href: "#s" }))))[0]).toBe(1e9);
    let inner = part("g", {}, ...many(3000, () => part("g", { fill: "url(#p)" }, part("rect"))));
    for (let i = 0; i < 300; i++) inner = part("g", { fill: "url(#p)", stroke: "url(#p)" }, inner);
    expect(drawnParts(part("g", {}, pattern("p"), inner))[0]).toBe(1e9);
  });

  it("reads the words of a text once, however often it is drawn", () => {
    const part = (name: string, attrs: Record<string, string> = {}, ...children: any[]): any => ({ name, attrs: Object.entries(attrs), children });
    const read = (times: number) => {
      let reads = 0;
      const words = Object.defineProperty(part("text", { id: "t" }), "textContent", { get: () => (reads++, "words") });
      const group = part("g", { fill: "url(#p)", "marker-end": "url(#k)" }, part("pattern", { id: "p" }, part("path")), part("marker", { id: "k" }, part("path")));
      const [drawn] = drawnParts(part("g", {}, group, words, ...Array.from({ length: times }, () => part("use", { href: "#t", fill: "url(#p)" }))));
      return [reads, drawn];
    };
    const [few, little] = read(1), [many, much] = read(500);
    expect([few, many]).toEqual([1, 1]);
    // (and each of its letters may be painted for itself)
    expect(much - little).toBeGreaterThan(499 * 5);
  });

  it("reads the words of texts inside each other once for each text", () => {
    let reads = 0;
    const text = (...children: any[]): any => Object.defineProperty({ name: "text", attrs: [], children }, "textContent", { get: () => (reads++, "words") });
    let all = text();
    for (let i = 1; i < 400; i++) all = text(all);
    all.attrs.push(["id", "t"]);
    const part = (name: string, attrs: Record<string, string> = {}, ...children: any[]): any => ({ name, attrs: Object.entries(attrs), children });
    const group = part("g", { fill: "url(#p)", "marker-end": "url(#k)" }, part("pattern", { id: "p" }, part("path")), part("marker", { id: "k" }, part("path")));
    const [drawn] = drawnParts(part("g", {}, group, all, ...Array.from({ length: 50 }, () => part("use", { href: "#t" }))));
    expect(reads).toBe(400);
    expect(drawn).toBeGreaterThan(50 * 400);
  });

  it("takes a time that follows the drawing's length", () => {
    const start = performance.now();
    drawn(Array.from({ length: 700 }, (_, i) => dots(`p${i}`, "<rect/>")).join("") + '<g fill="url(#p1)">'.repeat(60) + "<rect/>".repeat(30) + "</g>".repeat(60));
    drawn(`<path d="${"0".repeat(100000)}"/>`);
    for (const link of ["#a" + " ".repeat(40000) + "b", "#" + "%FF".repeat(14000), "#".repeat(40000)]) for (const value of [link, `url('${link}')`, `url(${link}`]) idsIn(value, () => {}, value === link);
    expect(performance.now() - start).toBeLessThan(1000);
  });
});

describe("how long words and lines are", () => {
  const long = (n: number) => "h1v1".repeat(n / 4);

  it("counts nothing for what is drawn once, however long", () => {
    expect(drawn(`<path d="M0 0${long(1e5)}"/>`)).toBe(2);
    expect(icon(`<text>${"a".repeat(1e5)}</text><path d="M0 0${long(1e5)}"/>`)).toBe(icon('<text>a</text><path d="M0 0"/>'));
  });

  it("counts 128 letters, or characters of a line, as one part each time they are drawn again", () => {
    const part = (name: string, attrs: Record<string, string> = {}, textContent = ""): any => ({ name, attrs: Object.entries(attrs), children: [], textContent });
    const of = (first: any, times: number) => drawnParts({ name: "svg", attrs: [], children: [first, ...Array.from({ length: times }, () => part("use", { href: "#a" }))] });
    expect(of(part("text", { id: "a" }, "a".repeat(128)), 2)).toEqual([6 + 2, 4]);
    expect(of(part("path", { id: "a", d: "z".repeat(384) }), 1)).toEqual([4 + 3, 3]);
    expect(drawsTooMuch(of(part("text", { id: "a" }, "a".repeat(64000)), 120))).toBe(true);
    expect(drawsTooMuch(of(part("text", { id: "a" }, "a".repeat(64000)), 80))).toBe(false);
  });

  it("counts the line in a pattern, a mask or a clip for each shape it is used on", () => {
    const uses = (tag: string, name: string, times: number) => sanitizeArtwork(svg(`<${tag} id="a"><path d="M0 0${long(8e4)}"/></${tag}>` + `<rect ${name}="url(#a)"/>`.repeat(times))).ok;
    for (const [tag, name] of [["pattern", "fill"], ["mask", "mask"], ["clipPath", "clip-path"]]) expect([uses(tag, name, 60), uses(tag, name, 100)], tag).toEqual([true, false]);
  });
});

describe("a drawing that comes to more than is drawn", () => {
  const heavy = (uses: number) => svg(dots("a", "<rect/>".repeat(300)) + '<rect fill="url(#a)"/>'.repeat(uses));

  it("starts at 50,000 parts, and later for a drawing that is large itself", () => {
    expect([drawsTooMuch([50000, 0]), drawsTooMuch([50001, 0]), drawsTooMuch([90000, 9000]), drawsTooMuch([100000, 100000]), drawsTooMuch([100001, 100001])]).toEqual([false, true, false, false, true]);
  });

  it("is refused with its reason, and one a little lighter is stored as before", () => {
    expect(sanitizeArtwork(heavy(100)).ok).toBe(true);
    expect(sanitizeArtwork(heavy(300))).toEqual({ ok: false, message: expect.stringMatching(/too many times/), drawn: expect.any(Number) });
  });

  it("is not drawn from a slate that holds one already", () => {
    const stored: any = { fit: "meet", align: "xMidYMid", tokens: {}, viewBox: [0, 0, 9, 9], v: 1 };
    expect(artworkMarkup(heavy(100), "n", stored)).toContain("<pattern");
    expect(artworkMarkup(heavy(300), "n", stored)).toBeNull();
  });
});
