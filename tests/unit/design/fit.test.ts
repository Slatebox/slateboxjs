// Words in their box: every way of fitting, the same answer as checkPage gives, and what an edit leaves to be written.
import { describe, expect, it } from "vitest";
import { designFixtures, measure } from "../../fixtures/design/index.mjs";
import { checkPage, freshTextSet, wordsKey } from "../../../src/design";
import { layWords, linesOf, smallestWords, wordArea } from "../../../src/design/fit";
import { wordsChange } from "../../../src/design/textSet";

const page = { id: "p", xPos: 0, yPos: 0, width: 1080, height: 1080, page: { v: 1 as const, unit: "px" as const, w: 1080, h: 1080 } };
const words = (text: string, extra: Record<string, any> = {}) => ({ id: "w", pageId: "p", xPos: 100, yPos: 100, width: 600, height: 200, shape: "rectangle", text, fontSize: 60, fontFamily: "Manrope", backgroundColor: "transparent", fontColor: "#111111", ...extra });
const LONG = "one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen";
const tooLong = (options: any) => checkPage({ nodes: [{ options: page }, { options }] }, "p", { measure }).issues.some(({ code }) => code === "words_too_long");
const least = smallestWords(page.page);

describe("words in their box", () => {
  it("shrink: smaller until they fit, and never larger than they were", () => {
    expect(layWords(words("Hello", { textFit: "shrink" }), measure, least)).toEqual({ size: 60, lines: ["Hello"], tooLong: false });
    const laid = layWords(words(LONG, { textFit: "shrink" }), measure, least);
    expect(laid.size).toBeLessThan(60);
    expect(laid.size).toBeGreaterThanOrEqual(least);
    expect(laid.tooLong).toBe(false);
    // The next size up would not fit.
    const high = laid.lines.length * laid.size * 1.3;
    expect(high).toBeLessThanOrEqual(200 - 14);
  });
  it("shrink: stops at the smallest size and says the words are too long", () => {
    const laid = layWords(words(`${LONG} ${LONG} ${LONG}`, { textFit: "shrink" }), measure, least);
    expect(laid).toMatchObject({ size: 28, tooLong: true });
    // Words that are small on purpose may stay so, but shrink no further.
    expect(layWords(words(`${LONG} ${LONG} ${LONG} ${LONG} ${LONG} ${LONG}`, { textFit: "shrink", fontSize: 20 }), measure, least)).toMatchObject({ size: 20, tooLong: true });
  });
  it("fill: as large as the box takes, larger or smaller than their own size", () => {
    const one = layWords(words("Hi", { textFit: "fill" }), measure, least);
    expect(one.size).toBeCloseTo(186 / 1.3, 0);
    expect(layWords(words(LONG, { textFit: "fill", fontSize: 200 }), measure, least).size).toBeLessThan(60);
    expect(layWords(words(`${LONG} ${LONG} ${LONG}`, { textFit: "fill" }), measure, least)).toMatchObject({ size: 28, tooLong: true });
  });
  it("fixed: neither the words nor the box move", () => {
    expect(layWords(words(LONG, { textFit: "fixed" }), measure, least)).toMatchObject({ size: 60, tooLong: true });
    expect(layWords(words("Hello", { textFit: "fixed" }), measure, least)).toMatchObject({ size: 60, tooLong: false });
    expect(layWords(words(LONG, { textFit: "fixed" }), measure, least).height).toBeUndefined();
  });
  it("grow: the note gets as high as its words, an outline of its own does not, and a word is never cut", () => {
    const laid = layWords(words(LONG), measure, least);
    expect(laid.height).toBe(Math.ceil(laid.lines.length * 60 * 1.3 + 14));
    expect(layWords(words("Hello"), measure, least).height).toBeUndefined();
    const shape = layWords(words(LONG, { shape: "custom", vectorPath: "M0 0L10 0L10 10Z", textBox: { x: 0, y: 0, w: 1, h: 1 } }), measure, least);
    expect(shape.height).toBeUndefined();
    expect(shape.size).toBeLessThan(60);
    // A few letters too wide for one line at their own size: one line a little smaller, not two at half the size.
    const outline = { shape: "custom", vectorPath: "M0 0L10 0L10 10L0 10Z", textBox: { x: 0, y: 0, w: 1, h: 1 }, height: 100 };
    const line = Math.ceil(measure("432 bags", words("432 bags"), 60)), laidIn = (width: number) => layWords(words("432 bags", { ...outline, width }), measure, least);
    expect(laidIn(line + 14)).toEqual({ size: 60, lines: ["432 bags"], tooLong: false });
    expect(laidIn(line + 8).lines).toEqual(["432 bags"]);
    expect(laidIn(line + 8).size).toBeGreaterThan(55);
    const wide = layWords(words("Extraordinarily", { width: 300 }), measure, least);
    expect(wide.lines).toEqual(["Extraordinarily"]);
    expect(measure("Extraordinarily", {}, wide.size)).toBeLessThanOrEqual(286);
  });
  it("smallest words: 28 on a page 1080 wide and in proportion, 8 points on a printed one", () => {
    expect(smallestWords({ v: 1, unit: "px", w: 540, h: 100 })).toBe(14);
    expect(smallestWords({ v: 1, unit: "in", w: 8.5, h: 11 })).toBeCloseTo(10.667, 3);
    expect(smallestWords({ v: 1, unit: "mm", w: 85, h: 55 })).toBeCloseTo(10.667, 3);
  });

  it("answers as checkPage does, laid out here or measured there", () => {
    const texts = ["Hi", "Grand opening", LONG, `${LONG} ${LONG}`, "One\n\nTwo words here", "Extraordinarily", `Title\n${LONG}`];
    let found = 0;
    for (const text of texts) for (const textFit of ["shrink", "fill", "fixed", undefined]) for (const [width, height] of [[600, 200], [220, 400], [900, 60], [120, 120]])
      for (const more of [{}, { shape: "ellipse" }, { textInset: { left: 0.2, top: 0.1 } }, { letterSpacing: 0.1, lineHeight: 1.1, textTransform: "uppercase" }, { textLines: [{ fontSize: 90 }, null, { fontSize: 20, weight: "bold" }] }]) {
        const options: any = words(text, { textFit, width, height, ...more }), laid = layWords(options, measure, least);
        const about = JSON.stringify({ text, textFit, width, height, more });
        expect(laid.tooLong, about).toBe(tooLong(options));
        const stored = { ...options, ...(laid.height && { height: laid.height }) };
        stored.textSet = { k: wordsKey(stored), size: laid.size, lines: laid.lines };
        expect(freshTextSet(stored), about).toBeDefined();
        expect(tooLong(stored), about).toBe(laid.tooLong);
        found += Number(laid.tooLong);
      }
    expect(found).toBeGreaterThan(30);
  });
  it("leaves every part of the shared fixtures as its page's check wants it", () => {
    for (const { id, slate, pages } of designFixtures()) for (const { options } of slate.nodes as any[]) {
      if (!options.pageId || !pages[options.pageId] || !options.text) continue;
      const sheet = slate.nodes.find((each: any) => each.options.id === options.pageId)!.options.page;
      const { textSet: _, ...bare } = options;
      const wants = pages[options.pageId].issues.some(([code, , ...ids]: string[]) => code === "words_too_long" && ids.includes(options.id));
      expect(layWords(bare, measure, smallestWords(sheet)).tooLong, `${id} ${options.id}`).toBe(wants);
    }
  });
});

