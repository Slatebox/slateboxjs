import { describe, expect, it } from 'vitest'
import {
  applyPlacements, applyWorkshopEdits, attachWorkshop, gradeQuiz, quizStageBoard, readAnswerQuestions, readQuizKeyEntry, validateWorkshop, workshopLaneCaption,
  workshopNodeIds, workshopToSlate, type Workshop,
} from '../../src/workshops/model'
import { answerRuleCheck } from '../../src/workshops/quiz'
import { behaviourLines, ruleSentence, validateBehaviour } from '../../src/workshops/behaviour'
import { behaviourEditsBetween } from '../../src/workshops/behaviourSaves'
import { catalog, catalogEntry, catalogPreset, withRevealNotes } from '../../src/workshops/catalog'
import { revealRule, writeRules, writtenText } from '../../src/workshops/learnRules'
import { tallyAnswered } from '../../src/workshops/tally'
import { ruleControls } from '../../src/workshops/controls'
import { workshopLanePlaces } from '../../src/workshops/model'

// The rulebook's learning rules (tally.ts, learnRules.ts) and the sort question type (quiz.ts): each a rule kind with a
// check, a sentence, validation and a rule control; the five boards the library adds from them (catalog.ts); and each
// board added, dragged and graded on an ordinary team slate.

const set = { by: 'Sam', at: '2026-12-03T00:00:00Z', via: 'preset' as const }
const rule = (id: string, body: Record<string, unknown>) => ({ id, on: true, severity: 'warn', set, ...body })

/** A slate with what attachWorkshop asks of it (as workshop-many-boards.test.ts has), plus ordinary notes of its own. */
function teamSlate({ readOnly = false } = {}) {
  const notes = new Map<string, any>()
  const policies: any[] = []
  const said: string[] = []
  const svg = (name: string) => document.createElementNS('http://www.w3.org/2000/svg', name)
  const make = (options: any) => {
    const group = svg('g')
    const node: any = { id: options.id, options: { ...options }, relationships: { associations: [], addAssociation() {}, removeAssociation() {}, getAssociations: () => [] },
      position(x: number, y: number) { node.options.x = x; node.options.y = y }, setText(text: string) { node.options.text = text }, setShape() {},
      opacity: 1, setNoteOpacity(value: number) { node.opacity = value }, svgGroup: { node: group, front() {} } }
    notes.set(options.id, node)
    return node
  }
  const slate: any = {
    canvas: { node: svg('svg') },
    announce(text: string) { said.push(text) },
    isReadOnly: () => readOnly,
    nodes: { add: make, one: (id: string) => notes.get(id), remove: (id: string) => notes.delete(id), get allNodes() { return [...notes.values()] } },
    addNode: make,
    removeNode: (id: string) => notes.delete(id),
    hitTestNodes: (point: { x: number; y: number }, nodes: any[], { padding = 0 } = {}) => nodes.find(node => {
      const o = node.options
      return point.x >= o.x - padding && point.x <= o.x + o.width + padding && point.y >= o.y - padding && point.y <= o.y + o.height + padding
    }) ?? null,
    setDragPolicy(policy: any) { policies.push(policy); return () => { policies.splice(policies.indexOf(policy), 1) } },
    withPolicyAuthority: (fn: () => void) => fn(),
  }
  return { slate, notes, policies, said, make }
}

/** Drag `cardId`'s note into the middle of lane `laneId`, as the engine does: start, move, the note under the pointer, end. */
function drag(policy: any, notes: Map<string, any>, cardId: string, laneId: string) {
  const node = notes.get(workshopNodeIds.card(cardId))
  const column = notes.get(workshopNodeIds.column(laneId)).options
  const o = node.options
  const from = { x: o.x + o.width / 2, y: o.y + o.height / 2 }
  const to = { x: column.x + column.width / 2, y: column.y + column.height - 40 }
  expect(policy.onStart(node, from, {})).toBe(true)
  policy.onMove(node, to, {})
  node.position(to.x - o.width / 2, to.y - o.height / 2)
  return policy.onEnd(node, to, {})
}

const preset = (id: string) => validateWorkshop(catalogPreset(id))

