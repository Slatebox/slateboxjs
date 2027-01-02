import { describe, expect, it, vi } from 'vitest'
import { attachWorkshop, validateWorkshop, workshopNodeIds, workshopLaneHeader, workshopLanePlaces, workshopToSlate, studioBoard, DEFAULT_CARD_LOOK, type Workshop, type WorkshopNoteStyle } from '../../src/workshops/model'
import { catalog, catalogPreset } from '../../src/workshops/catalog'
import { catalogSamples } from '../../src/workshops/samples'
import '../../src/workshops/rules'
import '../../src/workshops/behaviour'
import { kitFor, partNotes } from '../../src/boards'
import { workshopStyle } from '../../src/boards/still'
import * as model from '../../src/workshops/model'
import { axisLayout, paintAxis } from '../../src/boards/axisKit'
import { axisTicks } from '../../src/workshops/axis'
import '../../src/boards/nest'
import '../../src/boards/grid'
import '../../src/boards/axis'
import { ruleControls } from '../../src/workshops/controls'
import { boardBadgeShapes, boardChromeBox, boardChromeLayout, boardLegend, chromeTextWidth, chromeWrap } from '../../src/workshops/boardChrome'
import { boxesOverlap, ruleControlsLayoutOf } from '../../src/workshops/laneHeader'

// The studio look (Workshop.look): a heading as wide as its column with its count beside the name, cards in their
// column's own paper with an edge one sees at a glance, one typeface. The mark is kept on the board: a board without it
// is drawn exactly as before.

const base: WorkshopNoteStyle = { fontFamily: 'Manrope', fontSize: 18, laneFontSize: 20, captionFontSize: 14, textColor: '#1d2b2a', borderColor: '#c5ccc4', borderWidth: 1, cornerRadius: 10 }
const made = (board: Workshop) => validateWorkshop(studioBoard(board))
const preset = (id: string) => validateWorkshop(catalogPreset(id, undefined, catalogSamples))
const week = () => validateWorkshop({ ...preset('team-board'), cards: preset('team-board').lanes.flatMap((lane, i) => [0, 1].slice(0, i === 1 ? 1 : 2).map(n => ({ id: 'c' + i + n, label: 'Write the weekly update ' + n, laneId: lane.id }))) })
const ids = catalog.map(entry => entry.id)
type Note = Record<string, any>
const notesOf = (board: Workshop, style: WorkshopNoteStyle, narrow = false): Note[] => {
  const kit = board.kind ? kitFor(board.kind as never) : undefined
  return kit ? kit.notes(board, (narrow ? { narrow: true, width: 390 } : { lanesPerRow: 5 }) as never, { x: 0, y: 0 }, style as never).map(n => n.options as Note)
    : workshopToSlate(board, { native: true, style, ...(narrow && { layout: { lanesPerRow: 1 } }) }).nodes.map(n => n.options as Note)
}
/** The boards whose tray lies as one row under the columns: a tray, no ranking, three columns or more beside it. */
const underneath = (id: string) => { const b = preset(id); return Boolean(b.quiz) && !b.rank && b.lanes.length > 3 && !b.kind }
const columns = ids.filter(id => { const b = preset(id); return !b.kind && !b.lanes[0].station && !b.experience })
const lum = (hex: string) => { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }

describe('the studio look on a board of columns', () => {
  it('there are boards of columns to check', () => expect(columns.length).toBeGreaterThan(5))
  it.each(columns)('%s: every heading is as wide as its cards, and the count stands in it on the right, after the name', id => {
    const board = made(preset(id)), notes = notesOf(board, base)
    for (const lane of board.lanes) {
      const head = notes.find(n => n.id === 'lane-' + lane.id)!, count = notes.find(n => n.id === 'caption-' + lane.id)!
      expect(head.width).toBe(underneath(id) && lane.id === board.quiz!.tray ? 200 : 228)
      expect(count.yPos).toBeGreaterThanOrEqual(head.yPos)
      expect(count.yPos + count.height).toBeLessThanOrEqual(head.yPos + head.height)
      expect(count.xPos + count.width).toBeLessThanOrEqual(head.xPos + head.width)
      expect(Math.abs(count.yPos + count.height / 2 - (head.yPos + head.height / 2))).toBeLessThanOrEqual(1)
      // the name is set from the left and measured for the room the count leaves it
      expect(head.textXAlign).toBe('left')
      expect(head.textInset.left * head.width).toBeCloseTo(8)
      expect(String(head.text).split('\n').every(line => line.length * head.fontSize * 0.55 <= (count.xPos - head.xPos) * 2)).toBe(true)
    }
  })
  it('a card wears its column’s own paper: lighter than the column, with an edge that stands off both, dark words, the board’s typeface and no shadow', () => {
    const board = made(week()), notes = notesOf(board, base)
    expect(board.cards.length).toBeGreaterThan(5)
    const seen = new Set<string>()
    for (const card of board.cards) {
      const note = notes.find(n => n.id === 'card-' + card.id)!, column = notes.find(n => n.id === 'column-' + card.laneId)!
      expect(lum(note.backgroundColor)).toBeGreaterThan(lum(column.backgroundColor))
      expect(ratio(note.foregroundColor, note.backgroundColor)).toBeGreaterThan(7)
      // (WCAG non-text contrast: what can be picked up is seen at a glance, and the edge is no heavier than it needs)
      expect(ratio(note.borderColor, column.backgroundColor)).toBeGreaterThanOrEqual(3)
      expect(ratio(note.borderColor, column.backgroundColor)).toBeLessThan(3.4)
      expect(ratio(note.borderColor, note.backgroundColor)).toBeGreaterThanOrEqual(3)
      expect(note.borderWidth).toBe(1)
      expect(note.fontFamily).toBe('Manrope')
      expect(note.filters).toBeUndefined()
      seen.add(column.backgroundColor + note.backgroundColor)
    }
    expect(seen.size).toBe(new Set(board.cards.map(c => c.laneId)).size)
  })
  it('cards stay where they were: only the look changes, never a place a drag reads', () => {
    for (const id of columns.filter(name => !underneath(name))) {
      const board = preset(id), a = notesOf(board, base), b = notesOf(made(board), base)
      expect(b.map(n => n.id)).toEqual(a.map(n => n.id))
      for (const n of a) if (/^(card|column)-/.test(n.id)) { const m = b.find(x => x.id === n.id)!; expect([m.xPos, m.yPos, m.width, m.height, m.text]).toEqual([n.xPos, n.yPos, n.width, n.height, n.text]) }
    }
  })
  it('a slate with its own notes keeps their look on its cards, and a card made from a note keeps its own', () => {
    const card = { backgroundColor: '#ffd1dc', textColor: '#222222', borderColor: '#aa6677', borderWidth: 2, cornerRadius: 0 }
    const board = week()
    board.cards[0] = { ...board.cards[0], look: { backgroundColor: '#112233', textColor: '#ffffff' } }
    expect(notesOf(made(board), { ...base, card }).find(n => n.id === 'card-' + board.cards[1].id)!.backgroundColor).toBe('#ffd1dc')
    expect(notesOf(made(board), base).find(n => n.id === 'card-' + board.cards[0].id)!.backgroundColor).toBe('#112233')
    // a look that is only the host's default for a slate with no notes gives way to the paper
    expect(notesOf(made(board), { ...base, card, cardDefault: true }).find(n => n.id === 'card-' + board.cards[1].id)!.backgroundColor).not.toBe('#ffd1dc')
    expect(notesOf(board, { ...base, card, cardDefault: true }).find(n => n.id === 'card-' + board.cards[1].id)!.backgroundColor).toBe('#ffd1dc')
  })
})

