import { describe, expect, it } from 'vitest'
import {
  gradeQuiz, gradeResponse, readAnswerQuestions, readQuizKey, readResponse, readResponseKeyEntry, validateWorkshop,
  type QuizKey, type Workshop,
} from '../../src/workshops/model'
import { kendallTauDistance } from '../../src/workshops/learnModel'
import '../../src/workshops/behaviour'

// Round 2's answer contract (quiz.ts): a learner's answer is a tagged union read against the board and graded with
// partial credit and a truth for the reveal. Ids and numbers only; bare placements still read as placements.

const set = { by: 'Tim', at: '2026-12-04T10:00:00.000Z', via: 'chat' as const }
const answer = (type: string, extra: Record<string, unknown> = {}) => ({ id: 'answer', kind: 'answer', on: true, severity: 'warn', set, questions: [{ qid: 'q', type, keyRef: 'k', ...extra }] })
const withRules = (board: Workshop, ...rules: unknown[]): Workshop => ({ ...board, behaviour: { version: 1, rev: 1, rules: rules as any } })

const timeline = (): Workshop => withRules({
  version: 1, kind: 'axis' as any, title: 'Era 1 on a timeline',
  axis: { scale: 'linear', min: 2008, max: 2018, unit: 'year', tick: 1, mode: 'place' },
  lanes: [{ id: 'tray', label: 'To place' }, { id: 'track', label: 'Timeline' }],
  cards: [
    { id: 'watson', label: 'Watson wins Jeopardy!', laneId: 'tray' },
    { id: 'alexnet', label: 'AlexNet', laneId: 'tray' },
    { id: 'alphago', label: 'AlphaGo', laneId: 'tray' },
    { id: 'chatgpt', label: 'Pinned anchor', laneId: 'track', at: 2016 },
  ],
}, answer('place'), { id: 'pin', kind: 'locked', on: true, severity: 'refuse', set, cards: ['chatgpt'] })
const timelineKey: QuizKey = { k: { at: { watson: 2011, alexnet: 2012, alphago: 2016 } } }

const estimate = (scale: 'linear' | 'log' = 'log', range = false): Workshop => withRules({
  version: 1, kind: 'axis' as any, title: 'How big was GPT-3?',
  axis: scale === 'log'
    ? { scale: 'log', min: 1e8, max: 1e13, unit: 'number', tick: 1, mode: 'estimate', ...(range && { range: true as const }) }
    : { scale: 'linear', min: 0, max: 60, unit: 'percent', tick: 5, mode: 'estimate', ...(range && { range: true as const }) },
  lanes: [{ id: 'tray', label: 'Your guess' }, { id: 'track', label: 'Axis' }],
  cards: [{ id: 'guess', label: 'Your guess', laneId: 'tray' }],
}, answer('estimate'))

const ranking = (): Workshop => withRules({
  version: 1, title: 'Rank what changed most',
  lanes: [{ id: 'list', label: 'Your order' }, { id: 'tray', label: 'Unranked' }],
  cards: ['seeing', 'language', 'science', 'work'].map(id => ({ id, label: id, laneId: 'list' })),
}, answer('rank'))

const tree = (): Workshop => withRules({
  version: 1, kind: 'nest', title: 'Sort into a tree', nest: { layout: 'tree' },
  lanes: [{ id: 'tree', label: 'Tree' }, { id: 'tray', label: 'Unsorted' }],
  cards: [
    { id: 'se', label: 'Social engineering', laneId: 'tree' },
    { id: 'phishing', label: 'Phishing', laneId: 'tree', parentId: 'se' },
    { id: 'vishing', label: 'Vishing', laneId: 'tree', parentId: 'se' },
    { id: 'email', label: 'Email', laneId: 'tray' },
    { id: 'sms', label: 'Text message', laneId: 'tray' },
    { id: 'call', label: 'Phone call', laneId: 'tray' },
  ],
} as Workshop, answer('tree'))
const treeKey: QuizKey = { k: { parent: { email: 'phishing', sms: 'phishing', call: 'vishing' } } }

const pipeline = (): Workshop => withRules({
  version: 1, title: 'Assemble the recipe',
  lanes: [
    { id: 's1', label: 'Slot 1', station: { column: 0, row: 0, next: ['s2'], outcome: 'first' } },
    { id: 's2', label: 'Slot 2', station: { column: 1, row: 0, next: ['s3'], outcome: 'second' } },
    { id: 's3', label: 'Slot 3', station: { column: 2, row: 0, next: [], outcome: 'third' } },
  ],
  cards: ['text', 'pretrain', 'finetune', 'decoy'].map(id => ({ id, label: id, laneId: 's1' })),
}, answer('slot'))
const slotKey: QuizKey = { k: { slot: { s1: 'text', s2: 'pretrain', s3: 'finetune' } } }

