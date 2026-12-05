// Nest kit (dragology final.md §3.4, §3.5, §5 gaps 2, 5, 6): lists in lists on a live slate, as real notes.
// Three layouts of one board: piles (clusters: a pile's notes stacked under it, piles side by side, ranked by
// the rank rule), a tree (outcome over opportunities over solutions, joined by lines) and, on a phone, an
// outline (44px rows, indented by depth). A held card is carried by Dragology to the nearest place the rules
// allow (d.closest over every legal slot under every card, withFloating, whenFar); everything under it comes
// with it. Held over a card it may not go under, the rule says why. Let go in empty space on the piles, the
// empty-drop rule says where it goes (a new pile, or the tray). In an outline a card dragged right goes
// under the row above it, and left comes out: indent and outdent are where the card is let go.
import {
  applyWorkshopEdits, type BoardLayerState, type PartPlace, type Workshop, type WorkshopBoardKit, type WorkshopBoardLayout, type WorkshopCard, type WorkshopEdit,
} from '../workshops/model'
import { nestRules, checkNest, nestAreas, nestCardText, nestEmptyDrop, nestKids, nestLegal, nestPlace, nestRoots, nestSubtree, type NestSpot } from '../workshops/nest'
import { nestAxes, nestQuadrants, nestScores, quadrantOf } from '../workshops/nestPlus'
import { createBoardLayer, layerInk, type LayerShape } from '../workshops/boardLayer'
import type { DropTarget } from '../workshops/dropCues'
import { appearanceEditsBetween } from '../workshops/model'
import { headlessDrag, inside, partsGeometry } from '../workshops/boardSpecs'
import { overInk, tint, withMark } from './shared'
import { partNotes } from './readouts'
import { HEADER_SLOT } from '../workshops/laneHeader'

const fills: Record<string, string> = { pile: '#fbdfac', theme: '#efd7dc', outcome: '#d5e9e3', opportunity: '#dedef4', problem: '#efd7dc', cause: '#fbdfac', action: '#dcebf3',
  objective: '#d5e9e3', 'key result': '#dedef4', initiative: '#dcebf3', manager: '#d5e9e3', 'open role': '#f3eee0', designer: '#efd7dc' }
const fillOf = (card: WorkshopCard) => fills[card.role ?? ''] ?? '#fffdf6'
const CARD = 64, GAP = 8, TRAY = 220, TOP = 84
/** Learn mode (layout.lesson) on a tree: its words a size up and its cards grown to hold them; an empty tray folds. */
const LESSON_TYPE = 1.3
/** Learn mode on a phone (an outline in lesson): a stop framed from a little further out than one to one, so a size up. */
const OUTLINE_LESSON_TYPE = 1.35
/**
 * Learn mode's tree is set closer: a card's words on two lines need less than the editor's card height, and the rise from
 * one level to the next is the card and a short stem, so a tree four deep and a full tray frame closer at a course stop.
 */
const LESSON_CARD = 54, LESSON_STEM = 30
const squareFills: Record<string, string> = { 'do-now': '#d5e9e3', plan: '#dedef4', later: '#f3eee0', skip: '#efd7dc' }

type Shape = 'clusters' | 'tree' | 'outline' | 'matrix'
// A 2 by 2 is a square on a phone too (a 358 px one); the other layouts are an outline there.
const shapeOf = (board: Workshop, layout: WorkshopBoardLayout): Shape => board.nest?.layout === 'matrix' ? 'matrix' : layout.narrow ? 'outline' : board.nest?.layout ?? 'clusters'
/** Owners drawn as a row of teams above a tree (a card dropped on one goes to that team). Not on a phone: there, chat. */
const ownersShown = (board: Workshop, layout: WorkshopBoardLayout) => !layout.narrow && Boolean(board.nest?.owners?.length) && board.nest?.layout === 'tree'

/** A 2 by 2's geometry: the square, and the size of a card on it. */
function square(layout: WorkshopBoardLayout) {
  const narrow = Boolean(layout.narrow)
  const size = narrow ? Math.max(260, Math.min(358, (layout.width ?? 358) - 16)) : 560
  return { narrow, size, left: narrow ? 8 : TRAY + 16, top: narrow ? 56 : TOP + 26, w: narrow ? 92 : 136, h: narrow ? 34 : 44 }
}
/** Where a card with these scores is drawn on the square (its box), nudged when another card has the same scores. */
function scoreBox(g: ReturnType<typeof square>, x: number, y: number, nudge = 0) {
  const cx = g.left + x / 10 * g.size, cy = g.top + (10 - y) / 10 * g.size
  return { x: Math.min(g.left + g.size - g.w, Math.max(g.left, cx - g.w / 2 + nudge)), y: Math.min(g.top + g.size - g.h, Math.max(g.top, cy - g.h / 2 + nudge)) }
}
/** The scores a card's box at this point means. */
function scoresAt(g: ReturnType<typeof square>, box: { x: number; y: number }) {
  const clamp = (n: number) => Math.max(0, Math.min(10, Math.round(n)))
  return { x: clamp((box.x + g.w / 2 - g.left) / g.size * 10), y: clamp(10 - (box.y + g.h / 2 - g.top) / g.size * 10) }
}

/** The cards in drawing order: the top of an area (ranked), each followed by what is under it. */
function walk(board: Workshop, laneId: string): { card: WorkshopCard; depth: number }[] {
  const out: { card: WorkshopCard; depth: number }[] = []
  const visit = (card: WorkshopCard, depth: number) => {
    out.push({ card, depth })
    for (const kid of nestKids(board, card.id)) visit(kid, depth + 1)
  }
  for (const root of nestRoots(board, laneId)) visit(root, 0)
  return out
}

// A card's words come from the rules module (what a pile counts), so the drawing and every sentence agree.
const text = (board: Workshop, card: WorkshopCard) => withMark(nestCardText(board, card), card)

