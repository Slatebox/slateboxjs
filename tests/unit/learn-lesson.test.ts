// Learn mode (attachWorkshop's `lesson`: a course stop's board as a learner takes it). The polish the owner asked for on
// 2026-12-04: no editor rule chips over the board (one plain instruction line instead), an emptied tray folds to its
// header and still takes a card back, headers and counters in the era's look, and a kit's words a size up. Present mode
// and ordinary slates (no `lesson`) draw exactly as before.
import { describe, expect, it } from 'vitest'
import { attachWorkshop, boardChromeLayout, contrast, lessonLook, validateWorkshop, workshopLanePlaces, workshopNodeIds, workshopToSlate, type Workshop } from '../../src/workshops/model'
import '../../src/workshops/behaviour'
import { axisPlace, rankBoard, timelineSample, treeBoard } from '../../src/workshops/rules'
import { pipelineBoard, truthFromKey } from '../../src/workshops/learnKinds'
import { axisDragBehavior, axisKit, axisLayout, paintAxis } from '../../src/boards/axis'
import { nestKit, nestLayout } from '../../src/boards/nest'

const navy = { ink: '#f4ecd8', paper: '#0f1c33', accent: '#f2a93b' }
const designed = (board: Workshop) => validateWorkshop({ ...board, appearance: { palette: navy } })
const placedTimeline = () => {
  let board = designed(timelineSample())
  board.cards.forEach((card, i) => { board = axisPlace(board, card.id, 2009 + i) })
  return board
}
const ranked = () => {
  const board = designed(rankBoard({ title: 'Drag the cards into order, most important first', items: ['Search', 'SSO', 'Exports', 'Mobile'] }).board as Workshop)
  return validateWorkshop({ ...board, cards: board.cards.map((card, i) => ({ ...card, laneId: 'ranked', order: 'abcd'[i] })) })
}

function slateWithCanvas() {
  const notes = new Map<string, any>()
  const policies: any[] = []
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  document.body.appendChild(svg)
  const make = (options: any) => {
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g')
    group.setAttribute('data-node-id', options.id)
    svg.appendChild(group)
    const node: any = { id: options.id, options: { ...options }, relationships: { associations: [], addAssociation() {}, removeAssociation() {}, getAssociations: () => [] },
      position(x: number, y: number) { node.options.x = x; node.options.y = y }, setText(text: string) { node.options.text = text }, setShape() {},
      svgGroup: { node: group, front() {} } }
    notes.set(options.id, node)
    return node
  }
  const slate: any = {
    canvas: { node: svg }, element: document.createElement('div'), announce() {}, isReadOnly: () => false,
    nodes: { add: make, one: (id: string) => notes.get(id), remove: (id: string) => { notes.get(id)?.svgGroup.node.remove(); notes.delete(id) }, get allNodes() { return [...notes.values()] } },
    addNode: make, removeNode: (id: string) => notes.delete(id),
    hitTestNodes: (point: { x: number; y: number }, nodes: any[], { padding = 0 } = {}) => nodes.find(node => {
      const o = node.options
      return point.x >= o.x - padding && point.x <= o.x + o.width + padding && point.y >= o.y - padding && point.y <= o.y + o.height + padding
    }) ?? null,
    setDragPolicy(policy: any) { policies.push(policy); return () => { policies.splice(policies.indexOf(policy), 1) } },
    withPolicyAuthority: (fn: () => void) => fn(), getZoom: () => 1,
  }
  return { slate, svg, notes, policies }
}

