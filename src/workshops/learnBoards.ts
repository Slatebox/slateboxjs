// Rank, tree and pipeline (Slatebox Learn round 2, and any team slate): the part of three smart components that the
// model reads, through learnHooks.ts: this file loads with the rulebook (learnModel.ts's chunk), never with the model a
// plain slate loads. Everything else about them (the class order, the delight, the phone outline, the builders) is in
// learnKinds.ts, loaded with the rules.
//
//   - rank: a board of columns with one ordered column (`rank.lane`). Its cards keep their place with fractional
//     order keys (order.ts), so a reorder changes one card's key and nothing else; `rank.top` caps the column (the
//     capacity rule says so) and the gutter numbers each card 1..n. Answer: { t: 'order', order }.
//   - tree: a nested board drawn as a tree, with a knowledge check whose chips are the cards to place. A placeable
//     parent carries the cards under it (Lists in Lists). Answer: { t: 'parents', parent }.
//   - pipeline: a map whose stations are slots: fixed arrows (station.next), one piece per slot (capacity '*slots'),
//     pieces that go to any slot (the arrows are the flow, not a path the pieces walk), and a caption per slot that the
//     board never holds: it comes back only with the truth, after grading. Answer: { t: 'placements', placements }.
//
// The truth (what reveal draws for one learner: the expert tree, the class order, the slot captions) is handed in by
// the host like a tally (Workshop.truth), only after grading, and never saved.
import type { QuizCloseness, QuizTruth, Workshop, WorkshopCard, WorkshopLane } from './model'
import { axisAnswerCards } from './quiz'
import { tallyAnswered } from './tally'
import { byOrder, isOrderKey, orderBetween, orderKeys } from './order'
import { freeOfPaths, isPipeline, pipelineLimits } from './learnHooks'
export { freeOfPaths, isPipeline, pipelineLimits }

/** A rank board's ordered column, and how many of its places count ("your top 3"). */
export interface WorkshopRank { lane: string; top?: number }

/**
 * What reveal draws for one learner, from the key, once graded (never on the board everyone shares): the grader's
 * truth (quiz.ts QuizTruth), a pipeline’s with its slot captions.
 */
export type WorkshopTruth = QuizTruth

/**
 * `minClass`: the fewest answers a class order is drawn from. Fewer, and a learner could read another person's own order
 * off the board (a class of 2 is you and one other): the order and its count stay hidden until there are this many.
 */
export const rankLimits = Object.freeze({ items: 12, top: 12, minClass: 3 })

const slug = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/
const fail = (sentence: string): never => { throw new Error(sentence) }

/** A stored rank, read against the board's lanes (and its tray, when it is a knowledge check); `fancy` for any board but plain columns. */
export function readRank(input: unknown, laneIds: string[], tray?: string, fancy = false): WorkshopRank {
  if (fancy) fail('Only a board of plain columns can be a ranking.')
  if (!input || typeof input !== 'object' || Array.isArray(input)) fail('A ranking says which column it orders.')
  const raw = input as Record<string, unknown>
  const extra = Object.keys(raw).find(key => key !== 'lane' && key !== 'top')
  if (extra) fail('A ranking does not take ' + extra + '.')
  if (typeof raw.lane !== 'string' || !laneIds.includes(raw.lane)) fail('A ranking orders one of the board’s own columns.')
  if (raw.lane === tray) fail('Cards start in the tray, so the tray is not the ranking.')
  const out: WorkshopRank = { lane: raw.lane as string }
  if (raw.top !== undefined) {
    if (typeof raw.top !== 'number' || !Number.isInteger(raw.top) || raw.top < 1 || raw.top > rankLimits.top) fail('A ranking counts its top 1 to ' + rankLimits.top + '.')
    out.top = raw.top as number
  }
  return out
}

/** A top n ranking's column holds n: its capacity rule (or its column's limit) says so. */
export function checkRankTop(board: Workshop): void {
  const { lane, top } = board.rank!
  const ruled = (board.behaviour?.rules.find(rule => rule.on && rule.kind === 'capacity' && (rule as { where: string }).where === lane) as { max: number } | undefined)?.max
  const limit = ruled ?? board.lanes.find(item => item.id === lane)!.capacity
  if (limit !== top) fail('A top ' + top + ' ranking holds ' + top + ': give its column that limit.')
}

