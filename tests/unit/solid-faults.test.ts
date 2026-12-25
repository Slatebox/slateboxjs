/**
 * What a review of the geometry found (December 2026), each kept as a case: the wrong part, the lost hole and the stall
 * that were there. A file is right or it is refused with a reason that names the note, so each case is measured in the
 * check, in the STEP as OpenCascade reads it, in the 3MF and in what the view is given, against a volume worked out by hand.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { unzipSync } from "fflate";
import { OcctKernel, XCAFDocument } from "occt-wasm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { isSolidRefusal, loadKernel, solidEngine } from "../../src/solid";
import { auditMesh } from "../../src/solid/audit";
import { checkSolids } from "../../src/solid/check";
import { readColor } from "../../src/solid/color";
import { meshSolid } from "../../src/solid/mesh";
import { meshSolids } from "../../src/solid/meshes";
import { resolveSolids } from "../../src/solid/resolve";
import type { Kernel, SolidFormat, SolidRefusal } from "../../src/solid/types";
import { note, slate } from "../fixtures/solid/build.mjs";
import { DRAWN } from "../fixtures/solid/drawings";

let kernel: Kernel, occt: OcctKernel;
beforeAll(async () => {
  const file = readFileSync("node_modules/manifold-3d/manifold.wasm");
  kernel = await loadKernel(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer);
  occt = await OcctKernel.init({ wasm: resolve("node_modules/occt-wasm/dist/occt-wasm.wasm") });
});
afterAll(() => { occt[Symbol.dispose](); });
const engine = solidEngine({ kernel: async () => kernel }), text = (bytes: Uint8Array) => new TextDecoder().decode(bytes);
const write = (notes: any[], format: SolidFormat) => engine.write({ slate: slate(notes) as any, format });
/** Why no file is made; the test fails when one is. */
const refused = async (notes: any[], format: SolidFormat) => {
  let error: unknown;
  try { await write(notes, format); } catch (problem) { error = problem; }
  expect(isSolidRefusal(error), String(error)).toBe(true);
  return (error as SolidRefusal).issues.filter(({ level }) => level === "stop");
};
const stepVolume = (bytes: Uint8Array) => {
  const doc = XCAFDocument.fromSTEP(occt.getRawKernel() as any, text(bytes)), [root] = doc.getRoots(), top = doc.getLabelInfo(root);
  const shapes = (top.isAssembly ? doc.getChildren(root).map((child: any) => doc.getReferredLabel(child)) : [root]).map((label: any) => doc.getLabelInfo(label).shapeHandle);
  const sum = shapes.reduce((all: number, shape: any) => { expect(occt.isValid(shape)).toBe(true); return all + occt.getVolume(shape); }, 0);
  doc.close();
  occt.releaseAll();
  return sum;
};
const read3mf = (bytes: Uint8Array) => text(unzipSync(bytes)["3D/3dmodel.model"]).split("<object ").slice(1).map((object) => auditMesh({
  positions: Float64Array.from([...object.matchAll(/<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"/g)].flatMap((m) => m.slice(1).map(Number))),
  indices: Uint32Array.from([...object.matchAll(/<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"/g)].flatMap((m) => m.slice(1).map(Number))),
}));
/** Every way to it gives this many mm3; round: a part of it is a curve, which a mesh has in short sides. */
async function holds(notes: any[], want: number, round = 0) {
  const model = resolveSolids(slate(notes) as any), { parts } = checkSolids(model, { for: "any" }), near = (value: number, by: number, what: string) => expect(Math.abs(value - want), `${what}: ${value}`).toBeLessThan(by);
  near(parts.reduce((sum, { volume }) => sum + volume, 0), 1e-6, "check");
  near(stepVolume((await write(notes, "step")).bytes), 1e-5, "STEP");
  const meshes = read3mf((await write(notes, "3mf")).bytes);
  expect(meshes.every(({ ok }) => ok)).toBe(true);
  near(meshes.reduce((sum, { volume }) => sum + volume, 0), 0.01 + round, "3MF");
  near(model.solids.reduce((sum, solid) => sum + auditMesh(meshSolid(model, solid, { kernel })).volume, 0) / 1000, 0.01 + round, "view");
}
const plate = note("plate", 0, 0, 1000, 600), hole = (id: string, x: number, y: number, w: number, h: number, more = {}) => note(id, x, y, w, h, { solidKind: "cut", ...more });
const circle = (id: string, x: number, y: number, size: number, more = {}) => hole(id, x, y, size, size, { shape: "circle", ...more }), DISC = (r: number, deep = 3) => Math.PI * r * r * deep;

describe("1. a hole that touches the edge at a point", () => {
  const other = circle("round", 200, 200, 100);
  it("is still cut beside another hole, whatever its shape", async () => {
    await holds([plate, hole("d", 800, 200, 200, 200, { shape: "diamond" }), other], 18000 - 600 - DISC(5), 4);
    await holds([plate, circle("c", 800, 200, 200), other], 18000 - DISC(10) - DISC(5), 8);
    await holds([plate, hole("t", 700, 0, 200, 200, { shape: "triangle" }), other], 18000 - 600 - DISC(5), 4);
  });
  it("and so is the inner loop of a path that starts on its outline", async () => {
    for (const fillRule of ["nonzero", "evenodd"]) await holds([note("p", 0, 0, 1000, 1000, { shape: "M0 0H100V100H0Z M100 50L50 20L20 50L50 80Z", fillRule })], (10000 - 2400) * 3);
  });
});

it("2. blind holes of one depth that overlap are both cut where one runs over the edge", async () => {
  await holds([plate, hole("a", -50, 100, 300, 200, { solidDepth: 10 }), hole("b", 200, 150, 200, 100, { solidDepth: 10 })], 18000 - 500 - 150);
});

const EXPAND = "M21 11V3h-8l3.29 3.29-10 10L3 13v8h8l-3.29-3.29 10-10z";
describe("3. an outline with corners nearly on one line", () => {
  it("is whole on its own, beside others, and as a hole", async () => {
    const off = 0.01;
    for (const [notes, want] of [
      [[note("i", 0, 0, 720, 720, { shape: EXPAND })], 4435.2],
      [[note("i", 0, 0, 960, 960, { shape: `${EXPAND}M0 0h2v2h-2zM22 22h2v2h-2z` })], 4819.2],
      [[note("p", 0, 0, 1000, 1000), hole("i", -100, 100, 720, 720, { shape: EXPAND, solidDepth: 10 })], 28791.6],
    ] as Array<[any[], number]>) {
      const model = resolveSolids(slate(notes) as any);
      expect(checkSolids(model, { for: "any" }).parts[0].volume).toBeCloseTo(want, 0);
      expect(auditMesh(meshSolid(model, model.solids[0], { kernel })).volume / 1000).toBeCloseTo(want, 0);
      expect(Math.abs(read3mf((await write(notes, "3mf")).bytes).reduce((sum, { volume }) => sum + volume, 0) - stepVolume((await write(notes, "step")).bytes))).toBeLessThan(off);
    }
  });
  it("and so are two turned rectangles in a group", async () => {
    const g = { groupId: "g", solidBase: 0 }, notes = [note("a", 180, 290, 730, 520, { turn: 135, ...g }), note("b", 70, 90, 530, 230, g)];
    const model = resolveSolids(slate(notes) as any);
    expect(read3mf((await write(notes, "3mf")).bytes)[0].volume).toBeCloseTo(checkSolids(model, { for: "any" }).parts[0].volume, 1);
  });
});

it("4. a through hole inside a larger one leaves no plug, whatever its depth", async () => {
  const square = hole("s", 200, 150, 300, 300), inner = (more = {}) => circle("c", 300, 250, 100, more);
  await holds([plate, square, inner()], 15300);
  await holds([plate, square, inner({ solidDepth: 10 })], 15300);
  await holds([plate, square, hole("m", 250, 200, 200, 200), inner()], 15300);
  await holds([plate, hole("s", 200, 150, 300, 300, { solidDepth: 10 }), inner()], 18000 - 900 - DISC(5, 2), 4);
  expect(text((await write([plate, square, inner()], "dxf")).bytes).match(/\r\n(LWPOLYLINE|CIRCLE)\r\n/g)).toHaveLength(2);
});

it("5. two holes that share places on their borders are both holes", async () => {
  const score = "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 16H5l4-4 4 4 6-6zm0-8.5-6 6-4-4-4 4V5h14zM13.5 9V6H12v6h1.5zm3.7 3-2-3 2-3h-1.7l-2 3 2 3zM11 10.5H8.5v-.75H11V6H7v1.5h2.5v.75H7V12h4z";
  for (const turn of [0, 30]) {
    const notes = [note("i", 0, 0, 720, 720, { shape: score, turn })], step = stepVolume((await write(notes, "step")).bytes);
    expect(step).toBeCloseTo(9552.2, 0);
    expect(Math.abs(read3mf((await write(notes, "3mf")).bytes).reduce((sum, { volume }) => sum + volume, 0) - step)).toBeLessThan(5);
  }
});

/** Every color word of CSS and the ones for a page's own parts, as Chromium shows them on a light page (its highlight lets some of the page through). */
const NAMED =
  "accentcolor 0075ff,accentcolortext ffffff,activeborder 000000,activecaption ffffff,activetext ff0000,aliceblue f0f8ff,antiquewhite faebd7,appworkspace ffffff," +
  "aqua 00ffff,aquamarine 7fffd4,azure f0ffff,background ffffff,beige f5f5dc,bisque ffe4c4,black 000000,blanchedalmond ffebcd,blue 0000ff,blueviolet 8a2be2,brown a52a2a," +
  "burlywood deb887,buttonborder 000000,buttonface efefef,buttonhighlight efefef,buttonshadow efefef,buttontext 000000,cadetblue 5f9ea0,canvas ffffff,canvastext 000000," +
  "captiontext 000000,chartreuse 7fff00,chocolate d2691e,coral ff7f50,cornflowerblue 6495ed,cornsilk fff8dc,crimson dc143c,currentcolor 000000,cyan 00ffff," +
  "darkblue 00008b,darkcyan 008b8b,darkgoldenrod b8860b,darkgray a9a9a9,darkgreen 006400,darkgrey a9a9a9,darkkhaki bdb76b,darkmagenta 8b008b,darkolivegreen 556b2f," +
  "darkorange ff8c00,darkorchid 9932cc,darkred 8b0000,darksalmon e9967a,darkseagreen 8fbc8f,darkslateblue 483d8b,darkslategray 2f4f4f,darkslategrey 2f4f4f," +
  "darkturquoise 00ced1,darkviolet 9400d3,deeppink ff1493,deepskyblue 00bfff,dimgray 696969,dimgrey 696969,dodgerblue 1e90ff,field ffffff,fieldtext 000000," +
  "firebrick b22222,floralwhite fffaf0,forestgreen 228b22,fuchsia ff00ff,gainsboro dcdcdc,ghostwhite f8f8ff,gold ffd700,goldenrod daa520,gray 808080,graytext 808080," +
  "green 008000,greenyellow adff2f,grey 808080,highlight b3d7ff,highlighttext 000000,honeydew f0fff0,hotpink ff69b4,inactiveborder 000000," +
  "inactivecaption ffffff,inactivecaptiontext 808080,indianred cd5c5c,indigo 4b0082,infobackground ffffff,infotext 000000,ivory fffff0,khaki f0e68c,lavender e6e6fa," +
  "lavenderblush fff0f5,lawngreen 7cfc00,lemonchiffon fffacd,lightblue add8e6,lightcoral f08080,lightcyan e0ffff,lightgoldenrodyellow fafad2,lightgray d3d3d3," +
  "lightgreen 90ee90,lightgrey d3d3d3,lightpink ffb6c1,lightsalmon ffa07a,lightseagreen 20b2aa,lightskyblue 87cefa,lightslategray 778899,lightslategrey 778899," +
  "lightsteelblue b0c4de,lightyellow ffffe0,lime 00ff00,limegreen 32cd32,linen faf0e6,linktext 0000ee,magenta ff00ff,mark ffff00,marktext 000000,maroon 800000," +
  "mediumaquamarine 66cdaa,mediumblue 0000cd,mediumorchid ba55d3,mediumpurple 9370db,mediumseagreen 3cb371,mediumslateblue 7b68ee,mediumspringgreen 00fa9a," +
  "mediumturquoise 48d1cc,mediumvioletred c71585,menu ffffff,menutext 000000,midnightblue 191970,mintcream f5fffa,mistyrose ffe4e1,moccasin ffe4b5,navajowhite ffdead," +
  "navy 000080,oldlace fdf5e6,olive 808000,olivedrab 6b8e23,orange ffa500,orangered ff4500,orchid da70d6,palegoldenrod eee8aa,palegreen 98fb98,paleturquoise afeeee," +
  "palevioletred db7093,papayawhip ffefd5,peachpuff ffdab9,peru cd853f,pink ffc0cb,plum dda0dd,powderblue b0e0e6,purple 800080,rebeccapurple 663399,red ff0000," +
  "rosybrown bc8f8f,royalblue 4169e1,saddlebrown 8b4513,salmon fa8072,sandybrown f4a460,scrollbar ffffff,seagreen 2e8b57,seashell fff5ee,selecteditem b3d7ff," +
  "selecteditemtext 000000,sienna a0522d,silver c0c0c0,skyblue 87ceeb,slateblue 6a5acd,slategray 708090,slategrey 708090,snow fffafa,springgreen 00ff7f,steelblue 4682b4," +
  "tan d2b48c,teal 008080,thistle d8bfd8,threeddarkshadow 000000,threedface efefef,threedhighlight 000000,threedlightshadow 000000,threedshadow 000000,tomato ff6347," +
  "turquoise 40e0d0,violet ee82ee,visitedtext 551a8b,wheat f5deb3,white ffffff,whitesmoke f5f5f5,window ffffff,windowframe 000000,windowtext 000000,yellow ffff00," +
  "yellowgreen 9acd32";
it("6. every color word the browser knows is that color", () => {
  const all = NAMED.split(",").map((each) => each.split(" "));
  expect(all).toHaveLength(191);
  for (const [word, hex] of all) for (const said of [word, ` ${word.toUpperCase()} `]) expect([word, readColor(said)]).toEqual([word, [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).concat(1)]);
  expect(readColor("transparent")).toBeNull();
});

describe("7. a drawing that would take minutes", () => {
  const art = (inside: string) => note("art", 0, 0, 1000, 1000, { svgContent: `<svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">${inside}</svg>`, artwork: { v: 1, viewBox: [0, 0, 1000, 1000], fit: "meet", tokens: {} } });
  const bars = (n: number) => art(Array.from({ length: n }, (_, i) => `<rect x="${(i * 1000) / n}" y="0" width="${500 / n}" height="1000" fill="#f00"/>`).join("") + Array.from({ length: n }, (_, i) => `<rect x="0" y="${(i * 1000) / n}" width="1000" height="${500 / n}" fill="#0f0"/>`).join(""));
  const clips = (n: number, deep: number) => art(`<defs><clipPath id="c">${Array.from({ length: n }, (_, i) => `<path d="M${i * 4} ${i * 3}h400v300h-400z"/>`).join("")}</clipPath></defs>${'<g clip-path="url(#c)">'.repeat(deep)}${Array.from({ length: n }, (_, i) => `<rect x="${i}" y="${i}" width="${900 - i}" height="50"/>`).join("")}${"</g>".repeat(deep)}`);
  it("is refused by name, and takes nothing from the notes beside it", () => {
    for (const wild of [bars(200), clips(200, 20)]) {
      const { solids, flats, issues } = resolveSolids(slate([wild, note("other", 2000, 0, 100, 100)]) as any);
      expect(solids.map(({ id }) => id)).toEqual(["other"]);
      expect(flats).toMatchObject([{ noteId: "art", reason: "too_complex" }]);
      expect(issues).toMatchObject([{ code: "too_complex", level: "stop", noteIds: ["art"], message: expect.stringMatching(/^The note art has a drawing .*leave it flat\.$/), fix: { label: "Leave it out" } }]);
    }
  });
  it("and one that is only busy is made", () => {
    expect(resolveSolids(slate([bars(20)]) as any).solids).toHaveLength(40);
    expect(resolveSolids(slate([clips(50, 5)]) as any).issues).toEqual([]);
  });
});

it("8. a hole that clips a small label goes through the plate under it as well", async () => {
  const notes = [plate, note("label", 250, 200, 300, 60, { text: "M5", solidThickness: 5 }), circle("h", 200, 240, 100)], model = resolveSolids(slate(notes) as any);
  expect(model.cuts[0].solidIds).toEqual(["label", "plate"]);
  expect(model.solids.map(({ id, regions }) => [id, regions[0].holes.length])).toEqual([["plate", 1], ["label", 0]]);
  expect(model.issues).toEqual([]);
});

it("9. a piece whose every corner lies on its neighbors, run the other way round, is a piece", async () => {
  const flag = "M11 6H9V4h2zm4-2h-2v2h2zM9 14h2v-2H9zm10-4V8h-2v2zm0 4v-2h-2v2zm-6 0h2v-2h-2zm6-10h-2v2h2zm-6 4V6h-2v2zm-6 2V8h2V6H7V4H5v16h2v-8h2v-2zm8 2h2v-2h-2zm-4-2v2h2v-2zM9 8v2h2V8zm4 2h2V8h-2zm2-4v2h2V6z";
  const model = resolveSolids(slate([note("i", 0, 0, 720, 720, { shape: flag })]) as any), [part] = checkSolids(model, { for: "any" }).parts;
  // Thirteen squares of 2 and a pole of 20 square, in a path of 14 by 16 that fills the note.
  expect(model.solids[0].regions).toHaveLength(14);
  expect(part.volume).toBeCloseTo(((13 * 4 + 40) / (14 * 16)) * 72 * 72 * 3, 0);
});

describe("10. grouped notes a hair apart", () => {
  const pair = (gap: number) => [note("a", 0, 0, 500, 500, { groupId: "g" }), note("b", 500 + gap, 0, 500, 500, { groupId: "g" })];
  it("are counted as the files hold them", async () => {
    for (const [gap, bodies] of [[0, 1], [-0.01, 1], [0.001, 2], [0.01, 2], [0.019, 2], [0.05, 2]]) {
      const check = checkSolids(resolveSolids(slate(pair(gap)) as any), { for: "print", format: "3mf" });
      expect([gap, check.bodies, check.issues.some(({ code }) => code === "several_bodies")]).toEqual([gap, bodies, bodies > 1]);
      for (const format of ["step", "3mf"] as const) expect([gap, format, (await write(pair(gap), format)).bodies]).toEqual([gap, format, bodies]);
    }
  });
  it("and where nobody can tell, the exact files are refused with the gap as the reason, not a curve", async () => {
    for (const format of ["step", "dxf"] as const) {
      const [stop, ...more] = await refused(pair(0.00001), format);
      expect(more).toEqual([]);
      expect(stop).toMatchObject({ code: "edges_nearly_meet", noteIds: ["a", "b"], message: expect.stringMatching(/a hair apart.*Move one of them/) });
    }
    expect(checkSolids(resolveSolids(slate(pair(0.00001)) as any), { for: "any" }).issues).toMatchObject([{ code: "edges_nearly_meet", level: "warn" }]);
  });
});

describe("11. slates near the limits", () => {
  const time = (task: () => void) => { const start = performance.now(); task(); return performance.now() - start; };
  it("are made or refused in some seconds", () => {
    const grouped = Array.from({ length: 1500 }, (_, i) => note(`n${i}`, (i * 37) % 4000, (i * 91) % 4000, 200, 150, { groupId: "g", solidBase: 0, turn: i % 45 }));
    const holes = [note("p", 0, 0, 5000, 5000), ...Array.from({ length: 1400 }, (_, i) => note(`h${i}`, 100 + ((i * 3.1) % 1800), 100 + ((i * 9.1) % 1800), 200, 190, { shape: i % 2 ? "circle" : "ellipse", solidKind: "cut", ...(i % 3 ? { solidDepth: 5 + (i % 20) } : {}) }))];
    const nested = Array.from({ length: 7000 }, (_, i) => note(`n${i}`, i * 0.1, i * 0.1, 5000 - i * 0.2, 5000 - i * 0.2));
    for (const notes of [grouped, holes, nested]) expect(time(() => { checkSolids(resolveSolids(slate(notes) as any), { for: "any" }); })).toBeLessThan(45_000);
    const { solids, issues } = resolveSolids(slate(holes) as any);
    expect(solids).toEqual([]);
    expect(issues.at(-1)).toMatchObject({ code: "too_complex", level: "stop", message: expect.stringMatching(/^The part p has more notes and holes over each other than 3D can work out at once\./) });
  }, 150_000);
});

it("12. paints of one drawing that meet along a curve are cut out of each other, never told to be grouped", async () => {
  // Material's two-tone bug: the shade's edge runs along the body's.
  const paths = ["M15.83 9.65 15.46 9c-.3-.53-.71-.96-1.21-1.31l-.61-.42-.68-.16C12.63 7.04 12.32 7 12 7c-.31 0-.63.04-.94.11l-.74.18-.57.4c-.49.34-.91.79-1.21 1.31l-.37.65-.1.65c-.04.23-.07.48-.07.7v4c0 .22.03.47.07.7l.1.65.37.65c.72 1.24 2.04 2 3.46 2s2.74-.77 3.46-2l.37-.64.1-.65c.04-.24.07-.49.07-.71v-4c0-.22-.03-.47-.07-.7zM14 16h-4v-2h4zm0-4h-4v-2h4z", "M20 8h-2.81c-.45-.78-1.07-1.45-1.82-1.96L17 4.41 15.59 3l-2.17 2.17C12.96 5.06 12.49 5 12 5s-.96.06-1.41.17L8.41 3 7 4.41l1.62 1.63C7.88 6.55 7.26 7.22 6.81 8H4v2h2.09c-.05.33-.09.66-.09 1v1H4v2h2v1c0 .34.04.67.09 1H4v2h2.81c1.04 1.79 2.97 3 5.19 3s4.15-1.21 5.19-3H20v-2h-2.09c.05-.33.09-.66.09-1v-1h2v-2h-2v-1c0-.34-.04-.67-.09-1H20zm-4 4v3c0 .22-.03.47-.07.7l-.1.65-.37.65c-.72 1.24-2.04 2-3.46 2s-2.74-.77-3.46-2l-.37-.64-.1-.65C8.03 15.47 8 15.22 8 15v-4c0-.22.03-.47.07-.7l.1-.65.37-.65c.3-.52.72-.97 1.21-1.31l.57-.39.74-.18c.31-.08.63-.12.94-.12.32 0 .63.04.95.12l.68.16.61.42c.5.34.91.78 1.21 1.31l.38.65.1.65c.04.22.07.47.07.69zm-6 2h4v2h-4zm0-4h4v2h-4z"];
  const art = note("art", 0, 0, 960, 960, { svgContent: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">${paths.map((d, i) => `<path fill="${["#f00", "#00f"][i]}" d="${d}"/>`).join("")}</svg>`, artwork: { v: 1, viewBox: [0, 0, 24, 24], fit: "meet", tokens: {} } });
  expect((await write([art], "dxf")).bytes.length).toBeGreaterThan(1000);
});

it("a corner level with the middle of a shape is on one side of it only", async () => {
  // Found by the random plates while the rest was fixed: this plain triangle was refused.
  await holds([note("t", 476.96775924414396, 79.34808572754264, 745.7872105762362, 279.94718458503485, { shape: "triangle", turn: 90 })], (745.7872105762362 * 279.94718458503485 * 30) / 2000);
});

describe("the last check", () => {
  const notes = [plate, circle("h", 960, 200, 100, { solidDepth: 10 }), note("far", 2000, 0, 100, 100)], model = resolveSolids(slate(notes) as any);
  it("holds every mesh to the volume of its outlines: what a kernel leaves in, takes too much of or leaves open is no file", () => {
    expect(meshSolids(model, { kernel })).toHaveLength(2);
    const half = (mesh: any) => ({ ...mesh, indices: mesh.indices.slice(3) });
    const wrong: Array<[string, Kernel]> = [
      ["not cut", { ...kernel, subtract: (from) => from }],
      ["cut by something else", { ...kernel, subtract: (from, by) => kernel.subtract(from, by.map((mesh) => ({ ...mesh, positions: mesh.positions.map((v, i) => (i % 3 === 0 ? v - 1 : v)) as any }))) }],
      ["open", { ...kernel, subtract: (from, by) => half(kernel.subtract(from, by)) }],
      ["broken", { ...kernel, subtract: () => { throw new Error("no"); } }],
    ];
    for (const [what, bad] of wrong) {
      let error: any;
      try { meshSolids(model, { kernel: bad }); } catch (problem) { error = problem; }
      expect(isSolidRefusal(error), what).toBe(true);
      expect(error.issues, what).toMatchObject([{ level: "stop", noteIds: ["plate"], message: expect.stringMatching(/^“Part plate” can't be made exactly.*Move the hole/) }]);
    }
  });
  it("and the view leaves out that one part, and says which", async () => {
    const bad = solidEngine({ kernel: async () => ({ ...kernel, subtract: (from) => from }) }), { parts, issues } = await bad.build({ slate: slate(notes) as any });
    expect(parts.map(({ id }) => id)).toEqual(["far"]);
    expect(issues).toMatchObject([{ code: "too_complex", level: "warn", noteIds: ["plate"], message: expect.stringMatching(/^“Part plate” /) }]);
  });
});

it("a cylinder and a box that stand hold pi r r h and w d h when another program opens the file, with a hole through them too", async () => {
  const post = note("post", 0, 0, 1000, 1300, { shape: DRAWN.cylinder, solidForm: "cylinder", solidThickness: 900 }), crate = note("crate", 2000, 0, 800, 800, { shape: DRAWN.node, solidForm: "box", solidThickness: 640 });
  // (a mesh's sides stay within 0.02 mm of a circle of r mm: 4 / 3 of that share of it is missing)
  const short = (r: number, deep: number) => DISC(r, deep) * ((4 / 3) * (0.02 / r)) * 1.05, round = short(50, 90);
  await holds([post, crate], DISC(50, 90) + 80 * 80 * 64, round);
  await holds([post, circle("bore", 400, 550, 200)], DISC(50, 90) - DISC(10, 90), round);
  await holds([crate, circle("bore", 2300, 300, 200, { solidDepth: 100 })], 80 * 80 * 64 - DISC(10, 10), short(10, 10));
  const step = text((await write([post, circle("bore", 400, 550, 200)], "step")).bytes);
  expect([...new Set([...step.matchAll(/CYLINDRICAL_SURFACE\('',#\d+,([\d.]+)/g)].map(([, r]) => Number(r)))].sort((a, b) => a - b)).toEqual([10, 50]);
});