describe('readResponse: the tagged union, read against the board', () => {
  it('a bare list of placements reads as placements on a quiz, as before round 2', () => {
    const board = validateWorkshop({
      version: 1, title: 'One question', lanes: [{ id: 'tray', label: 'Answers' }, { id: 'a', label: 'A' }, { id: 'b', label: 'B' }],
      cards: [{ id: 'chip', label: 'Chip', laneId: 'tray' }],
      quiz: { mode: 'graded', tray: 'tray', questions: [{ qid: 'q1', prompt: 'Pick', lanes: ['a', 'b'], cards: ['chip'] }] },
    })
    expect(readResponse(board, [{ cardId: 'chip', laneId: 'a', index: 0 }])).toEqual({ t: 'placements', placements: [{ cardId: 'chip', laneId: 'a', index: 0 }] })
    expect(readResponse(board, { t: 'placements', placements: [{ cardId: 'chip', laneId: 'b' }] })).toEqual({ t: 'placements', placements: [{ cardId: 'chip', laneId: 'b', index: 0 }] })
    expect(() => readResponse(board, [{ cardId: 'nope', laneId: 'a' }])).toThrow(/not an answer/)
  })

  it('values: cards on the board, numbers on its axis; a pinned anchor is not answered', () => {
    const board = timeline()
    expect(readResponse(board, { t: 'values', at: { watson: 2011, alexnet: 2012 } })).toEqual({ t: 'values', at: { watson: 2011, alexnet: 2012 } })
    expect(() => readResponse(board, { t: 'values', at: { watson: 2030 } })).toThrow(/on the axis, from 2008 to 2018/)
    expect(() => readResponse(board, { t: 'values', at: { ghost: 2011 } })).toThrow(/own cards/)
    expect(() => readResponse(board, { t: 'values', at: { watson: '2011' } })).toThrow(/is a number/)
    expect(() => readResponse(board, { t: 'values', at: { watson: Number.NaN } })).toThrow(/is a number/)
    expect(() => readResponse(board, { t: 'values', at: { chatgpt: 2014 } })).toThrow(/fixed on the axis/)
    expect(() => readResponse(board, { t: 'ranges', at: { watson: [2010, 2012] } })).toThrow(/takes values, not ranges/)
  })

  it('ranges: in order, on the axis, within the board’s rangeWidth; a range board refuses a point', () => {
    const board = withRules(estimate('linear', true), answer('estimate'), { id: 'w', kind: 'rangeWidth', on: true, severity: 'refuse', set, max: 30 })
    expect(readResponse(board, { t: 'ranges', at: { guess: [10, 20] } })).toEqual({ t: 'ranges', at: { guess: [10, 20] } })
    expect(() => readResponse(board, { t: 'ranges', at: { guess: [20, 10] } })).toThrow(/low end is at most/)
    expect(() => readResponse(board, { t: 'ranges', at: { guess: [0, 50] } })).toThrow(/wider than the board allows/)
    expect(() => readResponse(board, { t: 'ranges', at: { guess: [10] } })).toThrow(/low and a high end/)
    expect(() => readResponse(board, { t: 'values', at: { guess: 15 } })).toThrow(/takes a range/)
  })

  it('a log axis takes only numbers inside its ends (never 0 or below)', () => {
    const board = estimate('log')
    expect(readResponse(board, { t: 'values', at: { guess: 1.75e11 } })).toEqual({ t: 'values', at: { guess: 1.75e11 } })
    expect(() => readResponse(board, { t: 'values', at: { guess: 0 } })).toThrow(/on the axis/)
    expect(() => readResponse(board, { t: 'values', at: { guess: 5e13 } })).toThrow(/on the axis/)
  })

  it('order and parents: the board’s own cards, once each; a tree answer with a loop is refused', () => {
    expect(readResponse(ranking(), { t: 'order', order: ['work', 'seeing'] })).toEqual({ t: 'order', order: ['work', 'seeing'] })
    expect(() => readResponse(ranking(), { t: 'order', order: ['work', 'work'] })).toThrow(/each card once/)
    expect(() => readResponse(ranking(), { t: 'order', order: ['robots'] })).toThrow(/own cards/)
    expect(readResponse(tree(), { t: 'parents', parent: { email: 'phishing', call: null } })).toEqual({ t: 'parents', parent: { email: 'phishing', call: null } })
    expect(() => readResponse(tree(), { t: 'parents', parent: { se: 'phishing' } })).toThrow(/its own branch/)
    expect(() => readResponse(tree(), { t: 'parents', parent: { email: 'email' } })).toThrow(/under itself/)
  })

  it('wave B answers are named in the union and refused until their boards land; unknown tags are refused', () => {
    expect(() => readResponse(ranking(), { t: 'edges', edges: [['seeing', 'work']] })).toThrow(/not answered on a board yet/)
    expect(() => readResponse(ranking(), { t: 'points', at: {} })).toThrow(/not answered on a board yet/)
    expect(() => readResponse(ranking(), { t: 'flags', at: {} })).toThrow(/not answered on a board yet/)
    expect(() => readResponse(ranking(), { t: 'route', path: [] })).toThrow(/not answered on a board yet/)
    expect(() => readResponse(ranking(), { t: 'vibes' })).toThrow(/placements, values, ranges, order or parents/)
  })

  it('slot placements on a board of stations: each card once, in a lane on the board', () => {
    expect(readResponse(pipeline(), [{ cardId: 'text', laneId: 's1', index: 0 }]).t).toBe('placements')
    expect(() => readResponse(pipeline(), [{ cardId: 'text', laneId: 'nowhere' }])).toThrow(/slot is not on this board/)
    expect(() => readResponse(pipeline(), [{ cardId: 'text', laneId: 's1' }, { cardId: 'text', laneId: 's2' }])).toThrow(/each card once/)
  })
})

