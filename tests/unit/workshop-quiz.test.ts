import { describe, expect, it } from 'vitest'
import {
  applyPlacements, applyWorkshopEdits, gradeQuiz, markQuizResults, quizScoreText, quizStageBoard, readPlacements, readQuizKey, validateWorkshop,
  type QuizKey, type QuizPlacement, type Workshop, type WorkshopEdit, type WorkshopEditResult,
} from '../../src/workshops/model'
import { samplePipeline } from '../../src/workshops/rules'
import { behaviourLines, checkBehaviour, checkWorkshopMove, maxBehaviourRules } from '../../src/workshops/behaviour'

// Knowledge checks (Slatebox Learn U2): a board of plain columns whose cards are answer chips, graded by an answer rule
// that holds no answer. The answers are a key kept apart from the board; grading compares ids only.

const ok = (result: WorkshopEditResult): Workshop => {
  if ('refused' in result) throw new Error('refused: ' + result.refused.reason)
  return result.workshop
}
const no = (result: WorkshopEditResult) => {
  if (!('refused' in result)) throw new Error('expected a refusal')
  return result.refused
}
const tim = { actor: { by: 'Tim', via: 'chat' as const }, now: '2026-12-03T10:00:00.000Z' }
const apply = (board: Workshop, ...edits: WorkshopEdit[]) => applyWorkshopEdits(board, edits, tim)

const stages = [
  { qid: 'q1', prompt: 'Who wrote the first published program?', lanes: ['c1', 'c2', 'c3', 'c4'], labels: ['Babbage', 'Lovelace', 'Turing', 'Hopper'], cards: ['q1-chip'] },
  { qid: 'q2', prompt: 'ImageNet was released in 2009.', lanes: ['c1', 'c2'], labels: ['True', 'False'], cards: ['q2-chip'] },
  { qid: 'q3', prompt: 'Which of these are transformer models?', lanes: ['c1', 'c2', 'c3'], labels: ['BERT', 'AlexNet', 'GPT-2'], cards: ['q3-a', 'q3-b', 'q3-c'] },
  { qid: 'q4', prompt: 'Put these in order, earliest first.', lanes: ['c1', 'c2', 'c3'], labels: ['1st', '2nd', '3rd'], cards: ['q4-x', 'q4-y', 'q4-z'] },
  { qid: 'q5', prompt: 'Match each to its kind.', lanes: ['c1', 'c2'], labels: ['Mammal', 'Bird'], cards: ['q5-dog', 'q5-cat', 'q5-owl'] },
]
const chips = stages.flatMap(stage => stage.cards)
const base = (): Workshop => validateWorkshop({
  version: 1, title: 'AI moments check',
  lanes: [{ id: 'tray', label: 'Answers' }, { id: 'c1', label: 'A' }, { id: 'c2', label: 'B' }, { id: 'c3', label: 'C' }, { id: 'c4', label: 'D' }],
  cards: chips.map(id => ({ id, label: 'Chip ' + id, laneId: 'tray' })),
  quiz: { mode: 'graded', tray: 'tray', questions: stages },
})
const answerRule = {
  kind: 'answer' as const,
  questions: [
    { qid: 'q1', type: 'single', keyRef: 'k1', explain: 'Ada Lovelace wrote it for the Analytical Engine.' },
    { qid: 'q2', type: 'truefalse', keyRef: 'k2' },
    { qid: 'q3', type: 'multi', keyRef: 'k3' },
    { qid: 'q4', type: 'order', keyRef: 'k4' },
    { qid: 'q5', type: 'match', keyRef: 'k5' },
  ],
}
const check = (mode: 'practice' | 'graded' = 'graded') => {
  const board = ok(apply(base(), { kind: 'add_rule', rule: answerRule } as WorkshopEdit))
  return mode === 'graded' ? board : ok(apply(board, { kind: 'set_quiz', mode }))
}
const key: QuizKey = {
  k1: { lane: 'c2' }, k2: { lane: 'c1' }, k3: { lanes: ['c1', 'c3'] },
  k4: { order: ['q4-y', 'q4-x', 'q4-z'] }, k5: { pairs: { 'q5-dog': 'c1', 'q5-cat': 'c1', 'q5-owl': 'c2' } },
}
const put = (cardId: string, laneId: string, index = 0): QuizPlacement => ({ cardId, laneId, index })
const allRight = [put('q1-chip', 'c2'), put('q2-chip', 'c1'), put('q3-a', 'c1'), put('q3-c', 'c3'), put('q4-y', 'c1'), put('q4-x', 'c2'), put('q4-z', 'c3'),
  put('q5-dog', 'c1'), put('q5-cat', 'c1', 1), put('q5-owl', 'c2')]

