// The production build's indentation pass (scripts/vite-lean-build.mjs stripIndent): every line loses its leading
// blanks, except where they are part of what the code says (a template literal's text, a string continued past its
// line end, a legal notice the comment pass keeps), and the code does what it did before, to the letter.
import { describe, expect, it } from 'vitest'
import MagicString from 'magic-string'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
// @ts-expect-error: a plain .mjs build script, no declarations
import { leanOwnShaders, leanShaderText, withoutShaders, withoutUnused, withoutIndent, shiftMappings } from '../../scripts/vite-lean-build.mjs'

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

describe('withoutShaders', () => {
  const three = readFileSync(createRequire(import.meta.url).resolve('three').replace('three.cjs', 'three.module.js'), 'utf8')
  const asked = /const SHADERS = (\[[^\]]*\])/.exec(readFileSync('vite.solid-view.config.ts', 'utf8'))![1].match(/\w+/g)!
  const textOf = (code: string, name: string) => { const own = new RegExp(`^\\t${name}: ([\\w$]+)`, 'm').exec(code)![1].replace('$', '\\$'); return new RegExp(`^(?:var|const) ${own} = "(.*)";$`, 'm').exec(code)![1] }
  it('keeps every text the view can ask for, whole, with all it includes', () => {
    const lean = withoutShaders(three, asked), seen = new Set<string>()
    const own = ['scene.ts', 'stage/glsl.ts', 'bodies/glsl.ts'].flatMap((file) => [...readFileSync(`src/solid/view/${file}`, 'utf8').matchAll(/#include <(\w+)>/g)].map(([, name]) => name))
    expect(own.length).toBeGreaterThan(5)
    const go = (name: string) => { if (seen.has(name)) return; seen.add(name); const text = textOf(lean, name); expect(text, name).toBe(textOf(three, name)); expect(text, name).not.toBe(''); for (const [, more] of text.matchAll(/#include <(\w+)>/g)) go(more) }
    ;[...own, ...asked].forEach(go)
    // Its own code asks for two by name, before every shader.
    for (const [, name] of three.matchAll(/ShaderChunk\[ '(\w+)' \]/g)) expect(seen).toContain(name)
    expect(textOf(lean, 'meshphysical_frag')).toBe('')
    expect(three.length - lean.length).toBeGreaterThan(80000)
    expect(lean.split('\n').length).toBe(three.split('\n').length)
  })
  it('refuses a text the library does not have, so that a new release of it is noticed', () => {
    expect(() => withoutShaders(three, ['no_such_text'])).toThrow('no_such_text')
  })
})

describe('withoutUnused', () => {
  const three = readFileSync(createRequire(import.meta.url).resolve('three').replace('three.cjs', 'three.module.js'), 'utf8')
  const standIns = () => new Function(`${['class WebXRManager', 'function WebGLEnvironments'].map((start) => { const lean = withoutUnused(three), at = lean.indexOf(start); return lean.slice(at, lean.indexOf('\n', at)) }).join('\n')}; return { xr: new WebXRManager(), environments: new WebGLEnvironments() }`)()
  it('takes headsets and mirrored surroundings out, and leaves every other line where it was', () => {
    const lean = withoutUnused(three), before = three.split('\n'), after = lean.split('\n')
    expect(three).toContain('local-floor')
    expect(lean).not.toContain('local-floor')
    expect(lean).not.toContain('new PMREMGenerator')
    expect(after.length).toBe(before.length)
    const other = after.flatMap((line, i) => (line === before[i] ? [] : [i])), at = ['class WebXRManager ', 'function WebGLEnvironments('].map((start) => before.findIndex((line) => line.startsWith(start)))
    for (const line of other) expect(at.some((from) => line >= from && line <= before.indexOf('}', from)), `line ${line + 1}`).toBe(true)
  })
  it('answers what the renderer asks of them, and says so when one is turned on', () => {
    const { xr, environments } = standIns()
    expect([xr.enabled, xr.isPresenting, xr.hasDepthSensing(), environments.get(null), environments.get(undefined)]).toEqual([false, false, false, null, null])
    xr.enabled = false
    for (const quiet of ['addEventListener', 'removeEventListener', 'setAnimationLoop', 'getEnvironmentBlendMode', 'dispose']) expect(xr[quiet]()).toBeUndefined()
    expect(() => { xr.enabled = true }).toThrow('WebXR is not in this build')
    expect(() => environments.get({ isTexture: true })).toThrow('Environment maps are not in this build')
  })
  it('stops the build when a release has them elsewhere or asks more of them', () => {
    expect(() => withoutUnused(three.replace('class WebXRManager ', 'class XRManager '))).toThrow('three.js has changed: WebXRManager is there 0 times')
    expect(() => withoutUnused(`${three}\nxr.somethingNew();`)).toThrow('it asks somethingNew of WebXRManager')
    expect(() => withoutUnused(`${three}\nenvironments.blur();`)).toThrow('it asks blur of WebGLEnvironments')
  })
})

describe('leanShaderText', () => {
  it('takes the blanks no shader reads out of shader text, and leaves its lines, its directives and every other string', () => {
    const code = [
      'var chunk = "#ifdef USE_A\\n\\tif ( a.x < b( c, 1.0 ) ) discard;\\n\\n\\tfloat d = 1.0;\\n\\t#define saturate( a ) clamp( a, 0.0, 1.0 )\\n#endif";',
      'const words = "one, ( two )";',
      'const n = f( 1, 2 );',
    ].join('\n')
    expect(leanShaderText(code)).toBe([
      'var chunk = "#ifdef USE_A\\nif (a.x < b(c,1.0)) discard;\\nfloat d=1.0;\\n#define saturate(a) clamp(a,0.0,1.0)\\n#endif";',
      'const words = "one, ( two )";',
      'const n = f( 1, 2 );',
    ].join('\n'))
  })

  it('leaves in three what three itself looks for: its includes, and the loops it writes out', () => {
    const three = readFileSync(createRequire(import.meta.url).resolve('three').replace('three.cjs', 'three.module.js'), 'utf8'), lean = leanShaderText(three)
    const count = (text: string, what: RegExp) => (text.match(what) ?? []).length
    const loops = /#pragma unroll_loop_start(?:\s|\\[nt])+for\s*\(\s*int\s+i\s*=\s*\w+\s*;\s*i\s*<\s*\w+\s*;\s*i\s*\+\+\s*\)/g
    expect(three.length - lean.length).toBeGreaterThan(9000)
    for (const kept of [/#include +<[\w./]+>/g, loops, /\\n#/g]) { expect(count(lean, kept)).toBeGreaterThan(5); expect(count(lean, kept)).toBeGreaterThanOrEqual(count(three, kept)) }
    // Nothing but blanks went.
    expect(lean.replace(/\\[nt]|\s/g, '')).toBe(three.replace(/\\[nt]|\s/g, ''))
  })
})

describe('leanOwnShaders', () => {
  it('takes the lines that are only a comment out of shader text, and nothing else', () => {
    const code = ['const V = `', '  // Why.', '  vec2 a = b; // stays', '  float c = 1.;`', 'swap("a;", "a;\\n  // Why.\\n  b;")', 'const at = "https://x.org"'].join('\n')
    expect(leanOwnShaders(code)).toBe(['const V = `', '', '  vec2 a = b; // stays', '  float c = 1.;`', 'swap("a;", "a;\\n  b;")', 'const at = "https://x.org"'].join('\n'))
  })

  it('leaves every piece the 3D view\'s shaders look for in each other', () => {
    for (const file of ['scene', 'stage/glsl', 'bodies/glsl', 'scenes/glsl']) {
      const code = readFileSync(`src/solid/view/${file}.ts`, 'utf8'), lean = leanOwnShaders(code)
      expect(code.length - lean.length).toBeGreaterThan(100)
      // Without its comments and blanks each is the same text.
      const bare = (text: string) => text.replace(/\\n *\/\/ [^"\\\n]*(?=\\n)/g, '').split('\n').filter((line) => !/^\s*(\/\/|$)/.test(line)).join('\n')
      expect(bare(lean)).toBe(bare(code))
    }
  })
})