/** A card's order key on a rank board, read. */
export function readRankKey(value: unknown): string {
  return isOrderKey(value) ? value : fail('A card’s place is a short key.')
}

/** The ranked column's cards, first to last: by their keys (then ids, so every copy agrees). */
export function rankOrder(board: Pick<Workshop, 'rank' | 'cards'>): string[] {
  if (!board.rank) return []
  return board.cards.filter(card => card.laneId === board.rank!.lane).sort(byOrder).map(card => card.id)
}

/**
 * The board with card `cardId` at place `index` (0 first) of the ranked column: it takes a key between its new
 * neighbours' and no other card's key changes. Cards there that have no key yet (a board made by hand) are given
 * keys in the order they are drawn, once. The cards array keeps the ranked column in its order, so every drawing
 * that lays a column out by the array draws the ranking. A card leaving the ranking loses its key.
 */
export function rankPlace(board: Workshop, cardId: string, index: number): Workshop {
  const rank = board.rank ?? fail('This board is not a ranking.')
  const card = board.cards.find(item => item.id === cardId) ?? fail('That card is not on this board.')
  const was = rankOrder(board)
  const others = was.filter(id => id !== cardId)
  const at = Math.max(0, Math.min(others.length, Math.floor(index)))
  if (card.laneId === rank.lane && was.indexOf(cardId) === at && card.order) return board
  const byIdNow = new Map(board.cards.map(item => [item.id, item]))
  const keyed = new Map<string, string>()
  if (others.some(id => !byIdNow.get(id)!.order)) orderKeys(others.length).forEach((key, i) => keyed.set(others[i], key))
  else for (const id of others) keyed.set(id, byIdNow.get(id)!.order!)
  const key = orderBetween(at > 0 ? keyed.get(others[at - 1])! : null, at < others.length ? keyed.get(others[at])! : null)
  keyed.set(cardId, key)
  const moved = board.cards.map(item => keyed.has(item.id) ? { ...item, laneId: rank.lane, order: keyed.get(item.id)! } : item)
  return { ...board, cards: rankArranged(moved, rank.lane) }
}

/** The board with card `cardId` moved out of the ranking to `laneId` (its key goes with the place it left). */
export function rankRemove(board: Workshop, cardId: string, laneId: string): Workshop {
  return { ...board, cards: board.cards.map(item => {
    if (item.id !== cardId) return item
    const { order: _order, ...rest } = item
    return { ...rest, laneId }
  }) }
}

/** Cards with the ranked column's cards in key order, after every other card (columns draw by the array). */
export function rankArranged(cards: WorkshopCard[], lane: string): WorkshopCard[] {
  return [...cards.filter(card => card.laneId !== lane), ...cards.filter(card => card.laneId === lane).sort(byOrder)]
}

/** The ranked column's place a drop at height `y` (board units, from the column's first card) means. */
export function rankIndexAt(y: number, row: number, count: number): number {
  return Math.max(0, Math.min(count, Math.round(y / Math.max(1, row))))
}

/** The keyboard's (and a phone's) reorder: the ranked card one place up (-1) or down (1), and what is said after its name. */
export function rankStep(board: Workshop, cardId: string, by: number): { board?: Workshop; at: number; said: string } {
  const order = rankOrder(board)
  const at = order.indexOf(cardId) + by
  if (at < 0 || at >= order.length) return { at, said: at < 0 ? ' is first.' : ' is last.' }
  return { board: rankPlace(board, cardId, at), at, said: ' is number ' + (at + 1) + ' of ' + order.length + '.' }
}

/**
 * A ranking's board (`into`: with the card in the ranked column) with the card at the place a drop at height `y` means
 * (board units from the column's first card, one `row` per card): the cards around it spring aside as the preview is
 * drawn, and only the held card's order key changes.
 */
export function rankDropped(board: Workshop, into: Workshop, cardId: string, y: number, row: number): Workshop {
  const next = rankPlace(into, cardId, rankIndexAt(y, row, rankOrder(into).filter(id => id !== cardId).length))
  return next === into && into !== board ? into : next
}

/**
 * When a reveal's notes are due for a round 2 board or rule: when the host releases them, once every chip is placed,
 * or after this person answered (an axis board: every chip placed; any other: tally.ts tallyAnswered). On arrival (a
 * scenario's host sends a branch's text only then) they show as after an answer.
 */