describe('the studio look and the controls', () => {
  /** Where a note's words are: a heading's name is one or two lines about its middle, so the strip may lie on its blank foot. */
  const wordsOf = (n: Note) => {
    const lines = /^lane-/.test(n.id) ? String(n.text).split('\n').length : 0, tall = lines * n.fontSize * 1.2
    return lines === 1 ? { x: n.xPos, y: n.yPos + (n.height - tall) / 2, width: n.width, height: tall } : { x: n.xPos, y: n.yPos, width: n.width, height: n.height }
  }
  it('the empty band under a heading is at most half what it was, and nothing below it moves', () => {
    for (const id of columns) {
      const band = (notes: Note[], lane: string) => { const head = notes.find(n => n.id === 'lane-' + lane)!, card = notes.filter(n => n.id.startsWith('card-') && preset(id).cards.find(c => 'card-' + c.id === n.id)!.laneId === lane).sort((a, b) => a.yPos - b.yPos)[0]; return card ? card.yPos - head.yPos - head.height : null }
      const a = notesOf(preset(id), base), b = notesOf(made(preset(id)), base)
      for (const lane of preset(id).lanes) { const was = band(a, lane.id), is = band(b, lane.id); if (was !== null && is !== null) expect(is, id).toBeLessThanOrEqual(Math.max(36, was / 2)) }
    }
  })
  it.each([false, true])('no control covers a name or a count, and every control a board had is still there (phone: %s)', narrow => {
    let checked = 0
    for (const id of columns) {
      const board = preset(id), layout = workshopLanePlaces(board, narrow ? { layout: { lanesPerRow: 1 } as never } : {})
      const at = (b: Workshop) => ({ ...layout, places: layout.places.map(place => ({ ...place, ...workshopLaneHeader(b, place, base) })) })
      const before = ruleControls(board, at(board), { scale: 1, finger: narrow }), after = ruleControls(made(board), at(made(board)), { scale: 1, finger: narrow })
      expect(after.map(c => c.id).sort(), id).toEqual(before.map(c => c.id).sort())
      const heads = after.filter(c => c.anchor.kind === 'lane' && c.look.shape !== 'line')
      const notes = notesOf(made(board), base, narrow)
      for (const control of heads) {
        expect(control.hit.width).toBeGreaterThanOrEqual(44)
        const place = layout.places.find(p => p.laneId === control.anchor.id)!
        expect(control.hit.x).toBeGreaterThanOrEqual(place.x)
        expect(control.hit.x + control.hit.width).toBeLessThanOrEqual(place.x + place.width + 0.5)
        for (const n of notes) if (/^(lane|caption|card)-/.test(n.id)) { expect(boxesOverlap(control.hit, wordsOf(n)), id + ' ' + control.id + ' on ' + n.id).toBe(false); checked++ }
        for (const other of heads) if (other !== control) expect(boxesOverlap(control.hit, other.hit), id + ' ' + control.id + ' and ' + other.id).toBe(false)
      }
    }
    expect(checked).toBeGreaterThan(100)
  })
  it('a rule’s badge stands where its own control does', () => {
    const board = made(preset('team-board')), bin = board.behaviour!.rules.find(r => r.kind === 'bin') as { lane: string } | undefined
    expect(bin).toBeTruthy()
    if (!bin) return
    const layout = workshopLanePlaces(board)
    const at = { ...layout, places: layout.places.map(place => ({ ...place, ...workshopLaneHeader(board, place, base) })) }
    const control = ruleControls(board, at).find(c => c.id === 'bin:' + bin.lane)!
    const badge = boardBadgeShapes(board, { places: layout.places }).find(s => (s as any).role === 'badge-' + bin.lane) as any
    // a round badge, 22 across, drawn from the top of its circle
    const [x, y] = (String(badge.d).match(/-?[\d.]+/g) ?? []).map(Number)
    expect([x, y + 11]).toEqual([control.hit.x + 22, control.hit.y + 22])
  })
})

