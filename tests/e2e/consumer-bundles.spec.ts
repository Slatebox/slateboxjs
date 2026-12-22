import { test, expect } from '@playwright/test'
import { build as esbuild } from 'esbuild'
import { rollup } from 'rollup'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

/**
 * The built files as a host's own bundler takes them: a small app that imports three things from dist/slateboxjs.mjs,
 * bundled once by esbuild and once by rollup (each minifying or shaking as a host would), draws the sample slate and
 * selects a note, with no page error. The build's blank pass (scripts/vite-lean-build.mjs stripBlanks) must leave
 * dist/ a host can bundle.
 */
const root = resolve(__dirname, '../..')
const entry = (out: string) => {
  const sample = readFileSync(join(root, 'tests/fixtures/sample-slate.json'), 'utf8')
  const file = join(out, 'app.mjs')
  writeFileSync(file, `import { Slate, exportSVG, visibleAgents } from ${JSON.stringify(join(root, 'dist/slateboxjs.mjs'))}
const slate = new Slate(document.getElementById('slate'), { name: 'Host bundle', enabled: true, showMultiSelect: false, showUndoRedo: false, showZoom: false, viewPort: { showCoordinates: false }, panZoom: { enabled: false } })
window.slate = slate
window.helpers = [typeof exportSVG, typeof visibleAgents]
slate.loadJSON(${sample}, false, true).then(() => { document.body.dataset.drawn = 'true' })
`)
  return file
}
const page = `<!doctype html><html><meta charset="utf-8"><style>#slate{width:900px;height:560px}</style><div id="slate"></div><script type="module" src="./out/app.js"></script></html>`

const bundlers: Record<string, (input: string, outDir: string) => Promise<void>> = {
  esbuild: async (input, outDir) => {
    await esbuild({ entryPoints: { app: input }, bundle: true, minify: true, splitting: true, format: 'esm', outdir: outDir, external: ['yjs', 'y-websocket'], logLevel: 'silent' })
  },
  rollup: async (input, outDir) => {
    const bundle = await rollup({ input: { app: input }, external: ['yjs', 'y-websocket'], onwarn: () => {} })
    await bundle.write({ dir: outDir, format: 'es', entryFileNames: '[name].js', chunkFileNames: '[name]-[hash].js' })
    await bundle.close()
  },
}

for (const [name, bundle] of Object.entries(bundlers)) {
  test(`a host app bundled by ${name} from dist/ draws a slate and selects a note`, async ({ page: tab }, info) => {
    const dir = info.outputPath(name)
    mkdirSync(join(dir, 'out'), { recursive: true })
    await bundle(entry(dir), join(dir, 'out'))
    expect(readdirSync(join(dir, 'out')).some(file => file === 'app.js')).toBe(true)
    const errors: string[] = []
    tab.on('pageerror', error => errors.push(String(error)))
    await tab.route('http://host.test/**', route => {
      const path = new URL(route.request().url()).pathname
      if (path === '/') return route.fulfill({ contentType: 'text/html', body: page })
      try { return route.fulfill({ contentType: 'text/javascript', body: readFileSync(join(dir, path)) }) } catch { return route.fulfill({ status: 404, body: '' }) }
    })
    await tab.goto('http://host.test/')
    await expect(tab.locator('body')).toHaveAttribute('data-drawn', 'true', { timeout: 30000 })
    const drawn = await tab.evaluate(() => {
      const slate = (window as any).slate
      return { notes: slate.nodes.allNodes.length, groups: document.querySelectorAll('#slate svg g[id]').length, helpers: (window as any).helpers }
    })
    expect(drawn.notes).toBeGreaterThan(1)
    expect(drawn.helpers).toEqual(['function', 'function'])
    await tab.evaluate(() => { const slate = (window as any).slate; slate.selectNode(slate.nodes.allNodes[0]) })
    await expect(tab.locator('#slate .svg_select_handle_rot_knob')).toHaveCount(1, { timeout: 10000 })
    expect(errors).toEqual([])
  })
}
