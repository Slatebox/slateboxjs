// A hashed file name follows its bytes: a build with the blank pass (scripts/vite-lean-build.mjs stripBlanks) and one
// without it share no hashed file name whose bytes differ. (An entry keeps its own fixed name, slateboxjs.mjs.)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { build } from 'vite'
import { stripBlanks } from '../../scripts/vite-lean-build.mjs'

const files = async (dir, blanks) => {
  const out = await build({
    root: dir, logLevel: 'silent', configFile: false,
    plugins: blanks ? [stripBlanks()] : [],
    build: { write: false, minify: false, lib: { entry: join(dir, 'main.js'), formats: ['es'], fileName: 'main' }, rollupOptions: { output: { chunkFileNames: '[name]-[hash].mjs' } } },
  })
  const chunks = (Array.isArray(out) ? out[0] : out).output.filter((o) => o.type === 'chunk' && !o.isEntry)
  return new Map(chunks.map((c) => [c.fileName, c.code]))
}

test('a build with the blank pass and one without share no hashed file name whose bytes differ', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'blanks-names-'))
  writeFileSync(join(dir, 'main.js'), 'export const load = () => import("./part.js")\nexport function twice ( x ) {\n  return x * 2\n}\n')
  writeFileSync(join(dir, 'part.js'), 'export const part = {\n  name :  "part" ,\n  size : 3\n}\n')
  const plain = await files(dir, false), lean = await files(dir, true)
  const part = [...lean.keys()].find((name) => name.startsWith('part-'))
  assert.ok(part, 'a hashed chunk')
  assert.notEqual(lean.get(part), [...plain].find(([name]) => name.startsWith('part-'))[1], 'the pass changed the chunk')
  for (const [name, code] of lean) if (plain.has(name)) assert.equal(code, plain.get(name), name)
})
