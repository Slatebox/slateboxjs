import { describe, expect, it } from 'vitest'
import { boardChromeLayout, validateWorkshop, type Workshop } from '../../src/workshops/model'
import '../../src/workshops/behaviour'
import { kitFor } from '../../src/boards'
import '../../src/boards/axis'
import { estimateSample } from '../../src/workshops/rules'

/**
 * TEST walk r2 (j), 2026-12-04: an estimate board's rule chips ran past its right edge (and, in an era check's overview,
 * over the next question's card). The chips' rows are worked out at full size and kept at every zoom (board-chrome
 * test), so zoomed out (the chrome a size up) a row grew k times wider than the board. Now a chip that would pass the
 * board's edge is shortened with "…" to the room left (left out when even that has no room), at every scale; the rows
 * keep their shape.
 */
const set = { by: 'Slatebox', at: '2026-12-04T00:00:00.000Z', via: 'preset' as const }
const rule = (id: string, body: Record<string, unknown>, severity: 'refuse' | 'warn' = 'warn') => ({ id, on: true, severity, set, ...body })
function rangeBoard(): Workshop {
  const base = estimateSample()
  return validateWorkshop({
    ...base, title: 'Drag both ends to a range you are sure of',
    axis: { scale: 'linear', min: 0, max: 60, unit: 'percent', tick: 6, mode: 'estimate', range: true },
    cards: [{ id: 'guess', label: 'My range', laneId: 'tray' }],
    behaviour: { version: 1, rev: 1, rules: [
      rule('answer', { kind: 'answer', questions: [{ qid: 'q', type: 'estimate', keyRef: 'k' }] }), rule('reveal', { kind: 'reveal', after: 'answer', truth: true }),
      rule('snap', { kind: 'axisSnap', step: 0.5 }, 'refuse'), rule('width', { kind: 'rangeWidth', max: 40 }, 'refuse'),
      rule('tally', { kind: 'tally', show: 'after-answer', as: 'distribution' }),
    ] },
  } as Workshop)
}

describe('a board\'s rule chips stay within the board at every scale', () => {
  const board = rangeBoard()
  const kit = kitFor('axis')!
  for (const [name, size] of [['as drawn', kit.places(board, {})], ['narrow', { width: 420, height: 300 }]] as const) {
    it(`an estimate's chips (${name}) never pass its right edge, shortened with "…" when they would`, () => {
      const one = boardChromeLayout(board, size)
      expect(one.placed.length).toBeGreaterThan(2)
      for (const k of [1, 1.3, 1.6, 2, 2.5]) {
        const at = boardChromeLayout(board, size, { scale: k })
        // The rows keep their shape; a chip with no room even shortened is left out at that scale.
        expect(at.rows).toBe(one.rows)
        expect(at.placed.length).toBeGreaterThan(0)
        for (const p of at.placed) {
          expect([k, p.item.text, Math.round(p.x + p.width)]).toEqual([k, p.item.text, Math.min(Math.round(p.x + p.width), Math.round(size.width))])
          // Whole, or shortened with "…".
          expect(one.legend.some(item => item.text === p.item.text) || p.item.text.endsWith('…')).toBe(true)
        }
      }
    })
  }
})