describe('the studio look on a live board', () => {
  /** What attachWorkshop asks of a slate (as workshop-learn-rules.test.ts has). */
  function slateOf() {
    const notes = new Map<string, any>(), policies: any[] = []
    const svg = (name: string) => document.createElementNS('http://www.w3.org/2000/svg', name)
    const make = (options: any) => {
      const node: any = { id: options.id, options: { ...options }, relationships: { associations: [], addAssociation() {}, removeAssociation() {}, getAssociations: () => [] },
        position(x: number, y: number) { node.options.x = x; node.options.y = y }, setText(text: string) { node.options.text = text }, setShape() {}, setNoteOpacity() {}, setColors(fill: string) { node.options.backgroundColor = fill }, svgGroup: { node: svg('g'), front() {} } }
      notes.set(options.id, node)
      return node
    }
    const slate: any = { canvas: { node: svg('svg') }, announce() {}, isReadOnly: () => false, addNode: make, removeNode: (id: string) => notes.delete(id),
      nodes: { add: make, one: (id: string) => notes.get(id), remove: (id: string) => notes.delete(id), get allNodes() { return [...notes.values()] } },
      hitTestNodes: (point: { x: number; y: number }, all: any[], { padding = 0 } = {}) => all.find(({ options: o }) =>
        point.x >= o.x - padding && point.x <= o.x + o.width + padding && point.y >= o.y - padding && point.y <= o.y + o.height + padding) ?? null, setDragPolicy(policy: any) { policies.push(policy); return () => { policies.splice(policies.indexOf(policy), 1) } }, withPolicyAuthority: (fn: () => void) => fn() }
    return { slate, notes, policies }
  }
  const drag = (policy: any, notes: Map<string, any>, cardId: string, laneId: string) => {
    const node = notes.get(workshopNodeIds.card(cardId)), column = notes.get(workshopNodeIds.column(laneId)).options, o = node.options
    const to = { x: column.x + column.width / 2, y: column.y + column.height - 40 }
    expect(policy.onStart(node, { x: o.x + o.width / 2, y: o.y + o.height / 2 }, {})).toBe(true)
    policy.onMove(node, to, {}); node.position(to.x - o.width / 2, to.y - o.height / 2)
    return policy.onEnd(node, to, {})
  }
  const board = () => made({ version: 1, title: 'Our week', lanes: [{ id: 'todo', label: 'To do' }, { id: 'doing', label: 'Doing', capacity: 1 }, { id: 'done', label: 'Done' }],
    cards: [{ id: 'a', label: 'Write the weekly update', laneId: 'todo' }, { id: 'b', label: 'Prep the demo', laneId: 'doing' }] })
  it('a drop counts in the heading and the card takes the paper of the column it lands in', async () => {
    const { slate, notes, policies } = slateOf(), live = attachWorkshop(slate, board(), { style: base, origin: { x: 0, y: 0 } })
    await live.whenDrawn()
    const count = (lane: string) => notes.get(workshopNodeIds.caption(lane)).options.text, paper = () => notes.get(workshopNodeIds.card('a')).options.backgroundColor
    const was = paper()
    expect([count('todo'), count('doing'), count('done')]).toEqual(['1', '1 / 1', '0'])
    drag(policies.at(-1), notes, 'a', 'done')
    await live.whenDrawn()
    expect(live.value.cards.find(c => c.id === 'a')!.laneId).toBe('done')
    const at = notes.get(workshopNodeIds.card('a')).options, done = notes.get(workshopNodeIds.column('done')).options
    expect(at.x).toBeGreaterThan(done.x)
    expect(at.x + at.width).toBeLessThan(done.x + done.width)
    expect([count('todo'), count('done')]).toEqual(['0', '1'])
    expect(paper()).not.toBe(was)
    live.destroy()
  })
  it('a full column says so at a glance: its count stands out dark in the heading, and turns light again with room', () => {
    const limit = 2, lane = 'doing', board = made(preset('team-board'))
    const filled = (n: number) => validateWorkshop({ ...board, lanes: board.lanes, cards: Array.from({ length: n }, (_, i) => ({ id: 'f' + i, label: 'Card ' + i, laneId: lane })),
      behaviour: { ...board.behaviour!, rules: board.behaviour!.rules.map(rule => rule.kind === 'capacity' && rule.where === lane ? { ...rule, max: limit } : rule) } })
    const of = (b: Workshop, id: string) => notesOf(b, base).find(n => n.id === id)!
    const full = of(filled(limit), 'caption-' + lane), room = of(filled(limit - 1), 'caption-' + lane), head = of(filled(limit), 'lane-' + lane)
    expect(full.text).toBe('2 / 2')
    expect(ratio(full.backgroundColor, head.backgroundColor)).toBeGreaterThan(7)
    expect(ratio(full.foregroundColor, full.backgroundColor)).toBeGreaterThan(7)
    expect(room.backgroundColor).toBe('rgba(255,255,255,0.72)')
    expect(room.foregroundColor).toBe(base.textColor)
  })
  it('a full column refuses as before, and its reason stands under the heading, never over the name', async () => {
    const { slate, notes, policies } = slateOf(), live = attachWorkshop(slate, board(), { style: base, origin: { x: 0, y: 0 } })
    await live.whenDrawn()
    drag(policies.at(-1), notes, 'a', 'doing')
    await live.whenDrawn()
    expect(live.value.cards.find(c => c.id === 'a')!.laneId).toBe('todo')
    expect(notes.get(workshopNodeIds.caption('todo')).options.text).toBe('1')
    const head = notes.get(workshopNodeIds.lane('doing')).options, said = notes.get(workshopNodeIds.caption('doing')).options
    expect(said.text).toMatch(/holds|full|1/)
    expect(said.text).not.toBe('1 / 1')
    // (under the name, which is one line about the heading's middle)
    expect(said.y).toBeGreaterThanOrEqual(head.y + head.height / 2 + head.fontSize * 0.6)
    expect(said.y + said.height).toBeLessThanOrEqual(notes.get(workshopNodeIds.card('b')).options.y)
    live.destroy()
  })
})

