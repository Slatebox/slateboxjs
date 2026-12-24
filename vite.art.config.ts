// slateboxjs/art (src/art): drawings that belong to a design. A build of its own beside slateboxjs/draw, which stays the
// file it was: this one takes the prompt and the checks from draw and the artwork sanitizer from operations, both beside
// it in dist/, and is loaded only by a host that asks for it.
import { defineConfig } from 'vite'
import { resolve } from 'path'
import { stripComments, stripIndent } from './scripts/vite-lean-build.mjs'

const BESIDE = { '../draw': 'draw', '../operations': 'operations' } as const
const entryOf = (name: string) => `slateboxjs-${name}-entry`

export default defineConfig({
  plugins: [{
    name: 'art-uses-the-entries-beside-it',
    enforce: 'pre',
    resolveId(source, importer) {
      const name = BESIDE[source as keyof typeof BESIDE]
      return name && importer?.includes('/src/art/') ? { id: entryOf(name), external: true } : null
    },
    renderChunk(code, _chunk, options) {
      const out = Object.values(BESIDE).reduce((text, name) => text.split(entryOf(name)).join(`./${name}.${options.format === 'es' ? 'mjs' : 'cjs'}`), code)
      return out === code ? null : { code: out, map: null }
    },
  }, stripComments(), stripIndent()],
  build: {
    emptyOutDir: false,
    copyPublicDir: false,
    lib: {
      entry: { art: resolve(__dirname, 'src/art/index.ts') },
      formats: ['es', 'cjs'],
      fileName: (format, entry) => entry + (format === 'es' ? '.mjs' : '.cjs'),
    },
    target: 'es2020',
  },
})
