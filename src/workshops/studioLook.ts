// The studio look (Workshop.look), in one place and in a file of its own (dist/workshop-look.mjs): the columns' header, the
// cards' paper, a kit's headings, and the name beside a plan's short bar. Each works on top of the drawing every board gets,
// so a board without the look is drawn as it always was. It imports no code (what it needs of the model is handed to it), so
// the model, the kits and the controls read it without pulling anything of each other's along.
import type { NodeJSON } from '../core/Serialization'
import type { HeaderBox } from './laneHeader'
import type { PartPlace } from './native'
import type { Workshop, WorkshopLanePlace, WorkshopNoteStyle } from './model'

/** What the look uses of the model: roundedBox (model.ts), fitName (laneHeader.ts), cardEdge (core/CardLook.ts). */
export interface StudioTools {
  box(width: number, height: number, radius: number): string
  fitName(text: string, size: number, width: number, height: number): { text: string; fontSize: number }
  cardEdge(fill: string): string | undefined
}

const channels = (color: unknown) => /^#[0-9a-f]{6}$/i.test(String(color)) ? String(color).slice(1).match(/../g)!.map(h => parseInt(h, 16)) : null
const toWhite = (from: number[], part: number) => from.map(v => v * (1 - part) + 255 * part)
const hex = (from: number[]) => '#' + from.map(v => Math.round(v).toString(16).padStart(2, '0')).join('')

/** How tall a column's heading is, and where the strip its controls stand in starts, from the heading's top. */
export const STUDIO_BAR = 56
/** Under the counter, so the strip (HEADER_TARGET, 44) ends as far above the first card (LANE_TOP) as it always did. */
export const STUDIO_STRIP = 48
/** How far a heading's words stand in from its left end, beyond the 5 every left-set note keeps. */
export const STUDIO_NAME_INSET = 8

/**
 * A board of columns' header: the heading is as wide as the column's cards, and its counter stands in it, on the right,
 * level with the name. The strip a finger needs for the controls starts under the name and the counter, over the heading's
 * blank foot, so the room kept for the controls shows as a small gap and nothing moves when they come. The color button,
 * whose slot the heading fills, stands in that strip (ruleControls.ts).
 */
export function laneHeaderStudio(x: number, y: number, counterWidth: number, noteWidth = 228, counterHeight = 22) {
  const width = Math.min(84, counterWidth), height = Math.min(36, counterHeight)
  const label: HeaderBox = { x: x + 8, y: y + 6, width: noteWidth, height: STUDIO_BAR }
  const value: HeaderBox = { x: label.x + noteWidth - width - 8, y: label.y + Math.round((STUDIO_BAR - height) / 2), width, height }
  return { label, value, strip: { x: x + 8, y: label.y + STUDIO_STRIP, width: noteWidth, height: 44 } }
}

const leftSet = (width: number) => ({ textXAlign: 'left', textInset: { left: STUDIO_NAME_INSET / width } })

/**
 * A card's paper: its column's own, much nearer white, with a thin edge that stands 3:1 off the column (cardEdge), and so off
 * the paper too, so one sees at a glance what can be picked up. A column with no plain color gives white paper, its edge gray.
 */
export function studioPaper(column: unknown, { cardEdge }: Pick<StudioTools, 'cardEdge'>): { fill: string; edge: string } {
  const rgb = channels(column)
  if (!rgb) return { fill: '#ffffff', edge: '#7f8a84' }
  // A dark column's cards are white paper too, their edge a light shade of it.
  const light = rgb[0] * 0.21 + rgb[1] * 0.72 + rgb[2] * 0.07 < 168 ? toWhite(rgb, 0.7) : rgb
  return { fill: hex(toWhite(light, 0.6)), edge: cardEdge(hex(light))! }
}

type Options = Record<string, any>

