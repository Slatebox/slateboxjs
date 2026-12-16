import { describe, expect, it } from 'vitest'
import "../../src/workshops/behaviour"
import { validateWorkshop } from "../../src/workshops/model"
import { estimateSample, spectrumSample, timelineSample } from '../../src/workshops/rules'
import { axisLayout, axisMarker, MARKER_HIT } from '../../src/boards/axis'
import { partNotes } from '../../src/boards/readouts'

// Owner, TEST 2026-12-05 (the AI course's spectrum stop): "it should be one right away"; since 2026-12-16 a
// rounded card with a small caret, not a triangle. A chip that becomes a marker on the line waits in its tray as that same marker: the same box (so the
// place it is held by stays over its tip and the drop ghost sits under it, not beside it), the same card-and-caret outline,
// its name in it, a finger's hit box. A board whose chips stay cards (a timeline's long names) keeps cards in its tray.
const layouts = [['editor', {}], ['lesson 1440', { lesson: true }], ['phone 390', { narrow: true, width: 390 }], ['lesson phone', { lesson: true, narrow: true, width: 390 }]] as const
const placed = (board: ReturnType<typeof validateWorkshop>, at: number) => validateWorkshop({ ...board, cards: board.cards.map(c => ({ ...c, laneId: 'line', at })) })

describe('a marker waits in its tray as the card and caret it becomes', () => {
  for (const [kind, make, at] of [['spectrum', spectrumSample, 40], ['estimate', estimateSample, 1.75e11]] as const) {
    for (const [where, layout] of layouts) {
      it(`${kind}, ${where}: the tray chip is the placed marker's shape and size, its name in it`, () => {
        const waiting = validateWorkshop(make())
        const marker = axisMarker(waiting, layout)
        expect(marker).toBeTruthy()
        const g = axisLayout(waiting, layout)
        const chips = g.parts.filter(p => p.name.startsWith('card-'))
        expect(chips.length).toBeGreaterThan(0)
        const after = axisLayout(placed(waiting, at), layout).parts.find(p => p.name === chips[0].name)!
        expect(after.marker).toBe(true)
        for (const chip of chips) {
          const card = waiting.cards.find(c => 'card-' + c.id === chip.name)!
          expect(chip.marker).toBe(true)
          expect([chip.width, chip.height]).toEqual([after.width, after.height])
          expect(chip.textYAlign).toBe(after.textYAlign)
          expect(chip.fontSize).toBe(after.fontSize)
          // a phone lesson's marker reads at its chips' narrow learn type (a phone station's words at 18 or more)
          if ('lesson' in layout && 'narrow' in layout) expect(chip.fontSize).toBeGreaterThanOrEqual(18)
          expect(chip.text).toBe(card.label)
          expect(Math.min(chip.width, chip.height)).toBeGreaterThanOrEqual(MARKER_HIT)
          // inside the tray, under its header
          expect(chip.y).toBeGreaterThanOrEqual(g.trayTop)
          expect(chip.y + chip.height).toBeLessThanOrEqual(g.height)
          // drawn as the card and caret (its outline, the whole box taking the pointer), in the placed marker's colors
          const [mine] = partNotes([chip], waiting, { x: 0, y: 0 }, {})
          const [there] = partNotes([after], placed(waiting, at), { x: 0, y: 0 }, {})
          const o = mine.options as Record<string, unknown>, p = there.options as Record<string, unknown>
          expect(o.hitBox).toBe(true)
          expect(o.vectorPath).toBe(p.vectorPath)
          expect(String(o.vectorPath)).toMatch(/L [\d.]+ [\d.]+ L/)
          for (const key of ['backgroundColor', 'borderColor', 'borderWidth', 'foregroundColor']) expect(o[key]).toEqual(p[key])
        }
      })
    }
  }
  it('a timeline (names too long for a marker) keeps cards in its tray', () => {
    const board = validateWorkshop(timelineSample())
    expect(axisMarker(board, {})).toBeNull()
    for (const chip of axisLayout(board, {}).parts.filter(p => p.name.startsWith('card-') && board.cards.find(c => 'card-' + c.id === p.name)?.laneId !== 'line')) {
      expect(chip.marker).toBeFalsy()
    }
  })
})
