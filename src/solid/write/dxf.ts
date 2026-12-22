/**
 * DXF R2000 (AC1015), in mm or inches, Y up, the drawing's lowest corner at 0, 0. A round hole is a CIRCLE; every other
 * outline is one closed LWPOLYLINE whose arcs are true arcs (a bulge), so a cutter gets no open ends and nothing twice.
 */
import { dxfText } from "../escape";
import { arcAngles, pointAt } from "../geom";
import type { Loop, P, SolidWriter } from "../types";
import { MM_PER, numberText } from "../units";
import { circleOf, flatDrawing, stop } from "./flat";

/** AutoCAD color numbers for pocket layers, in turn: blue, green, magenta, cyan, yellow. */
const COLORS = [5, 3, 6, 4, 2];
const CUT = "CUT";
const hex = (value: number) => value.toString(16).toUpperCase();

export const writeDxf: SolidWriter = async (model, options) => {
  const drawing = flatDrawing(model, { pockets: options.purpose === "workshop", straight: true });
  const scale = drawing.scale / (options.inch ? MM_PER.in : 1), decimals = options.inch ? 8 : 6;
  const num = (value: number, places = decimals) => numberText(value, places);
  const at = ([x, y]: P): [string, string] => [num((x - drawing.min[0]) * scale), num((y - drawing.min[1]) * scale)];

  const out: string[] = [];
  /** Group code and value, one to a line. */
  const put = (...pairs: Array<string | number>) => { for (const one of pairs) out.push(String(one)); };
  let last = 0x30;
  const layers = new Map<string, number>([["0", 7], [CUT, 7]]), entities: Array<string | number> = [];

  const draw = (loop: Loop, layer: string, name: string) => {
    const head = [5, hex(++last), 330, "1F", 100, "AcDbEntity", 8, layer], circle = circleOf(loop);
    if (circle) {
      const [x, y] = at(circle.c), r = num(circle.r * scale);
      if (r === "0") tooSmall(name);
      entities.push(0, "CIRCLE", ...head, 100, "AcDbCircle", 10, x, 20, y, 30, 0, 40, r);
      return;
    }
    // An arc of more than half a turn is two: past that a bulge grows without end.
    const halves = loop.flatMap((seg) => {
      if (seg.k !== "A" || Math.abs(arcAngles(seg).turn) <= Math.PI + 1e-9) return [seg];
      const mid = pointAt(seg, 0.5);
      return [{ ...seg, b: mid }, { ...seg, a: mid }];
    });
    const corners: Array<[x: string, y: string, bulge: string]> = [];
    halves.forEach((seg, i) => {
      const a = at(seg.a), b = at(halves[(i + 1) % halves.length].a);
      if (a[0] !== b[0] || a[1] !== b[1]) corners.push([...a, seg.k === "A" ? num(Math.tan(arcAngles(seg).turn / 4), 12) : "0"]);
    });
    if (corners.length < 2 || (corners.length === 2 && corners.every((corner) => corner[2] === "0"))) tooSmall(name);
    entities.push(0, "LWPOLYLINE", ...head, 100, "AcDbPolyline", 90, corners.length, 70, 1, 43, 0);
    for (const [x, y, bulge] of corners) entities.push(10, x, 20, y, ...(bulge === "0" ? [] : [42, bulge]));
  };
  const tooSmall = (name: string) => stop("scale_needed", model.solids.filter((solid) => solid.name === name), `${name} is too small to write at this real size. Check the real size.`);

  for (const { solid, outline, pockets } of drawing.parts) {
    for (const region of outline) for (const loop of [region.outer, ...region.holes]) draw(loop, CUT, solid.name);
    for (const { mm, regions } of pockets) {
      const layer = `POCKET_${num(mm, 3)}MM`;
      if (!layers.has(layer)) layers.set(layer, COLORS[(layers.size - 2) % COLORS.length]);
      for (const region of regions) for (const loop of [region.outer, ...region.holes]) draw(loop, layer, solid.name);
    }
  }

  const [right, top] = at(drawing.max);
  put(0, "SECTION", 2, "HEADER", 9, "$ACADVER", 1, "AC1015", 9, "$DWGCODEPAGE", 3, "ANSI_1252", 9, "$INSBASE", 10, 0, 20, 0, 30, 0);
  put(9, "$EXTMIN", 10, 0, 20, 0, 30, 0, 9, "$EXTMAX", 10, right, 20, top, 30, 0, 9, "$INSUNITS", 70, options.inch ? 1 : 4, 9, "$MEASUREMENT", 70, options.inch ? 0 : 1);
  put(9, "$PROJECTNAME", 1, dxfText(options.name, "Slate"), 9, "$HANDSEED", 5, hex(last + layers.size), 0, "ENDSEC");

  const table = (name: string, handle: string, count: number, ...more: Array<string | number>) => put(0, "TABLE", 2, name, 5, handle, 330, 0, 100, "AcDbSymbolTable", 70, count, ...more);
  const record = (type: string, handle: string, owner: string, kind: string, name: string, ...more: Array<string | number>) =>
    put(0, type, type === "DIMSTYLE" ? 105 : 5, handle, 330, owner, 100, "AcDbSymbolTableRecord", 100, `AcDb${kind}TableRecord`, 2, name, ...more);
  const endTable = () => put(0, "ENDTAB");
  put(0, "SECTION", 2, "CLASSES", 0, "ENDSEC", 0, "SECTION", 2, "TABLES");
  table("VPORT", "8", 1);
  const [width, height] = [Number(right), Number(top)];
  record("VPORT", "10", "8", "Viewport", "*Active", 70, 0, 10, 0, 20, 0, 11, 1, 21, 1, 12, num(width / 2), 22, num(height / 2), 13, 0, 23, 0, 14, 10, 24, 10, 15, 10, 25, 10, 16, 0, 26, 0, 36, 1, 17, 0, 27, 0, 37, 0,
    40, num(Math.max(width, height) * 1.1), 41, 1, 42, 50, 43, 0, 44, 0, 50, 0, 51, 0, 71, 0, 72, 1000, 73, 1, 74, 3, 75, 0, 76, 0, 77, 0, 78, 0);
  endTable();
  table("LTYPE", "5", 3);
  ["ByBlock", "ByLayer", "Continuous"].forEach((name, i) => record("LTYPE", (0x11 + i).toString(16), "5", "Linetype", name, 70, 0, 3, "", 72, 65, 73, 0, 40, 0));
  endTable();
  table("LAYER", "2", layers.size);
  for (const [name, color] of layers) record("LAYER", name === "0" ? "14" : hex(++last), "2", "Layer", name, 70, 0, 62, color, 6, "Continuous");
  endTable();
  table("STYLE", "3", 1);
  record("STYLE", "15", "3", "TextStyle", "Standard", 70, 0, 40, 0, 41, 1, 50, 0, 71, 0, 42, 2.5, 3, "txt", 4, "");
  endTable();
  table("VIEW", "6", 0);
  endTable();
  table("UCS", "7", 0);
  endTable();
  table("APPID", "9", 1);
  record("APPID", "16", "9", "RegApp", "ACAD", 70, 0);
  endTable();
  table("DIMSTYLE", "A", 1, 100, "AcDbDimStyleTable");
  record("DIMSTYLE", "17", "A", "DimStyle", "Standard", 70, 0);
  endTable();
  table("BLOCK_RECORD", "1", 2);
  record("BLOCK_RECORD", "1F", "1", "Block", "*Model_Space");
  record("BLOCK_RECORD", "1B", "1", "Block", "*Paper_Space");
  endTable();
  put(0, "ENDSEC", 0, "SECTION", 2, "BLOCKS");
  for (const [name, owner, begin, end] of [["*Model_Space", "1F", "20", "21"], ["*Paper_Space", "1B", "1C", "1D"]]) {
    put(0, "BLOCK", 5, begin, 330, owner, 100, "AcDbEntity", 8, 0, 100, "AcDbBlockBegin", 2, name, 70, 0, 10, 0, 20, 0, 30, 0, 3, name, 1, "");
    put(0, "ENDBLK", 5, end, 330, owner, 100, "AcDbEntity", 8, 0, 100, "AcDbBlockEnd");
  }
  put(0, "ENDSEC", 0, "SECTION", 2, "ENTITIES", ...entities, 0, "ENDSEC", 0, "SECTION", 2, "OBJECTS");
  put(0, "DICTIONARY", 5, "C", 330, 0, 100, "AcDbDictionary", 281, 1, 3, "ACAD_GROUP", 350, "D");
  put(0, "DICTIONARY", 5, "D", 330, "C", 100, "AcDbDictionary", 281, 1, 0, "ENDSEC", 0, "EOF");
  return { bytes: new TextEncoder().encode(`${out.join("\r\n")}\r\n`), bodies: drawing.bodies, warnings: drawing.warnings };
};