describe("the lines as they are stored and drawn", () => {
  it("end with a break only where the words do, as they were written", () => {
    const options = words("Fresh bread\n\nEvery day but Monday", { width: 330, textTransform: "uppercase", textLines: [{ fontSize: 30, color: "#d00000" }, null, { weight: "bold" }] });
    const laid = layWords(options, measure, least);
    expect(laid.lines).toEqual(["Fresh bread\n", "\n", "Every day", "but Monday"]);
    expect(linesOf(options, laid).map(({ text, size, color, weight }) => [text, size, color, weight])).toEqual([
      ["FRESH BREAD", 30, "#d00000", undefined], ["", 60, undefined, undefined], ["EVERY DAY", 60, undefined, "bold"], ["BUT MONDAY", 60, undefined, "bold"],
    ]);
  });
  it("the words' area is narrowed by the shape and the inset", () => {
    expect(wordArea({ width: 100, height: 200, shape: "diamond" })).toMatchObject({ x: 20, y: 40, w: 60, h: 120 });
    const { x, w } = wordArea({ width: 100, height: 200, textInset: { left: 0.9 } });
    expect(x).toBeCloseTo(45);
    expect(w).toBeCloseTo(55);
  });
});

describe("what an edit leaves to be written", () => {
  it("nothing for an ordinary note, for words already laid out, or for artwork", () => {
    expect(wordsChange(words("Hello", { pageId: undefined }), measure)).toBeNull();
    expect(wordsChange(words("Hello", { svgContent: "<svg/>" }), measure)).toBeNull();
    const options: any = words("Hello");
    options.textSet = wordsChange(options, measure)!.textSet;
    expect(wordsChange(options, measure)).toBeNull();
  });
  it("the layout, true of the note as it will be: grown, or not", () => {
    const options: any = words(LONG), change = wordsChange(options, measure, least)!;
    expect(change.height).toBeGreaterThan(200);
    expect(freshTextSet({ ...options, ...change })).toEqual(change.textSet);
    expect(freshTextSet({ ...options, ...change, text: "Other" })).toBeUndefined();
    // A page is as large as it says, whatever is written on it.
    expect(wordsChange({ ...options, page: page.page }, measure, least)).not.toHaveProperty("height");
  });
  it("takes the layout off when the words are gone, or are more than a note may store", () => {
    const old = { k: "x", size: 10, lines: ["a"] };
    expect(wordsChange(words("", { textSet: old }), measure)).toEqual({ textSet: null });
    expect(wordsChange(words(" "), measure)).toBeNull();
    expect(wordsChange(words("a\n".repeat(2100), { textSet: old, textFit: "fixed" }), measure)).toEqual({ textSet: null });
  });
});
