// dist/slateboxjs.js: the main entry as one UMD file, for require('slateboxjs') and a <script> tag. The ES build
// (vite.config.ts) holds the main entry with the DOM-free entries it shares code with; a UMD file can't share chunks,
// so it is built here on its own, with the same plugins, resolution and defines.
import { defineConfig } from 'vite'
import { resolve } from 'path'
import base from './vite.config'

export default defineConfig({
  ...base,
  build: {
    ...base.build,
    emptyOutDir: false,
    copyPublicDir: false,
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'SlateboxJS',
      formats: ['umd'],
      fileName: () => 'slateboxjs.js',
    },
  },
})