export function revealDue(board: Workshop, after: string | undefined, released: boolean): boolean {
  const placed = (id: string) => board.cards.find(card => card.id === id)?.at !== undefined
  const placedAll = board.kind === 'axis' ? axisAnswerCards(board).every(placed)
    : board.quiz ? board.quiz.questions.every(question => question.cards.every(id => board.cards.find(card => card.id === id)?.laneId !== board.quiz!.tray)) : true
  if (after === 'host') return released
  if (after === 'all-placed') return placedAll
  return board.kind === 'axis' ? axisAnswerCards(board).some(placed) && placedAll : tallyAnswered(board)
}

/**
 * A move_card edit with an index on a ranking (edits.ts): the place in the ranked column is the card's order key, so
 * only its key changes; a card from another column moves in (`moveTo`, with its rules) and takes that place.
 */
export function rankMove<Step extends { board: Workshop; said: string }>(input: Workshop, subject: WorkshopCard, destination: WorkshopLane, index: number, said: (text: string) => string,
  moveTo: () => Step, done: (next: Workshop, sentence: string, ids: { laneId?: string; cardId?: string }, changed: boolean) => Step): Step {
  if (subject.laneId === destination.id) {
    const next = rankPlace(input, subject.id, index)
    const at = rankOrder(next).indexOf(subject.id) + 1
    return done(next, next === input ? said(subject.label) + ' is already number ' + at + '.' : 'Moved ' + said(subject.label) + ' to number ' + at + ' in ' + said(destination.label) + '.', { laneId: destination.id, cardId: subject.id }, next !== input)
  }
  const step = moveTo()
  const next = rankPlace(step.board, subject.id, index)
  return { ...step, board: next, said: step.said.replace(/\.$/, ', number ' + (rankOrder(next).indexOf(subject.id) + 1) + '.') }
}

/** What a ranked card says on the board: its place in the gutter ("2  Faster search"), and how the class differs. */
export function rankCardText(board: Workshop, card: WorkshopCard, text: string): string {
  if (!board.rank || card.laneId !== board.rank.lane) return text
  const order = rankOrder(board)
  const at = order.indexOf(card.id)
  const place = String(at + 1) + '. '
  const versus = rankVersus(board, card.id, order)
  return place + text + (versus ? '\n' + versus : '')
}

/**
 * A ranking’s counters: the ranked column says how full it is ("2 / 3") and, once the class order shows, how many
 * answers it is from ("3 / 3 · class of 6"); the tray its plain count. Never a poll’s shares: a ranking is not a vote
 * per column. Null for a board that is not a ranking.
 */
export function rankLaneCaption(board: Workshop, laneId: string, limit: number | undefined, spoken: boolean): string | null {
  if (!board.rank) return null
  const count = board.cards.filter(card => card.laneId === laneId).length
  if (laneId !== board.rank.lane) return spoken ? count + (count === 1 ? ' card' : ' cards') : String(count)
  const n = rankClassOrder(board).length ? (board.tally as { n?: number } | undefined)?.n ?? 0 : 0
  const held = limit !== undefined ? count + (spoken ? ' of ' : ' / ') + limit : String(count)
  if (!n) return spoken ? held + ' ranked' : held
  // The pill is small ("3 / 3 · class of 6" wrapped out of it): once the class order shows, the ranking is complete,
  // so the pill says only how many answers the order is from.
  return spoken ? held + ' ranked; the class order is from ' + n + ' answers' : 'class of ' + n
}

/**
 * Where the class puts a card beside where you do: "Class: 1st (▲1)" when the class ranks it one place higher,
 * "Class: 3rd (same)". Only once the class order is handed in (Workshop.tally as 'rank') and the tally may show.
 */
export function rankVersus(board: Workshop, cardId: string, order = rankOrder(board)): string {
  const classOrder = rankClassOrder(board)
  if (!classOrder.length) return ''
  const you = order.indexOf(cardId), them = classOrder.indexOf(cardId)
  if (you < 0 || them < 0) return ''
  const k = you - them
  return 'Class: ' + ordinal(them + 1) + (k === 0 ? ' (same)' : k > 0 ? ' (▲' + k + ')' : ' (▼' + -k + ')')
}