/** A tray in one row: its heading's width, a card's width and the way from one card to the next, a row's height, its edge. */
const MAP_TRAY_HEAD = 160, TRAY_HEAD = 200, TRAY_EDGE = 14, CARD_WIDTH = 208, CARD_STEP = 220, CARD_ROW = 88, TRAY_GAP = 16, MAP_STEP = 36, MAP_PITCH = 244
const trayAcross = (width: number, head: number) => Math.max(1, Math.floor((width - head - 24) / CARD_STEP))

/**
 * A board whose cards wait in a tray (a poll, a scale, a prediction, a flow to put together): the tray lies under the
 * columns as one row over their full width, its heading at its left, so every card has a short way up. Not for a ranking,
 * for fewer than three columns beside the tray, or where the columns still wrap without it (a phone): there the tray stays a column.
 * On a phone (`perRow` 1) a map's steps lie one under the other instead, its pieces under them.
 * `least`: how many cards each column has room for, by its place on the board. `held`: how many it had when the card now in
 * the hand was picked up, so the tray stays where it is until that card is let go.
 */
export function layUnder(board: Workshop, places: WorkshopLanePlace[], least: (index: number) => number, held?: number[], perRow?: number): void {
  const at = board.lanes.findIndex(lane => lane.id === board.quiz?.tray), tray = places[at], over = places.filter(place => place !== tray)
  const map = board.lanes[0].station
  /** A step's height with the cards it had when the one in the hand was picked up. */
  const kept = (place: WorkshopLanePlace) => place.height + (held ? Math.max(1, held[places.indexOf(place)]) - Math.max(1, least(places.indexOf(place))) : 0) * CARD_ROW
  if (map && perRow === 1) {
    // A phone: one stage of the way under the other over the screen's width, the ways out of a choice side by side (so an
    // arrow never runs through a step it doesn't lead to), the pieces last.
    const stage = (place: WorkshopLanePlace) => place === tray ? 9 : place.column, stages = places.map(stage)
    let y = 0
    for (const now of [...new Set(stages)].sort((a, b) => a - b)) {
      const side = places.filter((_, n) => stages[n] === now).sort((a, b) => a.row - b.row), width = side.length > 1 ? 165 : 342
      let next = 0
      side.forEach((place, i) => {
        Object.assign(place, { x: i * 177, y, width })
        next = Math.max(next, y + kept(place) + MAP_STEP)
      })
      y = next
    }
    places.forEach((place, n) => Object.assign(place, { column: Math.round(place.x / 177), row: [...new Set(stages)].filter(other => other < stages[n]).length }))
    return
  }
  // A row of a map's steps is only as tall as its fullest step (without the look, as the fullest of the whole map).
  if (map) [0, 1, 2].reduce((y, row) => {
    const now = places.filter(place => place.row === row)
    now.forEach(place => { place.y = y })
    return y + Math.max(0, ...now.map(kept)) + MAP_STEP
  }, 0)
  if (!tray || board.rank || over.length < 3 || !map && places.filter(place => !place.row).length < over.length) return
  const cards = (n: number) => n === at ? 1 : Math.max(1, least(n)), before = (n: number) => n === at || !held ? cards(n) : Math.max(1, held[n])
  const down = (place: WorkshopLanePlace, n: number) => place === tray ? 0 : map ? place.y + place.height + (before(n) - cards(n)) * CARD_ROW : 98 + before(n) * CARD_ROW
  const y = Math.max(...places.map(down)) + TRAY_GAP
  if (!map) over.forEach((place, i) => Object.assign(place, { x: i * place.width, y: 0, column: i, row: 0, height: 98 + Math.max(...places.map((_, n) => cards(n))) * CARD_ROW }))
  const head = map ? MAP_TRAY_HEAD : TRAY_HEAD, x = Math.min(...over.map(place => place.x)), width = Math.max(...over.map(place => place.x + place.width)) - x
  Object.assign(tray, { x, y, width, height: Math.ceil(Math.max(1, least(at)) / trayAcross(width, head)) * CARD_ROW - 12 + 2 * TRAY_EDGE,
    column: 0, row: 1 + Math.max(...over.map(place => place.row)), head })
}

