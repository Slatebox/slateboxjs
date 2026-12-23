// The build's blank pass for the main and canvas entries (scripts/vite-lean-build.mjs stripBlanks): Terser takes out the
// blanks and the marks that change nothing, every notice and pure annotation stays, and the code does what it did before.
import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { parse, type Token } from 'acorn'
// @ts-expect-error: a plain .mjs build script, no declarations
import { withoutBlanks, difference } from '../../scripts/vite-lean-build.mjs'

const run = (code: string) => new Function(code)()
const requireNear = createRequire(createRequire(import.meta.url).resolve('magic-string'))
const { decode, encode } = requireNear('@jridgewell/sourcemap-codec')
const script = { module: false }

const lean = async (code: string): Promise<string> => (await withoutBlanks(code, script))?.code ?? code
/** Each token as it is written, but the semicolon that ends the line: all that a reader of one line of code goes by. */
const tokens = (code: string) => {
  const all: string[] = []
  parse(code, { ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true, onToken: (t: Token) => { if (t.end > t.start) all.push(t.type.label + ' ' + (/^(name|num)$/.test(t.type.label) ? t.value : code.slice(t.start, t.end))) } })
  return all[all.length - 1]?.endsWith(' ;') ? all.slice(0, -1) : all
}

describe('withoutBlanks', () => {
  it.each([
    ['blanks between tokens that would run together', 'const a = 1 ,  b = - -a;\nfunction f ( x ) {\n  return typeof x === "number" ? x + +b : null\n}\nreturn [ f( 2 ), a - -b, /x/g instanceof RegExp, 1 .toString() ]'],
    ['line breaks that end a statement', 'let i = 1\nlet j = i\n++j\nconst g = function () {\n  return\n  42\n}\nclass C { x = 1\n  y = 2 }\nreturn [i, j, g(), new C().y]'],
    ['a regular expression beside a word and a division', 'const r = /a/ in { "/a/": 1 } ? 1 : 2, d = 4 / /2/.source.length\nreturn [r, d]'],
    ['a semicolon that is a statement of its own', 'let n = 0; function f() { n++; if (n > 9); } function g() { for (; n < 5; n++); }\nclass C { x = 1; } do { f(); } while (n < 3); g(); switch (n) { case 5: n = 7; }\nreturn [n, new C().x, `${n};}`];'],
    ['an arrow function\'s parameters', 'const f = (a) => a + 1, g = (a, b) => a - b, h = ({ a }) => a, d = (a = 2) => a, r = (...a) => a.length, n = () => 4;\nfunction w() { return (a) => (b) => a * b; }\nreturn [f(1), g(3, 1), h({ a: 5 }), d(), r(1, 2), n(), w()(3)(4)];'],
    ['a new object with and without brackets', 'const a = new Map(), b = new Map().size, c = [new Set()], d = new (class { x = 1; })(), e = new Set([1]);\nconst f = () => new Date(); let g = new Map()\nreturn [a.size, b, c.length, d.x, e.size, typeof f(), g.size]'],
    ['what a string and a template say', 'const t = `a  ${ 1 +   2 }  b\n  c\\n\\u00e9 \\` \\${ }`, s = "x   y\\n\\\\ \'", u = String.raw`p\\n  ${ 1 }  \\q`;\nreturn [t, s, u, `</script>`.length]'],
    ['blocks in blocks', 'let n = 0; { let n = 5; n++ }\nif (n) { if (n > 1) { n = 1 } } else { n = 2 }\nfor (const k of [1]) { const n = k }\nreturn n'],
  ])('keeps the meaning of %s', async (_name, code) => {
    const out = await withoutBlanks(code, script)
    expect(out.code.length).toBeLessThan(code.length)
    expect(run(out.code)).toEqual(run(code))
  })

  it('keeps notices, pure annotations and hints for a bundler, each before what it speaks of', async () => {
    const out = await withoutBlanks('/*! a notice\n   kept as written */\nexport const p = /* @__PURE__ */ Object.freeze({ k: 1 }); // said to a reader\nexport const q = /* @__PURE__ */ new Map();\nexport const load = () => import( /* @vite-ignore */ p.k );\n/* @license L */\nexport const z = 1;\n')
    expect(out.code).toContain('/*! a notice\n   kept as written */')
    expect(out.code).toMatch(/\/\*\s*@__PURE__\s*\*\/\s*Object\.freeze\(/)
    expect(out.code).toMatch(/\/\*\s*@__PURE__\s*\*\/\s*new Map/)
    expect(out.code).toMatch(/import\(\s*\/\*\s*@vite-ignore\s*\*\/\s*p\.k/)
    expect(out.code).toContain('@license L')
    expect(out.code).not.toContain('said to a reader')
  })

  it('takes the pure annotations out of functions, where no bundler asks for them, and leaves the words around them apart', async () => {
    const out = await withoutBlanks('export const a = /* @__PURE__ */ new Map(), b = () => { const c = /* @__PURE__ */ new Set(); return /* @__PURE__ */ new Map([[c, "/* @__PURE__ */"]]) };\nexport class D { e() { return /*#__PURE__*/f() } }\nconst f = () => 1;\n')
    expect(out.code.replace(/\s*(\/\*)\s*(@__PURE__)\s*(\*\/)\s*/g, '$1$2$3')).toBe('export const a=/*@__PURE__*/new Map,b=()=>{const c=new Set;return new Map([[c,"/*@__PURE__*/"]])};\nexport class D{e(){return f()}}const f=()=>1;')
  })

  it('leaves each import and export on a line of its own, for the tools that read them as text', async () => {
    const out = await withoutBlanks('const x = 1; import { a as b } from "./x.mjs";\nimport   "./w.mjs";\nexport * from "./v.mjs";\nexport { b as c, x };\nexport default function  () {  return import( "./y.mjs" ) }\n')
    expect(out.code.split('\n')).toEqual(['const x=1;', 'import {a as b}from"./x.mjs";', 'import "./w.mjs";', 'export *from"./v.mjs";', 'export {b as c,x};', 'export default function(){return import("./y.mjs")}'])
  })

  it('returns null when there is nothing to take out', async () => {
    expect(await withoutBlanks('a=1;b=2', script)).toBeNull()
  })

  it('moves the map with the text, and each source keeps its own', async () => {
    const code = 'const one = 1;\nexport { one };\nexport function two() {\n  return  one\n}\n'
    const mappings = encode(code.split('\n').map((line, at) => [...line.matchAll(/\w+/g)].map(word => [word.index, 0, at, word.index])))
    const out = await withoutBlanks(code, { map: { version: 3, sources: ['a.ts'], names: [], sourcesContent: [code], mappings } })
    expect(out.map.sourcesContent).toEqual([code])
    const lines = out.code.split('\n'), from = code.split('\n')
    const places = decode(out.map.mappings) as number[][][]
    let words = 0
    lines.forEach((line: string, at: number) => {
      for (const [column, , fromLine, fromColumn] of places[at] ?? []) {
        const word = /^\w+/.exec(line.slice(column))?.[0]
        if (word && ++words) expect(from[fromLine].slice(fromColumn)).toMatch(new RegExp('^' + word))
      }
    })
    expect(words).toBeGreaterThan(5)
  })

  it('keeps the blank where two pieces would read as one', async () => {
    for (const code of ['a - -b', 'a + +b', 'a - --b', 'a++ + b', 'a / /re/.x', '1 .toString()', '/a/ in x', 'a < !--b', 'a-- > b', 'return x', 'typeof x', 'a in b', 'x instanceof Y', 'case_ => void 0', '/a/g instanceof RegExp', 'class A { #x; has(o) { return #x in o } static #y = 1 }', 'let \\u0061b = 1', 'async function* f() { yield* g(); yield /a/; await g() }', 'const { a: b, ...c } = d', 'a ? .5 : 1.', 'a ?? b?.c'])
      expect(tokens(await lean(code)), code).toEqual(tokens(code))
  })

  it('changes nothing in the 3D files, done again', async () => {
    const dist = join(__dirname, '../../dist'), files = readdirSync(dist).filter((f) => /^solid[-.].*mjs$/.test(f) && !f.includes('kernel'))
    expect(files.length).toBeGreaterThan(3)
    for (const f of files) expect(await withoutBlanks(readFileSync(join(dist, f), 'utf8'), { module: true }), f).toBeNull()
  })
})

describe('difference', () => {
  const of = (a: string, b: string) => difference(parse(a, { ecmaVersion: 'latest' }), parse(b, { ecmaVersion: 'latest' }))
  it.each([
    ['a?.b', 'a.b'], ['(a, b)', '(b, a)'], ['a - (b - c)', 'a - b - c'], ['a ?? b', 'a || b'], ['x => ({})', 'x => {}'], ['new (f())', 'new f()'], ['/a/g', '/a/'], ['"a b"', '"a  b"'], ['`a\\n`', '`a`'], ['String.raw`\\n`', 'String.raw`\n`'],
    ['if (a) { if (b) c } else d', 'if (a) if (b) c; else d'], ['if (a) { let b = 1 }', 'if (a) b = 1'], ['{ function f() {} }', 'function f() {}'], ['1', '1n'], ['"use strict"', '("use strict")'], ['async () => {}', '() => {}'], ['let a', 'var a'], ['a; b', 'a, b'],
  ])('tells %s from %s', (a, b) => expect(of(a, b)).not.toBeNull())
  it.each([['if (a) { b() }', 'if(a)b()'], ['`a\\n`', '`a\n`'], ['x="it\'s"', "x='it\\'s'"], ['1000', '1e3'], ['(a) => { return 1; }', 'a=>{return 1}']])('reads %s and %s as the same', (a, b) => expect(of(a, b)).toBeNull())
})
