// A plan is one step of the undo history whichever way it is drawn: an edit sent from this canvas, or a Keep the server
// already holds. A plan that takes notes away and makes them again was recorded half-drawn, and one Undo stopped there.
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

const note = (id: string, x: number, to: string[] = []) => ({
  options: { id, text: "w " + id, shape: "rectangle", vectorPath: "rectangle", xPos: x, yPos: 10, width: 120, height: 60, backgroundColor: "#ffffff" },
  relationships: { associations: to.map((c) => ({ id: id + "-" + c, parentId: id, childId: c, lineColor: "#333333", lineWidth: 2 })) },
});
// a note of someone else's first, then a page as an infographic compiles it: frame, card, then badge/icon pairs, subtitle last
const IDS = ["other", "frame", "card", "badge-0", "iconbg-0", "badge-1", "iconbg-1", "subtitle"];
const start = () => ({ options: { id: "s", name: "S" }, shareId: "x", nodes: IDS.map((id, i) => note(id, 10 + 130 * i, id === "badge-0" ? ["badge-1"] : [])) });
// laid out again: the page's notes gone, made again in their compiled order, the page's paper sent back, its line again
const relayout = {
  message: "Laid out again.",
  operations: [
    { kind: "delete_nodes", target: { ids: IDS.slice(1) } },
    ...IDS.slice(1).map((id, i) => ({ kind: "add_nodes", count: 1, ids: [id], shape: "rectangle", text: "again " + id, x: 10 + 130 * (i + 1), y: 200, width: 120, height: 60 })),
    { kind: "update_nodes", target: { ids: ["frame", "card"] }, changes: { order: "back" } },
    { kind: "connect_nodes", from: { ids: ["badge-0"] }, to: { ids: ["badge-1"] }, ids: ["badge-0--to-1"] },
  ],
} as any;

const settle = (ms = 60) => new Promise((r) => setTimeout(r, ms));
const look = (s: any, el: Element) => ({
  list: s.nodes.allNodes.map((n: any) => n.options.id),
  drawn: [...el.querySelectorAll("[data-node-id]")].map((g) => g.getAttribute("data-node-id")).filter((id, i, all) => all.indexOf(id) === i),
  saved: JSON.parse(s.exportJSON()).nodes.map((n: any) => [n.options.id, n.options.text, n.options.xPos, n.options.yPos, n.relationships.associations.map((a: any) => a.childId)]),
});
const open = async () => {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const s: any = new Slate(el as any, { id: "s" } as any);
  s.collab = s.collab ?? new Collab(s);
  await s.loadJSON(JSON.stringify(start()), false, true);
  await settle();
  s.undoRedo.clear();
  s.undoRedo.snap(true);
  return { s, el };
};
const go = async (s: any, way: "undo" | "redo") => { s.undoRedo[way](); await s.undoRedo.whenRestored(); await settle(1200); };

it.each([["sent from this canvas", {}], ["a Keep the server holds", { as: "own", replay: true, send: false }]] as [string, any][])(
  "%s: one undo gives back the notes, their order, places and lines; one redo gives the plan again", { timeout: 30000 }, async (_way, how) => {
    const { s, el } = await open();
    const before = look(s, el);
    expect(before.list).toEqual(IDS);
    await applySlateOperations(s, relayout, how).applied;
    await settle(1200);
    const kept = look(s, el);
    expect(kept.list).toHaveLength(IDS.length);
    await go(s, "undo");
    expect(look(s, el)).toEqual(before);
    await go(s, "redo");
    expect(look(s, el)).toEqual(kept);
  });

it("a change by hand just before a plan stays a step of its own, and a plan that changes nothing is none", { timeout: 30000 }, async () => {
  const { s, el } = await open();
  s.nodes.one("other").setText("By hand");
  s.broadcast("onNodeTextChanged", { id: "other", text: "By hand" });
  await applySlateOperations(s, relayout, {}).applied;
  await settle(1200);
  // (the two notes are joined already)
  await applySlateOperations(s, { message: "Nothing.", operations: [relayout.operations.at(-1)] } as any, {}).applied;
  await settle(1200);
  await go(s, "undo");
  const { list, saved } = look(s, el);
  expect(list).toEqual(IDS);
  expect(saved[0][1]).toBe("By hand");
  await go(s, "undo");
  expect(look(s, el).saved[0][1]).toBe("w other");
});