/** The notes of a tray that lies in one row: its paper over its whole width, its cards side by side after its heading. */
function layTray(notes: Map<unknown, Options>, board: Workshop, { laneId, width, head = 0 }: WorkshopLanePlace, tools: StudioTools, style: WorkshopNoteStyle) {
  const column = notes.get('column-' + laneId)!, across = trayAcross(width, head)
  column.width = width - 4
  column.vectorPath = tools.box(column.width, column.height, (style.cornerRadius ?? -2) + 2)
  board.cards.filter(card => card.laneId === laneId).forEach((card, i) => {
    const o = notes.get('card-' + card.id)!
    Object.assign(o, { xPos: column.xPos + head + 22 + (i % across) * CARD_STEP, yPos: column.yPos + TRAY_EDGE + Math.floor(i / across) * CARD_ROW, width: CARD_WIDTH })
    o.vectorPath = tools.box(o.width, o.height, style.cornerRadius ?? 0)
  })
}
/** One card put on `column`'s paper; a card with a color of its own (`own`) keeps it and takes the thin edge. */
function onPaper(o: Options, column: unknown, own: unknown, board: Workshop, style: WorkshopNoteStyle, tools: StudioTools) {
  delete o.filters
  o.borderWidth = 1
  // (a designed slate's palette names the cards' fill, edge and words itself)
  if (board.appearance?.palette) return
  const { fill, edge } = studioPaper(own ? o.backgroundColor : column, tools)
  Object.assign(o, { borderColor: edge }, !own && !style.backgroundColor && { backgroundColor: fill }, !own && style.textColor && { foregroundColor: style.textColor })
}

/** A board of columns' notes (or a map's: studioMap) put in the studio look: its headings (`bars`: they hold their counts) and its plain cards. */
export function studioColumns(nodes: NodeJSON[], board: Workshop, places: WorkshopLanePlace[], style: WorkshopNoteStyle, size: number, bars: boolean, tools: StudioTools): void {
  if (board.lanes[0].station) return studioMap(nodes, board, places, style, size, tools)
  const notes = new Map(nodes.map(({ options }) => [options.id, options as Options]))
  for (const { id, label } of board.lanes) {
    const head = notes.get('lane-' + id)!, column = notes.get('column-' + id)!, tray = places.find(place => place.laneId === id && place.head)
    if (tray) layTray(notes, board, tray, tools, style)
    if (bars && style.laneNames !== 'wrap') {
      const count = notes.get('caption-' + id)!, ink = count.foregroundColor
      // A full column's count is its rule at work: in the heading's own color it would vanish in the heading, so it stands out dark.
      if (count.backgroundColor === head.backgroundColor) Object.assign(count, { backgroundColor: ink, foregroundColor: head.backgroundColor })
      const fit = (from: number) => tools.fitName(label, from, count.xPos - head.xPos - 18 - STUDIO_NAME_INSET, head.height - 8), name = fit(size + 2)
      Object.assign(head, board.appearance?.headerSize ? fit(Math.min(36, Math.round(name.fontSize * 1.3))) : name, leftSet(head.width), !board.appearance?.headers && !board.appearance?.palette && { borderWidth: 0 })
    }
    if (!style.card || style.cardDefault) for (const card of board.cards) if (card.laneId === id && !card.look) {
      const o = notes.get('card-' + card.id)!
      onPaper(o, column.backgroundColor, false, board, style, tools)
      if (style.cornerRadius !== undefined) o.vectorPath = tools.box(o.width, o.height, style.cornerRadius)
    }
  }
}

/**
 * A map's notes put in the studio look: each step stands on its heading's own color made pale, its name set from the left,
 * and the pieces of a flow to put together are cards like any other. A decision path's token keeps its color, with an edge.
 */