/**
 * The class's order, by Borda points (Workshop.tally as 'rank': aggregates only, never who), ties kept in the
 * board's own card order. Empty without a rank tally, or before the tally rule lets this person see it.
 */
export function rankClassOrder(board: Workshop): string[] {
  const tally = board.tally as { as?: string; points?: Record<string, number>; viewer?: string } | undefined
  if (!board.rank || tally?.as !== 'rank' || !tally.points) return []
  const rule = board.behaviour?.rules.find(item => item.kind === 'tally' && item.on) as { show?: string } | undefined
  if (!rule) return []
  const host = tally.viewer === 'host'
  if (rule.show === 'host' && !host) return []
  if (((tally as { n?: number }).n ?? 0) < rankLimits.minClass) return []
  if (rule.show === 'after-answer' && !host && !rankAnswered(board)) return []
  const points = tally.points
  const items = board.cards.filter(card => points[card.id] !== undefined).map(card => card.id)
  return items.map((id, i) => ({ id, i, p: points[id] })).sort((a, b) => b.p - a.p || a.i - b.i).map(item => item.id)
}

/**
 * Whether a learner has answered a ranking, for a class order shown after answering. One card placed is not an answer:
 * the order would show after the first move and could simply be copied. Practice: every place counts (a top n full, else
 * every item ranked). Graded: only once graded (the truth is in), so the class's order never stands in for the key.
 */
export function rankAnswered(board: Pick<Workshop, 'rank' | 'cards' | 'quiz' | 'truth'>): boolean {
  if (!board.rank) return false
  if (board.quiz?.mode === 'graded') return board.truth?.t === 'order'
  const items = board.quiz ? new Set(board.quiz.questions.flatMap(question => question.cards)).size : board.cards.length
  return rankOrder(board).length >= Math.min(items, board.rank.top ?? items)
}

