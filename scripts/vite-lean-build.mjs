// The production build's comment and indentation passes and its third-party notices, shared by every vite config.
//
// stripComments(): a library build keeps its whitespace (so a host's bundler still sees the pure annotations and can
// shake what it does not use), but it used to keep every source comment too: about 45 KB gzip across the files a plain
// slate loads, sent to every page that serves dist/ as it is. (esbuild, which vite minifies with, keeps a comment
// inside an expression when it does not minify whitespace, so it could not do this.) Each chunk is parsed once more
// after rollup and vite's minifier, and its comments are cut out of the text where they sit; nothing else moves. Kept:
// legal comments (/*! ... */, @license, @preserve: MIT asks that the notice stay with the code), the pure annotations
// (/* @__PURE__ */, @__NO_SIDE_EFFECTS__) and the bundler hints (@vite-ignore, webpack...). A block comment that
// spans lines mid-statement becomes a newline (it ends a line for semicolon insertion), one between two tokens a
// space. The source map is chained, so a stack trace still points at the source line. Turn it off for a debugging
// build with SLATEBOX_KEEP_COMMENTS=1.
//
// dependencyNotices(fileName): the licenses of every npm package a build bundles, in one text file beside the build in
// dist/ (as the workshops' build does for Dragology: workshops-LICENSE.txt), so the notices never depend on a comment.
import { parse } from 'acorn'
import { minify } from 'terser'
import MagicString from 'magic-string'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { createRequire } from 'node:module'

// magic-string's own map codec (a dependency of it), so the indentation pass can move a finished map's columns.
const { decode, encode } = createRequire(createRequire(import.meta.url).resolve('magic-string'))('@jridgewell/sourcemap-codec')

