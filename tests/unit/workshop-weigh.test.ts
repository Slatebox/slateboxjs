import { describe, expect, it } from 'vitest'
import {
  applyWorkshopEdits, describeWorkshopEdits, releasePlan, validateWorkshop, workshopCardNoteText, workshopCardText, workshopLaneCaption,
  workshopLaneSpoken, workshopLean, workshopNoteCandidate, workshopWeightOf, type Workshop, type WorkshopEdit, type WorkshopEditResult,
} from '../../src/workshops/model'
import { boardLegend } from '../../src/workshops/boardChrome'
import { behaviourLines } from '../../src/workshops/behaviour'
import { catalogEntry, catalogPreset } from '../../src/workshops/catalog'

// Pros and cons as a smart component (owner 2026-12-02: "pro con seems like it should be a smart component"): a board of
// plain columns that weighs Pros against Cons, as data (workshop.weigh). Each card there counts its weight (1 to 5, its
// points; a card with none counts 1) and the board says which way it leans. Criteria and Costs sit beside them.

function ok(result: WorkshopEditResult): Workshop {
  if ('refused' in result) throw new Error('refused: ' + result.refused.reason)
  return result.workshop
}
function no(result: WorkshopEditResult) {
  if (!('refused' in result)) throw new Error('expected a refusal')
  return result.refused
}
const apply = (board: Workshop, ...edits: WorkshopEdit[]) => applyWorkshopEdits(board, edits)
const said = (result: WorkshopEditResult) => ('refused' in result ? result.refused.reason : result.report.edits.map(edit => edit.said).join(' '))

const preset = () => validateWorkshop(catalogPreset('pros-cons', 'a four-day week'))
const filled = () => ok(apply(preset(),
  { kind: 'add_card', lane: 'Pros', label: 'Happier team' }, { kind: 'add_card', lane: 'Pros', label: 'Easier hiring' },
  { kind: 'add_card', lane: 'Cons', label: 'Slower support' }, { kind: 'add_card', lane: 'Criteria', label: 'Customer response time' },
  { kind: 'add_card', lane: 'Costs', label: 'Cover for Fridays' }))

describe('the preset', () => {
  it('has Pros, Cons, Criteria and Costs, and weighs Pros against Cons', () => {
    const board = preset()
    expect(board.lanes.map(lane => lane.label)).toEqual(['Pros', 'Cons', 'Criteria', 'Costs'])
    expect(board.weigh).toEqual({ for: 'pros', against: 'cons' })
    expect(board.title).toBe('Pros and cons: a four-day week')
    expect(workshopLean(board)!.words).toBe('Nothing weighed yet')
  })
  it('is listed under Decide with the moves that weigh, each through an edit the board takes', () => {
    const entry = catalogEntry('pros-cons')!
    expect(entry.group).toBe('decide')
    expect(entry.moves.slice(0, 2).map(move => [move.edit, move.say])).toEqual([['set_card_points', 'Weigh {card} 3'], ['set_weighing', 'Weigh {lane} against {other}']])
    const accepted = new Map(describeWorkshopEdits(preset()).map(item => [item.kind, item.accepted]))
    for (const edit of entry.edits) expect([edit, accepted.get(edit)]).toEqual([edit, true])
    expect(entry.loop.caption).toBe('Weighs Pros against Cons.')
    expect(behaviourLines(preset())).toContain(entry.loop.caption)
  })
})

