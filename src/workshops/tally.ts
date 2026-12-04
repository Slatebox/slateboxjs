// Polls and scales (Slatebox Learn and any team slate): a board of plain columns that counts how everyone answered.
//
// A poll is an ordinary board of columns with one more rule in its rulebook (behaviour.ts): `tally`. Each column is an
// option (or a step of a scale); a person's answer is a chip they drag into one. The tally rule changes only what the
// columns' counters say: instead of "how many cards are here" they say what share of everyone chose it ("42% · 12").
//   - On a team board the counts are the cards the board holds: every chip is someone's vote.
//   - On a course slate each learner's chip is their own (answering, never saved on the board), so the host passes
//     the class's counts as `Workshop.tally` (aggregates only, never who), and the counters read them.
// When the counters show it is the rule's `show`: always, once this person has answered (their chip is out of the
// tray), or only for the host (the counters keep their plain count). It never refuses a move.
import type { Workshop } from './model'

export type TallyShow = 'after-answer' | 'always' | 'host'
export const tallyShows: readonly TallyShow[] = ['after-answer', 'always', 'host']

/**
 * What a host passes for a tally: the class's counts by column id (never who), and `viewer: 'host'` when the person
 * looking is the host (a course's owner, a meeting's facilitator), who sees the shares under show 'host'. Without
 * counts the columns count the cards they hold. Derived for one screen: never saved with the board (native.ts).
 */
export interface WorkshopTally { counts?: Record<string, number>; viewer?: 'host' }

export function readTallyShow(value: unknown): TallyShow {
  if (!tallyShows.includes(value as TallyShow)) throw new Error('A tally shows always, after-answer or host.')
  return value as TallyShow
}

export function readTally(input: unknown, laneIds: string[]): WorkshopTally {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('A tally is an object.')
  const raw = input as Record<string, unknown>
  const extra = Object.keys(raw).find(key => key !== 'counts' && key !== 'viewer')
  if (extra) throw new Error('A tally does not take ' + extra + '.')
  if (raw.viewer !== undefined && raw.viewer !== 'host') throw new Error('A tally’s viewer is the host or left out.')
  const out: WorkshopTally = raw.viewer === 'host' ? { viewer: 'host' } : {}
  if (raw.counts === undefined) return out
  if (!raw.counts || typeof raw.counts !== 'object' || Array.isArray(raw.counts)) throw new Error('A tally counts by column.')
  const counts: Record<string, number> = {}
  for (const [laneId, n] of Object.entries(raw.counts as Record<string, unknown>)) {
    if (!laneIds.includes(laneId)) throw new Error('A tally counts a column that is not on the board.')
    if (typeof n !== 'number' || !Number.isInteger(n) || n < 0 || n > 1e9) throw new Error('A tally counts whole numbers.')
    counts[laneId] = n
  }
  return { ...out, counts }
}

export function tallyRuleSentence(rule: { show: TallyShow }): string {
  if (rule.show === 'always') return 'Each column shows what share of everyone chose it.'
  if (rule.show === 'host') return 'Only the host sees what share of everyone chose each column.'
  return 'Each column shows what share of everyone chose it, once you have answered.'
}

/** The board's tally rule when it is on, or null. */
export function tallyRule(board: Pick<Workshop, 'behaviour'>): { show: TallyShow } | null {
  const rule = board.behaviour?.rules.find(item => item.kind === 'tally' && item.on) as unknown as { show: TallyShow } | undefined
  return rule ?? null
}

/**
 * Whether this person has answered: every question of the board has a chip out of the tray (a board with no quiz: yes).
 * The board is the one this person sees (a learner's own placements, applyPlacements), so it is their answer.
 */
export function tallyAnswered(board: Pick<Workshop, 'quiz' | 'cards'>): boolean {
  const quiz = board.quiz
  if (!quiz) return true
  const out = new Set(board.cards.filter(card => card.laneId !== quiz.tray).map(card => card.id))
  return quiz.questions.every(question => question.cards.some(card => out.has(card)))
}

/** Each answer column's count and the total: the host's class counts, else the cards each column holds. */
export function tallyCounts(board: Pick<Workshop, 'lanes' | 'cards' | 'quiz' | 'tally'>): { counts: Record<string, number>; total: number } {
  const tray = board.quiz?.tray
  const counts: Record<string, number> = {}
  for (const lane of board.lanes) {
    if (lane.id === tray) continue
    counts[lane.id] = board.tally?.counts ? board.tally.counts[lane.id] ?? 0 : board.cards.filter(card => card.laneId === lane.id).length
  }
  return { counts, total: Object.values(counts).reduce((sum, n) => sum + n, 0) }
}

/**
 * A column's counter on a tallied board ("42% · 12"), '' while it is not shown yet, or null when the board has no
 * tally showing here (the counter says what it always says). The tray keeps its plain count.
 */
export function tallyCaption(board: Workshop, laneId: string, spoken: boolean): string | null {
  // A column that holds only cards to write in (a reflection, learnRules.ts) counts nothing: its card is the answer.
  const writes = new Set(board.behaviour?.rules.filter(item => item.kind === 'write' && item.on).map(item => (item as unknown as { card: string }).card) ?? [])
  const held = board.cards.filter(card => card.laneId === laneId)
  if (writes.size && held.length && held.every(card => writes.has(card.id))) return spoken ? 'Your answer' : ''
  const rule = tallyRule(board)
  if (!rule || laneId === board.quiz?.tray) return null
  // The host (tally.viewer) sees the shares whatever the rule says, answered or not; under 'host' only the host does.
  const host = board.tally?.viewer === 'host'
  if (rule.show === 'host' && !host) return null
  if (rule.show === 'after-answer' && !host && !tallyAnswered(board)) return spoken ? 'Answer to see how everyone chose' : ''
  const { counts, total } = tallyCounts(board)
  const n = counts[laneId] ?? 0
  const pct = total ? Math.round((100 * n) / total) : 0
  return spoken ? pct + ' percent, ' + n + ' of ' + total : pct + '% · ' + n
}
