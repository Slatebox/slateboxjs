/** checkSolids: every fixture's size, volume, pieces and refusals, and each warning with the words and the fix it gives. */
import { describe, expect, it } from "vitest";
import { checkSolids } from "../../src/solid/check";
import { resolveSolids } from "../../src/solid/resolve";
import { writeSolids } from "../../src/solid/write";
import { rescaleOperations } from "../../src/solid/write/rescale";
import type { CheckOptions, SolidFormat } from "../../src/solid/types";
import { note, slate as made } from "../fixtures/solid/build.mjs";
import { fixture, solidFixtures, unresolvedModel } from "../fixtures/solid/index.mjs";

const PURPOSE = { step: "cad", dxf: "cut", svg: "cut", "3mf": "print", stl: "print", glb: "game", obj: "game", usdz: "game" } as const;
const FORMATS = Object.keys(PURPOSE) as SolidFormat[];

describe("the fixtures", () => {
  for (const f of solidFixtures()) for (const [form, model] of [["", f.model], [" with nothing joined", unresolvedModel(f)]] as const) {
    if (form && !f.unresolved) continue;
    it(f.id + form, () => {
      const any = checkSolids(model, { for: "any" }), scale = f.model.space.mmPerUnit ?? 1;
      expect(any.bodies).toBe(f.bodies);
      if (f.size) for (const key of ["x", "y", "z"] as const) expect(any.size![key]).toBeCloseTo(f.size[key], 9);
      else expect(any.size).toBeNull();
      for (const part of any.parts) {
        // A cut or a join that is not exact is measured on flattened outlines.
        const exact = !model.solids.find((s) => s.id === part.id)!.crossCuts.length && !(form && f.id === "l-from-two-grouped");
        expect(Math.abs(part.volume / (f.volumes[part.id] * scale ** 3) - 1), part.id).toBeLessThan(exact ? 1e-9 : 1e-4);
      }
      for (const format of FORMATS) {
        if (f.open.includes(format)) continue;
        const { ok, issues } = checkSolids(model, { for: PURPOSE[format], format }), stops = [...new Set(issues.filter((i) => i.level === "stop").map((i) => i.code))].sort();
        // Straight sides that no exact answer joins lie a hair apart: no exact file says which it is.
        const near = form && f.id === "l-from-two-grouped" && ["step", "dxf", "svg"].includes(format) ? ["edges_nearly_meet"] : [];
        const curved = form && format === "step" && model.solids.some((s) => s.crossCuts.length) ? ["curve_cut_not_exact"] : near;
        expect(stops, format).toEqual([...new Set([...(f.refuses[format] ?? []), ...curved])].sort());
        expect(ok).toBe(!stops.length);
        // Whatever a check was for, it says which formats would be refused, with the first reason.
        const cannot = any.cannot.find((each) => each.format === format), first = issues.find((i) => i.level === "stop");
        expect(cannot && [cannot.code, cannot.message, cannot.noteIds], format).toEqual(first && [first.code, first.message, first.noteIds]);
      }
    });
  }
});

const MM = { v: 1, mmPerUnit: 0.1, unit: "mm" };
const slate = (notes: any[], space: any = MM): any => made(notes, space);
const check = (notes: any[], options: CheckOptions, space?: any) => checkSolids(resolveSolids(slate(notes, space)), options);
const CUT = { for: "cut", format: "dxf" } as const, CAD = { for: "cad", format: "step" } as const, PRINT = { for: "print", format: "3mf" } as const;
/** The one issue with a code; the test fails with none or two. */
const only = (notes: any[], options: CheckOptions, code: string, space?: any) => { const found = check(notes, options, space).issues.filter((i) => i.code === code); expect(found.map((i) => i.message), code).toHaveLength(1); return found[0]; };
const codes = (notes: any[], options: CheckOptions, space?: any) => check(notes, options, space).issues.map((i) => i.code);
const plate = (more = {}) => note("plate", 0, 0, 1000, 500, { text: "Base plate", solidThickness: 30, ...more });

