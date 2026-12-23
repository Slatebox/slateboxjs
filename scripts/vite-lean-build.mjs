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

/**
 * The code without the blanks between its tokens (see stripBlanks): every token and every kept comment (the pure
 * annotations, legal notices) stays exactly as it was, in its place; between two of them goes nothing, or one space
 * where the two would otherwise read as one token (`return a`, `a - -b`, `/x/ in y`), or a semicolon where the line
 * break ended a statement (a semicolon the parser inserted), or a newline after a line comment. A semicolon right before
 * a closing brace goes too: the brace ends the statement (one that is a statement of its own, `if(a);`, stays); so do
 * the brackets around an arrow function's one plain parameter (`(a)=>a`), and
 * the empty ones of a `new Map()` that ends there. The result is parsed
 * again and must be the same program, node for node, or the build stops. → { code, at(line, column) → [line, column]:
 * where a place in the old text is in the new } | null (nothing to take out)
 * @param {string} code @param {{ module?: boolean }} [options]
 */
export function withoutBlanks(code, { module = true } = {}) {
  const sourceType = module ? 'module' : 'script'
  const options = { ecmaVersion: 'latest', sourceType, allowHashBang: true, allowReturnOutsideFunction: !module }
  const pieces = []
  const ended = new Set()
  const before = parse(code, {
    ...options,
    onToken: token => { if (token.end > token.start) pieces.push({ start: token.start, end: token.end, regex: token.type.label === 'regexp', mark: /^[;,:{}()[\]]$/.test(token.type.label) }) },
    onComment: (block, _text, start, end) => pieces.push({ start, end, line: !block }),
    onInsertedSemicolon: at => ended.add(at),
  })
  pieces.sort((a, b) => a.start - b.start)
  if (!pieces.length) return null
  // A module's import and export statements keep a line of their own and a blank after their first word
  // (`import {a} from "./b.mjs"`): tools that read a built file's imports by its text (check:budget, the host app's
  // bundle checks) find them as before.
  const statements = new Set(), keywords = new Set()
  for (const node of before.body) if (/^(Import|Export)/.test(node.type)) { statements.add(node.start); keywords.add(node.start + 6) }
  const word = c => c !== undefined && /[\w$\\#\u0080-\uffff]/.test(c)
  const between = (a, b, gap) => {
    // Side by side in the text (a template literal's parts, `a.b`): they stay so.
    if (!gap) return ''
    if (a.line || statements.has(b.start)) return '\n'
    if (keywords.has(a.end)) return ' '
    // (Before a closing brace the statement ends anyway.)
    if (ended.has(a.end) && /[\n\r\u2028\u2029]/.test(gap) && code[b.start] !== '}') return ';'
    const x = code[a.end - 1], y = code[b.start]
    if (word(x) && word(y)) return ' '
    if (a.regex && word(y)) return ' '
    if ((x === '+' || x === '-') && y === x) return ' '
    if (x === '/' && (y === '/' || y === '*')) return ' '
    if (/[0-9]/.test(x) && y === '.') return ' '
    if ((x === '-' && y === '>') || (x === '<' && code.startsWith('!--', b.start))) return ' '
    return ''
  }
  const byStart = new Map(pieces.map((piece, i) => [piece.start, i]))
  const markAt = (i, mark) => pieces[i]?.mark && code[pieces[i].start] === mark
  const empty = new Set()
  const walk = node => {
    if (!node || typeof node !== 'object') return
    if (node.type === 'EmptyStatement') empty.add(node.start)
    if (node.type === 'ArrowFunctionExpression' && !node.async && node.params.length === 1 && node.params[0].type === 'Identifier') {
      const param = byStart.get(node.params[0].start)
      if (pieces[param - 1]?.start === node.start && markAt(param - 1, '(') && markAt(param + 1, ')')) pieces[param - 1].left = pieces[param + 1].left = true
    }
    if (node.type === 'NewExpression' && !node.arguments.length && code[node.end - 1] === ')') {
      const close = byStart.get(node.end - 1)
      if (markAt(close, ')') && markAt(close - 1, '(') && /[;,:)}\]]/.test(code[pieces[close + 1]?.start]) && pieces[close + 1].mark) pieces[close - 1].left = pieces[close].left = true
    }
    for (const key in node) walk(node[key])
  }
  walk(before)
  pieces.forEach((piece, i) => { if (markAt(i, ';') && markAt(i + 1, '}') && !empty.has(piece.start)) piece.left = true })
  const parts = [code.slice(0, pieces[0].start)]
  let length = parts[0].length
  let previous = null
  for (const piece of pieces) {
    piece.at = length
    if (piece.left) continue
    if (previous) {
      const gap = between(previous, piece, code.slice(previous.end, piece.start))
      parts.push(gap)
      piece.at = length += gap.length
    }
    parts.push(code.slice(piece.start, piece.end))
    length += piece.end - piece.start
    previous = piece
  }
  const last = pieces[pieces.length - 1]
  const tail = code.slice(last.end)
  parts.push(/^\s*$/.test(tail) ? (tail.includes('\n') ? '\n' : '') : tail)
  const out = parts.join('')
  if (out.length >= code.length) return null
  const changed = difference(before, parse(out, options))
  if (changed) throw new Error('withoutBlanks changed the program at ' + changed + ': build with SLATEBOX_KEEP_COMMENTS=1 and report it')
  const starts = text => { const at = [0]; for (let i = text.indexOf('\n'); i !== -1; i = text.indexOf('\n', i + 1)) at.push(i + 1); return at }
  const oldStarts = starts(code), newStarts = starts(out)
  const lineOf = (lines, offset) => { let lo = 0, hi = lines.length - 1; while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (lines[mid] <= offset) lo = mid; else hi = mid - 1 } return lo }
  const at = (line, column) => {
    const offset = (oldStarts[line] ?? code.length) + column
    let lo = 0, hi = pieces.length - 1
    if (offset < pieces[0].start) return [lineOf(newStarts, offset), offset - newStarts[lineOf(newStarts, offset)]]
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (pieces[mid].start <= offset) lo = mid; else hi = mid - 1 }
    const piece = pieces[lo]
    const moved = piece.at + Math.min(offset - piece.start, piece.end - piece.start)
    const newLine = lineOf(newStarts, moved)
    return [newLine, moved - newStarts[newLine]]
  }
  return { code: out, at }
}

