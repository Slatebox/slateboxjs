// slateboxjs/draw (src/draw): describe a drawing, get a checked SVG back. A build of its own, so no file the canvas loads
// changes by a byte; it takes the artwork sanitizer from the operations file beside it in dist/ rather than carrying a
// second copy, and is loaded only by a host that asks for it.
import { defineConfig } from 'vite'
import { resolve } from 'path'
import { stripComments, stripIndent } from './scripts/vite-lean-build.mjs'

const operationsEntry = 'slateboxjs-operations-entry'

export default defineConfig({
  plugins: [{
    name: 'draw-uses-operations-entry',
    enforce: 'pre',
    resolveId(source, importer) {
      if (source === '../operations' && importer?.endsWith('/src/draw/index.ts')) return { id: operationsEntry, external: true }
    },
    renderChunk(code, _chunk, options) {
      if (!code.includes(operationsEntry)) return null
      return { code: code.split(operationsEntry).join('./operations.' + (options.format === 'es' ? 'mjs' : 'cjs')), map: null }
    },
  }, stripComments(), stripIndent()],
  build: {
    emptyOutDir: false,
    copyPublicDir: false,
    lib: {
      entry: { draw: resolve(__dirname, 'src/draw/index.ts') },
      formats: ['es', 'cjs'],
      fileName: (format, entry) => entry + (format === 'es' ? '.mjs' : '.cjs'),
    },
    target: 'es2020',
  },
})