/** Where every note of a nest board goes, in board coordinates. */
export function nestLayout(board: Workshop, layout: WorkshopBoardLayout = {}): { parts: PartPlace[]; width: number; height: number } {
  const shape = shapeOf(board, layout)
  const { main, tray } = nestAreas(board)
  const parts: PartPlace[] = []
  // Learn mode on a tree: a size up (a course stop is framed from further out than a team slate is worked at).
  const t = layout.lesson && shape === 'tree' ? LESSON_TYPE : layout.lesson && shape === 'outline' ? OUTLINE_LESSON_TYPE : 1, r = (n: number) => Math.round(n * t)
  // Learn mode on a phone (an outline in lesson) is set closer: its rows 6 apart and its header and foot short, so an
  // outline answered (every card a row) still frames close enough to read.
  const closeOutline = Boolean(layout.lesson) && shape === 'outline'
  const header = (laneId: string, x: number, y: number, width: number, caption: string) => {
    // The name leaves its color button's slot on its right (laneHeader.ts): no control covers it.
    parts.push({ name: 'lane-' + laneId, x, y, width: width - HEADER_SLOT, height: r(40), text: board.lanes.find(lane => lane.id === laneId)!.label, fill: laneId === tray ? '#e9e5da' : '#d5e9e3', fontSize: r(16) })
    parts.push({ name: 'caption-' + laneId, x, y: y + r(closeOutline ? 41 : 44), width, height: r(26), text: caption, fill: 'transparent', lineWidth: 0, fontSize: r(14) })
  }
  const caption = (laneId: string) => nestRules.caption(board, laneId)
  const card = (item: WorkshopCard, x: number, y: number, width: number, height = CARD) =>
    parts.push({ name: 'card-' + item.id, x, y, width, height, text: text(board, item), fill: fillOf(item), fontSize: r(14) })

  if (shape === 'matrix') {
    // The square, split in four at the middle score; each card where its scores put it; the tray beside it (under it on a phone).
    const g = square(layout), axes = nestAxes(board)!
    const limitOf = (id: string) => (board.behaviour?.rules ?? []).find(rule => rule.on && rule.kind === 'quadrant' && rule.quadrant === id) as { max: number } | undefined
    for (const q of nestQuadrants) {
      const x = g.left + (q.high[0] ? g.size / 2 : 0), y = g.top + (q.high[1] ? 0 : g.size / 2)
      const n = board.cards.filter(item => quadrantOf(board, item) === q.id).length, limit = limitOf(q.id)
      parts.push({ name: 'column-q-' + q.id, x, y, width: g.size / 2, height: g.size / 2, fill: tint(squareFills[q.id], 0.35), line: tint(squareFills[q.id], 0.1) })
      parts.push({ name: 'caption-q-' + q.id, x: x + 6, y: y + (q.high[1] ? 6 : g.size / 2 - 32), width: g.size / 2 - 12 - HEADER_SLOT, height: 26, fill: 'transparent', lineWidth: 0, fontSize: g.narrow ? 12 : 14,
        text: q.label + ' · ' + (limit ? n + ' / ' + limit.max : String(n)), ...(limit && n > limit.max && { ink: overInk.ink }) })
    }
    parts.push({ name: 'caption-axis-y', x: g.left, y: g.top - 26, width: 200, height: 22, text: '↑ ' + axes.y.label, fill: 'transparent', lineWidth: 0, fontSize: 13 })
    parts.push({ name: 'caption-axis-x', x: g.left + g.size - 200, y: g.top + g.size + 4, width: 200, height: 22, text: axes.x.label + ' →', fill: 'transparent', lineWidth: 0, fontSize: 13 })
    const seen = new Map<string, number>()
    for (const item of board.cards) {
      const at = nestScores(board, item)
      if (!at) continue
      const key = at.x + ':' + at.y, nudge = (seen.get(key) ?? 0) * 8
      seen.set(key, (seen.get(key) ?? 0) + 1)
      const box = scoreBox(g, at.x, at.y, nudge)
      parts.push({ name: 'card-' + item.id, x: box.x, y: box.y, width: g.w, height: g.h, text: text(board, item), fill: '#fffdf6', fontSize: g.narrow ? 11 : 13 })
    }
    const loose = walk(board, tray)
    let width: number, height: number
    if (g.narrow) {
      let y = g.top + g.size + 34
      header(tray, 8, y, g.size, caption(tray))
      y += 76
      loose.forEach(({ card: item }) => { card(item, 8, y, g.size, 40); y += 46 })
      width = g.size + 16; height = y + 10
      parts.unshift({ name: 'column-' + tray, x: 2, y: g.top + g.size + 30, width: width - 4, height: height - g.top - g.size - 30, fill: tint('#e9e5da', 0.5), line: tint('#e9e5da', 0.1) })
    } else {
      header(tray, 8, 6, TRAY - 16, caption(tray))
      loose.forEach(({ card: item }, i) => card(item, 8, TOP + i * (CARD + GAP), TRAY - 16))
      width = g.left + g.size + 16
      height = Math.max(TOP + Math.max(1, loose.length + 1) * (CARD + GAP), g.top + g.size + 34)
      parts.unshift({ name: 'column-' + tray, x: 2, y: 0, width: TRAY - 4, height, fill: tint('#e9e5da', 0.5), line: tint('#e9e5da', 0.1) })
    }
    header(main, g.left, g.narrow ? 0 : 6, g.narrow ? g.size : Math.min(g.size, 640), caption(main))
    // The header's caption sits where the up axis is named: the square says it.
    parts.splice(parts.findIndex(part => part.name === 'caption-' + main), 1)
    parts.unshift({ name: 'column-' + main, x: g.left - 6, y: g.narrow ? 0 : 0, width: g.size + 12, height: g.top + g.size + 30, fill: tint('#d5e9e3', 0.75), line: tint('#d5e9e3', 0.1) })
    return { parts, width, height }
  }

  if (shape === 'outline') {
    // One column: the board's rows, then the tray's. A row's indent is its depth.
    const width = Math.max(300, layout.width ?? 358)
    let y = 0
    // In learn mode the tray's cards wait two to a row (nothing is under anything in a tray, and a card let go anywhere
    // in it goes back), so a phone frames a tree of nine cards closer; the board's own rows stay one to a row.
    const lessonOutline = Boolean(layout.lesson)
    const pitch = lessonOutline ? r(48) : r(52)
    for (const laneId of [main, tray]) {
      const top = y
      header(laneId, 8, y + 6, width - 16, caption(laneId))
      y += lessonOutline ? r(76) : r(82)
      const rows = walk(board, laneId)
      if (lessonOutline && laneId === tray) {
        const half = Math.floor((width - 24) / 2)
        rows.forEach(({ card: item }, i) => card(item, 8 + (i % 2) * (half + 8), y + Math.floor(i / 2) * pitch, half, r(44)))
        y += Math.ceil(rows.length / 2) * pitch
      } else {
        for (const { card: item, depth } of rows) {
          card(item, 8 + 20 * depth, y, width - 16 - 20 * depth, r(44))
          y += pitch
        }
      }
      y += lessonOutline ? r(12) : r(44)
      parts.unshift({ name: 'column-' + laneId, x: 2, y: top, width: width - 4, height: y - top, fill: tint(laneId === tray ? '#e9e5da' : '#d5e9e3', 0.6), line: tint('#d5e9e3', 0.1) })
      y += 10
    }
    return { parts, width, height: y }
  }

  // The tray, down the left. In learn mode an empty one folds to its header: still a place to drop a card back.
  const lessonTree = Boolean(layout.lesson) && shape === 'tree'
  const tw = r(TRAY), top0 = r(TOP), ch = lessonTree ? r(LESSON_CARD) : r(CARD)
  const loose = walk(board, tray)
  const folded = Boolean(layout.lesson) && !loose.length
  header(tray, 8, 6, tw - 16, caption(tray))
  loose.forEach(({ card: item }, i) => card(item, 8, top0 + i * (ch + GAP), tw - 16, ch))
  // (a lesson's tray keeps no empty slot under its last card: a card let go anywhere on it goes back, and the stop is
  // framed a row closer for it)
  const trayHeight = folded ? top0 + 8 : top0 + Math.max(1, loose.length + (lessonTree ? 0 : 1)) * (ch + GAP)
  const left = tw + 16
  let width: number, height: number
  if (shape === 'clusters') {
    // Piles side by side, four to a row; each pile's cards stacked under it, indented by depth.
    const pitch = 220, perRow = 4, roots = nestRoots(board, main)
    let y = TOP, rowHeight = 0
    roots.forEach((root, i) => {
      if (i && i % perRow === 0) { y += rowHeight + 16; rowHeight = 0 }
      const x = left + (i % perRow) * pitch
      let at = y
      const block = (item: WorkshopCard, depth: number) => {
        card(item, x + 12 * depth, at, 208 - 12 * depth, depth ? CARD : 56)
        at += (depth ? CARD : 56) + 6
        for (const kid of nestKids(board, item.id)) block(kid, depth + 1)
      }
      block(root, 0)
      rowHeight = Math.max(rowHeight, at - y)
    })
    // Room after the last pile: empty space, where a card let go starts a pile (or goes to the tray).
    width = left + perRow * pitch + 8
    height = Math.max(trayHeight, y + rowHeight + CARD + 40)
    header(main, left, 6, Math.min(width - left - 8, 640), caption(main))
  } else {
    // A tree: each card centred over what is under it; the leaves side by side. With owners, their teams in a row above it.
    const step = r(192), rise = ch + r(lessonTree ? LESSON_STEM : 44)
    const owners = ownersShown(board, layout) ? board.nest!.owners! : []
    const top = top0 + (owners.length ? 64 : 0)
    owners.forEach((owner, i) => {
      const n = board.cards.filter(item => item.owner === owner.id).length
      parts.push({ name: 'caption-owner-' + owner.id, x: left + i * 152, y: TOP - 4, width: 140, height: 52, text: owner.label + '\n' + n, fill: '#f3eee0', fontSize: 14 })
    })
    let next = 0, deepest = 0
    const place = (item: WorkshopCard, depth: number): number => {
      deepest = Math.max(deepest, depth)
      const kids = nestKids(board, item.id)
      const xs = kids.map(kid => place(kid, depth + 1))
      const slot = xs.length ? (xs[0] + xs[xs.length - 1]) / 2 : next++
      card(item, left + slot * step, top + depth * rise, r(176), ch)
      return slot
    }
    for (const root of nestKids(board, null, main)) place(root, 0)
    width = left + Math.max(3, next, owners.length * 152 / step) * step + 8
    // (a lesson keeps a short foot under its deepest level: nothing is dropped below a tree's last row)
    height = Math.max(trayHeight, top + (deepest + 1) * rise + r(lessonTree ? 24 : 56))
    header(main, left, 6, Math.min(width - left - 8, 640), caption(main))
  }
  parts.unshift({ name: 'column-' + main, x: left - 6, y: 0, width: width - left + 4, height, fill: tint('#d5e9e3', 0.75), line: tint('#d5e9e3', 0.1) },
    { name: 'column-' + tray, x: 2, y: 0, width: tw - 4, height: folded ? trayHeight : height, fill: tint('#e9e5da', 0.5), line: tint('#e9e5da', 0.1), ...(folded && { borderStyle: 'dashed' as const }) })
  return { parts, width, height }
}

