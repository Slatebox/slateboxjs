/** Drawings as solids: what each filled path covers, in its own color, where the note draws it. */
import { readFileSync } from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";
import { artworkPieces } from "../../src/solid/artwork";
import { auditMesh } from "../../src/solid/audit";
import { loadKernel } from "../../src/solid/kernel";
import { flatArea } from "../../src/solid/loops";
import { meshSolids } from "../../src/solid/meshes";
import { regionsArea } from "../../src/solid/profile";
import { resolveSolids } from "../../src/solid/resolve";
import type { Kernel } from "../../src/solid/types";
import { note, rgba, slate } from "../fixtures/solid/build.mjs";
import { compareModels, fixture } from "../fixtures/solid/index.mjs";

let kernel: Kernel;
beforeAll(async () => {
  const file = readFileSync("node_modules/manifold-3d/manifold.wasm");
  kernel = await loadKernel(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer);
});
const VIEW = [0, 0, 100, 100];
const art = (inside: string, more: any = {}, box = [0, 0, 100, 100]) => note("a", box[0], box[1], box[2], box[3], {
  svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEW.join(" ")}">${inside}</svg>`,
  artwork: { fit: "meet", align: "xMidYMid", tokens: {}, viewBox: VIEW, v: 1, ...more.artwork }, ...more.note,
}) as any;
const areas = (one: any) => artworkPieces(one).map((piece) => regionsArea(piece.regions));
const box = (one: any) => { const all = artworkPieces(one).flatMap((p) => p.regions.flatMap((r) => r.outer.map((s) => s.a))); return [Math.min(...all.map((p) => p[0])), Math.min(...all.map((p) => p[1])), Math.max(...all.map((p) => p[0])), Math.max(...all.map((p) => p[1]))]; };

