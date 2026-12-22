// One set of slates for everything in slateboxjs/solid, each with the model, the size and the volume it must give.
//
//   import { solidFixtures, fixture, compareModels } from '../fixtures/solid/index.mjs'
//   for (const f of solidFixtures()) test(f.id, () => expect(compareModels(resolveSolids(f.slate), f.model)).toEqual([]))
//
// A fixture:
//   id, about            what it is and what it catches
//   by                   how its numbers were worked out: 'hand' (a formula, written out here) or 'independent' (another
//                        method, named in `about`). None came from the code under test.
//   slate                a stored slate
//   model                the SolidModel. Issues hold a code, a level and note ids; their words are the builder's.
//   unresolved           only where a cut or a join is worked out: the solids (by id) as they are when boolean2d answers
//                        null. A mesh of these gives the same volume, through the kernel.
//   volume               slate units cubed, everything counted once (solids that overlap: their union)
//   volumes              the same for each solid on its own
//   size, volumeMm3      in mm, or null with no real size
//   bodies               pieces, once what touches or overlaps is taken together
//   refuses              per format, the stop codes a check must give. A format that is not named is not refused…
//   open                 …unless it is named here: the plan does not say, and its builder decides.
// Large ones are made here, not kept as files. tests/unit/solid-fixtures.test.ts holds the set to itself.
// @ts-check
import { box, circle, issue, model, note, oval, poly, region, reversed, rgba, slate, solid, turned } from './build.mjs'
export { compareModels, compareRegions } from './compare.mjs'

/** @typedef {import('../../../src/solid/types').SolidModel} SolidModel */
/** @typedef {import('../../../src/solid/types').SolidFormat} SolidFormat */
/**
 * @typedef {{ id: string, about: string, by: 'hand' | 'independent', slate: any, model: SolidModel, unresolved?: Record<string, Partial<import('../../../src/solid/types').Solid>>,
 *   volume: number, volumes: Record<string, number>, size: { x: number, y: number, z: number } | null, volumeMm3: number | null, bodies: number,
 *   refuses: Partial<Record<SolidFormat, string[]>>, open: SolidFormat[] }} SolidFixture
 */

const PI = Math.PI
const ALL = /** @type {SolidFormat[]} */ (['step', 'dxf', 'svg', '3mf', 'stl', 'glb', 'obj', 'usdz'])
const NEED_SCALE = /** @type {SolidFormat[]} */ (['step', 'dxf', 'svg', '3mf', 'stl'])
/** @param {SolidFormat[]} formats @param {...string} codes */
const refuse = (formats, ...codes) => Object.fromEntries(formats.map((format) => [format, codes]))
/** Stacked parts in a flat drawing. */
const STACKED = /** @type {SolidFormat[]} */ (['dxf', 'svg'])

