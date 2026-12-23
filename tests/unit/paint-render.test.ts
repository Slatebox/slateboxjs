// Paint rendering (E1, E2; docs/infographics-engine-contract.md §2.3, §2.4): gradients, elevation,
// glow and the effects are real defs in the canvas <defs> (so the export's clone carries them), a
// note's defs leave with it, and the slate background gains stops, grain and glows.
import { describe, expect, it, vi, beforeEach } from "vitest";
import { SVG } from "@svgdotjs/svg.js";
import {
  applyPaintPackage,
  paintBackdrop,
  refreshNotePaint,
  removeNotePaint,
  resizeNotePaint,
  writeGradient,
} from "../../src/core/Paint";
import { Filters } from "../../src/core/Filters";
import { Invoker } from "../../src/core/Invoker";
import { containerBackground, grainLayer } from "../../src/core/containerBackground";
import { exportSVG } from "../../src/core/Export";
import { ELEVATION_LAYERS } from "../../src/operations/infographic";
import { applyPlanToJSON, readSlate, validatePlan } from "../../src/operations";
import { backgroundOf, checkBackground } from "../../src/operations/keys/slate";
import { packagesForOperation } from "../../src/core/SlateOperations";

beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
});

const gradient = { type: "linear" as const, angle: 90, stops: [{ offset: 0, color: "#0ea5e9" }, { offset: 1, color: "#1e3a8a", opacity: 0.8 }] };

/** A note as Paint sees it: its slate's canvas, its shape and options. */
function fakeNote(canvas: any, id: string, options: Record<string, any> = {}) {
  const group = canvas.group().attr("data-node-id", id);
  const rect = group.rect(200, 120).fill(options.backgroundColor ?? "#ffffff");
  // The text as Paint uses it (font); jsdom cannot measure a real svg.js text.
  const text = { font: vi.fn() };
  const node: any = {
    id,
    slate: { canvas },
    svgGroup: group,
    backgroundRect: rect,
    textElement: text,
    options: { width: 200, height: 120, backgroundColor: "#ffffff", fontColor: "#000000", ...options },
    applyShapeFill: vi.fn((el: any, color: string) => el.fill(color)),
  };
  node.filters = new Filters(node);
  return node;
}

function canvas() {
  const host = document.createElement("div");
  document.body.appendChild(host);
  return SVG().addTo(host).size(800, 600);
}

describe("note gradients", () => {
  it("draws a linear gradient with its angle, stops and opacity as sb-g-<id>", () => {
    const c = canvas();
    const node = fakeNote(c, "n1", { fillGradient: gradient });
    refreshNotePaint(node);
    const el = c.node.querySelector("#sb-g-n1")!;
    expect(el.tagName).toBe("linearGradient");
    expect(el.parentElement!.tagName).toBe("defs");
    expect(el.getAttribute("gradientUnits")).toBe("objectBoundingBox");
    expect([el.getAttribute("x1"), el.getAttribute("y1"), el.getAttribute("x2"), el.getAttribute("y2")]).toEqual(["0.5", "0", "0.5", "1"]);
    const stops = Array.from(el.querySelectorAll("stop")).map((s) => [s.getAttribute("offset"), s.getAttribute("stop-color"), s.getAttribute("stop-opacity")]);
    expect(stops).toEqual([["0", "#0ea5e9", null], ["1", "#1e3a8a", "0.8"]]);
    expect(node.backgroundRect.attr("fill")).toBe("url(#sb-g-n1)");
  });

  it("draws a radial gradient at its center and radius", () => {
    const c = canvas();
    const node = fakeNote(c, "n2", { fillGradient: { type: "radial", center: { x: 0.3, y: 0.2 }, radius: 0.9, stops: gradient.stops } });
    refreshNotePaint(node);
    const el = c.node.querySelector("#sb-g-n2")!;
    expect(el.tagName).toBe("radialGradient");
    expect([el.getAttribute("cx"), el.getAttribute("cy"), el.getAttribute("r")]).toEqual(["0.3", "0.2", "0.9"]);
  });

  it("a cleared gradient goes back to the plain color and leaves no def", () => {
    const c = canvas();
    const node = fakeNote(c, "n3", { fillGradient: gradient, backgroundColor: "#336699" });
    refreshNotePaint(node);
    delete node.options.fillGradient;
    refreshNotePaint(node);
    expect(c.node.querySelector("#sb-g-n3")).toBeNull();
    expect(node.applyShapeFill).toHaveBeenCalledWith(node.backgroundRect, "#336699");
    expect(node.backgroundRect.attr("fill")).toBe("#336699");
  });

  it("text on a dark gradient turns white (the gradient's mean color decides)", () => {
    const c = canvas();
    const node = fakeNote(c, "n4", { fillGradient: { type: "linear", stops: [{ offset: 0, color: "#0b1220" }, { offset: 1, color: "#1e3a8a" }] } });
    refreshNotePaint(node);
    expect(node.options.fontColor).toBe("#ffffff");
    // A chosen text color is kept.
    const kept = fakeNote(c, "n5", { fontColor: "#facc15", fillGradient: { type: "linear", stops: [{ offset: 0, color: "#0b1220" }, { offset: 1, color: "#1e3a8a" }] } });
    refreshNotePaint(kept);
    expect(kept.options.fontColor).toBe("#facc15");
  });

  it("rewrites a gradient in place (one def per note, never a pile)", () => {
    const c = canvas();
    const defs = c.defs().node as Element;
    writeGradient(defs, "sb-g-x", gradient);
    writeGradient(defs, "sb-g-x", { ...gradient, angle: 0 });
    expect(defs.querySelectorAll('[id="sb-g-x"]').length).toBe(1);
    expect(defs.querySelector("#sb-g-x")!.getAttribute("x2")).toBe("1");
  });
});