describe('learn mode: the chrome keeps one plain instruction line', () => {
  it('leaves out the rule chips an editor reads, and sets the title a size up in the display face', () => {
    const board = designed(timelineSample())
    const editor = boardChromeLayout(board, { width: 1600, height: 400 }, {})
    const lesson = boardChromeLayout(board, { width: 1600, height: 400 }, { lesson: true })
    expect(editor.legend.length).toBeGreaterThan(0)
    expect(lesson.legend).toEqual([])
    expect(lesson.placed).toEqual([])
    expect(lesson.rows).toBe(1)
    expect(lesson.titleSize).toBeGreaterThan(editor.titleSize)
  })

  it('on a live board: no legend chip is drawn, the title is, in the host display face; without lesson the chips stay', async () => {
    const { slate, svg } = slateWithCanvas()
    const view = attachWorkshop(slate, designed(timelineSample()), { origin: { x: 0, y: 0 }, kit: axisKit, answering: true, readOnly: true, lesson: true })
    await view.whenDrawn()
    const chrome = svg.querySelector('g[data-board-chrome]')!
    expect(chrome.querySelectorAll('[data-board-layer="legend"]').length).toBe(0)
    const title = chrome.querySelector('[data-board-layer="board-title"]')!
    expect(title.textContent).toBe('Place on a timeline')
    expect(title.getAttribute('style') ?? '' + title.getAttribute('font-family')).toMatch(/display-font/)
    view.destroy()
    const plain = slateWithCanvas()
    const editor = attachWorkshop(plain.slate, designed(timelineSample()), { origin: { x: 0, y: 0 }, kit: axisKit, answering: true, readOnly: true })
    await editor.whenDrawn()
    expect(plain.svg.querySelector('g[data-board-chrome]')!.querySelectorAll('[data-board-layer="legend"]').length).toBeGreaterThan(0)
    editor.destroy()
  })
})

describe('learn mode: an emptied tray folds and still takes a card back', () => {
  it('an axis board: folded once every chip is placed, open while one waits; never folded outside learn mode', () => {
    const board = placedTimeline()
    const open = axisLayout(board, {})
    const folded = axisLayout(board, { lesson: true })
    const trayOf = (g: ReturnType<typeof axisLayout>) => g.parts.find(part => part.name === 'column-tray')!
    expect(folded.height - folded.trayTop).toBeLessThan(80)
    expect(open.height - open.trayTop).toBeGreaterThanOrEqual(104)
    expect(trayOf(folded).height).toBe(folded.height - folded.trayTop)
    // its name and counter stay, as the place a chip goes back to
    expect(folded.parts.find(part => part.name === 'lane-tray')!.text).toBe('To place')
    const waiting = axisPlace(board, 'deepmind', null)
    const unfolded = axisLayout(waiting, { lesson: true })
    expect(unfolded.height - unfolded.trayTop).toBeGreaterThan(130)
  })

  it('an axis chip let go well below the line goes back to the folded tray', () => {
    const board = placedTimeline()
    const layout = { lesson: true }
    const g = axisLayout(board, layout)
    const chip = g.parts.find(part => part.name === 'card-alexnet')!
    const follow = axisDragBehavior(board, 'alexnet', { x: chip.width / 2, y: chip.height / 2 }, layout)!
    const next = follow({ x: chip.x + chip.width / 2, y: g.trayTop + 30 })
    expect(next.cards.find(card => card.id === 'alexnet')!.laneId).toBe('tray')
    expect(next.cards.find(card => card.id === 'alexnet')!.at).toBeUndefined()
  })

  it('a ranking: the emptied tray column folds to its header (dashed, no fill) beside the full column', () => {
    const board = ranked()
    const plain = workshopLanePlaces(board, { layout: {} }).places
    const lesson = workshopLanePlaces(board, { layout: { lesson: true } }).places
    expect(plain[0].height).toBe(plain[1].height)
    expect(lesson[0].laneId).toBe(board.quiz!.tray)
    expect(lesson[0].height).toBeLessThan(lesson[1].height / 2)
    expect(lesson[1].height).toBe(plain[1].height)
    // a card held keeps the committed shape: the tray never folds under the pointer
    const held = workshopLanePlaces(board, { layout: { lesson: true }, rows: [1, 4] }).places
    expect(held[0].height).toBe(held[1].height)
    const drawn = workshopToSlate(board, { native: true, layout: { lesson: true }, style: { lesson: true } }).nodes.find(node => node.options.id === 'column-' + board.quiz!.tray)!
    expect(drawn.options).toMatchObject({ borderStyle: 'dashed', backgroundColor: 'transparent' })
  })

  it('a ranking on a live slate: a ranked card dragged onto the folded tray goes back to it', async () => {
    const { slate, notes, policies } = slateWithCanvas()
    const board = ranked()
    const moves: Workshop[] = []
    const view = attachWorkshop(slate, board, { origin: { x: 0, y: 0 }, answering: true, lesson: true, onChange: next => { moves.push(next); return true } })
    await view.whenDrawn()
    const tray = notes.get(workshopNodeIds.column(board.quiz!.tray)).options
    expect(tray.height).toBeLessThan(notes.get(workshopNodeIds.column('ranked')).options.height / 2)
    const node = notes.get(workshopNodeIds.card(board.cards[3].id))
    const o = node.options
    const to = { x: tray.x + tray.width / 2, y: tray.y + tray.height / 2 }
    expect(policies[0].onStart(node, { x: o.x + o.width / 2, y: o.y + o.height / 2 }, {})).toBe(true)
    policies[0].onMove(node, to, {})
    node.position(to.x - o.width / 2, to.y - o.height / 2)
    await policies[0].onEnd(node, to, {})
    expect(moves.at(-1)?.cards.find(card => card.id === board.cards[3].id)?.laneId).toBe(board.quiz!.tray)
    view.destroy()
  })

  it('a tree: the emptied tray folds to its header and is still a column a card can be let go in', () => {
    const built = treeBoard({ title: 'Drag each card under the kind it belongs to', root: 'Social engineering', graded: true,
      parents: [{ label: 'Phishing' }, { label: 'In person' }], cards: [{ label: 'A fake email', under: 'Phishing' }, { label: 'A visitor', under: 'In person' }] })
    const board = validateWorkshop(built.board)
    const tray = board.quiz!.tray
    // every card placed under its right parent: the tray is empty
    const parent = built.key!.tree.parent
    const emptied = validateWorkshop({ ...board, cards: board.cards.map(card => parent[card.id] ? { ...card, laneId: board.lanes[0].id, parentId: parent[card.id] } : card) })
    expect(emptied.cards.some(card => card.laneId === tray)).toBe(false)
    const plain = nestLayout(emptied, {}).parts.find(part => part.name === 'column-' + tray)!
    const lesson = nestLayout(emptied, { lesson: true }).parts.find(part => part.name === 'column-' + tray)!
    expect(lesson.height).toBeLessThan(plain.height)
    expect(lesson.height).toBeGreaterThan(80)
    expect(lesson.borderStyle).toBe('dashed')
  })
})

