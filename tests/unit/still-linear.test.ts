// A sliced still costs one load, not one load per slice. renderStill's slices (StillOptions.slice) each ran a whole
// loadJSON: each ended with passes over every note made so far (frames behind, lines under the notes, view culling, an
// undo baseline), and every line drawn put the lines group back in its place by a pass over every note. A 2,000-note
// slate in slices of 24 made ~170 slices and ~2,000 lines: the square of its size. Now the slices are pieces of one
// load (loadJSON's `partial`), the settling is done once (Slate.settleLoad), a still takes no undo history at all (it
// is read-only), the slices after the notes only draw lines (a note is placed once), and a load puts the lines group
// in its place once, as it ends.
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import '../../src/vendor/svg-connectable/svg.connectable.js'
import '../../src/core/mainParts'
import { Slate } from '../../src/core/Slate'
import { Node } from '../../src/core/Node'
import { UndoRedo } from '../../src/core/UndoRedo'
import { createStillRenderer, stillSlices } from '../../src/boards/still'

const proto = (window as any).Element.prototype
const hadBBox = Object.prototype.hasOwnProperty.call(proto, 'getBBox')
const realBBox = proto.getBBox
beforeEach(() => {
  vi.spyOn(console, 'log').mockImplementation(() => {})
  vi.spyOn(console, 'warn').mockImplementation(() => {})
  vi.spyOn(console, 'error').mockImplementation(() => {})
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 })
})
// The spies this file adds, taken off after each test (restoreAllMocks would also undo the setup file's ResizeObserver).
const spies: Array<{ mockRestore(): void }> = []
const spy = <T extends { mockRestore(): void }>(s: T): T => (spies.push(s), s)
afterEach(() => {
  while (spies.length) spies.pop()!.mockRestore()
  document.body.innerHTML = ''
})
afterAll(() => {
  if (hadBBox) proto.getBBox = realBBox
  else delete proto.getBBox
})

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