/** Where two parsed programs first differ, node for node (their places in the text aside): a path, or null. */
function difference(a, b, path = 'Program') {
  if (a === b) return null
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return a !== a && b !== b ? null : path
  if (a instanceof RegExp || b instanceof RegExp) return String(a) === String(b) ? null : path
  if (Array.isArray(a) !== Array.isArray(b)) return path
  const own = node => Object.keys(node).filter(key => key !== 'start' && key !== 'end' && key !== 'loc' && key !== 'range')
  const keys = own(a)
  if (keys.length !== own(b).length) return path + ' (' + keys + ' / ' + own(b) + ')'
  for (const key of keys) {
    const found = difference(a[key], b[key], path + '.' + key + (a.type ? '@' + a.start : ''))
    if (found) return found
  }
  return null
}

/** A source map's mappings once withoutBlanks moved the generated text: each segment goes where its place went. */
export function moveMappings(mappings, at) {
  const moved = []
  decode(mappings).forEach((segments, line) => {
    for (const segment of segments) {
      const [newLine, newColumn] = at(line, segment[0])
      ;(moved[newLine] ??= []).push([newColumn, ...segment.slice(1)])
    }
  })
  for (let i = 0; i < moved.length; i++) moved[i] = (moved[i] ?? []).sort((x, y) => x[0] - y[0])
  return encode(moved)
}

/** Names the blank pass in the chunk hashes: change it whenever withoutBlanks writes different bytes. */
export const BLANKS_PASS = 'slatebox-strip-blanks/2'

/**
 * stripBlanks(): the blanks between tokens go too (withoutBlanks), not only those that start a line (stripIndent, which
 * this replaces where it runs). The names, the pure annotations (so a host's bundler still shakes what it does not use)
 * and the legal notices stay; the program is proved the same at build time. Each map moves with the text, so a stack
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
    generateBundle(options, bundle) {
      if (process.env.SLATEBOX_KEEP_COMMENTS === '1') return
      for (const output of Object.values(bundle)) {
        if (output.type !== 'chunk') continue
        const lean = withoutBlanks(output.code, { module: options.format === 'es' })
        if (!lean) continue
        output.code = lean.code
        if (output.map) output.map.mappings = moveMappings(output.map.mappings, lean.at)
        const mapFile = bundle[output.fileName + '.map']
        if (mapFile?.type === 'asset') {
          const map = JSON.parse(String(mapFile.source))
          map.mappings = moveMappings(map.mappings, lean.at)
          mapFile.source = JSON.stringify(map)
        }
      }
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
