// The production build's comment pass (scripts/vite-lean-build.mjs): every comment goes except the legal notices,
// the pure annotations and the bundler hints, and the code does what it did before, to the letter.
import { describe, expect, it } from 'vitest'
// @ts-expect-error: a plain .mjs build script, no declarations
import { withoutComments } from '../../scripts/vite-lean-build.mjs'

const run = (code: string) => new Function(code.replace(/^export .*$/gm, ''))()

describe('withoutComments', () => {
  it('cuts comments, keeps legal notices, pure annotations and import() hints', () => {
    const code = [
      '/*! svg.connectable.js, MIT, Copyright (c) 2014-15 jillix */',
      '/** A doc comment. */',
      '// A whole-line comment.',
      'const a = /* @__PURE__ */ make(); // after the code',
      'const b = { x: 1, /* inside */ y: 2,',
      '  // a property comment',
      '  z: 3 }',
      'const c = /*#__PURE__*/ make();',
      'const d = import(/* @vite-ignore */ url);',
      '/** @license Some-License */',
      'export { a, b, c, d }',
    ].join('\n')
    const out = withoutComments(code).code
    expect(out).toContain('/*! svg.connectable.js, MIT, Copyright (c) 2014-15 jillix */')
    expect(out).toContain('/** @license Some-License */')
    expect(out).toContain('/* @__PURE__ */ make()')
    expect(out).toContain('/*#__PURE__*/ make()')
    expect(out).toContain('/* @vite-ignore */')
    for (const gone of ['A doc comment', 'whole-line', 'after the code', 'inside', 'a property comment']) expect(out).not.toContain(gone)
    expect(out).toBe([
      '/*! svg.connectable.js, MIT, Copyright (c) 2014-15 jillix */',
      'const a = /* @__PURE__ */ make();',
      'const b = { x: 1, y: 2,',
      '  z: 3 }',
      'const c = /*#__PURE__*/ make();',
      'const d = import(/* @vite-ignore */ url);',
      '/** @license Some-License */',
      'export { a, b, c, d }',
    ].join('\n'))
  })

  it('leaves strings, template literals and regular expressions that look like comments alone', () => {
    const code = 'const s = "// not a comment /* nor this */"; const t = `/* ${"//"} */`; const r = /\\/\\*x/; return [s, t, r.source] // done'
    const out = withoutComments(code, { module: false })
    expect(run(out.code)).toEqual(run(code))
    expect(out.code).not.toContain('// done')
  })

  it('a block comment that spans lines still ends the line (semicolon insertion reads the code as before)', () => {
    const code = 'function f() { return /* one\n two */ 42 }\nreturn [f(), 1/* between */+2]'
    const out = withoutComments(code, { module: false })
    expect(run(code)).toEqual([undefined, 3])
    expect(run(out.code)).toEqual([undefined, 3])
    expect(out.code).not.toContain('between')
  })

  it('two comments side by side (they share the blank between them) are both cut, and the code still runs', () => {
    const code = 'const a = 1 /* a */ /* b */ + 2\nconst b = [/* c */ /* d */ 3]\nconst c = 4 /* e */ /* f */\nreturn [a, b[0], c]'
    const out = withoutComments(code, { module: false })
    expect(run(out.code)).toEqual([3, 3, 4])
    for (const gone of ['/* a */', '/* b */', '/* c */', '/* d */', '/* e */', '/* f */']) expect(out.code).not.toContain(gone)
  })

  it('nothing to cut: no change (null, so the build keeps its own map)', () => {
    expect(withoutComments('const a = 1\nexport { a }')).toBeNull()
  })

  it('gives a source map back to the text it was handed', () => {
    const out = withoutComments('// one\nconst a = 1\n', { fileName: 'chunk.mjs' })
    expect(out.map.sources).toEqual(['chunk.mjs'])
    expect(out.map.mappings.length).toBeGreaterThan(0)
  })
})
