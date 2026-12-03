// The canvas entry's stand-in for Paint.ts (src/core/paintLazy.ts): a plain note never fetches the paint code; a
// painted one is painted once the code lands; nothing is removed before anything was painted.
import { describe, expect, it, vi, beforeEach } from "vitest";

const calls: string[] = [];
vi.mock("../../src/core/Paint", () => ({
  refreshNotePaint: (n: any) => calls.push(`refresh:${n.id}`),
  removeNotePaint: (n: any) => calls.push(`remove:${n.id}`),
  resizeNotePaint: (n: any) => calls.push(`resize:${n.id}`),
  paintGradientFill: (n: any) => (calls.push(`fill:${n.id}`), true),
  paintShapeFilter: (n: any) => calls.push(`filter:${n.id}`),
  applyPaintPackage: () => calls.push("package"),
  paintBackdrop: () => calls.push("backdrop"),
}));

beforeEach(() => {
  calls.length = 0;
  vi.resetModules();
});
const flush = () => new Promise((r) => setTimeout(r, 0));

describe("paintLazy", () => {
  it("a plain note asks for nothing; removing before any paint does nothing", async () => {
    const lazy = await import("../../src/core/paintLazy");
    lazy.refreshNotePaint({ id: "a", options: { backgroundColor: "#fff" } });
    lazy.resizeNotePaint({ id: "a", options: {} });
    lazy.removeNotePaint({ id: "a", options: {} });
    lazy.paintBackdrop({}, []);
    await flush();
    expect(calls).toEqual([]);
  });
  it("a gradient note takes its plain fill now and is painted when the code lands, then directly", async () => {
    const lazy = await import("../../src/core/paintLazy");
    const note = { id: "g", options: { fillGradient: { stops: [] } } };
    expect(lazy.paintGradientFill(note)).toBe(false);
    await flush();
    expect(calls).toEqual(["refresh:g"]);
    expect(lazy.paintGradientFill(note)).toBe(true);
    lazy.removeNotePaint(note);
    expect(calls).toEqual(["refresh:g", "fill:g", "remove:g"]);
  });
  it("text contrast reads the plain fill without the paint code", async () => {
    const lazy = await import("../../src/core/paintLazy");
    expect(lazy.contrastColorOf({ backgroundColor: "#123456" })).toBe("#123456");
    expect(lazy.asksForPaint({ elevation: "e0" })).toBe(false);
    expect(lazy.asksForPaint({ glow: { color: "#fff" } })).toBe(true);
  });
});
