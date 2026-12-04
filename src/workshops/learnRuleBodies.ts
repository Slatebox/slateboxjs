// The reveal and write rules' readers and rulebook lines (learnRules.ts declares the rules): loaded with the rulebook
// (learnModel.ts's chunk), never with the model a plain slate loads.
import type { Workshop } from './model'
import { learnRuleLimits, revealAfters, type RevealAfter, type RevealRuleBody, type WriteRuleBody } from './learnRules'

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
