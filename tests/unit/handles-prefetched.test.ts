// The main entry's stand-in for a line's end handles (vite.config.ts swaps utils/handlesPrefetched.js in for
// handles.js): the same lazy handles the canvas entry uses, and the chunk starts loading on its own once the page has
// painted and gone idle, so the handles are there before a person selects a line.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it, vi } from 'vitest'

describe('handlesPrefetched', () => {
  it('fetches the handles once the page is idle, with no line asking', async () => {
    vi.resetModules()
    const frames: Array<() => void> = []
    const idle: Array<() => void> = []
    vi.stubGlobal('requestAnimationFrame', (fn: () => void) => frames.push(fn))
    vi.stubGlobal('requestIdleCallback', (fn: () => void) => idle.push(fn))
    try {
      const prefetched = await import('../../src/vendor/svg-connectable/utils/handlesPrefetched.js')
      const lazy = await import('../../src/vendor/svg-connectable/utils/handlesLazy.js')
      expect(prefetched.updateHandles).toBe(lazy.updateHandles)
      expect(prefetched.loadHandles).toBe(lazy.loadHandles)
      // Two frames, then idle: the prefetch runs; loadHandles hands back the real module.
      expect(idle.length).toBe(0)
      frames.shift()!()
      frames.shift()!()
      expect(idle.length).toBe(1)
      const loadSpy = vi.fn()
      idle.shift()!()
      const mod: any = await prefetched.loadHandles().then((m: any) => (loadSpy(), m))
      expect(loadSpy).toHaveBeenCalled()
      const real = await import('../../src/vendor/svg-connectable/utils/handles.js')
      expect(mod.updateHandles).toBe(real.updateHandles)
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('the main build swaps it in for svg.connectable.js only', () => {
    const config = readFileSync(resolve(__dirname, '../../vite.config.ts'), 'utf8')
    expect(config).toMatch(/source === '\.\/utils\/handles\.js' && importer\?\.endsWith\('\/svg-connectable\/svg\.connectable\.js'\)\) return resolve\(__dirname, 'src\/vendor\/svg-connectable\/utils\/handlesPrefetched\.js'\)/)
  })
})
