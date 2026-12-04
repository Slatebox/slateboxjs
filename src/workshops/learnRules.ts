// Predict-then-reveal and write-your-own (Slatebox Learn and any team slate): two more rules for a board of columns.
//
// Both are ordinary rules in a board's rulebook (behaviour.ts), data like every other, and neither ever refuses a move:
//   - `reveal` names notes on the slate (an answer, an explanation, the "what really happened" card) that stay hidden
//     until this person has answered the board's question (tally.ts tallyAnswered: every question has a chip out of the
//     tray). The board does not hold their words: the host fills those notes (a course's server sends the reveal text
//     only once the learner has answered) and the board shows or hides them for this person alone (native.ts).
//   - `write` makes one card of the board the person's own words: while answering, its text is the only thing on the
//     board they can edit, up to maxChars. A private write is kept by the host for that person alone and never saved
//     on the board (a reflection); on a team board the card is renamed as any card is, within a card's 80 characters.
import type { Workshop } from './model'

/**
 * When a reveal shows (round 2): after this person answers (today's), as a token arrives at a station (a scenario's
 * branch, sent by the host only then), once every chip is placed, or when the host says. `notes` are slate notes it
 * shows; `truth` draws the key's overlay for this person once graded (true spots, the right order, the expert tree),
 * from the host's release (release.truth), never from the board.
 */
export type RevealAfter = 'answer' | 'arrive' | 'all-placed' | 'host'
export const revealAfters: readonly RevealAfter[] = ['answer', 'arrive', 'all-placed', 'host']
export interface RevealRuleBody { after: RevealAfter; notes?: string[]; truth?: boolean }
export interface WriteRuleBody { card: string; maxChars: number; private: boolean }

export const learnRuleLimits = Object.freeze({ revealNotes: 8, writeMin: 20, writeMax: 2000, cardLabel: 80 })

/** A slate note's id as a rule names it: the ids the engine gives notes (letters, digits, - _ : .). */
const noteId = /^[A-Za-z0-9][A-Za-z0-9_:.-]{0,127}$/

export function readRevealBody(rule: Record<string, unknown>): RevealRuleBody {
  if (!revealAfters.includes(rule.after as RevealAfter)) throw new Error('A reveal shows its notes after an answer, as a token arrives, once all are placed, or when the host says.')
  if (rule.truth !== undefined && typeof rule.truth !== 'boolean') throw new Error('A reveal draws the truth or not: truth is true or false.')
  const out: RevealRuleBody = { after: rule.after as RevealAfter }
  if (rule.notes !== undefined || rule.truth !== true) {
    if (!Array.isArray(rule.notes) || rule.notes.length < 1 || rule.notes.length > learnRuleLimits.revealNotes) {
      throw new Error('A reveal shows 1 to ' + learnRuleLimits.revealNotes + ' notes, or draws the truth.')
    }
    const notes = rule.notes.map(id => {
      if (typeof id !== 'string' || !noteId.test(id)) throw new Error('A reveal names its notes by their IDs.')
      return id
    })
    if (new Set(notes).size !== notes.length) throw new Error('A reveal names each note once.')
    out.notes = notes
  }
  if (rule.truth === true) out.truth = true
  return out
}

export function readWriteBody(rule: Record<string, unknown>, board: Pick<Workshop, 'cards' | 'quiz'>): WriteRuleBody {
  if (typeof rule.card !== 'string' || !board.cards.some(card => card.id === rule.card)) throw new Error('A write rule names a card that is on the board.')
  if (board.quiz?.questions.some(question => question.cards.includes(rule.card as string))) throw new Error('An answer chip moves; it is not written in. Name another card.')
  const max = rule.maxChars
  if (typeof max !== 'number' || !Number.isInteger(max) || max < learnRuleLimits.writeMin || max > learnRuleLimits.writeMax) {
    throw new Error('A written answer has room for ' + learnRuleLimits.writeMin + ' to ' + learnRuleLimits.writeMax + ' characters.')
  }
  if (rule.private !== undefined && typeof rule.private !== 'boolean') throw new Error('A written answer is private or not.')
  return { card: rule.card, maxChars: max, private: rule.private !== false }
}

const plural = (n: number, one: string) => n + ' ' + one + (n === 1 ? '' : 's')

export function revealRuleSentence(rule: RevealRuleBody): string {
  const when = rule.after === 'arrive' ? ' until you arrive' : rule.after === 'all-placed' ? ' until every chip is placed' : rule.after === 'host' ? ' until the host shows ' + (rule.notes?.length === 1 && !rule.truth ? 'it' : 'them') : ' until you answer'
  const notes = rule.notes?.length ? (rule.notes.length === 1 ? 'One note stays hidden' : plural(rule.notes.length, 'note') + ' stay hidden') : ''
  if (!rule.truth) return notes + when + '.'
  return notes ? notes + when + '; then the true answers show beside yours.' : 'The true answers show beside yours' + (rule.after === 'answer' ? ' once you answer' : when.replace(' until', ' once')) + '.'
}

export function writeRuleSentence(rule: WriteRuleBody, board: Pick<Workshop, 'cards' | 'lanes'>): string {
  const card = board.cards.find(item => item.id === rule.card)
  const lane = board.lanes.find(item => item.id === card?.laneId)?.label
  return (lane ? 'The card in ' + lane : 'The card') + ' is yours to write in, up to ' + rule.maxChars + ' characters' + (rule.private ? '; only you see it.' : '.')
}

/** The board's reveal rule when it is on, or null. */
export function revealRule(board: Pick<Workshop, 'behaviour'>): (RevealRuleBody & { id: string }) | null {
  const rule = board.behaviour?.rules.find(item => item.kind === 'reveal' && item.on) as unknown as (RevealRuleBody & { id: string }) | undefined
  return rule ?? null
}

/** The board's write rules that are on, by card id. */
export function writeRules(board: Pick<Workshop, 'behaviour'>): Map<string, WriteRuleBody & { id: string }> {
  const out = new Map<string, WriteRuleBody & { id: string }>()
  for (const item of board.behaviour?.rules ?? []) if (item.kind === 'write' && item.on) out.set((item as unknown as WriteRuleBody).card, item as unknown as WriteRuleBody & { id: string })
  return out
}

/**
 * The words a person wrote, as the board keeps them: one line of plain text (no control characters), cut to the rule's
 * room. A private answer keeps up to maxChars; on the board itself (not private) a card's 80 at most.
 */
export function writtenText(rule: WriteRuleBody, text: string): string {
  const plain = String(text ?? '').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim()
  const room = rule.private ? rule.maxChars : Math.min(rule.maxChars, learnRuleLimits.cardLabel)
  return Array.from(plain).slice(0, room).join('').trimEnd()
}
