// renderStill's slices (StillOptions.slice): a page that draws many slate cards (the app's library and My slates) drew
// each card's notes in one go, one long task per large slate. Sliced, the notes load a slice at a time and the page gets
// the main thread back between slices, between boards and before the picture is measured. Every note is made before
// any line, so a line between two slices still finds both ends.
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import '../../src/vendor/svg-connectable/svg.connectable.js'
import '../../src/core/mainParts'
import { Slate } from '../../src/core/Slate'
import { componentSlate, createStillRenderer, stillSlices, yieldToPage } from '../../src/boards/still'
import { catalogPreset } from '../../src/workshops/catalog'
import { catalogSamples } from '../../src/workshops/samples'
import { validateWorkshop } from '../../src/workshops/model'
import '../../src/workshops/behaviour'

const proto = (window as any).Element.prototype
const hadBBox = Object.prototype.hasOwnProperty.call(proto, 'getBBox')
const realBBox = proto.getBBox
beforeEach(() => {
  vi.spyOn(console, 'log').mockImplementation(() => {})
  vi.spyOn(console, 'warn').mockImplementation(() => {})
  vi.spyOn(console, 'error').mockImplementation(() => {})
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 })
})
afterAll(() => {
  if (hadBBox) proto.getBBox = realBBox
  else delete proto.getBBox
})
afterEach(() => { document.body.innerHTML = '' })

const modules = {
  model: () => import('../../src/workshops/model'),
  boards: () => import('../../src/boards'),
  nest: () => import('../../src/boards/nest'),
  grid: () => import('../../src/boards/grid'),
  axis: () => import('../../src/boards/axis'),
  behaviour: () => import('../../src/workshops/behaviour'),
  Slate: async () => Slate,
}
const { renderStill } = createStillRenderer(modules)

/** A large slate: `count` notes in a grid, each linked to the next one (so most lines cross a slice). */
function bigSlate(count: number) {
  const nodes = Array.from({ length: count }, (_, i) => ({
    options: { id: 'n' + i, text: 'Note ' + i, shape: 'rectangle', vectorPath: 'rectangle', xPos: (i % 10) * 220, yPos: Math.floor(i / 10) * 140, width: 180, height: 100 },
    relationships: { associations: i + 1 < count ? [{ id: 'l' + i, parentId: 'n' + i, childId: 'n' + (i + 1), lineColor: '#333', lineWidth: 2 }] : [] },
  }))
  return { _id: 's', shareId: 's', options: { name: 'Big' }, nodes }
}

function host() {
  const el = document.createElement('div')
  Object.defineProperty(el, 'clientWidth', { value: 640 })
  Object.defineProperty(el, 'clientHeight', { value: 360 })
  document.body.appendChild(el)
  return el
}

const lineCount = (slate: any) => slate.nodes.allNodes.reduce((sum: number, node: any) => sum + (node.relationships?.associations?.length ?? 0), 0)

describe('stillSlices', () => {
  it('one piece when the slate is small or slicing is off (as before: no creative, no boards)', () => {
    const json = { ...bigSlate(5), creative: { model: {} }, boards: {} }
    for (const size of [0, 5, 24]) {
      const [only, ...rest] = stillSlices(json, size)
      expect(rest).toEqual([])
      expect(only.nodes).toBe(json.nodes)
      expect(only.options).toBe(json.options)
      expect('creative' in only || 'boards' in only).toBe(false)
    }
  })

  it('every note before any line; options only in the first slice; no slice over its size', () => {
    const json = bigSlate(50)
    const slices = stillSlices(json, 12)
    expect(slices.every(s => s.nodes.length <= 12)).toBe(true)
    expect(slices.filter(s => 'options' in s)).toEqual([slices[0]])
    const firstLine = slices.findIndex(s => s.nodes.some((n: any) => n.relationships?.associations?.length))
    const made = new Set(slices.slice(0, firstLine).flatMap(s => s.nodes.map((n: any) => n.options.id)))
    expect(made.size).toBe(50)
    const lines = slices.slice(firstLine).flatMap(s => s.nodes.flatMap((n: any) => n.relationships.associations.map((a: any) => a.id)))
    expect(lines.sort()).toEqual(json.nodes.flatMap(n => n.relationships.associations.map(a => a.id)).sort())
    // The slate handed in is left as it was.
    expect(json.nodes[0].relationships.associations).toHaveLength(1)
  })
})

describe('renderStill with slice', () => {
  it('a large still gives the page back at least once, and draws every note and every line', async () => {
    const yieldTo = vi.fn(() => Promise.resolve())
    const still = await renderStill(host(), bigSlate(120), { slice: 24, yieldTo })
    try {
      expect(yieldTo.mock.calls.length).toBeGreaterThanOrEqual(1)
      expect(still.slate.nodes.allNodes).toHaveLength(120)
      expect(lineCount(still.slate)).toBe(119)
    } finally {
      still.destroy()
    }
  })

  it('the default way back is a real task: a timer set before the still runs before it is done', async () => {
    let timerRan = false
    let timerBeforeDone = false
    setTimeout(() => { timerRan = true }, 0)
    const pending = renderStill(host(), bigSlate(60), { slice: 20 }).then(still => { timerBeforeDone = timerRan; return still })
    const still = await pending
    try {
      expect(timerBeforeDone).toBe(true)
      expect(still.slate.nodes.allNodes).toHaveLength(60)
    } finally {
      still.destroy()
    }
  })

  it('unsliced, a still loads in one piece and never yields (the default is unchanged)', async () => {
    const yieldTo = vi.fn(() => Promise.resolve())
    const load = vi.spyOn(Slate.prototype, 'loadJSON')
    const still = await renderStill(host(), bigSlate(60), { yieldTo })
    try {
      expect(yieldTo).not.toHaveBeenCalled()
      expect(load).toHaveBeenCalledTimes(1)
      expect(lineCount(still.slate)).toBe(59)
    } finally {
      load.mockRestore()
      still.destroy()
    }
  })

  it('a board is drawn after a yield too', async () => {
    const board = validateWorkshop(catalogPreset('pros-cons', undefined, catalogSamples) as any)
    const yieldTo = vi.fn(() => Promise.resolve())
    const still = await renderStill(host(), componentSlate(board), { slice: 24, yieldTo })
    try {
      expect(still.boards).toHaveLength(1)
      expect(yieldTo.mock.calls.length).toBeGreaterThanOrEqual(2)
    } finally {
      still.destroy()
    }
  })

  it('yieldToPage uses scheduler.yield when the browser has it', async () => {
    const yielded = vi.fn(() => Promise.resolve())
    ;(globalThis as any).scheduler = { yield: yielded }
    try {
      await yieldToPage()
      expect(yielded).toHaveBeenCalledTimes(1)
    } finally {
      delete (globalThis as any).scheduler
    }
  })
})
