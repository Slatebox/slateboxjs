// Which drawings the 3D view shows (src/solid/view/fills.ts): those the canvas draws, artwork notes and icons, and no other.
import { describe, expect, it } from "vitest";
import { artworkUrl } from "../../src/solid/view/fills";
import type { NoteLook } from "../../src/solid/view/notes";
import { legacySvgDrawable } from "../../src/core/legacySvg";

const NS = 'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"';
const svg = (inside: string) => `<svg ${NS}>${inside}</svg>`;
const shows = (svgContent: string, artwork?: object) => artworkUrl({ w: 100, h: 100, options: { svgContent, artwork } } as unknown as NoteLook) !== null;
const ART = { v: 1, viewBox: [0, 0, 100, 100], fit: "meet", align: "xMidYMid", tokens: {} };
/** Ten times ten times ten ...: `deep` steps. */
const bomb = (deep: number, last: string, use: (id: string) => string) => svg(`<defs><g id="a0">${last}</g>${Array.from({ length: deep }, (_, i) => `<g id="a${i + 1}">${use(`a${i}`).repeat(10)}</g>`).join("")}</defs>${use(`a${deep}`)}`);

describe("an icon", () => {
  const ICONS: Record<string, string> = {
    "with a part used twice": svg('<defs><path id="p" d="M0 0H9V9Z"/></defs><use href="#p"/><use href="#p" x="20"/>'),
    "with a symbol": svg('<symbol id="s" viewBox="0 0 9 9"><circle cx="4" cy="4" r="4"/></symbol><use href="#s"/>'),
    "with words": svg('<text x="10" y="20">Ab</text>'),
    "with a sheet that names a clip": svg('<defs><style>.cls-1{fill:#f00;clip-path:url(#c)}</style><clipPath id="c"><rect width="50" height="50"/></clipPath></defs><path class="cls-1" d="M0 0H90V90Z"/>'),
  };
  for (const [name, markup] of Object.entries(ICONS)) it(`${name} is shown, as on the canvas`, () => expect([shows(markup), legacySvgDrawable(markup)]).toEqual([true, true]));

  const HEAVY: Record<string, string> = {
    "a part used ten times in one that is, and so on": bomb(6, '<path d="M0 0H9V9Z"/>', (id) => `<use href="#${id}"/>`),
    "the same by a style": svg(`<defs>${Array.from({ length: 7 }, (_, i) => `<mask id="m${i}">${`<rect width="9" height="9"${i ? ` style="mask:url(#m${i - 1})"` : ""}/>`.repeat(10)}</mask>`).join("")}</defs><rect width="9" height="9" style="mask:url(#m6)"/>`),
    "the same by a sheet": svg(`<style>${Array.from({ length: 7 }, (_, i) => `.c${i}{mask:url(#m${i})}`).join("")}</style><defs>${Array.from({ length: 7 }, (_, i) => `<mask id="m${i}">${`<rect width="9" height="9"${i ? ` class="c${i - 1}"` : ""}/>`.repeat(10)}</mask>`).join("")}</defs><rect width="9" height="9" class="c6"/>`),
  };
  for (const [name, markup] of Object.entries(HEAVY)) it(`that draws too much is not: ${name}`, () => expect([shows(markup), legacySvgDrawable(markup)]).toEqual([false, false]));
});

describe("an artwork note", () => {
  it("is shown when the canvas would draw it, and only then", () => {
    expect(shows(svg('<path d="M0 0H9V9Z" fill="#123456"/>'), ART)).toBe(true);
    expect(shows(svg('<symbol id="s"><path d="M0 0H9V9Z"/></symbol>'), ART)).toBe(false);
    expect(shows(svg('<text x="1" y="9">Ab</text>'), ART)).toBe(false);
  });
});