describe('the reveal rule', () => {
  const predict = (rules: unknown[]) => validateWorkshop({ ...catalogPreset('predict'), behaviour: { version: 1, rev: 0, rules } })
  it('validates: warn only, after an answer, 1 to 8 notes by id, each once, one reveal a board, nothing else', () => {
    const ok = predict([rule('r1', { kind: 'reveal', after: 'answer', notes: ['what-happened'] })])
    expect(revealRule(ok)).toMatchObject({ notes: ['what-happened'] })
    const bad = (body: Record<string, unknown>, severity = 'warn') => () => predict([{ ...rule('r1', body), severity }])
    expect(bad({ kind: 'reveal', after: 'answer', notes: ['a'] }, 'refuse')).toThrow(/never refuses/)
    expect(bad({ kind: 'reveal', after: 'later', notes: ['a'] })).toThrow(/after an answer/)
    expect(bad({ kind: 'reveal', after: 'answer', notes: [] })).toThrow(/1 to 8 notes/)
    expect(bad({ kind: 'reveal', after: 'answer', notes: Array.from({ length: 9 }, (_, i) => 'n' + i) })).toThrow(/1 to 8 notes/)
    expect(bad({ kind: 'reveal', after: 'answer', notes: ['has space'] })).toThrow(/by their IDs/)
    expect(bad({ kind: 'reveal', after: 'answer', notes: ['a', 'a'] })).toThrow(/each note once/)
    expect(bad({ kind: 'reveal', after: 'answer', notes: ['a'], show: 'always' })).toThrow(/does not take show/)
    expect(() => predict([rule('r1', { kind: 'reveal', after: 'answer', notes: ['a'] }), rule('r2', { kind: 'reveal', after: 'answer', notes: ['b'] })])).toThrow(/one reveal/)
  })
  it('says what it does (never "a warning only"), and never refuses a move', () => {
    const board = withRevealNotes(preset('predict'), ['what-happened'])
    const reveal = board.behaviour!.rules.find(item => item.kind === 'reveal')!
    expect(ruleSentence(reveal, board)).toBe('One note stays hidden until you answer.')
    expect(ruleSentence({ ...reveal, notes: ['a', 'b'] } as never, board)).toBe('2 notes stay hidden until you answer.')
    expect(behaviourLines(board)).toContain('One note stays hidden until you answer.')
    const moved = applyWorkshopEdits(board, [{ kind: 'move_card', card: { id: 'guess' }, lane: { id: 'choice-b' } }])
    expect('workshop' in moved).toBe(true)
  })
  it('hides its notes from a learner until they answer, then shows them and says them; an editor sees them see-through', async () => {
    const { slate, notes, make, said } = teamSlate({ readOnly: true })
    make({ id: 'what-happened', text: 'AlexNet won by a wide margin.' })
    const board = withRevealNotes(preset('predict'), ['what-happened'])
    const view = attachWorkshop(slate, quizStageBoard(board, 'predict'), { origin: { x: 0, y: 0 }, answering: true })
    await view.whenDrawn()
    expect(notes.get('what-happened').opacity).toBe(0)
    view.update(quizStageBoard(applyPlacements(board, [{ cardId: 'guess', laneId: 'choice-a', index: 0 }]), 'predict'))
    await view.whenDrawn()
    expect(notes.get('what-happened').opacity).toBe(1)
    expect(said).toContain('Revealed: AlexNet won by a wide margin.')
    view.destroy()
    const editor = teamSlate()
    editor.make({ id: 'what-happened', text: 'The answer' })
    const edit = attachWorkshop(editor.slate, board, { origin: { x: 0, y: 0 } })
    await edit.whenDrawn()
    expect(editor.notes.get('what-happened').opacity).toBe(0.55)
    edit.destroy()
    // The note is the slate's own: shown again as the board goes.
    expect(editor.notes.get('what-happened').opacity).toBe(1)
  })
})

