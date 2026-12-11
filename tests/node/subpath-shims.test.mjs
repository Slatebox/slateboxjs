// Every package subpath an app can require must also resolve the legacy way (a file at the package root, e.g.
// boards/nest.js), because Meteor's server bundle resolves "slateboxjs/<subpath>" through those files, not through
// package.json "exports". Round 2 added ./boards/axis to exports without boards/axis.js, and the app's server failed to
// boot ("Cannot find module 'slateboxjs/boards/axis'", 2026-12-04). This holds every require entry to a matching shim.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../../', import.meta.url))
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))

const shimFor = (sub) => {
  const rel = sub.replace(/^\.\//, '')
  for (const candidate of [`${rel}.js`, join(rel, 'index.js')]) if (existsSync(join(root, candidate))) return candidate
  return null
}

test('every exports subpath with a require target has a root shim that requires that same file, and it is published', () => {
  const missing = []
  for (const [sub, target] of Object.entries(pkg.exports || {})) {
    if (sub === '.' || sub.includes('*') || sub.endsWith('.css') || sub === './package.json') continue
    const cjs = typeof target === 'object' ? target.require : null
    if (!cjs) continue
    const shim = shimFor(sub)
    if (!shim) { missing.push(`${sub} -> ${cjs} (no ${sub.replace(/^\.\//, '')}.js)`); continue }
    const text = readFileSync(join(root, shim), 'utf8')
    const required = text.match(/require\(['"]([^'"]+)['"]\)/)?.[1]
    assert.ok(required, `${shim} requires a file`)
    const resolved = join(root, shim, '..', required)
    assert.equal(resolved, join(root, cjs), `${shim} requires ${cjs}`)
    const top = shim.split('/')[0]
    assert.ok((pkg.files || []).includes(top) || (pkg.files || []).includes(shim), `${top} is in package.json files`)
  }
  assert.deepEqual(missing, [], 'add a shim for each')
})

test('the boards/axis shim loads under require', () => {
  const require = createRequire(join(root, 'package.json'))
  if (!existsSync(join(root, 'dist', 'boards-axis.cjs'))) return
  // The shim is a directory (boards/axis/index.js beside a package.json naming the ES file as "module"), resolved as
  // Meteor's server resolves it: the directory, then its package.json "main".
  assert.equal(typeof require(join(root, 'boards', 'axis')), 'object')
  assert.equal(require(join(root, 'boards', 'axis')), require(join(root, 'dist', 'boards-axis.cjs')))
})

test('every shim resolves, under require, to the same module the exports map names', () => {
  const require = createRequire(join(root, 'package.json'))
  for (const [sub, target] of Object.entries(pkg.exports || {})) {
    if (sub === '.' || typeof target !== 'object' || !target.require || !existsSync(join(root, target.require))) continue
    assert.equal(require(join(root, sub)), require(join(root, target.require)), sub)
  }
})