describe('the studio look on the kits', () => {
  it.each(['sales-pipeline', 'sort-evidence', 'launch-plan', 'hiring-plan'])('%s: a heading reaches the end of its column, and its words stop before its color button', id => {
    const board = preset(id), kit = kitFor(board.kind as never)
    expect(kit).toBeTruthy()
    const plain = notesOf(board, base), notes = notesOf(made(board), base)
    let wider = 0
    for (const lane of board.lanes) {
      const was = plain.find(n => n.id === 'lane-' + lane.id), head = notes.find(n => n.id === 'lane-' + lane.id)
      if (!was || !head) continue
      if (head.width > was.width) { wider++; expect(head.width).toBeGreaterThanOrEqual(was.width + 48); expect(head.textXAlign).toBe('left')
        const column = notes.find(n => n.id === 'column-' + lane.id)!, count = notes.find(n => n.id === 'caption-' + lane.id)
        if (board.kind === 'pipeline' || board.kind === 'nest') expect(head.xPos + head.width).toBeCloseTo(column.xPos + column.width - (head.xPos - column.xPos))
        if (count) { expect(count.textXAlign).toBe('left'); expect(count.xPos).toBe(head.xPos) }
        expect(String(head.text).length * head.fontSize * 0.55).toBeLessThanOrEqual(was.width) }
    }
    expect(wider).toBeGreaterThan(0)
    expect(new Set(notes.filter(n => n.id.startsWith('lane-') && n.text).map(n => n.fontSize)).size, 'one size for its headings').toBe(1)
  })
  it('a plain card of a kit wears paper too, and a card with a color of its own keeps it', () => {
    const board = made(preset('sales-pipeline')), notes = notesOf(board, base)
    for (const card of board.cards) { const n = notes.find(x => x.id === 'card-' + card.id)!; expect(n.borderWidth).toBe(1); expect(n.backgroundColor).not.toBe('#fdeea6'); expect(n.filters).toBeUndefined() }
    const roles = preset('incident-review'), a = notesOf(roles, base), b = notesOf(made(roles), base)
    for (const n of a) if (/^card-/.test(n.id) && n.backgroundColor !== '#fdeea6') expect(b.find(x => x.id === n.id)!.backgroundColor).toBe(n.backgroundColor)
  })
})

describe('the mark', () => {
  it('is kept on every kind of board, and nothing else is', () => {
    for (const id of ids) { expect(made(preset(id)).look, id).toBe('studio'); expect('look' in preset(id), id).toBe(false) }
    expect('look' in validateWorkshop({ ...week(), look: 'loud' } as never)).toBe(false)
  })
})

describe('a launch plan’s short bars', () => {
  // One task alone, so its length is the only thing that changes.
  const plan = (days: number) => { const board = preset('launch-plan'); return { ...board, cards: [{ ...board.cards[0], label: 'Announcement', duration: days, lag: 0, dependsOn: undefined }] } as unknown as Workshop }
  const drawn = (board: Workshop) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), layer = kitFor('launch-plan' as never)!.layer({ canvas: { node: svg } } as never)
    layer.draw(board, null, { origin: { x: 0, y: 0 }, layout: { lanesPerRow: 5 }, clamp: null, refused: false } as never)
    return { notes: notesOf(board, base), shapes: [...svg.querySelectorAll('text')].map(t => ({ text: t.textContent, size: Number(t.getAttribute('font-size')), beside: t.textContent!.startsWith('Announcement') })), id: board.cards[0].id }
  }
  it('a bar too short for its name carries it beside it, once; a long bar keeps it inside', () => {
    const short = drawn(made(plan(1)))
    expect(short.notes.find(n => n.id === 'card-' + short.id)!.text).toBe('')
    const words = short.shapes.filter(s => s.beside)
    expect(words.map(s => s.text)).toEqual(['Announcement · 1d'])
    expect(words[0].size).toBeGreaterThanOrEqual(12)
    const long = drawn(made(plan(9)))
    expect(long.notes.find(n => n.id === 'card-' + long.id)!.text).toBe('Announcement · 9d')
    expect(long.shapes.some(s => s.beside)).toBe(false)
  })
  it('a plan from before is drawn as it was', () => {
    const old = drawn(validateWorkshop(plan(1)))
    expect(old.notes.find(n => n.id === 'card-' + old.id)!.text).toBe('Announcement · 1d')
    expect(old.shapes.some(s => s.beside)).toBe(false)
  })
})