describe('the answer rule takes round 2’s types, one question on its own board, and holds no answer', () => {
  it('reads each type on a board that can take it, and refuses the wrong board', () => {
    expect(readAnswerQuestions([{ qid: 'q', type: 'place', keyRef: 'k' }], timeline())).toEqual([{ qid: 'q', type: 'place', keyRef: 'k' }])
    expect(readAnswerQuestions([{ qid: 'q', type: 'estimate', keyRef: 'k' }], estimate())[0].type).toBe('estimate')
    expect(readAnswerQuestions([{ qid: 'q', type: 'rank', keyRef: 'k' }], ranking())[0].type).toBe('rank')
    expect(readAnswerQuestions([{ qid: 'q', type: 'tree', keyRef: 'k' }], tree())[0].type).toBe('tree')
    expect(readAnswerQuestions([{ qid: 'q', type: 'slot', keyRef: 'k' }], pipeline())[0].type).toBe('slot')
    expect(() => readAnswerQuestions([{ qid: 'q', type: 'place', keyRef: 'k' }], estimate())).toThrow(/answered on a timeline/)
    expect(() => readAnswerQuestions([{ qid: 'q', type: 'tree', keyRef: 'k' }], ranking())).toThrow(/drawn as a tree/)
    expect(() => readAnswerQuestions([{ qid: 'q', type: 'slot', keyRef: 'k' }], ranking())).toThrow(/board of stations/)
    expect(() => readAnswerQuestions([{ qid: 'q', type: 'place', keyRef: 'k' }, { qid: 'r', type: 'place', keyRef: 'l' }], timeline())).toThrow(/one question on its own board/)
    expect(() => readAnswerQuestions([{ qid: 'q', type: 'place', keyRef: 'k', at: { watson: 2011 } }], timeline())).toThrow(/kept apart/)
  })

  it('wave B types are declared and refused, by name', () => {
    expect(() => readAnswerQuestions([{ qid: 'q', type: 'connect', keyRef: 'k' }], ranking())).toThrow(/Connecting cause and effect is not available yet/)
    expect(() => readAnswerQuestions([{ qid: 'q', type: 'route', keyRef: 'k' }], ranking())).toThrow(/not available yet/)
    expect(() => readAnswerQuestions([{ qid: 'q', type: 'spot', keyRef: 'k' }], ranking())).toThrow(/not available yet/)
  })

  it('keys are checked against the board: every chip, values on the axis, tolerances that make sense', () => {
    expect(readQuizKey(timeline(), timelineKey)).toEqual(timelineKey)
    const q = { qid: 'q', type: 'place' as const, keyRef: 'k' }
    expect(() => readResponseKeyEntry(timeline(), q, { at: { watson: 2011 } })).toThrow(/every chip/)
    expect(() => readResponseKeyEntry(timeline(), q, { at: { watson: 2011, alexnet: 2012, alphago: 2040 } })).toThrow(/on the axis/)
    expect(() => readResponseKeyEntry(timeline(), q, { ...timelineKey.k, tolerance: { full: 2, half: 1 } })).toThrow(/half mark is at least its full/)
    const e = { qid: 'q', type: 'estimate' as const, keyRef: 'k' }
    expect(readResponseKeyEntry(estimate(), e, { value: 1.75e11, tolerance: { kind: 'ratio', full: 0.25, half: 1 } })).toEqual({ value: 1.75e11, tolerance: { kind: 'ratio', full: 0.25, half: 1 } })
    expect(() => readResponseKeyEntry(estimate(), e, { value: 1.75e11, tolerance: { kind: 'percent', full: 1, half: 2 } })).toThrow(/ratio or abs/)
    expect(() => readResponseKeyEntry(tree(), { qid: 'q', type: 'tree', keyRef: 'k' }, { parent: { se: 'email', email: 'se' } })).toThrow(/no loops/)
    expect(() => readResponseKeyEntry(pipeline(), { qid: 'q', type: 'slot', keyRef: 'k' }, { slot: { s1: 'text', s2: 'text' } })).toThrow(/each card in one slot/)
  })
})