describe('a knowledge check is a board of columns with its questions as data', () => {
  it('keeps its questions through the one gate, and refuses what it cannot be', () => {
    const board = base()
    expect(board.quiz?.questions.map(q => q.qid)).toEqual(['q1', 'q2', 'q3', 'q4', 'q5'])
    expect(validateWorkshop(JSON.parse(JSON.stringify(board))).quiz).toEqual(board.quiz)
    const raw = JSON.parse(JSON.stringify(board))
    expect(() => validateWorkshop({ ...raw, quiz: { ...raw.quiz, questions: [{ ...stages[0], lanes: ['tray', 'c1'] }] } })).toThrow(/not a choice/)
    expect(() => validateWorkshop({ ...raw, quiz: { ...raw.quiz, questions: [stages[0], { ...stages[1], cards: ['q1-chip'] }] } })).toThrow('Each answer chip answers one question.')
    expect(() => validateWorkshop({ ...raw, quiz: { ...raw.quiz, questions: [{ ...stages[0], cards: ['nope'] }] } })).toThrow(/not on the board/)
    expect(() => validateWorkshop({ ...samplePipeline(), quiz: raw.quiz })).toThrow('Only a board of plain columns can be a knowledge check.')
  })

  it('set_quiz makes a board a knowledge check and changes it', () => {
    const plain = validateWorkshop({ ...JSON.parse(JSON.stringify(base())), quiz: undefined })
    expect(plain.quiz).toBeUndefined()
    expect(no(apply(plain, { kind: 'set_quiz', mode: 'practice' })).reason).toMatch(/needs its tray and its questions/)
    const made = ok(apply(plain, { kind: 'set_quiz', tray: 'Answers', questions: stages }))
    expect(made.quiz?.tray).toBe('tray')
    expect(made.quiz?.mode).toBe('practice')
    expect(ok(apply(made, { kind: 'set_quiz', mode: 'graded' })).quiz?.mode).toBe('graded')
  })
})

