// Whether two models are the same drawing. A loop has no first point and an arc may be cut anywhere, so loops are
// brought to one form first: straight pieces on one line and arcs of one circle or oval are joined, and any start matches.
// @ts-check
/** @typedef {import('../../../src/solid/types').P} P */
/** @typedef {import('../../../src/solid/types').Seg} Seg */
/** @typedef {import('../../../src/solid/types').Loop} Loop */
/** @typedef {import('../../../src/solid/types').Region} Region */

const TAU = 2 * Math.PI
const far = (/** @type {P} */ a, /** @type {P} */ b) => Math.hypot(a[0] - b[0], a[1] - b[1])
/** How far an arc turns, positive counter-clockwise. @param {any} s */
const turnOf = (s) => {
  if (s.k === 'E') return s.t1 - s.t0
  if (s.turn !== undefined) return s.turn
  const turn = Math.atan2(s.b[1] - s.c[1], s.b[0] - s.c[0]) - Math.atan2(s.a[1] - s.c[1], s.a[0] - s.c[0])
  return s.ccw ? (turn <= 0 ? turn + TAU : turn) : turn >= 0 ? turn - TAU : turn
}
/** An oval by what does not depend on how it is written: its matrix (a circle written as an oval, or its axes swapped, is the same). @param {any} s */
const matrix = (s) => {
  const c = Math.cos(s.phi), n = Math.sin(s.phi), x = s.rx * s.rx, y = s.ry * s.ry
  return [x * c * c + y * n * n, (x - y) * c * n, x * n * n + y * c * c]
}
/** @param {any} s @param {any} t @param {number} tol */
const sameCurve = (s, t, tol) => s.k === t.k && far(s.c, t.c) <= tol && Math.sign(turnOf(s)) === Math.sign(turnOf(t)) &&
  (s.k === 'A' ? Math.abs(s.r - t.r) <= tol : matrix(s).every((v, i) => Math.abs(v - matrix(t)[i]) <= tol * 4 * Math.max(s.rx, s.ry)))

/** @param {any} s @param {any} t @param {number} tol @returns {any} the two as one piece, or null */
function join(s, t, tol) {
  if (s.k !== t.k || s.k === 'C') return null
  if (s.k === 'L') {
    const long = far(s.a, t.b)
    if (long <= tol) return null
    const off = Math.abs((t.b[0] - s.a[0]) * (s.b[1] - s.a[1]) - (t.b[1] - s.a[1]) * (s.b[0] - s.a[0])) / long
    const on = (s.b[0] - s.a[0]) * (t.b[0] - t.a[0]) + (s.b[1] - s.a[1]) * (t.b[1] - t.a[1]) > 0
    return off <= tol && on ? { k: 'L', a: s.a, b: t.b } : null
  }
  if (!sameCurve(s, t, tol)) return null
  const turn = turnOf(s) + turnOf(t)
  if (Math.abs(turn) > TAU + 1e-9) return null
  return s.k === 'E' ? { ...s, b: t.b, t1: s.t0 + turn } : { ...s, b: t.b, turn }
}

/** @param {Loop} loop @param {number} tol @returns {any[]} */
function simplest(loop, tol) {
  /** @type {any[]} */ let out = loop.filter((s) => s.k !== 'L' || far(s.a, s.b) > tol)
  for (let i = 0; out.length > 1 && i < out.length;) {
    const next = (i + 1) % out.length, one = join(out[i], out[next], tol)
    if (!one) { i++; continue }
    out[i] = one
    out.splice(next, 1)
    if (next < i) i--
  }
  // Whole again: a full circle or oval has no ends worth comparing.
  if (out.length === 1 && out[0].k !== 'L' && Math.abs(Math.abs(turnOf(out[0])) - TAU) < 1e-6) out = [{ ...out[0], whole: true }]
  return out
}

/** @param {any} s @param {any} t @param {number} tol */
function samePiece(s, t, tol) {
  if (s.k !== t.k || Boolean(s.whole) !== Boolean(t.whole)) return false
  if (!s.whole && (far(s.a, t.a) > tol || far(s.b, t.b) > tol)) return false
  if (s.k === 'L') return true
  return s.k === 'C' ? far(s.c1, t.c1) <= tol && far(s.c2, t.c2) <= tol : sameCurve(s, t, tol)
}