describe('learn mode: headers and counters in the era look, a kit a size up', () => {
  it('lessonLook: a name on no box in the era ink, a counter outlined in the accent, both 4.5:1 on the column', () => {
    const appearance = { palette: navy }
    const name = lessonLook(appearance, 'lane-line', { fill: '#222222', fontSize: 15 }, 'Timeline')
    expect(name).toMatchObject({ fill: 'transparent', lineWidth: 0, weight: 'bold', fontSize: 19 })
    const counter = lessonLook(appearance, 'caption-line', { fill: '#f2a93b', lineWidth: 0 }, '6 placed')
    expect(counter).toMatchObject({ fill: 'transparent', lineWidth: 1.5, weight: 'bold' })
    expect(counter.line).toBe(counter.ink)
    const column = '#1d2a3e'
    expect(contrast(name.ink!, column)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(counter.ink!, column)).toBeGreaterThanOrEqual(4.5)
    // a bare counter stays bare; an axis's or quadrant's name is a label; off a designed slate nothing changes
    expect(lessonLook(appearance, 'caption-line', { fill: 'transparent' }, '')).toEqual({ fill: 'transparent' })
    expect(lessonLook(appearance, 'caption-axis-x', { fontSize: 13 }, 'Effort →')).toEqual({ fontSize: 13 })
    expect(lessonLook(undefined, 'lane-line', { fontSize: 15 }, 'Timeline')).toEqual({ fontSize: 15 })
  })

  it('a kit board’s notes: the header in the host display face, the counter a pill; the same board outside learn mode is untouched', () => {
    const board = placedTimeline()
    const style = { fontFamily: 'Body', headerFontFamily: 'Display' }
    const lesson = axisKit.notes(board, { lesson: true }, { x: 0, y: 0 }, { ...style, lesson: true })
    const plain = axisKit.notes(board, {}, { x: 0, y: 0 }, style)
    const of = (nodes: typeof plain, id: string) => nodes.find(node => node.options.id === id)!.options
    expect(of(lesson, 'lane-line')).toMatchObject({ fontFamily: 'Display', backgroundColor: 'transparent', fontWeight: 'bold' })
    expect(of(lesson, 'caption-line')).toMatchObject({ backgroundColor: 'transparent', borderWidth: 1.5 })
    expect(of(plain, 'lane-line').fontFamily).toBe('Body')
    expect(of(plain, 'caption-line').borderWidth).not.toBe(1.5)
    // a size up: chips and tick labels
    expect(of(lesson, 'card-alexnet').width).toBeGreaterThan(of(plain, 'card-alexnet').width)
    const tick = (layout: object) => paintAxis(board, { layout }).find(shape => shape.t === 'text' && shape.role === 'axis-tick') as { size: number }
    expect(tick({ lesson: true }).size).toBeGreaterThan(tick({}).size)
  })

  it('a flow’s revealed captions: under each slot at the caption size in learn mode, inside the slot’s name elsewhere', () => {
    const spec = { title: 'How a chatbot is made', stations: [{ label: 'First', caption: 'Gather a huge pile of text, no labels needed.' }, { label: 'Then', caption: 'Pre-train: the model learns general language from that text.' }],
      pieces: ['Lots of text', 'Pre-train'], graded: true }
    const out = pipelineBoard(spec)
    const base = designed(out.board as Workshop)
    const slots = base.lanes.filter(lane => lane.id !== base.quiz!.tray)
    // every piece in its own slot (the key says which), then the truth handed back
    const home = Object.fromEntries(Object.entries(out.key!.flow.slot).map(([slotId, cardId]) => [cardId, slotId]))
    const placed = validateWorkshop({ ...base, cards: base.cards.map(card => ({ ...card, laneId: home[card.id] ?? card.laneId })) })
    const shown = validateWorkshop({ ...placed, truth: truthFromKey('slot', out.key!.flow) } as unknown as Workshop)
    const style = { captionFontSize: 20, laneFontSize: 26, fontSize: 26 }
    const draw = (lesson: boolean) => workshopToSlate(shown, { native: true, layout: lesson ? { lesson: true } : {}, style: lesson ? { ...style, lesson: true } : style }).nodes
    const of = (nodes: ReturnType<typeof draw>, id: string) => nodes.find(node => node.options.id === id)!.options as Record<string, any>
    const slot = slots[0].id
    const lesson = draw(true), plain = draw(false)
    // learn mode: the slot keeps its own name at its size; the caption stands under the slot's column, readable
    expect(of(lesson, 'lane-' + slot).text).toBe('First')
    expect(of(lesson, 'caption-' + slot).text).toBe('Gather a huge pile of text, no labels needed.')
    expect(of(lesson, 'caption-' + slot).fontSize).toBeGreaterThanOrEqual(18)
    const column = of(lesson, 'column-' + slot)
    expect(of(lesson, 'caption-' + slot).yPos).toBeGreaterThanOrEqual(column.yPos + column.height)
    expect(of(lesson, 'caption-' + slot)).toMatchObject({ backgroundColor: 'transparent', textYAlign: 'top' })
    // elsewhere (present mode, an ordinary slate) the caption is in the slot's name, as before
    expect(of(plain, 'lane-' + slot).text).toContain('Gather a huge pile')
    expect(of(plain, 'caption-' + slot).text).toBe('')
  })
  it('outside learn mode a board of columns draws exactly as before', () => {
    const board = ranked()
    expect(workshopToSlate(board, { native: true, layout: {}, style: {} })).toEqual(workshopToSlate(board, { native: true }))
  })
})

