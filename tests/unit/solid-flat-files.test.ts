/**
 * DXF and SVG for cutters, read back by readers written here from the formats' own rules, and held against the fixtures'
 * outlines in mm. tests/fixtures/solid/dxf_audit.py puts the same DXF files before ezdxf, where it is installed.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { plainName } from "../../src/solid/escape";
import { flattenLoop, loopBounds, regionArea } from "../../src/solid/geom";
import { isSolidRefusal } from "../../src/solid/refusal";
import { resolveSolids } from "../../src/solid/resolve";
import type { Loop, P, Region, Seg, Solid, SolidModel, WriteOptions } from "../../src/solid/types";
import { writeDxf } from "../../src/solid/write/dxf";
import { writeSvg } from "../../src/solid/write/svgmm";
import { box, circle, model, note, oval, poly, region, slate as made, solid } from "../fixtures/solid/build.mjs";
import { compareRegions, fixture, solidFixtures, unresolvedModel } from "../fixtures/solid/index.mjs";

type Options = Partial<WriteOptions>;
const dxf = async (m: SolidModel, options: Options = {}) => { const made = await writeDxf(m, { format: "dxf", name: "Fixture", ...options }); return { ...made, text: new TextDecoder().decode(made.bytes) }; };
const svg = async (m: SolidModel, options: Options = {}) => { const made = await writeSvg(m, { format: "svg", name: "Fixture", ...options }); return { ...made, text: new TextDecoder().decode(made.bytes) }; };
const refusal = (made: Promise<unknown>) => made.then(() => null, (error) => { if (!isSolidRefusal(error)) throw error; return error.issues[0]; });

// ─── A reader for each ───────────────────────────────────────────────

const whole = (c: P, r: number): Loop => [{ k: "A", a: [c[0] + r, c[1]], b: [c[0] - r, c[1]], c, r, ccw: true }, { k: "A", a: [c[0] - r, c[1]], b: [c[0] + r, c[1]], c, r, ccw: true }];
interface Drawn { layer: string; type: string; loop: Loop }
function readDxf(text: string): { header: Record<string, string>; layers: string[]; drawn: Drawn[] } {
  const lines = text.split("\r\n");
  expect(lines.pop()).toBe("");
  expect(lines.length % 2).toBe(0);
  expect(text).toMatch(/^[\x20-\x7e\r\n]*$/);
  const tags = Array.from({ length: lines.length / 2 }, (_, i): [number, string] => [Number(lines[2 * i]), lines[2 * i + 1]]);
  for (const [code] of tags) expect(Number.isInteger(code)).toBe(true);
  expect(tags[tags.length - 1]).toEqual([0, "EOF"]);
  // Handles: each used once, and the next one still free.
  const handles = tags.filter(([code, value], i) => (code === 5 && tags[i - 1][1] !== "$HANDSEED") || (code === 105 && value)).map(([, value]) => parseInt(value, 16));
  expect(new Set(handles).size).toBe(handles.length);
  const header: Record<string, string> = {}, layers: string[] = [], drawn: Drawn[] = [];
  let section = "";
  for (let i = 0; i < tags.length; i++) {
    const [code, value] = tags[i];
    if (code === 0 && value === "SECTION") section = tags[i + 1][1];
    if (section === "HEADER" && code === 9) header[value] = tags[i + 1][1];
    if (code !== 0) continue;
    const mine: Array<[number, string]> = [];
    for (let n = i + 1; n < tags.length && tags[n][0] !== 0; n++) mine.push(tags[n]);
    const get = (wanted: number) => mine.find(([c]) => c === wanted)?.[1];
    if (value === "LAYER") layers.push(get(2)!);
    if (section !== "ENTITIES" || value === "SECTION" || value === "ENDSEC") continue;
    expect(["CIRCLE", "LWPOLYLINE"]).toContain(value);
    if (value === "CIRCLE") { drawn.push({ layer: get(8)!, type: value, loop: whole([Number(get(10)), Number(get(20))], Number(get(40))) }); continue; }
    expect(get(70)).toBe("1");
    const corners: Array<{ p: P; bulge: number }> = [];
    for (const [c, v] of mine) {
      if (c === 10) corners.push({ p: [Number(v), NaN], bulge: 0 });
      if (c === 20) corners[corners.length - 1].p[1] = Number(v);
      if (c === 42) corners[corners.length - 1].bulge = Number(v);
    }
    expect(corners).toHaveLength(Number(get(90)));
    drawn.push({
      layer: get(8)!, type: value, loop: corners.map(({ p: a, bulge }, n): Seg => {
        const b = corners[(n + 1) % corners.length].p;
        if (!bulge) return { k: "L", a, b };
        // The bulge is the tangent of a quarter of the turn.
        const long = Math.hypot(b[0] - a[0], b[1] - a[1]), r = (long * (1 + bulge * bulge)) / (4 * Math.abs(bulge)), up = (long * (1 - bulge * bulge)) / (4 * bulge);
        return { k: "A", a, b, r, ccw: bulge > 0, c: [(a[0] + b[0]) / 2 - ((b[1] - a[1]) / long) * up, (a[1] + b[1]) / 2 + ((b[0] - a[0]) / long) * up] };
      }),
    });
  }
  expect(parseInt(header.$HANDSEED, 16)).toBeGreaterThan(Math.max(...handles));
  for (const one of drawn) expect(layers).toContain(one.layer);
  return { header, layers, drawn };
}

function readSvg(text: string): { width: number; height: number; title: string; parts: Array<{ name: string; loops: Loop[] }> } {
  const page = new DOMParser().parseFromString(text, "application/xml");
  expect(page.querySelector("parsererror")).toBeNull();
  const root = page.documentElement, num = (name: string) => Number(/^([\d.]+)mm$/.exec(root.getAttribute(name)!)![1]), width = num("width"), height = num("height");
  expect(root.getAttribute("viewBox")).toBe(`0 0 ${width} ${height}`);
  expect([...root.querySelectorAll("*")].map((one) => one.tagName).filter((tag) => !["g", "title", "path", "circle"].includes(tag))).toEqual([]);
  expect([...root.querySelectorAll("*")].flatMap((one) => [...one.attributes].map((a) => a.name)).filter((name) => ["style", "class", "transform", "filter", "clip-path"].includes(name))).toEqual([]);
  const up = ([x, y]: P): P => [x, height - y];
  const path = (d: string): Loop => {
    const loop: Loop = [], words = d.match(/[MLACZ]|-?[\d.]+/g)!;
    let i = 0, at: P = [0, 0], start = at;
    const point = (): P => [Number(words[i++]), Number(words[i++])];
    while (i < words.length) {
      const step = words[i++];
      if (step === "M") start = at = point();
      else if (step === "L") { const b = point(); loop.push({ k: "L", a: up(at), b: up(b) }); at = b; }
      else if (step === "C") { const c1 = point(), c2 = point(), b = point(); loop.push({ k: "C", a: up(at), c1: up(c1), c2: up(c2), b: up(b) }); at = b; }
      else if (step === "Z") { if (at[0] !== start[0] || at[1] !== start[1]) loop.push({ k: "L", a: up(at), b: up(start) }); expect(i).toBe(words.length); }
      else {
        // SVG 1.1, F.6.5: from two ends to a middle, for the short way round.
        const rx = Number(words[i++]), ry = Number(words[i++]), turn = (Number(words[i++]) * Math.PI) / 180, large = words[i++], sweep = words[i++], b = point(), cos = Math.cos(turn), sin = Math.sin(turn);
        expect(large).toBe("0");
        const x = (cos * (at[0] - b[0]) + sin * (at[1] - b[1])) / 2, y = (-sin * (at[0] - b[0]) + cos * (at[1] - b[1])) / 2;
        const k = (sweep === "1" ? -1 : 1) * -Math.sqrt(Math.max(0, rx * rx * ry * ry - rx * rx * y * y - ry * ry * x * x) / (rx * rx * y * y + ry * ry * x * x));
        const mx = (k * rx * y) / ry, my = (-k * ry * x) / rx, c: P = [cos * mx - sin * my + (at[0] + b[0]) / 2, sin * mx + cos * my + (at[1] + b[1]) / 2];
        if (rx === ry) loop.push({ k: "A", a: up(at), b: up(b), c: up(c), r: rx, ccw: sweep === "0" });
        else {
          const angle = (p: P) => { const dx = p[0] - c[0], dy = -(p[1] - c[1]), s = -turn; return Math.atan2((-Math.sin(s) * dx + Math.cos(s) * dy) / ry, (Math.cos(s) * dx + Math.sin(s) * dy) / rx); };
          const t0 = angle(at);
          let t1 = angle(b);
          if (sweep === "0" && t1 < t0) t1 += 2 * Math.PI;
          if (sweep === "1" && t1 > t0) t1 -= 2 * Math.PI;
          loop.push({ k: "E", a: up(at), b: up(b), c: up(c), rx, ry, phi: -turn, t0, t1 });
        }
        at = b;
      }
    }
    return loop;
  };
  const parts = [...root.querySelectorAll("g > g")].map((g) => ({
    name: g.querySelector("title")!.textContent!,
    loops: [...g.children].filter((one) => one.tagName !== "title").map((one) => one.tagName === "path" ? path(one.getAttribute("d")!) : whole(up([Number(one.getAttribute("cx")), Number(one.getAttribute("cy"))]), Number(one.getAttribute("r")))),
  }));
  return { width, height, title: root.querySelector("title")!.textContent!, parts };
}

// ─── What they should hold ───────────────────────────────────────────

/** An outline in mm from the drawing's lowest corner. */
function inMm(loop: Loop, min: P, scale: number): Loop {
  const at = (p: P): P => [(p[0] - min[0]) * scale, (p[1] - min[1]) * scale];
  return loop.map((seg): Seg => seg.k === "L" ? { k: "L", a: at(seg.a), b: at(seg.b) } : seg.k === "A" ? { ...seg, a: at(seg.a), b: at(seg.b), c: at(seg.c), r: seg.r * scale }
    : seg.k === "E" ? { ...seg, a: at(seg.a), b: at(seg.b), c: at(seg.c), rx: seg.rx * scale, ry: seg.ry * scale } : { k: "C", a: at(seg.a), c1: at(seg.c1), c2: at(seg.c2), b: at(seg.b) });
}
const ccw = (loop: Loop): Loop => (regionArea({ outer: loop, holes: [] }) > 0 ? loop : loop.map((seg): Seg => (seg.k === "L" ? { k: "L", a: seg.b, b: seg.a } : seg.k === "A" ? { ...seg, a: seg.b, b: seg.a, ccw: !seg.ccw } : seg.k === "E" ? { ...seg, a: seg.b, b: seg.a, t0: seg.t1, t1: seg.t0 } : { k: "C", a: seg.b, c1: seg.c2, c2: seg.c1, b: seg.a })).reverse());
const loopsOf = (regions: Region[]) => regions.flatMap((one) => [one.outer, ...one.holes]);
const asRegions = (loops: Loop[]) => loops.map((loop) => ({ outer: ccw(loop), holes: [] }));
/** The same outlines, whichever way each runs. */
const same = (got: Loop[], want: Loop[], tolerance: number) => expect(compareRegions(asRegions(got), asRegions(want), tolerance), JSON.stringify(got).slice(0, 600)).toBe(true);
const curved = (loops: Loop[]) => loops.some((loop) => loop.some((seg) => seg.k === "E" || seg.k === "C"));
const lowest = (m: SolidModel): P => loopBounds(loopsOf(m.solids.flatMap((one) => one.regions)))!.min;

