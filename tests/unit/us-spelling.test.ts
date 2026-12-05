// US spelling in every sentence the engine shows, seeds or describes (owner rule 2026-11-24: American
// spelling everywhere): catalog captions, sample boards, rule sentences, operation key descriptions
// (the app's agent contract is written from them) and error messages. A cheap guard: it reads the
// string literals under src/ and fails on a British spelling in any literal with a space in it, or
// in a template's text. Single-word literals are keys and search synonyms ('prioritise' beside
// 'prioritize' so either finds the board; the stored `behaviour` field), so they are left alone;
// comments and identifiers are code, not copy.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = join(__dirname, '..', '..')

const FORBIDDEN = [
  'colour(s|ed|ing|ful)?', 'behaviours?', 'behavioural', 'favour(s|ed|ite|ites|able)?',
  'honour(s|ed|ing)?', 'neighbour(s|ing|hood)?', 'flavours?', 'humour', 'labour', 'licences?', 'cent(re|res|red|ring)',
  'catalogues?', 'catalogued', 'programmes?', 'grey(s|ed|ish|scale)?', 'judgements?', 'whilst', 'amongst',
  'travell(ed|ing|er|ers)', 'modell(ed|ing)', 'labell(ed|ing)', 'analys(e|ed|es|ing)',
  '(organ|priorit|visual|recogn|summar|minim|maxim|normal|custom|optim|personal|categor|standard|util|apolog|special|author|initial|final|memor|synchron|capital)is(e|ed|es|ing|ation|ations)',
  'realis(e|ed|es|ing)', 'emphasis(e|ed|es|ing)',
]
const WORD = new RegExp(`(?<![A-Za-z0-9_$/-])(?:${FORBIDDEN.join('|')})(?![A-Za-z0-9_$])`, 'gi')

// Words that stay: proper names and quoted third-party text (none in src/ today).
const ALLOW: { file: RegExp; word: RegExp; why: string }[] = []

const SKIP = /(^src\/vendor\/|\.d\.ts$)/

/** The string literals of TypeScript source as [offset, text, isTemplate]: never comments or regular expressions. */
export function literals(src: string): [number, string, boolean][] {
  const out: [number, string, boolean][] = []
  const stack: string[] = []
  let i = 0
  let prev = ''
  const n = src.length
  while (i < n) {
    const c = src[i]
    if (stack.at(-1) === 'tpl') {
      let j = i
      while (j < n && src[j] !== '`' && !(src[j] === '$' && src[j + 1] === '{')) j += src[j] === '\\' ? 2 : 1
      out.push([i, src.slice(i, j), true])
      if (src[j] === '`') { stack.pop(); i = j + 1; prev = 'a' } else { stack.push('expr'); i = j + 2; prev = '(' }
      continue
    }
    if (c === '}' && stack.at(-1) === 'expr') { stack.pop(); i++; continue }
    if (c === '{' && (stack.at(-1) === 'expr' || stack.at(-1) === 'brace')) { stack.push('brace'); i++; prev = '{'; continue }
    if (c === '}' && stack.at(-1) === 'brace') { stack.pop(); i++; prev = '}'; continue }
    if (src.startsWith('//', i)) { const j = src.indexOf('\n', i); i = j < 0 ? n : j; continue }
    if (src.startsWith('/*', i)) { const j = src.indexOf('*/', i + 2); i = j < 0 ? n : j + 2; continue }
    if (c === '"' || c === "'") {
      let j = i + 1
      while (j < n && src[j] !== c && src[j] !== '\n') j += src[j] === '\\' ? 2 : 1
      out.push([i + 1, src.slice(i + 1, j), false]); i = j + 1; prev = 'a'; continue
    }
    if (c === '`') { stack.push('tpl'); i++; continue }
    if (c === '/' && (prev === '' || '(,=:[!&|?{};+-*%<>~^'.includes(prev))) {
      let j = i + 1
      let inClass = false
      while (j < n && src[j] !== '\n') {
        if (src[j] === '\\') { j += 2; continue }
        if (src[j] === '[') inClass = true
        else if (src[j] === ']') inClass = false
        else if (src[j] === '/' && !inClass) break
        j++
      }
      i = j + 1; prev = 'a'; continue
    }
    if (/[A-Za-z0-9_$]/.test(c)) {
      const m = /[A-Za-z0-9_$]+/y
      m.lastIndex = i
      const w = m.exec(src)![0]
      prev = ['return', 'typeof', 'case', 'in', 'of', 'delete', 'void', 'throw', 'new', 'yield', 'await'].includes(w) ? '(' : 'a'
      i += w.length; continue
    }
    if (!/\s/.test(c)) prev = c
    i++
  }
  return out
}

export function britishIn(src: string, file = ''): { line: number; word: string; text: string }[] {
  const found: { line: number; word: string; text: string }[] = []
  for (const [at, text, template] of literals(src)) {
    if (!template && !/\s/.test(text.trim())) continue
    for (const m of text.matchAll(WORD)) {
      if (ALLOW.some(a => a.file.test(file) && a.word.test(m[0]))) continue
      found.push({ line: src.slice(0, at + m.index!).split('\n').length, word: m[0], text: text.slice(Math.max(0, m.index! - 40), m.index! + 40) })
    }
  }
  return found
}

const walk = (dir: string): string[] => readdirSync(dir).flatMap(name => {
  const path = join(dir, name)
  return statSync(path).isDirectory() ? walk(path) : [path]
})

describe('US spelling', () => {
  it('reads sentences, not keys, synonyms, identifiers, comments or patterns', () => {
    const src = [
      "const colour = pick('colour') // a colour in a comment",
      "const words = ['prioritise', 'prioritize']",
      'const re = /\\b(colour|centre)\\b/i',
      "say('Pick a colour for the centre note')",
      'say(`Organise ${n} notes`)',
    ].join('\n')
    expect(britishIn(src).map(f => [f.line, f.word])).toEqual([[4, 'colour'], [4, 'centre'], [5, 'Organise']])
  })

  it('every sentence under src/ uses US spelling', () => {
    const files = walk(join(root, 'src')).map(path => relative(root, path)).filter(f => /\.(ts|tsx|js|mjs)$/.test(f) && !SKIP.test(f))
    expect(files.length).toBeGreaterThan(100)
    const problems = files.flatMap(file => britishIn(readFileSync(join(root, file), 'utf8'), file).map(f => `${file}:${f.line} "${f.word}" in …${f.text}…`))
    expect(problems, 'US spelling (color, center, license, behavior, prioritize, gray ...)').toEqual([])
  })
})