it('a board without the mark gets the drawing it always had, on every board', async () => {
  // a fixed day: a plan's sample dates itself from today
  vi.useFakeTimers({ now: new Date('2026-12-28T12:00:00Z') })
  const { createHash } = await import('node:crypto')
  const hash = createHash('sha256')
  for (const id of ids) for (const narrow of [false, true]) hash.update(JSON.stringify(notesOf(preset(id), base, narrow)))
  vi.useRealTimers()
  expect(hash.digest('hex')).toBe('f7c800a909564032a0be826b6b31b6c2e58ad6eae60b80ede3c6ba27a76ce7cb')
})

describe('the studio look on a line (a timeline, an estimate, a spectrum)', () => {
  const lines = ids.filter(id => preset(id).kind === 'axis')
  const styleOf = { ...base, cardDefault: true, card: { ...DEFAULT_CARD_LOOK } }
  const set = (board: Workshop) => validateWorkshop({ ...board, cards: board.cards.map(card => ({ ...card, laneId: board.lanes[0].id, at: board.axis!.min + (board.axis!.max - board.axis!.min) / 2 })) })
  it('there are three', () => expect(lines.sort()).toEqual(['estimate', 'spectrum', 'timeline']))
  it.each(lines)('%s: larger words, no empty middle, and nothing on top of anything, waiting or placed', id => {
    const plain = preset(id), board = made(plain)
    for (const now of [board, made(set(plain))]) {
      const g = axisLayout(now), old = axisLayout({ ...now, look: undefined })
      const part = (name: string) => g.parts.find(item => item.name === name)!
      const [line, tray] = now.lanes.map(lane => part('column-' + lane.id))
      expect(part('lane-' + now.lanes[0].id).fontSize).toBeGreaterThanOrEqual(20)
      // (a chip that waits, waits right under the numbers)
      if (now === board) expect(g.trayTop - g.lineY).toBeLessThanOrEqual(80)
      expect(old.parts.find(item => item.name === 'lane-' + now.lanes[0].id)!.fontSize).toBe(15)
      expect(tray.y).toBeGreaterThanOrEqual(line.y + line.height)
      // everyone's answers have their own room: in the line's paper, or under the tray while a chip still waits in it
      if (g.histTop !== null) {
        const waits = now.cards.some(card => card.laneId === now.lanes[1].id)
        if (waits) expect(g.histTop).toBeGreaterThanOrEqual(tray.y + tray.height)
        else expect(g.histTop + 86).toBeLessThanOrEqual(line.y + line.height)
        expect(g.height).toBeGreaterThanOrEqual(g.histTop + 86)
      }
      for (const card of g.parts.filter(item => item.name.startsWith('card-'))) expect(card.y + card.height).toBeLessThanOrEqual(g.height)
      const notes = notesOf(now, styleOf), papers = now.lanes.map(lane => notes.find(n => n.id === 'column-' + lane.id)!.backgroundColor)
      expect(papers).toEqual(['#ecf5f2', '#fdf2de'])
      for (const card of now.cards) expect(ratio(notes.find(n => n.id === 'card-' + card.id)!.borderColor, papers[now.lanes.findIndex(lane => lane.id === card.laneId)])).toBeGreaterThanOrEqual(3)
    }
  })
  it('a phone has a lesson\'s strip: the same words, and the steppers a board of one or two answers has', () => {
    for (const id of lines) {
      const now = axisLayout(made(preset(id)), { narrow: true, width: 390 }), lesson = axisLayout(preset(id), { narrow: true, width: 390, lesson: true } as never)
      const but = (parts: typeof now.parts) => parts.filter(part => !part.name.startsWith('column-'))
      if (!now.histTop) expect(but(now.parts)).toEqual(but(lesson.parts))
      expect(now.parts.filter(part => part.name.startsWith('handle-')).map(part => part.name)).toEqual(lesson.parts.filter(part => part.name.startsWith('handle-')).map(part => part.name))
      const line = now.parts[0], tray = now.parts.find(part => part.name === 'column-tray')
      if (tray) expect(line.y + line.height).toBeLessThanOrEqual(tray.y)
    }
  })
  it('its values never run into each other, are evenly spaced, and a board without the mark writes them all', () => {
    const said = (board: Workshop, layout: object) =>
      (paintAxis(board, { layout } as never) as unknown as { role?: string; x: number; text: string; size: number }[]).filter(shape => shape.role === 'axis-tick')
    for (const id of lines) for (const layout of [{ narrow: true, width: 390 }, { narrow: true, width: 320 }, {}]) {
      const now = said(made(preset(id)), layout)
      expect(now.length).toBeGreaterThan(1)
      now.slice(1).forEach((tick, i) => expect(tick.x - now[i].x).toBeGreaterThan((chromeTextWidth(tick.text, tick.size, false) + chromeTextWidth(now[i].text, tick.size, false)) / 2))
      const steps = now.slice(1).map((tick, i) => Math.round(tick.x - now[i].x))
      expect(Math.max(...steps) - Math.min(...steps)).toBeLessThanOrEqual(1)
    }
    expect(said(preset('timeline'), { narrow: true, width: 390 }).length).toBe(11)
    expect(said(preset('timeline'), {}).length).toBe(11)
  })
  it('on a phone that holds without the mark too, in a lesson as well, and every mark of the line stays', () => {
    const year = (n: number) => validateWorkshop({ ...preset('timeline'), axis: { scale: 'linear', min: 2024 * 12, max: 2024 * 12 + n - 1, unit: 'month', tick: 1, mode: 'place' } } as unknown as Workshop)
    const shapes = (board: Workshop, layout: object) => paintAxis(board, { layout } as never) as unknown as { t: string; role?: string; x: number; x1: number; x2: number; text: string; size: number }[]
    for (const board of [...lines.map(preset), year(12), year(9), year(8)]) for (const width of [390, 320]) for (const lesson of [false, true]) {
      const layout = { narrow: true, width, lesson }, now = shapes(board, layout).filter(shape => shape.role === 'axis-tick')
      expect(now.length).toBeGreaterThan(1)
      now.slice(1).forEach((tick, i) => expect(tick.x - now[i].x, `${now[i].text} and ${tick.text} at ${width}`).toBeGreaterThan((chromeTextWidth(tick.text, tick.size, false) + chromeTextWidth(now[i].text, tick.size, false)) / 2))
      const marks = shapes(board, layout).filter(shape => shape.t === 'line' && shape.x1 === shape.x2 && !shape.role).length
      expect(marks).toBeGreaterThanOrEqual(axisTicks(board).length)
    }
  })
  it('on a phone narrower than 390 the name of the line and of the tray, and their counters, stand side by side on the board', () => {
    for (const id of lines) for (const title of ['', 'A name that is far too long for any phone to show']) for (const width of [300, 320, 358, 389]) for (const lesson of [false, true]) {
      const given = preset(id), board = { ...given, lanes: given.lanes.map(lane => ({ ...lane, label: (!lesson && title) || lane.label })) } as Workshop
      const { parts } = axisLayout(board, { narrow: true, width, lesson } as never)
      const notes = new Map(partNotes(parts, board, { x: 0, y: 0 }, (lesson ? { lesson: true, headerFontFamily: 'Arial' } : {}) as never).map(({ options }) => [options.id, options as never as { text: string; fontSize: number; xPos: number; width: number; textXAlign?: string }]))
      const reach = (name: string) => {
        const { text, fontSize, xPos, width: room, textXAlign: side } = notes.get(name)!, wide = chromeTextWidth(text, fontSize), from = side === 'left' ? xPos : side === 'right' ? xPos + room - wide : xPos + (room - wide) / 2
        return [from, from + wide]
      }
      for (const lane of board.lanes) {
        const name = reach('lane-' + lane.id), counter = reach('caption-' + lane.id), where = `${id} ${lane.label} at ${width}${lesson ? ' in a course' : ''}`
        expect(name[0], where).toBeGreaterThanOrEqual(0)
        expect(counter[0] - name[1], where).toBeGreaterThan(4)
        expect(counter[1], where).toBeLessThanOrEqual(width)
      }
    }
  })
  it('a lesson is laid out as before', () => {
    for (const id of lines) expect(JSON.stringify(axisLayout(made(preset(id)), { lesson: true } as never))).toBe(JSON.stringify(axisLayout(preset(id), { lesson: true } as never)))
  })
})

