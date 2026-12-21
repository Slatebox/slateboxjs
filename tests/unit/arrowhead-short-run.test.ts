import { describe, it, expect } from "vitest";
import { slateLineLayout } from "../../src/core/slateLines";

// Where a line's last run is shorter than its arrowhead (a thick line, notes close together), the line was stopped back
// past its own corner, and the arrowhead then pointed away from its note (2026-12-21).

const seeded = (s: number) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
const note = (id: string, xPos: number, yPos: number, width = 120, height = 60) => ({
  options: { id, xPos, yPos, width, height, vectorPath: "rectangle" }, relationships: { associations: [] as any[] },
});
const line = (more = {}) => ({ id: "l", parentId: "a", childId: "b", lineType: "orthogonal", lineWidth: 8, showParentArrow: true, showChildArrow: true, ...more });
const apart = (a: any, b: any, by: number) => a.xPos >= b.xPos + b.width + by || b.xPos >= a.xPos + a.width + by || a.yPos >= b.yPos + b.height + by || b.yPos >= a.yPos + a.height + by;
/** Whether an arrowhead, from its base on to its tip, comes to its note rather than going away from it. */
const into = (arrow: any, o: any) => {
  const far = (k: number) => {
    const [x, y] = [arrow.tip[0] - Math.cos(arrow.angle) * k, arrow.tip[1] - Math.sin(arrow.angle) * k];
    return Math.hypot(Math.max(o.xPos - x, 0, x - o.xPos - o.width), Math.max(o.yPos - y, 0, y - o.yPos - o.height));
  };
  const way = Array.from({ length: 41 }, (_, k) => far((arrow.size * (40 - k)) / 40)); // base to tip
  return Math.min(...way) < 1 && way[0] >= Math.min(...way);
};

describe("an arrowhead longer than its line's last run", () => {
  it("points at its note at both ends, on thick lines and between notes close together", () => {
    const away: string[] = [];
    let looked = 0;
    for (let k = 0; k < 3000; k++) {
      const r = seeded(k + 1);
      const span = k % 2 ? 900 : 260;
      const [a, b] = ["a", "b"].map((id) => note(id, Math.round(r() * span), Math.round(r() * span), 80 + Math.round(r() * 120), 40 + Math.round(r() * 80)));
      if (!apart(a.options, b.options, 8)) continue;
      a.relationships.associations.push(line({ lineWidth: [1, 3, 8][k % 3], lineType: ["orthogonal", "orthogonal", "orthogonal", "straight", "curved"][k % 5], lineCurveType: k % 7 ? "cubic" : "quadratic" }));
      const [drawn] = slateLineLayout({ nodes: [a, b] }).lines;
      looked += 1;
      if (!into(drawn.arrowStart, a.options)) away.push(`${k} start`);
      if (!into(drawn.arrowEnd, b.options)) away.push(`${k} end`);
    }
    expect(looked).toBeGreaterThan(1500);
    expect(away).toEqual([]);
  });

  it("leaves a line with room for its arrowhead as it was: its tip on the note's edge", () => {
    const a = note("a", 0, 0);
    a.relationships.associations.push(line());
    const [drawn] = slateLineLayout({ nodes: [a, note("b", 400, 200)] }).lines;
    expect(drawn.arrowStart!.tip[0]).toBeCloseTo(120, 5);
    expect(drawn.arrowEnd!.tip[1]).toBeCloseTo(200, 5);
  });
});