/** The lines of a tree: from each card down to each card under it. */
function paint(board: Workshop, state: BoardLayerState): LayerShape[] {
  if (shapeOf(board, state.layout) !== 'tree') return []
  const { parts } = nestLayout(board, state.layout)
  const at = new Map(parts.map(part => [part.name, part]))
  return board.cards.flatMap((card): LayerShape[] => {
    const from = card.parentId && at.get('card-' + card.parentId), to = at.get('card-' + card.id)
    if (!from || !to) return []
    const x1 = from.x + from.width / 2, y1 = from.y + from.height, x2 = to.x + to.width / 2, y2 = to.y, mid = (y1 + y2) / 2
    return [{ t: 'path' as const, d: `M ${x1} ${y1} V ${mid} H ${x2} V ${y2}`, color: layerInk.week, width: 2 }]
  }).concat(truthShapes(board, at))
}

/**
 * The expert tree, for one learner once graded (Workshop.truth, learnBoards.ts; never on the board): a ghost connector
 * from each card's right parent, and for a card that is not under it a dashed hint from the card to that parent, with
 * an arrowhead at the parent. Nothing at all without the truth.
 */
export function truthShapes(board: Workshop, at: Map<string, PartPlace>): LayerShape[] {
  if (board.truth?.t !== 'parents') return []
  const out: LayerShape[] = []
  for (const [cardId, parentId] of Object.entries(board.truth.parent)) {
    if (parentId === null) continue
    const card = board.cards.find(item => item.id === cardId)
    const from = at.get('card-' + parentId), to = at.get('card-' + cardId)
    if (!card || !from || !to) continue
    const x1 = from.x + from.width / 2, y1 = from.y + from.height, x2 = to.x + to.width / 2, y2 = to.y
    if (card.parentId === parentId) {
      const mid = (y1 + y2) / 2
      out.push({ t: 'path', d: `M ${x1} ${y1} V ${mid} H ${x2} V ${y2}`, color: layerInk.accept, width: 5, strokeOpacity: 0.35, role: 'truth-ghost' })
      continue
    }
    // The hint: from the card (its top edge, or its side when it sits in the tray) to the bottom of its right parent.
    const sx = to.x + to.width / 2, sy = to.y, angle = Math.atan2(y1 - sy, x1 - sx) * 180 / Math.PI
    out.push({ t: 'path', d: `M ${sx} ${sy} L ${x1} ${y1}`, color: layerInk.refuse, width: 2, dash: '6 6', role: 'truth-hint', arrow: { x: x1, y: y1, angle } })
  }
  return out
}

