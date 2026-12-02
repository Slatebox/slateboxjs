// Weighing (pros and cons): a board of plain columns that weighs one column against another. Each card there counts
// its weight (1 to 5, the card's points; a card with none counts 1), and the board says which way it leans. Pure data
// and small functions, read by the model, the edits, the chrome and the app; no imports but types.
import type { Workshop, WorkshopCard } from './model'

/** The most a card weighs on a board that weighs two columns (pros and cons). */
export const maxCardWeight = 5

/** What a card weighs on a board that weighs two columns: its weight, or 1. */
export const workshopCardWeight = (card: Pick<WorkshopCard, 'points'>) => card.points ?? 1

/** What a column weighs: the weights of its cards (a card with none counts 1). */
export function workshopLaneWeight(board: Pick<Workshop, 'cards'>, laneId: string): number {
  return board.cards.reduce((sum, card) => sum + (card.laneId === laneId ? workshopCardWeight(card) : 0), 0)
}

/** Which way a board that weighs two columns leans, and by how much; null on any other board. */
export interface WorkshopLean {
  for: { laneId: string; label: string; weight: number }
  against: { laneId: string; label: string; weight: number }
  /** The column that weighs more, or 'even'. */
  leans: 'for' | 'against' | 'even'
  /** For: weight for minus weight against. */
  score: number
  /** The board's few words: "Leans Pros, 7 to 4", "Even, 4 to 4", "Nothing weighed yet". */
  words: string
}

export function workshopLean(board: Workshop): WorkshopLean | null {
  const weigh = board.weigh
  if (!weigh) return null
  const side = (laneId: string) => ({ laneId, label: board.lanes.find(lane => lane.id === laneId)?.label ?? laneId, weight: workshopLaneWeight(board, laneId) })
  const pro = side(weigh.for), con = side(weigh.against)
  const score = pro.weight - con.weight
  const leans = score > 0 ? 'for' : score < 0 ? 'against' : 'even'
  const words = !pro.weight && !con.weight ? 'Nothing weighed yet'
    : leans === 'even' ? 'Even, ' + pro.weight + ' to ' + con.weight
      : 'Leans ' + (leans === 'for' ? pro.label : con.label) + ', ' + Math.max(pro.weight, con.weight) + ' to ' + Math.min(pro.weight, con.weight)
  return { for: pro, against: con, leans, score, words }
}

/**
 * The weight written at the end of a note's words on a board that weighs ("Faster to launch · weight 3", "Costs more
 * (weight 2)"): the words without it, and the weight. Words with none come back as they are.
 */
export function workshopWeightOf(words: string): { label: string; weight?: number } {
  const text = String(words ?? '').replace(/\s+/g, ' ').trim()
  const m = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(text)
  if (!m || !m[1].trim()) return { label: text }
  const weight = Number(m[2])
  return weight >= 1 && weight <= maxCardWeight ? { label: m[1].trim(), weight } : { label: text }
}