describe('the studio look on a map (a decision path, a flow to put together)', () => {
  const maps = ids.filter(id => preset(id).lanes[0].station)
  const styleOf = { ...base, cardDefault: true, card: { ...DEFAULT_CARD_LOOK } }
  const plainCard = (id: string) => preset(id).cards.map(card => 'card-' + card.id)
  it('there are two kinds', () => expect(maps.length).toBeGreaterThanOrEqual(2))
  it.each(maps)('%s: every step on its heading’s own pale paper, every piece with an edge one sees', id => {
    const board = made(preset(id)), notes = notesOf(board, styleOf)
    for (const lane of board.lanes) {
      const column = notes.find(n => n.id === 'column-' + lane.id)!, head = notes.find(n => n.id === 'lane-' + lane.id)!
      expect(column.backgroundColor).not.toBe('#fcf9ed')
      expect(column.borderStyle).toBe('solid')
      expect(head.textXAlign).toBe('left')
      for (const card of board.cards) if (card.laneId === lane.id) expect(ratio(notes.find(n => n.id === 'card-' + card.id)!.borderColor, column.backgroundColor)).toBeGreaterThanOrEqual(3)
    }
    // a path's token is a playing piece and keeps its color; a flow's pieces are cards
    for (const name of plainCard(id)) expect(notes.find(n => n.id === name)!.backgroundColor === '#ffda75').toBe(!board.quiz)
  })
  it('a row of steps is as tall as its fullest step, and nothing moves while a card is held', () => {
    const flow = maps.find(id => preset(id).quiz)!, board = made(preset(flow)), plain = preset(flow)
    const at = (b: Workshop, rows?: number[]) => workshopLanePlaces(b, { rows }).places
    const tray = board.lanes.length - 1, row = at(board)[tray]
    expect(row.y).toBe(at(board)[0].height + 16)
    expect([row.x, row.width]).toEqual([0, at(board)[3].x + at(board)[3].width])
    expect(at(plain)[tray].y).toBeGreaterThan(row.y)
    const held = board.lanes.map(lane => board.cards.filter(card => card.laneId === lane.id).length)
    const moved = made(validateWorkshop({ ...plain, cards: plain.cards.map((card, i) => i < 2 ? { ...card, laneId: plain.lanes[0].id } : card) }))
    expect(at(moved, held).map(place => [place.x, place.y])).toEqual(at(board).map(place => [place.x, place.y]))
  })
  it('a map without the mark is drawn as it was', () => {
    for (const id of maps) {
      const notes = notesOf(preset(id), styleOf)
      expect(notes.filter(n => String(n.id).startsWith('column-')).every(n => n.backgroundColor === '#fcf9ed' && n.borderStyle === 'dashed')).toBe(true)
    }
  })
})

