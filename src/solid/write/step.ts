/**
 * STEP AP214 (ISO 10303-21), millimeters: one product per part with its name and color, one solid per body, and an
 * assembly over them when there are several parts. A line's wall is a plane, an arc's a cylinder, an oval's or a Bezier
 * curve's that curve carried straight up. Nothing is made of facets.
 *
 * Two faces that meet share one EDGE_CURVE, used once each way, and edges that meet share one VERTEX_POINT; readers call
 * a solid open otherwise. Every place is rounded before anything is worked out from it: to 9 decimals of a millimeter, not
 * the 6 of the flat files. At 6, OpenCascade called one part in ten of a seeded set of crossing arcs invalid, because it
 * looks for where two arcs really meet; at 9, none of 3,000.
 */
import { fan, nest, settled, trace } from "../arrange";
import { stepText } from "../escape";
import { arcAngles, pointAt, reverseSeg } from "../geom";
import { sidesAt, terrace, type Side, type Wall } from "../terrace";
import type { P, Seg, Solid, SolidWriter } from "../types";
import { numberText } from "../units";
import { firstOverlap, overlapping, readyToMake, stop } from "./flat";

/** How closely the numbers in the file fit each other, in mm; and the shortest edge that still means something. */
const FIT = "1.E-06", SHORTEST = 1e-4, PLACES = 9;

/** A STEP REAL always has a point. */
const real = (value: number, places = PLACES) => { const text = numberText(value, places); return text.includes(".") ? text : `${text}.`; };
const refs = (ids: string[]) => { let out = ""; ids.forEach((id, i) => { out += (i ? "," : "") + (i && i % 12 === 0 ? "\n" : "") + id; }); return `(${out})`; };

/** The entities of a file: each gets a number, and one that says the same as another is that one. */
class Entities {
  readonly lines: string[] = [];
  private known = new Map<string, string>();
  add(text: string): string {
    this.lines.push(`#${this.lines.length + 1}=${text};`);
    return `#${this.lines.length}`;
  }
  one(text: string): string {
    let id = this.known.get(text);
    if (!id) this.known.set(text, (id = this.add(text)));
    return id;
  }
  point = (x: number, y: number, z: number) => this.one(`CARTESIAN_POINT('',(${real(x)},${real(y)},${real(z)}))`);
  direction = (x: number, y: number, z: number) => this.one(`DIRECTION('',(${real(x, 15)},${real(y, 15)},${real(z, 15)}))`);
  axes = (point: string, z: string, x: string) => this.one(`AXIS2_PLACEMENT_3D('',${point},${z},${x})`);
}

const rounded = (value: number) => Number(numberText(value, PLACES));

