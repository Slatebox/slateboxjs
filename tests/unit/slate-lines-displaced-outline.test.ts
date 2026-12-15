import { describe, expect, it } from "vitest";
import { lineNotesOf, slateLineLayout } from "../../src/core/slateLines";
import slate from "../fixtures/real-slates/test-overlapping-notes-lines.json";

// TEST /canvas/55d34d54ef (2026-12-15, public slate): its sticky notes carry paths an older writer stored in canvas
// coordinates (around 10000). The canvas moves such a path to its own origin before drawing it (core/vectorPath.ts);
// slateboxjs/lines read it as stored, its numbers were past what parseShapePath takes, so the note was read as a plain
// box: the server's first paint ended 16 of the slate's 20 lines up to 21.9 px from the canvas. The ends below are the
// canvas's (tests/e2e/slate-lines-displaced-outline.spec.ts checks every line against the canvas itself).
const numbers = (d: string) => (d.match(/-?\d+(\.\d+)?(e-?\d+)?/g) || []).map(Number);
const ends = (d: string) => { const n = numbers(d); return [n[0], n[1], n[n.length - 2], n[n.length - 1]]; };

describe("slateboxjs/lines on notes whose stored path sits in canvas coordinates", () => {
  it("reads the outline the canvas draws, not the box", () => {
    const notes = lineNotesOf(slate);
    for (const id of ["category_reneng01", "note_solar001", "category_HYDRO001", "note_HYDRON1"]) expect(notes.find((x) => x.id === id)!.outline, id).not.toBeNull();
    // the outline's box is the drawn path's own bounds: the canvas's nested <svg> viewBox for these notes
    const viewBox: Record<string, [number, number]> = { category_reneng01: [139.313, 69.4747], category_SOLAR001: [90.0068, 69.5819] };
    for (const [id, [w, h]] of Object.entries(viewBox)) {
      const box = notes.find((x) => x.id === id)!.outlineBox!;
      expect(box.width, id).toBeCloseTo(w, 2);
      expect(box.height, id).toBeCloseTo(h, 2);
    }
  });

  it("ends the lines where the canvas ends them", () => {
    const canvas: Record<string, number[]> = {
      "category_reneng01->note_solar001": [2409.07, 269.91, 2365.03, 291.73],
      "category_HYDRO001->note_HYDRON1": [1613.67, 267.97, 1588.95, 253.84],
    };
    const { lines } = slateLineLayout(slate);
    expect(lines.length).toBe(20);
    for (const [id, want] of Object.entries(canvas)) {
      const got = ends(lines.find((l) => l.id === id)!.d);
      expect(Math.hypot(got[0] - want[0], got[1] - want[1]), `${id} start`).toBeLessThanOrEqual(1);
      expect(Math.hypot(got[2] - want[2], got[3] - want[3]), `${id} end`).toBeLessThanOrEqual(1);
    }
  });

  it("leaves the stored slate as it was", () => {
    const before = JSON.stringify(slate);
    slateLineLayout(slate);
    expect(JSON.stringify(slate)).toBe(before);
  });
});
