/** checkSolids: every fixture's size, volume, pieces and refusals, and each warning with the words and the fix it gives. */
import { describe, expect, it } from "vitest";
import { checkSolids } from "../../src/solid/check";
import { resolveSolids } from "../../src/solid/resolve";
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