describe("DXF and SVG for cutters", () => {
  for (const f of solidFixtures()) {
    const stops = (f.refuses.dxf ?? []).filter((code) => !["outline_crosses", "depth_too_deep", "too_complex"].includes(code));
    if (stops.length || f.open.includes("dxf")) {
      it(`refuse ${f.id}`, async () => {
        for (const write of [dxf, svg]) {
          const issue = await refusal(write(f.model));
          expect(f.open.length ? ["solids_overlap"] : stops).toContain(issue?.code);
          expect(issue!.message).toMatch(/^[A-Z].*\.$/);
        }
      });
      continue;
    }
    if (!f.model.solids.length || f.model.solids.some((one) => one.crossCuts.length)) continue;
    it(`hold ${f.id}`, async () => {
      const scale = f.model.space.mmPerUnit!, min = lowest(f.model), loops = f.model.solids.map((one) => loopsOf(one.regions).map((loop) => inMm(loop, min, scale)));
      const line = await dxf(f.model), read = readDxf(line.text), all = loops.flat();
      expect([read.header.$ACADVER, read.header.$INSUNITS, read.header.$MEASUREMENT, read.header.$PROJECTNAME]).toEqual(["AC1015", "4", "1", "Fixture"]);
      expect(read.layers).toEqual(["0", "CUT"]);
      expect(new Set(read.drawn.map((one) => one.layer))).toEqual(new Set(["CUT"]));
      const codes = (warnings: any[]) => warnings.map((w) => w.code).sort(), extra = [...(f.model.solids.some((one) => one.pockets.length) ? ["pockets_left_out"] : []), ...(line.bodies > 1 ? ["several_bodies"] : [])];
      expect(line.bodies).toBe(f.model.solids.reduce((sum, one) => sum + one.regions.length, 0));
      if (curved(all)) {
        expect(codes(line.warnings)).toEqual(["curve_approximated", ...extra]);
        expect(read.drawn).toHaveLength(all.length);
        // Every corner on the curve, and no line further from it than 0.01 mm: checked against the curve in 0.0001 mm steps.
        read.drawn.forEach(({ loop }, i) => {
          const fine = flattenLoop(all[i], 1e-5);
          expect(loop.every((seg) => seg.k === "L")).toBe(true);
          for (const seg of loop) {
            const long = Math.hypot(seg.b[0] - seg.a[0], seg.b[1] - seg.a[1]), beside = fine.filter((p) => { const t = ((p[0] - seg.a[0]) * (seg.b[0] - seg.a[0]) + (p[1] - seg.a[1]) * (seg.b[1] - seg.a[1])) / long; return t > 0 && t < long && Math.hypot(p[0] - seg.a[0], p[1] - seg.a[1]) < 2 * long; });
            for (const p of beside) expect(Math.abs((p[0] - seg.a[0]) * (seg.b[1] - seg.a[1]) - (p[1] - seg.a[1]) * (seg.b[0] - seg.a[0])) / long).toBeLessThan(0.01 + 2e-5);
          }
        });
      } else {
        expect(codes(line.warnings)).toEqual(extra);
        if (all.length < 400) same(read.drawn.map((one) => one.loop), all, 5e-6);
      }

      const drawing = await svg(f.model), seen = readSvg(drawing.text);
      expect(codes(drawing.warnings)).toEqual(extra);
      expect(seen.width).toBeCloseTo(f.size!.x, 5);
      expect(seen.height).toBeCloseTo(f.size!.y, 5);
      expect(seen.parts.map((part) => part.name)).toEqual(f.model.solids.map((one) => one.name));
      if (all.length < 400) seen.parts.forEach((part, i) => same(part.loops, loops[i], 5e-6));
    }, 60_000);
  }

  it("write round holes as circles and corners as true arcs", async () => {
    const { drawn } = readDxf((await dxf(fixture("turned-rounded-plate").model)).text);
    expect(drawn.map((one) => one.type)).toEqual(["LWPOLYLINE", "CIRCLE"]);
    expect((drawn[1].loop[0] as any).r).toBe(1.6);
    expect(drawn[0].loop.map((seg) => seg.k).join("")).toBe("ALALALAL");
    const text = (await dxf(fixture("turned-rounded-plate").model)).text;
    expect(text).toContain("\r\n1.6\r\n");
  });

  it("cut with an oval across an edge in short lines, and say so", async () => {
    const f = fixture("oval-hole-across-edge");
    for (const [write, name] of [[dxf, "dxf"], [svg, "svg"]] as const) {
      const { text, warnings } = await write(f.model), loops = name === "dxf" ? readDxf(text).drawn.map((one) => one.loop) : readSvg(text).parts[0].loops;
      expect(warnings.map((w) => [w.code, w.noteIds, w.mm])).toEqual([["curve_approximated", ["plate"], 0.01]]);
      expect(loops).toHaveLength(1);
      expect(regionArea({ outer: ccw(loops[0]), holes: [] }) * 3 / f.volumeMm3!).toBeCloseTo(1, 4);
    }
  });

  it("work out joins and cuts the model still has open", async () => {
    for (const id of ["l-from-two-grouped", "hole-across-edge", "holes-touching"]) {
      const f = fixture(id), want = loopsOf(f.model.solids[0].regions).map((loop) => inMm(loop, lowest(f.model), 0.1)), open = unresolvedModel(f);
      const line = await dxf(open);
      expect(line.warnings).toEqual([]);
      same(readDxf(line.text).drawn.map((one) => one.loop), want, 5e-6);
      same(readSvg((await svg(open)).text).parts[0].loops, want, 5e-6);
    }
  });

  const plate = (more: Partial<Solid>) => model({ solids: [solid("plate", [region(box(0, 0, 1000, 600), circle(800, 300, 50))], { name: "Plate", ...more })] });
  const pockets = [{ noteId: "a", region: region(box(100, 100, 200, 200)), depth: 10 }, { noteId: "b", region: region(circle(500, 300, 50)), depth: 15 }, { noteId: "c", region: region(box(950, 100, 100, 100)), depth: 10 }, { noteId: "d", region: region(box(400, 500, 50, 50)), depth: 30 }];
  it("leave pockets out for a cutting service and say so; a workshop gets a layer for each depth", async () => {
    const service = await dxf(plate({ pockets })), shop = await dxf(plate({ pockets }), { purpose: "workshop" });
    // The one as deep as the plate is a hole.
    expect(readDxf(service.text).drawn.map((one) => one.layer)).toEqual(["CUT", "CUT", "CUT"]);
    expect(service.warnings.map((w) => [w.code, w.noteIds, w.message])).toEqual([["pockets_left_out", ["plate"], "Holes that do not go through Plate are not in this file."]]);
    expect((await svg(plate({ pockets }))).warnings.map((w) => w.code)).toEqual(["pockets_left_out"]);
    const { layers, drawn } = readDxf(shop.text), on = (layer: string) => drawn.filter((one) => one.layer === layer).map((one) => one.loop), mm = (loop: Loop) => inMm(loop, [0, -600], 0.1);
    expect(shop.warnings).toEqual([]);
    expect(layers).toEqual(["0", "CUT", "POCKET_1MM", "POCKET_1.5MM"]);
    same(on("CUT"), [box(0, 0, 1000, 600), circle(800, 300, 50), box(400, 500, 50, 50)].map(mm), 1e-6);
    // The third opens at the plate's side, and ends there.
    same(on("POCKET_1MM"), [box(100, 100, 200, 200), box(950, 100, 50, 100)].map(mm), 1e-6);
    same(on("POCKET_1.5MM"), [circle(500, 300, 50)].map(mm), 1e-6);
  });

  it("are the same size in inches", async () => {
    const f = fixture("hole-across-edge"), { header, drawn } = readDxf((await dxf(f.model, { inch: true })).text);
    expect([header.$INSUNITS, header.$MEASUREMENT]).toEqual(["1", "0"]);
    same(drawn.map((one) => one.loop), loopsOf(f.model.solids[0].regions).map((loop) => inMm(loop, lowest(f.model), 0.1 / 25.4)), 2e-7);
  });

  it("refuse parts over each other, with the remedy that fits", async () => {
    expect((await refusal(dxf(fixture("boss-on-plate").model)))?.message).toBe("Part boss is above Part plate. A flat file holds parts that lie side by side: export each on its own.");
    expect((await refusal(svg(fixture("l-from-two-ungrouped").model)))?.message).toBe("Arm and Leg overlap. Group them to make one part.");
    const beside = model({ solids: [solid("a", [region(box(0, 0, 100, 100))]), solid("b", [region(oval(200, 50, 100, 50))], { thickness: 10 }), solid("c", [region(circle(50, 150, 50))])] });
    expect(await refusal(dxf(beside))).toBeNull();
  });

  it("refuse what is too small to write, by name", async () => {
    const speck = model({ space: { mmPerUnit: 0.0001, unit: "mm", thickness: 1 }, solids: [solid("a", [region(poly([0, 0], [0.004, 0], [0.004, 0.004]))], { name: "Speck" })] });
    for (const write of [dxf, svg]) expect((await refusal(write(speck)))?.code).toBe("scale_needed");
  });

  it("tell what is only a hair wide on the slate from what the real size makes small", async () => {
    // A hole a hundred-thousandth of a unit across in a plate of 100 mm: no other real size would help.
    const hair = model({ solids: [solid("a", [region(box(0, 0, 1000, 500), box(500, 200, 0.000001, 0.000001))], { name: "Plate" })] });
    for (const write of [dxf, svg]) {
      const found = await refusal(write(hair));
      expect(found).toMatchObject({ code: "edges_nearly_meet", noteIds: ["a"] });
      expect(found!.message).toBe("Plate has two edges or two depths a hair apart, too close to write in this file. Move a hole or a note there a little, give the holes one depth, or make a 3MF file.");
    }
  });

  it("hold no sliver where a hole's curve touches the note's own", async () => {
    // A disc in the plate, and an oval hole that takes the disc whole: they touch at one place, 74 units past what is left.
    const block = "M0 0H70V30H100V100H40V80H0Z", more = { groupId: "g", solidThickness: 60 }, cut = { groupId: "g", solidKind: "cut" };
    const left = resolveSolids(made([
      note("plate", 380, 380, 480, 560, { ...more, shape: block }), note("disc", 480, 460, 320, 880, { ...more, shape: "circle" }),
      note("block", 500, 520, 720, 840, { ...cut, shape: block }), note("oval", 480, 460, 320, 880, { ...cut, shape: "ellipse" }),
    ], { v: 1, mmPerUnit: 0.25, unit: "mm" }));
    expect(left.bounds.min[1]).toBeCloseTo(-828, 3);
    for (const drawn of [readDxf((await dxf(left)).text).drawn.map((one) => one.loop), readSvg((await svg(left)).text).parts.flatMap((one) => one.loops)]) {
      const { min, max } = loopBounds(drawn)!;
      expect(max[1] - min[1]).toBeCloseTo((left.bounds.max[1] - left.bounds.min[1]) * 0.25, 2);
    }
  });

  it("keep hostile names as names, and are the same file twice", async () => {
    const f = fixture("names"), name = "A\r\n  0\r\nEOF </svg><script>x</script> \"底板\" 🚀 %%c";
    const line = await dxf(f.model, { name }), drawing = await svg(f.model, { name });
    expect(readDxf(line.text).header.$PROJECTNAME.replace(/\\U\+([0-9A-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))).toBe(plainName(name));
    expect(readSvg(drawing.text).title).toBe(plainName(name));
    expect((await dxf(f.model, { name })).text).toBe(line.text);
    expect((await svg(f.model, { name })).text).toBe(drawing.text);
  });

  // ezdxf is a Python package and no part of this one: SLATEBOX_EZDXF names a python that has it.
  const python = process.env.SLATEBOX_EZDXF;
  (python ? it : it.skip)("pass ezdxf's audit with no errors and no fixes, and measure the same there (needs SLATEBOX_EZDXF)", async () => {
    const folder = mkdtempSync(join(tmpdir(), "slatebox-dxf-"));
    try {
      const want: Record<string, { min: P; max: P; area: number; units: number; name: string }> = {};
      const add = async (id: string, m: SolidModel, options: Options = {}) => {
        const { bytes, text } = await dxf(m, options), { drawn } = readDxf(text), b = loopBounds(drawn.map((one) => one.loop))!;
        writeFileSync(join(folder, `${id}.dxf`), bytes);
        want[id] = { ...b, area: drawn.reduce((sum, one) => sum + regionArea({ outer: ccw(one.loop), holes: [] }), 0), units: options.inch ? 1 : 4, name: plainName(options.name ?? "Fixture") };
      };
      for (const f of solidFixtures()) if (f.model.solids.length && !f.open.includes("dxf") && !(f.refuses.dxf ?? []).some((code) => ["scale_needed", "solids_overlap"].includes(code))) await add(f.id, f.model);
      await add("workshop", plate({ pockets }), { purpose: "workshop", name: "A\r\n0\r\nEOF 底板 🚀 %%c ^J" });
      await add("inch", plate({ pockets }), { purpose: "workshop", inch: true });
      expect(Object.keys(want).length).toBeGreaterThan(15);
      const got = JSON.parse(execFileSync(python!, ["-I", "tests/fixtures/solid/dxf_audit.py", folder], { encoding: "utf8", maxBuffer: 1e8 }));
      expect(Object.keys(got).sort()).toEqual(Object.keys(want).sort());
      for (const [id, one] of Object.entries(want)) {
        expect([got[id].errors, got[id].fixes], id).toEqual([[], []]);
        expect([got[id].version, got[id].units, got[id].name], id).toEqual(["AC1015", one.units, one.name]);
        for (const axis of [0, 1]) for (const end of ["min", "max"] as const) expect(Math.abs(got[id][end][axis] - one[end][axis]), id).toBeLessThan(1e-3);
        expect(Math.abs(got[id].area / one.area - 1), id).toBeLessThan(1e-7);
      }
    } finally { rmSync(folder, { recursive: true, force: true }); }
  }, 120_000);
});