describe('the answer rule grades without holding an answer', () => {
  it('only warns, says what it grades, and never takes an answer', () => {
    const board = check()
    const rule = board.behaviour!.rules[0]
    expect(rule.kind).toBe('answer')
    expect(rule.severity).toBe('warn')
    expect(behaviourLines(board)).toContain('Grades 5 questions. The answers are kept apart from the board.')
    expect(JSON.stringify(board)).not.toMatch(/"(lane|order|pairs|key|answer)":/)
    const leaky = { kind: 'answer', questions: [{ qid: 'q1', type: 'single', keyRef: 'k1', key: { lane: 'c2' } }] }
    expect(no(apply(base(), { kind: 'add_rule', rule: leaky } as unknown as WorkshopEdit)).reason).toMatch(/kept apart from the board/)
    expect(no(apply(base(), { kind: 'add_rule', rule: { ...answerRule, severity: 'refuse' } } as WorkshopEdit)).reason).toMatch(/never refuses a move/)
    expect(no(apply(board, { kind: 'add_rule', rule: answerRule } as WorkshopEdit)).reason).toMatch(/one answer rule/)
    const threeWay = { kind: 'answer', questions: [{ qid: 'q1', type: 'truefalse', keyRef: 'k1' }] }
    expect(no(apply(base(), { kind: 'add_rule', rule: threeWay } as WorkshopEdit)).reason).toMatch(/one answer chip|two columns/)
    expect(no(apply(base(), { kind: 'add_rule', rule: { kind: 'answer', questions: [{ qid: 'q9', type: 'single', keyRef: 'k9' }] } } as WorkshopEdit)).reason).toMatch(/no question q9/)
  })

  it('is one rule within the cap of 12 a board holds', () => {
    const lanes = ['tray', 'c1', 'c2', 'c3', 'c4']
    const next = (lane: string) => lanes[lanes.indexOf(lane) + 1] ?? 'c3'
    const others: WorkshopEdit[] = [
      ...lanes.map(lane => ({ kind: 'add_rule', rule: { kind: 'capacity', where: lane, max: 24 } }) as WorkshopEdit),
      ...lanes.map(lane => ({ kind: 'add_rule', rule: { kind: 'path', from: lane, to: [next(lane)], severity: 'warn' } }) as WorkshopEdit),
      { kind: 'add_rule', rule: { kind: 'path', from: 'any', noSkip: true, severity: 'warn' } } as WorkshopEdit,
    ]
    const board = ok(apply(base(), ...others))
    expect(board.behaviour!.rules.length).toBe(maxBehaviourRules - 1)
    const full = ok(apply(board, { kind: 'add_rule', rule: answerRule } as WorkshopEdit))
    expect(full.behaviour!.rules.length).toBe(maxBehaviourRules)
    expect(no(apply(full, { kind: 'add_rule', rule: { kind: 'bin', lane: 'c4' } } as WorkshopEdit)).reason).toBe('A board has up to 12 rules.')
  })

  it('set_rule reshapes its questions, so chat can change how a check is graded', () => {
    const board = check()
    const id = board.behaviour!.rules[0].id
    const next = ok(apply(board, { kind: 'set_rule', rule: id, questions: [{ qid: 'q1', type: 'single', keyRef: 'k1', explain: 'She published it in 1843.' }] }))
    expect((next.behaviour!.rules[0] as unknown as { questions: unknown[] }).questions).toEqual([{ qid: 'q1', type: 'single', keyRef: 'k1', explain: 'She published it in 1843.' }])
    expect(next.behaviour!.rev).toBe(board.behaviour!.rev + 1)
    expect(no(apply(board, { kind: 'set_rule', rule: id, questions: [{ qid: 'q1', type: 'single', keyRef: 'k1', answer: 'c2' }] })).reason).toMatch(/kept apart/)
  })

  it('warns while practicing (a chip outside its question, a slot already held), never in a graded check, and never refuses', () => {
    const practice = check('practice')
    const moved = practice.cards.map(card => card.id === 'q4-x' ? { ...card, laneId: 'c1' } : card)
    const first = { ...practice, cards: moved }
    const second = { ...first, cards: first.cards.map(card => card.id === 'q4-y' ? { ...card, laneId: 'c1' } : card) }
    const verdict = checkBehaviour(first, second)
    expect(verdict).toEqual({ ok: true, warnings: ['1st already holds an answer to question 4.'] })
    const outside = checkBehaviour(practice, { ...practice, cards: practice.cards.map(card => card.id === 'q2-chip' ? { ...card, laneId: 'c4' } : card) })
    expect(outside).toEqual({ ok: true, warnings: ['That chip answers question 2. Put it in one of its own columns.'] })
    const graded = check('graded')
    const gradedFirst = { ...graded, cards: graded.cards.map(card => card.id === 'q4-x' ? { ...card, laneId: 'c1' } : card) }
    expect(checkBehaviour(gradedFirst, { ...gradedFirst, cards: gradedFirst.cards.map(card => card.id === 'q4-y' ? { ...card, laneId: 'c1' } : card) })).toEqual({ ok: true, warnings: [] })
    const move = checkWorkshopMove(practice, { id: 'q2-chip' }, { id: 'c4' })
    expect('ok' in move && move.ok).toBe(true)
  })
})

