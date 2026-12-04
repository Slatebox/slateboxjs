import { describe, expect, it } from 'vitest'
import { validateWorkshop, type Workshop } from '../../src/workshops/model'
import { estimateSample, timelineSample, axisPlace, closenessInk } from '../../src/workshops/rules'
import { contrast } from '../../src/workshops/appearance'
import '../../src/workshops/behaviour'
import { axisInk, axisKit, paintAxis } from '../../src/boards/axis'

// Review of round 2's axis boards: what a learner on a dark course era sees, what a keyboard and a phone can still do on
// a coarse log line, and what a screen reader says a chip is.

const set = { by: 'Slatebox', at: '2026-12-04T00:00:00.000Z', via: 'preset' as const }
const rule = (id: string, body: Record<string, unknown>, severity: 'refuse' | 'warn' = 'refuse') => ({ id, on: true, severity, set, ...body })
const navy = { ink: '#f4ecd8', paper: '#0f1c33', accent: '#f2a93b' }
const paper = { ink: '#1d2b24', paper: '#f7f3e8', accent: '#2f6f5e' }
const column = (p: typeof navy) => {
  // boardPalette's column on a dark paper: the paper lifted 6% toward the ink; on a light one, 5% toward the accent.
  const mixed = (a: string, b: string, t: number) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('')
  return p === navy ? mixed(p.paper, p.ink, 0.06) : mixed(p.paper, p.accent, 0.05)
}

describe('the axis layer on a designed slate (a course era) reads from its palette, not the light defaults', () => {
  for (const [name, palette] of [['navy', navy], ['paper', paper]] as const) {
    it('on ' + name + ': words 4.5:1 and marks 3:1 against the column, no custom property left to chance', () => {
      const board = validateWorkshop({ ...timelineSample(), appearance: { palette } } as Workshop)
      const ink = axisInk(board)
      const fill = column(palette)
      for (const word of [ink.ink, ink.shift, ink.close.full, ink.close.half, ink.close.off]) expect(contrast(word, fill)).toBeGreaterThanOrEqual(4.5)
      for (const mark of [ink.bar, ink.bin]) expect(contrast(mark, fill)).toBeGreaterThanOrEqual(3)
      const placed = axisPlace(board, 'watson', 2011)
      const shapes = paintAxis(placed, { layout: {}, release: { truth: { t: 'values', at: { watson: 2011 }, close: { watson: 'full' } } } })
      expect(shapes.length).toBeGreaterThan(10)
      for (const shape of shapes) expect(JSON.stringify(shape)).not.toMatch(/var\(--slatebox-board/)
    })
  }

  it('off a designed slate: the board’s custom properties, so the app’s dark canvas lifts them, closeness included', () => {
    const ink = axisInk(validateWorkshop(timelineSample()))
    expect(ink.ink).toMatch(/^var\(--slatebox-board-canvas-ink/)
    expect(closenessInk.full).toMatch(/^var\(--slatebox-board-accept/)
    expect(closenessInk.off).toMatch(/^var\(--slatebox-board-refuse/)
  })
})

describe('a coarse log line still moves by keyboard and by the phone’s stepper', () => {
  it('one-figure snap: Right goes to the next figure, Left back, never stuck', () => {
    const board = validateWorkshop({ ...estimateSample(), behaviour: { version: 1, rev: 1, rules: [rule('snap', { kind: 'axisSnap', step: 1 })] } } as Workshop)
    const placed = axisPlace(board, 'guess', 1e10)
    expect(placed.cards[0].at).toBe(1e10)
    const right = axisKit.keyEdit!(placed, 'card-guess', { key: 'ArrowRight', shiftKey: false }) as { at: number }[]
    expect(right[0].at).toBe(2e10)
    const left = axisKit.keyEdit!(placed, 'card-guess', { key: 'ArrowLeft', shiftKey: false }) as { at: number }[]
    expect(left[0].at).toBe(9e9)
    const inc = axisKit.handleDrag!(placed, 'handle-inc-guess', { x: 0, y: 0 }, { narrow: true }) as () => { next: Workshop }
    expect(inc().next.cards[0].at).toBe(2e10)
  })

  it('the default two-figure snap moves a twentieth of a decade, as before', () => {
    const placed = axisPlace(validateWorkshop(estimateSample()), 'guess', 1.5e11)
    expect((axisKit.keyEdit!(placed, 'card-guess', { key: 'ArrowRight', shiftKey: false }) as { at: number }[])[0].at).toBe(1.7e11)
  })
})

describe('a screen reader hears where a chip is, not only its column', () => {
  it('a placed chip says its value; a waiting one says how to place it; an anchor says it stays', () => {
    const board = validateWorkshop(timelineSample())
    expect(axisKit.cardName!(board, 'watson')).toBe('Watson wins Jeopardy!, in To place. Enter puts it on the middle of the line.')
    const placed = axisPlace(board, 'watson', 2011)
    expect(axisKit.cardName!(placed, 'watson')).toMatch(/^Watson wins Jeopardy!, at 2011\. Left and Right move it along the line, Shift for ten steps; Escape takes it back to the tray\.$/)
    const anchored = validateWorkshop({ ...placed, behaviour: { version: 1, rev: 1, rules: [rule('lock', { kind: 'locked', cards: ['watson'] })] } })
    expect(axisKit.cardName!(anchored, 'watson')).toBe('Watson wins Jeopardy!, at 2011: an anchor, it stays put.')
  })
})
