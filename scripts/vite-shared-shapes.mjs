// One shape registry per page. A build of its own that reads shapes (slateboxjs/solid/view) takes the registry from the
// files the main build wrote just before it, in place of a second copy with every built-in outline in it
// (tests/unit/one-engine-instance.test.ts and check-bundle-budget.mjs hold dist/ to one). So a shape a host registers
// draws there too, and a page that already has the slate downloads its outlines once.
//
// The ES file takes the chunk slateboxjs/lines and /operations load (no DOM, no slate); the CommonJS one takes
// slateboxjs.js. Both hold the registry's module object, under a name the bundler chose, so it is found by what it has.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const REGISTRY = 'slateboxjs-shape-registry', SHAPES = 'slateboxjs-shapes-entry', MODULE = '\0shared-shape-registry'

/** @param {{ root: string, names: string[] }} options `names`: what the build uses of core/ShapeRegistry.ts. @returns {import('vite').Plugin} */
export function sharedShapes({ root, names }) {
  const chunk = () => {
    const found = /["'](\.\/ShapeRegistry-[^"']+\.mjs)["']/.exec(readFileSync(resolve(root, 'dist/lines.mjs'), 'utf8'))
    if (!found) throw new Error('dist/lines.mjs loads no ShapeRegistry chunk: run the main build (vite build) first.')
    return found[1]
  }
  return {
    name: 'slatebox-shared-shapes',
    enforce: 'pre',
    async resolveId(source, importer) {
      if (source === REGISTRY || source === SHAPES) return { id: source, external: true }
      if (!importer || !/(^|\/)(ShapeRegistry|shapes)$/.test(source)) return null
      const id = (await this.resolve(source, importer, { skipSelf: true }))?.id
      if (id?.endsWith('/src/core/ShapeRegistry.ts')) return MODULE
      return id?.endsWith('/src/shapes/index.ts') ? { id: SHAPES, external: true } : null
    },
    load(id) {
      if (id !== MODULE) return null
      return `import * as shared from '${REGISTRY}'\n`
        + `const registry = Object.values(shared).find((one) => one && typeof one === 'object' && one.registerShape && one.resolveShapePath)\n`
        + `export const { ${names.join(', ')} } = registry\n`
    },
    renderChunk(code, _chunk, options) {
      const es = options.format === 'es'
      return { code: code.split(REGISTRY).join(es ? chunk() : './slateboxjs.js').split(SHAPES).join(es ? './shapes.mjs' : './shapes.cjs'), map: null }
    },
  }
}