describe('a tray as one row under the columns', () => {
  const trays = ids.filter(underneath)
  const over = (a: Note, b: Note) => a.xPos < b.xPos + b.width && b.xPos < a.xPos + a.width && a.yPos < b.yPos + b.height && b.yPos < a.yPos + a.height
  it('a poll, a scale, a prediction and a flow have one', () => expect(trays.sort()).toEqual(['confidence-scale', 'pipeline', 'predict', 'quick-poll']))
  it.each(trays)('%s: the tray runs under all the columns, its heading at its left, its cards beside it and on nothing', id => {
    // as it is, with the tray full, and with it empty
    const plain = preset(id), tray = plain.quiz!.tray, first = plain.lanes.find(lane => lane.id !== tray)!.id
    for (const cards of [plain.cards, plain.cards.map(card => ({ ...card, laneId: tray })), plain.cards.map((card, i) => ({ ...card, laneId: i ? tray : first }))]) {
      const board = made(validateWorkshop({ ...plain, cards })), notes = notesOf(board, base), of = (name: string) => notes.find(n => n.id === name)!
      const row = of('column-' + tray), columnsOver = board.lanes.filter(lane => lane.id !== tray).map(lane => of('column-' + lane.id))
      expect(row.xPos).toBe(Math.min(...columnsOver.map(n => n.xPos)))
      expect(row.xPos + row.width).toBe(Math.max(...columnsOver.map(n => n.xPos + n.width)))
      expect(row.yPos).toBeGreaterThan(Math.max(...columnsOver.map(n => n.yPos + n.height)))
      expect(new Set(columnsOver.map(n => n.yPos + n.height)).size).toBe(1)
      const inside = [of('lane-' + tray), ...board.cards.filter(card => card.laneId === tray).map(card => of('card-' + card.id))]
      for (const n of inside) {
        expect(n.xPos).toBeGreaterThan(row.xPos)
        expect(n.xPos + n.width).toBeLessThan(row.xPos + row.width)
        expect(n.yPos + n.height).toBeLessThan(row.yPos + row.height)
        for (const m of inside) if (m !== n) expect(over(n, m)).toBe(false)
      }
      const size = workshopLanePlaces(board)
      expect(size.height).toBe(row.yPos + row.height)
      expect(size.width).toBe(row.xPos + row.width + 2)
    }
  })
  it('a phone keeps its columns, and a window with room for all but the tray needs no second line', () => {
    const board = made(preset('confidence-scale')), places = (lanesPerRow: number) => workshopLanePlaces(board, { layout: { lanesPerRow } }).places
    expect(places(1).some(place => place.head)).toBe(false)
    expect(places(4).some(place => place.head)).toBe(false)
    expect(places(5)).toEqual(workshopLanePlaces(board).places)
    expect(places(5).filter(place => !place.head).map(place => [place.row, place.column])).toEqual([0, 1, 2, 3, 4].map(i => [0, i]))
  })
  it('the controls of the tray stand on its heading, never on a card', () => {
    for (const id of trays.filter(name => name !== 'pipeline')) {
      const board = made(preset(id)), at = workshopLanePlaces(board), cards = notesOf(board, base).filter(n => String(n.id).startsWith('card-'))
      const places = at.places.map(place => ({ ...place, ...workshopLaneHeader(board, place, base) }))
      for (const control of ruleControls(board, { places, width: at.width, height: at.height })) if (control.anchor.kind === 'lane' && !control.pointerOnly)
        for (const card of cards) expect([control.id, control.hit.x < card.xPos + card.width && card.xPos < control.hit.x + control.hit.width && control.hit.y < card.yPos + card.height && card.yPos < control.hit.y + control.hit.height]).toEqual([control.id, false])
    }
  })
})

describe('no sentence a person cannot read', () => {
  const said = (board: Workshop, scale: number) => { const at = board.kind ? kitFor(board.kind as never)!.places(board, {} as never) : workshopLanePlaces(board); return boardChromeLayout(board, { width: at.width, height: at.height }, { scale }).placed.map(p => p.item.text) }
  it('a rule beside the title stands there whole or not at all, at every size, and a line carries none', () => {
    for (const id of ids) for (const scale of [1, 1.5, 2]) {
      const words = said(made(preset(id)), scale)
      expect(words.filter(text => text.endsWith('…') && !boardLegend(made(preset(id))).some(item => item.text === text))).toEqual([])
      if (preset(id).kind === 'axis') expect(words).toEqual([])
    }
  })
})

