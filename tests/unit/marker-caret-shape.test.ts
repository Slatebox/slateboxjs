// An axis marker is a rounded card with a small caret on its foot (owner, 2026-12-16: "a rounded rect with a small caret
// at the bottom instead of a triangle ... a universal change"). The caret's point is where the triangle's tip was, so
// where a marker stands and the value it reads are unchanged; its box (the hit area a finger holds) is unchanged too.
import { describe, expect, it } from 'vitest'
import { applyWorkshopEdits, validateWorkshop, type Workshop, type WorkshopEdit, type WorkshopEditResult } from '../../src/workshops/model'
import '../../src/workshops/behaviour'
import { axisValueOfX, estimateSample, spectrumSample } from '../../src/workshops/rules'
import { axisDragBehavior, axisLayout, axisMarker, markerPath, MARKER_HIT } from '../../src/boards/axis'
import { partNotes } from '../../src/boards/readouts'

const set = { by: 'Tim', at: '2026-12-16T10:00:00.000Z', via: 'chat' as const }
const ok = (result: WorkshopEditResult): Workshop => { if ('refused' in result) throw new Error('refused: ' + result.refused.reason); return result.workshop }
const apply = (board: Workshop, ...edits: WorkshopEdit[]) => ok(applyWorkshopEdits(board, edits, { actor: { by: 'Tim', via: 'chat' }, now: set.at }))

/** Each drawing command of an outline with its numbers (M, H, V, L, Q, Z). */
function commands(d: string) {
  const out: { c: string; n: number[] }[] = []
  const parts = d.trim().split(/\s+/)
  const arity: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, Q: 4, Z: 0 }
  for (let i = 0; i < parts.length;) {
    const c = parts[i]
    expect(arity[c]).not.toBeUndefined()
    out.push({ c, n: parts.slice(i + 1, i + 1 + arity[c]).map(Number) })
    i += 1 + arity[c]
  }
  return out
}
/** The points an outline passes through (a Q's end point; its control point is a corner of the box). */
function points(d: string) {
  let at = { x: 0, y: 0 }
  return commands(d).flatMap(({ c, n }) => {
    if (c === 'M' || c === 'L') at = { x: n[0], y: n[1] }
    else if (c === 'H') at = { x: n[0], y: at.y }
    else if (c === 'V') at = { x: at.x, y: n[0] }
    else if (c === 'Q') at = { x: n[2], y: n[3] }
    else return []
    return [at]
  })
}

describe('markerPath: a rounded card with a small caret on its foot', () => {
  for (const [w, h] of [[87, 70], [149, 119], [140, 135], [77, 62], [MARKER_HIT, MARKER_HIT]]) {
    it(`${w}×${h}: rounded corners, a small caret centred on the foot, its point the middle of the box's foot`, () => {
      const d = markerPath(w, h)
      const cmds = commands(d)
      const pts = points(d)
      // the card's corner radius (where its top edge starts), the caret's foot (the last L) and its height
      const radius = cmds[0].n[0]
      const foot = cmds.filter(cmd => cmd.c === 'L')[1].n
      const half = w / 2 - foot[0], body = foot[1], caret = h - body
      // four rounded corners (a Q at each), a caret of three points (in, point, out), closed
      expect(cmds.filter(cmd => cmd.c === 'Q')).toHaveLength(4)
      expect(radius).toBeGreaterThan(0)
      expect(cmds.at(-1)!.c).toBe('Z')
      // the caret: two L commands, to the point and back up to the card's foot
      const ls = cmds.filter(cmd => cmd.c === 'L').map(cmd => ({ x: cmd.n[0], y: cmd.n[1] }))
      expect(ls).toEqual([{ x: w / 2, y: h }, { x: w / 2 - half, y: body }])
      // the point is the only thing below the card, and it is the box's foot, in its middle
      expect(pts.filter(p => p.y > body)).toEqual([{ x: w / 2, y: h }])
      // small: a caret at most 12 tall and narrower than half the card; the card holds most of the box
      expect(caret).toBeLessThanOrEqual(12)
      expect(caret).toBeGreaterThanOrEqual(6)
      expect(2 * half).toBeLessThanOrEqual(w / 2)
      expect(body / h).toBeGreaterThan(0.8)
      // the card is a rectangle: its sides run straight down the box's edges (a triangle's would slope)
      expect(pts.some(p => p.x === w && p.y === radius)).toBe(true)
      expect(pts.some(p => p.x === w && p.y === body - radius)).toBe(true)
      expect(pts.some(p => p.x === 0 && p.y === body - radius)).toBe(true)
      expect(pts.some(p => p.x === 0 && p.y === radius)).toBe(true)
      expect(pts.every(p => p.x >= 0 && p.x <= w && p.y >= 0 && p.y <= h)).toBe(true)
    })
  }
})