describe('gradeResponse: partial credit, a truth for the reveal, never the answer in the sentence', () => {
  it('place: 1 within full, 0.5 within half, else 0; correct only when every chip is on its spot', () => {
    const all = gradeResponse(timeline(), { t: 'values', at: { watson: 2011, alexnet: 2012, alphago: 2016 } }, timelineKey)
    expect(all).toMatchObject({ score: 3, max: 3 })
    expect(all.perQuestion[0]).toMatchObject({ correct: true, partial: 1, sentence: 'Question 1: right.' })
    const near = gradeResponse(timeline(), { t: 'values', at: { watson: 2012, alexnet: 2012, alphago: 2009 } }, timelineKey).perQuestion[0]
    expect(near).toMatchObject({ correct: false, points: 1.5, max: 3, partial: 0.5 })
    expect(near.marks).toEqual({ watson: false, alexnet: true, alphago: false })
    expect(near.truth).toEqual({ t: 'values', at: { watson: 2011, alexnet: 2012, alphago: 2016 }, close: { watson: 'half', alexnet: 'full', alphago: 'off' } })
    expect(near.sentence).toBe('Question 1: close. 1 chip of 3 on the spot, 1 close.')
    expect(near.sentence).not.toMatch(/2011|2016/)
  })

  it('place: tolerance bounds are inclusive at both marks, and a chip left in the tray scores nothing', () => {
    const key: QuizKey = { k: { at: { watson: 2011, alexnet: 2012, alphago: 2016 }, tolerance: { full: 1, half: 2 } } }
    const edge = gradeResponse(timeline(), { t: 'values', at: { watson: 2012, alexnet: 2010, alphago: 2013 } }, key).perQuestion[0]
    expect(edge.truth).toMatchObject({ close: { watson: 'full', alexnet: 'half', alphago: 'off' } })
    expect(edge.points).toBe(1.5)
    const missing = gradeResponse(timeline(), { t: 'values', at: { watson: 2011 } }, timelineKey).perQuestion[0]
    expect(missing).toMatchObject({ points: 1, max: 3 })
    expect(missing.sentence).toMatch(/2 chips not placed yet/)
  })

  it('estimate, log scale: the error is the factor between guess and truth', () => {
    const key: QuizKey = { k: { value: 1.75e11, tolerance: { kind: 'ratio', full: 0.25, half: 1 } } }
    const at = (guess: number) => gradeResponse(estimate('log'), { t: 'values', at: { guess } }, key).perQuestion[0]
    expect(at(2e11)).toMatchObject({ points: 1, correct: true })   // ×1.14
    expect(at(1.4e11)).toMatchObject({ points: 1 })                // ×1.25, the bound itself
    expect(at(3.5e11)).toMatchObject({ points: 0.5 })              // ×2, the half bound
    expect(at(1.5e9)).toMatchObject({ points: 0 })                 // GPT-2's size: ×117 off
    expect(at(1.5e9).sentence).toBe('Question 1: not quite. Your estimate was too low.')
    expect(at(1e12).sentence).toMatch(/too high/)
    expect(at(1.5e9).truth).toEqual({ t: 'values', at: { guess: 1.75e11 }, close: { guess: 'off' } })
  })

  it('estimate, linear: abs or relative tolerance; defaults scale with the axis', () => {
    const abs: QuizKey = { k: { value: 15.3, tolerance: { kind: 'abs', full: 2, half: 5 } } }
    const at = (guess: number, key = abs) => gradeResponse(estimate('linear'), { t: 'values', at: { guess } }, key).perQuestion[0].points
    expect([at(16), at(19), at(25)]).toEqual([1, 0.5, 0])
    const rel: QuizKey = { k: { value: 20, tolerance: { kind: 'ratio', full: 0.1, half: 0.3 } } }
    expect([at(21, rel), at(25, rel), at(30, rel)]).toEqual([1, 0.5, 0])
    // No tolerance kept: within 2% of the axis span (1.2 points of 60) full, 10% (6 points) half.
    const plain: QuizKey = { k: { value: 15.3 } }
    expect([at(16, plain), at(20, plain), at(30, plain)]).toEqual([1, 0.5, 0])
  })

  it('estimate, range mode: inside and narrow full, inside and wide half, outside 0, each with a calibration sentence', () => {
    const key: QuizKey = { k: { value: 15.3, tolerance: { kind: 'abs', full: 10, half: 20 } } }
    const at = (lo: number, hi: number) => gradeResponse(estimate('linear', true), { t: 'ranges', at: { guess: [lo, hi] } }, key).perQuestion[0]
    expect(at(10, 20)).toMatchObject({ points: 1, correct: true })
    expect(at(10, 20).sentence).toBe('Question 1: right. Your range held the answer, and it was narrow: well calibrated.')
    expect(at(0, 40)).toMatchObject({ points: 0.5, sentence: 'Question 1: close. Your range held the answer. Narrower next time?' })
    expect(at(20, 30)).toMatchObject({ points: 0, sentence: 'Question 1: not quite. The answer was outside your range. Widen it when you are unsure.' })
    expect(at(15.3, 15.3).points).toBe(1)                             // the truth on a zero-width range still counts
    expect(at(5.3, 15.3).points).toBe(1)                              // width 10 = the full bound
    // A range as wide as the line always holds the truth: it earns nothing, or a range would teach no calibration.
    expect(at(0, 60)).toMatchObject({ points: 0, sentence: 'Question 1: not quite. Your range held the answer, but it was too wide to count. Commit to a narrower band.' })
    expect(at(0, 41).points).toBe(0)                                  // past twice the half mark
  })

  it('estimate, range mode on a log axis: width is the factor between the ends', () => {
    const key: QuizKey = { k: { value: 1.75e11, tolerance: { kind: 'ratio', full: 9, half: 99 } } }
    const at = (lo: number, hi: number) => gradeResponse(estimate('log', true), { t: 'ranges', at: { guess: [lo, hi] } }, key).perQuestion[0].points
    expect(at(1e11, 5e11)).toBe(1)   // ×5 wide
    expect(at(1e10, 1e12)).toBe(0.5) // ×100 wide
    expect(at(1e9, 1e10)).toBe(0)
    expect(at(1e8, 1e13)).toBe(0)    // the whole line: holds the truth, commits to nothing
  })

  it('rank: Kendall-tau distance in share of pairs; exact is full marks', () => {
    expect(kendallTauDistance(['a', 'b', 'c', 'd'], ['a', 'b', 'c', 'd'])).toBe(0)
    expect(kendallTauDistance(['b', 'a', 'c', 'd'], ['a', 'b', 'c', 'd'])).toBe(1)
    expect(kendallTauDistance(['d', 'c', 'b', 'a'], ['a', 'b', 'c', 'd'])).toBe(6)
    expect(kendallTauDistance(['a', 'b'], ['a', 'b', 'c'])).toBe(2)   // c left out: its 2 pairs lost
    const key: QuizKey = { k: { order: ['seeing', 'language', 'science', 'work'] } }
    const exact = gradeResponse(ranking(), { t: 'order', order: ['seeing', 'language', 'science', 'work'] }, key).perQuestion[0]
    expect(exact).toMatchObject({ correct: true, points: 4, max: 4, partial: 1 })
    expect(exact.truth).toEqual({ t: 'order', order: ['seeing', 'language', 'science', 'work'] })
    const swap = gradeResponse(ranking(), { t: 'order', order: ['language', 'seeing', 'science', 'work'] }, key).perQuestion[0]
    expect(swap).toMatchObject({ correct: false, points: 3.333, partial: 0.833 })
    expect(swap.sentence).toBe('Question 1: close. 1 pair of 6 the other way round.')
    const reversed = gradeResponse(ranking(), { t: 'order', order: ['work', 'science', 'language', 'seeing'] }, key).perQuestion[0]
    expect(reversed).toMatchObject({ points: 0, sentence: 'Question 1: not quite. 6 pairs of 6 the other way round.' })
  })

  it('tree: a point per card under its parent, half under the right grandparent or a level too deep', () => {
    const right = gradeResponse(tree(), { t: 'parents', parent: { email: 'phishing', sms: 'phishing', call: 'vishing' } }, treeKey).perQuestion[0]
    expect(right).toMatchObject({ correct: true, points: 3, max: 3 })
    expect(right.truth).toEqual({ t: 'parents', parent: { email: 'phishing', sms: 'phishing', call: 'vishing' } })
    // email right; sms under email (a level too deep, under the right parent); call under Social engineering (its right grandparent).
    const near = gradeResponse(tree(), { t: 'parents', parent: { email: 'phishing', sms: 'email', call: 'se' } }, treeKey).perQuestion[0]
    expect(near).toMatchObject({ points: 2, partial: 0.667 })
    expect(near.marks).toEqual({ email: true, sms: false, call: false })
    expect(near.sentence).toBe('Question 1: close. 1 card of 3 under the right parent, 2 on the right branch.')
    // The wrong branch earns nothing: call under phishing.
    expect(gradeResponse(tree(), { t: 'parents', parent: { email: 'phishing', sms: 'phishing', call: 'phishing' } }, treeKey).perQuestion[0].points).toBe(2)
    const none = gradeResponse(tree(), { t: 'parents', parent: {} }, treeKey).perQuestion[0]
    expect(none.points).toBe(0)
  })

  it('slot: a point per slot holding its card; a decoy in a slot earns nothing there', () => {
    const put = (cardId: string, laneId: string) => ({ cardId, laneId, index: 0 })
    const right = gradeResponse(pipeline(), { t: 'placements', placements: [put('text', 's1'), put('pretrain', 's2'), put('finetune', 's3')] }, slotKey).perQuestion[0]
    expect(right).toMatchObject({ correct: true, points: 3, max: 3, truth: { t: 'slots', slot: { s1: 'text', s2: 'pretrain', s3: 'finetune' } } })
    const decoy = gradeResponse(pipeline(), [put('text', 's1'), put('decoy', 's2'), put('finetune', 's3')], slotKey).perQuestion[0]
    expect(decoy).toMatchObject({ points: 2, partial: 0.667 })
    expect(decoy.marks).toEqual({ text: true, decoy: false, finetune: true })
  })

  it('a question refuses an answer of the wrong shape, and a missing key', () => {
    expect(() => gradeResponse(timeline(), { t: 'order', order: ['watson'] }, timelineKey)).toThrow(/takes values, not order/)
    expect(() => gradeResponse(timeline(), { t: 'values', at: {} }, {})).toThrow(/no answer kept yet/)
  })

  it('gradeQuiz delegates: chips in columns grade exactly as before, with no partial or truth added', () => {
    const board = validateWorkshop({
      version: 1, title: 'One question', lanes: [{ id: 'tray', label: 'Answers' }, { id: 'a', label: 'A' }, { id: 'b', label: 'B' }],
      cards: [{ id: 'chip', label: 'Chip', laneId: 'tray' }],
      quiz: { mode: 'graded', tray: 'tray', questions: [{ qid: 'q1', prompt: 'Pick', lanes: ['a', 'b'], cards: ['chip'] }] },
      behaviour: { version: 1, rev: 1, rules: [{ id: 'answer', kind: 'answer', on: true, severity: 'warn', set, questions: [{ qid: 'q1', type: 'single', keyRef: 'k1' }] }] },
    })
    const placements = [{ cardId: 'chip', laneId: 'a', index: 0 }]
    const graded = gradeQuiz(board, placements, { k1: { lane: 'a' } })
    expect(graded).toEqual(gradeResponse(board, { t: 'placements', placements }, { k1: { lane: 'a' } }))
    expect(graded).toEqual(gradeResponse(board, placements, { k1: { lane: 'a' } }))
    expect(graded.perQuestion[0]).toEqual({ qid: 'q1', type: 'single', correct: true, points: 1, max: 1, sentence: 'Question 1: right.', marks: { chip: true } })
  })
})