const maps = ids.filter(id => preset(id).lanes[0].station)
const nativeNotes = (board: Workshop, layout: object) => (workshopToSlate(board, { native: true, style: base, layout } as never).nodes as { options: any }[]).map(node => node.options)
describe('the look on a phone', () => {
  const phone = (id: string, scale = 1) => {
    const board = made(preset(id)), kit = board.kind ? kitFor(board.kind as never)! : null
    const layout = kit ? { width: 342, narrow: true } : { lanesPerRow: 1 }, size = kit ? kit.places(board, layout as never) : workshopLanePlaces(board, { layout })
    return { board, size, chrome: boardChromeLayout(board, { width: size.width, height: size.height }, { layout, narrow: true, room: 1952, scale } as never) }
  }
  const asks = ids.filter(id => preset(id).callout && !preset(id).lanes[0].station)
  it('a question takes the width of the screen, not of the board on a laptop, and is not cut', () => {
    expect(asks.length).toBeGreaterThan(5)
    for (const id of asks) {
      const { board, chrome } = phone(id), prompt = chrome.callout!.prompt, box = boardChromeBox(board, { width: phone(id).size.width, height: phone(id).size.height }, { narrow: true, room: 1952, scale: 1 } as never)
      expect([id, box.width <= 360]).toEqual([id, true])
      expect([id, prompt.join(' ')]).toEqual([id, (board.callout!.text ?? board.title).replace(/\s+/g, ' ')])
    }
  })
  it('a board without the mark keeps the room it had', () => {
    for (const id of asks) {
      const board = preset(id), at = board.kind ? { width: 342, height: 400 } : workshopLanePlaces(board, { layout: { lanesPerRow: 1 } })
      const chrome = boardChromeLayout(board, { width: at.width, height: at.height }, { narrow: true, room: 1952, scale: 1 } as never)
      expect(chrome.callout!.prompt).toEqual(chromeWrap(board.callout!.text ?? board.title, 26, 636, 4))
    }
  })
  it('the marker one has to place waits 16 under the line, the names and counts 20 from both edges, on a phone and a laptop', () => {
    for (const id of ['estimate', 'spectrum', 'timeline']) for (const layout of [{ narrow: true, width: 342 }, {}]) {
      const board = made(preset(id)), g = axisLayout(board, layout), [line, tray] = board.lanes.map(lane => g.parts.find(part => part.name === 'column-' + lane.id)!)
      expect([id, tray.y - line.y - line.height]).toEqual([id, 16])
      const notes = partNotes(g.parts, board, { x: 0, y: 0 }, base) as { options: any }[]
      const at = (name: string) => notes.find(note => note.options.id === name)!.options
      for (const lane of board.lanes) {
        const paper = at('column-' + lane.id), name = at('lane-' + lane.id), count = at('caption-' + lane.id)
        expect(name.xPos + name.width * name.textInset.left - paper.xPos).toBeCloseTo(20)
        expect(paper.xPos + paper.width - (count.xPos + count.width - count.width * count.textInset.right)).toBeCloseTo(20)
        expect(name.xPos + name.width).toBeLessThanOrEqual(count.xPos)
      }
    }
  })
  it('the words at the two ends of a line never read as one: apart on one line, or on two', () => {
    const boxes = (labels: [string, string], layout: object) => {
      const board = made(preset('spectrum')), width = axisLayout(board, layout).width
      const ends = paintAxis({ ...board, axis: { ...board.axis!, labels } }, { layout } as never).filter(shape => (shape as any).role === 'axis-end') as any[]
      return { width, ends: ends.map(({ x, y, text, size, anchor }) => { const w = chromeTextWidth(text, size, true); return { left: anchor === 'end' ? x - w : x, right: anchor === 'end' ? x : x + w, y, size } }) }
    }
    for (const labels of [['Not at all', 'Completely'], ['Not ready yet', 'Ready today'], ['I would rather wait for the next release', 'I would open it for everyone this week!!']] as [string, string][])
      for (const layout of [{ narrow: true, width: 342 }, {}]) {
        const { width, ends: [a, b] } = boxes(labels, layout)
        expect(a.y === b.y ? b.left - a.right : a.size).toBeGreaterThanOrEqual(a.y === b.y ? 24 : 13)
        if (a.y !== b.y) expect(Math.abs(a.y - b.y)).toBeGreaterThanOrEqual(a.size * 1.2)
        expect(a.left).toBeGreaterThanOrEqual(8)
        expect(b.right).toBeLessThanOrEqual(width - 8)
      }
  })
  it('steps go one under the other, the ways out of a choice side by side, the pieces last, and no arrow runs through a step it does not lead to', () => {
    for (const id of maps) {
      const board = made(preset(id)), { places, width } = workshopLanePlaces(board, { layout: { lanesPerRow: 1 } }), at = (lane: string) => places.find(place => place.laneId === lane)!
      expect([id, width <= 342]).toEqual([id, true])
      if (board.quiz) expect(at(board.quiz.tray).y).toBe(Math.max(...places.map(place => place.y)))
      for (const a of places) for (const b of places) if (a !== b) expect(a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y).toBe(true)
      for (const lane of board.lanes) for (const next of lane.station!.next) {
        const a = at(lane.id), b = at(next)
        for (let t = 0; t <= 1; t += 0.01) {
          const x = (a.x + a.width / 2) * (1 - t) + (b.x + b.width / 2) * t, y = (a.y + a.height / 2) * (1 - t) + (b.y + b.height / 2) * t
          for (const other of places) if (other !== a && other !== b) expect([id, lane.id, next, x > other.x && x < other.x + other.width && y > other.y && y < other.y + other.height]).toEqual([id, lane.id, next, false])
        }
      }
      const notes = nativeNotes(board, { lanesPerRow: 1 })
      for (const place of places) {
        const paper = notes.find(n => n.id === 'column-' + place.laneId)!
        for (const n of notes.filter(note => note.id === 'lane-' + place.laneId || board.cards.some(card => card.laneId === place.laneId && note.id === 'card-' + card.id))) {
          expect(n.xPos).toBeGreaterThan(paper.xPos)
          expect(n.xPos + n.width).toBeLessThan(paper.xPos + paper.width)
          expect(n.fontSize).toBeGreaterThanOrEqual(14)
        }
      }
      expect(workshopLanePlaces(preset(id), { layout: { lanesPerRow: 1 } })).toEqual(workshopLanePlaces(preset(id)))
    }
  })
  it('a picture of a board gives its cards the paper the canvas gives them', () => {
    expect(workshopStyle([], model as never).cardDefault).toBe(true)
    expect(workshopStyle([{ options: { text: 'My note', backgroundColor: '#ffd1dc' } }], model as never).cardDefault).toBe(false)
  })
})
