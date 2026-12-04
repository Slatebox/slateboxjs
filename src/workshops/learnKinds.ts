// slateboxjs/workshops/rules (and the boards kit): rank, tree and pipeline, past what the model reads (learnBoards.ts).
//
// Pure: no DOM, no drawing. The class's order (Borda, from everyone's answers, aggregates only), what a learner's
// answer is, the delight each moment earns (the host plays it with the engine's effects, reduced-motion safe), the
// phone outline (up/down, indent, pick-a-slot) and the builders add_component uses. A slate without one of these boards
// never loads this module.
//
// Why each teaches better than a column (the catalog's line says it too):
//   - rank: you can't put everything first. Ordering forces the trade-off a column of "important" hides, and the class
//     order beside yours shows where you differ, by how many places.
//   - tree: "is a kind of" is a hierarchy. Columns make phishing, vishing and social engineering peers; a tree shows
//     that two of them sit under the third, and a misplaced parent carries its whole branch with it.
//   - pipeline: the arrows carry meaning. Each slot is fed by the one before it, so the order and what feeds what are
//     learned together, and the run along the arrows shows the flow working.
import type { BehaviourRule } from './behaviour'
import type { QuizPlacement, Workshop, WorkshopCard } from './model'
import type { WorkshopEdit } from './edits'
import { byOrder, orderKeys } from './order'
import { pipelineSlots, rankOrder, type WorkshopTruth } from './learnBoards'
import { nestKids, nestSubtree } from './nest'