describe("artwork as solids", () => {
  it("is the fixture's badge, from the stored slate to the mesh", () => {
    const f = fixture("artwork-two-colors"), model = resolveSolids(f.slate);
    expect(compareModels(model, f.model)).toEqual([]);
    expect(artworkPieces(f.slate.nodes[0]).map((p) => p.exact)).toEqual([true, true]);
    const meshes = meshSolids(model, { toleranceMm: 0.002 });
    expect(meshes.map((mesh) => auditMesh(mesh).ok)).toEqual([true, true]);
    for (const mesh of meshes) expect(Math.abs(auditMesh(mesh).volume / f.volumes[mesh.id] - 1)).toBeLessThan(1.5e-4);
  });

  it("reads every shape SVG has", () => {
    const shapes: Array<[string, number]> = [
      ['<rect x="10" y="10" width="40" height="20"/>', 800], ['<rect width="50%" height="20" rx="5"/>', 1000 - (4 - Math.PI) * 25],
      ['<circle cx="50" cy="50" r="10"/>', Math.PI * 100], ['<ellipse cx="50" cy="50" rx="20" ry="10"/>', Math.PI * 200],
      ['<polygon points="0,0 40,0 40,30"/>', 600], ['<polyline points="0,0 40,0 40,30"/>', 600],
      ['<path d="M10 10h20v20h-20z"/>', 400], ['<path fill-rule="evenodd" d="M0 0H40V40H0ZM10 10H30V30H10Z"/>', 1200], ['<path d="M0 0H40V40H0ZM10 10H30V30H10Z"/>', 1600],
    ];
    for (const [markup, area] of shapes) expect(areas(art(markup)), markup).toEqual([expect.closeTo(area, 6)]);
    for (const nothing of ['<line x1="0" y1="0" x2="9" y2="9" stroke="#000"/>', '<path d="M0 0L10 0" fill="none" stroke="#000"/>', "<rect/>", '<g display="none"><rect width="9" height="9"/></g>', '<defs><rect width="9" height="9"/></defs>', '<rect width="9" height="9" fill="transparent"/>', '<g opacity="0"><rect width="9" height="9"/></g>']) expect(artworkPieces(art(nothing)), nothing).toEqual([]);
  });

  it("takes colors from the path, what holds it, a token or a gradient", () => {
    const colors = (inside: string, more?: any) => artworkPieces(art(inside, more)).map((p) => p.color.map((v) => +v.toFixed(3)));
    expect(colors('<rect width="9" height="9"/>')).toEqual([[0, 0, 0, 1]]);
    expect(colors('<g fill="#ff0000" opacity="0.5"><rect width="9" height="9" fill-opacity="0.5"/></g>')).toEqual([[1, 0, 0, 0.25]]);
    expect(colors('<g color="#00ff00"><rect width="9" height="9" fill="currentColor"/></g>')).toEqual([[0, 1, 0, 1]]);
    expect(colors('<rect width="9" height="9" fill="#ff0000" data-sb-token-fill="brand"/>', { artwork: { tokens: { brand: "#0000ff" } } })).toEqual([[0, 0, 1, 1]]);
    expect(colors('<linearGradient id="g"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><linearGradient id="h" href="#g"/><rect width="9" height="9" fill="url(#h)"/>')).toEqual([[0.5, 0.5, 0.5, 1]]);
  });

  it("follows transforms, a mirror too, and the note's fit, alignment and turn", () => {
    expect(box(art('<g transform="translate(10 20) scale(2)"><rect width="10" height="5"/></g>'))).toEqual([10, -30, 30, -20]);
    expect(box(art('<rect width="10" height="20" transform="rotate(90 0 0) translate(0 -40)"/>'))).toEqual([20, -10, 40, 0].map((v) => expect.closeTo(v, 9)));
    // An L, mirrored: still counter-clockwise, its foot on the other side.
    const mirrored = artworkPieces(art('<path transform="matrix(-1 0 0 1 100 0)" d="M0 0H10V30H40V40H0Z"/>'))[0].regions;
    expect(regionsArea(mirrored)).toBeCloseTo(700, 6);
    expect(box(art('<path transform="matrix(-1 0 0 1 100 0)" d="M0 0H10V30H40V40H0Z"/>'))).toEqual([60, -40, 100, 0]);
    const fit = (fit: string, align = "xMidYMid") => box(art('<rect width="100" height="100"/>', { artwork: { fit, align } }, [0, 0, 200, 100]));
    expect(fit("meet")).toEqual([50, -100, 150, 0]);
    expect(fit("meet", "xMinYMid")).toEqual([0, -100, 100, 0]);
    expect(fit("meet", "xMaxYMax")).toEqual([100, -100, 200, 0]);
    expect(fit("none")).toEqual([0, -100, 200, 0]);
    // It fills the note and what is over is cut at the note's border.
    expect(fit("slice")).toEqual([0, -100, 200, 0]);
    const turned = artworkPieces(art('<rect width="20" height="100"/>', { note: { rotate: { rotationAngle: 90 } } }))[0].regions[0].outer.map((s) => s.a);
    // Its left strip is on top after a quarter turn clockwise.
    expect([Math.min(...turned.map((p) => p[1])), Math.max(...turned.map((p) => p[1]))]).toEqual([expect.closeTo(-20, 9), expect.closeTo(0, 9)]);
  });

  it("later paint takes its place out of earlier paint, a covered path is counted, and nothing is counted twice", () => {
    const pieces = artworkPieces(art('<rect width="20" height="20" x="30" y="30" fill="#ff0000"/><rect width="60" height="60" x="20" y="20" fill="#00ff00"/><circle cx="50" cy="50" r="10" fill="#0000ff"/>'));
    expect(pieces.map((p) => [p.n, p.exact, p.color])).toEqual([[2, true, rgba("#00ff00")], [3, true, rgba("#0000ff")]]);
    expect(pieces.map((p) => regionsArea(p.regions))).toEqual([expect.closeTo(3600 - Math.PI * 100, 6), expect.closeTo(Math.PI * 100, 6)]);
  });

  it("paint that can be seen through takes in the color it wholly covers", () => {
    const blob = 'd="M25 0C40 0 50 10 50 20C50 35 35 40 25 40C10 40 0 30 0 17C0 7 10 0 25 0Z"', pieces = artworkPieces(art(`<path ${blob} fill="#0000ff"/><path ${blob} fill="#ff0000" fill-opacity="0.25"/>`));
    expect(pieces).toMatchObject([{ n: 2, exact: true, color: [0.25, 0, 0.75, 1] }]);
  });

  it("curves that cross go through the kernel, and the parts still add up to what is painted", () => {
    const blob = (x: number, y: number, fill: string) => `<path transform="translate(${x} ${y})" fill="${fill}" d="M25 0C40 0 50 10 50 20C50 35 35 40 25 40C10 40 0 30 0 17C0 7 10 0 25 0Z"/>`;
    const one = art(blob(5, 10, "#ff0000") + blob(30, 25, "#00ff00") + blob(20, 45, "#0000ff"), {}, [0, 0, 1000, 1000]), pieces = artworkPieces(one);
    expect(pieces.map((p) => p.exact)).toEqual([false, false, true]);
    const meshes = meshSolids(resolveSolids(slate([one])), { kernel, toleranceMm: 0.005 }), sum = meshes.reduce((all, mesh) => all + auditMesh(mesh).volume, 0) / 30;
    expect(meshes.map((mesh) => mesh.id)).toEqual(["a#1", "a#2", "a#3"]);
    const covered = flatArea(pieces.flatMap((p) => p.regions), []);
    expect(Math.abs(sum / covered - 1)).toBeLessThan(1e-3);
    expect(sum).toBeLessThan(3 * regionsArea(pieces[2].regions) * 0.95);
  });

  it("a drawing with more overlapping curves than the kernel can take in time is refused, by name and soon", () => {
    let s = 7;
    const at = () => { s = (s * 16807) % 2147483647; return ((s / 2147483647) * 90).toFixed(2); };
    const crowd = (n: number) => art(Array.from({ length: n }, () => `<path transform="translate(${at()} ${at()}) scale(.4)" d="M25 0C40 0 50 10 50 20C50 35 35 40 25 40C10 40 0 30 0 17C0 7 10 0 25 0Z"/>`).join("")), start = performance.now();
    expect(artworkPieces(crowd(30)).length).toBe(30);
    const { solids, flats, issues } = resolveSolids(slate([crowd(800)]));
    expect(performance.now() - start).toBeLessThan(5000);
    expect(solids).toEqual([]);
    expect(flats).toMatchObject([{ noteId: "a", reason: "too_complex" }]);
    expect(issues).toMatchObject([{ code: "too_complex", level: "stop", noteIds: ["a"], message: expect.stringMatching(/^The note a has a drawing with more shapes over each other.*simpler drawing/) }]);
  });

  it("a clip in its shape's own units cuts that shape, and a drawing with one on a group is refused, not made whole", () => {
    const clip = '<defs><clipPath id="c" clipPathUnits="objectBoundingBox"><rect width=".5" height="1"/></clipPath></defs>';
    expect(areas(art(`${clip}<rect x="20" y="10" width="40" height="30" clip-path="url(#c)"/>`))).toEqual([expect.closeTo(600, 6)]);
    expect(resolveSolids(slate([art(`${clip}<g clip-path="url(#c)"><rect x="20" y="10" width="40" height="30"/></g>`)])).issues).toMatchObject([{ code: "too_complex", level: "stop", noteIds: ["a"] }]);
  });

  it("a path that crosses itself is filled as SVG fills it", () => {
    // A bow whose lines cross at 60, 60: a triangle 30 by 60 at the left, and one a third of its size each way at the right.
    expect(areas(art('<path d="M0 0L80 80V70L0 30Z"/>'))).toEqual([expect.closeTo(30 * 60 / 2 + 10 * 20 / 2, 6)]);
    // An even one, whose halves cancel out as an area: two triangles of 80 by 40.
    expect(areas(art('<path d="M0 0L80 80V0L0 80Z"/>'))).toEqual([expect.closeTo(3200, 6)]);
    // Gone round twice, then once the other way: still filled, and evenodd leaves the first out.
    const rounds = "M0 0H40V40H0ZM10 10H50V50H10Z";
    expect(areas(art(`<path d="${rounds}"/>`))).toEqual([expect.closeTo(1600 * 2 - 900, 6)]);
    expect(areas(art(`<path fill-rule="evenodd" d="${rounds}"/>`))).toEqual([expect.closeTo(1600 * 2 - 1800, 6)]);
    const star = "M50 0L79.389 90.451L2.447 34.549H97.553L20.611 90.451Z", R = 50, phi = (1 + Math.sqrt(5)) / 2, r = R / phi / phi;
    // A five-pointed star: ten triangles from the middle, between a point at R and a dent at r. evenodd leaves its middle out.
    const whole = 10 * 0.5 * R * r * Math.sin(Math.PI / 5), middle = 5 * 0.5 * r * r * Math.sin((2 * Math.PI) / 5);
    expect(areas(art(`<path d="${star}"/>`))).toEqual([expect.closeTo(whole, 1)]);
    expect(areas(art(`<path fill-rule="evenodd" d="${star}"/>`))).toEqual([expect.closeTo(whole - middle, 1)]);
  });

  it("is cut by a clip path", () => {
    const half = '<clipPath id="c"><rect width="50" height="100"/></clipPath>';
    expect(areas(art(`${half}<circle cx="50" cy="50" r="20" clip-path="url(#c)"/>`))).toEqual([expect.closeTo(Math.PI * 200, 6)]);
    expect(areas(art(`${half}<g clip-path="url(#c)"><ellipse cx="50" cy="50" rx="30" ry="20"/></g>`, {}, [0, 0, 1000, 1000]))).toEqual([expect.closeTo(Math.PI * 30000, -2)]);
  });

  it("a shape from before artwork notes is stretched to fill its note", () => {
    const old = (svgContent: string) => note("a", 0, 0, 200, 100, { svgContent }) as any;
    const icon = '<?xml version="1.0"?><!-- x --><svg role="img" class="icon" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xml:space="preserve" viewBox="0 0 24 24"><title>Icon</title><path class="a" d="M4 4H12V20H4Z"/></svg>';
    // A style sheet could say anything: not read, so the note stays flat.
    expect(artworkPieces(old(icon.replace("<path", "<style>.a{display:none}</style><path")))).toEqual([]);
    for (const markup of [icon, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M4 4H12V20H4Z"/></svg>', '<path d="M4 4H12V20H4Z"/>']) expect(box(old(markup)), markup).toEqual([0, -100, 200, 0]);
  });

  it("reads style attributes, single quotes and comments", () => {
    expect(artworkPieces(art("<!-- <rect width='9' height='9'/> --><g style='fill: #00ff00; fill-opacity:.5'><rect width='10' height='10' style=\"fill:#ff0000;fill:color(display-p3 1 0 0)\"/></g>"))).toMatchObject([{ color: [1, 0, 0, 0.5] }]);
  });

  it("broken or hostile markup takes no time", () => {
    const start = performance.now(), n = 200_000;
    for (const one of ["<a", "<!--", '<a "', "<a b='", "<g>", "</g>", " ", "a", "a=", "(", "a("]) {
      const long = one.repeat(n / one.length);
      for (const inside of [long, `<path d="${long.replace(/[<"]/g, "")}"/>`, `<g transform="${long.replace(/[<"]/g, "")}" style="${long.replace(/[<"]/g, "")}"/>`]) expect(() => { try { artworkPieces(art(inside)); } catch (error) { if (!(error instanceof RangeError)) throw error; } }).not.toThrow();
    }
    expect(performance.now() - start).toBeLessThan(5000);
  }, 60_000);

  it("gives nothing for a drawing it may not read, and never throws", () => {
    for (const svgContent of ["", "<svg", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9"><style>path{fill:red}</style><path d="M0 0H9V9Z"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9"><g><path d="M0 0H9V9Z"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9"><path d="MNaN,NaN"/></svg>']) {
      expect(artworkPieces(note("a", 0, 0, 100, 100, { svgContent }) as any)).toEqual([]);
      expect(artworkPieces(note("a", 0, 0, 100, 100, { svgContent, artwork: { fit: "meet", align: "xMidYMid", tokens: {}, viewBox: VIEW, v: 1 } }) as any)).toEqual([]);
    }
  });
});