describe("elevation and glow", () => {
  it("a note without paint adds no <defs> to the canvas", () => {
    const c = canvas();
    const n = fakeNote(c, "plain");
    refreshNotePaint(n);
    removeNotePaint(n);
    paintBackdrop(c, []);
    expect(c.node.querySelector("defs")).toBeNull();
  });

  it("each elevated note has its own filter: the two layers of ELEVATION_LAYERS, measured in its box", () => {
    const c = canvas();
    const a = fakeNote(c, "a", { elevation: "e2" });
    const b = fakeNote(c, "b", { elevation: "e2", width: 400, height: 60 });
    refreshNotePaint(a);
    refreshNotePaint(b);
    expect(Array.from(c.node.querySelectorAll('filter[id^="sb-elev-"]')).map((f) => f.id).sort()).toEqual(["sb-elev-a", "sb-elev-b"]);
    const filter = c.node.querySelector("#sb-elev-a")!;
    expect(filter.getAttribute("primitiveUnits")).toBe("objectBoundingBox");
    // Shares of a 200 x 120 box: blur and offset in canvas units come out as ELEVATION_LAYERS says.
    const blurs = Array.from(filter.querySelectorAll("feGaussianBlur")).map((n) => n.getAttribute("stdDeviation")!.split(" ").map(Number));
    const expected = ELEVATION_LAYERS.e2.map((l) => [l.blur / 200, l.blur / 120]);
    blurs.forEach(([x, y], i) => {
      expect(x).toBeCloseTo(expected[i][0], 4);
      expect(y).toBeCloseTo(expected[i][1], 4);
    });
    const offsets = Array.from(filter.querySelectorAll("feOffset")).map((n) => Number(n.getAttribute("dy")) * 120).sort((x, y) => x - y);
    expect(offsets.map((n) => Math.round(n))).toEqual(ELEVATION_LAYERS.e2.map((l) => l.dy).sort((x, y) => x - y));
    const floods = Array.from(filter.querySelectorAll("feFlood")).map((n) => n.getAttribute("flood-color"));
    expect(floods.every((color) => color === "#0b1220")).toBe(true);
    // The source is drawn once, over the shadows.
    const merge = Array.from(filter.querySelectorAll("feMergeNode")).map((n) => n.getAttribute("in"));
    expect(merge[merge.length - 1]).toBe("SourceGraphic");
    expect(merge.filter((i) => i === "SourceGraphic").length).toBe(1);
    expect(a.backgroundRect.attr("filter")).toBe("url(#sb-elev-a)");
    // The region leaves room for the wide layer: 2.5 x 12 + 8 = 38 units below a 120-tall box.
    expect(Number(filter.getAttribute("y")) + Number(filter.getAttribute("height"))).toBeGreaterThanOrEqual(1 + 38 / 120);
    // A thin note's region is measured in its own box.
    const thin = c.node.querySelector("#sb-elev-b")!;
    expect(Number(thin.getAttribute("y")) + Number(thin.getAttribute("height"))).toBeGreaterThanOrEqual(1 + 38 / 60);
  });

  it("a resize rewrites the shadow for the new box", () => {
    const c = canvas();
    const n = fakeNote(c, "r", { elevation: "e4" });
    refreshNotePaint(n);
    const before = c.node.querySelector("#sb-elev-r feGaussianBlur")!.getAttribute("stdDeviation");
    n.options.width = 400;
    resizeNotePaint(n);
    const after = c.node.querySelector("#sb-elev-r feGaussianBlur")!.getAttribute("stdDeviation");
    expect(after).not.toBe(before);
    expect(Number(after!.split(" ")[0])).toBeCloseTo(ELEVATION_LAYERS.e4[0].blur / 400, 4);
  });

  it("a shadow color is drawn; e0 is flat and leaves no filter", () => {
    const c = canvas();
    const n = fakeNote(c, "a", { elevation: "e3", shadowColor: "#7c3aed" });
    refreshNotePaint(n);
    expect(n.backgroundRect.attr("filter")).toBe("url(#sb-elev-a)");
    expect(c.node.querySelector("#sb-elev-a feFlood")!.getAttribute("flood-color")).toBe("#7c3aed");
    n.options.elevation = "e0";
    refreshNotePaint(n);
    expect(n.backgroundRect.attr("filter")).toBeUndefined();
    expect(c.node.querySelector("#sb-elev-a")).toBeNull();
  });

  it("a glow is the note's own filter, with its elevation layers under it", () => {
    const c = canvas();
    const n = fakeNote(c, "g1", { glow: { color: "#38bdf8", radius: 20, opacity: 0.6 }, elevation: "e1" });
    refreshNotePaint(n);
    const filter = c.node.querySelector("#sb-glow-g1")!;
    expect(n.backgroundRect.attr("filter")).toBe("url(#sb-glow-g1)");
    const floods = Array.from(filter.querySelectorAll("feFlood")).map((f) => f.getAttribute("flood-color"));
    expect(floods).toContain("#38bdf8");
    expect(floods.filter((f) => f === "#0b1220").length).toBe(2);
    // Region: 2.5 x 20 units on each side of a 200 x 120 note.
    expect(filter.getAttribute("x")).toBe("-0.25");
    expect(filter.getAttribute("y")).toBe("-0.417");
    expect(c.node.querySelector("#sb-elev-g1")).toBeNull();
  });

  it("paint wins over the note's effect on the shape, and the effect comes back when it goes", () => {
    const c = canvas();
    const n = fakeNote(c, "e1", { elevation: "e2", filters: { vect: "dropShadow" } });
    n.filters.apply("dropShadow", "vect");
    refreshNotePaint(n);
    expect(n.backgroundRect.attr("filter")).toBe("url(#sb-elev-e1)");
    // Setting the effect again keeps the elevation.
    n.filters.apply("dropShadow", "vect");
    expect(n.backgroundRect.attr("filter")).toBe("url(#sb-elev-e1)");
    // Taking an effect off (the effect pane's exclusive toggle) keeps the elevation too.
    n.filters.remove("dropShadow");
    expect(n.backgroundRect.attr("filter")).toBe("url(#sb-elev-e1)");
    n.filters.apply("dropShadow", "vect");
    applyPaintPackage({ nodes: { one: () => n } } as any, { type: "onNodePaintChanged", data: { id: "e1", fillGradient: null, elevation: null, shadowColor: null, glow: null } } as any);
    expect(n.options.elevation).toBeUndefined();
    expect(n.backgroundRect.attr("filter")).toBe("url(#sb-drop-shadow)");
  });

  it("a removed note takes its gradient, elevation and glow defs with it (no leaks)", () => {
    const c = canvas();
    const n = fakeNote(c, "gone", { fillGradient: gradient, glow: { color: "#f00", radius: 5, opacity: 1 } });
    const other = fakeNote(c, "stay", { elevation: "e4" });
    const lone = fakeNote(c, "lone", { elevation: "e1" });
    for (const note of [n, other, lone]) refreshNotePaint(note);
    expect(c.node.querySelector("#sb-g-gone")).not.toBeNull();
    n.svgGroup.remove();
    removeNotePaint(n);
    lone.svgGroup.remove();
    removeNotePaint(lone);
    expect(c.node.querySelector("#sb-g-gone")).toBeNull();
    expect(c.node.querySelector("#sb-glow-gone")).toBeNull();
    expect(c.node.querySelector("#sb-elev-lone")).toBeNull();
    expect(c.node.querySelector("#sb-elev-stay")).not.toBeNull();
  });

  it("the live package stores the options and redraws (Invoker.onNodePaintChanged)", () => {
    const c = canvas();
    const n = fakeNote(c, "p1");
    const slate: any = { nodes: { one: (id: string) => (id === "p1" ? n : undefined) }, options: {} };
    new Invoker(slate).onNodePaintChanged({ type: "onNodePaintChanged", data: { id: "p1", fillGradient: gradient, elevation: "e3", shadowColor: null, glow: null } } as any);
    expect(n.options.fillGradient).toEqual(gradient);
    expect(n.options.elevation).toBe("e3");
    expect("shadowColor" in n.options).toBe(false);
    expect(n.backgroundRect.attr("fill")).toBe("url(#sb-g-p1)");
    expect(n.backgroundRect.attr("filter")).toBe("url(#sb-elev-p1)");
  });
});