// ---- learn mode on a phone and closer stops (2026-12-04 phone-layout review) --------------------------------------
// A course stop on a phone draws its board in the narrow arrangement inside learn mode: the words half as large again as
// the phone's 12 (the stop is framed from a little further out than one to one), an axis band only as tall as its chip,
// a stepper only for a board of one or two answers, an outline a size up. A desktop lesson frames closer: an axis band as
// tall as its chip and stem, a tree's cards and levels closer, its full tray with no empty slot. Without `lesson`, the
// narrow (phone) and editor arrangements are exactly as before.
describe('learn mode on a phone: the narrow arrangement a size up; closer stops on a desktop', () => {
  const waitingTimeline = () => designed(timelineSample())
  const chip = (g: ReturnType<typeof axisLayout>) => g.parts.find(part => part.name.startsWith('card-'))!

  it('an axis strip on a phone: chips and tick words at 18 in lesson, the phone\'s 12 outside it', () => {
    const board = placedTimeline()
    const plain = axisLayout(board, { narrow: true, width: 548 })
    const lesson = axisLayout(board, { narrow: true, width: 548, lesson: true })
    expect(chip(plain).fontSize).toBe(12)
    expect(chip(lesson).fontSize).toBe(18)
    expect(chip(lesson).height).toBeGreaterThan(chip(plain).height)
    const tick = (layout: any) => paintAxis(board, { layout, release: null, earlier: null, answering: true }).find(shape => shape.role === 'axis-tick') as any
    expect(tick({ narrow: true, width: 548 }).size).toBe(12)
    expect(tick({ narrow: true, width: 548, lesson: true }).size).toBe(18)
  })

  it('an axis strip on a phone: a band as tall as its chip; steppers only for one or two answers in lesson', () => {
    const board = waitingTimeline()
    const answers = board.cards.length
    expect(answers).toBeGreaterThan(2)
    const plain = axisLayout(board, { narrow: true, width: 548 })
    const lesson = axisLayout(board, { narrow: true, width: 548, lesson: true })
    expect(plain.parts.filter(part => part.name.startsWith('handle-dec-')).length).toBe(answers)
    expect(lesson.parts.filter(part => part.name.startsWith('handle-dec-')).length).toBe(0)
    expect(lesson.bands[0].height).toBe(chip(lesson).height + 34)
    const one = validateWorkshop({ ...board, cards: board.cards.slice(0, 1) })
    expect(axisLayout(one, { narrow: true, width: 548, lesson: true }).parts.filter(part => part.name.startsWith('handle-dec-')).length).toBe(1)
  })

  it('a desktop lesson\'s axis band is as tall as its chip and stem; the editor\'s stays 120', () => {
    const board = waitingTimeline()
    const lesson = axisLayout(board, { lesson: true })
    expect(lesson.bands[0].height).toBe(chip(lesson).height + 44)
    expect(axisLayout(board, {}).bands[0].height).toBe(120)
  })

  const tree = () => {
    const built = treeBoard({ title: 'Drag each card under the kind it belongs to', root: 'Social engineering', graded: true,
      parents: [{ label: 'Phishing' }, { label: 'In person' }], cards: [{ label: 'A fake email', under: 'Phishing' }, { label: 'A visitor', under: 'In person' }, { label: 'A text', under: 'Phishing' }] })
    return validateWorkshop(built.board)
  }

  it('a tree on a phone: an outline a size up in lesson, the phone\'s outline outside it', () => {
    const board = tree()
    const card = (layout: any) => nestLayout(board, layout).parts.find(part => part.name.startsWith('card-'))!
    expect(card({ narrow: true, width: 548 }).fontSize).toBe(14)
    expect(card({ narrow: true, width: 548, lesson: true }).fontSize).toBe(19)
    expect(card({ narrow: true, width: 548, lesson: true }).height).toBeGreaterThan(card({ narrow: true, width: 548 }).height)
  })

  it('a tree on a phone in lesson is set close: its outline rows 65 apart (a card 59 tall), short header and foot', () => {
    const board = tree()
    const rows = (layout: any) => nestLayout(board, layout).parts.filter(part => part.name.startsWith('card-')).map(part => part.y).sort((a, b) => a - b)
    const ys = rows({ narrow: true, width: 548, lesson: true })
    const gaps = new Set(ys.slice(1).map((y, i) => y - ys[i]).filter(gap => gap > 0 && gap < 100))
    expect([...gaps]).toEqual([65])
    // outside learn mode the phone's outline is unchanged (52 apart)
    const plain = rows({ narrow: true, width: 548 })
    expect(new Set(plain.slice(1).map((y, i) => y - plain[i]).filter(gap => gap > 0 && gap < 100))).toEqual(new Set([52]))
  })

  it('a desktop lesson\'s tree: cards 70 tall, levels 109 apart, a full tray with no empty slot under its last card', () => {
    const board = tree()
    const tray = board.quiz!.tray
    const lesson = nestLayout(board, { lesson: true })
    const cards = lesson.parts.filter(part => part.name.startsWith('card-'))
    expect(new Set(cards.map(part => part.height))).toEqual(new Set([70]))
    const loose = board.cards.filter(card => card.laneId === tray).length
    const column = lesson.parts.find(part => part.name === 'column-' + tray)!
    const lastCard = Math.max(...cards.filter(part => part.x < column.width).map(part => part.y + part.height))
    expect(lastCard + 8).toBeGreaterThanOrEqual(109 + loose * 78)
    expect(nestLayout(board, {}).parts.find(part => part.name.startsWith('card-'))!.height).toBe(64)
  })
})

