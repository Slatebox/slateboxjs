import { describe, expect, it } from 'vitest'
import { applyPlacements, attachWorkshop, quizStageBoard, validateWorkshop, type Workshop } from '../../src/workshops/model'
import { GOVERNED_NODE, resolveGovernance } from '../../src/core/DragPolicy'
import '../../src/workshops/behaviour'
import { Slate } from '../../src/core/Slate'

// Taking a knowledge check on the canvas (Slatebox Learn): the host draws one question (quizStageBoard) of the
// learner's own view (applyPlacements) with `answering`. Only the answer chips move, and they move on a view-only
// slate too (viewOnlyMove): the host keeps where they go for that learner alone. Nothing else is offered: no rename,
// no card to note, no lines, no rule controls.

function slateFor({ readOnly = false } = {}) {
  const notes = new Map<string, any>()
  const policies: any[] = []
  const svg = (name: string) => document.createElementNS('http://www.w3.org/2000/svg', name)
  const make = (options: any) => {
    const node: any = { id: options.id, options: { ...options }, relationships: { associations: [], addAssociation() {}, removeAssociation() {}, getAssociations: () => [] },
      position(x: number, y: number) { node.options.x = x; node.options.y = y }, setText(text: string) { node.options.text = text }, setShape() {},
      svgGroup: { node: svg('g'), front() {} } }
    notes.set(options.id, node)
    return node
  }
  const slate: any = {
    canvas: { node: svg('svg') },
    announce() {},
    isReadOnly: () => readOnly,
    nodes: { add: make, one: (id: string) => notes.get(id), remove: (id: string) => notes.delete(id), get allNodes() { return [...notes.values()] } },
    addNode: make,
    removeNode: (id: string) => notes.delete(id),
    hitTestNodes: () => null,
    setDragPolicy(policy: any) { policies.push(policy); return () => { policies.splice(policies.indexOf(policy), 1) } },
    withPolicyAuthority: (fn: () => void) => fn(),
  }
  return { slate, notes, policies }
}

function check(): Workshop {
  return validateWorkshop({
    version: 1,
    title: 'Era one',
    lanes: [{ id: 'answers', label: 'Answers' }, { id: 'c1', label: 'A' }, { id: 'c2', label: 'B' }, { id: 'c3', label: 'C' }],
    cards: [{ id: 'q1-answer', label: 'Your answer', laneId: 'answers' }, { id: 'q2-answer', label: 'Your answer', laneId: 'answers' }],
    quiz: { mode: 'graded', tray: 'answers', questions: [
      { qid: 'q1', prompt: 'Which year did AlexNet win ImageNet?', lanes: ['c1', 'c2', 'c3'], labels: ['2010', '2012', '2014'], cards: ['q1-answer'] },
      { qid: 'q2', prompt: 'Transformers came out in 2017.', lanes: ['c1', 'c2'], labels: ['True', 'False'], cards: ['q2-answer'] },
    ] },
    behaviour: { version: 1, rev: 1, rules: [{ id: 'rule-1', kind: 'answer', on: true, severity: 'warn', set: { by: 'Slatebox', at: '2026-12-03T00:00:00.000Z', via: 'exec' },
      questions: [{ qid: 'q1', type: 'single', keyRef: 'k-q1' }, { qid: 'q2', type: 'truefalse', keyRef: 'k-q2' }] }] },
  } as any)
}

describe('answering a knowledge check on the canvas', () => {
  it('draws one question of the learner\'s view; its chips move on a view-only slate, nothing else does', () => {
    const { slate, notes, policies } = slateFor({ readOnly: true })
    const stage = quizStageBoard(applyPlacements(check(), [{ cardId: 'q1-answer', laneId: 'c2', index: 0 }]), 'q1')
    attachWorkshop(slate, stage, { origin: { x: 0, y: 0 }, answering: true })
    const policy = policies[0]
    const chip = notes.get('card-q1-answer')
    expect(chip).toBeTruthy()
    expect(notes.get('card-q2-answer')).toBeUndefined()
    const claim = policy.governs(chip)
    expect(claim).toMatchObject({ canMove: true, canEditText: false, canConnect: false, viewOnlyMove: true })
    const governance = resolveGovernance([policy], chip)!
    expect(governance.capabilities).toMatchObject({ ...GOVERNED_NODE, canMove: true, viewOnlyMove: true })
    const lane = notes.get('lane-c1')
    expect(policy.governs(lane)).toMatchObject({ canMove: false, canEditText: false })
  })

  it('a board not being answered keeps its cards still on a view-only slate (no viewOnlyMove)', () => {
    const { slate, notes, policies } = slateFor({ readOnly: true })
    attachWorkshop(slate, check(), { origin: { x: 0, y: 0 }, readOnly: true })
    expect(policies[0].governs(notes.get('card-q1-answer'))).toMatchObject({ canMove: false })
    expect(policies[0].governs(notes.get('card-q1-answer')).viewOnlyMove).toBeUndefined()
  })

  it('the slate lets a governed note that says viewOnlyMove be dragged when view-only, and never an ordinary note', () => {
    const { slate, notes, policies } = slateFor({ readOnly: true })
    attachWorkshop(slate, quizStageBoard(check(), 'q2'), { origin: { x: 0, y: 0 }, answering: true })
    const host: any = { _dragPolicies: policies, options: {}, nodes: { one: (id: string) => notes.get(id) } }
    host.governanceOf = (node: any) => resolveGovernance(policies, node)
    const moves = (node: any) => (Slate.prototype as any).movesWhileViewOnly.call(host, node)
    expect(moves(notes.get('card-q2-answer'))).toBe(true)
    expect(moves(notes.get('lane-c1'))).toBe(false)
    expect(moves({ id: 'plain-note', options: {} })).toBe(false)
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g')
    group.setAttribute('data-node-id', 'card-q2-answer')
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text')
    group.appendChild(text)
    host.movesWhileViewOnly = (node: any) => moves(node)
    expect((Slate.prototype as any).viewOnlyMoverAt.call(host, text)).toBe(true)
    expect((Slate.prototype as any).viewOnlyMoverAt.call(host, document.createElementNS('http://www.w3.org/2000/svg', 'rect'))).toBe(false)
    host.options.enabled = false
    expect(moves(notes.get('card-q2-answer'))).toBe(false)
  })
})
