// Placed markers on an axis are rounded cards with a small caret (owner, 2026-12-16; triangles before) and every smart board says where a card in hand may go
// (dropCues.ts): the marker's geometry and its finger-sized hit area, the kits' drop targets from the same rules a drop
// and an agent's edit meet, and the cue drawing's own helpers.
import { describe, expect, it } from 'vitest'
import { applyWorkshopEdits, validateWorkshop, type Workshop, type WorkshopEdit, type WorkshopEditResult } from '../../src/workshops/model'
import '../../src/workshops/behaviour'
import { gradeResponse } from '../../src/workshops/model'
import { axisResponse, axisX, estimateSample, spectrumSample, timelineSample, worksheetSample } from '../../src/workshops/rules'
import { axisKit, axisLayout, axisMarker, markerPath, MARKER_HIT, paintAxis } from '../../src/boards/axis'
import { partNotes } from '../../src/boards/readouts'
import { nestKit } from '../../src/boards/nest'
import { gridKit } from '../../src/boards/grid'
import { discoveryTreeSample } from '../../src/workshops/samples'
import { cueInk, shiftPath } from '../../src/workshops/dropCues'

const set = { by: 'Tim', at: '2026-12-05T10:00:00.000Z', via: 'chat' as const }
const rule = (id: string, body: Record<string, unknown>, severity: 'refuse' | 'warn' = 'refuse') => ({ id, on: true, severity, set, ...body })
const ok = (result: WorkshopEditResult): Workshop => { if ('refused' in result) throw new Error('refused: ' + result.refused.reason); return result.workshop }
const apply = (board: Workshop, ...edits: WorkshopEdit[]) => ok(applyWorkshopEdits(board, edits, { actor: { by: 'Tim', via: 'chat' }, now: set.at }))
const spectrum = () => validateWorkshop(spectrumSample())
const placed = (board = spectrum(), at = 60) => apply(board, { kind: 'place_card', card: { id: board.cards[0].id }, at })
/** The corners of an outline written as M, H, L, Q and Z (its end points, a Q's control point left out). */
function corners(d: string) {
  const out: { x: number; y: number }[] = []
  const parts = d.trim().split(/\s+/)
  let at = { x: 0, y: 0 }
  for (let i = 0; i < parts.length; i++) {
    const c = parts[i]
    if (c === 'M' || c === 'L') { at = { x: +parts[i + 1], y: +parts[i + 2] }; out.push(at); i += 2 }
    else if (c === 'H') { at = { x: +parts[i + 1], y: at.y }; out.push(at); i += 1 }
    else if (c === 'Q') { at = { x: +parts[i + 3], y: +parts[i + 4] }; out.push(at); i += 4 }
  }
  return out
}