function studioMap(nodes: NodeJSON[], board: Workshop, places: WorkshopLanePlace[], style: WorkshopNoteStyle, size: number, tools: StudioTools): void {
  const notes = new Map(nodes.map(({ options }) => [options.id, options as Options]))
  for (const { id, label } of board.lanes) {
    const place = places.find(item => item.laneId === id)!, tray = place.head && place, wider = tray ? 0 : place.width - MAP_PITCH
    const head = notes.get('lane-' + id)!, column = notes.get('column-' + id)!, rgb = channels(head.backgroundColor)
    if (!board.appearance?.palette && rgb) {
      Object.assign(column, { backgroundColor: hex(toWhite(rgb, 0.6)), borderColor: hex(toWhite(rgb, 0.1)), borderStyle: 'solid' })
      if (!board.appearance?.headers) head.borderWidth = 0
    }
    if (wider) for (const o of [head, column, notes.get('caption-' + id)!, ...board.cards.filter(card => card.laneId === id).map(card => notes.get('card-' + card.id)!)]) {
      o.width += wider
      o.vectorPath = tools.box(o.width, o.height, (style.cornerRadius ?? 0) + (o === column && style.cornerRadius !== undefined ? 2 : 0))
    }
    if (wider) Object.assign(head, tools.fitName(label, size, head.width - 16, head.height - 14))
    if (tray) {
      Object.assign(head, { width: tray.head }, tools.fitName(label, size, tray.head! - 16, head.height - 8))
      head.vectorPath = tools.box(head.width, head.height, style.cornerRadius ?? 0)
      layTray(notes, board, tray, tools, style)
    }
    Object.assign(head, leftSet(head.width))
    for (const card of board.cards) if (card.laneId === id && !card.look) onPaper(notes.get('card-' + card.id)!, column.backgroundColor, !board.quiz, board, style, tools)
  }
}

/**
 * A kit's notes (`nodes`, one per part) put in the studio look: a heading reaches the end of its column (its words still
 * stop before its color button's slot, where that button stands over the heading's blank end), all the headings of a board
 * in the one size its longest name fits at, a count under its heading's first letter, and a plain card in the paper of the
 * column it lies in.
 */
