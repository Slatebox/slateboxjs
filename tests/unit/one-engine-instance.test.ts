// One engine per page. An app's bundler may take the root entry as ES modules and a subpath as CommonJS (Meteor
// read the subpath stubs, which were CommonJS, and so shipped dist/operations.cjs and a ShapeRegistry chunk beside
// slateboxjs.mjs), or a page may hold two installs. Each copy then had its own registries: rules registered through
// slateboxjs/workshops/rules were missing from the model the app read boards with ("the rules have not loaded"), and a
// shape registered through one copy did not draw through the other. These tests hold the built package (npm run
// build) to: one registry across every copy, ES subpaths that share the main entry's code, and stubs that name the
// ES entry for resolvers without "exports" support.
import { describe, expect, it } from 'vitest'
import { createRequire } from 'node:module'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, posix } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = join(__dirname, '../..')
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const requireFromRoot = createRequire(join(root, 'package.json'))
const exportOf = (subpath: string) => pkg.exports[subpath === '.' ? '.' : './' + subpath]
/** The CommonJS copy, as require('slateboxjs/<subpath>') loads it (Node's own loader). */
const cjs = (subpath: string) => requireFromRoot(join(root, subpath === '.' ? pkg.exports['.'].require : exportOf(subpath).require))
/** The ES copy, as import('slateboxjs/<subpath>') loads it. */
const esm = (subpath: string) => import(/* @vite-ignore */ pathToFileURL(join(root, exportOf(subpath).import)).href)
const KEY = Symbol.for('slateboxjs.workshops.registry@4')
// The sticky note's outline: data only the shape registry carries.
const STICKY_NOTE = 'M1 1l18 0.1l-0.1 17.8'

describe('one engine instance across the root and its subpaths', () => {
  it('shares one registry object between the CommonJS and ES copies', async () => {
    const shapes = cjs('shapes')
    const root = await esm('.')
    const store = (globalThis as any)[KEY]
    expect(store).toBeTruthy()
    expect(root.ShapeRegistry.getShape('rectangle')).toBe(store.shapes.get('rectangle'))
    expect(typeof shapes.validateShapePath).toBe('function')
    // The same registry object, from both module systems.
    expect(cjs('.').ShapeRegistry.getShape('stickynote')).toBe(root.ShapeRegistry.getShape('stickynote'))
  })

  it('draws a shape registered through one copy from the other', async () => {
    const root = await esm('.')
    const definition = { path: 'M 0 0 H 10 V 10 Z', defaultWidth: 10, defaultHeight: 10, viewBox: '0 0 10 10' }
    cjs('.').ShapeRegistry.registerShape('one-instance-wedge', definition)
    expect(root.ShapeRegistry.getShape('one-instance-wedge')).toBe(definition)
    expect(root.ShapeRegistry.hasShape('ONE-INSTANCE-WEDGE')).toBe(true)
  })

  it('sees workshop rules loaded through the CommonJS subpath from the ES model, and the rulebook too', async () => {
    const model = await esm('workshops/model')
    cjs('workshops/rules')
    for (const kind of ['launch-plan', 'pipeline', 'budget']) expect(model.workshopRulesLoaded(kind)).toBe(true)
    expect(model.workshopRules('pipeline')).toBe(cjs('workshops/rules').pipelineRules)
    cjs('workshops/behaviour')
    expect(model.rulebookLoaded()).toBe(true)
    // And the CommonJS model reads what the ES rules register (they take the kinds' places when they load).
    const esRules = await esm('workshops/rules')
    expect(esRules.budgetRules).toBeTruthy()
    expect(esRules.budgetRules).not.toBe(cjs('workshops/rules').budgetRules)
    expect(cjs('workshops/model').workshopRules('budget')).toBe(esRules.budgetRules)
  })
})

describe('the ES subpaths share the main entry\'s code', () => {
  const dist = join(root, 'dist')
  const staticImports = (file: string) => [...readFileSync(join(dist, file), 'utf8').matchAll(/(?:^|[;\n])\s*(?:import|export)\s[^;]*?from\s*["'](\.\/[^"']+)["']|(?:^|[;\n])\s*import\s*["'](\.\/[^"']+)["']/g)].map(m => (m[1] ?? m[2]).slice(2))
  const closure = (...entries: string[]) => {
    const seen = new Set<string>(), queue = [...entries]
    while (queue.length) { const name = queue.shift()!; if (seen.has(name)) continue; seen.add(name); queue.push(...staticImports(name)) }
    return seen
  }

  it('slateboxjs/operations, /shapes and /lines load only chunks the main entry also loads', () => {
    const main = closure('slateboxjs.mjs')
    for (const entry of ['operations.mjs', 'shapes.mjs', 'lines.mjs']) {
      for (const file of closure(entry)) if (file !== entry) expect(main.has(file), entry + ' imports ' + file).toBe(true)
    }
    // The main entry imports the shapes entry itself, rather than a copy of it.
    expect(main.has('shapes.mjs')).toBe(true)
  })

  it('keeps one ES copy of the shape registry, imported by the main entry', () => {
    const registries = readdirSync(dist).filter(file => file.endsWith('.mjs') && !file.startsWith('canvas-') && readFileSync(join(dist, file), 'utf8').includes(STICKY_NOTE))
    expect(registries).toHaveLength(1)
    expect(closure('slateboxjs.mjs').has(registries[0])).toBe(true)
    expect(closure('operations.mjs').has(registries[0])).toBe(true)
  })

  it('keeps the DOM-free operations free of the slate', () => {
    const files = [...closure('operations.mjs')]
    expect(files).not.toContain('slateboxjs.mjs')
    const text = files.map(file => readFileSync(join(dist, file), 'utf8')).join('\n')
    // The marker is the Slate class's own method definition (the build keeps method names; class names and the
    // old SELECTION_DEBUG logs are gone). It must still match the main entry, or this check passes on nothing.
    const slateMarker = /\bcreateGroupResizeRotate\(\) ?\{/
    expect(readFileSync(join(dist, 'slateboxjs.mjs'), 'utf8')).toMatch(slateMarker)
    expect(text).not.toMatch(slateMarker)
  })
})

describe('subpath stubs, for resolvers without "exports" support (Meteor)', () => {
  const subpaths = Object.entries(pkg.exports).filter(([key, value]) => key !== '.' && typeof value === 'object').map(([key]) => key.slice(2))

  it.each(subpaths)('%s: a directory whose package.json names the ES entry as "module" and the CommonJS one as "main"', subpath => {
    const dir = join(root, subpath)
    expect(existsSync(dir + '.js'), subpath + '.js would win over the directory').toBe(false)
    const stub = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
    const target = exportOf(subpath)
    const up = posix.relative(subpath, '') + '/'
    expect(stub.module).toBe(up + target.import.slice(2))
    expect(stub.types).toBe(up + target.types.slice(2))
    expect(stub.main).toBe('./index.js')
    expect(readFileSync(join(dir, 'index.js'), 'utf8').trim()).toBe(`module.exports = require('${up + target.require.slice(2)}')`)
    expect(existsSync(join(dir, stub.module))).toBe(true)
  })
})