describe("which files can't be made", () => {
  const names = (notes: any[], options: CheckOptions, space?: any) => check(notes, options, space).cannot.map(({ format, code }) => `${format} ${code}`);
  const oval = note("oval", 900, 100, 200, 100, { shape: "ellipse", solidKind: "cut" }), hole = note("hole", 400, 100, 200, 100, { shape: "ellipse", solidKind: "cut" });
  it("a STEP with an oval over an edge, and the check is still fine", () => {
    for (const options of [{ for: "any" }, PRINT, CUT] as CheckOptions[]) {
      const found = check([plate(), oval], options);
      expect(found.ok).toBe(true);
      expect(found.cannot).toEqual([{ format: "step", code: "curve_cut_not_exact", noteIds: ["plate", "oval"], message: "A hole in “Base plate” crosses an edge or another hole along an oval or a free curve, and STEP cannot hold that exactly yet. Move the hole clear, use a circle or straight sides, or make a DXF or a 3MF file." }]);
    }
    expect(check([plate(), oval], CAD).ok).toBe(false);
    expect(names([plate(), hole], { for: "any" })).toEqual([]);
  });
  it("a STEP of a curved note with an oval pocket over all of it, which no resolved cut says", () => {
    const leaf = note("leaf", 0, 0, 880, 740, { text: "Leaf", shape: "M0 0C100 0 100 100 0 100Z", solidThickness: 25 }), over = note("over", -220, -185, 1320, 1110, { shape: "ellipse", solidKind: "cut", solidDepth: 12.5 });
    const model = resolveSolids(slate([leaf, over]));
    expect([model.solids[0].crossCuts.length, model.solids[0].pockets.length]).toEqual([0, 1]);
    expect(checkSolids(model, { for: "any" }).cannot).toMatchObject([{ format: "step", code: "curve_cut_not_exact", noteIds: ["leaf", "over"], message: expect.stringMatching(/^A hole in “Leaf” crosses an edge or another hole/) }]);
    expect(checkSolids(model, CAD).ok).toBe(false);
  });
  it("a flat file where a hole's corner lies a hair from an edge", async () => {
    const model = resolveSolids(slate([
      note("plate", 1000, 800, 800, 500, { text: "Plate", shape: "M50 0L100 100L0 100Z", rotate: { rotationAngle: 233.146 }, solidThickness: 30 }),
      note("over", 992, 795, 816, 510, { shape: "ellipse", rotate: { rotationAngle: 90 }, solidKind: "cut", solidDepth: 6 }),
      note("hole", 1400, 700, 200, 200, { shape: "M0 0H100V100H0ZM20 30V80H70V30Z", solidKind: "cut", solidDepth: 30 }),
    ]));
    const { cannot } = checkSolids(model, { for: "any" });
    expect(cannot.map(({ format }) => format)).toEqual(["step", "dxf", "svg"]);
    expect(cannot[1]).toEqual({ format: "dxf", code: "curve_cut_not_exact", noteIds: ["plate"], message: "A hole or a join in “Plate” cannot be worked out here: edges lie too close to each other. Move the hole a little, or make a 3MF file." });
    for (const format of ["dxf", "svg"] as const) await expect(writeSolids(model, { format, name: "x" })).rejects.toMatchObject({ issues: expect.arrayContaining([expect.objectContaining({ code: "curve_cut_not_exact" })]) });
  });
  it("a workshop's DXF, which holds the pockets too, where only those are a hair apart", async () => {
    const model = resolveSolids(slate([
      note("plate", 20, 320, 540, 440, { text: "Plate", solidThickness: 50 }),
      note("oval", 215, 422, 1350, 510, { shape: "ellipse", rotate: { rotationAngle: 45 }, solidKind: "cut", solidDepth: 25 }),
      note("tilted", 440, 680, 120, 160, { rotate: { rotationAngle: 359.977 }, solidKind: "cut", solidDepth: 30 }),
      note("slot", 220, 580, 260, 20, { shape: "M0 0H100V40H30V100H0Z", rotate: { rotationAngle: 90 }, solidKind: "cut", solidDepth: 25 }),
    ], { v: 1, unit: "mm", mmPerUnit: 0.25, thickness: 30 }));
    const flat = (purpose?: "workshop") => checkSolids(model, { for: "cut", format: "dxf", purpose }).cannot.map(({ format }) => format).filter((format) => format !== "step");
    expect(flat()).toEqual([]);
    expect(flat("workshop")).toEqual(["dxf"]);
    await expect(writeSolids(model, { format: "dxf", name: "x" })).resolves.toBeTruthy();
    await expect(writeSolids(model, { format: "dxf", name: "x", purpose: "workshop" })).rejects.toMatchObject({ issues: expect.arrayContaining([expect.objectContaining({ code: "curve_cut_not_exact" })]) });
  });
  it("those that need a real size, those that hold no overlap, none at all, and all of them", () => {
    expect(names([plate()], { for: "any" }, null)).toEqual(["step", "dxf", "svg", "3mf", "stl"].map((format) => `${format} scale_needed`));
    expect(names([plate(), note("arm", 900, 100, 400, 200)], PRINT)).toEqual(["step", "dxf", "svg"].map((format) => `${format} solids_overlap`));
    expect(names([plate(), note("boss", 100, 100, 100, 100)], PRINT)).toEqual(["dxf solids_overlap", "svg solids_overlap"]);
    expect(check([plate(), note("boss", 100, 100, 100, 100)], PRINT).issues.map(({ code }) => code)).not.toContain("solids_overlap");
    expect(names([], { for: "any" })).toEqual(FORMATS.map((format) => `${format} nothing_solid`));
  });
});