export function studioNotes(nodes: NodeJSON[], parts: PartPlace[], board: Workshop, style: WorkshopNoteStyle, tools: StudioTools): void {
  const corner = style.cornerRadius ?? 0
  const notes = nodes.map(({ options }, i) => { const { name } = parts[i], at = name.indexOf('-'); return { o: options as Options, part: parts[i], kind: name.slice(0, at), lane: name.slice(at + 1) } })
  const of = (kind: string) => notes.filter(note => note.kind === kind)
  const columns = of('column'), heads = of('lane'), counts = of('caption')
  for (const { o } of columns) {
    // A line and its tray stand each on a pale paper of its own, as a board's columns do.
    if (board.kind === 'axis' && !board.appearance?.palette) Object.assign(o, o.yPos === Math.min(...columns.map(c => c.o.yPos)) ? { backgroundColor: '#ecf5f2' } : { backgroundColor: '#fdf2de', borderWidth: 0 })
    o.vectorPath = tools.box(o.width, o.height, corner + 2)
  }
  const rooms = heads.map(({ o, part, lane }) => {
    const { x, y, width, height } = part, right = x + width, end = right + 48, column = columns.find(c => c.lane === lane)?.part
    const count = counts.filter(c => c.lane === lane)
    // A stage or a nest's column: to the column's end, less the room kept on its left. A plan's row runs on under its
    // days, so its team's name takes only its button's slot (HEADER_SLOT, 48).
    const wide = !style.lesson && column && end <= column.x + column.width && !count.some(({ part: p }) => p.y < y + height && p.y + p.height > y && p.x < end && p.x + p.width > right)
    if (wide) o.width = board.kind === 'pipeline' || board.kind === 'nest' ? Math.max(end - x, column.width - 2 * (x - column.x)) : end - x
    o.vectorPath = part.vectorPath ?? tools.box(o.width, o.height, corner)
    if (wide) for (const note of [{ o, part }, ...count]) if (!note.part.textXAlign) Object.assign(note.o, leftSet(note.o.width))
    return board.kind === 'axis' ? columns[0].part.width - 180 : width - 12 - (wide ? STUDIO_NAME_INSET : 0)
  })
  const fit = (size: number) => heads.map(({ o }, i) => tools.fitName(o.name, size, rooms[i], o.height - 6))
  const size = Math.min(...fit(Math.min(...heads.map(({ part }) => part.fontSize ?? style.fontSize ?? 14))).map(name => name.fontSize))
  fit(size).forEach((name, i) => Object.assign(heads[i].o, name))
  // A line's names and counts are one size: a name 20 from the left edge, its count 20 from the right one.
  if (board.kind === 'axis') for (const { o, kind } of [...heads, ...counts]) {
    const { xPos, width } = columns[0].o, name = kind === 'lane', w = name ? width - 160 : 136
    Object.assign(o, leftSet(w), { fontSize: size, width: w, xPos: name ? xPos + 12 : xPos + width - 148, vectorPath: tools.box(w, o.height, corner) }, !name && { textXAlign: 'right', textInset: { right: STUDIO_NAME_INSET / w } })
  }
  if (style.card && !style.cardDefault) return
  for (const { o, part } of of('card')) {
    if (part.line !== undefined || part.image) continue
    const x = part.x + part.width / 2, y = part.y + part.height / 2
    const on = columns.find(({ part: c }) => x >= c.x && x <= c.x + c.width && y >= c.y && y <= c.y + c.height)
    // (#fffdf6: PLAIN_CARD_FILL, a card the kit leaves plain)
    onPaper(o, on?.o.backgroundColor, part.fill && part.fill !== '#fffdf6', board, style, tools)
    if (part.lineWidth !== undefined) o.borderWidth = part.lineWidth
    if (!part.marker && !part.vectorPath) o.vectorPath = tools.box(o.width, o.height, corner)
  }
}

/** Whether a bar holds its words at 12px or more, on at most two lines and with no word cut (a bar's box less its padding). */
function barHolds(words: string, width: number, height: number): boolean {
  const room = Math.floor((width - 12) / (12 * 0.58)), most = Math.min(2, Math.floor((height - 4) / (12 * 1.3)))
  let lines = 1, used = 0
  for (const word of words.split(' ')) {
    if (word.length > room) return false
    if (used && used + 1 + word.length > room) { lines++; used = word.length } else used += (used ? 1 : 0) + word.length
  }
  return lines <= most
}

/**
 * A plan's bars too short for their names (`parts`, a card's bar each): the name leaves the bar and stands beside it, past
 * the bar's end, or before its start where the plan (`width`) ends too soon. Each such bar's words by its part's name, and
 * how far they reach past the bar's end (`past`), where the plan's other words begin.
 */
export function shortBars(parts: PartPlace[], width: number) {
  const beside = new Map<string, { t: 'text'; x: number; y: number; text: string; size: number; anchor: 'start' | 'end'; past: number }>()
  for (const part of parts) {
    const text = part.text
    if (!part.name.startsWith('card-') || !text || barHolds(text, part.width, part.height)) continue
    const wide = Math.ceil(text.length * 13 * 0.58), end = part.x + part.width + 10, right = end + wide <= width - 4
    beside.set(part.name, { t: 'text', x: right ? end : part.x - 10, y: part.y + part.height / 2 + 4, text, size: 13, anchor: right ? 'start' : 'end', past: right ? wide : 0 })
    part.text = ''
  }
  return beside
}