/** One part's bodies. → the ids of its MANIFOLD_SOLID_BREPs */
function bodies(file: Entities, solid: Solid, walls: Wall[], scale: number): string[] {
  const flat = ([x, y]: P): P => [rounded(x * scale), rounded(y * scale)], base = solid.base;
  const height = (z: number) => rounded((base + z) * scale);
  const up = file.direction(0, 0, 1), down = file.direction(0, 0, -1), east = file.direction(1, 0, 0);

  // Which walls stand at each corner, and the heights at which something begins or ends there.
  const at = new Map<number, Wall[]>();
  for (const wall of walls) for (const v of [wall.u, wall.v]) { const list = at.get(v); if (list) list.push(wall); else at.set(v, [wall]); }
  const levels = new Map([...at].map(([v, list]) => [v, [...new Set(list.flatMap((wall) => [wall.low, wall.high]))].sort((a, b) => a - b)]));
  /**
   * The upright edge that a wall has at a corner between two levels: walls that hold one piece of material share it. Where
   * outlines touch at a point there are two such edges in one place, on the same corners: OpenCascade takes that for
   * sound, and corners of their own for outlines that cross.
   */
  const uprights = new Map<string, string>(), place = new Map(walls.map((wall, i) => [wall, i]));
  for (const [v, list] of at) levels.get(v)!.slice(1).forEach((top, i) => {
    const low = levels.get(v)![i], beside = list.filter((wall) => wall.low <= low && wall.high >= top);
    const round = beside.length > 2 ? fan(v, beside) as Wall[] : beside;
    round.forEach((wall, n) => {
      // Material is on a wall's left, so it lies between one that leaves and the next one round, which arrives.
      const leaves = wall.u === v ? n : (n + round.length - 1) % round.length;
      if (round.length > 2 && round[leaves].u !== v) throw new Error("The walls at a corner do not close.");
      uprights.set(`${place.get(wall)}:${v}:${i}`, `${v}:${i}:${round.length > 2 ? leaves : 0}`);
    });
  });

  // Caps: one for each closed outline at each height; seen from below for the underside.
  const caps: Array<{ z: number; under: boolean; outer: Side[]; holes: Side[][] }> = [];
  for (const z of new Set(walls.flatMap((wall) => (wall.low > 0 ? [wall.low, wall.high] : [wall.high])))) for (const one of nest(trace(sidesAt(walls, z)))) caps.push({ z, under: false, ...one });
  for (const one of nest(trace(sidesAt(walls, 0, true)))) caps.push({ z: 0, under: true, ...one });

  // Walls and caps that share an edge are one body.
  const parent = walls.map((_, i) => i);
  const root = (i: number): number => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
  const same = (a: number, b: number) => { parent[root(a)] = root(b); };
  const first = new Map<string, number>();
  for (const [key, edge] of uprights) { const wall = Number(key.split(":")[0]); if (first.has(edge)) same(wall, first.get(edge)!); else first.set(edge, wall); }
  for (const cap of caps) for (const side of [cap.outer, ...cap.holes].flat()) same(place.get(side.wall)!, place.get(cap.outer[0].wall)!);

  const vertices = new Map<string, string>(), edges = new Map<string, string>(), faces = new Map<number, string[]>();
  const spot = new Map<number, P>();
  for (const wall of walls) { spot.set(wall.u, flat(wall.seg.a)); spot.set(wall.v, flat(wall.seg.b)); }
  const vertex = (body: number, v: number, z: number) => {
    const key = `${body}:${v}:${z}`;
    let id = vertices.get(key);
    if (!id) vertices.set(key, (id = file.add(`VERTEX_POINT('',${file.point(...spot.get(v)!, height(z))})`)));
    return id;
  };
  const line = (from: string, x: number, y: number, z: number) => file.add(`LINE('',${from},${file.one(`VECTOR('',${file.direction(x, y, z)},1.)`)})`);
  const across = (a: P, b: P): P => { const long = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / long, (b[1] - a[1]) / long]; };
  const tooSmall = () => stop("scale_needed", [solid], `${solid.name} is too small to write at this real size. Check the real size.`);

  /** A curve at a height. Arcs and ovals go counter-clockwise. */
  const curve = (seg: Seg, u: number, z: number): string => {
    const h = height(z);
    if (seg.k === "L") return line(file.point(...spot.get(u)!, h), ...across(flat(seg.a), flat(seg.b)), 0);
    if (seg.k === "C") return file.add(`B_SPLINE_CURVE_WITH_KNOTS('',3,${refs([flat(seg.a), flat(seg.c1), flat(seg.c2), flat(seg.b)].map((p) => file.point(...p, h)))},.UNSPECIFIED.,.F.,.F.,(4,4),(0.,1.),.UNSPECIFIED.)`);
    const center = file.point(...flat(seg.c), h);
    if (seg.k === "A") return file.add(`CIRCLE('',${file.axes(center, up, east)},${real(seg.r * scale)})`);
    // The longer half first: an oval in OpenCascade can be no other way.
    const [rx, ry, phi] = seg.rx >= seg.ry ? [seg.rx, seg.ry, seg.phi] : [seg.ry, seg.rx, seg.phi + Math.PI / 2];
    return file.add(`ELLIPSE('',${file.axes(center, up, file.direction(Math.cos(phi), Math.sin(phi), 0))},${real(rx * scale)},${real(ry * scale)})`);
  };
  /** Whether the curve above runs from v to u. */
  const backward = (seg: Seg) => (seg.k === "A" && !seg.ccw) || (seg.k === "E" && seg.t1 < seg.t0);
  const oriented = (edge: string, forward: boolean) => file.add(`ORIENTED_EDGE('',*,*,${edge},${forward ? ".T." : ".F."})`);
  const curves = new Map<string, string>();
  /** The edge along a wall's foot or its top, from u to v or back. */
  const level = (i: number, z: number, forward: boolean): string => {
    const wall = walls[i], key = `${i}:${z}`, back = backward(wall.seg);
    let id = edges.get(key);
    if (!id) {
      const [from, to] = back ? [wall.v, wall.u] : [wall.u, wall.v], seg = back ? reverseSeg(wall.seg) : wall.seg, drawn = curve(seg, from, z);
      curves.set(key, drawn);
      edges.set(key, (id = file.add(`EDGE_CURVE('',${vertex(root(i), from, z)},${vertex(root(i), to, z)},${drawn},.T.)`)));
    }
    return oriented(id, forward !== back);
  };
  /** The upright edges of a wall at one end, going up or down. */
  const upright = (i: number, v: number, climbs: boolean): string[] => {
    const wall = walls[i], stops = levels.get(v)!, out: string[] = [];
    for (let n = 0; n + 1 < stops.length; n++) {
      if (stops[n] < wall.low || stops[n + 1] > wall.high) continue;
      const key = uprights.get(`${i}:${v}:${n}`)!;
      let id = edges.get(key);
      if (!id) {
        if (height(stops[n + 1]) - height(stops[n]) < SHORTEST) tooSmall();
        const curve = line(file.point(...spot.get(v)!, height(stops[n])), 0, 0, 1);
        edges.set(key, (id = file.add(`EDGE_CURVE('',${vertex(root(i), v, stops[n])},${vertex(root(i), v, stops[n + 1])},${curve},.T.)`)));
      }
      out.push(oriented(id, climbs));
    }
    return climbs ? out : out.reverse();
  };
  const face = (body: number, bounds: string[][], surface: string, sense: boolean) => {
    const list = bounds.map((loop, i) => file.add(`FACE_${i ? "" : "OUTER_"}BOUND('',${file.add(`EDGE_LOOP('',${refs(loop)})`)},.T.)`));
    const id = file.add(`ADVANCED_FACE('',${refs(list)},${surface},${sense ? ".T." : ".F."})`), known = faces.get(body);
    if (known) known.push(id); else faces.set(body, [id]);
  };

  walls.forEach((wall, i) => {
    const { seg } = wall, a = spot.get(wall.u)!, b = spot.get(wall.v)!;
    const long = Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), seg.k === "L" ? 0 : Math.hypot(...((m: P) => [m[0] - a[0], m[1] - a[1]] as P)(flat(pointAt(seg, 0.5)))));
    if (long < SHORTEST || height(wall.high) - height(wall.low) < SHORTEST) tooSmall();
    const loop = [level(i, wall.low, true), ...upright(i, wall.v, true), level(i, wall.high, false), ...upright(i, wall.u, false)];
    const foot = height(wall.low);
    if (seg.k === "L") {
      const [x, y] = across(a, b);
      face(root(i), [loop], file.add(`PLANE('',${file.axes(file.point(...a, foot), file.direction(y, -x, 0), file.direction(x, y, 0))})`), true);
    } else if (seg.k === "A") {
      // A cylinder faces away from its axis; the wall of a hole faces it.
      face(root(i), [loop], file.one(`CYLINDRICAL_SURFACE('',${file.axes(file.point(...flat(seg.c), height(0)), up, east)},${real(seg.r * scale)})`), seg.ccw);
    } else {
      face(root(i), [loop], file.add(`SURFACE_OF_LINEAR_EXTRUSION('',${curves.get(`${i}:${wall.low}`)},${file.one(`VECTOR('',${up},1.)`)})`), !backward(seg));
    }
  });
  for (const { z, under, outer, holes } of caps) {
    const round = (path: Side[]) => {
      const used = path.map((side) => level(place.get(side.wall)!, z, (side.u === side.wall.u) !== under));
      return under ? used.reverse() : used;
    };
    face(root(place.get(outer[0].wall)!), [outer, ...holes].map(round), file.one(`PLANE('',${file.axes(file.point(0, 0, height(z)), under ? down : up, east)})`), true);
  }
  return [...faces.values()].map((list) => file.add(`MANIFOLD_SOLID_BREP('${stepText(solid.name)}',${file.add(`CLOSED_SHELL('',${refs(list)})`)})`));
}