describe("the stated size", () => {
  const sizes = (notes: any[]) => { const { size, parts } = check(notes, { for: "any" }); return [size, ...parts.map((part) => part.size)].map((one) => [one!.x, one!.y, one!.z].map((v) => +v.toFixed(4))); };
  it("is of what is left: an oval over an end, straight and turned, and a free curve", () => {
    const bite = (more = {}) => note("bite", 700, -200, 600, 1000, { shape: "ellipse", solidKind: "cut", ...more });
    // The review's plate: the oval leaves 76 mm at the corners.
    expect(sizes([note("plate", 0, 0, 1000, 600, { solidThickness: 30 }), bite()])).toEqual([[76, 60, 3], [76, 60, 3]]);
    // A quarter turn about its own middle is the same oval lying down: nothing is left of the plate's top corners.
    expect(sizes([note("plate", 0, 0, 1000, 600, { solidThickness: 30 }), bite({ rotate: { rotationAngle: 180 } })])).toEqual([[76, 60, 3], [76, 60, 3]]);
    const curve = note("bite", 600, -100, 800, 800, { shape: "M0 0C100 0 100 100 0 100Z", solidKind: "cut" });
    expect(sizes([note("plate", 0, 0, 1000, 600, { solidThickness: 30 }), curve])).toEqual([[60, 60, 3], [60, 60, 3]]);
  });
  it("follows the thin tips where a curve leaves the plate's own corners, and the flat file holds the same", async () => {
    // A leaf as large as the plate: the two corners left run out to nothing along its ends.
    const notes = [note("plate", 0, 0, 475, 900, { solidThickness: 30 }), note("leaf", 0, 0, 475, 900, { shape: "M0 0C100 0 100 100 0 100Z", solidKind: "cut" })];
    const [[x, y]] = sizes(notes);
    expect(47.5 - x).toBeLessThan(0.02);
    expect(y).toBe(90);
    const { size, bytes } = await writeSolids(resolveSolids(slate(notes)), { format: "svg", name: "x" }), [, wide, high] = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(new TextDecoder().decode(bytes))!;
    expect(Math.abs(+wide - size!.x)).toBeLessThan(0.021);
    expect(Math.abs(+high - size!.y)).toBeLessThan(0.021);
  });
  it("a flat file holds a piece thinner than its short lines are close, where the size counts it", async () => {
    const model = resolveSolids(slate([
      note("plate", 431.63, 252.76, 462.42, 236.7, { shape: "M0 0H70V30H100V100H40V80H0Z", rotate: { rotationAngle: 218.292 }, solidThickness: 30 }),
      note("oval", -169.516, 110.74, 1017.324, 520.74, { shape: "ellipse", solidKind: "cut" }),
    ], { v: 1, unit: "mm", mmPerUnit: 0.05, thickness: 30 }));
    const { size, bytes } = await writeSolids(model, { format: "svg", name: "x" }), [, wide, high] = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(new TextDecoder().decode(bytes))!;
    expect(Math.abs(+wide - size!.x)).toBeLessThan(0.021);
    expect(Math.abs(+high - size!.y)).toBeLessThan(0.021);
  });
  it("a pocket over the whole face makes the part thinner, and the deepest does not count", () => {
    const over = (id: string, w: number, depth: number, more = {}) => note(id, -50, -50, w, 700, { solidKind: "cut", solidDepth: depth, ...more });
    const base = note("plate", 0, 0, 1000, 600, { solidThickness: 30 });
    expect(sizes([base, over("p", 1100, 12)])).toEqual([[100, 60, 1.8], [100, 60, 1.8]]);
    expect(sizes([base, over("p", 1100, 12), note("q", 100, 100, 50, 50, { solidKind: "cut", solidDepth: 20 })])).toEqual([[100, 60, 1.8], [100, 60, 1.8]]);
    // Two that only cover it together, one deeper than the other: the higher floor is the top.
    expect(sizes([base, over("p", 550, 12), note("q", 500, -50, 600, 700, { solidKind: "cut", solidDepth: 20 })])).toEqual([[100, 60, 1.8], [100, 60, 1.8]]);
    // Nearly all of it: the rim is still there.
    expect(sizes([base, note("p", 1, 1, 998, 598, { solidKind: "cut", solidDepth: 12 })])).toEqual([[100, 60, 3], [100, 60, 3]]);
    // An oval as large as the plate and more, not all the way through.
    expect(sizes([base, note("p", -500, -500, 2000, 1600, { shape: "ellipse", solidKind: "cut", solidDepth: 12 })])).toEqual([[100, 60, 1.8], [100, 60, 1.8]]);
  });
  it("a pocket of the plate's own round outline leaves no rim, also where another pocket parts it", () => {
    const round = (id: string, more: any) => note(id, 74.03, 27.88, 589.95, 467.34, { shape: "circle", rotate: { rotationAngle: 270 }, ...more });
    const [all] = sizes([round("plate", { solidThickness: 60 }), round("p", { solidKind: "cut", solidDepth: 12 }), note("q", 286.28, 44.7, 232.54, 27.7, { rotate: { rotationAngle: 270 }, solidKind: "cut", solidDepth: 30 })]);
    expect(all[2]).toBe(4.8);
  });
  it("nothing is left where an oval takes all of it, and the slate's size is without it", () => {
    const model = resolveSolids(slate([note("plate", 0, 0, 100, 60), note("far", 5000, 0, 100, 60), note("all", -100, -100, 300, 260, { shape: "ellipse", solidKind: "cut" })]));
    expect(model.solids.map(({ id }) => id)).toEqual(["far"]);
    expect(model.issues.map(({ code }) => code)).toEqual(["nothing_solid"]);
    expect(model.bounds.min[0]).toBe(5000);
  });
});

