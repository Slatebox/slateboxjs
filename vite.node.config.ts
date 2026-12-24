// The CommonJS twins of the DOM-free entries (dist/operations.cjs, shapes.cjs, lines.cjs), for require() and for a
// server. Their ES files come from the main build (vite.config.ts), which shares their code with the slate; these
// stand alone, so a server that requires slateboxjs/operations loads no DOM code.
import { defineConfig } from 'vite'
import { resolve } from 'path'
import base from './vite.config'
import { stripComments, stripIndent } from './scripts/vite-lean-build.mjs'

export default defineConfig({
  plugins: [stripComments(), stripIndent()],
  resolve: base.resolve,
  define: base.define,
  build: {
    emptyOutDir: false,
    copyPublicDir: false,
    lib: {
      entry: {
        operations: resolve(__dirname, 'src/operations/index.ts'),
        'operations-words': resolve(__dirname, 'src/operations/words.ts'),
        design: resolve(__dirname, 'src/design/index.ts'),
        'design-content': resolve(__dirname, 'src/design/content.ts'),
        shapes: resolve(__dirname, 'src/shapes/index.ts'),
        lines: resolve(__dirname, 'src/core/slateLines.ts'),
      },
      formats: ['cjs'],
      fileName: (_format, entry) => entry + '.cjs',
    },
    rollupOptions: { preserveEntrySignatures: 'allow-extension' },
    target: 'es2020',
  },
})