const fail = (sentence: string): never => { throw new Error(sentence) }
const words = (value: unknown, limit: number, what: string): string => {
  const text = typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : ''
  if (!text || text.length > limit || /[\u0000-\u001f<>]/.test(text)) fail(what + ' has 1 to ' + limit + ' characters of plain words.')
  return text
}
const slugOf = (text: string, taken: Set<string>, prefix: string) => {
  const base = (prefix + '-' + text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')).slice(0, 40).replace(/-+$/, '') || prefix
  let id = base, n = 2
  while (taken.has(id)) id = base + '-' + n++
  taken.add(id)
  return id
}
const rule = (n: number, body: Record<string, unknown>, severity: 'warn' | 'refuse' = 'warn'): BehaviourRule =>
  ({ id: 'rule-' + n, on: true, severity, set: { by: 'Slatebox', at: '2026-12-04T00:00:00.000Z', via: 'preset' }, ...body }) as unknown as BehaviourRule

// ---------------------------------------------------------------------------------------------
// Rank.

/** A ranking's answer: the ranked column's cards, first to last. */
export function rankResponse(board: Workshop): { t: 'order'; order: string[] } {
  return { t: 'order', order: rankOrder(board) }
}

/**
 * The class's tally of a ranking, aggregates only: each answer gives an item (m - place) Borda points (the first gets
 * m, m being the number of places that count: `top`, else every item) and an item it leaves out 0. `n` is how many
 * answered. Never who: the orders are dropped once summed.
 */
export function rankTally(orders: readonly (readonly string[])[], items: readonly string[], top?: number): { as: 'rank'; points: Record<string, number>; n: number } {
  const known = new Set(items)
  const m = top ?? items.length
  const points: Record<string, number> = Object.fromEntries(items.map(id => [id, 0]))
  let n = 0
  for (const order of orders) {
    const seen = new Set<string>()
    const clean = order.filter(id => known.has(id) && !seen.has(id) && (seen.add(id), true)).slice(0, m)
    if (!clean.length) continue
    n++
    clean.forEach((id, place) => { points[id] += m - place })
  }
  return { as: 'rank', points, n }
}

/** Order items by Borda points, most first; ties keep `items` order. */
export function bordaOrder(points: Record<string, number>, items: readonly string[]): string[] {
  return items.map((id, i) => ({ id, i, p: points[id] ?? 0 })).sort((a, b) => b.p - a.p || a.i - b.i).map(item => item.id)
}

/** Yours beside the class's, per card: your place, the class's, and by how many places the class moves it (+ up). */
export function rankCompare(yours: readonly string[], classOrder: readonly string[]): { cardId: string; you: number; class: number; up: number; same: boolean }[] {
  return yours.map((cardId, i) => {
    const j = classOrder.indexOf(cardId)
    return { cardId, you: i + 1, class: j + 1, up: j < 0 ? 0 : i - j, same: j === i }
  })
}

export interface RankDelight {
  /** A soft tick: the order changed (a swap, a card into the ranking). */
  tick: boolean
  /** On reveal: the cards where you and the class agree, to glow. */
  glow: string[]
  /** Your top pick is the class's top pick: a small burst, and the sentence beside it. */
  burst: 'small' | null
  say: string | null
}

/** What a ranking's moment earns: a tick when the order changed, and once the class order is in, glows and a burst. */
export function rankDelight(before: Workshop | null, after: Workshop, classOrder: readonly string[] = []): RankDelight {
  const was = before ? rankOrder(before) : [], now = rankOrder(after)
  const tick = was.join('|') !== now.join('|')
  if (!classOrder.length || !now.length) return { tick, glow: [], burst: null, say: null }
  const glow = rankCompare(now, classOrder).filter(row => row.same).map(row => row.cardId)
  const agree = now[0] === classOrder[0]
  return { tick, glow, burst: agree ? 'small' : null, say: agree ? 'You and the class agree on the top pick.' : null }
}

export interface RankOutlineRow { cardId: string; label: string; place: number | null; up: WorkshopEdit | null; down: WorkshopEdit | null; add: WorkshopEdit | null; remove: WorkshopEdit | null }

/**
 * The phone's ranking: each ranked card with Up and Down (move_card with index), then the cards still to rank with
 * Add (to the end, while the column has room). The same edits the drag makes.
 */
export function rankOutline(board: Workshop): RankOutlineRow[] {
  const rank = board.rank ?? fail('This board is not a ranking.')
  const order = rankOrder(board)
  const tray = board.quiz?.tray ?? board.lanes.find(lane => lane.id !== rank.lane)?.id
  const full = rank.top !== undefined && order.length >= rank.top
  const label = (id: string) => board.cards.find(card => card.id === id)!.label
  const move = (cardId: string, index: number): WorkshopEdit => ({ kind: 'move_card', card: { id: cardId }, lane: { id: rank.lane }, index })
  const ranked = order.map((cardId, i): RankOutlineRow => ({ cardId, label: label(cardId), place: i + 1,
    up: i > 0 ? move(cardId, i - 1) : null, down: i < order.length - 1 ? move(cardId, i + 1) : null, add: null,
    remove: tray ? { kind: 'move_card', card: { id: cardId }, lane: { id: tray } } : null }))
  const waiting = board.cards.filter(card => card.laneId !== rank.lane && (!board.quiz || board.quiz.questions.some(q => q.cards.includes(card.id))))
  return [...ranked, ...waiting.map((card): RankOutlineRow => ({ cardId: card.id, label: card.label, place: null, up: null, down: null,
    add: full ? null : move(card.id, order.length), remove: null }))]
}

/**
 * A ranking, as add_component makes it: { title, items, top?, graded? }. Its items start in the tray ("To rank"), the
 * ranked column takes them in order, a top n is the column's limit (a capacity rule), and the class's order shows once
 * you have ranked (tally after-answer). Graded, an answer rule grades it as a ranking, its key the items in the order
 * given (kept apart from the board): { board, key }.
 */
export function rankBoard(spec: { title: string; items: string[]; top?: number; graded?: boolean; prompt?: string }): { board: Workshop; key?: Record<string, { order: string[] }> } {
  const title = words(spec?.title, 120, 'A ranking’s title')
  if (!Array.isArray(spec.items) || spec.items.length < 2 || spec.items.length > 12) fail('A ranking has 2 to 12 items.')
  const taken = new Set<string>(['rank-tray', 'ranked'])
  const cards: WorkshopCard[] = spec.items.map(item => ({ id: slugOf(words(item, 80, 'An item'), taken, 'item'), label: words(item, 80, 'An item'), laneId: 'rank-tray' }))
  if (spec.top !== undefined && (!Number.isInteger(spec.top) || spec.top < 1 || spec.top > cards.length)) fail('A top n counts 1 to ' + cards.length + ' places.')
  const prompt = spec.prompt ? words(spec.prompt, 300, 'A prompt') : spec.top ? 'Pick your top ' + spec.top + ', most important first.' : 'Put these in order, most important first.'
  const rules: BehaviourRule[] = [rule(1, { kind: 'tally', show: 'after-answer' })]
  if (spec.top) rules.push(rule(2, { kind: 'capacity', where: 'ranked', max: spec.top }, 'refuse'))
  if (spec.graded) rules.push(rule(rules.length + 1, { kind: 'answer', questions: [{ qid: 'rank', type: 'rank', keyRef: 'rank' }] }))
  const board: Workshop = { version: 1, title, callout: { kicker: 'Rank it', text: prompt },
    lanes: [{ id: 'rank-tray', label: 'To rank' }, { id: 'ranked', label: spec.top ? 'Your top ' + spec.top : 'Your order' }], cards,
    quiz: { mode: spec.graded ? 'graded' : 'practice', tray: 'rank-tray', questions: [{ qid: 'rank', prompt, lanes: ['ranked'], cards: cards.map(card => card.id) }] },
    rank: { lane: 'ranked', ...(spec.top && { top: spec.top }) }, behaviour: { version: 1, rev: 0, rules } }
  return spec.graded ? { board, key: { rank: { order: cards.map(card => card.id).slice(0, spec.top ?? cards.length) } } } : { board }
}

// ---------------------------------------------------------------------------------------------
// Tree.

/** A tree's answer: each card to place, under the card it sits under (null while it is in the tray). */
export function treeResponse(board: Workshop): { t: 'parents'; parent: Record<string, string | null> } {
  const quiz = board.quiz ?? fail('This tree is not a knowledge check.')
  const parent: Record<string, string | null> = {}
  for (const id of quiz.questions.flatMap(q => q.cards)) {
    const card = board.cards.find(item => item.id === id)
    parent[id] = card && card.laneId !== quiz.tray ? card.parentId ?? null : null
  }
  return { t: 'parents', parent }
}

export interface TreeDelight {
  /** A ripple on the card just dropped. */
  ripple: string | null
  /** Each right branch, root to tip, for a sweep up it (a branch: every card on it is right). */
  sweep: string[][]
  /** The whole tree is right: a medium burst. */
  burst: 'medium' | null
}

/**
 * What a tree's moment earns. While answering: a ripple on the card dropped. Once graded (marks: right or not per card
 * placed, from the grader): each branch whose cards are all right sweeps from the root to its tip, and a whole tree
 * right earns a medium burst. Never a word about right or wrong before the grade.
 */
export function treeDelight(board: Workshop, dropped: string | null, marks?: Record<string, boolean>): TreeDelight {
  if (!marks) return { ripple: dropped, sweep: [], burst: null }
  const placeable = new Set(board.quiz?.questions.flatMap(q => q.cards) ?? [])
  const right = (id: string) => !placeable.has(id) || marks[id] === true
  const main = board.lanes[0].id
  const sweep: string[][] = []
  const walk = (card: WorkshopCard, path: string[]) => {
    if (!right(card.id)) return
    const here = [...path, card.id]
    const kids = nestKids(board, card.id)
    if (!kids.length) { if (here.some(id => placeable.has(id))) sweep.push(here); return }
    for (const kid of kids) walk(kid, here)
  }
  for (const root of nestKids(board, null, main)) walk(root, [])
  const all = [...placeable].every(id => marks[id] === true)
  return { ripple: dropped, sweep, burst: all && placeable.size ? 'medium' : null }
}

export interface TreeOutlineRow {
  cardId: string; label: string; depth: number; fixed: boolean; indent: WorkshopEdit | null; outdent: WorkshopEdit | null
  /** Put it under…: every card on the tree it may sit under by the board's rules (a card waiting in the tray included). */
  under: { cardId: string; label: string; edit: WorkshopEdit }[]
}

/**
 * The phone's tree: an outline, each card with Indent (under the card above it at its depth) and Outdent (beside its
 * parent, under its grandparent), and a Put it under… list, as nest_card edits. A card still in the tray has only the
 * list (it is how a phone, or a screen reader, places it). Fixed cards (the root, the given parents) have none. Only
 * what the board's rules let a card of its kind sit under is offered (nests rules), never a card in its own branch.
 */
export function treeOutline(board: Workshop): TreeOutlineRow[] {
  const main = board.lanes[0].id
  const placeable = new Set(board.quiz?.questions.flatMap(q => q.cards) ?? board.cards.map(card => card.id))
  const nests = (board.behaviour?.rules ?? []).filter(item => item.on && item.kind === 'nests') as unknown as { role: string; under: string[] }[]
  const may = (card: WorkshopCard, parent: WorkshopCard) => {
    const ruled = nests.find(item => item.role === card.role)
    return parent.laneId === main && (!ruled || ruled.under.includes(parent.role ?? '')) && !nestSubtree(board, card.id).includes(parent.id)
  }
  const nest = (card: WorkshopCard, under: string): WorkshopEdit => ({ kind: 'nest_card', card: { id: card.id }, under: { id: under } })
  const onTree = board.cards.filter(item => item.laneId === main)
  const choices = (card: WorkshopCard) => onTree.filter(parent => parent.id !== card.parentId && may(card, parent))
    .map(parent => ({ cardId: parent.id, label: parent.label, edit: nest(card, parent.id) }))
  const rows: TreeOutlineRow[] = []
  const visit = (card: WorkshopCard, depth: number, above: WorkshopCard | null) => {
    const fixed = !placeable.has(card.id)
    const parent = card.parentId ? board.cards.find(item => item.id === card.parentId) : undefined
    const grand = parent?.parentId ? board.cards.find(item => item.id === parent.parentId) : undefined
    // Outdent from under the root makes a second root, which a card whose kind has a nests rule may never be.
    rows.push({ cardId: card.id, label: card.label, depth, fixed,
      indent: !fixed && above && may(card, above) ? nest(card, above.id) : null,
      outdent: fixed || !parent ? null : grand ? (may(card, grand) ? nest(card, grand.id) : null) : nests.some(item => item.role === card.role) ? null : { kind: 'nest_card', card: { id: card.id }, lane: { id: main } },
      under: fixed ? [] : choices(card) })
    let prev: WorkshopCard | null = null
    for (const kid of nestKids(board, card.id)) { visit(kid, depth + 1, prev); prev = kid }
  }
  let prev: WorkshopCard | null = null
  for (const root of nestKids(board, null, main)) { visit(root, 0, prev); prev = root }
  const tray = board.lanes[1]?.id
  for (const card of board.cards.filter(item => item.laneId === tray).sort(byOrder)) {
    rows.push({ cardId: card.id, label: card.label, depth: -1, fixed: false, indent: null, outdent: null, under: choices(card) })
  }
  return rows
}

/**
 * The expert tree in words, for a screen reader and the grade's caption (the ghost lines and dashed hints are drawn
 * only): "Smishing (texts) belongs under Phishing." for each card not under its right parent. Empty without the truth.
 */
export function treeTruthSpoken(board: Workshop): string[] {
  if (board.truth?.t !== 'parents') return []
  const label = (id: string) => board.cards.find(card => card.id === id)?.label
  return Object.entries(board.truth.parent).flatMap(([cardId, parentId]) => {
    const card = board.cards.find(item => item.id === cardId)
    if (!card || parentId === null || card.parentId === parentId || !label(parentId)) return []
    return [card.label + ' belongs under ' + label(parentId) + '.']
  })
}

/** Whether a move kept a card's subtree with it: every card under it before is under it after (Lists in Lists). */
export function treeKeptSubtree(before: Workshop, after: Workshop, cardId: string): boolean {
  const was = nestSubtree(before, cardId), now = new Set(nestSubtree(after, cardId))
  return was.every(id => now.has(id))
}

/**
 * A tree, as add_component makes it: { title, root, parents, cards, graded? }. The root is fixed; each parent names the
 * card it sits under (the root by default) and is given (fixed, already placed) unless `place` is true, when it waits in
 * the tray with the cards; each card names its parent (its key). Rules: a given group sits under the root, a group to place under the root or a given group (with its cards), a card under any of them, four deep,
 * a far drop goes back to the tray. Graded, an answer rule grades it as a tree: { board, key }.
 */
export function treeBoard(spec: { title: string; root: string; parents: { label: string; under?: string; place?: boolean }[]; cards: { label: string; under: string }[]; graded?: boolean; prompt?: string }): { board: Workshop; key?: Record<string, { parent: Record<string, string> }> } {
  const title = words(spec?.title, 120, 'A tree’s title')
  if (!Array.isArray(spec.parents) || spec.parents.length < 1 || spec.parents.length > 8) fail('A tree has 1 to 8 parent cards.')
  if (!Array.isArray(spec.cards) || spec.cards.length < 2 || spec.cards.length > 12) fail('A tree has 2 to 12 cards to place.')
  const taken = new Set<string>(['tree', 'tray'])
  const rootLabel = words(spec.root, 80, 'The root')
  const ids = new Map<string, string>()
  const idOf = (label: string) => ids.get(label.toLowerCase()) ?? fail('Nothing on this tree is called ' + label + '.')
  const root = slugOf(rootLabel, taken, 'node'); ids.set(rootLabel.toLowerCase(), root)
  const parents = spec.parents.map(item => {
    const label = words(item.label, 80, 'A parent')
    if (ids.has(label.toLowerCase())) fail('Each name on a tree is its own: ' + label + ' is there twice.')
    const id = slugOf(label, taken, 'node'); ids.set(label.toLowerCase(), id); return { ...item, label, id }
  })
  // The tree's nests rules: a given parent sits under the root; a parent to place under the root or a given parent. A
  // spec that says otherwise would make a board its own rules refuse (or a given parent hanging from a tray card).
  const given = new Set(parents.filter(item => !item.place).map(item => item.id))
  for (const parent of parents) {
    const under = parent.under ? idOf(parent.under) : root
    if (!parent.place && under !== root) fail(parent.label + ' is given, so it sits under ' + rootLabel + '. To have it placed under another parent, say place.')
    if (parent.place && under !== root && !given.has(under)) fail(parent.label + ' sits under ' + rootLabel + ' or a parent that is already on the tree.')
  }
  const leafNames = new Set<string>()
  const leaves = spec.cards.map(item => {
    const label = words(item.label, 80, 'A card')
    if (ids.has(label.toLowerCase()) || leafNames.has(label.toLowerCase())) fail('Each name on a tree is its own: ' + label + ' is there twice.')
    leafNames.add(label.toLowerCase())
    const id = slugOf(label, taken, 'card'); return { ...item, label, id }
  })
  const key: Record<string, string> = {}
  const cards: WorkshopCard[] = [{ id: root, label: rootLabel, laneId: 'tree', role: 'root', order: 'a' }]
  const placeable: string[] = []
  const trayKeys = orderKeys(parents.length + leaves.length)
  let t = 0
  for (const parent of parents) {
    const under = parent.under ? idOf(parent.under) : root
    if (parent.place) { key[parent.id] = under; placeable.push(parent.id); cards.push({ id: parent.id, label: parent.label, laneId: 'tray', role: 'kind', order: trayKeys[t++] }) }
    else cards.push({ id: parent.id, label: parent.label, laneId: 'tree', role: 'group', parentId: under, order: orderKeys(parents.length)[parents.indexOf(parent)] })
  }
  for (const leaf of leaves) { key[leaf.id] = idOf(leaf.under); placeable.push(leaf.id); cards.push({ id: leaf.id, label: leaf.label, laneId: 'tray', role: 'item', order: trayKeys[t++] }) }
  const prompt = spec.prompt ? words(spec.prompt, 300, 'A prompt') : 'Put each card under the kind it belongs to.'
  const rules: BehaviourRule[] = [rule(1, { kind: 'nests', role: 'group', under: ['root'] }, 'refuse'), rule(2, { kind: 'nests', role: 'kind', under: ['root', 'group'] }, 'refuse'),
    rule(3, { kind: 'nests', role: 'item', under: ['root', 'group', 'kind'] }, 'refuse'), rule(4, { kind: 'depth', max: 4 }, 'refuse'), rule(5, { kind: 'emptyDrop', drop: 'unsorted' }, 'refuse')]
  if (spec.graded) rules.push(rule(6, { kind: 'answer', questions: [{ qid: 'tree', type: 'tree', keyRef: 'tree' }] }))
  const board: Workshop = { version: 1, kind: 'nest', title, nest: { layout: 'tree' }, callout: { kicker: 'Sort into a tree', text: prompt },
    lanes: [{ id: 'tree', label: title.slice(0, 80) }, { id: 'tray', label: 'To place' }], cards,
    quiz: { mode: spec.graded ? 'graded' : 'practice', tray: 'tray', questions: [{ qid: 'tree', prompt, lanes: ['tree'], cards: placeable }] },
    behaviour: { version: 1, rev: 0, rules } }
  return spec.graded ? { board, key: { tree: { parent: key } } } : { board }
}

// ---------------------------------------------------------------------------------------------
// Pipeline.

/** A pipeline's answer: where each piece is (a slot, or the tray), as placements. */
export function pipelineResponse(board: Workshop): { t: 'placements'; placements: QuizPlacement[] } {
  const quiz = board.quiz ?? fail('This pipeline is not a knowledge check.')
  const chips = quiz.questions.flatMap(q => q.cards)
  return { t: 'placements', placements: chips.map(cardId => {
    const card = board.cards.find(item => item.id === cardId)!
    return { cardId, laneId: card.laneId, index: board.cards.filter(item => item.laneId === card.laneId).indexOf(card) }
  }) }
}

/**
 * The run along the arrows: the slots from the first (the one no arrow leads to) along station.next, once each (a loop
 * comes back to its start, so the last step returns to the first). What the travel packet follows.
 */
export function pipelineRun(board: Workshop): string[] {
  const slots = pipelineSlots(board)
  const lane = (id: string) => board.lanes.find(item => item.id === id)!
  const fed = new Set(slots.flatMap(id => lane(id).station!.next))
  const start = slots.find(id => !fed.has(id)) ?? slots[0]
  const run: string[] = []
  let at: string | undefined = start
  while (at && !run.includes(at)) { run.push(at); at = lane(at).station!.next.find(id => slots.includes(id)) }
  if (at && at === start && run.length > 1) run.push(start)
  return run
}

export interface PipelineDelight {
  /** A ripple on the piece just dropped. */
  ripple: string | null
  /** Complete and right: the pieces to pass a packet through, in flow order, then a medium burst. */
  travel: string[]
  burst: 'medium' | null
  /** Once graded, each piece in a wrong slot: a gentle shake (reduced motion: nothing). */
  shake: string[]
}

/** What a pipeline's moment earns. Nothing says right or wrong before the grade (marks, from the grader). */
export function pipelineDelight(board: Workshop, dropped: string | null, marks?: Record<string, boolean>): PipelineDelight {
  if (!marks) return { ripple: dropped, travel: [], burst: null, shake: [] }
  const slots = pipelineSlots(board)
  const inSlot = (laneId: string) => board.cards.find(card => card.laneId === laneId && marks[card.id] !== undefined)
  const shake = Object.entries(marks).filter(([, right]) => !right).map(([id]) => id)
  const complete = slots.every(id => inSlot(id))
  const right = complete && !shake.length && slots.every(id => marks[inSlot(id)!.id] === true)
  return { ripple: dropped, travel: right ? pipelineRun(board).map(id => inSlot(id)!.id) : [], burst: right ? 'medium' : null, shake }
}

export interface PipelineOutlineRow { cardId: string; label: string; at: string | null; choices: { laneId: string; label: string; edit: WorkshopEdit; taken: boolean }[] }

/** The phone's pipeline: each piece with a pick-a-slot list (move_card), a taken slot marked; the tray to take it back. */
export function pipelineOutline(board: Workshop): PipelineOutlineRow[] {
  const quiz = board.quiz ?? fail('This pipeline is not a knowledge check.')
  const slots = pipelineSlots(board)
  return quiz.questions.flatMap(q => q.cards).map(cardId => {
    const card = board.cards.find(item => item.id === cardId)!
    return { cardId, label: card.label, at: slots.includes(card.laneId) ? card.laneId : null,
      choices: [...slots, quiz.tray].map(laneId => ({ laneId, label: board.lanes.find(lane => lane.id === laneId)!.label,
        edit: { kind: 'move_card', card: { id: cardId }, lane: { id: laneId } } as WorkshopEdit,
        taken: laneId !== quiz.tray && board.cards.some(item => item.laneId === laneId && item.id !== cardId) })) }
  })
}

/**
 * A pipeline, as add_component makes it: { title, stations: [{ label, caption? }], pieces, decoys?, loop?, graded? }.
 * The stations are slots left to right (a loop's last arrow goes back to the first), each holds one piece (one rule,
 * capacity '*slots'), and the pieces wait in the tray, decoys among them. Piece i belongs in station i: that is the
 * key, with each station's caption, both kept apart from the board (the captions show only after grading).
 */
export function pipelineBoard(spec: { title: string; stations: { label: string; caption?: string }[]; pieces: string[]; decoys?: string[]; loop?: boolean; graded?: boolean; prompt?: string }):
  { board: Workshop; key: Record<string, { slot: Record<string, string>; captions?: Record<string, string> }> } {
  const title = words(spec?.title, 120, 'A pipeline’s title')
  if (!Array.isArray(spec.stations) || spec.stations.length < 2 || spec.stations.length > 6) fail('A pipeline has 2 to 6 stations.')
  if (!Array.isArray(spec.pieces) || spec.pieces.length !== spec.stations.length) fail('A pipeline has one piece for each station.')
  const decoys = spec.decoys ?? []
  if (!Array.isArray(decoys) || spec.pieces.length + decoys.length > 10) fail('A pipeline has up to 10 pieces, decoys included.')
  const taken = new Set<string>(['pieces'])
  const stations = spec.stations.map(item => ({ label: words(item?.label, 80, 'A station'), caption: item?.caption === undefined ? undefined : words(item.caption, 160, 'A caption') }))
  const laneIds = stations.map(item => slugOf(item.label, taken, 'slot'))
  const lanes = stations.map((item, i) => ({ id: laneIds[i], label: item.label,
    station: { column: i, row: 0, next: i < stations.length - 1 ? [laneIds[i + 1]] : spec.loop ? [laneIds[0]] : [], outcome: 'Step ' + (i + 1) + ' of ' + stations.length + '.' } }))
  const pieces = spec.pieces.map(label => ({ id: slugOf(words(label, 80, 'A piece'), taken, 'piece'), label: words(label, 80, 'A piece') }))
  const extra = decoys.map(label => ({ id: slugOf(words(label, 80, 'A decoy'), taken, 'piece'), label: words(label, 80, 'A decoy') }))
  // Pieces are shuffled the same way every time (a fixed stride), so the tray never lists them in the right order.
  const all = [...pieces, ...extra]
  const stride = all.length > 2 ? (all.length % 2 === 0 ? all.length / 2 + 1 : 2) : 1
  const mixed = all.map((_, i) => all[(i * stride + 1) % all.length]).filter((item, i, list) => list.indexOf(item) === i)
  for (const item of all) if (!mixed.includes(item)) mixed.push(item)
  const prompt = spec.prompt ? words(spec.prompt, 300, 'A prompt') : 'Put each piece in its place in the flow.'
  const rules: BehaviourRule[] = [rule(1, { kind: 'capacity', where: '*slots', max: 1 }, 'refuse')]
  if (spec.graded !== false) rules.push(rule(2, { kind: 'answer', questions: [{ qid: 'flow', type: 'slot', keyRef: 'flow' }] }))
  const board: Workshop = { version: 1, title, callout: { kicker: 'Assemble the flow', text: prompt },
    lanes: [...lanes, { id: 'pieces', label: 'Pieces', station: { column: 0, row: 1, next: [], outcome: 'The pieces to place.' } }],
    cards: mixed.map(item => ({ id: item.id, label: item.label, laneId: 'pieces' })),
    quiz: { mode: spec.graded === false ? 'practice' : 'graded', tray: 'pieces', questions: [{ qid: 'flow', prompt, lanes: laneIds, cards: mixed.map(item => item.id) }] },
    behaviour: { version: 1, rev: 0, rules } }
  const captions = Object.fromEntries(stations.flatMap((item, i) => item.caption ? [[laneIds[i], item.caption]] : []))
  return { board, key: { flow: { slot: Object.fromEntries(laneIds.map((id, i) => [id, pieces[i].id])), ...(Object.keys(captions).length && { captions }) } } }
}

/** The truth reveal draws from a key entry (the host hands it in as Workshop.truth once graded). */
export function truthFromKey(kind: 'rank' | 'tree' | 'slot', entry: { order?: string[]; parent?: Record<string, string>; slot?: Record<string, string>; captions?: Record<string, string> }): WorkshopTruth {
  if (kind === 'rank') return { t: 'order', order: [...(entry.order ?? [])] }
  if (kind === 'tree') return { t: 'parents', parent: { ...(entry.parent ?? {}) } }
  return { t: 'slots', slot: { ...(entry.slot ?? {}) }, ...(entry.captions && { captions: { ...entry.captions } }) }
}

/** add_component's kinds for these three: the fields each takes, for chat, MCP and exec schemas. */
export const learnComponentKinds = Object.freeze({
  rank: { catalog: 'rank', fields: { title: 'string', items: 'string[2..12]', top: 'integer?', graded: 'boolean?', prompt: 'string?' } },
  tree: { catalog: 'tree', fields: { title: 'string', root: 'string', parents: '{label, under?, place?}[1..8]', cards: '{label, under}[2..12]', graded: 'boolean?', prompt: 'string?' } },
  pipeline: { catalog: 'pipeline', fields: { title: 'string', stations: '{label, caption?}[2..6]', pieces: 'string[] (one per station, in order)', decoys: 'string[]?', loop: 'boolean?', graded: 'boolean?', prompt: 'string?' } },
})

/** Build one of these components from its add_component spec: the board, and its key when it is graded. */
export function buildLearnComponent(kind: 'rank' | 'tree' | 'pipeline', spec: Record<string, unknown>): { board: Workshop; key?: Record<string, unknown> } {
  if (kind === 'rank') return rankBoard(spec as Parameters<typeof rankBoard>[0])
  if (kind === 'tree') return treeBoard(spec as Parameters<typeof treeBoard>[0])
  if (kind === 'pipeline') return pipelineBoard(spec as Parameters<typeof pipelineBoard>[0])
  return fail('add_component makes a rank, a tree or a pipeline here.')
}