const KEEP = /^!|@license|@preserve|[@#]__PURE__|[@#]__NO_SIDE_EFFECTS__|@vite-ignore|webpack[A-Z]/

/**
 * The code without its comments (see above), with a map from the new text to the old.
 * @param {string} code @param {{ fileName?: string, module?: boolean }} [options]
 */
export function withoutComments(code, { fileName = 'chunk.js', module = true } = {}) {
  const cuts = []
  parse(code, {
    ecmaVersion: 'latest',
    sourceType: module ? 'module' : 'script',
    allowHashBang: true,
    allowReturnOutsideFunction: !module,
    onComment(block, text, start, end) { if (!(block && KEEP.test(text))) cuts.push({ block, text, start, end }) },
  })
  if (!cuts.length) return null
  const out = new MagicString(code)
  const isBlank = c => c === ' ' || c === '\t'
  // Where the last cut ended: two comments side by side (`1 /* a */ /* b */ + 2`) share the blank between them, and
  // magic-string refuses to edit a range it has already edited, so a cut never reaches back past the one before it.
  let done = 0
  for (const { block, text, start, end } of cuts) {
    let from = start, to = end
    while (from > done && isBlank(code[from - 1])) from--
    const lineStart = from === 0 || code[from - 1] === '\n'
    let after = to
    while (after < code.length && isBlank(code[after])) after++
    const lineEnd = after === code.length || code[after] === '\n' || code[after] === '\r'
    if (lineStart && lineEnd) {
      // The comment is the whole line (or lines): the line goes, newline and all.
      to = after
      if (code[to] === '\r') to++
      if (code[to] === '\n') to++
      out.remove(from, to)
      done = to
    } else if (lineEnd) {
      // A comment after the code on its line: the code keeps its line.
      out.remove(from, after)
      done = after
    } else {
      // Between two tokens: a newline if the comment spanned lines (semicolon insertion reads it as one), else a space.
      const gap = block && /[\n\r\u2028\u2029]/.test(text) ? '\n' : (lineStart ? '' : ' ')
      if (lineStart) out.remove(from, after)
      else if (gap) out.overwrite(from, after, gap)
      else out.remove(from, after)
      done = after
    }
  }
  return { code: out.toString(), map: out.generateMap({ hires: 'boundary', source: fileName, includeContent: false }) }
}

/** @returns {import('vite').Plugin} */
export function stripComments() {
  return {
    name: 'slatebox-strip-comments',
    apply: 'build',
    enforce: 'post',
    renderChunk(code, chunk, options) {
      if (process.env.SLATEBOX_KEEP_COMMENTS === '1') return null
      return withoutComments(code, { fileName: chunk.fileName, module: options.format === 'es' })
    },
  }
}

/**
 * The code without the blanks that start its lines (see stripIndent). A line that starts inside a token (a template
 * literal's text, a string continued past its line end) or inside a comment the comment pass keeps (a legal notice)
 * keeps its blanks: they are part of what the code says. Every newline stays, so semicolon insertion reads the code as
 * before and each line keeps its number. → { code, cut: the blanks taken off each line, by line } | null (nothing cut)
 * @param {string} code @param {{ module?: boolean }} [options]
 */
export function withoutIndent(code, { module = true } = {}) {
  const kept = []
  const keep = (start, end) => { if (code.slice(start, end).includes('\n')) kept.push([start, end]) }
  parse(code, {
    ecmaVersion: 'latest',
    sourceType: module ? 'module' : 'script',
    allowHashBang: true,
    allowReturnOutsideFunction: !module,
    onToken: token => keep(token.start, token.end),
    onComment: (_block, _text, start, end) => keep(start, end),
  })
  kept.sort((a, b) => a[0] - b[0])
  const cut = [0]
  const parts = []
  let from = 0
  let k = 0
  for (let at = code.indexOf('\n'); at !== -1; at = code.indexOf('\n', at + 1)) {
    const line = at + 1
    while (k < kept.length && kept[k][1] <= line) k++
    let to = line
    if (!(k < kept.length && kept[k][0] < line)) while (code[to] === ' ' || code[to] === '\t') to++
    cut.push(to - line)
    if (to > line) {
      parts.push(code.slice(from, line))
      from = to
    }
  }
  if (!parts.length) return null
  parts.push(code.slice(from))
  return { code: parts.join(''), cut }
}

/** A source map's mappings once withoutIndent took `cut[line]` blanks off the start of each generated line. */
export function shiftMappings(mappings, cut) {
  const lines = decode(mappings)
  lines.forEach((segments, line) => {
    for (const segment of segments) segment[0] = Math.max(0, segment[0] - (cut[line] ?? 0))
  })
  return encode(lines)
}

/**
 * stripIndent(): each line's leading blanks go too (withoutIndent). A library build keeps its line breaks and its pure
 * annotations for a host's bundler, but its indentation was about a twentieth of every file's bytes, sent to every page
 * that serves dist/ as it is. It runs on the finished chunks (vite's esbuild pass prints the code again, indentation
 * and all, after every renderChunk), and moves each map's columns with the text, so a stack trace still points at the
 * source line. Off with SLATEBOX_KEEP_COMMENTS=1, with the comments.
 * @returns {import('vite').Plugin}
 */
export function stripIndent() {
  return {
    name: 'slatebox-strip-indent',
    apply: 'build',
    enforce: 'post',
    generateBundle(options, bundle) {
      if (process.env.SLATEBOX_KEEP_COMMENTS === '1') return
      for (const output of Object.values(bundle)) {
        if (output.type !== 'chunk') continue
        const lean = withoutIndent(output.code, { module: options.format === 'es' })
        if (!lean) continue
        output.code = lean.code
        if (output.map) output.map.mappings = shiftMappings(output.map.mappings, lean.cut)
        const mapFile = bundle[output.fileName + '.map']
        if (mapFile?.type === 'asset') {
          const map = JSON.parse(String(mapFile.source))
          map.mappings = shiftMappings(map.mappings, lean.cut)
          mapFile.source = JSON.stringify(map)
        }
      }
    },
  }
}

const SHADER = /^((?:var|const) \w+ = )("(?:[^"\\\n]|\\.)*")(?=[;,]?$)/gm
/**
 * A graphics library's shader text without the blanks GLSL does not read: those that start a line, those just inside
 * brackets, after a comma and round an equals sign, and without its empty lines. The text is a string to every other
 * pass, so its indentation stayed. Line breaks and all other blanks stay (a directive ends with its line, and a macro's
 * bracket must touch its name).
 * @param {string} code
 */
