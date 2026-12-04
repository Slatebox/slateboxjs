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
import { learnModel } from './learnHooks'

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

// The rules' readers and their rulebook lines (learnRuleBodies.ts) load with the rulebook (learnHooks.ts).
export const readRevealBody = (rule: Record<string, unknown>): RevealRuleBody => learnModel().readRevealBody(rule)
export const readWriteBody = (rule: Record<string, unknown>, board: Pick<Workshop, 'cards' | 'quiz'>): WriteRuleBody => learnModel().readWriteBody(rule, board)
export const revealRuleSentence = (rule: RevealRuleBody): string => learnModel().revealRuleSentence(rule)
export const writeRuleSentence = (rule: WriteRuleBody, board: Pick<Workshop, 'cards' | 'lanes'>): string => learnModel().writeRuleSentence(rule, board)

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