describe("effects as real filters", () => {
  it("dropShadow and postItNote are <filter>s in the canvas defs (ids keep drop-shadow for the moving rule)", () => {
    const c = canvas();
    const n = fakeNote(c, "f1");
    n.filters.apply("dropShadow", "vect");
    expect(n.backgroundRect.attr("filter")).toBe("url(#sb-drop-shadow)");
    expect(c.node.querySelector("#sb-drop-shadow feOffset")!.getAttribute("dx")).toBe("3");
    n.filters.apply("postItNote", "vect");
    expect(n.backgroundRect.attr("filter")).toBe("url(#sb-postit-drop-shadow)");
    expect(c.node.querySelector("#sb-postit-drop-shadow feOffset")!.getAttribute("dy")).toBe("4");
    expect(c.node.querySelectorAll('[filter*="drop-shadow"]').length).toBe(1);
  });

  it("the moving-canvas rule also rests the real filters", async () => {
    const { readFileSync } = await import("node:fs");
    const { resolve } = await import("node:path");
    const css = readFileSync(resolve(__dirname, "../../src/styles/slateboxjs.css"), "utf8");
    expect(css).toMatch(/svg\[data-sb-moving\] \[filter\^="url\(#sb-"\] \{ filter: none !important; \}/);
  });
});

