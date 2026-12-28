// Round 2's rank, tree and pipeline on a live slate (native.ts): the drag a learner makes, the keys it keeps, and the
// truth never handed back to be saved.
import { describe, expect, it } from 'vitest'
import { attachWorkshop, studioBoard, validateWorkshop, workshopNodeIds, type Workshop, type WorkshopChangeEvent } from '../../src/workshops/model'
import { rankOrder } from '../../src/workshops/learnModel'
import '../../src/workshops/behaviour'
import { catalogPreset } from '../../src/workshops/catalog'
import { pipelineBoard, rankBoard, truthFromKey } from '../../src/workshops/rules'

function teamSlate() {
  const notes = new Map<string, any>()
  const policies: any[] = []
  const said: string[] = []
  const svg = (name: string) => document.createElementNS('http://www.w3.org/2000/svg', name)
  const make = (options: any) => {
    const group = svg('g')
    const node: any = { id: options.id, options: { ...options }, relationships: { associations: [], addAssociation() {}, removeAssociation() {}, getAssociations: () => [] },
      position(x: number, y: number) { node.options.x = x; node.options.y = y }, setText(text: string) { node.options.text = text }, setShape() {},
      opacity: 1, setNoteOpacity(value: number) { node.opacity = value }, svgGroup: { node: group, front() {} } }
    notes.set(options.id, node)
    return node
  }
  const slate: any = {
    canvas: { node: svg('svg') },
    announce(text: string) { said.push(text) },
    isReadOnly: () => false,
    nodes: { add: make, one: (id: string) => notes.get(id), remove: (id: string) => notes.delete(id), get allNodes() { return [...notes.values()] } },
    addNode: make,
    removeNode: (id: string) => notes.delete(id),
    hitTestNodes: (point: { x: number; y: number }, nodes: any[], { padding = 0 } = {}) => nodes.find(node => {
      const o = node.options
      return point.x >= o.x - padding && point.x <= o.x + o.width + padding && point.y >= o.y - padding && point.y <= o.y + o.height + padding
    }) ?? null,
    setDragPolicy(policy: any) { policies.push(policy); return () => { policies.splice(policies.indexOf(policy), 1) } },
    withPolicyAuthority: (fn: () => void) => fn(),
  }
  return { slate, notes, policies, said }
}

/** Drag `cardId`'s note to a point, as the engine does: start, move, the note under the pointer, end. */
function dragTo(policy: any, notes: Map<string, any>, cardId: string, to: { x: number; y: number }) {
  const node = notes.get(workshopNodeIds.card(cardId))
  const o = node.options
  expect(policy.onStart(node, { x: o.x + o.width / 2, y: o.y + o.height / 2 }, {})).toBe(true)
  policy.onMove(node, to, {})
  node.position(to.x - o.width / 2, to.y - o.height / 2)
  return policy.onEnd(node, to, {})
}
const middleOf = (notes: Map<string, any>, id: string) => { const o = notes.get(id).options; return { x: o.x + o.width / 2, y: o.y + o.height / 2 } }

describe('a ranking on a live slate', () => {
  it('a card dropped over the first place takes it; the others spring down, and only its key changes', async () => {
    const { slate, notes, policies } = teamSlate()
    let board = validateWorkshop(rankBoard({ title: 'What to fix first', items: ['Search', 'SSO', 'Exports', 'Mobile'] }).board)
    // Three ranked already (keys a, b, c ...), one waiting.
    const ids = board.cards.map(card => card.id)
    board = validateWorkshop({ ...board, cards: board.cards.map((card, i) => i < 3 ? { ...card, laneId: 'ranked', order: ['a', 'b', 'c'][i] } : card) })
    const changes: { next: Workshop; change: WorkshopChangeEvent }[] = []
    const view = attachWorkshop(slate, board, { origin: { x: 0, y: 0 }, onChange: (next, change) => { changes.push({ next, change }) } })
    await view.whenDrawn()
    // Exports (third) dropped over Search (first): it becomes first.
    expect(dragTo(policies[0], notes, ids[2], middleOf(notes, workshopNodeIds.card(ids[0])))).toMatchObject({ accept: true })
    await view.whenDrawn()
    expect(rankOrder(view.value)).toEqual([ids[2], ids[0], ids[1]])
    expect(changes).toHaveLength(1)
    expect(changes[0].change).toMatchObject({ cardId: ids[2], laneId: 'ranked', index: 0 })
    expect(changes[0].next.cards.find(card => card.id === ids[0])!.order).toBe('a')
    expect(changes[0].next.cards.find(card => card.id === ids[1])!.order).toBe('b')
    expect(changes[0].next.cards.find(card => card.id === ids[2])!.order! < 'a').toBe(true)
    // The gutter numbers follow.
    expect(notes.get(workshopNodeIds.card(ids[2])).options.text).toMatch(/^1\. Exports/)
    // The card waiting in the tray, dropped between first and second, takes second.
    const first = middleOf(notes, workshopNodeIds.card(ids[2])), second = middleOf(notes, workshopNodeIds.card(ids[0]))
    expect(dragTo(policies[0], notes, ids[3], { x: first.x, y: (first.y + second.y) / 2 + 2 })).toMatchObject({ accept: true })
    await view.whenDrawn()
    expect(rankOrder(view.value)).toEqual([ids[2], ids[3], ids[0], ids[1]])
    expect(changes[1].change).toMatchObject({ cardId: ids[3], laneId: 'ranked', index: 1 })
    view.destroy()
  })
})