describe('a placed value is a marker: a rounded card with a small caret', () => {
  it('points down, its caret\'s point on the value where the line is; its words inside the card', () => {
    const board = placed()
    const g = axisLayout(board)
    const part = g.parts.find(item => item.name === 'card-me')!
    expect(part.marker).toBe(true)
    expect(part.textYAlign).toBe('middle')
    expect(part.text).toBe('Me\n60')
    // the point: the middle of its foot, on the value's x, touching the line (its 4px stroke)
    expect(part.x + part.width / 2).toBeCloseTo(axisX(board, 60, g.width, g.pad), 5)
    expect(part.y + part.height).toBe(g.lineY - 2)
    const path = markerPath(part.width, part.height)
    const points = corners(path)
    expect(points.some(point => point.x === part.width / 2 && point.y === part.height)).toBe(true)
    // nothing below the point or outside the box; the top edge runs the full width but its two rounded corners
    expect(Math.max(...points.map(point => point.y))).toBe(part.height)
    expect(points.every(point => point.x >= 0 && point.x <= part.width && point.y >= 0)).toBe(true)
    const top = points.filter(point => point.y === 0)
    expect(Math.max(...top.map(point => point.x)) - Math.min(...top.map(point => point.x))).toBe(part.width - 2 * points[0].x)
  })

  it('has a finger-sized hit area: its whole box takes the pointer, at least 44 each way, on a team slate, a course and a phone', () => {
    for (const layout of [{}, { lesson: true }, { narrow: true, width: 390 }]) {
      const size = axisMarker(placed(), layout)!
      expect(size.width).toBeGreaterThanOrEqual(MARKER_HIT)
      expect(size.height).toBeGreaterThanOrEqual(MARKER_HIT)
      const notes = partNotes(axisLayout(placed(), layout).parts, placed(), { x: 0, y: 0 }, {})
      const note = notes.find(item => item.options.id === 'card-me')!.options
      expect(note.hitBox).toBe(true)
      expect(note.vectorPath).toBe(markerPath(note.width as number, note.height as number))
    }
    // waiting in its tray it is already that marker (owner, 2026-12-05: "it should be one right away"): the same
    // card and caret in the same finger-sized box (axis-tray-marker.test.ts)
    const tray = partNotes(axisLayout(spectrum()).parts, spectrum(), { x: 0, y: 0 }, {}).find(item => item.options.id === 'card-me')!.options
    expect(tray.hitBox).toBe(true)
    expect(tray.vectorPath).toBe(markerPath(tray.width as number, tray.height as number))
    // an ordinary card (a timeline's moment, too long a name for a marker) is no marker: its outline is its box
    const moments = validateWorkshop(timelineSample())
    const moment = partNotes(axisLayout(moments).parts, moments, { x: 0, y: 0 }, {}).find(item => item.options.id === 'card-' + moments.cards[0].id)!.options
    expect(moment.hitBox).toBeUndefined()
  })

  it('every marker on a board is one size (from its longest name and value), so it never changes shape as it is dragged', () => {
    const board = apply(validateWorkshop(estimateSample()), { kind: 'set_value', value: 2e9 })
    const near = axisMarker(board)!
    const far = axisMarker(apply(board, { kind: 'set_value', value: 7e12 }))!
    expect(far).toEqual(near)
    expect(axisLayout(board).parts.find(item => item.name === 'card-guess')!.marker).toBe(true)
  })

  it('a timeline whose moments have long names keeps them as cards on stems; a range keeps its bar, its ends small triangles on the line', () => {
    const timeline = apply(validateWorkshop(timelineSample()), { kind: 'place_card', card: { id: 'alexnet' }, at: 2012 })
    expect(axisMarker(timeline)).toBeNull()
    expect(axisLayout(timeline).parts.find(item => item.name === 'card-alexnet')!.marker).toBeUndefined()
    expect(paintAxis(timeline, { layout: {} }).some(shape => (shape as { role?: string }).role === 'axis-stem')).toBe(true)
    const range = apply(validateWorkshop({ ...estimateSample(), axis: { scale: 'linear', min: 0, max: 60, unit: 'percent', tick: 5, mode: 'estimate', range: true } } as Workshop),
      { kind: 'set_value', low: 10, high: 20 })
    expect(axisMarker(range)).toBeNull()
    const ends = paintAxis(range, { layout: {} }).filter(shape => /^grip-(lo|hi)-line$/.test((shape as { role?: string }).role ?? ''))
    expect(ends).toHaveLength(2)
    for (const end of ends) expect(end).toMatchObject({ t: 'path' })
  })

  it('a marker touching the line needs no stem; fanned markers stand on stems; reveals beside it stay readable above it', () => {
    const board = placed()
    expect(paintAxis(board, { layout: {} }).some(shape => (shape as { role?: string }).role === 'axis-stem')).toBe(false)
    // a paired spectrum that did not move: "You stayed put" sits above the marker (a note, drawn over the layer)
    const g = axisLayout(board)
    const part = g.parts.find(item => item.name === 'card-me')!
    const stayed = paintAxis(board, { layout: {}, earlier: { me: 60 } }).find(shape => (shape as { role?: string }).role === 'axis-shift-label') as { y: number; text: string }
    expect(stayed.text).toBe('You stayed put')
    expect(stayed.y).toBeLessThan(part.y)
    // the truth's value beside a marker on it goes above the marker too
    const graded = apply(validateWorkshop({ ...estimateSample(), behaviour: { version: 1, rev: 1, rules: [rule('answer', { kind: 'answer', questions: [{ qid: 'q', type: 'estimate', keyRef: 'k' }] }, 'warn'),
      rule('reveal', { kind: 'reveal', after: 'answer', truth: true }, 'warn')] } } as Workshop), { kind: 'set_value', value: 1.5e10 })
    const truth = gradeResponse(graded, axisResponse(graded), { k: { value: 1.5e10 } }).perQuestion[0].truth!
    const guess = axisLayout(graded).parts.find(item => item.name === 'card-guess')!
    expect(guess.marker).toBe(true)
    const label = paintAxis(graded, { layout: {}, release: { truth } }).find(shape => (shape as { role?: string }).role === 'axis-truth-label') as { y: number }
    expect(label.y).toBeLessThan(guess.y)
    // two values close together fan out: the upper one stands on a stem
    const sample = timelineSample()
    const two = validateWorkshop({ ...sample, cards: [{ id: 'a', label: 'GANs', laneId: sample.cards[0].laneId }, { id: 'b', label: 'BERT', laneId: sample.cards[0].laneId }] } as Workshop)
    const fanned = apply(two, { kind: 'place_card', card: { id: 'a' }, at: 2014 }, { kind: 'place_card', card: { id: 'b' }, at: 2014 })
    expect(axisLayout(fanned).parts.filter(item => item.marker)).toHaveLength(2)
    expect(paintAxis(fanned, { layout: {} }).filter(shape => (shape as { role?: string }).role === 'axis-stem')).toHaveLength(1)
  })
})

