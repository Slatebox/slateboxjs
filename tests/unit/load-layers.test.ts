// A big slate's load puts the layers right once, not once a note (course-perf 2026-12-07: the AI course, 1,072 notes and
// its boards, took 9-11 s to load at 4x CPU; two passes over every note ran once a note or once a board column):
//   - a note drawn during a document load leaves the line layer to the load, which settles it as it ends
//     (Node.finishCreate, Serialization.ts): Node.test.ts 'the line layer during a document load';
//   - a board sends its columns back and puts the slate's frames and lines right once for the board, not once a column
//     (workshops/native.ts draw), with the same order as a column sent back alone (Node.toBack(false)).
import { describe, expect, it } from 'vitest'
import { attachWorkshop, validateWorkshop } from '../../src/workshops/model'
import { kitFor } from '../../src/boards'
import { launchPlanSample } from '../../src/workshops/rules'
import '../../src/workshops/behaviour'

const SVG_NS = 'http://www.w3.org/2000/svg'

/** A slate with what a board asks of it, and the frame and line passes counted (as golive-drag's recordingSlate). */
function countingSlate() {
  const root = document.createElementNS(SVG_NS, 'svg')
  document.body.appendChild(root)
  const notes = new Map<string, any>()
  const passes = { frames: 0, lines: 0, toBack: 0 }
  const slate: any = {
    policy: null,
    canvas: { node: root },
    announce: () => {},
    nodes: {
      add(options: any) {
        const g = document.createElementNS(SVG_NS, 'g')
        g.setAttribute('data-node-id', options.id)
        root.appendChild(g)
        const node: any = {
          id: options.id, options: { ...options }, ready: Promise.resolve(),
          position(x: number, y: number) { node.options.x = x; node.options.y = y },
          setText(text: string) { node.options.text = text }, setShape() {}, setSize() {},
          svgGroup: { node: g, front() { root.appendChild(g) }, back() { root.insertBefore(g, root.firstChild) } },
          // Node.toBack(false): the note to the back, then the slate's frames and lines put right
          toBack() { passes.toBack += 1; node.svgGroup.back(); slate.keepFramesBehind({ list: false }); slate.keepLinesUnderNotes() },
        }
        notes.set(options.id, node)
        return node
      },
      one: (id: string) => notes.get(id),
      remove: (id: string) => { notes.get(id)?.svgGroup.node.remove(); notes.delete(id) },
      get allNodes() { return [...notes.values()] },
    },
    keepFramesBehind() { passes.frames += 1; return false },
    keepLinesUnderNotes() { passes.lines += 1 },
    setDragPolicy(policy: any) { slate.policy = policy; return () => undefined },
    withPolicyAuthority: (fn: () => void) => fn(),
  }
  return { slate, root, notes, passes }
}

describe('a board sends its columns back once a board', () => {
  it('a launch plan: its columns at the back of the canvas, the frames and lines put right once, not once a column', async () => {
    const plan = validateWorkshop(launchPlanSample('2026-11-21'))
    const { slate, root, passes } = countingSlate()
    const attached = attachWorkshop(slate, plan, { kit: kitFor(plan.kind), origin: { x: 0, y: 0 }, layout: { width: 1200 } })
    await attached.whenDrawn()
    const columns = [...root.querySelectorAll('g[data-node-id^="column-"]')].filter((g) => !/^column-q-/.test(g.getAttribute('data-node-id') || ''))
    expect(columns.length).toBeGreaterThan(1)
    // every column before every other note of the board
    const kids = [...root.children].filter((g) => g.hasAttribute('data-node-id'))
    const lastColumn = Math.max(...columns.map((g) => kids.indexOf(g)))
    const others = kids.filter((g) => !columns.includes(g))
    expect(others.every((g) => kids.indexOf(g) > lastColumn)).toBe(true)
    expect(passes.frames).toBe(1)
    expect(passes.lines).toBe(1)
    attached.destroy()
  })
})
