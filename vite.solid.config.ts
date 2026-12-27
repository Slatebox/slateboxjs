// slateboxjs/solid (src/solid): a slate as solids, checked and written as files. A build of its own, so no file the
// canvas loads changes by a byte and nothing else in dist/ may import it (scripts/check-bundle-budget.mjs). It has no DOM
// and no graphics library. The mesh kernel's script is a chunk of its own (solid-kernel-*), and its wasm is copied beside
// it as dist/manifold.wasm for a host to serve and hand to loadKernel.
//
// The ES file is a small entry and two parts it fetches on first use (src/solid/engine.ts): solid-core-*, what opening 3D
// needs, and solid-files-*, the check, the files and the picture. A page that only names units and formats loads neither.
//
// Built twice. The ES file takes the shape registry from the main build's chunk, as the view does, so a page or a
// bundle never holds two (scripts/vite-shared-shapes.mjs; `vite build` runs before it). The CommonJS one (--mode cjs) is
// whole: a worker or a server that takes only this file loads nothing of the slate, whose CommonJS file is one piece.
import { defineConfig, type Plugin } from 'vite'
import { readFileSync, realpathSync } from 'node:fs'
import { resolve } from 'path'
import { minify } from 'terser'
import { dependencyNotices, stripBlanks, stripComments } from './scripts/vite-lean-build.mjs'
import { sharedShapes } from './scripts/vite-shared-shapes.mjs'

// Its real folder: a worktree's node_modules may be a link, and Vite names a module by where it really is.
const manifold = realpathSync(resolve(__dirname, 'node_modules/manifold-3d'))

/** Every `from` in `code` (there must be one: a new release of a pinned package shows here, not in a browser). */
const swap = (code: string, from: string, to: string) => {
  if (!code.includes(from)) throw new Error('manifold-3d changed: its script no longer holds ' + from)
  return code.split(from).join(to)
}

const kernel: Plugin = {
  name: 'slatebox-solid-kernel',
  enforce: 'pre',
  // We always hand manifold its wasm, so its three ways of finding the file go: Node's (a node:module import a browser
  // bundler trips on) and two addresses beside the script (which Vite would inline as 800 KB of base64).
  transform(code, id) {
    if (!id.startsWith(manifold + '/manifold.js')) return null
    let out = swap(code, 'globalThis.process?.versions?.node&&globalThis.process?.type!="renderer"', 'false')
    out = swap(out, 'if(ENVIRONMENT_IS_NODE){const{createRequire}=await import("node:module");var require=createRequire(import.meta.url)}', '')
    out = swap(out, 'new URL("manifold.wasm",import.meta.url).href', '"manifold.wasm"')
    out = swap(out, 'var _scriptName=import.meta.url;', 'var _scriptName="";')
    return { code: out, map: null }
  },
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'manifold.wasm', source: readFileSync(manifold + '/manifold.wasm') })
  },
}

/**
 * The large parts with the shortest names inside each function: vite's minifier leaves many of two letters, some 2,900 bytes
 * gzip of the core. Only names of the parts' own change, nothing is worked out or moved. The notes for a bundler on what it
 * may leave out go too: a part is only ever asked for whole.
 */
const shortNames: Plugin = {
  name: 'slatebox-solid-short-names',
  enforce: 'post',
  augmentChunkHash: () => 'short-names/2',
  async generateBundle({ format }, bundle) {
    for (const part of Object.values(bundle)) {
      if (part.type !== 'chunk' || !/^(core|files)$/.test(part.name)) continue
      const { code } = await minify(part.code, { module: format === 'es', ecma: 2020, compress: false, mangle: { toplevel: true }, format: { comments: 'some' } })
      // (an import with its blank, as the size check and the tests know one)
      part.code = code!.replace(/^(?:import[^;]+;)+/, (all) => all.replace(/(^|;)import(?=[*{])/g, '$1import '))
    }
  },
}

/** Which part of the ES build a module belongs to: the entry's own few (a chunk both parts import, solid-shared-*), the files' part, and all else in the core. */
const ENTRY = /\/src\/solid\/(index|engine|types|units|refusal|escape|kernel|manifoldModule|write\/formats)\.ts$/
const FILES = /\/src\/solid\/(files|check|terrace|picture|meshes|png|lineMesh|write\/\w+)\.ts$|\/node_modules\/fflate\//
const part = (id: string) => /manifold-3d/.test(id) ? undefined : ENTRY.test(id) ? 'shared' : FILES.test(id) ? 'files' : 'core'

const chunkName = (ext: string) => (chunk: { name: string }) => 'solid-' + (chunk.name === 'manifold' ? 'kernel' : '[name]') + '-[hash].' + ext

export default defineConfig(({ mode }) => {
  const cjs = mode === 'cjs', ext = cjs ? 'cjs' : 'mjs'
  return {
    plugins: [kernel, ...(cjs ? [] : [sharedShapes({ root: __dirname, names: ['getShape', 'resolveShapePath', 'ROUNDED_RECT_RADIUS', 'shapePathAt'] })]), stripComments(), stripBlanks(), shortNames, dependencyNotices('solid-LICENSE.txt')],
    // A path is read by our own small reader in place of svg.js, 31 KB gzip (src/solid/svgPath.ts).
    resolve: { alias: { '@svgdotjs/svg.js': resolve(__dirname, 'src/solid/svgPath.ts') } },
    build: {
      emptyOutDir: false,
      copyPublicDir: false,
      lib: { entry: { solid: resolve(__dirname, 'src/solid/index.ts') }, formats: [cjs ? 'cjs' : 'es'] },
      rollupOptions: { output: { entryFileNames: `[name].${ext}`, chunkFileNames: chunkName(ext), ...(cjs ? { exports: 'named' as const, manualChunks: (id: string) => (/manifold-3d/.test(id) ? undefined : 'solid') } : { manualChunks: part }) } },
      target: 'es2020',
    },
  }
})