/** The card part under a point, leaving out `skip` (the held card and what is under it). */
function cardAt(parts: PartPlace[], point: { x: number; y: number }, skip: Set<string>): string | null {
  for (let i = parts.length - 1; i >= 0; i--) {
    const part = parts[i]
    if (part.name.startsWith('card-') && !skip.has(part.name.slice(5)) && inside(part, point)) return part.name.slice(5)
  }
  return null
}

/** The card a drop on `hit` goes under: in a tree the card itself; on piles and in an outline, a pile (or a card with cards under it) itself, otherwise the card it is in. */
function underFor(board: Workshop, shape: Shape, hit: string): string | null {
  const card = board.cards.find(item => item.id === hit)!
  if (card.laneId === nestAreas(board).tray) return null
  if (shape === 'tree' || !card.parentId || board.cards.some(item => item.parentId === hit)) return hit
  return card.parentId
}

/**
 * The place a card held over `hit` means: in a tree, under it; over a pile (or a card with cards under it),
 * into it, last; over any other card, beside it: before it, or after it when held over its lower half.
 */
function spotAt(board: Workshop, shape: Shape, hit: string, point: { x: number; y: number }, part: PartPlace, cardId: string): NestSpot {
  const card = board.cards.find(item => item.id === hit)!
  const under = underFor(board, shape, hit)
  if (under === hit) return { laneId: card.laneId, under: hit, before: null }
  const parent = card.parentId ?? null
  const siblings = (parent ? nestKids(board, parent) : nestKids(board, null, card.laneId)).filter(item => item.id !== cardId)
  const lower = point.y > part.y + part.height / 2
  return { laneId: card.laneId, under: parent, before: lower ? siblings[siblings.findIndex(item => item.id === hit) + 1]?.id ?? null : hit }
}

/**
 * In a tree, the board with `cardId` under the node nearest `point` that may hold it (never the card itself nor what is
 * under it), last; within 80 of that node's box (where its children are drawn, and a little round it). Only a node level
 * with or above the point counts: let go in the gap under a node, the card goes under it, not under the child below.
 * Else null.
 */
function nearestHolder(board: Workshop, shape: Shape, parts: PartPlace[], cardId: string, point: { x: number; y: number }): Workshop | null {
  if (shape !== 'tree') return null
  const moving = new Set(nestSubtree(board, cardId)), places = nestLegal(board, cardId)
  let best: Workshop | null = null, reach = 80
  for (const part of parts) {
    const id = part.name.slice(5), place = part.name.startsWith('card-') && part.y <= point.y && !moving.has(id) && places.find(item => item.spot.under === id && item.spot.before === null)
    const d = Math.hypot(Math.max(part.x - point.x, 0, point.x - part.x - part.width), Math.max(part.y - point.y, 0, point.y - part.y - part.height))
    if (place && d <= reach) { best = place.next; reach = d }
  }
  return best
}

const same = (a: Workshop, b: Workshop) => a === b || JSON.stringify(a.cards) === JSON.stringify(b.cards)

type TrayDrop = { board: Workshop } | { refused: string; override?: { edit: WorkshopEdit; to: string } }

/**
 * Whether a point is on the board's area but on none of its cards, for a card held from the tray: where it goes is
 * nestTrayDrop's answer. In an outline the rows are the drop targets, so only an empty board counts there.
 */
function onEmptyBoard(board: Workshop, shape: Shape, parts: PartPlace[], cardId: string, point: { x: number; y: number }): boolean {
  const { main, tray } = nestAreas(board)
  if (board.cards.find(item => item.id === cardId)?.laneId !== tray) return false
  if (shape === 'outline' && nestKids(board, null, main).length) return false
  return inside(parts.find(part => part.name === 'column-' + main), point) && !cardAt(parts, point, new Set())
}

/**
 * A card from the tray let go on the board but on no card. The empty-drop rule says first (a new pile); otherwise it
 * goes to the top of the board, last, when the rules let it stand there, and an empty board always takes such a card
 * (owner, 2026-12-04: an incident review with every card in the tray took none of them back, silently). When the
 * rules refuse, the refusal says what to put there first; a board whose empty-drop rule sends far drops to the tray
 * says to let go on a card instead. Never silent: a board, or a sentence.
 */