describe('learn mode on a phone: a tree answered in its outline as its instruction says', () => {
  it('a card from the tray let go on a card goes under that card in lesson; the plain outline goes by depth', () => {
    const built = treeBoard({ title: 'Drag each card under the kind it belongs to', root: 'Social engineering', graded: true,
      parents: [{ label: 'Phishing' }, { label: 'In person' }], cards: [{ label: 'A fake email', under: 'Phishing' }, { label: 'A visitor', under: 'In person' }] })
    const board = validateWorkshop(built.board)
    const phishing = board.cards.find(card => card.label === 'Phishing')!
    const email = board.cards.find(card => card.label === 'A fake email')!
    const drop = (layout: any) => {
      const parts = nestLayout(board, layout).parts
      const held = parts.find(part => part.name === 'card-' + email.id)!
      const target = parts.find(part => part.name === 'card-' + phishing.id)!
      const follow = nestKit.chooser!(board, email.id, { x: held.width / 2, y: held.height / 2 }, layout)!
      const next = follow({ x: target.x + target.width / 2, y: target.y + target.height / 2 }) as Workshop
      return next.cards.find(card => card.id === email.id)!
    }
    expect(drop({ narrow: true, width: 548, lesson: true }).parentId).toBe(phishing.id)
    expect(drop({ narrow: true, width: 548 }).parentId).not.toBe(phishing.id)
  })
})