export const writeStep: SolidWriter = async (model, options) => {
  const scale = readyToMake(model), file = new Entities();
  const both = firstOverlap(model);
  if (both) stop("solids_overlap", both, overlapping(...both));

  const app = file.add("APPLICATION_CONTEXT('core data for automotive mechanical design processes')");
  file.add(`APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,${app})`);
  const productContext = file.add(`PRODUCT_CONTEXT('',${app},'mechanical')`), definitionContext = file.add(`PRODUCT_DEFINITION_CONTEXT('part definition',${app},'design')`);
  const mm = file.add("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"), radian = file.add("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"), steradian = file.add("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())");
  const fit = file.add(`UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(${FIT}),${mm},'distance_accuracy_value','confusion accuracy')`);
  const context = file.add(`(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((${fit}))GLOBAL_UNIT_ASSIGNED_CONTEXT((${mm},${radian},${steradian}))REPRESENTATION_CONTEXT('','3D'))`);
  /** A place of its own for each representation: an assembly pairs them. */
  const origin = () => file.add(`AXIS2_PLACEMENT_3D('',${file.point(0, 0, 0)},${file.direction(0, 0, 1)},${file.direction(1, 0, 0)})`);
  const product = (id: string, name: string, kind: string, items: (place: string) => string[]) => {
    const made = file.add(`PRODUCT('${id}','${stepText(name)}','',(${productContext}))`);
    file.add(`PRODUCT_RELATED_PRODUCT_CATEGORY('part',$,(${made}))`);
    const definition = file.add(`PRODUCT_DEFINITION('design','',${file.add(`PRODUCT_DEFINITION_FORMATION('','',${made})`)},${definitionContext})`);
    const place = origin(), shape = file.add(`${kind}('',${refs([place, ...items(place)])},${context})`);
    file.add(`SHAPE_DEFINITION_REPRESENTATION(${file.add(`PRODUCT_DEFINITION_SHAPE('','',${definition})`)},${shape})`);
    return { definition, place, shape };
  };

  let count = 0;
  const styled: string[] = [], parts: Array<{ definition: string; place: string; shape: string; solid: Solid }> = [];
  model.solids.forEach((solid) => {
    const walls = terrace(solid), made: string[] = [];
    // Worked out before the product is begun: a part that a hole takes away whole is left out.
    const list = walls?.length ? settled(() => bodies(file, solid, walls, scale)) : walls && [];
    if (!list) { stop("curve_cut_not_exact", [solid], `A hole or a join in ${solid.name} follows a curve that a CAD solid cannot hold exactly yet. Use a round or straight-sided hole, or choose DXF or SVG.`); return; }
    if (!list.length) return;
    made.push(...list);
    count += made.length;
    const [r, g, b] = solid.color.map((value) => real(Math.min(1, Math.max(0, value))));
    const fill = file.one(`FILL_AREA_STYLE_COLOUR('',${file.one(`COLOUR_RGB('',${r},${g},${b})`)})`);
    const style = file.one(`PRESENTATION_STYLE_ASSIGNMENT((${file.one(`SURFACE_STYLE_USAGE(.BOTH.,${file.one(`SURFACE_SIDE_STYLE('',(${file.one(`SURFACE_STYLE_FILL_AREA(${file.one(`FILL_AREA_STYLE('',(${fill}))`)})`)}))`)})`)}))`);
    for (const id of made) styled.push(file.add(`STYLED_ITEM('color',(${style}),${id})`));
    parts.push({ solid, ...product(`part-${parts.length + 1}`, solid.name, "ADVANCED_BREP_SHAPE_REPRESENTATION", () => made) });
  });
  if (!parts.length) stop("nothing_solid", model.solids, "The holes leave nothing of these notes.");
  file.add(`MECHANICAL_DESIGN_GEOMETRIC_PRESENTATION_REPRESENTATION('',${refs(styled)},${context})`);

  if (parts.length > 1) {
    const places: string[] = [], whole = product("slate", options.name, "SHAPE_REPRESENTATION", () => parts.map(() => { const place = origin(); places.push(place); return place; }));
    parts.forEach((part, i) => {
      const use = file.add(`NEXT_ASSEMBLY_USAGE_OCCURRENCE('${i + 1}','${stepText(part.solid.name)}','',${whole.definition},${part.definition},$)`);
      const move = file.add(`ITEM_DEFINED_TRANSFORMATION('','',${part.place},${places[i]})`);
      const relation = file.add(`(REPRESENTATION_RELATIONSHIP('','',${part.shape},${whole.shape})REPRESENTATION_RELATIONSHIP_WITH_TRANSFORMATION(${move})SHAPE_REPRESENTATION_RELATIONSHIP())`);
      file.add(`CONTEXT_DEPENDENT_SHAPE_REPRESENTATION(${relation},${file.add(`PRODUCT_DEFINITION_SHAPE('','',${use})`)})`);
    });
  }

  const time = new Date(options.savedAt ?? ""), saved = Number.isNaN(time.getTime()) ? "2000-01-01T00:00:00" : time.toISOString().slice(0, 19);
  const text = `ISO-10303-21;\nHEADER;\nFILE_DESCRIPTION(('Solids from a Slatebox slate'),'2;1');\nFILE_NAME('${stepText(options.name, "Slate")}','${saved}',(''),(''),'slateboxjs','Slatebox','');\n` +
    `FILE_SCHEMA(('AUTOMOTIVE_DESIGN { 1 0 10303 214 1 1 1 1 }'));\nENDSEC;\nDATA;\n${file.lines.join("\n")}\nENDSEC;\nEND-ISO-10303-21;\n`;
  return { bytes: new TextEncoder().encode(text), bodies: count, warnings: [] };
};
