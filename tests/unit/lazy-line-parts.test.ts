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
