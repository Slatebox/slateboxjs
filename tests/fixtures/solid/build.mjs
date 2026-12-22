// Small pieces the fixtures are written with. None of them calls the engine: an expected model that came out of the code
// it tests would prove nothing. Slate points are y down; everything an expectation holds is y up (src/solid/types.ts).
// @ts-check
/** @typedef {import('../../../src/solid/types').P} P */
/** @typedef {import('../../../src/solid/types').Seg} Seg */
/** @typedef {import('../../../src/solid/types').Loop} Loop */
/** @typedef {import('../../../src/solid/types').Region} Region */
/** @typedef {import('../../../src/solid/types').Solid} Solid */
/** @typedef {import('../../../src/solid/types').Rgba} Rgba */

/**
 * A stored note, as the app saves one. shape: a built-in's name, or a path (then it is a custom outline).
 * @param {string} id @param {number} x @param {number} y @param {number} width @param {number} height @param {Record<string, any>} [more]
 */
export function note(id, x, y, width, height, more = {}) {
  const { shape = 'rectangle', turn = 0, lines = [], ...options } = more
  const custom = /^m/i.test(shape)
  return {
    options: {
      id, text: '', xPos: x, yPos: y, width, height, shape: custom ? 'custom' : shape, vectorPath: shape,
      ...(custom ? { fillRule: 'nonzero' } : {}),
      backgroundColor: '#94a3b8', borderWidth: 0, opacity: 1, rotate: { rotationAngle: turn }, ...options,
    },
    relationships: { associations: lines },
  }
}

/** @param {any[]} nodes @param {Record<string, any> | null} [space3d] @param {Record<string, any>} [more] */
export const slate = (nodes, space3d = { v: 1, mmPerUnit: 0.1, unit: 'mm', thickness: 30 }, more = {}) =>
  ({ options: { id: 'fixture', name: 'Fixture', ...(space3d ? { space3d } : {}), ...more.options }, nodes, ...Object.fromEntries(Object.entries(more).filter(([key]) => key !== 'options')) })

// ─── Outlines, y up ──────────────────────────────────────────────────

/** @param {Seg} s @returns {Seg} */
const back = (s) => s.k === 'L' ? { k: 'L', a: s.b, b: s.a }
  : s.k === 'A' ? { ...s, a: s.b, b: s.a, ccw: !s.ccw }
    : s.k === 'E' ? { ...s, a: s.b, b: s.a, t0: s.t1, t1: s.t0 }
      : { k: 'C', a: s.b, c1: s.c2, c2: s.c1, b: s.a }
/** The same loop run the other way: a hole's direction. @param {Loop} loop @returns {Loop} */
export const reversed = (loop) => loop.map(back).reverse()

/** A polygon from corners in y up, given counter-clockwise. @param {...P} corners @returns {Loop} */
export const poly = (...corners) => corners.map((a, i) => ({ k: 'L', a, b: corners[(i + 1) % corners.length] }))
/** A note's plain box, from its slate place. @returns {Loop} */
export const box = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ w, /** @type {number} */ h) =>
  poly([x, -(y + h)], [x + w, -(y + h)], [x + w, -y], [x, -y])
/** A circle by its middle in slate terms: two half circles. @returns {Loop} */
export const circle = (/** @type {number} */ cx, /** @type {number} */ cy, /** @type {number} */ r) => {
  /** @type {P} */ const c = [cx, -cy], /** @type {P} */ e = [cx + r, -cy], /** @type {P} */ w = [cx - r, -cy]
  return [{ k: 'A', a: e, b: w, c, r, ccw: true }, { k: 'A', a: w, b: e, c, r, ccw: true }]
}
/** An oval that is not turned, by its middle in slate terms. @returns {Loop} */
export const oval = (/** @type {number} */ cx, /** @type {number} */ cy, /** @type {number} */ rx, /** @type {number} */ ry) => {
  /** @type {P} */ const c = [cx, -cy], /** @type {P} */ e = [cx + rx, -cy], /** @type {P} */ w = [cx - rx, -cy]
  return [{ k: 'E', a: e, b: w, c, rx, ry, phi: 0, t0: 0, t1: Math.PI }, { k: 'E', a: w, b: e, c, rx, ry, phi: 0, t0: Math.PI, t1: 2 * Math.PI }]
}
/**
 * A point of a note turned `degrees` clockwise on screen about its middle: from the middle, dx right and dy down before
 * the turn. → y up
 * @param {number} cx @param {number} cy @param {number} degrees @returns {(dx: number, dy: number) => P}
 */
export const turned = (cx, cy, degrees) => (dx, dy) => {
  const s = Math.sin((degrees * Math.PI) / 180), c = Math.cos((degrees * Math.PI) / 180)
  return [cx + dx * c - dy * s, -(cy + dx * s + dy * c)]
}

/** @param {Loop} outer @param {...Loop} holes counter-clockwise as drawn; turned round here @returns {Region} */
export const region = (outer, ...holes) => ({ outer, holes: holes.map(reversed) })

// ─── Solids ──────────────────────────────────────────────────────────

/** '#rrggbb' as 0 to 1. @param {string} hex @param {number} [alpha] @returns {Rgba} */
export const rgba = (hex, alpha = 1) => /** @type {Rgba} */ ([...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), alpha])

/**
 * An expected Solid. Left out: one note, no words, the default fill, thickness from the slate (automatic), on the floor.
 * @param {string} id @param {Region[]} regions @param {Partial<Solid>} [more] @returns {Solid}
 */
export const solid = (id, regions, more = {}) => ({
  id, noteIds: [id], name: `Part ${id}`, color: rgba('#94a3b8'), regions, pockets: [], crossCuts: [], base: 0, thickness: 30, outlineError: 0,
  ...more, auto: { kind: true, base: true, thickness: true, .../** @type {any} */ (more.auto) },
})

/**
 * @param {Partial<import('../../../src/solid/types').SolidModel> & { min?: number[], max?: number[] }} model
 * min, max: the bounds, in slate units, y up.
 * @returns {import('../../../src/solid/types').SolidModel}
 */
export const model = ({ min = [0, 0, 0], max = [0, 0, 0], ...more }) => ({
  v: 1, space: { mmPerUnit: 0.1, unit: 'mm', thickness: 30 }, solids: [], cuts: [], flats: [], lines: [], issues: [],
  bounds: { min: /** @type {any} */ (min), max: /** @type {any} */ (max) }, ...more,
})

/** An issue as a fixture states it: the words are the builder's. @param {'stop'|'warn'} level @param {any} code @param {string[]} noteIds */
export const issue = (level, code, noteIds) => ({ level, code, noteIds, message: '' })