export function nestTrayDrop(board: Workshop, cardId: string): TrayDrop | null {
  const { main, tray } = nestAreas(board)
  const card = board.cards.find(item => item.id === cardId)
  if (!card || card.laneId !== tray) return null
  const far = nestEmptyDrop(board, cardId)
  if (far) return { board: far }
  const rule = (board.behaviour?.rules ?? []).find(item => item.on && item.kind === 'emptyDrop') as { drop: string } | undefined
  if (rule?.drop === 'unsorted' && nestKids(board, null, main).length) {
    return { refused: 'A card let go on empty space goes back to ' + board.lanes[1].label + '. Let go on the card it goes under.' }
  }
  const top = nestPlace(board, cardId, { laneId: main, under: null, before: null })
  if (!top) return null
  const verdict = board.behaviour ? checkNest(board, top) : null
  if (verdict && 'refused' in verdict) {
    return { refused: verdict.refused.sentence, override: { edit: { kind: 'nest_card', card: { id: cardId }, lane: { id: main } }, to: 'to ' + board.lanes[0].label } }
  }
  return { board: top }
}

/**
 * The edits that turn one nest board into another: what a drag, a far drop, a key, a rename or a kept chat
 * change made. The server makes a whole save again from these, by the reducer, so they say everything an
 * edit can change: merges (by the alias they leave), removals, new fields, the layout, new cards (a parent
 * before what goes under it), moves (shallowest first; siblings last to first, each before its neighbour, so
 * the order comes out the same whatever keys were made), roles, sources and numbers. Moves and roles are
 * said in whichever order the rules let through (a pile moved under the outcome, then made an opportunity).
 */