/** `count` notes in a grid, each linked to the next one (so most lines cross a slice). */
function bigSlate(count: number) {
  const nodes: any[] = Array.from({ length: count }, (_, i) => ({
    options: { id: 'n' + i, text: 'Note ' + i, shape: 'rectangle', vectorPath: 'rectangle', xPos: (i % 40) * 220, yPos: Math.floor(i / 40) * 140, width: 180, height: 100 },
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

/** Count the work a still does: undo snapshots, whole-slate passes, notes placed. */
function countWork() {
  return {
    snapshot: spy(vi.spyOn(Slate.prototype, 'snapshot')),
    takeSnapshot: spy(vi.spyOn(UndoRedo.prototype as any, 'takeSnapshot')),
    snap: spy(vi.spyOn(UndoRedo.prototype, 'snap')),
    clearHistory: spy(vi.spyOn(UndoRedo.prototype, 'clear')),
    linesPass: spy(vi.spyOn(Slate.prototype, 'keepLinesUnderNotes')),
    framesPass: spy(vi.spyOn(Slate.prototype, 'keepFramesBehind')),
    settle: spy(vi.spyOn(Slate.prototype, 'settleLoad')),
    load: spy(vi.spyOn(Slate.prototype, 'loadJSON')),
    place: spy(vi.spyOn(Node.prototype, 'position')),
  }
}

describe('a sliced still does O(n) work', () => {
  it('2,000 notes in slices of 24: no undo snapshot, one settling pass, each note placed once, and it yields', async () => {
    const count = 2000
    const json = bigSlate(count)
    const slices = stillSlices(json, 24)
    expect(slices.length).toBe(Math.ceil(count / 24) + Math.ceil((count - 1) / 24))
    const yieldTo = vi.fn(() => Promise.resolve())
    const work = countWork()
    const still = await renderStill(host(), json, { slice: 24, yieldTo })
    try {
      // Everything is drawn.
      expect(still.slate.nodes.allNodes).toHaveLength(count)
      expect(lineCount(still.slate)).toBe(count - 1)
      // A still keeps no undo history: not one snapshot, not one baseline asked for, not one history cleared.
      expect(work.snapshot).toHaveBeenCalledTimes(0)
      expect(work.takeSnapshot).toHaveBeenCalledTimes(0)
      expect(work.snap).toHaveBeenCalledTimes(0)
      expect(work.clearHistory).toHaveBeenCalledTimes(0)
      // Every slice is a piece of one load, settled once at the end.
      expect(work.load).toHaveBeenCalledTimes(slices.length)
      for (const call of work.load.mock.calls) expect(call[4]).toMatchObject({ partial: true, history: false })
      expect(work.settle).toHaveBeenCalledTimes(1)
      expect(work.settle).toHaveBeenCalledWith({ history: false })
      // The whole-slate passes do not grow with the slices or the lines (each was once per slice, the lines one also
      // once per line drawn: ~2,170 passes over up to 2,000 notes).
      expect(work.framesPass.mock.calls.length).toBeLessThanOrEqual(1)
      expect(work.linesPass.mock.calls.length).toBeLessThanOrEqual(2)
      // A note is placed once: the line slices leave the notes the note slices made where they are.
      expect(work.place).toHaveBeenCalledTimes(count)
      // And the page gets the main thread back between every two slices.
      expect(yieldTo.mock.calls.length).toBeGreaterThanOrEqual(slices.length - 1)
    } finally {
      still.destroy()
    }
  }, 120_000)

  it('the work per note does not grow with the slate (a slate four times larger costs about four times the passes)', async () => {
    const counts: Record<number, number> = {}
    for (const count of [200, 800]) {
      const work = countWork()
      const still = await renderStill(host(), bigSlate(count), { slice: 24, yieldTo: () => Promise.resolve() })
      counts[count] = work.linesPass.mock.calls.length + work.framesPass.mock.calls.length + work.snap.mock.calls.length + work.place.mock.calls.length
      still.destroy()
      for (const s of Object.values(work)) s.mockRestore()
    }
    expect(counts[800]).toBeLessThanOrEqual(counts[200] * 4 + 4)
  }, 120_000)

  it('a frame saved last is still put behind the notes it holds, and the lines sit just above it, once settled', async () => {
    const json = bigSlate(60)
    json.nodes.push({
      options: { id: 'frame', text: '', shape: 'rectangle', vectorPath: 'rectangle', xPos: -50, yPos: -50, width: 9000, height: 400 } as any,
      relationships: { associations: [] },
    })
    const still = await renderStill(host(), json, { slice: 12, yieldTo: () => Promise.resolve() })
    try {
      const notes = still.slate.nodes.allNodes
      expect(notes[0].options.id).toBe('frame')
      const root: Element = still.slate.canvas.node
      const kids = Array.from(root.children)
      const at = (el: Element) => kids.indexOf(el)
      const lines = at(still.slate.linesContainer.node)
      expect(lines).toBeGreaterThan(at(notes[0].svgGroup.node))
      expect(lines).toBeLessThan(at(notes[1].svgGroup.node))
    } finally {
      still.destroy()
    }
  })

  it('a canvas from before settleLoad (an older engine) still draws a sliced still, one load per slice', async () => {
    class OlderSlate extends Slate {}
    ;(OlderSlate.prototype as any).settleLoad = undefined
    const older = createStillRenderer({ ...modules, Slate: async () => OlderSlate as any })
    const load = spy(vi.spyOn(Slate.prototype, 'loadJSON'))
    const still = await older.renderStill(host(), bigSlate(50), { slice: 10, yieldTo: () => Promise.resolve() })
    try {
      expect(load.mock.calls.every(call => call.length === 3)).toBe(true)
      expect(still.slate.nodes.allNodes).toHaveLength(50)
      expect(lineCount(still.slate)).toBe(49)
    } finally {
      still.destroy()
    }
  })
})

describe('a whole load puts the lines in their place once', () => {
  it('loadJSON of 300 linked notes runs the lines pass a constant number of times, not once per line', async () => {
    const el = host()
    const slate = new Slate(el, { showUndoRedo: false, panZoom: { enabled: false } } as any)
    const linesPass = spy(vi.spyOn(Slate.prototype, 'keepLinesUnderNotes'))
    try {
      await slate.loadJSON(bigSlate(300) as any, false, true)
      expect(lineCount(slate)).toBe(299)
      expect(linesPass.mock.calls.length).toBeLessThanOrEqual(3)
    } finally {
      slate.destroy()
    }
  })

  it('an editable slate still takes its undo baseline on loadJSON (only a still skips it)', async () => {
    const el = host()
    const slate = new Slate(el, { panZoom: { enabled: false } } as any)
    const snap = spy(vi.spyOn(UndoRedo.prototype, 'snap'))
    try {
      await slate.loadJSON(bigSlate(5) as any, false, true)
      expect(snap).toHaveBeenCalledWith(true)
    } finally {
      slate.destroy()
    }
  })
})
