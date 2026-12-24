// slateboxjs/solid/view (src/solid/view): the slate in 3D, for the browser. One file with its graphics library (three)
// inside, at es2020, so an app's own compiler never has to read three. Loaded only when someone opens 3D; what only a
// presentation needs (solid-stage.ts) is a second file, fetched by the first view that presents. The shape
// registry is not in it: it takes the main build's (scripts/vite-shared-shapes.mjs), so `vite build` runs before it.
import { defineConfig } from 'vite'
import { resolve } from 'path'
import { dependencyNotices, leanReasons, leanShaders, stripBlanks, stripComments } from './scripts/vite-lean-build.mjs'
import { sharedShapes } from './scripts/vite-shared-shapes.mjs'

// What the view's own shaders include, what three puts before every shader, and what it draws a shadow with.
const SHADERS = ['common', 'lights_pars_begin', 'shadowmap_pars_vertex', 'shadowmap_pars_fragment', 'shadowmask_pars_fragment', 'colorspace_fragment', 'colorspace_pars_fragment', 'tonemapping_pars_fragment', 'depth_vert', 'depth_frag']

export default defineConfig({
  plugins: [sharedShapes({ root: __dirname, names: ['resolveShapePath', 'shapePathAt'] }), leanShaders(SHADERS), leanReasons(), stripComments(), stripBlanks(), dependencyNotices('solid-view-LICENSE.txt')],
  // An outline is read by our own small reader in place of svg.js (src/solid/svgPath.ts), as in vite.solid.config.ts.
  resolve: { alias: { '@svgdotjs/svg.js': resolve(__dirname, 'src/solid/svgPath.ts') } },
  build: {
    emptyOutDir: false,
    copyPublicDir: false,
    // A file fetched by name, not by a bundler's own loader, whose preload list there is nothing for.
    modulePreload: false,
    lib: {
      entry: { 'solid-view': resolve(__dirname, 'src/solid/view/index.ts') },
      formats: ['es', 'cjs'],
      fileName: (format, entry) => entry + (format === 'es' ? '.mjs' : '.cjs'),
    },
    target: 'es2020',
  },
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
})