export function nestEditsBetween(before: Workshop, after: Workshop): WorkshopEdit[] {
  const merges: WorkshopEdit[] = []
  const had = new Set((before.nest?.aliases ?? []).map(([from]) => from))
  for (const [from, into] of after.nest?.aliases ?? []) {
    if (!had.has(from) && before.cards.some(card => card.id === from) && !after.cards.some(card => card.id === from)) merges.push({ kind: 'merge_cards', card: { id: from }, into: { id: into } })
  }
  let base = before
  if (merges.length) {
    const made = applyWorkshopEdits(before, merges)
    if (!('refused' in made)) base = made.workshop
  }
  const was = new Map(base.cards.map(card => [card.id, card]))
  const done = new Set<string>()
  const starts: WorkshopEdit[] = [], removes: WorkshopEdit[] = [], fields: WorkshopEdit[] = [], adds: WorkshopEdit[] = []
  const moves: WorkshopEdit[] = [], roles: WorkshopEdit[] = [], rest: WorkshopEdit[] = []
  // A pile a far drop started, with the one card in it: start_pile.
  for (const pile of after.cards) {
    if (was.has(pile.id) || pile.parentId || pile.role !== 'pile') continue
    const kids = after.cards.filter(card => card.parentId === pile.id)
    if (kids.length !== 1 || !was.has(kids[0].id)) continue
    starts.push({ kind: 'start_pile', card: { id: kids[0].id }, ...(pile.label !== 'New pile' && { label: pile.label }) })
    done.add(pile.id).add(kids[0].id)
  }
  for (const card of base.cards) if (!after.cards.some(item => item.id === card.id)) removes.push({ kind: 'remove_card', card: { id: card.id } })
  for (const field of after.nest?.fields ?? []) {
    if (!(base.nest?.fields ?? []).some(item => item.id === field.id)) fields.push({ kind: 'add_field', label: field.label, ...(field.currency && { currency: field.currency }), ...(field.flag && { flag: true }) })
  }
  for (const field of after.nest?.fields ?? []) {
    const old = (base.nest?.fields ?? []).find(item => item.id === field.id)
    if (old && old.label !== field.label) fields.push({ kind: 'rename_field', field: field.id, label: field.label })
  }
  for (const owner of after.nest?.owners ?? []) if (!(base.nest?.owners ?? []).some(item => item.id === owner.id)) fields.push({ kind: 'add_owner', label: owner.label })
  if (after.nest && base.nest?.layout !== after.nest.layout) fields.push({ kind: 'set_layout', layout: after.nest.layout as 'clusters' | 'tree' })
  // A 2 by 2: a card whose scores changed, or that came onto the square, is one score_card.
  const axes = nestAxes(after)
  const scored = new Set(axes ? after.cards.filter(card => {
    // A new card is added to the tray (a 2 by 2's add_card), so one on the square is scored too.
    const old = was.get(card.id), at = nestScores(after, card)
    if (!at || done.has(card.id)) return false
    const then = old && nestScores(base, old)
    return !then || then.x !== at.x || then.y !== at.y
  }).map(card => card.id) : [])
  const scores: WorkshopEdit[] = [...scored].map(id => { const at = nestScores(after, after.cards.find(card => card.id === id)!)!; return { kind: 'score_card', card: { id }, x: at.x, y: at.y } })
  // New cards, each after the card it goes under.
  const fresh = after.cards.filter(card => !was.has(card.id) && !done.has(card.id))
  const added = new Set<string>()
  while (added.size < fresh.length) {
    const ready = fresh.filter(card => !added.has(card.id) && (!card.parentId || !fresh.some(item => item.id === card.parentId) || added.has(card.parentId)))
    if (!ready.length) break
    for (const card of ready) {
      added.add(card.id)
      adds.push({ kind: 'add_card', lane: { id: card.laneId }, label: card.label, ...(card.parentId && { under: { id: card.parentId } }),
        ...(card.role && { role: card.role }), ...(card.source && { source: card.source }) })
    }
  }
  // Moves: the cards whose parent, area or place among their siblings changed. A card carried with the one above it keeps its parent and place.
  const depth = (id: string) => { let n = 0; for (let card = after.cards.find(item => item.id === id); card?.parentId && n < 12; card = after.cards.find(item => item.id === card!.parentId)) n++; return n }
  const siblingsIn = (board: Workshop, card: WorkshopCard) => (card.parentId ? nestKids(board, card.parentId) : nestKids(board, null, card.laneId)).map(item => item.id)
  const moved = after.cards.filter(card => {
    const old = was.get(card.id)
    if (!old || done.has(card.id) || scored.has(card.id)) return false
    if (old.parentId !== card.parentId || (old.laneId !== card.laneId && !card.parentId)) return true
    // Same parent: moved when it now sits after a different sibling than it did.
    const now = siblingsIn(after, card).filter(id => was.has(id)), then = siblingsIn(base, old).filter(id => now.includes(id))
    return now[now.indexOf(card.id) - 1] !== then[then.indexOf(card.id) - 1]
  })
  const place = new Map(moved.map(card => [card.id, siblingsIn(after, card).indexOf(card.id)]))
  moved.sort((a, b) => depth(a.id) - depth(b.id) || (a.parentId ?? a.laneId).localeCompare(b.parentId ?? b.laneId) || place.get(b.id)! - place.get(a.id)!)
  for (const card of moved) {
    const siblings = siblingsIn(after, card)
    const next = siblings[siblings.indexOf(card.id) + 1]
    moves.push({ kind: 'nest_card', card: { id: card.id }, ...(card.parentId ? { under: { id: card.parentId } } : { lane: { id: card.laneId } }), ...(next && { before: { id: next } }) })
  }
  for (const card of after.cards) {
    const old = was.get(card.id)
    if (!old || done.has(card.id)) continue
    if (old.label !== card.label) rest.push({ kind: 'rename_card', card: { id: card.id }, label: card.label })
    if (card.role && old.role !== card.role) roles.push({ kind: 'set_role', card: { id: card.id }, role: card.role })
    if (card.source && old.source !== card.source) rest.push({ kind: 'set_source', card: { id: card.id }, source: card.source })
  }
  for (const card of after.cards) {
    const old = was.get(card.id)
    for (const key of new Set([...Object.keys(old?.fields ?? {}), ...Object.keys(card.fields ?? {})])) {
      if (scored.has(card.id) && (key === axes!.x.id || key === axes!.y.id)) continue
      if (old?.fields?.[key] !== card.fields?.[key]) rest.push({ kind: 'set_field', card: { id: card.id }, field: key, value: card.fields?.[key] ?? null })
    }
  }
  // A change of team: one set_owner per card whose team changed, shallowest first, with the cards under it that went
  // with it (carry), so the server can tell a carry it works out differently (the server makes these edits from the
  // page's board, so a drop made under another carry rule is refused, never kept as shown). The teams are followed as
  // the replay makes them: a new card takes the team of what it is added under.
  const owners: WorkshopEdit[] = []
  const current = new Map<string, string | undefined>()
  const teamAtAdd = (card: WorkshopCard): string | undefined => {
    if (current.has(card.id)) return current.get(card.id)
    const parent = after.cards.find(item => item.id === card.parentId)
    const team = was.has(card.id) ? was.get(card.id)!.owner : parent ? (was.has(parent.id) ? was.get(parent.id)!.owner : teamAtAdd(parent)) : undefined
    current.set(card.id, team)
    return team
  }
  after.cards.forEach(teamAtAdd)
  for (const card of [...after.cards].sort((a, b) => depth(a.id) - depth(b.id))) {
    const from = current.get(card.id)
    if (!card.owner || card.owner === from) continue
    const under = nestSubtree(after, card.id).slice(1)
    const carry = under.filter(id => current.get(id) === from && after.cards.find(item => item.id === id)!.owner === card.owner)
    owners.push({ kind: 'set_owner', card: { id: card.id }, owner: card.owner, carry: carry.map(id => ({ id })) })
    for (const id of [card.id, ...carry]) current.set(id, card.owner)
  }
  for (const lane of after.lanes) {
    const old = base.lanes.find(item => item.id === lane.id)
    if (old && old.label !== lane.label) rest.push({ kind: 'rename_lane', lane: { id: lane.id }, label: lane.label })
  }
  if (before.title !== after.title) rest.push({ kind: 'rename_workshop', title: after.title })
  const head = [...merges, ...starts, ...removes, ...fields, ...adds]
  const tail = [...scores, ...rest, ...owners, ...appearanceEditsBetween(before, after)]
  const first = [...head, ...moves, ...roles, ...tail]
  if (!moves.length || !roles.length) return first
  const second = [...head, ...roles, ...moves, ...tail]
  return 'refused' in applyWorkshopEdits(before, first) && !('refused' in applyWorkshopEdits(before, second)) ? second : first
}

/** The team under a point (an owner's tile above a tree), or null. */
function ownerHit(board: Workshop, point: { x: number; y: number }, layout: WorkshopBoardLayout): string | null {
  if (!ownersShown(board, layout)) return null
  const part = nestLayout(board, layout).parts.find(item => item.name.startsWith('caption-owner-') && inside(item, point))
  return part ? part.name.slice('caption-owner-'.length) : null
}

/** For a drag: the board a drop on each team makes (undefined off the teams; null when the rules refuse it), worked out once per team. */
function ownerDrop(board: Workshop, cardId: string, layout: WorkshopBoardLayout) {
  const made = new Map<string, Workshop | null>()
  return (point: { x: number; y: number }): Workshop | null | undefined => {
    const team = ownerHit(board, point, layout)
    if (!team) return undefined
    if (!made.has(team)) {
      const result = applyWorkshopEdits(board, [{ kind: 'set_owner', card: { id: cardId }, owner: team }])
      made.set(team, 'refused' in result ? null : result.workshop)
    }
    return made.get(team)!
  }
}