describe('learn mode: the instruction line is never cut short or run past the board', () => {
  const long = 'In the US, where can an organization report a cyber incident at any hour?'
  const boardOf = () => designed(validateWorkshop({ ...timelineSample(), title: long }))
  it("a lesson board wraps a long title within its own width, balanced, nothing shortened; an editor's board is unchanged", async () => {
    const { boardChromeShapes, boardChromeBox, chromeTextWidth } = await import('../../src/workshops/boardChrome')
    const size = { width: 548, height: 400 }
    // one line: the same board in learn mode with a short title
    const one = boardChromeLayout(designed(timelineSample()), size, { lesson: true })
    const phone = boardChromeLayout(boardOf(), size, { lesson: true, narrow: true })
    const wrapped = boardChromeLayout(boardOf(), size, { lesson: true, layout: { lanesPerRow: 2 } })
    // a desktop lesson (a check question as the title of a board of three columns) wraps the same, never past its room
    const desk = boardChromeLayout(boardOf(), size, { lesson: true, room: 1600 })
    for (const drawn of [phone, wrapped, desk]) {
      expect(drawn.titleLines.length).toBe(2)
      expect(drawn.title).toBe(long)
      for (const line of drawn.titleLines) expect(chromeTextWidth(line, drawn.titleSize, true)).toBeLessThanOrEqual(size.width - 4)
      // the second line is room the chrome takes above the board (a station reserves it from boardChromeBox)
      expect(drawn.titleY).toBe(one.titleY - drawn.titleLead)
    }
    expect(boardChromeBox(boardOf(), size, { lesson: true, narrow: true }).y).toBe(boardChromeBox(designed(timelineSample()), size, { lesson: true, narrow: true }).y - phone.titleLead)
    // the two lines are about as long as each other: no lone last word
    const [first, second] = phone.titleLines.map((line: string) => chromeTextWidth(line, phone.titleSize, true))
    expect(second).toBeGreaterThan(first * 0.6)
    const shape = boardChromeShapes(boardOf(), size, { lesson: true, narrow: true }).find((s: any) => s.role === 'board-title') as any
    expect(shape.lines).toEqual(phone.titleLines)
    // a short title stays one line; an editor's board (present mode, a plain slate) is drawn exactly as before
    expect(boardChromeLayout(designed(timelineSample()), size, { lesson: true, narrow: true }).titleLines.length).toBe(1)
    expect(one.titleLines).toEqual([one.title])
    const editor = boardChromeLayout(boardOf(), size, { narrow: true })
    expect(editor.titleLines).toEqual([editor.title])
    expect(editor.title.endsWith('…')).toBe(true)
    const wide = boardChromeLayout(boardOf(), size, { room: 1600 })
    expect(wide.titleLines).toEqual([long])
    // a title too long for two lines takes a third (a true or false question as the board's title), and only past three
    // is it shortened
    const three = boardChromeLayout(boardOf(), { width: 440, height: 400 }, { lesson: true, narrow: true })
    expect(three.titleLines.length).toBe(3)
    expect(three.title).toBe(long)
    const most = boardChromeLayout(boardOf(), { width: 300, height: 400 }, { lesson: true, narrow: true })
    expect(most.titleLines.length).toBe(3)
    expect(most.titleLines[2].endsWith('…')).toBe(true)
  })
})