describe('the write rule', () => {
  const reflect = (body: Record<string, unknown>, severity = 'warn') => validateWorkshop({ ...catalogPreset('reflect'), behaviour: { version: 1, rev: 0, rules: [{ ...rule('r1', body), severity }] } })
  it('validates: warn only, a card on the board that is no answer chip, 20 to 2000 characters, private or not', () => {
    expect(writeRules(reflect({ kind: 'write', card: 'reflection', maxChars: 280, private: false })).get('reflection')).toMatchObject({ maxChars: 280, private: false })
    expect(writeRules(reflect({ kind: 'write', card: 'reflection', maxChars: 280 })).get('reflection')).toMatchObject({ private: true })
    expect(() => reflect({ kind: 'write', card: 'reflection', maxChars: 280 }, 'refuse')).toThrow(/never refuses/)
    expect(() => reflect({ kind: 'write', card: 'nope', maxChars: 280 })).toThrow(/card that is on the board/)
    expect(() => reflect({ kind: 'write', card: 'reflection', maxChars: 10 })).toThrow(/20 to 2000/)
    expect(() => reflect({ kind: 'write', card: 'reflection', maxChars: 2001 })).toThrow(/20 to 2000/)
    expect(() => reflect({ kind: 'write', card: 'reflection', maxChars: 2.5 })).toThrow(/20 to 2000/)
    expect(() => reflect({ kind: 'write', card: 'reflection', maxChars: 280, private: 'yes' })).toThrow(/private or not/)
    expect(() => reflect({ kind: 'write', card: 'reflection', maxChars: 280, words: 'hi' })).toThrow(/does not take words/)
    const poll = catalogPreset('quick-poll')
    expect(() => validateWorkshop({ ...poll, behaviour: { version: 1, rev: 0, rules: [rule('r1', { kind: 'write', card: 'vote', maxChars: 80 })] } })).toThrow(/answer chip moves/)
  })
  it('says what it does; one write rule a card', () => {
    const board = preset('reflect')
    expect(behaviourLines(board)).toEqual(['The card in Your reflection is yours to write in, up to 500 characters; only you see it.'])
    expect(ruleSentence({ ...board.behaviour!.rules[0], private: false } as never, board)).toBe('The card in Your reflection is yours to write in, up to 500 characters.')
    expect(() => validateWorkshop({ ...board, behaviour: { version: 1, rev: 0, rules: [rule('r1', { kind: 'write', card: 'reflection', maxChars: 80 }), rule('r2', { kind: 'write', card: 'reflection', maxChars: 90 })] } })).toThrow(/already written in/)
  })
  it('keeps the words plain, one line, cut to its room: a private answer to maxChars, the board itself to a card’s 80', () => {
    expect(writtenText({ card: 'c', maxChars: 30, private: true }, '  I would   ask\nsooner.\u0007 ')).toBe('I would ask sooner.')
    expect(writtenText({ card: 'c', maxChars: 30, private: true }, 'x'.repeat(40))).toHaveLength(30)
    expect(writtenText({ card: 'c', maxChars: 500, private: false }, 'y'.repeat(200))).toHaveLength(80)
  })
  it('while answering, its card is the only thing a learner edits, on a view-only slate too; the words go to the host, never the board', async () => {
    const { slate, notes, policies, said } = teamSlate({ readOnly: true })
    const changes: any[] = []
    const board = preset('reflect')
    const view = attachWorkshop(slate, board, { origin: { x: 0, y: 0 }, answering: true, written: { reflection: 'Ask sooner.' }, onChange: (next, change) => { changes.push({ next, change }) } })
    await view.whenDrawn()
    const card = notes.get(workshopNodeIds.card('reflection'))
    expect(card.options.text).toBe('Ask sooner.')
    expect(policies[0].governs(card)).toMatchObject({ canMove: false, canEditText: true, viewOnlyEdit: true })
    expect(policies[0].governs(notes.get(workshopNodeIds.lane('reflection-lane')))).toMatchObject({ canEditText: false })
    const kept = policies[0].onTextCommit(card, 'I will ask for help sooner.\nAnd write it down.', 'Ask sooner.')
    expect(kept).toBe('I will ask for help sooner. And write it down.')
    expect(changes).toHaveLength(1)
    expect(changes[0].change).toEqual({ cardId: 'reflection', write: { cardId: 'reflection', text: 'I will ask for help sooner. And write it down.' } })
    expect(changes[0].next).toEqual(board)
    expect(view.value).toEqual(board)
    expect(view.written).toEqual({ reflection: 'I will ask for help sooner. And write it down.' })
    expect(said).toContain('Your answer is kept for you alone.')
    // Cleared, the card shows its invitation again.
    expect(policies[0].onTextCommit(card, '', 'x')).toBe('Write your answer here')
    expect(view.written).toEqual({})
    view.destroy()
  })
  it('an unwritten card’s label only invites writing (placeholderOf): typing replaces it; written words, or a team board, have none', async () => {
    const { slate, notes, policies } = teamSlate({ readOnly: true })
    const view = attachWorkshop(slate, preset('reflect'), { origin: { x: 0, y: 0 }, answering: true })
    await view.whenDrawn()
    const card = notes.get(workshopNodeIds.card('reflection'))
    expect(card.options.text).toBe('Write your answer here')
    expect(policies[0].placeholderOf(card)).toBe('Write your answer here')
    expect(policies[0].placeholderOf(notes.get(workshopNodeIds.lane('reflection-lane')))).toBeNull()
    policies[0].onTextCommit(card, 'AlphaGo surprised me most.', 'Write your answer here')
    expect(policies[0].placeholderOf(card)).toBeNull()
    view.destroy()
    const team = teamSlate()
    const board = attachWorkshop(team.slate, preset('reflect'), { origin: { x: 0, y: 0 } })
    await board.whenDrawn()
    expect(team.policies[0].placeholderOf(team.notes.get(workshopNodeIds.card('reflection')))).toBeNull()
    board.destroy()
  })
  it('on a team board (not answering) the card is renamed as any card is, within the rule’s room and a card’s 80', async () => {
    const { slate, notes, policies } = teamSlate()
    const changes: any[] = []
    const view = attachWorkshop(slate, preset('reflect'), { origin: { x: 0, y: 0 }, onChange: (next, change) => { changes.push({ next, change }) } })
    await view.whenDrawn()
    const card = notes.get(workshopNodeIds.card('reflection'))
    expect(policies[0].governs(card)).toMatchObject({ canEditText: true })
    expect(policies[0].governs(card).viewOnlyEdit).toBeUndefined()
    policies[0].onTextCommit(card, 'z'.repeat(120), 'Write your answer here')
    expect(view.value.cards[0].label).toBe('z'.repeat(80))
    expect(changes[0].change.rename).toEqual({ cardId: 'reflection', label: 'z'.repeat(80) })
    view.destroy()
  })
})

