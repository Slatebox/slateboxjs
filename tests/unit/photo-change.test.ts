// Another picture on a note that is there already: update_nodes changes.photo, the live package it sends, and what a
// screen reader is told. The note's place, size, words, shape and lines stay.
import { describe, expect, it, vi } from "vitest";
import { applyPlanToJSON, readNote, slateOperationPlanSchema, validatePlan } from "../../src/operations";
import { packagesForOperation } from "../../src/core/SlateOperations";
import { Invoker } from "../../src/core/Invoker";
import { Node } from "../../src/core/Node";

const old = { url: "/files/2026/12/01/u_1_a.jpg", width: 400, height: 300, alt: "The old one" };
const photo = { url: "/files/2026/12/21/u_1_b.jpg", width: 900, height: 1600, alt: "The new one" };
const plan = (...operations: any[]) => ({ message: "Changed the picture.", operations });
const change = (value: any) => plan({ kind: "update_nodes", target: { ids: ["p1"] }, changes: { photo: value } });

function slate(extra: Record<string, any> = {}) {
  const made = applyPlanToJSON(
    { _id: "s1", shareId: "share", options: { name: "Demo" }, nodes: [] } as any,
    plan(
      { kind: "add_nodes", count: 1, photo: old, x: 10, y: 20, width: 200, height: 80, ids: ["p1"] },
      { kind: "add_nodes", count: 1, shape: "rectangle", text: "Next", x: 400, y: 20, ids: ["n2"] },
      { kind: "connect_nodes", from: { ids: ["p1"] }, to: { ids: ["n2"] }, ids: ["line"] },
    ),
  ).slate as any;
  Object.assign(made.nodes[0].options, extra);
  return made;
}

describe("update_nodes photo", () => {
  it("changes the picture and keeps the frame, the order and the lines; the old picture's shown part goes", () => {
    const before = slate({ imageCrop: { x: 0.1, y: 0, w: 0.5, h: 1 } });
    const after = applyPlanToJSON(before, change(photo)).slate as any;
    const note = after.nodes[0];
    expect(note.options).toMatchObject({ id: "p1", xPos: 10, yPos: 20, width: 200, height: 80, image: photo.url, imageOrigWidth: 900, imageOrigHeight: 1600, imageFit: "cover", photo });
    expect(note.options.imageCrop).toBeUndefined();
    expect(note.relationships.associations.map((line: any) => line.id)).toEqual(["line"]);
    expect(readNote(note).photo).toEqual(photo);
  });

  it("keeps the shown part when only the words change", () => {
    const crop = { x: 0.1, y: 0, w: 0.5, h: 1 };
    const after = applyPlanToJSON(slate({ imageCrop: crop }), change({ ...old, alt: "A lighthouse" })).slate as any;
    expect(after.nodes[0].options.imageCrop).toEqual(crop);
    expect(readNote(after.nodes[0]).photo).toEqual({ ...old, alt: "A lighthouse" });
  });

  it("null takes the picture off, and a note with words keeps them when it gets one", () => {
    const off = applyPlanToJSON(slate(), change(null)).slate as any;
    expect(off.nodes[0].options.image).toBeUndefined();
    expect(readNote(off.nodes[0]).photo).toBeNull();
    const words = applyPlanToJSON(slate(), plan({ kind: "update_nodes", target: { ids: ["n2"] }, changes: { photo } })).slate as any;
    expect(words.nodes[1].options).toMatchObject({ text: "Next", image: photo.url, imageFit: "cover" });
  });

  it("refuses what add_nodes photo refuses, and stays out of the described contract", () => {
    expect(validatePlan(change(photo)).valid).toBe(true);
    expect(validatePlan(change({ url: "javascript:alert(1)", width: 1, height: 1 })).errors.join(" ")).toMatch(/photo url must be an https address/);
    expect(validatePlan(change("x")).valid).toBe(false);
    expect(slateOperationPlanSchema().properties.operations.items.properties.changes.properties.photo).toBeUndefined();
  });

  it("goes to the room as one picture package, which draws the same note", () => {
    const before = slate({ imageCrop: { x: 0, y: 0, w: 0.5, h: 1 } });
    const operation = change(photo).operations[0];
    const after = applyPlanToJSON(before, change(photo)).slate as any;
    const packages = packagesForOperation(operation as any, before, after);
    expect(packages).toEqual([{ type: "onNodeImageChanged", data: { id: "p1", img: photo.url, w: 900, h: 1600, alt: "The new one" } }]);
    const options = before.nodes[0].options;
    const node = { options, images: { set: vi.fn((url: string) => { options.image = url; }), clear: vi.fn() }, label: vi.fn() };
    new Invoker({ nodes: { one: () => node } } as any).onNodeImageChanged(packages[0]);
    expect(options.photo).toEqual(photo);
    expect(options.imageCrop).toBeUndefined();
    expect(node.images.set).toHaveBeenCalledWith(photo.url, 900, 1600);
    expect(node.label).toHaveBeenCalled();
    // A picture with no words of its own (a searched one, from the style bar) does not keep the last photo's.
    new Invoker({ nodes: { one: () => node } } as any).onNodeImageChanged({ data: { id: "p1", img: "https://x.example/y.png", w: 5, h: 5 } } as any);
    expect(options.photo).toBeUndefined();
  });

  it("a photo note is named by its words, else by what its photo shows", () => {
    const label = (options: any) => {
      const setAttribute = vi.fn();
      Node.prototype.label.call({ options, svgGroup: { node: { setAttribute } } } as any);
      return setAttribute.mock.calls[0][1];
    };
    expect(label({ text: "Hello", photo })).toBe("Hello");
    expect(label({ text: "", photo })).toBe("The new one");
    expect(label({ text: "" })).toBe("Unnamed node");
  });
});