/** @param {Loop} a @param {Loop} b @param {number} tol */
function sameLoop(a, b, tol) {
  const p = simplest(a, tol), q = simplest(b, tol)
  if (p.length !== q.length) return false
  return !p.length || q.some((_, start) => samePiece(p[0], q[start], tol) && p.every((s, i) => samePiece(s, q[(start + i) % q.length], tol)))
}

/** Each of `a` with its own of `b`, in any order. @param {any[]} a @param {any[]} b @param {(x: any, y: any) => boolean} same */
function pairUp(a, b, same) {
  if (a.length !== b.length) return false
  const left = [...b]
  return a.every((x) => {
    const at = left.findIndex((y) => same(x, y))
    if (at !== -1) left.splice(at, 1)
    return at !== -1
  })
}

/** Whether two lists of regions are the same outlines, in any order. @param {Region[]} a @param {Region[]} b @param {number} [tol] slate units */
export const compareRegions = (a, b, tol = 1e-6) => pairUp(a, b, (x, y) => sameLoop(x.outer, y.outer, tol) && pairUp(x.holes, y.holes, (h, i) => sameLoop(h, i, tol)))

/**
 * Every way `actual` differs from `expected`, in words; [] when they are the same. An issue is compared by its code, its
 * level and its notes; what it says, its fix and its number are not.
 * @param {any} actual @param {any} expected @param {{ tolerance?: number }} [options] tolerance: slate units (1e-6)
 * @returns {string[]}
 */