describe('where a card in hand may go (the kits’ drop targets)', () => {
  it('an axis: its line (lit along its length) for a chip in the tray; the line and the tray for a placed one', () => {
    const waiting = axisKit.dropTargets!(spectrum(), 'me', {})!
    expect(waiting.map(target => [target.name, target.open])).toEqual([['band-line', true]])
    expect(waiting[0].line).toBeTruthy()
    const g = axisLayout(spectrum())
    expect(waiting[0].y + waiting[0].height).toBeGreaterThan(g.lineY)
    const out = axisKit.dropTargets!(placed(), 'me', {})!
    expect(out.map(target => target.name)).toEqual(['band-line', 'column-tray'])
  })

  it('a tree: the nodes that may hold the card are ringed; the ones its rules refuse say why, as the reducer refuses an agent', () => {
    const board = validateWorkshop(discoveryTreeSample())
    // a parked idea (in the tray): a solution, which sits only under an opportunity
    const loose = board.cards.find(card => card.id === 'templates')!
    const targets = nestKit.dropTargets!(board, loose.id, {})!
    const rings = targets.filter(target => target.ring)
    expect(rings.some(target => target.open)).toBe(true)
    const refused = rings.filter(target => !target.open)
    expect(refused.length).toBeGreaterThan(0)
    for (const target of refused) {
      const made = applyWorkshopEdits(board, [{ kind: 'nest_card', card: { id: loose.id }, under: { id: target.name.slice(5) } }])
      expect('refused' in made && made.refused.reason).toBe(target.reason)
    }
    for (const target of rings.filter(item => item.open)) {
      expect('refused' in applyWorkshopEdits(board, [{ kind: 'nest_card', card: { id: loose.id }, under: { id: target.name.slice(5) } }])).toBe(false)
    }
  })

  it('a grid sheet: each cell where the tile fits is lit, each where it does not says why; the tray takes a placed tile back', () => {
    const board = validateWorkshop(worksheetSample())
    const tile = board.cards.find(card => card.cell)!
    const targets = gridKit.dropTargets!(board, tile.id, {})!
    const cells = targets.filter(target => target.name.startsWith('cell-'))
    expect(cells.some(target => target.open)).toBe(true)
    expect(cells.filter(target => !target.open).every(target => typeof target.reason === 'string' && target.reason.length > 0)).toBe(true)
    expect(targets.at(-1)!.name).toBe('column-tray')
    // never its own cell
    expect(cells.some(target => target.name === `cell-${tile.laneId}-${tile.cell!.row + 1}-${tile.cell!.col + 1}`)).toBe(false)
  })
})

describe('the cue drawing', () => {
  it('moves a note outline (M, H, V, L, Q) to where it is drawn', () => {
    expect(shiftPath('M 6 0 H 90 Q 96 0 93 5 L 48 80 L 3 5 Q 0 0 6 0 Z', 10, 20)).toBe('M 16 20 H 100 Q 106 20 103 25 L 58 100 L 13 25 Q 10 20 16 20 Z')
    expect(shiftPath('M 0 0 H 10 V 5 H 0 Z', 1, 2)).toBe('M 1 2 H 11 V 7 H 1 Z')
  })

  it('lights in the board’s accent where it reads on the columns, else in a colour that does; refusals read at 4.5:1', () => {
    expect(cueInk().open).toBe('#1f7a5c')
    const warm = cueInk({ ink: '#f6efe3', paper: '#2b2119', accent: '#e8b765' })
    expect(warm.open).toBe('#e8b765')
    const dim = cueInk({ ink: '#1d2b24', paper: '#f7f3e8', accent: '#f7f0d8' })
    expect(dim.open).not.toBe('#f7f0d8')
  })
})
