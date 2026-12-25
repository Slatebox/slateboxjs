// The build's svg.js pass (scripts/vite-lean-build.mjs svgjsNativeIncludes): svg.js's own build takes core-js only for
// `.includes`, and the pass hands it the object's own method instead. It answers as core-js does for what svg.js asks
// (arrays and strings), it changes that one line and nothing else, and a later svg.js written otherwise stops the build.
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { parse } from 'acorn'
// @ts-expect-error: a plain .mjs build script, no declarations
import { svgjsNativeIncludes } from '../../scripts/vite-lean-build.mjs'

const id = createRequire(import.meta.url).resolve('@svgdotjs/svg.js').replace(/svg\.node\.cjs$/, 'svg.esm.js')
const source = readFileSync(id, 'utf8')
const pass = (code: string, at = id) => {
  const errors: string[] = []
  const out = svgjsNativeIncludes().transform.call({ error: (message: string) => { errors.push(message); throw new Error(message) } }, code, at)
  return { out, errors }
}
// core-js's own includes, as svg.js's build has it: its runtime and core-js, which come before svg.js's own code
const coreJs = new Function(source.slice(0, source.indexOf('//#region src/utils/utils.js')).replace(/^(export|import) .*$/gm, '') + '\nreturn __toESM(require_includes(), 1).default')()

describe('svgjsNativeIncludes', () => {
  it('answers as core-js does for the arrays and strings svg.js asks about', () => {
    // (the line the pass writes, run as it is)
    const line = pass(source).out.code.split('\n').find((l: string) => l.startsWith('var import_includes'))
    const native = new Function(`${line}; return import_includes.default`)()
    const asked: [unknown[] | string, unknown][] = [
      [[1, 2, NaN], NaN], [[1, 2, 3], 4], [['a', 'b'], 'b'], [[0], -0], [[, 1], undefined], [[{}], {}], [[], 'x'],
      ['top left', 'left'], ['top', 'right'], ['bottom', 'bottom'], ['', ''],
    ]
    for (const [it, x] of asked) expect(native(it).call(it, x)).toBe(coreJs(it).call(it, x))
  })

  it('changes that one line of svg.js and leaves core-js with nothing that asks for it', () => {
    const { out } = pass(source)
    expect(out.code).not.toMatch(/require_includes\(\)/)
    expect(out.code.split('var import_includes = { default: (it) => it.includes }').length).toBe(2)
    expect(out.code.replace('var import_includes = { default: (it) => it.includes }', 'var import_includes = /* @__PURE__ */ __toESM(require_includes(), 1)')).toBe(source)
    expect(() => parse(out.code, { ecmaVersion: 'latest', sourceType: 'module' })).not.toThrow()
  })

  it('leaves every other module alone', () => {
    expect(pass('var import_includes = /* @__PURE__ */ __toESM(require_includes(), 1)', '/x/src/core/Node.ts').out).toBeNull()
  })

  it('stops the build when svg.js takes includes otherwise', () => {
    expect(() => pass(source.replace('var import_includes = /* @__PURE__ */ __toESM(require_includes(), 1)', 'var import_includes = __toESM(require_includes())'))).toThrow(/svgjsNativeIncludes/)
    expect(() => pass(source + '\nvar again = require_includes()')).toThrow(/svgjsNativeIncludes/)
  })
})
