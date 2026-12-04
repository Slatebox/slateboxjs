import { describe, expect, it } from 'vitest'
import { validateWorkshop, workshopLaneCaption, workshopLaneSpoken, type Workshop } from '../../src/workshops/model'
import { ruleSentence } from '../../src/workshops/behaviour'

const set = { by: 'Sam', at: '2026-12-03T00:00:00Z', via: 'preset' as const }
const poll = (extra: Record<string, unknown> = {}, show = 'after-answer'): Workshop => validateWorkshop({
  version: 1, title: 'Where would you use it?',
  lanes: [{ id: 'tray', label: 'Your vote' }, { id: 'a', label: 'Making images' }, { id: 'b', label: 'Spotting fakes' }],
  cards: [{ id: 'vote', label: 'My vote', laneId: 'tray' }],
  quiz: { mode: 'practice', tray: 'tray', questions: [{ qid: 'q1', prompt: 'Where would you use it?', lanes: ['a', 'b'], cards: ['vote'] }] },
  behaviour: { version: 1, rev: 0, rules: [{ id: 'rule-1', kind: 'tally', on: true, severity: 'warn', set, show }] },
  ...extra,
})

describe('the tally rule', () => {
  it('validates: warn only, one per board, show is one of three', () => {
    expect(() => poll({}, 'sometimes')).toThrow(/always, after-answer or host/)
    const bad = (rules: unknown[]) => () => validateWorkshop({ ...poll(), behaviour: { version: 1, rev: 0, rules } })
    expect(bad([{ id: 'r', kind: 'tally', on: true, severity: 'refuse', set, show: 'always' }])).toThrow(/never refuses/)
    expect(bad([{ id: 'r', kind: 'tally', on: true, severity: 'warn', set, show: 'always', max: 2 }])).toThrow(/does not take max/)
    expect(bad([{ id: 'r', kind: 'tally', on: true, severity: 'warn', set, show: 'always' }, { id: 's', kind: 'tally', on: true, severity: 'warn', set, show: 'host' }])).toThrow(/one tally/)
  })
  it('says what it does, without "(a warning only)"', () => {
    const board = poll()
    expect(ruleSentence(board.behaviour!.rules[0], board)).toBe('Each column shows what share of everyone chose it, once you have answered.')
  })
  it('hides the share until this person answers, then shows the class counts', () => {
    const tally = { counts: { a: 3, b: 1 } }
    expect(workshopLaneCaption(poll({ tally }), 'a')).toBe('')
    const voted = { ...poll({ tally }), cards: [{ id: 'vote', label: 'My vote', laneId: 'a' }] }
    expect(workshopLaneCaption(voted, 'a')).toBe('75% · 3')
    expect(workshopLaneCaption(voted, 'b')).toBe('25% · 1')
    expect(workshopLaneSpoken(voted, 'a')).toBe('75 percent, 3 of 4')
    expect(workshopLaneCaption(voted, 'tray')).toBe('0')
  })
  it('counts the cards on a team board with no class counts', () => {
    const team = { ...poll({}, 'always'), cards: [{ id: 'vote', label: 'My vote', laneId: 'b' }] }
    expect(workshopLaneCaption(team, 'b')).toBe('100% · 1')
  })
  it('rejects counts for columns not on the board', () => {
    expect(() => poll({ tally: { counts: { z: 1 } } })).toThrow(/not on the board/)
  })
  it('shows the host the shares (viewer host), before any answer and under show host, which no one else sees', () => {
    const counts = { a: 3, b: 1 }
    expect(workshopLaneCaption(poll({ tally: { counts } }, 'host'), 'a')).toBe('0')
    expect(workshopLaneCaption(poll({ tally: { counts, viewer: 'host' } }, 'host'), 'a')).toBe('75% · 3')
    expect(workshopLaneCaption(poll({ tally: { counts, viewer: 'host' } }), 'a')).toBe('75% · 3')
    // A host on a team board passes no counts: the cards are the votes.
    const team = { ...poll({ tally: { viewer: 'host' } }, 'host'), cards: [{ id: 'vote', label: 'My vote', laneId: 'b' }] }
    expect(workshopLaneCaption(team, 'b')).toBe('100% · 1')
    expect(() => poll({ tally: { viewer: 'learner' } })).toThrow(/viewer is the host/)
  })
})