describe('every axis marker is drawn that way, its point where the triangle\'s tip was', () => {
  const layouts = [{}, { lesson: true }, { lesson: true, narrow: true, width: 390 }, { narrow: true, width: 390 }]
  // Boxes as the triangles had them (axisMarker, 2026-12-16 before this change): the hit area is the box, unchanged.
  const before: Record<string, { width: number; height: number }[]> = {
    estimate: [{ width: 149, height: 119 }, { width: 140, height: 135 }, { width: 187, height: 150 }, { width: 130, height: 104 }],
    spectrum: [{ width: 87, height: 70 }, { width: 113, height: 90 }, { width: 106, height: 85 }, { width: 77, height: 62 }],
  }
  for (const [name, make] of [['estimate', estimateSample], ['spectrum', spectrumSample]] as const) {
    it(`${name}: on a team slate, a course and a phone, waiting and placed, its note is the card and caret over its whole box`, () => {
      layouts.forEach((layout, i) => {
        const size = axisMarker(validateWorkshop(make()), layout)!
        expect({ width: size.width, height: size.height }).toEqual(before[name][i])
        expect(Math.min(size.width, size.height)).toBeGreaterThanOrEqual(MARKER_HIT)
        const waiting = validateWorkshop(make())
        const answered = validateWorkshop({ ...waiting, cards: waiting.cards.map(c => ({ ...c, laneId: 'line', at: name === 'estimate' ? 1.75e11 : 40 })) })
        for (const board of [waiting, answered]) {
          const notes = partNotes(axisLayout(board, layout).parts, board, { x: 0, y: 0 }, {})
          const markers = notes.filter(note => note.options.hitBox)
          expect(markers.length).toBeGreaterThan(0)
          for (const { options: note } of markers) {
            expect(note.vectorPath).toBe(markerPath(note.width as number, note.height as number))
            expect(note.textYAlign).toBe('middle')
            expect(String(note.vectorPath)).toContain(` L ${(note.width as number) / 2} ${note.height} `)
          }
        }
      })
    })
  }
})

// A 0 to 100 scale read to the unit (the spectrum sample without its snap to fives), as a course's "how sure are you?" is.
const unitScale = () => { const b = spectrumSample(); return validateWorkshop({ ...b, behaviour: { ...b.behaviour!, rules: b.behaviour!.rules.filter(r => r.kind !== 'axisSnap') } }) }

describe('a marker dropped at 37 still reads 37', () => {
  for (const layout of [{}, { lesson: true }, { narrow: true, width: 390 }]) {
    it(`${JSON.stringify(layout)}: the caret's point stands on 37 and dragging it there places it at 37`, () => {
      const board = unitScale()
      const card = board.cards[0]
      // dragged from the tray, held by its caret's point (where in the box it was grabbed), let go over 37 on the line
      const g = axisLayout(board, layout)
      const part = g.parts.find(item => item.name === 'card-' + card.id)!
      const grab = { x: part.width / 2, y: part.height }
      const drop = axisDragBehavior(board, card.id, grab, layout)!
      const xAt37 = g.pad + (37 - board.axis!.min) / (board.axis!.max - board.axis!.min) * (g.width - 2 * g.pad)
      const placed = drop({ x: xAt37, y: g.lineY - 4 })
      expect(placed.cards.find(item => item.id === card.id)!.at).toBe(37)
      // drawn there: its point on 37, read back from where the point is
      const after = axisLayout(placed, layout)
      const marker = after.parts.find(item => item.name === 'card-' + card.id)!
      const tip = { x: marker.x + marker.width / 2, y: marker.y + marker.height }
      expect(axisValueOfX(placed, tip.x, after.width, after.pad)).toBeCloseTo(37, 6)
      expect(tip.y).toBe(after.lineY - 2)
      const d = partNotes(after.parts, placed, { x: 0, y: 0 }, {}).find(note => note.options.id === 'card-' + card.id)!.options.vectorPath as string
      expect(points(d).filter(p => p.y === marker.height)).toEqual([{ x: marker.width / 2, y: marker.height }])
    })
  }
  it('and an agent placing it at 37 draws it there too', () => {
    const board = apply(unitScale(), { kind: 'place_card', card: { id: 'me' }, at: 37 })
    expect(board.cards.find(item => item.id === 'me')!.at).toBe(37)
    const g = axisLayout(board)
    const part = g.parts.find(item => item.name === 'card-me')!
    expect(axisValueOfX(board, part.x + part.width / 2, g.width, g.pad)).toBeCloseTo(37, 6)
  })
})
