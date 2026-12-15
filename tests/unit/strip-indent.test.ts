// The production build's indentation pass (scripts/vite-lean-build.mjs stripIndent): every line loses its leading
// blanks, except where they are part of what the code says (a template literal's text, a string continued past its
// line end, a legal notice the comment pass keeps), and the code does what it did before, to the letter.
import { describe, expect, it } from 'vitest'
import MagicString from 'magic-string'
import { createRequire } from 'node:module'
// @ts-expect-error: a plain .mjs build script, no declarations
import { withoutIndent, shiftMappings } from '../../scripts/vite-lean-build.mjs'

const run = (code: string) => new Function(code)()
// magic-string's own map codec, as the build script reads it
const requireNear = createRequire(createRequire(import.meta.url).resolve('magic-string'))
const { decode } = requireNear('@jridgewell/sourcemap-codec')

describe('withoutIndent', () => {
  it('takes the blanks off the start of each line and keeps every newline', () => {
    const code = ['function f(a) {', '  if (a) {', '\t\treturn a + 1;', '  }', '    return 0;', '}', 'return [f(1), f(0)]'].join('\n')
    const out = withoutIndent(code, { module: false })
    expect(out.code).toBe(['function f(a) {', 'if (a) {', 'return a + 1;', '}', 'return 0;', '}', 'return [f(1), f(0)]'].join('\n'))
    expect(out.cut).toEqual([0, 2, 2, 2, 4, 0, 0])
    expect(run(out.code)).toEqual(run(code))
  })

  it('leaves a template literal\'s lines, a continued string and a kept legal notice as they are', () => {
    const code = [
      '/*!',
      '   * Some notice, indented as its author wrote it',
      '   */',
      'const t = `first',
      '    second ${ 1 +',
      '      2 }',
      '      third`;',
      "const s = 'a\\",
      "   b';",
      '  return [t, s]',
    ].join('\n')
    const out = withoutIndent(code, { module: false })
    expect(out.code).toBe([
      '/*!',
      '   * Some notice, indented as its author wrote it',
      '   */',
      'const t = `first',
      '    second ${ 1 +',
      '2 }',
      '      third`;',
      "const s = 'a\\",
      "   b';",
      'return [t, s]',
    ].join('\n'))
    expect(run(out.code)).toEqual(run(code))
    expect(run(out.code)).toEqual(['first\n    second 3\n      third', 'a   b'])
  })

  it('nothing to take off: no change (null)', () => {
    expect(withoutIndent('const a = 1\nexport { a }')).toBeNull()
  })

  it('moves a source map\'s columns with the text: each segment still lands on the character it named', () => {
    const code = ['function f() {', '    const answer = 42;', '      return answer;', '}'].join('\n')
    // a map with a segment per character (hires), from the indented text to itself
    const map = new MagicString(code).generateMap({ hires: true, source: 'chunk.js' })
    const out = withoutIndent(code, { module: false })
    const before = decode(map.mappings)
    const after = decode(shiftMappings(map.mappings, out.cut))
    const oldLines = code.split('\n')
    const newLines = out.code.split('\n')
    let checked = 0
    before.forEach((segments: number[][], line: number) => {
      segments.forEach((segment, k) => {
        const moved = after[line][k]
        expect(moved.slice(1)).toEqual(segment.slice(1))
        if (segment[0] < out.cut[line]) expect(moved[0]).toBe(0)
        else {
          expect(newLines[line][moved[0]]).toBe(oldLines[line][segment[0]])
          checked++
        }
      })
    })
    expect(checked).toBeGreaterThan(40)
  })
})
