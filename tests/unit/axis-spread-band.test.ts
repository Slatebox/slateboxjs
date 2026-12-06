import { describe, expect, it } from 'vitest'
import "../../src/workshops/behaviour"
import { validateWorkshop, type Workshop } from "../../src/workshops/model"
import { estimateSample, spectrumSample } from '../../src/workshops/rules'
import { axisLayout, paintAxis } from '../../src/boards/axis'

// TEST v2.10.11 after-checks (course player, the AI course's opening spectrum and the estimate stops):
// at 1440 a lesson's marker waiting in its tray hung 11px below the line's lighter band (the tray sits in the spread's
// room, the band stopped above it); at 390 the spread's "class median" label stacked up into the 50, 60 and 70 under
// the line. The band holds every waiting marker, and the spread's labels clear the tick words and one another.
const set = { by: 'Slatebox', at: '2026-12-04T00:00:00.000Z', via: 'preset' as const }
const tally = { id: 'tally', on: true, severity: 'warn', set, kind: 'tally', show: 'after-answer', as: 'distribution' }
const withSpread = (board: Workshop, spread: Workshop['tally']) => validateWorkshop({ ...board, tally: spread, behaviour: { version: 1, rev: 1, rules: [...(board.behaviour?.rules ?? []).filter(r => r.kind !== 'tally'), tally] } } as Workshop)
const aiCourse = () => withSpread({
  version: 1, kind: 'axis', title: 'Before we start: how well do you know the story of modern AI?',
  axis: { scale: 'linear', min: 0, max: 100, unit: 'number', tick: 10, mode: 'spectrum', labels: ['Not at all', 'Very well'] },
  lanes: [{ id: 'line', label: 'Where you stand' }, { id: 'tray', label: 'Your marker' }], cards: [{ id: 'me', label: 'Me', laneId: 'tray' }],
} as unknown as Workshop, { as: 'distribution', bins: [0, 0, 0, 0, 0, 0, 1, 0, 0, 0], n: 1, median: 60 })
const boards: [string, () => Workshop, number, number][] = [
  ['the AI course spectrum', aiCourse, 50, 60],
  ['a spectrum', () => withSpread(validateWorkshop(spectrumSample()), { as: 'distribution', bins: [0, 1, 1, 2, 3, 5, 8, 7, 4, 2], n: 33, median: 64 }), 55, 64],
  ['an estimate', () => withSpread(validateWorkshop(estimateSample()), { as: 'distribution', bins: [0, 1, 2, 4, 6, 9, 5, 3, 1, 0], n: 31, median: 9e10 }), 1.2e11, 9e10],
]
const layouts = [['lesson 1440', { lesson: true }], ['lesson phone 390', { lesson: true, narrow: true, width: 374 }], ['phone 390', { narrow: true, width: 374 }]] as const
const placed = (board: Workshop, at: number) => validateWorkshop({ ...board, cards: board.cards.map(c => ({ ...c, laneId: 'line', at })) })
/** A text's box as the layer sets it: a bold face's width (0.58 a letter), ascent 0.78 and descent 0.24 of its size. */
const boxOf = (s: { x: number; y: number; text: string; size: number; anchor?: string }) => {
  const w = s.text.length * s.size * 0.58
  const left = s.anchor === 'middle' ? s.x - w / 2 : s.anchor === 'end' ? s.x - w : s.x
  return { left, right: left + w, top: s.y - s.size * 0.78, bottom: s.y + s.size * 0.24, text: s.text }
}
type Box = ReturnType<typeof boxOf>
const meet = (a: Box, b: Box) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom

describe('a lesson tray marker sits inside the line\'s band', () => {
  for (const [name, make] of boards) {
    for (const [where, layout] of layouts.filter(([w]) => w.startsWith('lesson'))) {
      it(`${name}, ${where}: every waiting marker's tip is inside the band`, () => {
        const g = axisLayout(make(), layout)
        const band = g.parts.find(p => p.name === 'column-line')!
        const chips = g.parts.filter(p => p.name.startsWith('card-'))
        expect(chips.length).toBeGreaterThan(0)
        for (const chip of chips) {
          expect(chip.y).toBeGreaterThanOrEqual(band.y)
          expect(chip.y + chip.height).toBeLessThanOrEqual(band.y + band.height)
        }
        // and the band never reaches past the board
        expect(band.y + band.height).toBeLessThanOrEqual(g.height)
      })
    }
  }
})

describe('the spread\'s labels clear the tick words and one another', () => {
  for (const [name, make, mine, median] of boards) {
    for (const [where, layout] of layouts) {
      it(`${name}, ${where}: you at ${mine}, class median at ${median}`, () => {
        const board = placed(make(), mine)
        const g = axisLayout(board, layout)
        const shapes = paintAxis(board, { layout, release: { truth: null } as never, earlier: {}, answering: true } as never)
        const texts = shapes.filter(s => s.t === 'text') as unknown as { x: number; y: number; text: string; size: number; anchor?: string; role?: string }[]
        const labels = texts.filter(s => s.role === 'axis-label').map(boxOf)
        const ticks = texts.filter(s => s.role === 'axis-tick').map(boxOf)
        expect(labels.map(l => l.text).sort()).toEqual(['class median', 'you'])
        for (const label of labels) {
          for (const tick of ticks) expect(meet(label, tick), `"${label.text}" covers tick "${tick.text}"`).toBe(false)
          expect(label.left).toBeGreaterThanOrEqual(0)
          expect(label.right).toBeLessThanOrEqual(g.width)
          expect(label.bottom).toBeLessThanOrEqual(g.histTop!)
        }
        expect(meet(labels[0], labels[1]), 'the two labels cover each other').toBe(false)
        // each label's mark stays on its own value, from the label's row down through the spread
        const marks = shapes.filter(s => s.t === 'line' && /^axis-mark-/.test((s as { role?: string }).role ?? '')) as unknown as { x1: number; x2: number }[]
        expect(marks).toHaveLength(2)
        for (const m of marks) expect(m.x1).toBe(m.x2)
      })
    }
  }
  it('three labels close together (you, median, truth) on a phone stay one row, apart and on the board', async () => {
    const { axisSpreadLabels } = await import('../../src/boards/axisKit')
    const out = axisSpreadLabels([{ x: 300, text: 'you' }, { x: 310, text: 'class median' }, { x: 305, text: 'truth' }], 21, 374)
    const sorted = [...out].sort((a, b) => a.left - b.left)
    for (let k = 1; k < sorted.length; k++) expect(sorted[k].left).toBeGreaterThanOrEqual(sorted[k - 1].right)
    for (const p of out) { expect(p.left).toBeGreaterThanOrEqual(0); expect(p.right).toBeLessThanOrEqual(374) }
  })
})