/** A 2 by 2: what letting go at a point makes (the card at the scores its box means, or in the tray), or why not; null off the board. */
function matrixDrop(board: Workshop, cardId: string, grab: { x: number; y: number }, point: { x: number; y: number }, layout: WorkshopBoardLayout):
  { board: Workshop } | { refused: string } | null {
  const g = square(layout)
  const { parts } = nestLayout(board, layout)
  const card = board.cards.find(item => item.id === cardId)!
  if (card.laneId !== nestAreas(board).tray && inside(parts.find(part => part.name === 'column-' + nestAreas(board).tray), point)) {
    const next = nestPlace(board, cardId, { laneId: nestAreas(board).tray, under: null, before: null })
    return next ? { board: next } : null
  }
  const box = { x: point.x - grab.x, y: point.y - grab.y }
  if (!inside({ x: g.left - g.w / 2, y: g.top - g.h / 2, width: g.size + g.w, height: g.size + g.h }, { x: box.x + g.w / 2, y: box.y + g.h / 2 })) return null
  const { x, y } = scoresAt(g, box)
  const was = nestScores(board, card)
  if (was && was.x === x && was.y === y) return { board }
  const made = applyWorkshopEdits(board, [{ kind: 'score_card', card: { id: cardId }, x, y }])
  return 'refused' in made ? { refused: made.refused.reason } : { board: made.workshop }
}

/** A 2 by 2's drag: the card follows the pointer, its scores rounded to whole numbers; a square the rules keep it out of holds it where it was. */
function matrixChooser(board: Workshop, cardId: string, grab: { x: number; y: number }, layout: WorkshopBoardLayout) {
  const seen = new Map<string, Workshop>()
  return (point: { x: number; y: number }) => {
    const key = Math.round(point.x) + ':' + Math.round(point.y)
    if (!seen.has(key)) {
      const made = matrixDrop(board, cardId, grab, point, layout)
      if (seen.size > 400) seen.clear()
      seen.set(key, made && 'board' in made ? made.board : board)
    }
    return seen.get(key)!
  }
}

