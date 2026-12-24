// Plain Node, no DOM shim: the built slateboxjs/operations entry must load and
// run where a server runs it. Run after `npm run build` with `npm run test:node`.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

const require = createRequire(import.meta.url)
const plan = {
  message: 'Done.',
  operations: [
    { kind: 'add_nodes', count: 1, shape: 'rectangle', text: 'New', ids: ['x1'] },
    { kind: 'connect_nodes', from: { ids: ['a'] }, to: { ids: ['x1'] } },
  ],
}
const stored = {
  options: { name: 'Demo' },
  nodes: [{ options: { id: 'a', text: 'Alpha', xPos: 0, yPos: 0, width: 100, height: 60 }, relationships: { associations: [] } }],
}

test('there is no DOM in this process', () => {
  assert.equal(typeof globalThis.document, 'undefined')
  assert.equal(typeof globalThis.window, 'undefined')
  assert.equal(typeof globalThis.SVGElement, 'undefined')
})

for (const [format, load] of [
  ['ES module', () => import('../../dist/operations.mjs')],
  ['CommonJS', async () => require('../../dist/operations.cjs')],
]) {
  test(`the ${format} build applies, validates, describes and summarises`, async () => {
    const operations = await load()
    const result = operations.applyPlanToJSON(stored, plan)
    assert.deepEqual(result.report.created, ['x1'])
    assert.deepEqual(result.report.connected, ['a->x1'])
    assert.equal(operations.validatePlan(plan).valid, true)
    const description = operations.describeOperations()
    assert.ok(description.shapes.includes('rectangle'))
    assert.equal(operations.SLATE_OPERATION_TOOL.name, 'applySlateOperations')
    assert.equal(operations.summarizeSlate(result.slate).connections[0].id, 'a->x1')
    // The read pages with a cursor, which must encode and decode without the DOM or Buffer.
    const first = operations.readSlate(result.slate, { limit: 1 })
    const next = operations.readSlate(result.slate, { limit: 1, cursor: first.nextCursor })
    assert.notEqual(next.nodes[0].id, first.nodes[0].id)
    assert.equal(operations.toSlateDocument(result.slate).options.isPublic, undefined)
  })
}

for (const [format, load, design] of [
  ['ES module', () => import('slateboxjs/operations'), () => import('slateboxjs/design')],
  ['CommonJS', async () => require('slateboxjs/operations'), async () => require('slateboxjs/design')],
]) {
  test(`a server's ${format} build has the words for every key, and pages, from the start`, async () => {
    const operations = await load()
    const described = operations.describeOperations()
    for (const table of ['noteKeys', 'connectorKeys', 'slateKeys']) {
      for (const [key, { description }] of Object.entries(described[table])) assert.ok(description?.length > 5, `${table}.${key} has words`)
    }
    const tool = operations.SLATE_OPERATION_TOOL.parameters
    assert.equal(tool, operations.SLATE_OPERATION_TOOL.parameters)
    const { page, design: part } = tool.properties.operations.items.properties.changes.properties
    assert.deepEqual([page.type, part.type], [['object', 'null'], ['object', 'null']])
    assert.ok(page.description && part.description)
    const made = operations.applyPlanToJSON(stored, { message: 'x', operations: [{ kind: 'update_nodes', target: { ids: ['a'] }, changes: { page: { unit: 'in', w: 4, h: 6 } } }] })
    assert.deepEqual([made.slate.nodes[0].options.width, made.slate.nodes[0].options.height], [384, 576])
    const { checkPage } = await design()
    assert.deepEqual(checkPage(made.slate, 'a').size, { w: 4, h: 6, unit: 'in', width: 384, height: 576 })
  })
}

test('a page\'s build takes the words and the design part when it asks for them', async () => {
  // In a process of its own: a server's build, loaded above, fills the same tables.
  const script = `
    import assert from 'node:assert/strict'
    const page = await import(${JSON.stringify(new URL('../../dist/operations.mjs', import.meta.url).href)})
    assert.equal(page.describeOperations().noteKeys.text.description, undefined)
    assert.deepEqual(page.describeOperations().noteKeys.page, { description: undefined })
    const { describeKeys } = await import(${JSON.stringify(new URL('../../dist/operations-words.mjs', import.meta.url).href)})
    describeKeys(page)
    assert.equal(page.describeOperations().noteKeys.text.description, "The note's text.")
    const full = await import(${JSON.stringify(new URL('../../dist/operations-full.mjs', import.meta.url).href)})
    assert.equal(full.NODE_KEYS, page.NODE_KEYS)
    assert.ok(page.SLATE_OPERATION_TOOL.parameters.properties.operations.items.properties.changes.properties.design.description)
  `
  const { spawnSync } = await import('node:child_process')
  const run = spawnSync(process.execPath, ['--input-type=module', '--eval', script], { encoding: 'utf8' })
  assert.equal(run.status, 0, run.stderr)
})

for (const [format, load, design] of [
  ['ES module', () => import('slateboxjs/design/content'), () => import('slateboxjs/design')],
  ['CommonJS', async () => require('slateboxjs/design/content'), async () => require('slateboxjs/design')],
]) {
  test(`a server's ${format} build lays out words and fits a picture to a frame, with fonts of its own`, async () => {
    const { layWords, wordsChange, coverCrop, smallestWords } = await load(), { checkPage, freshTextSet } = await design()
    const measure = (line, _options, size) => line.length * size * 0.5
    const page = { id: 'p', width: 1080, height: 1080, page: { v: 1, unit: 'px', w: 1080, h: 1080 } }
    const words = { id: 'w', pageId: 'p', xPos: 0, yPos: 0, width: 400, height: 100, text: 'Fresh bread every morning', fontSize: 60, textFit: 'shrink' }
    const change = wordsChange(words, measure, smallestWords(page.page))
    assert.deepEqual(freshTextSet({ ...words, ...change }), change.textSet)
    assert.equal(layWords(words, measure).size, change.textSet.size)
    assert.equal(checkPage({ nodes: [{ options: page }, { options: { ...words, ...change } }] }, 'p').issues.some(({ code }) => code === 'words_too_long'), false)
    assert.deepEqual(coverCrop({ width: 2000, height: 1000 }, { width: 500, height: 500 }), { x: 0.25, y: 0, w: 0.5, h: 1 })
  })
}

test('a server takes the pictures and words of a design without the slate', async () => {
  const { readFileSync } = await import('node:fs')
  const from = name => [...readFileSync(new URL(`../../dist/${name}`, import.meta.url), 'utf8').matchAll(/(?:from|import)\s*["']\.\/([^"']+)["']/g)].map(match => match[1])
  const seen = new Set(), look = name => { if (!seen.has(name)) { seen.add(name); from(name).forEach(look) } }
  look('design-content.mjs')
  assert.equal(seen.has('slateboxjs.mjs'), false, [...seen].join(', '))
})