describe("what stops a file", () => {
  it("nothing solid, and no real size", () => {
    expect(only([], CAD, "nothing_solid")).toMatchObject({ level: "stop", noteIds: [], message: "Nothing on this slate is solid. Add a shape with a fill, or select a note and make it solid." });
    expect(only([plate()], CAD, "scale_needed", null)).toMatchObject({ level: "stop", message: "This slate has no real size yet. Say how wide one note is in real life, then make the file." });
    expect(only([plate()], { for: "game", format: "glb" }, "scale_needed", null)).toMatchObject({ level: "warn", message: "This slate has no real size yet, so 1 unit counts as 1 mm in this file. Say how wide one note is in real life to change that." });
    expect(check([plate()], { for: "any" }, null)).toMatchObject({ ok: true, size: null, issues: [] });
  });
  it("two parts in one place: the names, and a fix that groups them", () => {
    const [a, b] = [plate(), note("arm", 900, 100, 400, 200, { text: "Arm", solidThickness: 30 })];
    const issue = only([a, b], CAD, "solids_overlap");
    expect(issue).toMatchObject({ level: "stop", noteIds: ["plate", "arm"], message: "“Base plate” and “Arm” overlap. Group them to make one part." });
    expect(issue.fix).toEqual({ label: "Group them", operations: [{ kind: "update_nodes", target: { ids: ["plate", "arm"] }, changes: { groupId: "part-plate" } }] });
    // Done, it is one part and the file is made.
    const { groupId } = issue.fix!.operations[0].changes!, joined = [a, b].map((n: any) => ({ ...n, options: { ...n.options, groupId } }));
    expect(check(joined, CAD)).toMatchObject({ ok: true, parts: [{ id: "plate" }] });
    expect(only([a, b], PRINT, "solids_overlap").level).toBe("warn");
    // One of them in a group already: the other joins it. Both in one: no fix can be told, only what to do.
    expect(only([a, { ...b, options: { ...b.options, groupId: "g7" } }], CAD, "solids_overlap").fix!.operations[0].changes).toEqual({ groupId: "g7" });
  });
  it("two parts in one place at two thicknesses are not one part: it says what to change and offers no fix", () => {
    const issue = only([plate(), note("arm", 900, 100, 400, 200, { text: "Arm", solidThickness: 10 })], CAD, "solids_overlap");
    expect(issue.message).toBe("“Base plate” and “Arm” overlap at different heights. Give them the same thickness and height, then group them, or move them apart.");
    expect(issue.fix).toBeUndefined();
  });
  it("side by side, corner to corner, on top or in a pocket is not in one place", () => {
    for (const more of [note("b", 1000, 0, 100, 500), note("b", 1000, 500, 100, 100), note("b", 100, 100, 100, 100)]) expect(codes([plate(), more], CAD)).not.toContain("solids_overlap");
    // Grouped, the pocket stays the plate's when the peg stands in it.
    const g = { groupId: "g" }, pocket = note("pocket", 100, 100, 200, 200, { solidKind: "cut", solidDepth: 10, ...g }), peg = (base: number, size = 200) => note("peg", 100, 100, size, size, { solidBase: base, solidThickness: 40 });
    expect(codes([plate(g), pocket, peg(20)], CAD)).not.toContain("solids_overlap");
    expect(codes([plate(g), pocket, peg(15)], CAD)).toContain("solids_overlap");
    expect(codes([plate(g), pocket, peg(20, 220)], CAD)).toContain("solids_overlap");
  });
  it("a flat file cannot hold one part over another, a STEP file can", () => {
    const notes = [plate(), note("boss", 100, 100, 100, 100, { text: "Boss", solidThickness: 10 })];
    expect(only(notes, CUT, "solids_overlap")).toMatchObject({ level: "stop", noteIds: ["plate", "boss"], message: "“Boss” is above “Base plate”. A flat file would cut its outline out of “Base plate”. Export one part at a time, or make a STEP file." });
    expect(check(notes, CAD).ok).toBe(true);
  });
  it("many overlapping parts are told twenty times and then counted", () => {
    const found = check(Array.from({ length: 12 }, (_, i) => note(`n${i}`, i, 0, 100, 100)), CAD).issues.filter((i) => i.code === "solids_overlap");
    expect(found).toHaveLength(21);
    expect(found[20].message).toBe("46 more pairs of parts overlap.");
  });
  it("a cut STEP cannot hold: which part, which hole and what else to do", () => {
    const notes = [plate(), note("oval", 950, 100, 100, 60, { shape: "ellipse", solidKind: "cut" })];
    expect(only(notes, CAD, "curve_cut_not_exact")).toMatchObject({ level: "stop", noteIds: ["plate", "oval"], message: "A hole in “Base plate” crosses an edge or another hole along an oval or a free curve, and STEP cannot hold that exactly yet. Move the hole clear, use a circle or straight sides, or make a DXF or a 3MF file." });
    expect(check(notes, PRINT).ok).toBe(true);
    const oval = (id: string, x: number) => note(id, x, 0, 200, 100, { shape: "ellipse", groupId: "g", solidThickness: 5, text: id });
    expect(only([oval("a", 0), oval("b", 100)], CAD, "curve_cut_not_exact").message).toBe("The notes that make “a” meet along an oval or a free curve, and STEP cannot hold that exactly yet. Use circles and straight sides where they meet, or make a DXF or a 3MF file.");
  });
  it("more solids than a file holds, and what the drawing itself has wrong", () => {
    const grid = Array.from({ length: 1501 }, (_, i) => note(`n${i}`, (i % 50) * 200, Math.floor(i / 50) * 200, 100, 100));
    expect(only(grid, CAD, "too_complex").message).toBe("This slate has 1501 solids; one file holds up to 1500. Select some of the notes and export those.");
    expect(check(fixture("bow-tie").slate.nodes, PRINT)).toMatchObject({ ok: false });
  });
});

