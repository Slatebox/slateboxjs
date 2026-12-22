import { defineConfig } from 'vite'
import { resolve } from 'path'
import { stripComments, stripBlanks, dependencyNotices } from './scripts/vite-lean-build.mjs'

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
  plugins: [dropTraceLines, {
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
        operations: resolve(__dirname, 'src/operations/index.ts'),
        shapes: resolve(__dirname, 'src/shapes/index.ts'),
        lines: resolve(__dirname, 'src/core/slateLines.ts'),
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
