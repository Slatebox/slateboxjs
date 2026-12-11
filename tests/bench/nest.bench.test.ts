// Bench 0 (headless): drag start and per-move cost of the nest boards' Dragology chooser, at the cap and past it.
// Moved out of tests/unit/nest.test.ts (chore/honest-reds-1211): timed inside the full unit suite it failed under
// load ("3276/3277") and was carried as a tolerated red. The budgets are real and never relaxed; run them on a quiet
// machine with `npm run bench`. The behaviour (every move answers with a whole board) stays in the unit suite.
import { describe, expect, it } from 'vitest'
import { validateWorkshop, type Workshop } from '../../src/workshops/model'
import { orderKeys } from '../../src/workshops/rules'
import { sortEvidenceSample } from '../../src/workshops/samples'
import { nestKit } from '../../src/boards/nest'
// The rulebook registers itself on import (as in the unit suite): a board with rules needs it to validate.
import '../../src/workshops/behaviour'

describe('bench 0 (headless): drag start and per-move cost at the cap', () => {
  const big = (n: number) => {
    const board = sortEvidenceSample()
    const piles = Math.max(3, Math.round(n / 5))
    const keys = orderKeys(n)
    const cards: Workshop['cards'] = []
    for (let p = 0; p < piles; p++) cards.push({ id: 'p' + p, label: 'Pile ' + p, laneId: 'piles', role: 'pile', order: keys[p] })
    for (let i = 0; cards.length < n; i++) cards.push({ id: 'n' + i, label: 'Evidence note number ' + i, laneId: 'piles', role: 'note', parentId: 'p' + (i % piles), order: keys[i], source: 'Customer ' + (i % 9) })
    return { ...board, cards }
  }
  const p95 = (values: number[]) => values.sort((a, b) => a - b)[Math.floor(values.length * 0.95)]
  const bench = (board: Workshop, layout = {}) => {
    const starts: number[] = [], moves: number[] = []
    for (let run = 0; run < 6; run++) {
      const t0 = performance.now()
      const choose = nestKit.chooser(board, 'n' + run, { x: 20, y: 20 }, layout)!
      starts.push(performance.now() - t0)
      for (let i = 0; i < 60; i++) {
        const t = performance.now()
        choose({ x: 250 + (i * 37) % 800, y: 90 + (i * 53) % 500 })
        moves.push(performance.now() - t)
      }
    }
    starts.sort((a, b) => a - b)
    return { start: starts[Math.floor(starts.length / 2)], move: p95(moves) }
  }
  it('40 items (the cap): drag start ≤ 12.5 ms and p95 per move ≤ 2 ms (the 50 / 8 ms phone budget at 4× CPU, here unthrottled)', () => {
    const { start, move } = bench(validateWorkshop(big(40)))
    console.log(`bench0 40 items: drag start ${start.toFixed(1)} ms (median), p95 move ${move.toFixed(2)} ms`)
    expect(start).toBeLessThanOrEqual(12.5)
    expect(move).toBeLessThanOrEqual(2)
  })
  it('150 items and 30 piles (what raising the cap needs): measured, and the phone outline too', () => {
    // Not a valid board yet (the cap is 40): the chooser is measured on it as it would be after bench 0.
    const board = big(150)
    const wide = bench(board), phone = bench(board, { narrow: true, width: 358 })
    console.log(`bench0 150 items: drag start ${wide.start.toFixed(1)} ms, p95 move ${wide.move.toFixed(2)} ms; outline at 390: ${phone.start.toFixed(1)} ms, ${phone.move.toFixed(2)} ms`)
    expect(wide.move).toBeLessThanOrEqual(2)
  })
})