describe('the sort question type', () => {
  const sorter = () => validateWorkshop({
    version: 1, title: 'Sort the models',
    lanes: [{ id: 'tray', label: 'To sort' }, { id: 'vision', label: 'Vision' }, { id: 'language', label: 'Language' }],
    cards: [{ id: 'alexnet', label: 'AlexNet', laneId: 'tray' }, { id: 'w2v', label: 'word2vec', laneId: 'tray' }, { id: 'resnet', label: 'ResNet', laneId: 'tray' }, { id: 'bert', label: 'BERT', laneId: 'tray' }],
    quiz: { mode: 'graded', tray: 'tray', questions: [{ qid: 's', prompt: 'Sort them by what they read.', lanes: ['vision', 'language'], cards: ['alexnet', 'w2v', 'resnet', 'bert'] }] },
    behaviour: { version: 1, rev: 0, rules: [rule('r1', { kind: 'answer', questions: [{ qid: 's', type: 'sort', keyRef: 'k-s', explain: 'Images or words.' }] })] },
  })
  const key = { 'k-s': { lanes: { alexnet: 'vision', resnet: 'vision', w2v: 'language', bert: 'language' } } }
  it('takes 2 to 8 chips in 2 to 5 groups; its key puts every chip in one of the question’s own columns', () => {
    const board = sorter()
    const stage = board.quiz!.questions[0]
    expect(readQuizKeyEntry(stage, 'sort', key['k-s'])).toEqual(key['k-s'])
    expect(() => readQuizKeyEntry(stage, 'sort', { lanes: { alexnet: 'vision' } })).toThrow(/every chip/)
    expect(() => readQuizKeyEntry(stage, 'sort', { lanes: { alexnet: 'tray', resnet: 'vision', w2v: 'language', bert: 'language' } })).toThrow(/own columns/)
    expect(() => readQuizKeyEntry(stage, 'sort', { lanes: ['vision'] })).toThrow()
    expect(() => readAnswerQuestions([{ qid: 's', type: 'sort', keyRef: 'k' }], { quiz: { ...board.quiz!, questions: [{ ...stage, cards: ['alexnet'] }] } })).toThrow(/sorts 2 to 8/)
    expect(() => readAnswerQuestions([{ qid: 's', type: 'shuffle', keyRef: 'k' }], board)).toThrow(/single, multi, truefalse, order, match or sort/)
    // A match still takes at most 6 chips, an order at most 4 columns.
    const many = { ...board.quiz!, questions: [{ ...stage, cards: ['alexnet', 'w2v', 'resnet', 'bert', 'x5', 'x6', 'x7'] }] }
    expect(() => readAnswerQuestions([{ qid: 's', type: 'match', keyRef: 'k' }], { quiz: many })).toThrow(/matches 1 to 6/)
  })
  it('grades one point a chip in its group, marks each chip, and never names the answer', () => {
    const board = sorter()
    const grade = gradeQuiz(board, [{ cardId: 'alexnet', laneId: 'vision', index: 0 }, { cardId: 'resnet', laneId: 'language', index: 0 },
      { cardId: 'w2v', laneId: 'language', index: 1 }, { cardId: 'bert', laneId: 'language', index: 2 }], key)
    expect(grade).toMatchObject({ score: 3, max: 4 })
    expect(grade.perQuestion[0]).toMatchObject({ type: 'sort', correct: false, marks: { alexnet: true, resnet: false, w2v: true, bert: true } })
    expect(grade.perQuestion[0].sentence).toBe('Question 1: not quite. 3 chips of 4 sorted right. Images or words.')
    const right = gradeQuiz(board, [{ cardId: 'alexnet', laneId: 'vision', index: 0 }, { cardId: 'resnet', laneId: 'vision', index: 1 },
      { cardId: 'w2v', laneId: 'language', index: 0 }, { cardId: 'bert', laneId: 'language', index: 1 }], key)
    expect(right).toMatchObject({ score: 4, max: 4 })
    expect(right.perQuestion[0].correct).toBe(true)
  })
  it('lets several chips share a group while practicing (no "already holds" warning)', () => {
    const board = { ...sorter(), quiz: { ...sorter().quiz!, mode: 'practice' as const } }
    const after = { ...board, cards: board.cards.map(card => card.id === 'alexnet' || card.id === 'resnet' ? { ...card, laneId: 'vision' } : card) }
    expect(answerRuleCheck(board, after, { card: after.cards.find(card => card.id === 'resnet')!, to: 'vision' })).toBeNull()
  })
})