describe('a pipeline on a live slate', () => {
  it('a piece goes straight to any slot, a full slot refuses, and the truth it draws captions from is never saved', async () => {
    const { slate, notes, policies, said } = teamSlate()
    const { board: raw, key } = pipelineBoard({ title: 'How a chatbot is made', stations: [{ label: 'Collect', caption: 'Gather lots of text' }, { label: 'Pre-train', caption: 'Learn from lots of text' }, { label: 'Ship' }],
      pieces: ['Web text', 'Next-word prediction', 'Chat app'] })
    const board = validateWorkshop(raw)
    const piece = (label: string) => board.cards.find(card => card.label === label)!.id
    const changes: Workshop[] = []
    const view = attachWorkshop(slate, board, { origin: { x: 0, y: 0 }, onChange: next => { changes.push(next) } })
    await view.whenDrawn()
    const slot = (id: string) => middleOf(notes, workshopNodeIds.column(id))
    expect(dragTo(policies[0], notes, piece('Chat app'), slot('slot-ship'))).toMatchObject({ accept: true })
    await view.whenDrawn()
    expect(view.value.cards.find(card => card.id === piece('Chat app'))!.laneId).toBe('slot-ship')
    expect(dragTo(policies[0], notes, piece('Web text'), slot('slot-ship'))).toMatchObject({ accept: false })
    expect(said.join(' ')).toMatch(/Ship holds 1/)
    // Captions: none on the drawing until the truth comes back; the truth is never handed back to be saved.
    const names = () => [...notes.values()].map(node => String(node.options.text ?? '')).join(' | ')
    expect(names()).not.toMatch(/Learn from lots of text/)
    view.update(validateWorkshop({ ...view.value, truth: truthFromKey('slot', key.flow) }))
    await view.whenDrawn()
    expect(names()).toMatch(/Learn from lots of text/)
    // graded: the piece in its own slot is drawn ringed right (a decoy or another slot's piece would be ringed wrong)
    expect(names()).toMatch(/✓ Chat app/)
    expect(dragTo(policies[0], notes, piece('Web text'), slot('slot-collect'))).toMatchObject({ accept: true })
    await view.whenDrawn()
    expect(changes.at(-1)!.truth).toBeUndefined()
    view.destroy()
  })
})

describe('a tray as one row under the columns, on a live slate', () => {
  it.each(['quick-poll', 'confidence-scale', 'predict', 'pipeline'])('%s: a card goes up into any column and back onto the row, at its cards or at its far end', async id => {
    const { slate, notes, policies } = teamSlate()
    const board = validateWorkshop(studioBoard(catalogPreset(id))), tray = board.quiz!.tray, card = board.cards.find(item => item.laneId === tray)!.id
    const view = attachWorkshop(slate, board, { origin: { x: 40, y: 60 }, onChange: () => {} })
    await view.whenDrawn()
    const { x, y } = notes.get(workshopNodeIds.card(card)).options, home = { x, y }, at = () => view.value.cards.find(item => item.id === card)!.laneId
    for (const lane of board.lanes.filter(item => item.id !== tray)) {
      expect(dragTo(policies[0], notes, card, middleOf(notes, workshopNodeIds.column(lane.id)))).toMatchObject({ accept: true })
      await view.whenDrawn()
      expect(at()).toBe(lane.id)
      const row = notes.get(workshopNodeIds.column(tray)).options
      // let go at the row's empty end, it is sent to its place beside the heading (the engine glides it there)
      const back = dragTo(policies[0], notes, card, { x: row.x + row.width - 12, y: row.y + row.height / 2 })
      expect(back).toMatchObject({ accept: true })
      if (board.cards.length === 1) expect(back.settle).toEqual(home)
      await view.whenDrawn()
      expect(at()).toBe(tray)
    }
  })
  it('a flow on a phone: a piece goes up into each step and back to the pieces under them', async () => {
    const { slate, notes, policies } = teamSlate()
    const board = validateWorkshop(studioBoard(catalogPreset('pipeline'))), tray = board.quiz!.tray, card = board.cards.find(item => item.laneId === tray)!.id
    const view = attachWorkshop(slate, board, { origin: { x: 0, y: 0 }, layout: { lanesPerRow: 1 }, onChange: () => {} })
    await view.whenDrawn()
    const at = () => view.value.cards.find(item => item.id === card)!.laneId
    for (const lane of board.lanes.filter(item => item.id !== tray && !board.cards.some(other => other.laneId === item.id))) for (const to of [lane.id, tray]) {
      expect(dragTo(policies[0], notes, card, middleOf(notes, workshopNodeIds.column(to)))).toMatchObject({ accept: true })
      await view.whenDrawn()
      expect(at()).toBe(to)
    }
  })
})