export const leanShaderText = (code) => code.replace(SHADER, (all, name, text) => (text.includes('\\n') ? name + text.replace(/\\n(?:\\[nt]| )*/g, '\\n').replace(/\( +/g, '(').replace(/ +\)/g, ')').replace(/, +/g, ',').replace(/ = /g, '=') : all))

/**
 * Our own shaders without the lines that are only a comment, in the text and, as `\n  // ...`, in a string put into it: to
 * every other pass they are text. (A code line that is only a comment goes with them, as stripComments would have it.)
 * The line itself stays, empty, so each line of the map still names its line.
 * @param {string} code
 */
export const leanOwnShaders = (code) => code.replace(/^[ \t]*\/\/.*$/gm, '').replace(/\\n *\/\/ [^"\\\n]*(?=\\n)/g, '')

/**
 * A graphics library's shader texts without those nothing can ask for: only `asked`, and what those include in turn, keep
 * their words. The rest are for materials that are not in the build (shiny, physical, cartoon, points), but one table
 * names them all, so a bundler keeps them. An empty text keeps its line, so each line of the map still names its line.
 * @param {string} code @param {string[]} asked names in the library's table of texts
 */
export function withoutShaders(code, asked) {
  const texts = new Map([...code.matchAll(TEXT)].map(([, , name, text]) => [name, text])), kept = new Set()
  const table = new Map([...(/const ShaderChunk = \{([^}]*)\}/.exec(code)?.[1] ?? '').matchAll(/(\w+): ([\w$]+)/g)].map(([, name, text]) => [name, text]))
  const keep = name => {
    const own = table.get(name)
    if (!own || !texts.has(own)) throw new Error(`The graphics library has no shader text "${name}".`)
    if (kept.has(own)) return
    kept.add(own)
    for (const [, more] of texts.get(own).matchAll(/#include <(\w+)>/g)) keep(more)
  }
  asked.forEach(keep)
  const named = new Set(table.values())
  return code.replace(TEXT, (all, start, name) => (named.has(name) && !kept.has(name) ? `${start}""` : all))
}
const TEXT = /^((?:var|const) ([\w$]+) = )("(?:[^"\\\n]|\\.)*")(?=;?$)/gm

/**
 * What takes the place of two parts of the graphics library that a slate never uses, about 6 KB gzip that its renderer holds
 * on to by name: headsets (WebXR), and pictures of what is around a scene, for it to mirror. `asks` is all the rest of the
 * library asks of each. Whoever turns one on gets a plain error, never a black material: then take it off this list.
 */
const NOT_IN_IT = [
  {
    name: 'WebXRManager', asks: /\bxr\.(\w+)/g,
    known: ['addEventListener', 'cameraAutoUpdate', 'dispose', 'enabled', 'getCamera', 'getDepthSensingMesh', 'getEnvironmentBlendMode', 'hasDepthSensing', 'isPresenting', 'removeEventListener', 'setAnimationLoop', 'updateCamera'],
    text: `class WebXRManager { constructor() { this.isPresenting = false; } get enabled() { return false; } set enabled(on) { if (on) throw new Error("WebXR is not in this build of three (scripts/vite-lean-build.mjs)."); } addEventListener() {} removeEventListener() {} setAnimationLoop() {} getEnvironmentBlendMode() {} hasDepthSensing() { return false; } dispose() {} }`,
  },
  {
    name: 'WebGLEnvironments', asks: /\benvironments\.(\w+)/g, known: ['dispose', 'get'],
    text: `function WebGLEnvironments() { return { get(texture) { if (texture) throw new Error("Environment maps are not in this build of three (scripts/vite-lean-build.mjs)."); return null; }, dispose() {} }; }`,
  },
]
/**
 * The graphics library without them. Every other line keeps its number. A release that has them elsewhere, or asks more of
 * them than the stand-ins answer, stops the build.
 * @param {string} code @returns {string}
 */
export function withoutUnused(code) {
  const { body } = parse(code, { ecmaVersion: 'latest', sourceType: 'module' }), out = new MagicString(code)
  const stop = (what) => { throw new Error(`three.js has changed: ${what}. See NOT_IN_IT in scripts/vite-lean-build.mjs: bring it in line with this release, or take the part off the list.`) }
  for (const { name, asks, known, text } of NOT_IN_IT) {
    const found = body.filter((node) => node.id?.name === name)
    if (found.length !== 1) stop(`${name} is there ${found.length} times, not once`)
    const [{ start, end }] = found, rest = code.slice(0, start) + code.slice(end)
    const asked = [...new Set([...rest.matchAll(asks)].map((match) => match[1]))], more = asked.filter((one) => !known.includes(one))
    if (!asked.length) stop(`nothing asks anything of ${name}`)
    if (more.length) stop(`it asks ${more.join(', ')} of ${name}`)
    out.overwrite(start, end, text + code.slice(start, end).replace(/[^\n]/g, ''))
  }
  return out.toString()
}

/** @param {string[]} [asked] the shader texts of the library that the build uses; left out, all of them stay @returns {import('vite').Plugin} */
export function leanShaders(asked) {
  return {
    name: 'slatebox-lean-shaders',
    apply: 'build',
    enforce: 'pre',
    // Only text inside lines goes, so each line of the map still names its line.
    transform(code, id) {
      const lean = /\/three\/build\/three\.\w+\.js$/.test(id) ? leanShaderText : /\/src\/solid\/view\/(?:scene|\w+\/glsl)\.ts$/.test(id) ? leanOwnShaders : null
      return lean && process.env.SLATEBOX_KEEP_COMMENTS !== '1' ? { code: lean(asked && id.endsWith('/three.module.js') ? withoutShaders(withoutUnused(code), asked) : code), map: null } : null
    },
  }
}

/**
 * The artwork reader (src/operations/artwork-sanitize.ts) without the sentences that say why it takes a drawing or not: the
 * first argument of each refuse(). For a build that asks only whether it does (parseArtwork: a tree, or null).
 * @param {string} code plain JavaScript @returns {string}
 */
export function withoutReasons(code) {
  const out = new MagicString(code)
  const visit = node => {
    if (Array.isArray(node)) return node.forEach(visit)
    if (!node || typeof node.type !== 'string') return
    if (node.type === 'CallExpression' && node.callee.name === 'refuse') out.overwrite(node.arguments[0].start, node.arguments[0].end, '""')
    else Object.values(node).forEach(value => typeof value === 'object' && visit(value))
  }
  visit(parse(code, { ecmaVersion: 'latest', sourceType: 'module' }))
  return out.toString()
}

/** @returns {import('vite').Plugin} */
export function leanReasons() {
  return {
    name: 'slatebox-lean-reasons',
    apply: 'build',
    enforce: 'post',
    transform: (code, id) => (/\/src\/operations\/artwork-sanitize\.ts$/.test(id) ? { code: withoutReasons(code), map: null } : null),
  }
}

// What Terser keeps of the comments beside the pure annotations, which it keeps by itself.
const NOTICES = /^!|@license|@preserve|[@#]__NO_SIDE_EFFECTS__|@vite-ignore|webpack[A-Z]/
const parsing = module => ({ ecmaVersion: 'latest', sourceType: module ? 'module' : 'script', allowHashBang: true, allowReturnOutsideFunction: !module })

/**
 * The code with blanks in place of the pure annotations inside functions (every place in the text stays where it was):
 * they tell a bundler what it may leave out when nobody uses it, which it asks of what a module holds, not of a function's
 * own variables.
 * @param {string} code @param {{ module?: boolean }} [options]
 */
export function withoutInnerMarks(code, { module = true } = {}) {
  const marks = [], functions = []
  const tree = parse(code, { ...parsing(module), onComment(block, text, start, end) { if (block && /^\s*[@#]__PURE__\s*$/.test(text)) marks.push([start, end]) } })
  if (!marks.length) return code
  const visit = node => {
    if (Array.isArray(node)) return node.forEach(visit)
    if (!node || typeof node.type !== 'string') return
    // (what a function holds is inside it: no need to look further)
    if (/Function/.test(node.type)) functions.push([node.start, node.end])
    else Object.values(node).forEach(value => typeof value === 'object' && visit(value))
  }
  visit(tree)
  let out = '', at = 0
  for (const [start, end] of marks) {
    if (!functions.some(([from, to]) => from < start && end < to)) continue
    out += code.slice(at, start) + ' '.repeat(end - start)
    at = end
  }
  return out + code.slice(at)
}

/**
 * The code as Terser prints it with its renaming and its rewriting off: no blank or mark that changes nothing, every
 * notice in its place, and every pure annotation outside functions. The result is parsed again and must be the same program, node for node, or
 * the build stops. A module's import and export statements keep a line of their own and a blank after their first word
 * (`import {a}from"./b.mjs"`): tools that read a built file's imports by its text (check:budget, the host app's bundle
 * checks) find them. → { code, map } | null (nothing to take out)
 * @param {string} code @param {{ module?: boolean, map?: any }} [options] map: the code's own map, moved with the text
 */
export async function withoutBlanks(code, { module = true, map } = {}) {
  const lean = await minify(withoutInnerMarks(code, { module }), {
    module, compress: false, mangle: false, ecma: 2020, parse: { bare_returns: !module },
    sourceMap: map ? { content: map, asObject: true } : false,
    format: { comments: NOTICES, preserve_annotations: true },
  })
  const breaks = []
  for (const { type, start } of module ? parse(lean.code, parsing(module)).body : []) {
    if (!/^(Import|Export)/.test(type)) continue
    if (start) breaks.push([start, '\n'])
    if (!/\s/.test(lean.code[start + 6])) breaks.push([start + 6, ' '])
  }
  const out = new MagicString(lean.code)
  for (const [at, gap] of breaks) out.appendLeft(at, gap)
  const text = out.toString()
  if (text.length >= code.length) return null
  const changed = difference(parse(code, parsing(module)), parse(text, parsing(module)))
  if (changed) throw new Error('withoutBlanks changed the program at ' + changed + ': build with SLATEBOX_KEEP_COMMENTS=1 and report it')
  if (!map) return { code: text }
  // (Terser leaves out the sources' own text)
  const { sources, names, mappings } = lean.map
  return { code: text, map: { ...map, sources, names, sourcesContent: sources.map(source => map.sourcesContent?.[map.sources.indexOf(source)] ?? null), mappings: moveMappings(mappings, lean.code, breaks) } }
}

/** Where two parsed programs first differ, node for node (their places in the text and how a word or a number is typed aside): a path, or null. */
export function difference(a, b, path = 'Program') {
  if (a === b) return null
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return a !== a && b !== b ? null : path
  if (a instanceof RegExp || b instanceof RegExp) return String(a) === String(b) ? null : path
  if (Array.isArray(a) !== Array.isArray(b)) return path
  // (a block of one statement that declares nothing is that statement)
  const bare = node => { while (node.type === 'BlockStatement' && node.body.length === 1 && !/Declaration$/.test(node.body[0].type)) node = node.body[0]; return node }
  if (a.type !== b.type) { a = bare(a); b = bare(b) }
  // (a template's text as it was typed, `\n` or a line break, can be read by the tag before it and by nothing else)
  const typed = /\.quasi@\d+\.quasis@\d+\.\d+\.value@\d+$/.test(path)
  const own = node => Object.keys(node).filter(key => !/^(start|end|loc|range)$/.test(key) && !(key === 'raw' && (node.type === 'Literal' || ('cooked' in node && !typed))))
  const keys = own(a)
  if (a.type !== b.type || keys.length !== own(b).length) return path + ' (' + (a.type ?? keys) + ' / ' + (b.type ?? own(b)) + ')'
  for (const key of keys) {
    const found = difference(a[key], b[key], path + '.' + key + (a.type ? '@' + a.start : ''))
    if (found) return found
  }
  return null
}

/** A source map's mappings once `breaks` ([offset, text], in order) went into the code: each segment moves with its place. */
export function moveMappings(mappings, code, breaks) {
  const moved = [[]]
  let offset = 0, k = 0, column = 0
  const lines = code.split('\n')
  decode(mappings).forEach((segments, line) => {
    // column: what this line's places move by, since the last line that starts here
    column = 0
    const put = to => {
      for (; k < breaks.length && breaks[k][0] <= to; k++) {
        if (breaks[k][1] === '\n') { moved.push([]); column = offset - breaks[k][0] } else column += breaks[k][1].length
      }
    }
    for (const segment of segments) {
      put(offset + segment[0])
      moved[moved.length - 1].push([segment[0] + column, ...segment.slice(1)])
    }
    if (line < lines.length) { put(offset + lines[line].length); offset += lines[line].length + 1 }
    moved.push([])
  })
  return encode(moved)
}

/** Names the blank pass in the chunk hashes: change it whenever withoutBlanks writes different bytes. */
export const BLANKS_PASS = 'slatebox-strip-blanks/4 terser ' + createRequire(import.meta.url)('terser/package.json').version

/**
 * stripBlanks(): the blanks between tokens go too (withoutBlanks), not only those that start a line (stripIndent, which
 * this replaces where it runs). The names, the pure annotations outside functions (so a host's bundler still shakes what it does not
 * use) and the legal notices stay; the program is proved the same at build time. Each map moves with the text, so a stack
 * trace still points at the source line. Off with SLATEBOX_KEEP_COMMENTS=1, with the comments.
 * @returns {import('vite').Plugin}
 */
export function stripBlanks() {
  return {
    name: 'slatebox-strip-blanks',
    apply: 'build',
    enforce: 'post',
    // The blanks go after the file names are chosen from the bytes (generateBundle): the pass and its version go into
    // every chunk's hash instead, so a file it changes never keeps the name of a copy built without it, which an upload
    // that skips names it has, or a long-lived cache, would keep.
    augmentChunkHash() {
      if (process.env.SLATEBOX_KEEP_COMMENTS !== '1') return BLANKS_PASS
    },
    async generateBundle(options, bundle) {
      if (process.env.SLATEBOX_KEEP_COMMENTS === '1') return
      for (const output of Object.values(bundle)) {
        if (output.type !== 'chunk') continue
        const mapFile = bundle[output.fileName + '.map']
        const written = mapFile?.type === 'asset' ? JSON.parse(String(mapFile.source)) : null
        const lean = await withoutBlanks(output.code, { module: options.format === 'es', map: written ?? output.map })
        if (!lean) continue
        // (vite's own last line, which names the map, is a comment)
        const names = /\n\/\/# sourceMappingURL=\S+\s*$/.exec(output.code)?.[0] ?? ''
        output.code = lean.code + names
        if (output.map) for (const key of ['sources', 'names', 'sourcesContent', 'mappings']) output.map[key] = lean.map[key]
        if (written) mapFile.source = JSON.stringify(lean.map)
      }
    },
  }
}

// svg.js's own build (3.2.10) carries core-js-pure for one thing only: `.includes` on its arrays and strings, at seven
// places of the form `(0, import_includes.default)(x).call(x, y)`. Every browser this build is for (es2020) has
// Array.prototype.includes and String.prototype.includes, and for an array or a string core-js answers exactly as they
// do; for anything else it hands back the object's own `includes`. So that one import becomes the object's own method,
// and the 12 KB of core-js it pulled in has nothing left that asks for it (about 4 KB gzip on every page with a slate).
const SVGJS_INCLUDES = 'var import_includes = /* @__PURE__ */ __toESM(require_includes(), 1)'
/** @returns {import('vite').Plugin} */
export function svgjsNativeIncludes() {
  return {
    name: 'slatebox-svgjs-native-includes',
    transform(code, id) {
      if (!/[\\/]@svgdotjs[\\/]svg\.js[\\/]dist[\\/]svg\.esm\.js$/.test(id)) return null
      // (a later svg.js that writes it otherwise stops the build here, so nothing is shipped half changed)
      if (code.split(SVGJS_INCLUDES).length !== 2 || /require_includes\(\)/.test(code.replace(SVGJS_INCLUDES, ''))) this.error('svg.js no longer takes core-js includes as expected: look at svgjsNativeIncludes in scripts/vite-lean-build.mjs')
      const out = new MagicString(code), at = code.indexOf(SVGJS_INCLUDES)
      out.overwrite(at, at + SVGJS_INCLUDES.length, 'var import_includes = { default: (it) => it.includes }')
      return { code: out.toString(), map: out.generateMap({ hires: 'boundary' }) }
    },
  }
}

/**
 * The notices of code vendored into src/vendor/<name>/ that a bundle holds, for each such folder with a LICENSE file
 * (uqr, the QR encoder the grid sheet carries). A vendored file's own header comment is not a legal comment, so the
 * comment pass drops it; its license goes into the build's LICENSE file instead.
 * @param {Record<string, any>} bundle @returns {string[]}
 */
export function vendoredNotices(bundle) {
  const folders = new Set()
  for (const output of Object.values(bundle)) {
    if (output.type !== 'chunk') continue
    for (const moduleId of Object.keys(output.modules)) {
      const directory = moduleId.match(/^(.*\/src\/vendor\/[^/]+)\//)?.[1]
      if (directory) folders.add(directory)
    }
  }
  return [...folders].sort().flatMap(directory => {
    const license = readdirSync(directory).find(file => /^(?:LICENSE|LICENCE|COPYING)(?:\..*)?$/i.test(file))
    return license ? [directory.split('/').pop() + ' (vendored in src/vendor)\n' + readFileSync(join(directory, license), 'utf8')] : []
  })
}

/** @param {string} fileName @returns {import('vite').Plugin} */
export function dependencyNotices(fileName) {
  return {
    name: 'slatebox-dependency-notices',
    apply: 'build',
    generateBundle(_options, bundle) {
      const packages = new Set()
      for (const output of Object.values(bundle)) {
        if (output.type !== 'chunk') continue
        for (const moduleId of Object.keys(output.modules)) {
          const directory = moduleId.match(/^(.*\/node_modules\/(?:@[^/]+\/)?[^/]+)\//)?.[1]
          if (directory) packages.add(directory)
        }
      }
      const vendored = vendoredNotices(bundle)
      if (!packages.size && !vendored.length) return
      const notices = [...packages].sort().map(directory => {
        const { name, version } = JSON.parse(readFileSync(join(directory, 'package.json'), 'utf8'))
        const license = readdirSync(directory).find(file => /^(?:LICENSE|LICENCE|COPYING)(?:\..*)?$/i.test(file))
        if (!license) throw new Error('Missing bundled dependency license for ' + name)
        return name + ' ' + version + '\n' + readFileSync(join(directory, license), 'utf8')
      }).concat(vendored)
      this.emitFile({ type: 'asset', fileName, source: notices.join('\n') })
    },
  }
}