describe("slate background: stops, grain, glows", () => {
  const stops = [{ offset: 0, color: "#0b1220" }, { offset: 0.7, color: "#1e3a8a" }, { offset: 1, color: "#0ea5e9", opacity: 0.5 }];
  const grain = { opacity: 0.08, frequency: 0.85, seed: 7 };
  const glows = [{ x: 200, y: 100, radius: 400, color: "#38bdf8", opacity: 0.35 }];
  const base = () => ({ _id: "s", shareId: "s", options: { name: "D", containerStyle: { backgroundColor: "#ffffff" } }, nodes: [] as any[] });
  const plan = (background: unknown) => ({ message: "Done.", operations: [{ kind: "update_slate", changes: { background } }] }) as any;

  it("accepts and stores them, reads them back, and a plain color clears them", () => {
    const background = { color: "#0b1220", gradient: { type: "linear", stops, angle: 160 }, grain, glows };
    expect(validatePlan(plan(background), { userMessage: "make the background dark" }).valid).toBe(true);
    const out = applyPlanToJSON(base(), plan(background), { userMessage: "make the background dark" }).slate;
    expect(out.options.containerStyle).toMatchObject({ backgroundGradientStops: stops, backgroundGrain: grain, backgroundGlows: glows, backgroundGradientColors: ["#0b1220", "#1e3a8a", "#0ea5e9"] });
    const read = readSlate(out).background as any;
    expect(read.gradient.stops).toEqual(stops);
    expect(read.grain).toEqual(grain);
    expect(read.glows).toEqual(glows);
    // The read is a background update_slate takes back.
    expect(checkBackground(read, "b")).toEqual([]);
    const plain = applyPlanToJSON(out, plan({ color: "#ffffff" }), { userMessage: "make the background white" }).slate.options.containerStyle;
    expect(plain.backgroundGradientStops).toBeUndefined();
    expect(plain.backgroundGrain).toBeUndefined();
    expect(plain.backgroundGlows).toBeUndefined();
    expect(backgroundOf(plain)).toEqual({ color: "#ffffff" });
  });

  it("grain and glows go with a plain color or a picture too", () => {
    expect(checkBackground({ color: "#f8fafc", grain }, "b")).toEqual([]);
    expect(checkBackground({ color: "#f8fafc", picture: { url: "/files/a.png" }, glows }, "b")).toEqual([]);
  });

  it("refuses bad stops, grain and glows", () => {
    const err = (value: unknown) => checkBackground(value, "b").join(" ");
    expect(err({ color: "#000", gradient: { type: "linear", stops: [stops[1], stops[0]] } })).toMatch(/ascending offset order/);
    expect(err({ color: "#000", gradient: { type: "linear" } })).toMatch(/colors must list 2 to 8/);
    expect(err({ color: "#000", grain: { opacity: 0.5 } })).toMatch(/grain.opacity must be a number from 0 to 0.3/);
    expect(err({ color: "#000", grain: { opacity: 0.1, frequency: 5 } })).toMatch(/frequency must be a number from 0.2 to 2/);
    expect(err({ color: "#000", grain: { opacity: 0.1, seed: 1.5 } })).toMatch(/seed must be a whole number/);
    expect(err({ color: "#000", grain: { opacity: 0.1, blend: "multiply" } })).toMatch(/unknown field: blend/);
    expect(err({ color: "#000", glows: Array(5).fill(glows[0]) })).toMatch(/at most 4 glows/);
    expect(err({ color: "#000", glows: [{ ...glows[0], radius: 5 }] })).toMatch(/radius must be a number from 20 to 5000/);
    expect(err({ color: "#000", glows: [{ ...glows[0], color: "url(#x)" }] })).toMatch(/colou?r/);
  });

  it("the live package carries them and the applier stores them (and an older package clears them)", () => {
    const before = base();
    const background = { color: "#0b1220", gradient: { type: "radial", stops }, grain, glows };
    const op = plan(background).operations[0];
    const after = applyPlanToJSON(before, plan(background), { userMessage: "make the background dark" }).slate;
    const pkg = packagesForOperation(op, before as any, after as any).find((p: any) => p.type === "onSlateBackgroundColorChanged")!;
    expect(pkg.data).toMatchObject({ gradientStops: stops, grain, glows });
    const slate: any = { options: { containerStyle: {} }, applyContainerStyle: vi.fn() };
    const invoker = new Invoker(slate);
    invoker.onSlateBackgroundColorChanged(pkg);
    expect(slate.options.containerStyle).toMatchObject({ backgroundGradientStops: stops, backgroundGrain: grain, backgroundGlows: glows });
    invoker.onSlateBackgroundColorChanged({ type: "onSlateBackgroundColorChanged", data: { color: "#ffffff", asGradient: false } } as any);
    expect(slate.options.containerStyle.backgroundGrain).toBeUndefined();
    expect(slate.options.containerStyle.backgroundGlows).toBeUndefined();
  });

  it("the container paints stops at their offsets, and grain as a noise tile over the layers (no blend mode)", () => {
    const cs = { backgroundColor: "#0b1220", backgroundColorAsGradient: true, backgroundGradientType: "linear", backgroundGradientColors: ["#0b1220", "#1e3a8a", "#0ea5e9"], backgroundGradientStops: stops, backgroundGradientAngle: 160 };
    expect(containerBackground(cs).image).toBe("linear-gradient(160deg, #0b1220 0%, #1e3a8a 70%, rgba(14, 165, 233, 0.5) 100%)");
    const grained = containerBackground({ ...cs, backgroundGrain: grain });
    expect(grained.image.startsWith('url("data:image/svg+xml,')).toBe(true);
    const tile = decodeURIComponent(grained.image.slice(0, grained.image.indexOf('")') ));
    expect(tile).toContain('feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" stitchTiles="stitch"');
    expect(tile).not.toMatch(/blend/i);
    expect(grained.size).toBe("240px 240px, auto");
    expect(grained.repeat).toBe("repeat, repeat");
    // On a plain color, the grain alone.
    expect(containerBackground({ backgroundColor: "#f8fafc", backgroundGrain: grain }).repeat).toBe("repeat");
    // Over a dimmed picture: one value per layer.
    const picture = containerBackground({ backgroundColor: "#000000", backgroundImage: "/files/a.png", backgroundDim: 0.3, backgroundGrain: grain });
    expect(picture.size.split(", ").length).toBe(3);
    expect(grainLayer({ opacity: 0 })).toBe("");
    expect(grainLayer({ opacity: 0.1, frequency: "1); background:url(x)" })).not.toContain("url(x)");
  });

  it("the canvas draws the glows behind everything, in canvas units, and replaces them", () => {
    const c = canvas();
    c.rect(10, 10).attr("data-node-id", "n");
    paintBackdrop(c, glows);
    const group = c.node.querySelector("g[data-sb-backdrop]")!;
    expect(group).not.toBeNull();
    const firstContent = Array.from(c.node.children).find((el) => el.tagName !== "defs");
    expect(firstContent).toBe(group);
    const circle = group.querySelector("circle")!;
    expect([circle.getAttribute("cx"), circle.getAttribute("cy"), circle.getAttribute("r")]).toEqual(["200", "100", "400"]);
    const grad = c.node.querySelector("#sb-bg-glow-0")!;
    expect(Array.from(grad.querySelectorAll("stop")).map((s) => s.getAttribute("stop-opacity"))).toEqual(["0.35", "0"]);
    paintBackdrop(c, []);
    expect(c.node.querySelector("g[data-sb-backdrop]")).toBeNull();
    expect(c.node.querySelector("#sb-bg-glow-0")).toBeNull();
  });

  it("the export draws stops, grain (a real feTurbulence rect, no blend mode) and keeps the note filters and glows", () => {
    const c = canvas();
    c.viewbox(0, 0, 800, 600);
    const n = fakeNote(c, "x1", { fillGradient: gradient, elevation: "e2" });
    refreshNotePaint(n);
    paintBackdrop(c, glows);
    const cs = { backgroundColor: "#0b1220", backgroundColorAsGradient: true, backgroundGradientType: "linear", backgroundGradientColors: ["#0b1220", "#0ea5e9"], backgroundGradientStops: stops, backgroundGrain: grain };
    const slate: any = { canvas: c, options: { containerStyle: cs }, nodes: { allNodes: [], one: (id: string) => (id === "x1" ? { options: { x: 0, y: 0, width: 200, height: 120 } } : undefined) } };
    const svg = exportSVG(slate);
    // jsdom's serializer writes svg.js's xmlns twice; a browser's does not.
    const doc = new DOMParser().parseFromString(svg.replace(/^<\?xml[^>]*>\s*/, "").replace(/(xmlns="[^"]*")\s+\1/, "$1"), "image/svg+xml");
    expect(doc.documentElement.tagName).toBe("svg");
    const offsets = Array.from(doc.querySelectorAll('[id="sb-export-background"] stop')).map((s) => s.getAttribute("offset"));
    expect(offsets).toEqual(["0", "0.7", "1"]);
    expect(doc.querySelector('[id="sb-export-background"] stop:last-child')!.getAttribute("stop-opacity")).toBe("0.5");
    const grainRect = doc.querySelector("rect[data-background-grain]")!;
    expect(grainRect.getAttribute("filter")).toBe("url(#sb-export-grain)");
    expect(doc.querySelector('[id="sb-export-grain"] feTurbulence')!.getAttribute("type")).toBe("fractalNoise");
    // Grain paints over the background color and under everything else.
    const order = Array.from(doc.documentElement.children).map((el) => el.getAttribute("data-background") !== null ? "bg" : el.hasAttribute("data-background-grain") ? "grain" : el.tagName);
    expect(order.indexOf("bg")).toBeLessThan(order.indexOf("grain"));
    expect(svg).not.toMatch(/mix-blend-mode/);
    expect(doc.querySelector('[id="sb-g-x1"]')).not.toBeNull();
    expect(doc.querySelector('[id="sb-elev-x1"]')).not.toBeNull();
    expect(doc.querySelector("g[data-sb-backdrop] circle")).not.toBeNull();
    // Without its background, the picture leaves the glows out too.
    const bare = exportSVG(slate, { noBackground: true });
    expect(bare).not.toContain("data-sb-backdrop");
    expect(bare).not.toContain("data-background-grain");
  });
});

describe("the forms of a color", () => {
  const forms = ["#0ea5e9", "navy", "rgb(10,20,30)", "rgb(10 20 30)", "rgb(10%,20%,30%)", "rgba(1,2,3,0.5)", "rgb(10 20 30 / 50%)", "hsl(200 50% 40% / 0.5)"];
  const odd: any[] = ["not a color", "#0ea5e9;", "red}", "x".repeat(21), "x".repeat(300), "rgb(1,2,3", ["x".repeat(300)], [["not a color"]]];

  it("a note gradient in each color form is drawn", () => {
    for (const color of forms) {
      const c = canvas();
      const node = fakeNote(c, "n1", { fillGradient: { ...gradient, stops: [{ offset: 0, color }, { offset: 1, color: "#ffffff" }] } });
      refreshNotePaint(node);
      expect(c.node.querySelector("#sb-g-n1 stop")?.getAttribute("stop-color"), color).toBe(color);
      expect(node.backgroundRect.attr("fill"), color).toBe("url(#sb-g-n1)");
    }
  });

  it("a note gradient with a stop that isn't a plain color falls back to the note's color", () => {
    for (const color of odd) {
      const c = canvas();
      const node = fakeNote(c, "n2", { backgroundColor: "#336699", fillGradient: { ...gradient, stops: [{ offset: 0, color: "#ffffff" }, { offset: 1, color }] } });
      refreshNotePaint(node);
      expect(c.node.querySelector("#sb-g-n2"), String(color).slice(0, 20)).toBeNull();
      expect(node.backgroundRect.attr("fill"), String(color).slice(0, 20)).toBe("#336699");
    }
  });

  it("a slate background glow that isn't a plain color is left out; the others are drawn", () => {
    for (const color of odd) {
      const c = canvas();
      paintBackdrop(c, [{ x: 0, y: 0, radius: 10, color, opacity: 0.5 }, { x: 5, y: 5, radius: 10, color: "rgb(10 20 30 / 50%)", opacity: 0.5 }]);
      const stops = Array.from(c.node.querySelectorAll("[id^='sb-bg-glow-'] stop")).map((s) => s.getAttribute("stop-color"));
      expect(stops, String(color).slice(0, 20)).toEqual(["rgb(10 20 30 / 50%)", "rgb(10 20 30 / 50%)"]);
    }
  });

  it("the slate background gradient takes the same forms as a note, on the canvas and in the export", () => {
    for (const color of forms) {
      const cs = { backgroundColor: "#0b1220", backgroundColorAsGradient: true, backgroundGradientType: "linear", backgroundGradientColors: [color, "#ffffff"] };
      expect(containerBackground(cs).image, color).toContain(color);
      const c = canvas();
      c.viewbox(0, 0, 800, 600);
      const slate: any = { canvas: c, options: { containerStyle: cs }, nodes: { allNodes: [], one: () => undefined } };
      const doc = new DOMParser().parseFromString(exportSVG(slate).replace(/^<\?xml[^>]*>\s*/, "").replace(/(xmlns="[^"]*")\s+\1/, "$1"), "image/svg+xml");
      expect(doc.querySelector('[id="sb-export-background"] stop')?.getAttribute("stop-color"), color).toBe(color);
    }
  });
});
