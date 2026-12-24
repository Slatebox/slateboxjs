// A text of many lines is written without measuring all of it again for each line (core/svgjsIds.ts), and comes out the
// same, byte for byte, as svg.js writes it.
import { afterEach, expect, it, vi } from "vitest";
import { SVG, Text } from "@svgdotjs/svg.js";
import { scopeSvgjsIds } from "../../src/core/svgjsIds";

const measured = vi.spyOn((Text as any).prototype, "bbox").mockImplementation(() => ({ x: 7, y: 3, width: 10, height: 10, cx: 12, cy: 8 }));
const WORDS = ["one", "one\ntwo\n\nfour\n", "", "\n\n", Array.from({ length: 300 }, (_, i) => `line ${i}`).join("\n")];

function drawn(words: string): string {
  const host = document.body.appendChild(document.createElement("div"));
  const text: any = (SVG().addTo(host) as any).text(words).font({ size: 14 }).attr({ x: 20, y: 30 });
  text.text(`${words}!`);
  // Written by a function, and by svg.js's own hands with its placing off.
  text.text((add: any) => { add.tspan("a").newLine(); add.tspan("b").newLine().fill("#f00"); });
  const built = host.innerHTML;
  text.rebuild(false).text(words);
  const { innerHTML } = host;
  host.remove();
  return (built + innerHTML).replace(/Svgjs\w+/g, "id");
}

afterEach(() => measured.mockClear());

it("is written as svg.js writes it, and measured only when svg.js does not place its lines", () => {
  const before = WORDS.map(drawn);
  expect(measured.mock.calls.length).toBeGreaterThan(900);
  scopeSvgjsIds();
  expect(WORDS.map(drawn)).toEqual(before);
  measured.mockClear();
  const host = document.body.appendChild(document.createElement("div"));
  const text: any = (SVG().addTo(host) as any).text(WORDS[4]);
  expect(measured).not.toHaveBeenCalled();
  // Asked for its place afterwards, it still measures.
  expect(text.x()).toBe(7);
  host.remove();
});