const ordinal = (n: number) => n + (n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th')

// ---------------------------------------------------------------------------------------------
// Pipeline (a map whose stations are slots).

/** A pipeline’s slots: every station a question names (the tray is a station with no arrows, never a slot). */
export function pipelineSlots(board: Pick<Workshop, 'lanes' | 'quiz'>): string[] {
  if (!isPipeline(board)) return []
  const named = new Set(board.quiz!.questions.flatMap(question => question.lanes))
  return board.lanes.filter(lane => named.has(lane.id)).map(lane => lane.id)
}

/**
 * A slot’s caption: what it really does ("Pre-train: learn from lots of text"), only once the truth has come back. A
 * slot holding the wrong piece (a decoy, or another slot's piece) first names the piece that belongs there.
 */
export function pipelineCaption(board: Pick<Workshop, 'truth' | 'lanes' | 'quiz' | 'cards'>, laneId: string): string {
  const truth = board.truth
  if (!truth || truth.t !== 'slots' || !pipelineSlots(board).includes(laneId)) return ''
  const caption = truth.captions?.[laneId] ?? ''
  const own = truth.slot[laneId]
  const held = (board.cards ?? []).find(card => card.laneId === laneId)
  if (!own || !held || held.id === own) return caption
  const right = board.cards.find(card => card.id === own)?.label
  return right ? ('Belongs here: ' + right + '.' + (caption ? ' ' + caption : '')) : caption
}

/**
 * Once the truth has come back, each piece in a slot: true when it is that slot's own piece, false when it is not (a
 * decoy, or a piece of another slot). Nothing before the truth, and nothing for a piece still in the tray.
 */
export function pipelineMarks(board: Pick<Workshop, 'truth' | 'lanes' | 'quiz' | 'cards'>): Record<string, boolean> {
  const truth = board.truth
  if (!truth || truth.t !== 'slots') return {}
  const slots = new Set(pipelineSlots(board))
  const out: Record<string, boolean> = {}
  for (const card of board.cards ?? []) if (slots.has(card.laneId) && truth.slot[card.laneId] !== undefined) out[card.id] = truth.slot[card.laneId] === card.id
  return out
}

/** The truth a host hands in, read against the board: only its own cards and lanes, plain words. */
export function readTruth(input: unknown, board: Pick<Workshop, 'lanes' | 'cards'>): WorkshopTruth {
  if (!input || typeof input !== 'object' || Array.isArray(input)) fail('The truth is an object.')
  const raw = input as Record<string, unknown>
  const cards = new Set(board.cards.map(card => card.id)), lanes = new Set(board.lanes.map(lane => lane.id))
  const object = (value: unknown, what: string) => (value && typeof value === 'object' && !Array.isArray(value) ? Object.entries(value as Record<string, unknown>) : fail(what))
  if (raw.t === 'parents') {
    const parent: Record<string, string | null> = {}
    for (const [id, item] of object(raw.parent, 'A tree’s truth puts each card under a card on the board.')) {
      if (!cards.has(id) || (item !== null && (typeof item !== 'string' || !cards.has(item)))) fail('A tree’s truth puts each card under a card on the board.')
      parent[id] = item as string | null
    }
    return { t: 'parents', parent }
  }
  if (raw.t === 'order') {
    if (!Array.isArray(raw.order) || raw.order.some(id => typeof id !== 'string' || !cards.has(id))) fail('A ranking’s truth lists cards on the board.')
    return { t: 'order', order: [...new Set(raw.order as string[])] }
  }
  if (raw.t === 'values') {
    const at: Record<string, number> = {}, close: Record<string, QuizCloseness> = {}
    for (const [id, n] of object(raw.at, 'An axis’s truth gives cards their values.')) {
      if (!cards.has(id) || typeof n !== 'number' || !Number.isFinite(n)) fail('An axis’s truth gives cards their values.')
      at[id] = n as number
    }
    for (const [id, c] of object(raw.close ?? {}, 'An axis’s truth says how near each card came.')) {
      if (!cards.has(id) || (c !== 'full' && c !== 'half' && c !== 'off')) fail('An axis’s truth says how near each card came.')
      close[id] = c as QuizCloseness
    }
    return { t: 'values', at, close }
  }
  if (raw.t === 'slots') {
    const slot: Record<string, string> = {}
    for (const [key, item] of object(raw.slot, 'A pipeline’s truth puts a card on each slot.')) {
      if (!lanes.has(key) || typeof item !== 'string' || !cards.has(item)) fail('A pipeline’s truth puts a card on each slot.')
      slot[key] = item as string
    }
    const out: WorkshopTruth = { t: 'slots', slot }
    if (raw.captions !== undefined) {
      out.captions = {}
      for (const [key, text] of object(raw.captions, 'A slot’s caption is plain words.')) {
        if (!lanes.has(key) || typeof text !== 'string' || !text.trim() || text.length > pipelineLimits.caption || /[\u0000-\u001f<>]/.test(text)) fail('A slot’s caption is 1 to ' + pipelineLimits.caption + ' characters of plain words.')
        out.captions[key] = (text as string).trim()
      }
    }
    return out
  }
  return fail('The truth is a ranking’s order, a tree’s parents, an axis’s values or a pipeline’s slots.')
}

/** Whether a stored id is a slug (lane and card ids). */
export const isSlug = (value: unknown): value is string => typeof value === 'string' && slug.test(value)

/**
 * A ranking’s class tally, as a host hands it in (learnKinds.ts rankTally): Borda points by card and how many answered,
 * aggregates only, never who. Read beside tally.ts readTally, which reads a poll’s counts by column.
 */
export function readRankTally(input: Record<string, unknown>, cardIds: string[]): { as: 'rank'; points: Record<string, number>; n: number; viewer?: 'host' } {
  const extra = Object.keys(input).find(key => !['as', 'points', 'n', 'viewer'].includes(key))
  if (extra) fail('A ranking’s tally does not take ' + extra + '.')
  if (input.viewer !== undefined && input.viewer !== 'host') fail('A tally’s viewer is the host or left out.')
  if (!input.points || typeof input.points !== 'object' || Array.isArray(input.points)) fail('A ranking’s tally gives each card its points.')
  const points: Record<string, number> = {}
  for (const [id, n] of Object.entries(input.points as Record<string, unknown>)) {
    if (!cardIds.includes(id)) fail('A ranking’s tally names a card that is not on the board.')
    if (typeof n !== 'number' || !Number.isInteger(n) || n < 0 || n > 1e9) fail('A ranking’s tally counts whole points.')
    points[id] = n as number
  }
  const n = input.n
  if (typeof n !== 'number' || !Number.isInteger(n) || n < 0 || n > 1e9) fail('A ranking’s tally says how many answered.')
  return { as: 'rank', points, n: n as number, ...(input.viewer === 'host' && { viewer: 'host' as const }) }
}
