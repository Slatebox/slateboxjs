// The build's blank pass for the main and canvas entries (scripts/vite-lean-build.mjs stripBlanks): the blanks between
// tokens go, every token and kept comment stays, and the code does what it did before, to the letter.
import { describe, expect, it } from 'vitest'
import { createRequire } from 'node:module'
// @ts-expect-error: a plain .mjs build script, no declarations
import { withoutBlanks, moveMappings } from '../../scripts/vite-lean-build.mjs'

const run = (code: string) => new Function(code)()
const requireNear = createRequire(createRequire(import.meta.url).resolve('magic-string'))
const { decode, encode } = requireNear('@jridgewell/sourcemap-codec')

describe('withoutBlanks', () => {
  it('takes the blanks out and keeps a space only where two tokens would run together', () => {
    const code = ['const a = 1 ,  b = - -a;', 'function f ( x ) {', '  return typeof x === "number" ? x + +b : null', '}', 'return [ f( 2 ), a - -b, /x/g instanceof RegExp, 1 .toString() ]'].join('\n')
    const out = withoutBlanks(code, { module: false })
    expect(out.code).toBe('const a=1,b=- -a;function f(x){return typeof x==="number"?x+ +b:null}return[f(2),a- -b,/x/g instanceof RegExp,1 .toString()]')
    expect(run(out.code)).toEqual(run(code))
  })

  it('puts a semicolon where a line break ended a statement, and keeps restricted line breaks meaning what they meant', () => {
    const code = ['let i = 1', 'let j = i', '++j', 'const g = function () {', '  return', '  42', '}', 'class C { x = 1', '  y = 2 }', 'return [i, j, g(), new C().y]'].join('\n')
    const out = withoutBlanks(code, { module: false })
    expect(out.code).not.toContain('\n')
    expect(out.code).toContain('return;42')
    expect(run(out.code)).toEqual(run(code))
    expect(run(out.code)).toEqual([1, 2, undefined, 2])
  })

  it('leaves template literals, strings, kept comments and line comments as they are', () => {
    const code = [
      '/*! a notice\n   kept as written */',
      'const t = `a  ${ 1 +   2 }  b\n  c`, s = "x   y";',
      'const p = /* @__PURE__ */ Object.freeze({ k: 1 }); // a line comment',
      'return [t, s, p.k]',
    ].join('\n')
    const out = withoutBlanks(code, { module: false })
    expect(out.code).toContain('/*! a notice\n   kept as written */')
    expect(out.code).toContain('`a  ${1+2}  b\n  c`')
    expect(out.code).toContain('"x   y"')
    expect(out.code).toContain('/* @__PURE__ */Object.freeze(')
    expect(out.code).toContain('// a line comment\n')
    expect(run(out.code)).toEqual(run(code))
  })

  it('keeps a regular expression apart from a word after it and a division apart from a comment', () => {
    const code = 'const r = /a/ in { "/a/": 1 } ? 1 : 2, d = 4 / /2/.source.length\nreturn [r, d]'
    const out = withoutBlanks(code, { module: false })
    expect(out.code).toBe('const r=/a/ in{"/a/":1}?1:2,d=4/ /2/.source.length;return[r,d]')
    expect(run(out.code)).toEqual(run(code))
  })

  it('reads a module and keeps import and export text intact', () => {
    const code = 'import { a as b } from "./x.mjs";\nexport { b as c };\nexport default function  () {  return import( "./y.mjs" ) }\n'
    const out = withoutBlanks(code, { module: true })
    expect(out.code).toBe('import {a as b}from"./x.mjs";\nexport {b as c};\nexport default function(){return import("./y.mjs")}\n')
  })

  it('takes out a semicolon before a closing brace, and keeps one that is a statement of its own', () => {
    const code = 'let n = 0; function f() { n++; if (n > 9); } function g() { for (; n < 5; n++); }\nclass C { x = 1; } do { f(); } while (n < 3); g(); switch (n) { case 5: n = 7; }\nreturn [n, new C().x, `${n};}`];'
    const out = withoutBlanks(code, { module: false })
    expect(out.code).toBe('let n=0;function f(){n++;if(n>9);}function g(){for(;n<5;n++);}class C{x=1}do{f()}while(n<3);g();switch(n){case 5:n=7}return[n,new C().x,`${n};}`];')
    expect(run(out.code)).toEqual(run(code))
  })

  it('takes the brackets off a lone plain parameter of an arrow function, and off no other', () => {
    const code = 'const f = (a) => a + 1, g = (a, b) => a - b, h = ({ a }) => a, d = (a = 2) => a, r = (...a) => a.length, n = () => 4, k = async (a) => a;\nfunction w() { return (a) => (b) => a * b; }\nreturn [f(1), g(3, 1), h({ a: 5 }), d(), r(1, 2), n(), w()(3)(4), typeof k(1).then, [1, 2].map((x) => ({ x }))]'
    const out = withoutBlanks(code, { module: false })
    expect(out.code).toBe('const f=a=>a+1,g=(a,b)=>a-b,h=({a})=>a,d=(a=2)=>a,r=(...a)=>a.length,n=()=>4,k=async(a)=>a;function w(){return a=>b=>a*b}return[f(1),g(3,1),h({a:5}),d(),r(1,2),n(),w()(3)(4),typeof k(1).then,[1,2].map(x=>({x}))]')
    expect(run(out.code)).toEqual(run(code))
  })

  it('takes the empty brackets off a new object where the expression ends, and nowhere else', () => {
    const code = 'const a = new Map(), b = new Map().size, c = [new Set()], d = new (class { x = 1; })(), e = new Set([1]);\nconst f = () => new Date(); let g = new Map()\nreturn [a.size, b, c.length, d.x, e.size, typeof f(), g.size]'
    const out = withoutBlanks(code, { module: false })
    expect(out.code).toBe('const a=new Map,b=new Map().size,c=[new Set],d=new(class{x=1}),e=new Set([1]);const f=()=>new Date;let g=new Map();return[a.size,b,c.length,d.x,e.size,typeof f(),g.size]')
    expect(run(out.code)).toEqual(run(code))
  })

  it('returns null when there is nothing to take out', () => {
    expect(withoutBlanks('a=1;b=2', { module: false })).toBeNull()
  })

  it('moves each place of the old text to the same token in the new, and the map with it', () => {
    const code = 'function f() {\n  return  1\n}\n  g( f )\n'
    const out = withoutBlanks(code, { module: false })
    expect(out.code).toBe('function f(){return 1}g(f)\n')
    // `return` (line 1, column 2), `1` (line 1, column 10), `g` (line 3, column 2), `f` in g( f ) (line 3, column 5)
    expect(out.at(1, 2)).toEqual([0, 13])
    expect(out.at(1, 10)).toEqual([0, 20])
    expect(out.at(3, 2)).toEqual([0, 22])
    expect(out.at(3, 5)).toEqual([0, 24])
    const mappings = encode([[[0, 0, 0, 0]], [[2, 0, 1, 2], [10, 0, 1, 9]], [], [[2, 0, 3, 0], [5, 0, 3, 2]]])
    expect(decode(moveMappings(mappings, out.at))).toEqual([[[0, 0, 0, 0], [13, 0, 1, 2], [20, 0, 1, 9], [22, 0, 3, 0], [24, 0, 3, 2]]])
  })
})
