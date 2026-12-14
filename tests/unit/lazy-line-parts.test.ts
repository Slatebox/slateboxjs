// The canvas entry's stand-ins for the routing around notes and a line's end handles (vite.canvas.config.ts swaps them
// in): the usual elbows and no handles until the real modules arrive, then the same answers as the real modules, and
// every line that asked draws again.
import { describe, expect, it, vi } from 'vitest'
import { orthogonalPoints as routed, defaultOrthogonal } from '../../src/vendor/svg-connectable/utils/orthoRoute.js'

const args = () => ({
  source: { x: 0, y: 0, width: 100, height: 60 },
  target: { x: 400, y: 0, width: 100, height: 60 },
  start: [100, 30], end: [400, 30], c1: [50, 30], c2: [450, 30], curveRadius: 20,
  boxes: [{ x: 220, y: -40, width: 60, height: 140 }],
})

describe('orthoRouteLazy', () => {
  it('draws the usual elbows until the routing is here, then routes as orthoRoute does and redraws the lines that waited', async () => {
    vi.resetModules()
    const lazy = await import('../../src/vendor/svg-connectable/utils/orthoRouteLazy.js')
    const a = args()
    const ready = vi.fn()
    lazy.onOrthoRouteReady(ready)
    const before = lazy.orthogonalPoints(a)
    expect(before).toEqual({ points: defaultOrthogonal(a.start, a.end, a.c1, a.c2, a.curveRadius), routed: null })
    await lazy.loadOrthoRoute()
    expect(ready).toHaveBeenCalledTimes(1)
    expect(lazy.orthogonalPoints(a)).toEqual(routed(a))
    const late = vi.fn()
    lazy.onOrthoRouteReady(late)
    expect(late).not.toHaveBeenCalled()
  })
})

describe('orthoRouteLazy: the lines that waited draw again a few per turn', () => {
  it('gives the page the thread back between turns when many lines waited (one long task before)', async () => {
    vi.resetModules()
    const lazy = await import('../../src/vendor/svg-connectable/utils/orthoRouteLazy.js')
    let t = 0
    const now = vi.spyOn(performance, 'now').mockImplementation(() => t)
    const yields = vi.fn(() => Promise.resolve())
    const before = (globalThis as any).scheduler
    ;(globalThis as any).scheduler = { yield: yields }
    try {
      const drawn: number[] = []
      // 20 lines, 5 ms each: 100 ms in all, in turns of REDRAW_TURN_MS (12 ms): a turn ends after 3 lines
      for (let i = 0; i < 20; i += 1) lazy.onOrthoRouteReady(() => { t += 5; drawn.push(i) })
      await lazy.loadOrthoRoute()
      expect(drawn).toEqual([...Array(20).keys()])
      expect(yields.mock.calls.length).toBeGreaterThanOrEqual(6)
    } finally {
      now.mockRestore()
      ;(globalThis as any).scheduler = before
    }
  })

  it('redrawInTurns: a turn ends once it has run its budget; one that throws leaves the rest drawing', async () => {
    const { redrawInTurns } = await import('../../src/vendor/svg-connectable/utils/redrawInTurns.js')
    let t = 0
    const pause = vi.fn(async () => {})
    const seen: string[] = []
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const turns = await redrawInTurns([
      () => { t += 10; seen.push('a') }, () => { t += 10; seen.push('b') }, () => { t += 1; throw new Error('gone') },
      () => { t += 30; seen.push('d') }, () => { seen.push('e') },
    ], { pause, now: () => t, budget: 12 })
    warn.mockRestore()
    expect(seen).toEqual(['a', 'b', 'd', 'e'])
    // a, b (20 ms) | the throw, d (31 ms) | e
    expect(pause).toHaveBeenCalledTimes(2)
    expect(turns).toBe(3)
    expect(await redrawInTurns([], { pause, now: () => 0 })).toBe(1)
  })
})

describe('handlesLazy', () => {
  it('does nothing for a line that shows no handles, and draws a selected line again once the handles are here', async () => {
    vi.resetModules()
    const lazy = await import('../../src/vendor/svg-connectable/utils/handlesLazy.js')
    const hidden = { showHandles: false, update: vi.fn(), connector: { node: { isConnected: true } } }
    lazy.updateHandles(hidden, [['M', 0, 0], ['L', 10, 0]])
    const shown = { showHandles: true, update: vi.fn(), connector: { node: { isConnected: true } } }
    lazy.updateHandles(shown, [['M', 0, 0], ['L', 10, 0]])
    await lazy.loadHandles()
    await Promise.resolve()
    expect(hidden.update).not.toHaveBeenCalled()
    expect(shown.update).toHaveBeenCalledTimes(1)
  })
})

describe('handlesLazy: the lines that asked before the handles arrived (boot TBT, 2026-12-14)', () => {
  it('draws each line again once, however often it asked, and gives the page the thread back between turns', async () => {
    vi.resetModules()
    const lazy = await import('../../src/vendor/svg-connectable/utils/handlesLazy.js')
    let t = 0
    const now = vi.spyOn(performance, 'now').mockImplementation(() => t)
    const yields = vi.fn(() => Promise.resolve())
    const before = (globalThis as any).scheduler
    ;(globalThis as any).scheduler = { yield: yields }
    try {
      // 20 lines, each drawn 4 times while the slate loaded (each draw asks for the handles), 5 ms a redraw
      const lines = Array.from({ length: 20 }, () => ({ showHandles: true, update: vi.fn(() => { t += 5 }), connector: { node: { isConnected: true } } }))
      for (let pass = 0; pass < 4; pass += 1) for (const line of lines) lazy.updateHandles(line, [['M', 0, 0], ['L', 10, 0]])
      await lazy.loadHandles()
      for (let i = 0; i < 50; i += 1) await Promise.resolve()
      for (const line of lines) expect(line.update).toHaveBeenCalledTimes(1)
      expect(yields.mock.calls.length).toBeGreaterThanOrEqual(6)
    } finally {
      now.mockRestore()
      ;(globalThis as any).scheduler = before
    }
  })
})