describe('validateBehaviour rejects malformed learning rules', () => {
  const board = preset('quick-poll')
  for (const [name, body] of [
    ['a tally with no show', { kind: 'tally' }],
    ['a tally shown sometimes', { kind: 'tally', show: 'sometimes' }],
    ['a reveal of no notes', { kind: 'reveal', after: 'answer' }],
    ['a reveal of a number', { kind: 'reveal', after: 'answer', notes: [7] }],
    ['a write rule with no card', { kind: 'write', maxChars: 100 }],
    ['a write rule with no room', { kind: 'write', card: 'vote' }],
    ['an unknown kind', { kind: 'scale' }],
  ] as const) {
    it(name, () => {
      expect(() => validateBehaviour({ version: 1, rev: 0, rules: [rule('r1', body)] }, board)).toThrow()
    })
  }
})

describe('the rule edits every surface makes: add_rule, set_rule and whole saves', () => {
  it('adds a tally, a reveal and a write rule (warn by default), and sets show, notes, on and maxChars', () => {
    let board = validateWorkshop({ ...catalogPreset('quick-poll'), behaviour: { version: 1, rev: 0, rules: [] } })
    const step = (edits: any[]) => {
      const made = applyWorkshopEdits(board, edits, { actor: { by: 'Sam', via: 'chat' }, now: '2026-12-03T00:00:00Z' })
      if ('refused' in made) throw new Error(made.refused.reason)
      board = made.workshop
      return made
    }
    step([{ kind: 'add_rule', rule: { kind: 'tally', show: 'always' } }])
    expect(board.behaviour!.rules[0]).toMatchObject({ kind: 'tally', show: 'always', severity: 'warn' })
    step([{ kind: 'set_rule', rule: 'rule-1', show: 'host' }])
    expect(board.behaviour!.rules[0]).toMatchObject({ show: 'host' })
    step([{ kind: 'add_rule', rule: { kind: 'reveal', after: 'answer', notes: ['n1'] } }])
    step([{ kind: 'set_rule', rule: 'rule-2', notes: ['n1', 'n2'] }])
    expect(revealRule(board)!.notes).toEqual(['n1', 'n2'])
    step([{ kind: 'set_rule', rule: 'rule-2', on: false }])
    expect(revealRule(board)).toBeNull()
    let reflect = preset('reflect')
    const made = applyWorkshopEdits(reflect, [{ kind: 'set_rule', rule: 'rule-1', maxChars: 1000 }], { actor: { by: 'Sam', via: 'chat' }, now: '2026-12-03T00:00:00Z' })
    if ('refused' in made) throw new Error(made.refused.reason)
    reflect = made.workshop
    expect(writeRules(reflect).get('reflection')!.maxChars).toBe(1000)
    const refused = applyWorkshopEdits(reflect, [{ kind: 'set_rule', rule: 'rule-1', show: 'always' }])
    expect('refused' in refused && refused.refused.reason).toMatch(/does not take show/)
  })
  it('says a whole save that changes show or maxChars as the set_rule edit it is', () => {
    const before = preset('quick-poll')
    const after = { ...before, behaviour: { ...before.behaviour!, rev: 1, rules: [{ ...before.behaviour!.rules[0], show: 'always' }] } } as Workshop
    expect(behaviourEditsBetween(before, after)).toEqual([{ kind: 'set_rule', rule: 'rule-1', show: 'always' }])
    const reflect = preset('reflect')
    const longer = { ...reflect, behaviour: { ...reflect.behaviour!, rev: 1, rules: [{ ...reflect.behaviour!.rules[0], maxChars: 280 }] } } as Workshop
    expect(behaviourEditsBetween(reflect, longer)).toEqual([{ kind: 'set_rule', rule: 'rule-1', maxChars: 280 }])
  })
  it('draws a control for each on the rail: results, reveal and room, each a set_rule press', () => {
    const poll = preset('quick-poll')
    const layout = workshopLanePlaces(poll)
    const tally = ruleControls(poll, layout).find(control => control.id === 'tally')!
    expect(tally).toMatchObject({ primitive: 'tally', look: { label: 'Results: after you answer' }, gestures: { tap: [{ kind: 'set_rule', rule: 'rule-1', show: 'always' }] } })
    const predict = withRevealNotes(preset('predict'), ['n1'])
    const reveal = ruleControls(predict, workshopLanePlaces(predict)).find(control => control.id === 'reveal')!
    expect(reveal).toMatchObject({ pressed: true, look: { label: 'Reveal after answer' }, gestures: { tap: [{ kind: 'set_rule', on: false }] } })
    const reflect = preset('reflect')
    const room = ruleControls(reflect, workshopLanePlaces(reflect)).find(control => control.id === 'write:reflection')!
    expect(room).toMatchObject({ primitive: 'write', look: { label: 'Room: 500 characters' }, gestures: { tap: [{ kind: 'set_rule', rule: 'rule-1', maxChars: 1000 }] } })
    // Each press is an edit the board takes.
    for (const [board, control] of [[poll, tally], [predict, reveal], [reflect, room]] as const) {
      expect('workshop' in applyWorkshopEdits(board, control.gestures.tap!)).toBe(true)
    }
  })
})