/** @type {Array<() => Omit<SolidFixture, 'size' | 'volumeMm3' | 'refuses' | 'open'> & Partial<SolidFixture>>} */
const makers = [
  () => {
    // Points of the path, times 12, from (200, 100): 1200 x 720.
    const L = poly([200, -820], [560, -820], [560, -580], [1400, -580], [1400, -100], [200, -100])
    const area = 1200 * 480 + 360 * 240
    return {
      id: 'l-plate', by: 'hand', about: 'One L plate, 120 x 72 x 3 mm, a custom outline. No axis of symmetry: a mirrored or turned file does not match.',
      slate: slate([note('bracket', 200, 100, 1200, 720, { shape: 'M0 0H100V40H30V60H0Z', text: 'Bracket', backgroundColor: '#2563eb' })]),
      model: model({ solids: [solid('bracket', [region(L)], { name: 'Bracket', color: rgba('#2563eb'), outlineError: 0.6 })], min: [200, -820, 0], max: [1400, -100, 30] }),
      volume: area * 30, volumes: { bracket: area * 30 }, bodies: 1,
    }
  },
  ...[true, false].map((grouped) => () => {
    const arm = box(200, 100, 1200, 300), leg = box(200, 200, 300, 700)
    const look = grouped ? { groupId: 'g1' } : {}
    const armArea = 1200 * 300, legArea = 300 * 700, both = armArea + 300 * 500
    const L = poly([200, -900], [500, -900], [500, -400], [1400, -400], [1400, -100], [200, -100])
    const arm3 = { name: 'Arm', color: rgba('#2563eb'), ...look }
    return {
      id: grouped ? 'l-from-two-grouped' : 'l-from-two-ungrouped', by: /** @type {const} */ ('hand'),
      about: grouped
        ? 'Two overlapping rectangles in one group are one L, 120 x 80 x 3 mm, named and colored after the larger. Their left edges lie on one line.'
        : 'The same two, not grouped: two solids that overlap. STEP, DXF and SVG refuse; a mesh trims the earlier-painted one (arm).',
      slate: slate([
        note('arm', 200, 100, 1200, 300, { text: 'Arm', backgroundColor: '#2563eb', ...look }),
        note('leg', 200, 200, 300, 700, { text: 'Leg', backgroundColor: '#f97316', ...look }),
      ]),
      model: model({
        solids: grouped
          ? [solid('arm', [region(L)], { ...arm3, noteIds: ['arm', 'leg'] })]
          : [solid('arm', [region(arm)], arm3), solid('leg', [region(leg)], { name: 'Leg', color: rgba('#f97316') })],
        min: [200, -900, 0], max: [1400, -100, 30],
      }),
      ...(grouped ? { unresolved: { arm: { regions: [region(arm), region(leg)] } } } : { refuses: refuse(['step', 'dxf', 'svg'], 'solids_overlap') }),
      volume: both * 30, volumes: /** @type {Record<string, number>} */ (grouped ? { arm: both * 30 } : { arm: armArea * 30, leg: legArea * 30 }), bodies: 1,
    }
  }),
  () => {
    // 1200 x 800 about (900, 600), turned 30 degrees clockwise, corners of radius 10.
    const at = turned(900, 600, 30), W = 600, H = 400, r = 10
    /** A corner whose circle is about (x, y): from one side to the next, counter-clockwise in y up. @returns {any} */
    const corner = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number[]} */ a, /** @type {number[]} */ b) =>
      ({ k: 'A', a: at(x + a[0], y + a[1]), b: at(x + b[0], y + b[1]), c: at(x, y), r, ccw: true })
    const corners = [
      corner(-W + r, H - r, [-r, 0], [0, r]), corner(W - r, H - r, [0, r], [r, 0]),
      corner(W - r, -H + r, [r, 0], [0, -r]), corner(-W + r, -H + r, [0, -r], [-r, 0]),
    ]
    const outer = corners.flatMap((arc, i) => [arc, { k: 'L', a: arc.b, b: corners[(i + 1) % 4].a }])
    const pocket = turned(1050, 700, 30), slot = poly(pocket(-150, 100), pocket(150, 100), pocket(150, -100), pocket(-150, -100))
    const area = 1200 * 800 - (4 - PI) * r * r - PI * 16 * 16, volume = area * 30 - 300 * 200 * 10
    // The turned box of the four corner circles' middles, and a radius each way.
    const s = 0.5, c = Math.sqrt(3) / 2, w = (W - r) * c + (H - r) * s + r, h = (W - r) * s + (H - r) * c + r
    return {
      id: 'turned-rounded-plate', by: 'hand', about: 'A rounded plate turned 30 degrees, with a 3.2 mm hole and a pocket 1 mm deep turned with it. The corners are true arcs, 1 mm.',
      slate: slate([
        note('plate', 300, 200, 1200, 800, { shape: 'roundedrectangle', turn: 30, text: 'Plate' }),
        note('hole', 684, 484, 32, 32, { shape: 'circle', solidKind: 'cut' }),
        note('pocket', 900, 600, 300, 200, { turn: 30, solidKind: 'cut', solidDepth: 10 }),
      ]),
      model: model({
        solids: [solid('plate', [region(outer, circle(700, 500, 16))], { name: 'Plate', pockets: [{ noteId: 'pocket', region: region(slot), depth: 10 }] })],
        cuts: [
          { noteId: 'hole', regions: [region(circle(700, 500, 16))], depth: null, solidIds: ['plate'] },
          { noteId: 'pocket', regions: [region(slot)], depth: 10, solidIds: ['plate'] },
        ],
        min: [900 - w, -600 - h, 0], max: [900 + w, -600 + h, 30],
      }),
      volume, volumes: { plate: volume }, bodies: 1,
    }
  },
  () => {
    // The circle's middle is 40 inside the right edge: it crosses x = 1100 at 300 up and down root(100^2 - 40^2).
    const up = Math.sqrt(100 * 100 - 40 * 40), outside = 1e4 * Math.acos(0.4) - 40 * up, area = 1000 * 600 - (PI * 1e4 - outside)
    /** @type {any} */ const bite = { k: 'A', a: [1100, -300 - up], b: [1100, -300 + up], c: [1060, -300], r: 100, ccw: false }
    const outer = [
      { k: 'L', a: [100, -700], b: [1100, -700] }, { k: 'L', a: [1100, -700], b: bite.a }, bite,
      { k: 'L', a: bite.b, b: [1100, -100] }, { k: 'L', a: [1100, -100], b: [100, -100] }, { k: 'L', a: [100, -100], b: [100, -700] },
    ]
    const hole = region(circle(1060, 300, 100))
    return {
      id: 'hole-across-edge', by: 'hand', about: 'A round hole over the right edge of a plate: a bite, whose arc turns the other way from the outline.',
      slate: slate([note('plate', 100, 100, 1000, 600), note('bite', 960, 200, 200, 200, { shape: 'circle', solidKind: 'cut' })]),
      model: model({
        solids: [solid('plate', [region(/** @type {any} */ (outer))])], cuts: [{ noteId: 'bite', regions: [hole], depth: null, solidIds: ['plate'] }],
        min: [100, -700, 0], max: [1100, -100, 30],
      }),
      unresolved: { plate: { regions: [region(box(100, 100, 1000, 600))], crossCuts: [{ noteId: 'bite', region: hole, z0: 0, z1: 30 }] } },
      volume: area * 30, volumes: { plate: area * 30 }, bodies: 1,
    }
  },
  () => {
    const up = Math.sqrt(80 * 80 - 50 * 50), lens = 2 * 6400 * Math.acos(50 / 80) - 50 * 2 * up
    /** @type {any} */ const right = { k: 'A', a: [450, -300 - up], b: [450, -300 + up], c: [500, -300], r: 80, ccw: true }
    /** @type {any} */ const left = { k: 'A', a: right.b, b: right.a, c: [400, -300], r: 80, ccw: true }
    const area = 1200 * 600 - (2 * PI * 6400 - lens) - 250 * 120
    const cut = (/** @type {string} */ noteId, /** @type {any} */ loop) => ({ noteId, region: region(loop), z0: 0, z1: 30 })
    const shapes = /** @type {const} */ ([['c1', circle(400, 300, 80)], ['c2', circle(500, 300, 80)], ['r1', box(700, 250, 100, 120)], ['r2', box(800, 250, 150, 120)]])
    const plate = box(100, 100, 1200, 600)
    return {
      id: 'holes-touching', by: 'hand', about: 'Two round holes that overlap are one hole of two arcs; two square ones that share a side are one rectangle with nothing left between.',
      slate: slate([
        note('plate', 100, 100, 1200, 600),
        note('c1', 320, 220, 160, 160, { shape: 'circle', solidKind: 'cut' }), note('c2', 420, 220, 160, 160, { shape: 'circle', solidKind: 'cut' }),
        note('r1', 700, 250, 100, 120, { solidKind: 'cut' }), note('r2', 800, 250, 150, 120, { solidKind: 'cut' }),
      ]),
      model: model({
        solids: [solid('plate', [region(plate, [right, left], box(700, 250, 250, 120))])],
        cuts: shapes.map(([noteId, loop]) => ({ noteId, regions: [region(loop)], depth: null, solidIds: ['plate'] })),
        min: [100, -700, 0], max: [1300, -100, 30],
      }),
      unresolved: { plate: { regions: [region(plate)], crossCuts: shapes.map(([noteId, loop]) => cut(noteId, loop)) } },
      volume: area * 30, volumes: { plate: area * 30 }, bodies: 1,
    }
  },
  () => {
    const area = PI * 600 * 300 - PI * 200 * 150
    return {
      id: 'oval-with-oval-hole', by: 'hand', about: 'A stretched oval with an oval hole off its middle: true ovals, not circles and not many short lines.',
      slate: slate([note('oval', 100, 200, 1200, 600, { shape: 'ellipse' }), note('eye', 700, 400, 400, 300, { shape: 'ellipse', solidKind: 'cut' })]),
      model: model({
        solids: [solid('oval', [region(oval(700, 500, 600, 300), oval(900, 550, 200, 150))])],
        cuts: [{ noteId: 'eye', regions: [region(oval(900, 550, 200, 150))], depth: null, solidIds: ['oval'] }],
        min: [100, -800, 0], max: [1300, -200, 30],
      }),
      volume: area * 30, volumes: { oval: area * 30 }, bodies: 1,
    }
  },
  () => {
    const plate = box(100, 100, 800, 400), hole = region(oval(900, 300, 150, 60)), area = 800 * 400 - (PI * 150 * 60) / 2
    return {
      id: 'oval-hole-across-edge', by: 'hand', about: 'An oval hole, its middle on the edge: no exact answer from lines and arcs, so it stays a CrossCut. STEP refuses; DXF and SVG use short lines and say so.',
      slate: slate([note('plate', 100, 100, 800, 400), note('notch', 750, 240, 300, 120, { shape: 'ellipse', solidKind: 'cut' })]),
      model: model({
        solids: [solid('plate', [region(plate)], { crossCuts: [{ noteId: 'notch', region: hole, z0: 0, z1: 30 }] })],
        cuts: [{ noteId: 'notch', regions: [hole], depth: null, solidIds: ['plate'] }], min: [100, -500, 0], max: [900, -100, 30],
      }),
      refuses: refuse(['step'], 'curve_cut_not_exact'), volume: area * 30, volumes: { plate: area * 30 }, bodies: 1,
    }
  },
  () => {
    // The path's points times 10, from (100, 100): x + 100, -(y + 100).
    const p = (/** @type {number} */ x, /** @type {number} */ y) => /** @type {any} */ ([100 + 10 * x, -(100 + 10 * y)])
    const drawn = [[50, 0, 80, 0, 100, 20, 100, 40], [100, 40, 100, 70, 70, 80, 50, 80], [50, 80, 20, 80, 0, 60, 0, 35], [0, 35, 0, 15, 20, 0, 50, 0]]
    const loop = /** @type {any} */ (drawn.map((n) => ({ k: 'C', a: p(n[0], n[1]), c1: p(n[2], n[3]), c2: p(n[4], n[5]), b: p(n[6], n[7]) })))
    // tests/fixtures/solid/blob_area.py: exact fractions, by integrating x dy as polynomials. 6362.5 path units.
    const area = 6362.5 * 100
    return {
      id: 'bezier-blob', by: 'independent', about: 'A closed outline of four Bezier curves. Its area is worked out in exact fractions by blob_area.py.',
      slate: slate([note('blob', 100, 100, 1000, 800, { shape: 'M50 0C80 0 100 20 100 40C100 70 70 80 50 80C20 80 0 60 0 35C0 15 20 0 50 0Z' })]),
      // Down the right side on the slate is clockwise on screen, so the solid's outline runs the other way.
      model: model({ solids: [solid('blob', [region(reversed(loop))], { outlineError: 0.5 })], min: [100, -900, 0], max: [1100, -100, 30] }),
      volume: area * 30, volumes: { blob: area * 30 }, bodies: 1,
    }
  },
  () => {
    const path = 'M0 0H100V100H0ZM30 20H60V50H30Z', left = box(100, 100, 1000, 1000), right = box(1200, 100, 1000, 1000)
    return {
      id: 'fill-rule-twins', by: 'hand', about: 'One path, its inner square drawn the same way round as the outer: evenodd leaves a hole, nonzero fills it in.',
      slate: slate([note('evenodd', 100, 100, 1000, 1000, { shape: path, fillRule: 'evenodd' }), note('nonzero', 1200, 100, 1000, 1000, { shape: path, fillRule: 'nonzero' })]),
      model: model({
        solids: [solid('evenodd', [region(left, box(400, 300, 300, 300))], { outlineError: 0.5 }), solid('nonzero', [region(right)], { outlineError: 0.5 })],
        min: [100, -1100, 0], max: [2200, -100, 30],
      }),
      volume: (1e6 - 9e4 + 1e6) * 30, volumes: { evenodd: (1e6 - 9e4) * 30, nonzero: 1e6 * 30 }, bodies: 2,
    }
  },
  () => ({
    id: 'bow-tie', by: 'hand', about: 'An outline that crosses itself, beside a plain plate. It is drawn flat and every file is refused, naming it.',
    slate: slate([note('plate', 100, 100, 400, 300), note('bow', 700, 100, 400, 400, { shape: 'M0 0L100 100V0L0 100Z', text: 'Bow' })]),
    model: model({
      solids: [solid('plate', [region(box(100, 100, 400, 300))])], flats: [{ noteId: 'bow', reason: 'outline_crosses', z: 0 }],
      issues: [issue('stop', 'outline_crosses', ['bow'])], min: [100, -400, 0], max: [500, -100, 30],
    }),
    refuses: refuse(ALL, 'outline_crosses'), volume: 400 * 300 * 30, volumes: { plate: 400 * 300 * 30 }, bodies: 1,
  }),
  ...[0, 100].map((lift) => () => ({
    id: lift ? 'boss-on-lifted-plate' : 'boss-on-plate', by: /** @type {const} */ ('hand'),
    about: lift ? 'The same plate raised 10 mm: the boss goes up with it, and its base is still automatic.' : 'A round boss, 5 mm, on a plate, 2 mm: the boss stands on the plate. Painted under it, so paint order is not what holds it.',
    slate: slate([
      note('boss', 250, 300, 300, 300, { shape: 'circle', solidThickness: 50, backgroundColor: '#f97316' }),
      note('plate', 100, 100, 1000, 800, { solidThickness: 20, ...(lift ? { solidBase: lift } : {}) }),
    ]),
    model: model({
      solids: [
        solid('boss', [region(circle(400, 450, 150))], { base: lift + 20, thickness: 50, restsOn: 'plate', color: rgba('#f97316'), auto: /** @type {any} */ ({ thickness: false }) }),
        solid('plate', [region(box(100, 100, 1000, 800))], { base: lift, thickness: 20, auto: /** @type {any} */ ({ thickness: false, base: !lift }) }),
      ],
      min: [100, -900, lift], max: [1100, -100, lift + 70],
    }),
    open: STACKED, volume: 1000 * 800 * 20 + PI * 150 * 150 * 50, volumes: { plate: 1000 * 800 * 20, boss: PI * 150 * 150 * 50 }, bodies: 1,
  })),
  () => {
    const L = poly([200, -820], [560, -820], [560, -580], [1400, -580], [1400, -100], [200, -100]), area = 1200 * 480 + 360 * 240
    return {
      id: 'note-in-empty-corner', by: 'hand', about: 'A block in the empty corner of an L plate is inside its box and not on it: it stands on the floor. Another really is on the plate.',
      slate: slate([
        note('l', 200, 100, 1200, 720, { shape: 'M0 0H100V40H30V60H0Z' }),
        note('corner', 800, 620, 300, 150), note('on', 300, 300, 100, 100),
      ]),
      model: model({
        solids: [solid('l', [region(L)], { outlineError: 0.6 }), solid('corner', [region(box(800, 620, 300, 150))]), solid('on', [region(box(300, 300, 100, 100))], { base: 30, restsOn: 'l' })],
        min: [200, -820, 0], max: [1400, -100, 60],
      }),
      open: STACKED, volume: (area + 300 * 150 + 100 * 100) * 30, volumes: { l: area * 30, corner: 300 * 150 * 30, on: 100 * 100 * 30 }, bodies: 2,
    }
  },
  () => {
    const at = turned(1600, 550, 40), plate = poly(at(-500, 150), at(500, 150), at(500, -150), at(-500, -150))
    const s = Math.sin((40 * PI) / 180), c = Math.cos((40 * PI) / 180), h = 500 * s + 150 * c, w = 500 * c + 150 * s
    const areas = { disc: PI * 400 * 400, 'on-disc': 200 * 100, 'by-disc': 80 * 80, turned: 1000 * 300, 'on-turned': PI * 50 * 50, 'by-turned': 60 * 60 }
    return {
      id: 'held-by-outline', by: 'hand', about: 'What holds a note is an outline, not a box: beside a disc in its box\'s corner, and in the box a turned plate had before it was turned, is the floor.',
      slate: slate([
        note('disc', 100, 100, 800, 800, { shape: 'circle' }), note('on-disc', 400, 450, 200, 100), note('by-disc', 110, 110, 80, 80),
        note('turned', 1100, 400, 1000, 300, { turn: 40 }), note('on-turned', 1818, 725, 100, 100, { shape: 'circle' }), note('by-turned', 1120, 420, 60, 60),
      ]),
      model: model({
        solids: [
          solid('disc', [region(circle(500, 500, 400))]), solid('on-disc', [region(box(400, 450, 200, 100))], { base: 30, restsOn: 'disc' }), solid('by-disc', [region(box(110, 110, 80, 80))]),
          solid('turned', [region(plate)]), solid('on-turned', [region(circle(1868, 775, 50))], { base: 30, restsOn: 'turned' }), solid('by-turned', [region(box(1120, 420, 60, 60))]),
        ],
        min: [100, -550 - h, 0], max: [1600 + w, -100, 60],
      }),
      open: STACKED, volume: 30 * Object.values(areas).reduce((sum, area) => sum + area, 0),
      volumes: Object.fromEntries(Object.entries(areas).map(([id, area]) => [id, area * 30])), bodies: 4,
    }
  },
  () => ({
    id: 'thin-strip', by: 'hand', about: 'A strip 100 x 3 x 2 mm at 1 mm to the unit: a note only 3 units high.',
    slate: slate([note('strip', 50, 50, 100, 3)], { v: 1, mmPerUnit: 1, unit: 'mm', thickness: 2 }),
    model: model({ space: { mmPerUnit: 1, unit: 'mm', thickness: 2 }, solids: [solid('strip', [region(box(50, 50, 100, 3))], { thickness: 2 })], min: [50, -53, 0], max: [150, -50, 2] }),
    volume: 600, volumes: { strip: 600 }, bodies: 1,
  }),
  () => {
    // viewBox 100 x 50 in a note 1000 x 500 at (200, 300). The circle's middle is on the blue box's right side.
    /** @type {any} */ const bite = { k: 'A', a: [800, -750], b: [800, -350], c: [800, -550], r: 200, ccw: false }
    const blue = [
      { k: 'L', a: [200, -800], b: [800, -800] }, { k: 'L', a: [800, -800], b: bite.a }, bite,
      { k: 'L', a: bite.b, b: [800, -300] }, { k: 'L', a: [800, -300], b: [200, -300] }, { k: 'L', a: [200, -300], b: [200, -800] },
    ]
    const orange = PI * 200 * 200, area = 600 * 500 - orange / 2, more = { noteIds: ['badge'], name: 'Badge' }
    return {
      id: 'artwork-two-colors', by: 'hand', about: 'An SVG drawing: a blue box and an orange circle over its side. Two solids, one color each, side by side: the later paint has taken its place out of the earlier.',
      slate: slate([note('badge', 200, 300, 1000, 500, {
        text: 'Badge', svgContent: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 50"><rect x="0" y="0" width="60" height="50" fill="#1d4ed8"/><circle cx="60" cy="25" r="20" fill="#f97316"/></svg>',
        artwork: { fit: 'meet', align: 'xMidYMid', tokens: {}, viewBox: [0, 0, 100, 50], v: 1 },
      })]),
      model: model({
        solids: [solid('badge#1', [region(/** @type {any} */ (blue))], { ...more, color: rgba('#1d4ed8') }), solid('badge#2', [region(circle(800, 550, 200))], { ...more, color: rgba('#f97316') })],
        min: [200, -800, 0], max: [1000, -300, 30],
      }),
      volume: (area + orange) * 30, volumes: { 'badge#1': area * 30, 'badge#2': orange * 30 }, bodies: 1,
    }
  },
  () => ({
    id: 'picture-notes', by: 'hand', about: 'A picture note is flat and never becomes its own rectangle, unless a person makes it solid: then it is its box.',
    slate: slate([note('photo', 100, 100, 400, 300, { image: 'https://example.com/a.png' }), note('sign', 600, 100, 400, 300, { image: 'https://example.com/b.png', solidKind: 'add' })]),
    model: model({
      solids: [solid('sign', [region(box(600, 100, 400, 300))], { auto: /** @type {any} */ ({ kind: false }) })],
      flats: [{ noteId: 'photo', reason: 'picture', z: 0 }], min: [600, -400, 0], max: [1000, -100, 30],
    }),
    volume: 400 * 300 * 30, volumes: { sign: 400 * 300 * 30 }, bodies: 1,
  }),
  () => ({
    id: 'smart-component-board', by: 'hand', about: 'A slate that holds a smart component. Its board is no note: it is flat, under its board id.',
    slate: slate([note('plate', 100, 100, 400, 300)], undefined, {
      options: { workshopOrigin: { x: 700, y: 100 } },
      creative: { model: { kind: 'workshop', workshop: { version: 1, title: 'Sound check', lanes: [{ id: 'notes', label: 'Notes' }, { id: 'check', label: 'Rehearsal' }], cards: [{ id: 'cue', label: 'Try a cue', laneId: 'notes' }] } } },
    }),
    model: model({ solids: [solid('plate', [region(box(100, 100, 400, 300))])], flats: [{ noteId: 'main', reason: 'board', z: 0 }], min: [100, -400, 0], max: [500, -100, 30] }),
    volume: 400 * 300 * 30, volumes: { plate: 400 * 300 * 30 }, bodies: 1,
  }),
  () => {
    const reasons = /** @type {const} */ ([
      ['set', { solidKind: 'flat' }], ['comment', { isComment: true }], ['hidden', { hidden: true }], ['not_exportable', { exportable: false }], ['no_fill', { backgroundColor: 'transparent' }],
      ['ink', { ink: { v: 1, tool: 'pen', points: [[0, 0, 0.5], [40, 30, 0.5]], w: 40, h: 30, size: 4, color: '#1f2937' } }],
    ])
    return {
      id: 'flat-notes', by: 'hand', about: 'Every reason a note is left flat, all on one plate: each is drawn on the plate\'s top. The one see-through by opacity stands on the floor.',
      slate: slate([
        note('plate', 0, 0, 1000, 200), ...reasons.map(([id, options], i) => note(id, 20 + i * 100, 50, 40, 30, options)), note('clear', 1200, 0, 100, 100, { opacity: 0 }),
      ]),
      model: model({
        solids: [solid('plate', [region(box(0, 0, 1000, 200))])],
        flats: [...reasons.map(([id]) => ({ noteId: id, reason: id, z: 30 })), { noteId: 'clear', reason: /** @type {const} */ ('no_fill'), z: 0 }], min: [0, -200, 0], max: [1000, 0, 30],
      }),
      volume: 1000 * 200 * 30, volumes: { plate: 1000 * 200 * 30 }, bodies: 1,
    }
  },
  () => {
    const plate = box(100, 100, 600, 400)
    return {
      id: 'holes-that-go-wrong', by: 'hand', about: 'A hole that is on nothing (a warning) and a pocket deeper than its plate is thick (a stop). The deep one is drawn through.',
      slate: slate([
        note('plate', 100, 100, 600, 400), note('astray', 900, 100, 100, 100, { shape: 'circle', solidKind: 'cut' }), note('deep', 200, 200, 100, 100, { solidKind: 'cut', solidDepth: 40 }),
      ]),
      model: model({
        solids: [solid('plate', [region(plate, box(200, 200, 100, 100))])],
        cuts: [
          { noteId: 'astray', regions: [region(circle(950, 150, 50))], depth: null, solidIds: [] },
          { noteId: 'deep', regions: [region(box(200, 200, 100, 100))], depth: 40, solidIds: ['plate'] },
        ],
        issues: [issue('warn', 'hole_cuts_nothing', ['astray']), issue('stop', 'depth_too_deep', ['deep'])], min: [100, -500, 0], max: [700, -100, 30],
      }),
      refuses: refuse(ALL, 'depth_too_deep'), volume: (600 * 400 - 1e4) * 30, volumes: { plate: (600 * 400 - 1e4) * 30 }, bodies: 1,
    }
  },
  () => {
    const straight = (/** @type {string} */ from, /** @type {string} */ to, more = {}) =>
      ({ id: `${from}->${to}`, parentId: from, childId: to, lineType: 'straight', lineWidth: 4, lineColor: '#334155', lineOpacity: 1, showChildArrow: true, showParentArrow: false, ...more })
    const line = rgba('#334155')
    /** The rounded box 200 x 100 at (650, 250), corners of 10. @type {any[]} */
    const arcs = [[660, 340, 650, 340, 660, 350], [840, 340, 840, 350, 850, 340], [840, 260, 850, 260, 840, 250], [660, 260, 660, 250, 650, 260]]
      .map(([cx, cy, ax, ay, bx, by]) => ({ k: 'A', a: [ax, -ay], b: [bx, -by], c: [cx, -cy], r: 10, ccw: true }))
    const api = arcs.flatMap((arc, i) => [arc, { k: 'L', a: arc.b, b: arcs[(i + 1) % 4].a }])
    const volumes = { frame: 900 * 500 * 8, web: 200 * 100 * 40, api: (200 * 100 - (4 - PI) * 100) * 40, label: 120 * 60 * 4, queue: PI * 80 * 80 * 40 }
    return {
      id: 'diagram', by: 'hand', about: 'An ordinary diagram with no real size: a frame, notes in it, one beside it, a label grouped with the frame, two lines. Every thickness is automatic (frame 8, notes 40, label 4). The arrowhead is the canvas\'s: 18 long, 14.4 wide, its point on the note.',
      slate: slate([
        note('frame', 100, 100, 900, 500, { text: 'Services', groupId: 'g1' }),
        note('web', 150, 250, 200, 100, { text: 'Web', lines: [straight('web', 'api')] }),
        note('api', 650, 250, 200, 100, { shape: 'roundedrectangle', text: 'API', lines: [straight('api', 'queue', { showChildArrow: false })] }),
        note('label', 150, 450, 120, 60, { text: 'Label\nof the frame', groupId: 'g1' }),
        note('queue', 1200, 220, 160, 160, { shape: 'circle', text: 'Queue' }),
      ], null),
      model: model({
        space: { mmPerUnit: null, unit: 'mm', thickness: null },
        solids: [
          solid('frame', [region(box(100, 100, 900, 500))], { name: 'Services', groupId: 'g1', thickness: 8 }),
          solid('web', [region(box(150, 250, 200, 100))], { name: 'Web', base: 8, thickness: 40, restsOn: 'frame' }),
          solid('api', [region(/** @type {any} */ (api))], { name: 'API', base: 8, thickness: 40, restsOn: 'frame' }),
          solid('label', [region(box(150, 450, 120, 60))], { name: 'Label of the frame', groupId: 'g1', base: 8, thickness: 4, restsOn: 'frame' }),
          solid('queue', [region(circle(1280, 300, 80))], { name: 'Queue', thickness: 40 }),
        ],
        lines: [
          { id: 'web->api', path: [{ k: 'L', a: [350, -300], b: [632, -300] }], width: 4, z: 8, color: line, heads: [[[650, -300], [632, -292.8], [632, -307.2]]] },
          { id: 'api->queue', path: [{ k: 'L', a: [850, -300], b: [1200, -300] }], width: 4, z: 8, zEnds: [8, 0], color: line, heads: [] },
        ],
        min: [100, -600, 0], max: [1360, -100, 48],
      }),
      refuses: { ...refuse(NEED_SCALE, 'scale_needed'), ...refuse(STACKED, 'scale_needed', 'solids_overlap') }, volume: Object.values(volumes).reduce((sum, v) => sum + v, 0), volumes, bodies: 2,
    }
  },
  () => {
    // Three frames 1000 x 200, one under the other, five places across in each: 160 x 80, 190 apart.
    const link = (/** @type {string} */ from, /** @type {string} */ to) =>
      ({ id: `${from}->${to}`, parentId: from, childId: to, lineType: 'straight', lineWidth: 2, lineColor: '#475569', lineOpacity: 1, showChildArrow: true, showParentArrow: false })
    const rows = /** @type {const} */ ([
      ['people', 'People', 100, '#dbeafe', [['customer', 'Customer', 0, ['web']], ['support', 'Support', 1, ['api']], ['admin', 'Admin', 2, ['auth']], ['partner', 'Partner', 3, []]]],
      ['services', 'Services', 500, '#dcfce7', [['web', 'Web app', 0, ['api', 'orders']], ['api', 'API', 1, ['users']], ['auth', 'Sign-in', 2, []], ['jobs', 'Jobs', 3, ['files']], ['billing', 'Billing', 4, ['payments']]]],
      ['data', 'Data', 900, '#fef3c7', [['orders', 'Orders', 0, []], ['users', 'Users', 1, []], ['search', 'Search index', 2, []], ['files', 'Files', 3, []]]],
    ])
    const left = (/** @type {number} */ at) => 150 + at * 190, stores = ['orders', 'users'], line = rgba('#475569')
    /** Straight down between two notes in one place across: from the foot of one to the top of the other. */
    const down = (/** @type {string} */ from, /** @type {string} */ to, /** @type {number} */ at, /** @type {number} */ y, /** @type {number} */ y2) => {
      const x = left(at) + 80
      return { id: `${from}->${to}`, path: [{ k: 'L', a: [x, -y], b: [x, -(y2 - 12)] }], width: 2, z: 8, color: line, heads: [[[x, -y2], [x - 4.8, -(y2 - 12)], [x + 4.8, -(y2 - 12)]]] }
    }
    const across = (/** @type {string} */ from, /** @type {string} */ to, /** @type {number} */ x, /** @type {number} */ x2, /** @type {number} */ y, more = {}) =>
      ({ id: `${from}->${to}`, path: [{ k: 'L', a: [x, -y], b: [x2 - 12, -y] }], width: 2, z: 8, color: line, heads: [[[x2, -y], [x2 - 12, -(y - 4.8)], [x2 - 12, -(y + 4.8)]]], ...more })
    /** @type {Record<string, number>} */ const volumes = {}
    const solids = rows.flatMap(([id, text, y, fill, own]) => {
      volumes[id] = 1000 * 200 * 8
      return [solid(id, [region(box(100, y, 1000, 200))], { name: text, color: rgba(fill), thickness: 8 }), ...own.map(([note, name, at]) => {
        const round = stores.includes(note)
        volumes[note] = (round ? PI * 80 * 40 : 160 * 80) * 40
        return solid(note, [region(round ? oval(left(at) + 80, y + 120, 80, 40) : box(left(at), y + 80, 160, 80))], { name, base: 8, thickness: 40, restsOn: id })
      })]
    })
    volumes.payments = volumes.email = 160 * 80 * 40
    return {
      id: 'system-in-layers', by: 'hand', about: 'A system map as teams draw it: people, services and data, each a frame, 13 notes in them, two outside services beside them, a title and a comment. Links run down from layer to layer; the one to Payments leaves its frame and comes down to the floor. No real size, nothing set.',
      slate: slate([
        note('title', 100, 20, 600, 50, { text: 'How an order moves', opacity: 0 }),
        ...rows.flatMap(([id, text, y, fill, own]) => [
          note(id, 100, y, 1000, 200, { text, backgroundColor: fill, textYAlign: 'top' }),
          ...own.map(([own, words, at, to]) => note(own, left(at), y + 80, 160, 80, { text: words, ...(stores.includes(own) ? { shape: 'ellipse' } : {}), lines: to.map((each) => link(own, each)) })),
        ]),
        note('payments', 1200, 580, 160, 80, { text: 'Payments' }), note('email', 1200, 980, 160, 80, { text: 'Email' }),
        note('remark', 1200, 100, 160, 80, { text: 'Is Partner still used?', isComment: true }),
      ], null),
      model: model({
        space: { mmPerUnit: null, unit: 'mm', thickness: null },
        solids: [...solids, ...['payments', 'email'].map((id, i) => solid(id, [region(box(1200, 580 + i * 400, 160, 80))], { name: ['Payments', 'Email'][i], thickness: 40 }))],
        flats: [{ noteId: 'title', reason: 'no_fill', z: 0 }, { noteId: 'remark', reason: 'comment', z: 0 }],
        lines: /** @type {any} */ ([
          down('customer', 'web', 0, 260, 580), down('support', 'api', 1, 260, 580), down('admin', 'auth', 2, 260, 580),
          across('web', 'api', 310, 340, 620), down('web', 'orders', 0, 660, 980), down('api', 'users', 1, 660, 980), down('jobs', 'files', 3, 660, 980),
          across('billing', 'payments', 1070, 1200, 620, { zEnds: [8, 0] }),
        ]),
        min: [100, -1100, 0], max: [1360, -100, 48],
      }),
      refuses: { ...refuse(NEED_SCALE, 'scale_needed'), ...refuse(STACKED, 'scale_needed', 'solids_overlap') }, volume: Object.values(volumes).reduce((sum, v) => sum + v, 0), volumes, bodies: 5,
    }
  },
  () => {
    const names = ["O'Brien\\'s \"plate\"", "END-ISO-10303-21;\r\n#1=X('", '</name><object id="9">&amp;', '\u0000\u001b0\nSECTION', 'لوحة', '底板', '🚀 Rocket', '%%c ^J \\U+0041']
    return {
      id: 'names', by: 'hand', about: 'Names that end a string, a line or a tag early in some file, and three scripts and an emoji. A name in a model is one plain line, not yet escaped.',
      slate: slate(names.map((text, i) => note(`n${i}`, i * 200, 0, 100, 100, { text }))),
      model: model({
        solids: ["O'Brien\\'s \"plate\"", "END-ISO-10303-21; #1=X('", '</name><object id="9">&amp;', '0 SECTION', 'لوحة', '底板', '🚀 Rocket', '%%c ^J \\U+0041']
          .map((name, i) => solid(`n${i}`, [region(box(i * 200, 0, 100, 100))], { name })),
        min: [0, -100, 0], max: [1500, 0, 30],
      }),
      volume: 8 * 3e5, volumes: Object.fromEntries(names.map((_, i) => [`n${i}`, 3e5])), bodies: 8,
    }
  },
  () => ({
    id: 'empty', by: 'hand', about: 'A slate with nothing on it.', slate: slate([], null),
    model: model({ space: { mmPerUnit: null, unit: 'mm', thickness: null } }), refuses: { ...refuse(NEED_SCALE, 'nothing_solid', 'scale_needed'), ...refuse(['glb', 'obj', 'usdz'], 'nothing_solid') },
    volume: 0, volumes: {}, bodies: 0,
  }),
  () => {
    // 125 cells of four notes: a plate, a hole through it, a pocket in it and a block on it.
    const cells = Array.from({ length: 125 }, (_, i) => ({ i, x: (i % 25) * 200, y: Math.floor(i / 25) * 150 }))
    const plate = 160 * 100 - PI * 100, plateVolume = plate * 20 - 20 * 20 * 5
    return {
      id: 'notes-500', by: 'hand', about: '500 notes: 125 plates, each with a hole through it, a pocket and a block on it.',
      slate: slate(cells.flatMap(({ i, x, y }) => [
        note(`p${i}`, x, y, 160, 100), note(`h${i}`, x + 20, y + 20, 20, 20, { shape: 'circle', solidKind: 'cut' }),
        note(`q${i}`, x + 60, y + 60, 20, 20, { solidKind: 'cut', solidDepth: 5 }), note(`b${i}`, x + 100, y + 20, 40, 30, { solidThickness: 10 }),
      ]), { v: 1, mmPerUnit: 0.5, unit: 'mm', thickness: 20 }),
      model: model({
        space: { mmPerUnit: 0.5, unit: 'mm', thickness: 20 },
        solids: cells.flatMap(({ i, x, y }) => [
          solid(`p${i}`, [region(box(x, y, 160, 100), circle(x + 30, y + 30, 10))], { thickness: 20, pockets: [{ noteId: `q${i}`, region: region(box(x + 60, y + 60, 20, 20)), depth: 5 }] }),
          solid(`b${i}`, [region(box(x + 100, y + 20, 40, 30))], { base: 20, thickness: 10, restsOn: `p${i}`, auto: /** @type {any} */ ({ thickness: false }) }),
        ]),
        cuts: cells.flatMap(({ i, x, y }) => [
          { noteId: `h${i}`, regions: [region(circle(x + 30, y + 30, 10))], depth: null, solidIds: [`p${i}`] },
          { noteId: `q${i}`, regions: [region(box(x + 60, y + 60, 20, 20))], depth: 5, solidIds: [`p${i}`] },
        ]),
        min: [0, -700, 0], max: [4960, 0, 30],
      }),
      open: STACKED, volume: 125 * (plateVolume + 40 * 30 * 10), volumes: Object.fromEntries(cells.flatMap(({ i }) => [[`p${i}`, plateVolume], [`b${i}`, 40 * 30 * 10]])), bodies: 125,
    }
  },
  () => {
    const at = Array.from({ length: 1500 }, (_, i) => ({ i, x: (i % 50) * 100, y: Math.floor(i / 50) * 70 }))
    return {
      id: 'notes-1500', by: 'hand', about: '1,500 blocks: the most solids one file may hold.',
      slate: slate(at.map(({ i, x, y }) => note(`n${i}`, x, y, 80, 50)), { v: 1, mmPerUnit: 0.5, unit: 'mm', thickness: 20 }),
      model: model({
        space: { mmPerUnit: 0.5, unit: 'mm', thickness: 20 }, solids: at.map(({ i, x, y }) => solid(`n${i}`, [region(box(x, y, 80, 50))], { thickness: 20 })),
        min: [0, -2080, 0], max: [4980, 0, 20],
      }),
      volume: 1500 * 8e4, volumes: Object.fromEntries(at.map(({ i }) => [`n${i}`, 8e4])), bodies: 1500,
    }
  },
  () => {
    // A regular polygon of 4,996 corners on a circle of 500 (four of them at its extremes, so its box is 1000 x 1000),
    // with zeros put behind its decimals until the path is 200,000 characters: the most a live shape change may hold,
    // and four segments under the most a note may have.
    const n = 4996, corner = Array.from({ length: n }, (_, i) => [500 + 500 * Math.cos((2 * PI * i) / n), 500 + 500 * Math.sin((2 * PI * i) / n)])
    const words = corner.flat().map((value) => value.toFixed(14))
    const spare = 200_000 - (words.reduce((sum, word) => sum + word.length + 1, 0) + 1)
    if (spare < 0) throw new Error('The path is already over 200,000 characters')
    const path = corner.map((_, i) => (i ? 'L' : 'M') + words[2 * i] + '0'.repeat(Math.floor(spare / n) + (i < spare % n ? 1 : 0)) + ' ' + words[2 * i + 1]).join('') + 'Z'
    // On the slate the corners go clockwise on screen.
    const loop = poly(.../** @type {any} */ (corner.map(([x, y]) => [100 + x, -(100 + y)]).reverse()))
    const area = (n / 2) * 500 * 500 * Math.sin((2 * PI) / n)
    return {
      id: 'path-200000-characters', by: 'hand', about: 'One outline of 200,000 characters and 4,996 lines: just inside every limit, so it must work, and quickly.',
      slate: slate([note('gear', 100, 100, 1000, 1000, { shape: path })]),
      model: model({ solids: [solid('gear', [region(loop)], { outlineError: 0.05 })], min: [100, -1100, 0], max: [1100, -100, 30] }),
      volume: area * 30, volumes: { gear: area * 30 }, bodies: 1,
    }
  },
  () => {
    let path = 'M0 0'
    for (let i = 0; i < 2600; i++) path += `L${i} 90L${i + 0.5} 100`
    return {
      id: 'path-too-complex', by: 'hand', about: 'An outline of 5,202 lines, past the 5,000 a note may have: refused by name, not worked on.',
      slate: slate([note('comb', 100, 100, 1000, 100, { shape: path + 'V0Z' }), note('plate', 100, 400, 400, 300)]),
      model: model({
        solids: [solid('plate', [region(box(100, 400, 400, 300))])], flats: [{ noteId: 'comb', reason: 'too_complex', z: 0 }], issues: [issue('stop', 'too_complex', ['comb'])],
        min: [100, -700, 0], max: [500, -400, 30],
      }),
      refuses: refuse(ALL, 'too_complex'), volume: 400 * 300 * 30, volumes: { plate: 400 * 300 * 30 }, bodies: 1,
    }
  },
]

/** @returns {SolidFixture} */
function finish(/** @type {ReturnType<(typeof makers)[number]>} */ made) {
  const scale = made.model.space.mmPerUnit, { min, max } = made.model.bounds
  const has = scale !== null && made.model.solids.length > 0
  return {
    refuses: {}, open: [], ...made,
    size: has ? { x: (max[0] - min[0]) * scale, y: (max[1] - min[1]) * scale, z: (max[2] - min[2]) * scale } : null,
    volumeMm3: has ? made.volume * scale ** 3 : null,
  }
}

/** Every fixture, made anew: a test may change what it gets. @returns {SolidFixture[]} */
export const solidFixtures = () => makers.map((make) => finish(make()))

/** @param {string} id @returns {SolidFixture} */
export function fixture(id) {
  const found = solidFixtures().find((one) => one.id === id)
  if (!found) throw new Error(`No solid fixture is called ${id}`)
  return found
}
/** A fixture's model as it is when boolean2d answers null: what a mesh must still get right. @param {SolidFixture} one @returns {SolidModel} */
export const unresolvedModel = (one) => ({ ...one.model, solids: one.model.solids.map((solid) => ({ ...solid, ...one.unresolved?.[solid.id] })) })
