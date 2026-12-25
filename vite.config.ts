import { defineConfig } from 'vite'
import { resolve } from 'path'
import { stripComments, stripBlanks, dependencyNotices, svgjsNativeIncludes } from './scripts/vite-lean-build.mjs'

// The engine's trace lines (debugLog, core/debugLog.ts: printed only with globalThis.SLATEBOX_DEBUG on) are left out of
// the built files, as the canvas entry leaves them out (vite.canvas.config.ts): each call is marked pure, so the bundle
// drops it with its arguments (they only read values). The source and the dev server keep every line. Only the
// debugLog calls: the engine's other console lines stay.
const dropTraceLines = {
  name: 'slatebox-drop-trace-lines',
  apply: 'build' as const,
  enforce: 'pre' as const,
  transform(code: string, id: string) {
    if (!/\/src\/core\/[^/]+\.ts$/.test(id) || id.endsWith('/debugLog.ts') || !code.includes('debugLog(')) return null
    return { code: code.replace(/(?<![\w$.])debugLog\(/g, '/* @__PURE__ */ debugLog('), map: null }
  },
}

export default defineConfig({
  plugins: [dropTraceLines, svgjsNativeIncludes(), {
    // The main entry's slate has its line tool and bird's-eye view from the start (src/core/slateParts.ts): the build
    // takes slatePartsEager.ts for the slate's parts, and mainParts.ts (which hands them to a source host) is left out.
    name: 'main-entry-slate-parts',
    apply: 'build',
    enforce: 'pre',
    resolveId(source, importer) {
      if (source === './slateParts' && (importer?.endsWith('/src/core/Slate.ts') || importer?.endsWith('/src/core/Node.ts') || importer?.endsWith('/src/core/Artwork.ts') || importer?.endsWith('/src/core/Export.ts'))) return resolve(__dirname, 'src/core/slatePartsEager.ts')
      if (source === './core/mainParts' && importer?.endsWith('/src/index.ts')) return '\0main-parts-built-in'
      // The room's half of Collab (collabRoom.ts) is a chunk of its own, fetched once the page is idle (or by an earlier
      // collab.init()): Collab's ./collabRoomLink import takes core/collabRoomLinkPrefetched.ts.
      if (source === './collabRoomLink' && importer?.endsWith('/src/core/Collab.ts')) return resolve(__dirname, 'src/core/collabRoomLinkPrefetched.ts')
      // The dev-only coordinate readout (a host's opt-in showCoordinates) is fetched only by a slate that asks for it.
      if (source === './coordinateReadout' && importer?.endsWith('/src/core/Slate.ts')) return resolve(__dirname, 'src/core/coordinateReadoutLazy.ts')
      // A selected line's end handles are a chunk of their own, fetched once the page is idle, before anyone selects a
      // line (utils/handlesPrefetched.js; the canvas entry fetches them the same way, vite.canvas.config.ts).
      if (source === './utils/handles.js' && importer?.endsWith('/svg-connectable/svg.connectable.js')) return resolve(__dirname, 'src/vendor/svg-connectable/utils/handlesPrefetched.js')
      // The check of a page wraps and measures words as the slate does (core/Typography.ts, core/wrapText.ts), and a server
      // has it without the slate: the design part takes copies of its own, so the slate's stay in its own file.
      if ((source === '../core/Typography' || source === '../core/wrapText') && importer?.endsWith('/src/design/check.ts')) return resolve(__dirname, 'src/design', source + '.ts?design')
      // The layout of words has its own again: design.mjs is also what slateboxjs/design gives out, so all another chunk
      // takes from it must be a name src/design/index.ts exports, or Rollup gives every name in it a letter.
      if (/^\.\.\/core\/(Typography|wrapText|NoteDefaults)$/.test(source) && /\/src\/design\/(fit|content)\.ts$/.test(importer ?? '')) return resolve(__dirname, 'src/design', source + '.ts?content')
    },
    load(id) {
      if (id === '\0main-parts-built-in') return 'export {}'
    },
  }, stripComments(), stripBlanks(), dependencyNotices('slateboxjs-LICENSE.txt')],
  resolve: {
    // Deduplicate @svgdotjs/svg.js to ensure all plugins extend the same SVG instance
    dedupe: ['@svgdotjs/svg.js'],
    // Don't preserve symlinks so linked packages use the consumer's dependencies
    preserveSymlinks: false,
    alias: {
      // Force ALL imports of svg.js to use our instance (including from symlinked packages)
      '@svgdotjs/svg.js': resolve(__dirname, 'node_modules/@svgdotjs/svg.js')
    }
  },
  optimizeDeps: {
    // Include linked packages in optimization to resolve dependencies correctly
    // manifold-3d is imported only from a worker or on a first cut, which the scan at start does not see: found late, it
    // makes the dev server load every open page again, in the middle of what it was doing.
    include: ['@svgdotjs/svg.panzoom.js', 'manifold-3d']
  },
  build: {
    // The ES build holds the main entry and the DOM-free entries a page also imports (slateboxjs/operations, /shapes,
    // /lines) in one module graph: the code they share with the slate sits in shared chunks the main entry imports,
    // so an app that loads the slate and its operations gets one copy of each module (one ShapeRegistry, one
    // operations contract), and a server that loads slateboxjs/operations alone still gets no DOM code. The UMD file
    // (slateboxjs.js, for require) is built on its own: vite.umd.config.ts. The CommonJS twins of the three DOM-free
    // entries come from vite.workshops.config.ts, as before.
    lib: {
      entry: {
        slateboxjs: resolve(__dirname, 'src/index.ts'),
        // As a page gets it. operations-full, below, is a server's: it adds the words for each key and the design part.
        operations: resolve(__dirname, 'src/operations/light.ts'),
        shapes: resolve(__dirname, 'src/shapes/index.ts'),
        lines: resolve(__dirname, 'src/core/slateLines.ts'),
        'operations-full': resolve(__dirname, 'src/operations/index.ts'),
        'operations-words': resolve(__dirname, 'src/operations/words.ts'),
      },
      formats: ['es'],
      fileName: (_format, entry) => `${entry}.mjs`
    },
    rollupOptions: {
      // Make sure to externalize deps that shouldn't be bundled
      // yjs and y-websocket are optional peer dependencies for collaboration
      external: ['yjs', 'y-websocket'],
      // A chunk the slate fetches on first use (the path effects: core/pathEffects.ts) takes what it shares with the
      // slate from slateboxjs.mjs itself, which then exports a little more, instead of the whole entry moving to a
      // shared chunk behind a stub (check:budget holds every file to its ceiling).
      preserveEntrySignatures: 'allow-extension',
      output: {
        globals: {},
        // slateboxjs/design is the chunk a slate fetches when it meets a page (src/design/link.ts), under a name of its
        // own. It is no entry: as one, the code it shares with the slate would split into more chunks for every page.
        // slateboxjs/design/content (its pictures and words) is the chunk fetched after it.
        chunkFileNames: (chunk) => (['index', 'content'].map((part) => chunk.moduleIds.some((id) => id.endsWith(`/src/design/${part}.ts`)) && (part === 'index' ? 'design.mjs' : 'design-content.mjs')).find(Boolean) || '[name]-[hash].mjs'),
        // Copy CSS to dist folder
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith('.css')) {
            return 'slateboxjs.css'
          }
          return assetInfo.name!
        }
      }
    },
    sourcemap: true,
    target: 'es2020',
    // Include CSS in the build
    cssCodeSplit: false
  },
  server: {
    port: 5173,
    // Not on CI, where there is no browser to open (Playwright starts this server for the e2e suite).
    open: !process.env.CI
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development')
  }
})
