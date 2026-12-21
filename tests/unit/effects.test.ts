// Transient effects on a note (core/effects, Slate.effect): drawn inside the note group, gone on their own, still for
// someone who asks for less motion, nothing for a note without an SVG group (the legacy shape).
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { playNodeEffect, EFFECT_ATTR } from "../../src/core/effects";

const SVG = "http://www.w3.org/2000/svg";
function note(w = 120, h = 60) {
  const svg = document.createElementNS(SVG, "svg");
  const g = document.createElementNS(SVG, "g");
  svg.appendChild(g);
  document.body.appendChild(svg);
  return { svgGroup: { node: g }, options: { width: w, height: h } };
}
const effects = (n: any) => n.svgGroup.node.querySelectorAll(`[${EFFECT_ATTR}]`);
let reduced = false;

beforeEach(() => {
  vi.useFakeTimers();
  reduced = false;
  (window as any).matchMedia = (q: string) => ({ matches: reduced && /reduce/.test(q), media: q, addEventListener() {}, removeEventListener() {} });
});
afterEach(() => { vi.useRealTimers(); document.body.innerHTML = ""; });

describe("playNodeEffect", () => {
  it("draws a ripple over the note, in its local frame, and takes it away on its own", () => {
    const n = note();
    expect(playNodeEffect(n, "ripple")).toBe(true);
    const rect = effects(n)[0] as SVGRectElement;
    expect(rect.getAttribute("width")).toBe("120");
    expect(rect.getAttribute("height")).toBe("60");
    expect(rect.getAttribute("pointer-events")).toBe("none");
    vi.advanceTimersByTime(700);
    expect(effects(n).length).toBe(0);
  });

  it("a glow takes the color given", () => {
    const n = note();
    playNodeEffect(n, "glow", { color: "#00ff00" });
    expect((effects(n)[0] as Element).getAttribute("stroke")).toBe("#00ff00");
  });

  it("draws in its own color when the one given is not one plain color", () => {
    const own = note(), plain = note();
    playNodeEffect(own, "glow");
    playNodeEffect(plain, "glow", { color: "rgb(1, 2, 3)" });
    expect((effects(plain)[0] as Element).getAttribute("stroke")).toBe("rgb(1, 2, 3)");
    for (const color of ["url(//elsewhere.example/x#a)", "\\75rl(x)", "image-set(\"x\")", { a: 1 } as any, 'rgb(url(x))']) {
      const n = note();
      playNodeEffect(n, "glow", { color });
      expect((effects(n)[0] as Element).getAttribute("stroke"), String(color)).toBe((effects(own)[0] as Element).getAttribute("stroke"));
    }
  });

  it("with less motion asked for: a still outline for a moment, and no shake", () => {
    reduced = true;
    const n = note();
    const animate = vi.fn();
    (n.svgGroup.node as any).animate = animate;
    expect(playNodeEffect(n, "shake")).toBe(false);
    expect(animate).not.toHaveBeenCalled();
    expect(playNodeEffect(n, "glow")).toBe(true);
    expect((effects(n)[0] as Element).getAttribute("fill-opacity")).toBe("0");
    vi.advanceTimersByTime(1000);
    expect(effects(n).length).toBe(0);
  });

  it("a shake moves the group with the individual translate property, never its transform", () => {
    const n = note();
    const animate = vi.fn(() => ({}));
    (n.svgGroup.node as any).animate = animate;
    expect(playNodeEffect(n, "shake")).toBe(true);
    const frames = (animate.mock.calls[0] as any)[0] as Array<Record<string, string>>;
    expect(frames.every((f) => "translate" in f && !("transform" in f))).toBe(true);
  });

  it("nothing for the legacy shape, a note without a size, or an unknown effect", () => {
    expect(playNodeEffect({ options: { width: 10, height: 10 } } as any, "ripple")).toBe(false);
    expect(playNodeEffect(null, "ripple")).toBe(false);
    expect(playNodeEffect(note(0, 0), "ripple")).toBe(false);
    expect(playNodeEffect(note(), "boom" as any)).toBe(false);
  });
});

describe("Slate.effect fetches core/effects on first use", () => {
  it("answers at once for a drawable note and plays once the module arrives; nothing for one that cannot show it", async () => {
    const { Slate } = await import("../../src/core/Slate");
    const n = note();
    const fake: any = { nodes: { one: (id: string) => (id === "a" ? n : null) } };
    expect(Slate.prototype.effect.call(fake, "a", "ripple")).toBe(true);
    expect(Slate.prototype.effect.call(fake, "missing", "ripple")).toBe(false);
    expect(Slate.prototype.effect.call(fake, "a", "boom" as any)).toBe(false);
    await Slate.prototype.preloadEffects.call(fake);
    await Promise.resolve(); await Promise.resolve();
    expect(effects(n).length).toBeGreaterThan(0);
    // once loaded, it answers from the module itself
    expect(Slate.prototype.effect.call(fake, "a", "glow")).toBe(true);
  });
});
