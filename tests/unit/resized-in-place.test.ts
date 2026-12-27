// A note given another size and place in one edit (a photo put in a circle) stands there at once. Its size used to change
// at its old corner and its place slid after it, so for a third of a second the page showed a place that was stored nowhere.
import { it, expect, vi, beforeEach } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { Collab } from "../../src/core/Collab";
import { applySlateOperations } from "../../src/core/SlateOperations";

beforeEach(() => {
  for (const k of ["log", "warn", "error"] as const) vi.spyOn(console, k).mockImplementation(() => {});
  (window as any).Element.prototype.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});

const ARCH = { name: "Arch", d: "M0 500V200A200 200 0 0 1 400 200V500Z" };
const photo = (more = {}) => ({ options: { id: "photo", text: "", shape: "rectangle", vectorPath: "rectangle", xPos: 216, yPos: 432, width: 650, height: 500, backgroundColor: "#ffffff", ...more }, relationships: { associations: [] } });
const open = async (more = {}) => {
  const el = document.body.appendChild(document.createElement("div"));
  const s: any = new Slate(el as any, { id: "s" } as any);
  s.collab = s.collab ?? new Collab(s);
  await s.loadJSON(JSON.stringify({ options: { id: "s", name: "S" }, shareId: "x", nodes: [photo(more)] }), false, true);
  await new Promise((r) => setTimeout(r, 60));
  const sent: any[] = [];
  vi.spyOn(s.collab, "send").mockImplementation((packages: any) => { sent.push(...[packages].flat()); });
  const place = () => { const { x, y, width, height } = s.nodes.one("photo").options; return { x, y, width, height }; };
  /** The places the page shows, frame by frame, until a move would have ended. */
  const watch = async () => { const seen: any[] = []; for (let i = 0; i < 25; i++) { seen.push(place()); await new Promise((r) => setTimeout(r, 20)); } return seen; };
  const change = (changes: any) => applySlateOperations(s, { message: "The photo is changed.", operations: [{ kind: "update_nodes", target: { ids: ["photo"] }, changes }] } as any).applied;
  const stored = () => { const o = JSON.parse(s.exportJSON()).nodes[0].options; return { x: o.xPos, y: o.yPos, width: o.width, height: o.height }; };
  return { s, sent, place, watch, change, stored };
};

it.each([
  ["a circle", { x: 291, y: 432, width: 500, height: 500, shape: "circle" }, {}],
  ["a circle lower than it was", { x: 346, y: 481, width: 390, height: 390, shape: "circle" }, { xPos: 346, width: 390, height: 488 }],
  ["an arch", { x: 341, y: 432, width: 400, height: 500, shape: ARCH }, {}],
  ["a circle, in a frame that is turned", { x: 291, y: 432, width: 500, height: 500, shape: "circle" }, { rotate: { rotationAngle: 20 } }],
] as [string, any, any][])("%s: the page shows the stored place from the first moment, and tells everyone the same", async (_name, box, was) => {
  const { sent, watch, change, stored } = await open(was);
  await change(box);
  const { x, y, width, height } = box, there = { x, y, width, height };
  expect(stored()).toEqual(there);
  for (const seen of await watch()) expect(seen).toEqual(there);
  expect(sent.find(({ type }) => type === "onNodesMove").data).toEqual({ dur: 0, nodes: [{ id: "photo", x, y }] });
});

it("a note that only moves still glides there, also when the edit repeats the size it has", async () => {
  for (const size of [{}, { width: 650, height: 500 }]) {
    const { watch, change, sent } = await open();
    await change({ x: 900, y: 432, ...size });
    const seen = (await watch()).map(({ x }) => x);
    expect(seen.some((x) => x > 220 && x < 890)).toBe(true);
    expect(seen.at(-1)).toBe(900);
    expect(sent.find(({ type }) => type === "onNodesMove").data.dur).toBe(350);
  }
});
