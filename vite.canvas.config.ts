// slateboxjs/canvas: the canvas alone (src/canvas.ts), built on its own so the other entries keep their chunks.
// One file a page can load first (dist/canvas.mjs, and canvas.cjs), plus the chunks it imports when a slate first
// needs them (the line tool). yjs and y-websocket stay the host's optional peers, as in the main entry.
import { defineConfig } from 'vite'
import { resolve } from 'path'
import { stripComments, stripBlanks, dependencyNotices, svgjsNativeIncludes } from './scripts/vite-lean-build.mjs'

// The trace lines go through debugLog (core/debugLog.ts). Here each call becomes console.log, so the esbuild pure rule
// below drops it with its arguments, as it did before the lines moved behind the flag. A bundler's pure list cannot
// name an imported function itself: the bundle renames it.
const dropTraceLines = {
  name: 'slatebox-drop-trace-lines',
  enforce: 'pre' as const,
  transform(code: string, id: string) {
    if (!/\/src\/core\/[^/]+\.ts$/.test(id) || id.endsWith('/debugLog.ts') || !code.includes('debugLog(')) return null
    return { code: code.replace(/\bdebugLog\(/g, 'console.log('), map: null }
  },
}

// The parts of a line a page that only draws slates never uses wait for their first use: the routing around notes
// (utils/orthoRoute.js) waits for an orthogonal line that has notes in its way: this entry's
// connectorPath.js takes utils/orthoRouteLazy.js, which draws the usual elbows until the routing's chunk arrives.
const lazyOrthoRoute = {
  name: 'slatebox-lazy-ortho-route',
  enforce: 'pre' as const,
  resolveId(source: string, importer?: string) {
    if (source === './orthoRoute.js' && importer?.endsWith('/utils/connectorPath.js')) return resolve(__dirname, 'src/vendor/svg-connectable/utils/orthoRouteLazy.js')
    // A selected line's end handles likewise wait for the first line that shows them (utils/handlesLazy.js).
    if (source === './utils/handles.js' && importer?.endsWith('/svg-connectable/svg.connectable.js')) return resolve(__dirname, 'src/vendor/svg-connectable/utils/handlesLazy.js')
    // A note's paint (gradients, elevation and glow filters, background glows: Paint.ts) waits for the first note or slate
    // that asks for it: the core's ./Paint imports take core/paintLazy.ts (Paint.ts itself imports nothing of it).
    if (source === './Paint' && /\/src\/core\/(Node|Filters|Invoker|Slate)\.ts$/.test(importer ?? '')) return resolve(__dirname, 'src/core/paintLazy.ts')
    // The infographic note code (role and part attributes, artwork, the type and artwork packages: noteExtras.ts) waits
    // for the first note or package that asks for it: the core's ./noteExtras imports take core/noteExtrasLazy.ts.
    if (source === './noteExtras' && /\/src\/core\/(Node|Invoker|plugPreview)\.ts$/.test(importer ?? '')) return resolve(__dirname, 'src/core/noteExtrasLazy.ts')
    // The <style> sheets of an older icon wait for the first icon that has one (core/legacySheetsLazy.ts).
    if (source === './legacySheets' && importer?.endsWith('/src/core/legacySvg.ts')) return resolve(__dirname, 'src/core/legacySheetsLazy.ts')
    // The canvas is a page's only engine: its shapes stay its own (core/sharedRegistriesLocal.ts), not on globalThis.
    if (source === './sharedRegistries' && importer?.endsWith('/src/core/ShapeRegistry.ts')) return resolve(__dirname, 'src/core/sharedRegistriesLocal.ts')
    // A selected note's resize and rotate handles (and the select and resize plugins they draw with) wait for the page
    // to go idle, or for the first note selected sooner: the note's ./ResizeRotate import takes core/resizeRotateLazy.ts.
    if (source === './ResizeRotate' && importer?.endsWith('/src/core/Node.ts')) return resolve(__dirname, 'src/core/resizeRotateLazy.ts')
    // A group selection's rotate knob (and the knob's drawing and angle maths) rides in that chunk too: the slate's
    // ./groupRotateLink import takes core/groupRotateLazy.ts, which draws the knob once the handles are here.
    if (source === './groupRotateLink' && importer?.endsWith('/src/core/Slate.ts')) return resolve(__dirname, 'src/core/groupRotateLazy.ts')
    // The room (joining one, writing to it, what others write, the relay's token: core/collabRoom.ts) waits for the first
    // collab.init(): Collab's ./collabRoomLink import takes core/collabRoomLinkLazy.ts. A page that only draws slates
    // never joins a room.
    if (source === './collabRoomLink' && importer?.endsWith('/src/core/Collab.ts')) return resolve(__dirname, 'src/core/collabRoomLinkLazy.ts')
    // The dev-only coordinate readout (a host's opt-in showCoordinates) is fetched only by a slate that asks for it.
    if (source === './coordinateReadout' && importer?.endsWith('/src/core/Slate.ts')) return resolve(__dirname, 'src/core/coordinateReadoutLazy.ts')
    // Optimize Layout waits for the first time it is asked for, with a copy of the tidy layout of its own (the module it is
    // in, operations/layout.ts, also holds Align and Distribute, which the canvas has from the start).
    if (source === './tidyLayout' && importer?.endsWith('/src/core/Layout.ts')) return resolve(__dirname, 'src/core/tidyLayoutLazy.ts')
    if (source === '../operations/layout' && importer?.endsWith('/src/core/tidyLayout.ts')) return resolve(__dirname, 'src/operations/layout.ts') + '?tidy'
    // The design part, fetched for a slate with a page: the canvas takes no plans, so it takes the half a screen needs.
    if (source === './index' && importer?.endsWith('/src/design/link.ts')) return resolve(__dirname, 'src/design/canvas.ts')
    // Its words are laid out by copies of its own, so the canvas's first file gives out no more names than it did.
    if (/^\.\.?\/((core|operations)\/)?(Typography|wrapText|NoteDefaults|fontWeight|infographicBasics)$/.test(source) && /\/src\/design\/\w+\.ts$|\?design$/.test(importer ?? '')) return resolve(importer!, '..', source + '.ts?design')
    // Its fields are checked by the operations' value specs (operations/keys/values.ts), and none of them is a shape: the
    // check of a drawn shape stays out of the canvas, which takes no plans.
    if (source === '../../shapes' && importer?.endsWith('/src/operations/keys/values.ts')) return '\0no-shape-values'
    // The zoom control waits too: it is fetched as the slate starts (core/zoomSliderLazy.ts stands in until it lands).
    if (source === './ZoomSlider' && importer?.endsWith('/src/core/Slate.ts')) return resolve(__dirname, 'src/core/zoomSliderLazy.ts')
    return null
  },
  load(id: string) {
    if (id === '\0no-shape-values') return 'export const SHAPE_LIMITS = {}, prepareShape = () => ({ ok: false, message: "not taken here." })'
  },
}

// The routing around notes keeps its chunk's name (canvas-orthoRoute-<hash>): orthoRouteLazy.js fetches it through
// utils/orthoRoutePoints.js, which exports orthogonalPoints alone, so the chunk exports nothing else.
// The design part (src/design/canvas.ts) is a chunk of the code it holds, so its name is given here too.
const chunkName = (ext: string) => (chunk: { name: string; moduleIds: string[] }) =>
  'canvas-' + (chunk.name === 'orthoRoutePoints' ? 'orthoRoute' : chunk.moduleIds.some((id) => id.endsWith('/src/design/fields.ts')) ? 'design' : '[name]') + '-[hash].' + ext

export default defineConfig({
  plugins: [dropTraceLines, lazyOrthoRoute, svgjsNativeIncludes(), stripComments(), stripBlanks(), dependencyNotices('canvas-LICENSE.txt')],
  resolve: {
    dedupe: ['@svgdotjs/svg.js'],
    preserveSymlinks: false,
    alias: { '@svgdotjs/svg.js': resolve(__dirname, 'node_modules/@svgdotjs/svg.js') },
  },
  build: {
    emptyOutDir: false,
    copyPublicDir: false,
    cssCodeSplit: false,
    lib: {
      entry: { canvas: resolve(__dirname, 'src/canvas.ts') },
      formats: ['es', 'cjs'],
      fileName: (format, entry) => entry + (format === 'es' ? '.mjs' : '.cjs'),
    },
    rollupOptions: {
      external: ['yjs', 'y-websocket'],
      // One output per module system, so each names its chunks with its own extension. The canvas's chunks are
      // prefixed with its name, so they never collide with the other builds' chunks in dist/.
      output: [
        { format: 'es', entryFileNames: '[name].mjs', chunkFileNames: chunkName('mjs'), assetFileNames: 'canvas-[name][extname]' },
        { format: 'cjs', entryFileNames: '[name].cjs', chunkFileNames: chunkName('cjs'), assetFileNames: 'canvas-[name][extname]', exports: 'named' },
      ],
    },
    target: 'es2020',
  },
  // The engine's trace lines (console.log and console.debug, e.g. NODE_DEBUG) are left out of this entry: a page that
  // only draws slates has no one reading them, and they cost its first load (about 2 KB gzip). Their arguments only
  // read values, so dropping a call changes nothing else; keep it that way. Warnings and errors stay.
  // debugLog calls (core/debugLog.ts, the same lines behind globalThis.SLATEBOX_DEBUG) are dropped too: dropTraceLines
  // turns each into console.log first. The main entry and the source keep every line (printed when the flag is on).
  esbuild: { pure: ['console.log', 'console.debug'] },
  define: { 'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development') },
})