describe('the five learning boards in the library: added, dragged and graded on an ordinary team slate', () => {
  it('are listed with a group, ways to say them and a board that passes the one gate', () => {
    for (const id of ['quick-poll', 'confidence-scale', 'predict', 'reflect', 'graded-sort']) {
      const entry = catalogEntry(id)!
      expect(entry, id).toBeTruthy()
      const board = preset(id)
      expect(board.callout?.kicker.length).toBeGreaterThan(2)
      expect(catalogPreset(id, 'the 2012 ImageNet result').title).toMatch(/: the 2012 ImageNet result$/)
    }
    expect(catalog.filter(entry => entry.group === 'learn').map(entry => entry.id)).toEqual(['predict', 'reflect', 'graded-sort', 'timeline', 'estimate', 'spectrum', 'rank', 'tree', 'pipeline'])
    // A confidence scale is five steps beside its tray: six columns, which only a knowledge check may have.
    expect(preset('confidence-scale').lanes).toHaveLength(6)
    expect(() => validateWorkshop({ ...catalogPreset('confidence-scale'), quiz: undefined, behaviour: undefined })).toThrow(/2 to 5 lanes/)
    // A reflection is one column, which only a board with a card to write in may be.
    expect(preset('reflect').lanes).toHaveLength(1)
    expect(() => validateWorkshop({ ...catalogPreset('reflect'), behaviour: undefined })).toThrow(/2 to 5 lanes/)
  })

  it('a quick poll: the vote is dragged into a column; the shares show once it is in', async () => {
    const { slate, notes, policies } = teamSlate()
    const view = attachWorkshop(slate, preset('quick-poll'), { origin: { x: 0, y: 0 } })
    await view.whenDrawn()
    expect(workshopLaneCaption(view.value, 'option-a')).toBe('')
    expect(drag(policies[0], notes, 'vote', 'option-b')).toMatchObject({ accept: true })
    await view.whenDrawn()
    expect(view.value.cards[0].laneId).toBe('option-b')
    expect(tallyAnswered(view.value)).toBe(true)
    expect(workshopLaneCaption(view.value, 'option-b')).toBe('100% · 1')
    expect(workshopLaneCaption({ ...view.value, tally: { counts: { 'option-a': 3, 'option-b': 1 } } }, 'option-a')).toBe('75% · 3')
    view.destroy()
  })

  it('never hands the class counts back to be saved: the board a host saves has no tally', async () => {
    const { slate, notes, policies } = teamSlate()
    const changes: Workshop[] = []
    const view = attachWorkshop(slate, validateWorkshop({ ...catalogPreset('quick-poll'), tally: { counts: { 'option-a': 3 } } }), { origin: { x: 0, y: 0 }, onChange: next => { changes.push(next) } })
    await view.whenDrawn()
    expect(drag(policies[0], notes, 'vote', 'option-a')).toMatchObject({ accept: true })
    await view.whenDrawn()
    expect(changes).toHaveLength(1)
    expect(changes[0].tally).toBeUndefined()
    expect(changes[0].cards[0].laneId).toBe('option-a')
    // The screen keeps drawing the class counts.
    expect(workshopLaneCaption(view.value, 'option-a')).toBe('100% · 3')
    view.destroy()
  })

  it('a card to write in is removed after its rule; a one-column reflection first takes a column; each refusal says how', () => {
    const at = { by: 'Sam', at: '2026-12-03T00:00:00Z' } as any
    const reflect = preset('reflect')
    expect((applyWorkshopEdits(reflect, [{ kind: 'remove_card', card: 'reflection' }], at) as any).refused?.reason).toMatch(/card to write in\. Add a column, then remove its rule/)
    expect((applyWorkshopEdits(reflect, [{ kind: 'remove_rule', rule: 'rule-1' }], at) as any).refused?.reason).toMatch(/Add a column before you remove that rule/)
    const wide = (applyWorkshopEdits(reflect, [{ kind: 'add_lane', label: 'Later' }], at) as any).workshop
    expect((applyWorkshopEdits(wide, [{ kind: 'remove_card', card: 'reflection' }], at) as any).refused?.reason).toMatch(/Remove its rule before you remove it/)
    const ruleless = (applyWorkshopEdits(wide, [{ kind: 'remove_rule', rule: 'rule-1' }], at) as any).workshop
    expect(writeRules(ruleless).size).toBe(0)
    const removed = applyWorkshopEdits(ruleless, [{ kind: 'remove_card', card: 'reflection' }], at) as any
    expect(removed.refused).toBeUndefined()
    expect(removed.workshop.cards).toHaveLength(0)
  })

  it('a confidence scale: the answer is dragged to a step; five steps show their shares', async () => {
    const { slate, notes, policies } = teamSlate()
    const view = attachWorkshop(slate, preset('confidence-scale'), { origin: { x: 0, y: 0 } })
    await view.whenDrawn()
    expect(drag(policies[0], notes, 'confidence', 'level-4')).toMatchObject({ accept: true })
    await view.whenDrawn()
    expect(view.value.cards[0].laneId).toBe('level-4')
    expect(['level-1', 'level-2', 'level-3', 'level-4', 'level-5'].map(id => workshopLaneCaption(view.value, id))).toEqual(['0% · 0', '0% · 0', '0% · 0', '100% · 1', '0% · 0'])
    view.destroy()
  })

  it('a prediction: the guess is dragged in and graded against the key kept apart; the reveal shows', async () => {
    const { slate, notes, policies, make } = teamSlate()
    make({ id: 'what-happened', text: 'It won by 10 points.' })
    const view = attachWorkshop(slate, withRevealNotes(preset('predict'), ['what-happened']), { origin: { x: 0, y: 0 } })
    await view.whenDrawn()
    expect(drag(policies[0], notes, 'guess', 'choice-c')).toMatchObject({ accept: true })
    await view.whenDrawn()
    const placements = view.value.cards.map((card, index) => ({ cardId: card.id, laneId: card.laneId, index }))
    expect(gradeQuiz(view.value, placements, { predict: { lane: 'choice-c' } })).toMatchObject({ score: 1, max: 1 })
    expect(gradeQuiz(view.value, placements, { predict: { lane: 'choice-a' } })).toMatchObject({ score: 0, max: 1 })
    view.destroy()
  })

  it('a sorting quiz: each card is dragged into a group and graded one point a card', async () => {
    const { slate, notes, policies } = teamSlate()
    const view = attachWorkshop(slate, preset('graded-sort'), { origin: { x: 0, y: 0 } })
    await view.whenDrawn()
    for (const [card, lane] of [['item-1', 'group-a'], ['item-2', 'group-b'], ['item-3', 'group-a'], ['item-4', 'group-a']] as const) {
      expect(drag(policies[0], notes, card, lane)).toMatchObject({ accept: true })
      await view.whenDrawn()
    }
    const placements = view.value.cards.map((card, index) => ({ cardId: card.id, laneId: card.laneId, index }))
    const grade = gradeQuiz(view.value, placements, { sort: { lanes: { 'item-1': 'group-a', 'item-2': 'group-b', 'item-3': 'group-a', 'item-4': 'group-b' } } })
    expect(grade).toMatchObject({ score: 3, max: 4 })
    view.destroy()
  })

  it('a reflection: written in on the board, kept to its room', async () => {
    const { slate, notes, policies } = teamSlate()
    const view = attachWorkshop(slate, preset('reflect'), { origin: { x: 0, y: 0 } })
    await view.whenDrawn()
    policies[0].onTextCommit(notes.get(workshopNodeIds.card('reflection')), 'Ask for help sooner.', 'Write your answer here')
    expect(view.value.cards[0].label).toBe('Ask for help sooner.')
    view.destroy()
  })
})