describe('gradeQuiz: ids only, every question type', () => {
  const graded = check()
  const cases: [string, QuizPlacement[], { score: number; max: number; per: [string, number, number, boolean][] }][] = [
    ['all right', allRight, { score: 11, max: 11, per: [['q1', 1, 1, true], ['q2', 1, 1, true], ['q3', 3, 3, true], ['q4', 3, 3, true], ['q5', 3, 3, true]] }],
    ['nothing placed', [], { score: 1, max: 11, per: [['q1', 0, 1, false], ['q2', 0, 1, false], ['q3', 1, 3, false], ['q4', 0, 3, false], ['q5', 0, 3, false]] }],
    ['single wrong, true/false right', [put('q1-chip', 'c1'), put('q2-chip', 'c1')], { score: 2, max: 11, per: [['q1', 0, 1, false], ['q2', 1, 1, true], ['q3', 1, 3, false], ['q4', 0, 3, false], ['q5', 0, 3, false]] }],
    // multi: each choice judged, chosen or left: BERT chosen (right), AlexNet chosen (wrong), GPT-2 left (wrong).
    ['partial multi', [put('q3-a', 'c1'), put('q3-b', 'c2')], { score: 1, max: 11, per: [['q1', 0, 1, false], ['q2', 0, 1, false], ['q3', 1, 3, false], ['q4', 0, 3, false], ['q5', 0, 3, false]] }],
    ['two chips in one multi choice count once', [put('q3-a', 'c1'), put('q3-b', 'c1', 1), put('q3-c', 'c3')], { score: 3, max: 11, per: [['q1', 0, 1, false], ['q2', 0, 1, false], ['q3', 3, 3, true], ['q4', 0, 3, false], ['q5', 0, 3, false]] }],
    ['partial order', [put('q4-x', 'c1'), put('q4-y', 'c2'), put('q4-z', 'c3')], { score: 2, max: 11, per: [['q1', 0, 1, false], ['q2', 0, 1, false], ['q3', 1, 3, false], ['q4', 1, 3, false], ['q5', 0, 3, false]] }],
    ['partial match', [put('q5-dog', 'c1'), put('q5-cat', 'c2'), put('q5-owl', 'c2', 1)], { score: 3, max: 11, per: [['q1', 0, 1, false], ['q2', 0, 1, false], ['q3', 1, 3, false], ['q4', 0, 3, false], ['q5', 2, 3, false]] }],
  ]
  for (const [name, placements, want] of cases) {
    it(name, () => {
      const grade = gradeQuiz(graded, placements, key)
      expect([grade.score, grade.max]).toEqual([want.score, want.max])
      expect(grade.perQuestion.map(q => [q.qid, q.points, q.max, q.correct])).toEqual(want.per)
    })
  }

  it('says each question in a sentence made from the rule and its explanation, never naming the answer', () => {
    const grade = gradeQuiz(graded, [put('q1-chip', 'c3'), put('q3-a', 'c1'), put('q3-b', 'c2'), put('q4-x', 'c1'), put('q4-y', 'c2'), put('q4-z', 'c3')], key)
    const said = Object.fromEntries(grade.perQuestion.map(q => [q.qid, q.sentence]))
    expect(said.q1).toBe('Question 1: not quite. Ada Lovelace wrote it for the Analytical Engine.')
    expect(said.q2).toBe('Question 2: not quite. No answer yet.')
    expect(said.q3).toBe('Question 3: not quite. 1 choice should not be chosen, 1 more choice to choose.')
    expect(said.q4).toBe('Question 4: not quite. 1 chip of 3 in the right place.')
    expect(gradeQuiz(graded, allRight, key).perQuestion[0].sentence).toBe('Question 1: right. Ada Lovelace wrote it for the Analytical Engine.')
    expect(JSON.stringify(grade)).not.toMatch(/Lovelace"|Babbage|Turing/)
    expect(quizScoreText(gradeQuiz(graded, allRight, key))).toBe('11 of 11')
    expect(grade.perQuestion[0].marks).toEqual({ 'q1-chip': false })
    expect(grade.perQuestion[3].marks).toEqual({ 'q4-x': false, 'q4-y': false, 'q4-z': true })
  })

  it('never reads a card’s words', () => {
    const blind = { ...graded, cards: graded.cards.map(card => Object.defineProperty({ ...card }, 'label', { get() { throw new Error('read the words of ' + card.id) }, enumerable: true })) }
    expect(gradeQuiz(blind, allRight, key).score).toBe(11)
    expect(readPlacements(blind, allRight)).toHaveLength(allRight.length)
  })

  it('refuses a key or placements that do not fit the board, and a question with no answer kept', () => {
    expect(() => gradeQuiz(graded, allRight, { ...key, k2: undefined } as unknown as QuizKey)).toThrow(/Question 2 has no answer kept yet/)
    expect(() => gradeQuiz(graded, [put('q1-chip', 'c1'), put('q1-chip', 'c2')], key)).toThrow('Place each chip once.')
    expect(() => gradeQuiz(graded, [put('q2-chip', 'c4')], key)).toThrow(/question 2: put it in one of its columns/)
    expect(() => gradeQuiz(graded, [put('nope', 'c1')], key)).toThrow(/not an answer on this board/)
    expect(readQuizKey(graded, key)).toEqual(key)
    expect(() => readQuizKey(graded, { k2: { lane: 'c3' } })).toThrow(/own columns/)
    expect(() => readQuizKey(graded, { k4: { order: ['q4-x', 'q4-y'] } })).toThrow(/every chip once/)
    expect(() => readQuizKey(graded, { k9: { lane: 'c1' } })).toThrow(/k9/)
    expect(() => readQuizKey(graded, { k3: { lanes: ['c1'], extra: 1 } })).toThrow(/does not take extra/)
  })
})

describe('applyPlacements: the learner’s view, derived', () => {
  it('moves only the learner’s chips, in their order, and leaves the board untouched', () => {
    const board = check()
    const before = JSON.stringify(board)
    const frozen = deepFreeze(structuredClone(board))
    const seen = applyPlacements(frozen, [put('q5-cat', 'c1', 1), put('q5-dog', 'c1', 0), put('q1-chip', 'c2')])
    expect(JSON.stringify(board)).toBe(before)
    expect(seen).not.toBe(frozen)
    const inC1 = seen.cards.filter(card => card.laneId === 'c1').map(card => card.id)
    expect(inC1).toEqual(['q5-dog', 'q5-cat'])
    expect(seen.cards.find(card => card.id === 'q1-chip')?.laneId).toBe('c2')
    expect(seen.cards).toHaveLength(board.cards.length)
    // The same placements give the same view (pure), and the view is a board the gate reads.
    expect(applyPlacements(frozen, [put('q5-cat', 'c1', 1), put('q5-dog', 'c1', 0), put('q1-chip', 'c2')])).toEqual(seen)
    expect(validateWorkshop(JSON.parse(JSON.stringify(seen))).cards).toHaveLength(board.cards.length)
  })

  it('draws one question as its own stage, and marks results on the chips', () => {
    const board = check()
    const stage = quizStageBoard(applyPlacements(board, [put('q2-chip', 'c1')]), 'q2')
    expect(stage.title).toBe('ImageNet was released in 2009.')
    expect(stage.lanes.map(lane => lane.label)).toEqual(['Answers', 'True', 'False'])
    expect(stage.cards.map(card => [card.id, card.laneId])).toEqual([['q2-chip', 'c1']])
    const marked = markQuizResults(applyPlacements(board, allRight), gradeQuiz(board, [...allRight.slice(0, 3), put('q3-c', 'c2'), ...allRight.slice(4)], key))
    const ring = (id: string) => marked.cards.find(card => card.id === id)!
    expect(ring('q1-chip').look).toMatchObject({ borderColor: '#2e7d32', borderWidth: 3 })
    expect(ring('q1-chip').label.startsWith('✓ ')).toBe(true)
    expect(ring('q3-c').look).toMatchObject({ borderColor: '#c62828' })
    expect(ring('q3-c').label.startsWith('✗ ')).toBe(true)
    expect(board.cards.find(card => card.id === 'q1-chip')!.look).toBeUndefined()
  })

  it('a stage is a board of its own the gate reads (the canvas draws it): its quiz and answer rule hold its question alone', () => {
    const board = check()
    for (const stage of stages) {
      const drawn = quizStageBoard(applyPlacements(board, [put('q1-chip', 'c2')]), stage.qid)
      const read = validateWorkshop(JSON.parse(JSON.stringify(drawn)))
      expect(read.quiz!.questions.map(question => question.qid)).toEqual([stage.qid])
      expect((read.behaviour!.rules.find(rule => rule.kind === 'answer') as any).questions.map((question: any) => question.qid)).toEqual([stage.qid])
      expect(read.cards.map(card => card.id).sort()).toEqual([...stage.cards].sort())
    }
    // A marked view staged is still a board the gate reads (the learner's graded view).
    const marked = markQuizResults(applyPlacements(board, allRight), gradeQuiz(board, allRight, key))
    expect(() => validateWorkshop(JSON.parse(JSON.stringify(quizStageBoard(marked, 'q3'))))).not.toThrow()
    // The board itself is not changed.
    expect(board.quiz!.questions).toHaveLength(stages.length)
  })
})

function deepFreeze<T>(value: T): T {
  if (value && typeof value === 'object') {
    for (const item of Object.values(value as object)) deepFreeze(item)
    Object.freeze(value)
  }
  return value
}
