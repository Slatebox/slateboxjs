// The 3D view's copy of the artwork reader (scripts/vite-lean-build.mjs withoutReasons): it takes and refuses the same
// drawings, without the sentences that say why.
import { readFileSync } from 'node:fs'
import { transformSync } from 'esbuild'
import test from 'node:test'
import assert from 'node:assert/strict'
import { withoutReasons } from '../../scripts/vite-lean-build.mjs'

test('withoutReasons leaves every refusal and all it is given beside its sentence', () => {
  const { code } = transformSync(readFileSync(new URL('../../src/operations/artwork-sanitize.ts', import.meta.url), 'utf8'), { loader: 'ts', format: 'esm' })
  const lean = withoutReasons(code), all = code.match(/\brefuse\(/g).length
  assert.equal(lean.match(/\brefuse\(""/g).length, all)
  assert.ok(lean.includes('refuse("", parts[0])'))
  assert.ok(lean.length < code.length - 2000)
  // Nothing else is changed: with every line that refuses cut there, the two are one text.
  const bare = text => text.replace(/\brefuse\(.*$/gm, 'refuse')
  assert.equal(bare(lean), bare(code))
})
