// Edges E10 (2026-12-14): a note can hold both the live x/y and the stored v1 xPos/yPos. The canvas draws x/y
// (compat.ts v1NodeToV2) and the lines read x first (slateLines.ts), but the ink origin, the agents' ghost notes,
// the `x`/`y` keys and collab moves read xPos first, so on such a note they sat apart from where its lines attach.
// Every reader now goes through one helper, notePos (x first), from the compat layer and slateboxjs/operations.
import { describe, expect, it, vi } from "vitest";
import { notePos } from "../../src/core/notePos";
import * as compat from "../../src/core/compat";
import * as operations from "../../src/operations";
import { NODE_KEYS } from "../../src/operations/keys/node";
import { readInk } from "../../src/operations/ink";
import { storedNote } from "../../src/core/AgentSuggestions";
import { lineNotesOf } from "../../src/core/slateLines";
import { NodesManager } from "../../src/core/NodesManager";

const BOTH = { x: 500, y: 300, xPos: 10, yPos: 20 };

describe("notePos", () => {
  it("reads x/y first, then the v1 xPos/yPos", () => {
    expect(notePos(BOTH)).toEqual({ x: 500, y: 300 });
    expect(notePos({ xPos: 10, yPos: 20 })).toEqual({ x: 10, y: 20 });
    expect(notePos({ x: 0, y: 0, xPos: 10, yPos: 20 })).toEqual({ x: 0, y: 0 });
    expect(notePos({ x: null, y: undefined, xPos: 10, yPos: 20 })).toEqual({ x: 10, y: 20 });
    expect(notePos({ x: "12", yPos: "7" })).toEqual({ x: 12, y: 7 });
  });

  it("a missing place reads as NaN (so a reader can skip it), or as the fallback given", () => {
    expect(notePos({})).toEqual({ x: NaN, y: NaN });
    expect(notePos(null)).toEqual({ x: NaN, y: NaN });
    expect(notePos({ x: "left" }, 0)).toEqual({ x: 0, y: 0 });
    expect(notePos(undefined, 5)).toEqual({ x: 5, y: 5 });
  });

  it("is the one helper the compat layer and slateboxjs/operations export (the app reads it there)", () => {
    expect(compat.notePos).toBe(notePos);
    expect(operations.notePos).toBe(notePos);
  });
});

describe("every engine reader puts a note that holds both where the canvas draws it", () => {
  it("the x and y keys read x/y first; writing one clears the other key", () => {
    const xKey: any = (NODE_KEYS as any).x;
    const yKey: any = (NODE_KEYS as any).y;
    expect(xKey.read({ ...BOTH })).toBe(500);
    expect(yKey.read({ ...BOTH })).toBe(300);
    expect(xKey.read({ xPos: 10 })).toBe(10);
    expect(xKey.read({})).toBe(0);
    const options: any = { ...BOTH };
    xKey.store(options, 42);
    yKey.store(options, 43);
    expect(options).toEqual({ xPos: 42, yPos: 43 });
    expect(notePos(options)).toEqual({ x: 42, y: 43 });
  });

  it("an ink stroke is drawn from the note's x/y", () => {
    const ink = { tool: "pen", color: "#000", size: 4, w: 100, h: 100, points: [0, 0, 0.5, 10, 10, 0.5] };
    const options = { ...BOTH, width: 100, height: 100, ink, shape: "ink", vectorPath: "M0 0", isInk: true };
    const read = readInk(options as any);
    expect(read, "the fixture is an ink note").not.toBeNull();
    expect(read!.points[0].slice(0, 2)).toEqual([500, 300]);
    expect(read!.points[1].slice(0, 2)).toEqual([510, 310]);
  });

  it("an agent's ghost note stands at the note's x/y, with no stale xPos left on it", () => {
    const ghost = storedNote({ id: "n", ...BOTH, width: 100, height: 40 });
    expect([ghost.x, ghost.y]).toEqual([500, 300]);
    expect("xPos" in ghost || "yPos" in ghost).toBe(false);
    expect(storedNote({ id: "n", xPos: 10, yPos: 20 })).toMatchObject({ x: 10, y: 20 });
  });

  it("the lines read the same place (slateboxjs/lines)", () => {
    const [note] = lineNotesOf({ nodes: [{ options: { id: "n", ...BOTH, width: 100, height: 40 } }] });
    expect([note.x, note.y]).toEqual([500, 300]);
  });

  it("a collab move package moves the note to its x/y, and one with no place leaves it where it is", () => {
    const position = vi.fn();
    const manager = new NodesManager({} as any);
    (manager as any).one = (id: string) => (id === "n" ? { id, options: {}, position } : null);
    manager.moveNodes({ data: { dur: 0, nodeOptions: [{ id: "n", ...BOTH }] } });
    expect(position).toHaveBeenCalledTimes(1);
    expect(position.mock.calls[0].slice(0, 2)).toEqual([500, 300]);
    manager.moveNodes({ data: { dur: 0, nodeOptions: [{ id: "n", xPos: 7, yPos: 8 }] } });
    expect(position.mock.calls[1].slice(0, 2)).toEqual([7, 8]);
    manager.moveNodes({ data: { dur: 0, nodeOptions: [{ id: "n", groupId: "g" }] } });
    expect(position).toHaveBeenCalledTimes(2);
  });
});