export function compareModels(actual, expected, { tolerance: tol = 1e-6 } = {}) {
  /** @type {string[]} */ const out = []
  const near = (/** @type {any} */ a, /** @type {any} */ b, by = tol) => (a === null || b === null || a === undefined || b === undefined ? a === b : Math.abs(a - b) <= by)
  const say = (/** @type {string} */ where, /** @type {any} */ a, /** @type {any} */ b) => out.push(`${where}: got ${JSON.stringify(a)}, expected ${JSON.stringify(b)}`)
  const plain = (/** @type {string} */ where, /** @type {any} */ a, /** @type {any} */ b) => { if (JSON.stringify(a) !== JSON.stringify(b)) say(where, a, b) }
  const numbers = (/** @type {string} */ where, /** @type {any} */ a, /** @type {any} */ b, by = tol) => {
    if (a?.length !== b?.length || !b.every((/** @type {any} */ v, /** @type {number} */ i) => near(a[i], v, by))) say(where, a, b)
  }
  const outlines = (/** @type {string} */ where, /** @type {Region[]} */ a, /** @type {Region[]} */ b) => {
    if (!compareRegions(a ?? [], b, tol)) out.push(`${where}: the outlines differ (got ${words(a ?? [])}; expected ${words(b)})`)
  }
  const sorted = (/** @type {any[]} */ list) => [...(list ?? [])].sort()

  plain('v', actual?.v, expected.v)
  for (const key of ['mmPerUnit', 'thickness']) if (!near(actual?.space?.[key], expected.space[key], 1e-12)) say(`space.${key}`, actual?.space?.[key], expected.space[key])
  plain('space.unit', actual?.space?.unit, expected.space.unit)

  plain('solids', actual?.solids?.map((/** @type {any} */ s) => s.id), expected.solids.map((/** @type {any} */ s) => s.id))
  const got = new Map((actual?.solids ?? []).map((/** @type {any} */ s) => [s.id, s]))
  for (const want of expected.solids) {
    const is = /** @type {any} */ (got.get(want.id)), at = `solid ${want.id}`
    if (!is) continue
    for (const key of ['name', 'groupId', 'restsOn']) plain(`${at}.${key}`, is[key], want[key])
    plain(`${at}.noteIds`, sorted(is.noteIds), sorted(want.noteIds))
    for (const key of ['kind', 'base', 'thickness']) plain(`${at}.auto.${key}`, is.auto?.[key], want.auto[key])
    for (const key of ['base', 'thickness', 'outlineError']) if (!near(is[key], want[key])) say(`${at}.${key}`, is[key], want[key])
    numbers(`${at}.color`, is.color, want.color, 0.002)
    outlines(`${at}.regions`, is.regions, want.regions)
    if (!pairUp(is.pockets ?? [], want.pockets, (a, b) => a.noteId === b.noteId && near(a.depth, b.depth) && compareRegions([a.region], [b.region], tol))) out.push(`${at}.pockets differ`)
    if (!pairUp(is.crossCuts ?? [], want.crossCuts, (a, b) => a.noteId === b.noteId && near(a.z0, b.z0) && near(a.z1, b.z1) && compareRegions([a.region], [b.region], tol))) out.push(`${at}.crossCuts differ`)
  }
  const cutsOf = (/** @type {any[]} */ list) => new Map((list ?? []).map((cut) => [cut.noteId, cut]))
  const cuts = cutsOf(actual?.cuts)
  plain('cuts', sorted([...cuts.keys()]), sorted([...cutsOf(expected.cuts).keys()]))
  for (const want of expected.cuts) {
    const is = cuts.get(want.noteId), at = `cut ${want.noteId}`
    if (!is) continue
    if (!near(is.depth, want.depth)) say(`${at}.depth`, is.depth, want.depth)
    plain(`${at}.solidIds`, sorted(is.solidIds), sorted(want.solidIds))
    outlines(`${at}.regions`, is.regions, want.regions)
  }
  const flat = (/** @type {any[]} */ list) => sorted((list ?? []).map((f) => `${f.noteId} ${f.reason} at ${Math.round(f.z * 1e6) / 1e6}`))
  plain('flats', flat(actual?.flats), flat(expected.flats))
  const issues = (/** @type {any[]} */ list) => sorted((list ?? []).map((i) => `${i.level} ${i.code} ${sorted(i.noteIds)}`))
  plain('issues', issues(actual?.issues), issues(expected.issues))
  plain('lines', actual?.lines?.map((/** @type {any} */ l) => l.id), expected.lines.map((/** @type {any} */ l) => l.id))
  expected.lines.forEach((/** @type {any} */ want, /** @type {number} */ i) => {
    const is = actual?.lines?.[i], at = `line ${want.id}`
    if (!is || is.id !== want.id) return
    for (const key of ['width', 'z']) if (!near(is[key], want[key])) say(`${at}.${key}`, is[key], want[key])
    if (Boolean(is.zEnds) !== Boolean(want.zEnds)) say(`${at}.zEnds`, is.zEnds, want.zEnds)
    else if (want.zEnds) numbers(`${at}.zEnds`, is.zEnds, want.zEnds)
    numbers(`${at}.color`, is.color, want.color, 0.002)
    if (is.path.length !== want.path.length || !is.path.every((/** @type {any} */ s, /** @type {number} */ n) => samePiece(s, want.path[n], tol))) say(`${at}.path`, is.path, want.path)
    if (!pairUp(is.heads, want.heads, (a, b) => pairUp(a, b, (p, q) => far(p, q) <= tol))) say(`${at}.heads`, is.heads, want.heads)
  })
  numbers('bounds.min', actual?.bounds?.min, expected.bounds.min)
  numbers('bounds.max', actual?.bounds?.max, expected.bounds.max)
  return out
}

/** A region in a few words, for a failed test. @param {Region[]} regions */
function words(regions) {
  const loop = (/** @type {Loop} */ l) => {
    const s = l.slice(0, 6).map((p) => `${p.k}(${p.a.map((v) => +v.toFixed(3))})`).join(' ')
    return `[${l.length}: ${s}${l.length > 6 ? ' …' : ''}]`
  }
  return regions.slice(0, 3).map((r) => loop(r.outer) + (r.holes.length ? ` with ${r.holes.length} holes ${r.holes.slice(0, 2).map(loop).join(' ')}` : '')).join(', ') || 'nothing'
}
