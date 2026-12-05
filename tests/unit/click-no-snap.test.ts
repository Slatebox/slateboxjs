import { describe, expect, it, vi } from 'vitest'
import { Node } from '../../src/core/Node'

// A click on a note is a drag that never travels. With snap to grid on, the drop used to snap the note's
// final position even then: a note that was not on the grid (a library copy's title, at y 86 on a 20 grid)
// jumped on a click, the jump counted as a move, and the click made an undo step and a save. A click never
// moves a note; a drag of a pixel or more still snaps.
describe('a click on a note that is not on the grid', () => {
  const pointer = (x: number, y: number) => ({ detail: { event: { clientX: x, clientY: y } } })

  /** A note at (x, y) wired with makeDraggable's own handlers, on a slate with a 20 grid that snaps. */
  function note(x: number, y: number, extra: { snapToObjects?: boolean; zoom?: number } = {}) {
    const handlers: Record<string, (e: any) => void> = {}
    const svgGroup = {
      draggable: vi.fn(),
      on: (name: string, fn: (e: any) => void) => { handlers[name] = fn },
      transform: () => ({ translateX: x, translateY: y }),
    }
    const broadcast = vi.fn()
    const slate: any = {
      grid: { snapPoint: (px: number, py: number) => ({ x: Math.round(px / 20) * 20, y: Math.round(py / 20) * 20 }) },
      options: { viewPort: { snapToObjects: !!extra.snapToObjects } },
      nodes: { allNodes: [] as any[] },
      getZoom: () => extra.zoom ?? 1,
      getSelectedNodes: () => [self],
      selectNodes: vi.fn(),
      governanceOf: () => null,
      clientToWorld: (p: any) => p,
      offerFreeMove: vi.fn(),
      offerFreeDrop: vi.fn(() => null),
      keepFramesBehind: vi.fn(),
      broadcast,
    }
    const self: any = Object.create(Node.prototype)
    Object.assign(self, {
      id: 'rm-title-name',
      options: { id: 'rm-title-name', x, y, width: 200, height: 40 },
      slate,
      svgGroup,
      _groupDragSiblings: [],
      preDragPosition: null,
      _dragStartPointer: null,
    })
    self.toFront = vi.fn()
    self.hideNodeCog = vi.fn()
    self.hideHandlesForDrag = vi.fn()
    self.applyPositionAndRotation = vi.fn()
    self.settleAfterDrag = vi.fn()
    ;(Node.prototype as any).makeDraggable.call(self)
    const press = (px: number, py: number) => handlers['dragstart.node'](pointer(px, py))
    const move = (px: number, py: number) => handlers['dragmove.node']({ ...pointer(px, py), preventDefault: vi.fn() })
    const release = (px: number, py: number) => handlers['dragend.node'](pointer(px, py))
    const moves = () => broadcast.mock.calls.filter(([name]) => name === 'onNodesMove')
    return { self, press, move, release, moves }
  }

  it('stays exactly where it was: no snap, no move event (so no undo step and no save)', () => {
    const { self, press, release, moves } = note(113, 86)
    press(400, 300)
    release(400, 300)
    expect(self.options).toMatchObject({ x: 113, y: 86 })
    expect(moves()).toHaveLength(0)
  })

  it('a stray dragmove inside the click slop does not snap it either', () => {
    const { self, press, move, release, moves } = note(113, 86)
    press(400, 300)
    move(400.4, 299.7)
    expect(self.options).toMatchObject({ x: 113, y: 86 })
    release(400.3, 300.2)
    expect(self.options).toMatchObject({ x: 113, y: 86 })
    expect(moves()).toHaveLength(0)
  })

  it('does not snap to its neighbors on a click', () => {
    const { self, press, release, moves } = note(113, 86, { snapToObjects: true })
    self.slate.nodes.allNodes.push({ options: { x: 110, y: 80, width: 200, height: 40 } })
    press(400, 300)
    release(400, 300)
    expect(self.options).toMatchObject({ x: 113, y: 86 })
    expect(moves()).toHaveLength(0)
  })

  it('a group click leaves every selected note where it was', () => {
    const { self, press, release, moves } = note(113, 86)
    const other: any = { options: { x: 37, y: 251 }, applyPositionAndRotation: vi.fn() }
    self.slate.getSelectedNodes = () => [self, other]
    press(400, 300)
    release(400, 300)
    expect(self.options).toMatchObject({ x: 113, y: 86 })
    expect(other.options).toEqual({ x: 37, y: 251 })
    expect(moves()).toHaveLength(0)
  })

  it('a drag of a pixel or more still snaps to the grid, and the move is reported', () => {
    const { self, press, move, release, moves } = note(113, 86)
    press(400, 300)
    move(401, 300)
    expect(self.options).toMatchObject({ x: 120, y: 80 })
    release(401, 301)
    expect(self.options).toMatchObject({ x: 120, y: 80 })
    expect(moves()).toHaveLength(1)
  })

  it('the slop is in world units: at 4x zoom a 1px pointer move is a click', () => {
    const { self, press, release, moves } = note(113, 86, { zoom: 4 })
    press(400, 300)
    release(401, 299)
    expect(self.options).toMatchObject({ x: 113, y: 86 })
    expect(moves()).toHaveLength(0)
  })
})
