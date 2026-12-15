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