describe('weights and the lean', () => {
  it('a card with no weight counts 1; a weight counts what it says, and the lean and score follow', () => {
    const board = filled()
    expect(workshopLean(board)).toMatchObject({ leans: 'for', score: 1, words: 'Leans Pros, 2 to 1' })
    const weighed = ok(apply(board, { kind: 'set_card_points', card: 'Slower support', points: 5 }))
    expect(workshopLean(weighed)).toMatchObject({ leans: 'against', score: -3, words: 'Leans Cons, 5 to 2', for: { weight: 2 }, against: { weight: 5 } })
    const even = ok(apply(weighed, { kind: 'set_card_points', card: 'Happier team', points: 4 }))
    expect(workshopLean(even)).toMatchObject({ leans: 'even', score: 0, words: 'Even, 5 to 5' })
    expect(said(apply(weighed, { kind: 'set_card_points', card: 'Happier team', points: 4 }))).toBe('“Happier team” now weighs 4.')
  })
  it('the columns it weighs say their weight, for or against (after a limit); the others count cards', () => {
    const board = ok(apply(filled(), { kind: 'set_card_points', card: 'Happier team', points: 3 }))
    expect(workshopLaneCaption(board, 'pros')).toBe('+4')
    expect(workshopLaneCaption(board, 'cons')).toBe('−1')
    expect(workshopLaneCaption(board, 'criteria')).toBe('1')
    expect(workshopLaneSpoken(board, 'pros')).toBe('2 cards, weighing 4')
    const limited = ok(apply(board, { kind: 'set_lane_capacity', lane: 'Pros', capacity: 3 }))
    expect(workshopLaneCaption(limited, 'pros')).toBe('2 / 3 · +4')
    expect(workshopLaneSpoken(limited, 'pros')).toBe('2 of 3, weighing 4')
  })
  it('a weighed card says its weight under its words, and takes it back to the canvas', () => {
    const board = ok(apply(filled(), { kind: 'set_card_points', card: 'Happier team', points: 3 }))
    const card = board.cards.find(item => item.label === 'Happier team')!
    expect(workshopCardText(board, card)).toBe('Happier team\nweight 3')
    expect(workshopCardNoteText(board, card)).toBe('Happier team · weight 3')
    const plain = board.cards.find(item => item.label === 'Easier hiring')!
    expect(workshopCardText(board, plain)).toBe('Easier hiring')
  })
  it('a note dropped on it with a weight written at the end becomes a card of that weight', () => {
    const board = filled()
    const made = workshopNoteCandidate(board, 'cons', { id: 'n1', label: 'Customers wait till Monday · weight 4' })!
    const card = made.cards.find(item => item.id === 'n1')!
    expect([card.label, card.points]).toEqual(['Customers wait till Monday', 4])
    expect(workshopLean(made)!.words).toBe('Leans Cons, 5 to 2')
    // Out of range, or no weight at all: the words stay as they are.
    expect(workshopWeightOf('Top 3 reasons')).toEqual({ label: 'Top 3 reasons' })
    expect(workshopWeightOf('Risky (weight 9)')).toEqual({ label: 'Risky (weight 9)' })
    expect(workshopWeightOf('Risky (weight 2)')).toEqual({ label: 'Risky', weight: 2 })
  })
  it('a weight is 1 to 5, and only on a board that weighs', () => {
    expect(no(apply(filled(), { kind: 'set_card_points', card: 'Happier team', points: 6 })).reason).toBe('A card weighs from 1 to 5.')
    const unweighed = ok(apply(filled(), { kind: 'set_weighing', off: true }))
    expect(no(apply(unweighed, { kind: 'set_card_points', card: 'Happier team', points: 3 })).reason).toBe('This workshop counts cards, not points. You can set how many cards a lane holds.')
    expect(describeWorkshopEdits(unweighed).find(item => item.kind === 'set_card_points')!.accepted).toBe(false)
    expect(() => validateWorkshop({ ...filled(), cards: [{ ...filled().cards[0], points: 0 }] })).toThrow('A card weighs from 1 to 5.')
  })
})

describe('chat reshapes it (the edits the chat and exec send)', () => {
  it('weighs other columns, stops weighing, and a removed column takes the weighing with it', () => {
    const board = ok(apply(filled(), { kind: 'set_card_points', card: 'Happier team', points: 3 }))
    const other = ok(apply(board, { kind: 'set_weighing', for: 'Criteria', against: 'Costs' }))
    expect(other.weigh).toEqual({ for: 'criteria', against: 'costs' })
    expect(workshopLean(other)!.words).toBe('Even, 1 to 1')
    const off = ok(apply(board, { kind: 'set_weighing', off: true }))
    expect([off.weigh, off.cards.some(card => card.points !== undefined)]).toEqual([undefined, false])
    expect(workshopLean(off)).toBeNull()
    const renamed = ok(apply(board, { kind: 'rename_lane', lane: 'Pros', label: 'Upsides' }, { kind: 'add_lane', label: 'Risks' }))
    expect(workshopLean(renamed)!.words).toBe('Leans Upsides, 4 to 1')
    const emptied = ok(apply(board, { kind: 'remove_card', card: 'Slower support' }, { kind: 'remove_lane', lane: 'Cons' }))
    expect(emptied.weigh).toBeUndefined()
    expect(emptied.cards.some(card => card.points !== undefined)).toBe(false)
    expect(no(apply(board, { kind: 'set_weighing', for: 'Pros', against: 'Pros' })).reason).toBe('Weigh two different columns against each other.')
    expect(no(apply(board, { kind: 'set_weighing', for: 'Pros' })).code).toBe('invalid_edit')
  })
  it('a plain board of columns can start weighing; no other kind of board weighs', () => {
    const plain = validateWorkshop({ version: 1, title: 'Vendor A or B', lanes: [{ id: 'a', label: 'Vendor A' }, { id: 'b', label: 'Vendor B' }], cards: [] })
    const weighed = ok(apply(plain, { kind: 'set_weighing', for: 'Vendor A', against: 'Vendor B' }))
    expect(boardLegend(weighed)[0]).toEqual({ icon: 'flag', text: 'Nothing weighed yet' })
    const [first, second] = releasePlan.lanes
    expect(no(apply(releasePlan, { kind: 'set_weighing', for: { id: first.id }, against: { id: second.id } })).reason).toBe('Only a board of plain columns weighs one column against another.')
    expect(() => validateWorkshop({ ...releasePlan, weigh: { for: first.id, against: second.id } })).toThrow('Only a board of plain columns')
  })
  it('the legend says the lean first, before the rules', () => {
    const board = ok(apply(filled(), { kind: 'add_rule', rule: { kind: 'bin', lane: 'costs' } } as WorkshopEdit))
    expect(boardLegend(board).map(item => item.text)).toEqual(['Leans Pros, 2 to 1', 'Costs is a bin'])
  })
})