describe('a board on a designed slate (appearance.palette)', () => {
  const era = { ink: '#f4ecd8', paper: '#0f1c33', accent: '#f2a93b' }
  const luminance = (hex: string) => {
    const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)))
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
  }
  const ratio = (a: string, b: string) => { const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }
  it('is read as ink, paper and accent in #rrggbb, nothing else', () => {
    const board = validateWorkshop({ ...catalogPreset('quick-poll'), appearance: { palette: era } })
    expect(board.appearance?.palette).toEqual(era)
    expect(() => validateWorkshop({ ...catalogPreset('quick-poll'), appearance: { palette: { ...era, ink: 'cream' } } })).toThrow(/#rrggbb/)
    expect(() => validateWorkshop({ ...catalogPreset('quick-poll'), appearance: { palette: { ...era, glow: '#ffffff' } } })).toThrow(/does not take glow/)
  })
  it('gives every column, name, counter and card readable words (4.5:1 at least) on dark and light slates', () => {
    for (const palette of [era, { ink: '#1d2b24', paper: '#f7f3e8', accent: '#2f6f5e' }, { ink: '#e8f0ff', paper: '#1a1033', accent: '#9b7bff' }]) {
      const board = validateWorkshop({ ...applyPlacements(validateWorkshop({ ...catalogPreset('quick-poll'), appearance: { palette } }), [{ cardId: 'vote', laneId: 'option-a', index: 0 }]) })
      const nodes = workshopToSlate(board, { native: true }).nodes.map(node => node.options as Record<string, any>)
      for (const o of nodes) {
        if (!/^(lane|card|caption)-/.test(o.id) || !String(o.text ?? '').trim()) continue
        const fill = o.backgroundColor === 'transparent' ? palette.paper : o.backgroundColor
        expect(ratio(o.foregroundColor, fill), o.id + ' on ' + JSON.stringify(palette)).toBeGreaterThanOrEqual(4.5)
      }
      // A counter with nothing to say yet is no empty pill.
      const fresh = workshopToSlate(validateWorkshop({ ...catalogPreset('quick-poll'), appearance: { palette } }), { native: true }).nodes.find(node => node.options.id === 'caption-option-a')!
      expect(fresh.options.backgroundColor).toBe('transparent')
    }
  })
  it('sets a long lane name smaller rather than letting it grow onto its counter (large headers)', () => {
    const board = validateWorkshop({ ...catalogPreset('quick-poll'), lanes: catalogPreset('quick-poll').lanes.map(lane => lane.id === 'option-b' ? { ...lane, label: 'Spotting fakes and deepfakes online' } : lane),
      appearance: { palette: era, headerSize: 'large' } })
    const nodes = workshopToSlate(board, { native: true }).nodes.map(node => node.options as Record<string, any>)
    const name = nodes.find(o => o.id === 'lane-option-b')!, counter = nodes.find(o => o.id === 'caption-option-b')!
    const perLine = Math.max(1, Math.floor((name.width - 16) / (name.fontSize * 0.55)))
    const lines = Math.ceil(String(name.text).length / perLine)
    // The words fit inside the name's own box, which ends above the counter.
    expect(lines * name.fontSize * 1.3).toBeLessThanOrEqual(name.height - 8)
    expect(name.yPos + name.height).toBeLessThanOrEqual(counter.yPos)
  })
})

describe('six columns and one column are a knowledge check’s and a reflection’s alone', () => {
  it('a plain board still has 2 to 5 lanes', () => {
    const lanes = Array.from({ length: 6 }, (_, i) => ({ id: 'l' + i, label: 'Lane ' + i }))
    expect(() => validateWorkshop({ version: 1, title: 'Six', lanes, cards: [] })).toThrow(/2 to 5 lanes/)
    expect(() => validateWorkshop({ version: 1, title: 'One', lanes: [lanes[0]], cards: [] })).toThrow(/2 to 5 lanes/)
    expect(() => validateWorkshop({ version: 1, title: 'Seven', lanes: [...lanes, { id: 'l6', label: 'Lane 6' }], cards: [{ id: 'c', label: 'c', laneId: 'l0' }],
      quiz: { mode: 'practice', tray: 'l0', questions: [{ qid: 'q', prompt: 'Which?', lanes: ['l1', 'l2'], cards: ['c'] }] } })).toThrow(/its tray and 1 to 5 columns/)
  })
})