describe("what changes a file", () => {
  it("a thickness nobody set, unless the slate has one", () => {
    const loose = plate({ solidThickness: undefined });
    expect(only([loose], CUT, "thickness_automatic").message).toBe("Nobody has set the thickness of “Base plate”. It is 4 mm thick for now. Set the thickness you will make it in.");
    expect(only([loose, note("b", 2000, 0, 200, 20)], PRINT, "thickness_automatic").message).toBe("Nobody has set the thickness of “Base plate” and the part b. They are 2 mm to 4 mm thick for now. Set the thickness you will make it in.");
    expect(codes([loose], CUT, { ...MM, thickness: 60 })).not.toContain("thickness_automatic");
    expect(codes([plate()], CUT)).not.toContain("thickness_automatic");
    expect(codes([loose], { for: "game", format: "glb" })).not.toContain("thickness_automatic");
  });
  it("a hole narrower than the sheet is thick, in cut files only", () => {
    const notes = [plate(), note("h", 100, 100, 8, 8, { shape: "circle", solidKind: "cut" })];
    expect(only(notes, CUT, "small_feature")).toMatchObject({ level: "warn", noteIds: ["h"], mm: expect.closeTo(0.8, 3), message: "The hole h is 0.8 mm across. Many cutters need a hole at least as wide as the sheet is thick, 3 mm here. Ask your shop, or make it wider." });
    expect(codes(notes, CAD)).not.toContain("small_feature");
    expect(codes([plate(), note("h", 100, 100, 30, 30, { shape: "circle", solidKind: "cut" })], CUT)).not.toContain("small_feature");
    // A slot is as narrow as its narrow way, however it is turned.
    expect(only([plate(), note("slot", 300, 200, 200, 12, { solidKind: "cut", rotate: { rotationAngle: 30 } })], CUT, "small_feature").mm).toBeCloseTo(1.2, 3);
  });
  it("walls too thin to print, and parts narrower than their sheet", () => {
    expect(only([note("rib", 0, 0, 500, 5, { text: "Rib", solidThickness: 30 })], PRINT, "thin_part").message).toBe("“Rib” is only 0.5 mm wide at its narrowest. Most printers need at least 0.8 mm. Make it wider.");
    expect(only([plate({ solidThickness: 4 })], PRINT, "thin_part").message).toBe("“Base plate” is only 0.4 mm thick at its narrowest. Most printers need at least 0.8 mm. Make it thicker.");
    expect(only([note("rib", 0, 0, 500, 20, { text: "Rib", solidThickness: 30 })], CUT, "thin_part").message).toBe("“Rib” is 2 mm wide, less than its thickness of 3 mm. It may bend or tip while it is cut. Ask your shop, or make it wider.");
    expect(codes([plate()], PRINT)).not.toContain("thin_part");
  });
  it("what is left out of the file, by name or by number, and nothing about notes kept out on purpose", () => {
    const line = { id: "l", parentId: "plate", childId: "b", lineType: "straight", lineWidth: 2, lineColor: "#000000" };
    const notes = [plate({ lines: [line] }), note("b", 2000, 0, 100, 100, { solidThickness: 10 }), note("pic", 3000, 0, 100, 100, { image: "https://example.com/a.png", text: "Logo" }), note("off", 4000, 0, 100, 100, { hidden: true, text: "Secret" })];
    expect(only(notes, CAD, "words_left_out")).toMatchObject({ noteIds: ["plate", "pic"], message: "Words are not in files yet: those on 2 notes are left out." });
    expect(only(notes, CAD, "picture_left_out")).toMatchObject({ noteIds: ["pic"], message: "“Logo” is left out of this file. To give one a body, make it solid." });
    expect(only(notes, CAD, "lines_left_out").message).toBe("The line between notes is left out of this file. A GLB file keeps them.");
    expect(codes(notes, { for: "game", format: "glb" })).not.toContain("lines_left_out");
    expect(checkSolids(fixture("smart-component-board").model, { for: "game", format: "glb" }).issues.find((i) => i.code === "board_left_out")!.message).toBe("The smart component on this slate is left out of this file. Only notes become solids.");
    // Just looking at the slate in 3D leaves nothing out.
    expect(codes(notes, { for: "any" })).toEqual([]);
  });
  it("pockets a cut file leaves out", () => {
    const notes = [plate(), note("p", 100, 100, 100, 100, { solidKind: "cut", solidDepth: 10 })];
    expect(only(notes, CUT, "pockets_left_out")).toMatchObject({ noteIds: ["p"], message: "Holes that do not go through “Base plate” are left out of a DXF for a cutting service. Choose Workshop to keep them." });
    expect(only(notes, { for: "cut", format: "svg" }, "pockets_left_out").message).toBe("Holes that do not go through “Base plate” are left out of this file. A DXF for a workshop keeps them.");
    expect(codes(notes, CAD)).not.toContain("pockets_left_out");
  });
  it("curves, custom outlines, colors and loose pieces", () => {
    const oval = note("o", 0, 0, 300, 100, { shape: "ellipse", text: "Lid", solidThickness: 10 }), blob = note("c", 1000, 0, 1000, 1000, { shape: "M0 0H100V100H20Z", text: "Fin", solidThickness: 10, backgroundColor: "#ff0000" });
    expect(only([oval], CUT, "curve_approximated")).toMatchObject({ mm: 0.01, message: "Ovals and free curves in “Lid” are written as short lines, within 0.01 mm of the curve." });
    expect(codes([oval], CAD)).not.toContain("curve_approximated");
    expect(only([blob], CAD, "outline_rounded")).toMatchObject({ mm: expect.closeTo(0.05, 9), message: "The custom shape of “Fin” is kept to a tenth of a percent of its size, so its outline can be off by up to 0.05 mm. Built-in shapes are exact." });
    expect(only([oval, blob], { for: "print", format: "stl" }, "colors_may_drop").message).toBe("An STL file has no colors. Make a 3MF file to keep them.");
    expect(only([oval, blob], PRINT, "several_bodies").message).toBe("This file holds 2 separate pieces. If they should be one part, let them overlap and group them.");
  });
  it("sizes and volumes in the slate's own unit", () => {
    const { size, parts } = check([plate({ solidBase: 10 })], { for: "any" }, { v: 1, mmPerUnit: 2.54, unit: "in" });
    expect(size).toMatchObject({ x: expect.closeTo(100, 9), y: expect.closeTo(50, 9), z: expect.closeTo(3, 9), unit: "in" });
    expect(parts[0]).toMatchObject({ base: expect.closeTo(1, 9), thickness: expect.closeTo(3, 9), volume: expect.closeTo(15_000, 6) });
  });
  it("never says AI, and every sentence ends", () => {
    for (const f of solidFixtures()) for (const format of FORMATS) for (const { message } of checkSolids(f.model, { for: PURPOSE[format], format }).issues) if (message) {
      expect(message).not.toMatch(/\bAI\b|undefined|NaN|null|\[object/);
      expect(message).toMatch(/^[A-Z“0-9].*\.$/);
    }
  });
});

describe("rescaleOperations", () => {
  const notes = [plate({ solidBase: 5 }), note("a", 0, 0, 10, 10, { solidThickness: 30, solidBase: 5 }), note("b", 0, 0, 10, 10, { solidKind: "cut", solidDepth: 12 }), note("c", 0, 0, 10, 10)];
  it("keeps the thickness: what is set measures the same in real life, notes that change alike together", () => {
    const s = slate(notes, { ...MM, thickness: 30 }), next = { v: 1, mmPerUnit: 0.2, unit: "cm" } as const, plan = rescaleOperations(s, next, { keep: "thickness" });
    expect(plan).toEqual([
      { kind: "update_slate", changes: { space3d: { mmPerUnit: 0.2, unit: "cm", thickness: 15 } } },
      { kind: "update_nodes", target: { ids: ["plate", "a"] }, changes: { solid: { thickness: 15, base: 2.5 } } },
      { kind: "update_nodes", target: { ids: ["b"] }, changes: { solid: { depth: 6 } } },
    ]);
  });
  it("keeps the proportions, or has no scale to keep to: only the slate changes", () => {
    const only_ = [{ kind: "update_slate", changes: { space3d: { mmPerUnit: 0.2, unit: "mm" } } }], next = { v: 1, mmPerUnit: 0.2, unit: "mm" } as const;
    expect(rescaleOperations(slate(notes), next, { keep: "proportions" })).toEqual(only_);
    expect(rescaleOperations(slate(notes, null), next, { keep: "thickness" })).toEqual(only_);
  });
  it("names at most 200 notes in one change", () => {
    const many = Array.from({ length: 450 }, (_, i) => note(`n${i}`, i, 0, 10, 10, { solidThickness: 1000 }));
    const plan = rescaleOperations(slate(many), { v: 1, mmPerUnit: 0.02, unit: "mm" }, { keep: "thickness" });
    expect(plan.slice(1).map((o) => [o.target!.ids!.length, (o.changes!.solid as any).thickness])).toEqual([[200, 5000], [200, 5000], [50, 5000]]);
  });
  it("refuses a length that cannot be stored, names the note and says what to do, and never keeps another thickness than it was asked to", () => {
    let refusal: any;
    try { rescaleOperations(slate([plate(), note("thin", 2000, 0, 10, 10, { solidThickness: 1 })]), { v: 1, mmPerUnit: 0.0001, unit: "mm" }, { keep: "thickness" }); } catch (error) { refusal = error; }
    expect(refusal?.name).toBe("SolidRefusal");
    expect(refusal.issues).toMatchObject([{ code: "too_large", level: "stop", noteIds: ["plate"], message: expect.stringMatching(/“Base plate”.*30000 units.*0\.01 to 5000.*Give it another thickness/) }]);
  });
});