export const nestKit: WorkshopBoardKit = {
  laneCues: true,
  places: (board, layout) => nestLayout(board, layout),
  notes: (board, layout, origin, style) => partNotes(nestLayout(board, layout).parts, board, origin, style),
  editsBetween: nestEditsBetween,
  layer: slate => createBoardLayer(slate, paint),
  cardKeys: 'Right puts it under the card above it, Left takes it out, Up and Down move it among its neighbours.',
  label(board, part) {
    const card = board.cards.find(item => 'card-' + item.id === part)
    if (!card) return null
    const parent = board.cards.find(item => item.id === card.parentId)
    return card.label + (card.role ? ', ' + card.role : '') + (parent ? ', under ' + parent.label : ', in ' + board.lanes.find(lane => lane.id === card.laneId)!.label)
  },
  chooser(board, cardId, grab, layout = {}) {
    if (shapeOf(board, layout) === 'matrix') return matrixChooser(board, cardId, grab, layout)
    const ownerAt = ownerDrop(board, cardId, layout)
    const places = nestLegal(board, cardId)
    const legal = places.map(item => item.next)
    const { main, tray } = nestAreas(board)
    const card = board.cards.find(item => item.id === cardId)!
    const shape = shapeOf(board, layout)
    const lessonTreeOutline = shape === 'outline' && Boolean(layout.lesson) && board.nest?.layout === 'tree'
    const choose = legal.length > 1 ? headlessDrag(board, 'card-' + cardId, grab, state => partsGeometry(nestLayout(state, layout).parts), (d, state) =>
      d.closest(legal, { stickiness: 4 }).withFloating({ ghost: { opacity: 0.3 } }).whenFar(state, { gapIn: 40, gapOut: 56 })) : null
    const { parts } = nestLayout(board, layout)
    const moving = new Set(nestSubtree(board, cardId))
    let far: Workshop | null | undefined
    let fromTray: TrayDrop | null | undefined
    return point => {
      // Held over a team: the card goes to that team (and, under carry, what is under it).
      const owned = ownerAt(point)
      if (owned !== undefined) return owned ?? board
      // Held over another card: the place that card means, when the rules allow it (an outline goes by depth instead,
      // but a lesson's tree on a phone is answered as its instruction says: a card let go on a card goes under it).
      const hit = shape === 'outline' && !lessonTreeOutline ? null : cardAt(parts, point, moving)
      if (hit) {
        const spot = spotAt(board, lessonTreeOutline ? 'tree' : shape, hit, point, parts.find(part => part.name === 'card-' + hit)!, cardId)
        const found = places.find(item => item.spot.laneId === spot.laneId && item.spot.under === spot.under && item.spot.before === spot.before)
        if (found) return found.next
      }
      // From the tray, let go on the board but on no card: the nearest place on the board Dragology finds, else the top
      // of the board (nestTrayDrop); never back in the tray. Refused, it stays, and refusalAt says why.
      if (onEmptyBoard(board, shape, parts, cardId, point)) {
        if (fromTray === undefined) fromTray = nestTrayDrop(board, cardId)
        // Refused at the top of the tree (its empty-drop rule): under the nearest node that may hold it, else it stays.
        if (fromTray && 'refused' in fromTray) return nearestHolder(board, shape, parts, cardId, point) ?? board
        const near = choose ? choose(point) : board
        if (near.cards.find(item => item.id === cardId)?.laneId === main) return near
        if (fromTray) return fromTray.board
      }
      const chosen = choose ? choose(point) : board
      if (!same(chosen, board)) return chosen
      // Let go in the tray: the foot of the tray.
      if (card.laneId !== tray && inside(parts.find(part => part.name === 'column-' + tray), point)) {
        return nestPlace(board, cardId, { laneId: tray, under: null, before: null }) ?? board
      }
      // Let go in empty space on the board: in a tree near a node that may hold it, under that node; else where the
      // empty-drop rule sends it.
      if (inside(parts.find(part => part.name === 'column-' + main), point) && !cardAt(parts, point, new Set())) {
        const holder = nearestHolder(board, shape, parts, cardId, point)
        if (holder) return holder
        if (far === undefined) far = nestEmptyDrop(board, cardId)
        return far ?? board
      }
      return chosen
    }
  },
  refusalAt(board, cardId, grab, point, layout) {
    const shape = shapeOf(board, layout)
    if (shape === 'matrix') {
      const made = matrixDrop(board, cardId, grab, point, layout)
      return made && 'refused' in made ? { laneId: nestAreas(board).main, reason: made.refused } : null
    }
    const team = ownerHit(board, point, layout)
    if (team) {
      const made = applyWorkshopEdits(board, [{ kind: 'set_owner', card: { id: cardId }, owner: team }])
      return 'refused' in made ? { laneId: nestAreas(board).main, reason: made.refused.reason } : null
    }
    const { parts } = nestLayout(board, layout)
    // From the tray onto the board's empty space: refused only when nestTrayDrop refuses (the chooser keeps it then).
    if (onEmptyBoard(board, shape, parts, cardId, point)) {
      const drop = nestTrayDrop(board, cardId)
      // A tree takes it under the nearest node that may hold it (the chooser's answer), so nothing is refused.
      if (drop && 'refused' in drop && nearestHolder(board, shape, parts, cardId, point)) return null
      return drop && 'refused' in drop ? { laneId: nestAreas(board).main, reason: drop.refused, ...(drop.override && { override: drop.override }) } : null
    }
    if (shape === 'outline') return null
    const hit = cardAt(parts, point, new Set(nestSubtree(board, cardId)))
    const under = hit && underFor(board, shape, hit)
    const card = board.cards.find(item => item.id === cardId)!
    if (!under || under === card.parentId) return null
    const next = nestPlace(board, cardId, { laneId: nestAreas(board).main, under, before: null })
    const verdict = next && board.behaviour ? checkNest(board, next) : null
    // A rule of what sits under what may be broken once the person agrees: nest_card made anyway.
    const parent = board.cards.find(item => item.id === under)
    return verdict && 'refused' in verdict ? { laneId: nestAreas(board).main, reason: verdict.refused.sentence,
      override: { edit: { kind: 'nest_card', card: { id: cardId }, under: { id: under } }, to: 'under ' + (parent?.label || 'that card') } } : null
  },
  dropTargets(board, cardId, layout = {}) {
    const shape = shapeOf(board, layout)
    // A 2 by 2: the board's own areas (the lanes).
    if (shape === 'matrix') return null
    const card = board.cards.find(item => item.id === cardId)
    if (!card) return null
    const { main, tray } = nestAreas(board)
    const { parts } = nestLayout(board, layout)
    const moving = new Set(nestSubtree(board, cardId))
    const out: DropTarget[] = []
    const column = (laneId: string) => parts.find(part => part.name === 'column-' + laneId)
    // The board itself (where a card let go in empty space goes, by the empty-drop rule; in a phone's outline, under the row
    // it is let go beside), and the tray for a card on the board.
    for (const laneId of [main, ...(card.laneId !== tray ? [tray] : [])]) {
      const box = column(laneId)
      if (box) out.push({ name: 'column-' + laneId, x: box.x, y: box.y, width: box.width, height: box.height, open: true })
    }
    if (shape === 'outline') return out
    // Every node that may hold it, ringed; every one its rules refuse, marked with the rule's sentence (the reducer an agent's nest_card goes through).
    for (const other of board.cards) {
      if (moving.has(other.id) || other.laneId !== main || other.id === card.parentId || underFor(board, shape, other.id) !== other.id) continue
      const part = parts.find(item => item.name === 'card-' + other.id)
      if (!part) continue
      const made = applyWorkshopEdits(board, [{ kind: 'nest_card', card: { id: cardId }, under: { id: other.id } }])
      out.push({ name: 'card-' + other.id, x: part.x, y: part.y, width: part.width, height: part.height, ring: true, open: !('refused' in made),
        ...('refused' in made && { reason: made.refused.reason }) })
    }
    return out
  },
  noteUnder(board, point, layout) {
    if (shapeOf(board, layout) === 'matrix') return null
    const hit = cardAt(nestLayout(board, layout).parts, point, new Set())
    return hit ? underFor(board, shapeOf(board, layout), hit) : null
  },
  keyEdit(board, part, key) {
    const card = board.cards.find(item => 'card-' + item.id === part)
    if (!card) return null
    // A 2 by 2: the arrows change a score by one.
    const scores = nestScores(board, card)
    if (board.nest?.layout === 'matrix') {
      const step: Record<string, [number, number]> = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }
      const [dx, dy] = step[key.key] ?? [0, 0]
      if (!scores || (!dx && !dy)) return null
      const x = scores.x + dx, y = scores.y + dy
      return x < 0 || x > 10 || y < 0 || y > 10 ? null : [{ kind: 'score_card', card: { id: card.id }, x, y }]
    }
    const siblings = card.parentId ? nestKids(board, card.parentId) : nestKids(board, null, card.laneId)
    const at = siblings.findIndex(item => item.id === card.id)
    const ref = { id: card.id }
    const where = (parentId: string | undefined) => parentId ? { under: { id: parentId } } : { lane: { id: card.laneId } }
    switch (key.key) {
      case 'ArrowRight':
        return at > 0 && card.laneId !== nestAreas(board).tray ? [{ kind: 'nest_card', card: ref, under: { id: siblings[at - 1].id } }] : null
      case 'ArrowLeft': {
        const parent = board.cards.find(item => item.id === card.parentId)
        if (!parent) return null
        const around = parent.parentId ? nestKids(board, parent.parentId) : nestKids(board, null, parent.laneId)
        const after = around[around.findIndex(item => item.id === parent.id) + 1]
        return [{ kind: 'nest_card', card: ref, ...where(parent.parentId), ...(after && { before: { id: after.id } }) }]
      }
      case 'ArrowUp':
        return at > 0 ? [{ kind: 'nest_card', card: ref, ...where(card.parentId), before: { id: siblings[at - 1].id } }] : null
      case 'ArrowDown':
        return at >= 0 && at < siblings.length - 1 ? [{ kind: 'nest_card', card: ref, ...where(card.parentId), ...(siblings[at + 2] && { before: { id: siblings[at + 2].id } }) }] : null
    }
    return null
  },
  handleDrag: () => null,
}
