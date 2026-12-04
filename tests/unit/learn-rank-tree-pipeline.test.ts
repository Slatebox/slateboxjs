// Round 2 (courses that teach): rank, tree and pipeline, three smart components that are not "drag a chip into a
// column". Each is a real board through the one gate, edited by the one reducer, graded through the answer contract
// (quiz.ts gradeResponse) and drawn with its truth only once graded.
import { describe, expect, it } from 'vitest'
import {
  applyWorkshopEdits, describeWorkshopEdits, workshopLaneCaption, workshopLaneSpoken, gradeResponse, readResponse, validateWorkshop, workshopCandidate, workshopCardText, workshopRefusal,
  freeOfPaths, workshopToSlate,
  type Workshop, type WorkshopEdit,
} from '../../src/workshops/model'
// The round 2 boards' model code: slateboxjs/workshops/learn, loaded with the rulebook.
import { rankOrder, rankPlace, rankClassOrder, pipelineSlots, pipelineCaption, readTruth } from '../../src/workshops/learnModel'
import { behaviourLines, checkBehaviour, slotsWhere } from '../../src/workshops/behaviour'
import {
  bordaOrder, buildLearnComponent, pipelineBoard, pipelineDelight, pipelineOutline, pipelineResponse, pipelineRun, rankBoard, rankCompare, rankDelight,
  rankOutline, rankResponse, rankTally, treeBoard, treeDelight, treeKeptSubtree, treeOutline, treeResponse, treeTruthSpoken, truthFromKey, learnComponentKinds,
} from '../../src/workshops/rules'
import { readQuizKey } from '../../src/workshops/model'
import { catalog, catalogAddRequest, catalogEntry, catalogMatch, catalogPreset } from '../../src/workshops/catalog'
import { catalogSamples as samples } from '../../src/workshops/samples'
import { nestKit, nestLayout } from '../../src/boards/nest'
import { truthShapes } from '../../src/boards/nestKit'

const tim = { actor: { by: 'Tim', via: 'chat' as const }, now: '2026-12-04T10:00:00.000Z' }
const ok = (board: Workshop, ...edits: WorkshopEdit[]) => {
  const result = applyWorkshopEdits(board, edits, tim)
  if ('refused' in result) throw new Error('refused: ' + result.refused.reason)
  return result.workshop
}
const no = (board: Workshop, ...edits: WorkshopEdit[]) => {
  const result = applyWorkshopEdits(board, edits, tim)
  if (!('refused' in result)) throw new Error('expected a refusal')
  return result.refused
}
const move = (card: string, lane: string, index?: number): WorkshopEdit => ({ kind: 'move_card', card: { id: card }, lane: { id: lane }, ...(index !== undefined && { index }) })
const keyOf = (board: Workshop, id: string) => board.cards.find(card => card.id === id)!.order

describe('rank: an ordered column, the class order beside yours', () => {
  const made = () => validateWorkshop(rankBoard({ title: 'What to fix first', items: ['Slow search', 'No SSO', 'Exports', 'Mobile', 'Alerts'], top: 3 }).board)

  it('is a board of columns with a ranking, a top 3 that is its column’s limit, through the one gate', () => {
    const board = made()
    expect(board.rank).toEqual({ lane: 'ranked', top: 3 })
    expect(validateWorkshop(JSON.parse(JSON.stringify(board)))).toEqual(board)
    expect(behaviourLines(board)).toContain('Your top 3 holds 3.')
    // A top 3 must be its column's limit: the ranking and the rule say the same thing.
    const raw = JSON.parse(JSON.stringify(board))
    raw.behaviour.rules = raw.behaviour.rules.filter((rule: { kind: string }) => rule.kind !== 'capacity')
    expect(() => validateWorkshop(raw)).toThrow('A top 3 ranking holds 3: give its column that limit.')
    expect(() => validateWorkshop({ ...JSON.parse(JSON.stringify(board)), rank: { lane: 'rank-tray' } })).toThrow(/tray is not the ranking/)
    expect(() => validateWorkshop({ ...JSON.parse(JSON.stringify(board)), rank: { lane: 'ranked', top: 0 } })).toThrow(/top 1 to 12/)
    // One column to answer in is a ranking's (or a tree's): a poll keeps 2 to 5.
    const { rank: _rank, ...plain } = JSON.parse(JSON.stringify(board))
    plain.behaviour.rules = plain.behaviour.rules.filter((rule: { kind: string }) => rule.kind === 'tally')
    expect(() => validateWorkshop(plain)).toThrow('Question 1 has 2 to 5 columns to answer in.')
  })

  it('a reorder changes one card’s order key and no other (fractional keys), by drag or by move_card index', () => {
    let board = made()
    board = ok(board, move('item-slow-search', 'ranked'), move('item-no-sso', 'ranked'), move('item-exports', 'ranked'))
    expect(rankOrder(board)).toEqual(['item-slow-search', 'item-no-sso', 'item-exports'])
    const keys = Object.fromEntries(rankOrder(board).map(id => [id, keyOf(board, id)]))
    expect(Object.values(keys).every(Boolean)).toBe(true)
    // Exports to first: only its key changes.
    const next = ok(board, move('item-exports', 'ranked', 0))
    expect(rankOrder(next)).toEqual(['item-exports', 'item-slow-search', 'item-no-sso'])
    expect(keyOf(next, 'item-slow-search')).toBe(keys['item-slow-search'])
    expect(keyOf(next, 'item-no-sso')).toBe(keys['item-no-sso'])
    expect(keyOf(next, 'item-exports')).not.toBe(keys['item-exports'])
    expect(keyOf(next, 'item-exports')! < keys['item-slow-search']!).toBe(true)
    // The keys survive the gate (a reload), and the drawing numbers the gutter.
    const again = validateWorkshop(JSON.parse(JSON.stringify(next)))
    expect(rankOrder(again)).toEqual(rankOrder(next))
    expect(workshopCardText(again, again.cards.find(card => card.id === 'item-exports')!)).toBe('1. Exports')
    expect(workshopCardText(again, again.cards.find(card => card.id === 'item-no-sso')!)).toBe('3. No SSO')
    // Already there: nothing changes.
    expect(applyWorkshopEdits(next, [move('item-exports', 'ranked', 0)], tim)).toMatchObject({ report: { edits: [{ changed: false }] } })
    // A fourth into the top 3 is refused by the capacity rule, in its words.
    expect(no(next, move('item-mobile', 'ranked', 0)).reason).toMatch(/Your top 3 holds 3/)
    // Out of the ranking, the card loses its key; the others keep theirs.
    const out = ok(next, move('item-slow-search', 'rank-tray'))
    expect(keyOf(out, 'item-slow-search')).toBeUndefined()
    expect(keyOf(out, 'item-no-sso')).toBe(keys['item-no-sso'])
  })

  it('rankPlace keys a hand-made column once, then only the moved card', () => {
    const board = validateWorkshop({ version: 1, title: 'Hand made', lanes: [{ id: 't', label: 'Tray' }, { id: 'r', label: 'Ranked' }],
      cards: [{ id: 'a', label: 'A', laneId: 'r' }, { id: 'b', label: 'B', laneId: 'r' }, { id: 'c', label: 'C', laneId: 'r' }], rank: { lane: 'r' } })
    expect(rankOrder(board)).toEqual(['a', 'b', 'c'])
    const moved = rankPlace(board, 'c', 0)
    expect(rankOrder(moved)).toEqual(['c', 'a', 'b'])
    const twice = rankPlace(moved, 'b', 1)
    expect(rankOrder(twice)).toEqual(['c', 'b', 'a'])
    expect(keyOf(twice, 'a')).toBe(keyOf(moved, 'a'))
    expect(keyOf(twice, 'c')).toBe(keyOf(moved, 'c'))
  })

  it('the class order is Borda from the tally, aggregates only; yours beside it with up/down by k', () => {
    const items = ['a', 'b', 'c', 'd']
    const tally = rankTally([['a', 'b', 'c'], ['b', 'a', 'c'], ['b', 'c', 'a'], ['zz', 'b', 'b']], items, 3)
    // m = 3: first 3, second 2, third 1, left out 0; an unknown id and a repeat are dropped.
    expect(tally).toEqual({ as: 'rank', points: { a: 3 + 2 + 1, b: 2 + 3 + 3 + 3, c: 1 + 1 + 2, d: 0 }, n: 4 })
    expect(JSON.stringify(tally)).not.toMatch(/zz/)
    expect(bordaOrder(tally.points, items)).toEqual(['b', 'a', 'c', 'd'])
    expect(rankCompare(['a', 'c', 'b'], ['b', 'a', 'c'])).toEqual([
      { cardId: 'a', you: 1, class: 2, up: -1, same: false }, { cardId: 'c', you: 2, class: 3, up: -1, same: false }, { cardId: 'b', you: 3, class: 1, up: 2, same: false }])
    // On the board: the class order shows once you have ranked (tally after-answer), as Class: 1st (▲2).
    let board = made()
    const ids = board.cards.map(card => card.id)
    const orders = [[ids[1], ids[0], ids[2]], [ids[1], ids[2], ids[0]], [ids[1], ids[0], ids[2]]]
    const withTally = (b: Workshop, from = orders) => validateWorkshop({ ...b, tally: rankTally(from, ids, 3) } as unknown as Workshop)
    expect(rankClassOrder(withTally(board))).toEqual([])
    // One card placed is not an answer: the class order would show after the first move and could just be copied.
    board = ok(board, move(ids[0], 'ranked'))
    expect(rankClassOrder(withTally(board))).toEqual([])
    expect(workshopLaneCaption(withTally(board), 'ranked')).toBe('1 / 3')
    board = ok(board, move(ids[2], 'ranked'), move(ids[1], 'ranked'))
    // A class of 2 is you and one other: their own order would be on the board. Nothing shows under 3 answers.
    expect(rankClassOrder(withTally(board, orders.slice(0, 2)))).toEqual([])
    const shown = withTally(board)
    expect(rankClassOrder(shown).slice(0, 3)).toEqual([ids[1], ids[0], ids[2]])
    expect(workshopCardText(shown, shown.cards.find(card => card.id === ids[1])!)).toBe('3. No SSO\nClass: 1st (▲2)')
    expect(workshopCardText(shown, shown.cards.find(card => card.id === ids[0])!)).toBe('1. Slow search\nClass: 2nd (▼1)')
    expect(workshopCardText(shown, shown.cards.find(card => card.id === ids[2])!)).toBe('2. Exports\nClass: 3rd (▼1)')
    // The pill fits: once the order shows the column is full, so it says how many answers it is from.
    expect(workshopLaneCaption(shown, 'ranked')).toBe('class of 3')
    expect(workshopLaneSpoken(shown, 'ranked')).toMatch(/3 of 3 ranked; the class order is from 3 answers/)
  })

  it('a graded ranking shows the class order only once graded, so the class never stands in for the key', () => {
    const { board: raw, key } = rankBoard({ title: 'Oldest first', items: ['ELIZA', 'Deep Blue', 'AlexNet', 'GPT-3'], graded: true })
    let board = validateWorkshop(raw)
    const ids = board.cards.map(card => card.id)
    for (const id of ids) board = ok(board, move(id, 'ranked'))
    const tally = rankTally([ids, ids, ids], ids)
    const done = validateWorkshop({ ...board, tally } as unknown as Workshop)
    expect(rankClassOrder(done)).toEqual([])
    const graded = validateWorkshop({ ...board, tally, truth: truthFromKey('rank', key!.rank) } as unknown as Workshop)
    expect(rankClassOrder(graded)).toEqual(ids)
  })

  it('earns a tick on a swap, glows where you match the class, a small burst when your top pick is theirs', () => {
    let board = made()
    const ids = board.cards.map(card => card.id)
    const placed = ok(board, move(ids[0], 'ranked'), move(ids[1], 'ranked'))
    expect(rankDelight(board, placed).tick).toBe(true)
    expect(rankDelight(placed, placed)).toEqual({ tick: false, glow: [], burst: null, say: null })
    const delight = rankDelight(null, placed, [ids[0], ids[2], ids[1]])
    expect(delight.glow).toEqual([ids[0]])
    expect(delight.burst).toBe('small')
    expect(delight.say).toBe('You and the class agree on the top pick.')
    expect(rankDelight(null, placed, [ids[1], ids[0]]).burst).toBeNull()
    board = placed
    expect(rankResponse(board)).toEqual({ t: 'order', order: [ids[0], ids[1]] })
  })

  it('on a phone: up and down for each ranked card, add while the top 3 has room, the same edits', () => {
    let board = made()
    const ids = board.cards.map(card => card.id)
    board = ok(board, move(ids[0], 'ranked'), move(ids[1], 'ranked'))
    const rows = rankOutline(board)
    expect(rows.slice(0, 2).map(row => [row.place, Boolean(row.up), Boolean(row.down)])).toEqual([[1, false, true], [2, true, false]])
    expect(rows.slice(2).every(row => row.add)).toBe(true)
    const swapped = ok(board, rows[1].up!)
    expect(rankOrder(swapped)).toEqual([ids[1], ids[0]])
    const full = ok(board, rows[2].add!)
    expect(rankOutline(full).filter(row => row.place === null).every(row => row.add === null)).toBe(true)
  })

  it('graded, it is the contract’s rank question (Kendall-tau) and the truth is the key’s order', () => {
    const { board: raw, key } = rankBoard({ title: 'Earliest first', items: ['AlexNet', 'Transformer', 'GPT-3'], graded: true })
    const board = validateWorkshop(raw)
    const ids = board.cards.map(card => card.id)
    const answered = ok(board, move(ids[1], 'ranked'), move(ids[0], 'ranked'), move(ids[2], 'ranked'))
    const grade = gradeResponse(answered, readResponse(answered, rankResponse(answered)), key!)
    expect(grade.max).toBeGreaterThan(0)
    expect(grade.perQuestion[0].correct).toBe(false)
    expect(grade.perQuestion[0].partial).toBeGreaterThan(0)
    expect(JSON.stringify(board)).not.toContain('"order":["' + ids[0])
    expect(truthFromKey('rank', key!.rank)).toEqual({ t: 'order', order: ids })
  })
})

describe('tree: sort into a tree, a parent carries its branch', () => {
  const spec = { title: 'Kinds of social engineering', root: 'Social engineering', parents: [{ label: 'Phishing' }, { label: 'Pretexting' }, { label: 'Physical', place: true }],
    cards: [{ label: 'Vishing', under: 'Phishing' }, { label: 'Smishing', under: 'Phishing' }, { label: 'Fake IT call', under: 'Pretexting' }, { label: 'Tailgating', under: 'Physical' }] }
  const made = (graded = false) => { const out = treeBoard({ ...spec, graded }); return { board: validateWorkshop(out.board), key: out.key } }

  it('is a nested tree with a fixed root and given parents; the cards to place wait in the tray', () => {
    const { board } = made()
    expect(board.kind).toBe('nest')
    expect(board.nest?.layout).toBe('tree')
    expect(board.quiz?.questions[0].cards).toEqual(['node-physical', 'card-vishing', 'card-smishing', 'card-fake-it-call', 'card-tailgating'])
    expect(board.cards.filter(card => card.laneId === 'tree').map(card => card.id)).toEqual(['node-social-engineering', 'node-phishing', 'node-pretexting'])
    expect(treeResponse(board).parent).toEqual({ 'node-physical': null, 'card-vishing': null, 'card-smishing': null, 'card-fake-it-call': null, 'card-tailgating': null })
  })

  it('a placeable parent carries the cards under it when it moves (Lists in Lists)', () => {
    let { board } = made()
    board = ok(board, { kind: 'nest_card', card: { id: 'node-physical' }, under: { id: 'node-pretexting' } },
      { kind: 'nest_card', card: { id: 'card-tailgating' }, under: { id: 'node-physical' } })
    const moved = ok(board, { kind: 'nest_card', card: { id: 'node-physical' }, under: { id: 'node-social-engineering' } })
    expect(treeKeptSubtree(board, moved, 'node-physical')).toBe(true)
    expect(moved.cards.find(card => card.id === 'card-tailgating')!.parentId).toBe('node-physical')
    expect(moved.cards.find(card => card.id === 'node-physical')!.parentId).toBe('node-social-engineering')
    expect(treeResponse(moved).parent).toMatchObject({ 'node-physical': 'node-social-engineering', 'card-tailgating': 'node-physical' })
  })

  it('grades parents through the contract: 1 per card, 0.5 under the right grandparent', () => {
    const { board, key } = made(true)
    const answered = ok(board,
      { kind: 'nest_card', card: { id: 'card-vishing' }, under: { id: 'node-phishing' } },
      // Smishing under the root: the right branch, a level off (its right parent sits under the root).
      { kind: 'nest_card', card: { id: 'card-smishing' }, under: { id: 'node-social-engineering' } },
      { kind: 'nest_card', card: { id: 'card-fake-it-call' }, under: { id: 'node-phishing' } },
      { kind: 'nest_card', card: { id: 'node-physical' }, under: { id: 'node-social-engineering' } },
      { kind: 'nest_card', card: { id: 'card-tailgating' }, under: { id: 'node-physical' } })
    const grade = gradeResponse(answered, readResponse(answered, treeResponse(answered)), key!)
    const q = grade.perQuestion[0]
    expect(q.max).toBe(5)
    expect(q.points).toBe(3.5)
    expect(q.marks).toMatchObject({ 'card-vishing': true, 'card-smishing': false, 'card-fake-it-call': false, 'node-physical': true, 'card-tailgating': true })
    // The truth is drawn only when it is handed in: ghost lines for the expert tree, a dashed hint to the right parent.
    const parts = new Map(nestLayout(answered, {}).parts.map(part => [part.name, part]))
    expect(truthShapes(answered, parts)).toEqual([])
    const shown = validateWorkshop({ ...answered, truth: truthFromKey('tree', key!.tree) })
    const shapes = truthShapes(shown, new Map(nestLayout(shown, {}).parts.map(part => [part.name, part])))
    const roles = shapes.map(shape => (shape as { role?: string }).role)
    expect(roles.filter(role => role === 'truth-hint')).toHaveLength(2)
    expect(roles.filter(role => role === 'truth-ghost')).toHaveLength(3)
    // The truth is the learner's alone: the board never holds it, and a save drops it.
    expect(JSON.stringify(board)).not.toMatch(/node-phishing"\s*}/)
    expect(board.truth).toBeUndefined()
    // Delight: each right branch sweeps up from the root; a whole tree right earns a medium burst.
    const delight = treeDelight(answered, null, q.marks)
    expect(delight.burst).toBeNull()
    expect(delight.sweep).toContainEqual(['node-social-engineering', 'node-physical', 'card-tailgating'])
    expect(delight.sweep).toContainEqual(['node-social-engineering', 'node-phishing', 'card-vishing'])
    expect(delight.sweep.flat()).not.toContain('card-fake-it-call')
    expect(treeDelight(answered, 'card-vishing')).toEqual({ ripple: 'card-vishing', sweep: [], burst: null })
    const all = Object.fromEntries(Object.keys(q.marks).map(id => [id, true]))
    expect(treeDelight(answered, null, all).burst).toBe('medium')
  })

  it('on a phone: an outline with indent and outdent, never for a fixed card', () => {
    let { board } = made()
    board = ok(board, { kind: 'nest_card', card: { id: 'card-vishing' }, under: { id: 'node-social-engineering' } })
    const rows = treeOutline(board)
    const vishing = rows.find(row => row.cardId === 'card-vishing')!
    expect(rows.find(row => row.cardId === 'node-social-engineering')).toMatchObject({ fixed: true, indent: null, outdent: null })
    expect(vishing.indent).toEqual({ kind: 'nest_card', card: { id: 'card-vishing' }, under: { id: 'node-pretexting' } })
    const indented = ok(board, vishing.indent!)
    expect(indented.cards.find(card => card.id === 'card-vishing')!.parentId).toBe('node-pretexting')
    const back = ok(indented, treeOutline(indented).find(row => row.cardId === 'card-vishing')!.outdent!)
    expect(back.cards.find(card => card.id === 'card-vishing')!.parentId).toBe('node-social-engineering')
  })

  it('on a phone a card in the tray is placed from Put it under…, and every offer is one the rules allow', () => {
    let { board } = made()
    const rows = treeOutline(board)
    const smishing = rows.find(row => row.cardId === 'card-smishing')!
    expect(smishing.depth).toBe(-1)
    expect(smishing.under.map(choice => choice.cardId)).toEqual(['node-social-engineering', 'node-phishing', 'node-pretexting'])
    board = ok(board, smishing.under.find(choice => choice.cardId === 'node-phishing')!.edit)
    expect(board.cards.find(card => card.id === 'card-smishing')!.parentId).toBe('node-phishing')
    // Physical (a kind to place) may sit under the root or a group, never under an item; every offer goes through.
    board = ok(board, { kind: 'nest_card', card: { id: 'node-physical' }, under: { id: 'node-social-engineering' } })
    for (const row of treeOutline(board)) {
      for (const edit of [row.indent, row.outdent, ...row.under.map(choice => choice.edit)]) if (edit) ok(board, edit)
    }
    const physical = treeOutline(board).find(row => row.cardId === 'node-physical')!
    expect(physical.under.map(choice => choice.cardId)).not.toContain('card-smishing')
    // An item never offers to sit under another item.
    const vishing = treeOutline(board).find(row => row.cardId === 'card-vishing')!
    expect(vishing.under.map(choice => choice.cardId)).not.toContain('card-smishing')
  })

  it('says the expert tree in words once graded, for a screen reader', () => {
    const { board, key } = made(true)
    const answered = ok(board, { kind: 'nest_card', card: { id: 'card-vishing' }, under: { id: 'node-phishing' } },
      { kind: 'nest_card', card: { id: 'card-smishing' }, under: { id: 'node-pretexting' } })
    expect(treeTruthSpoken(answered)).toEqual([])
    const truth = validateWorkshop({ ...answered, truth: truthFromKey('tree', key!.tree) } as unknown as Workshop)
    expect(treeTruthSpoken(truth)).toContain('Smishing belongs under Phishing.')
    expect(treeTruthSpoken(truth).join(' ')).not.toMatch(/Vishing belongs/)
  })

  it('builds only trees its own rules accept: given parents under the root, a parent to place under a given one', () => {
    const placed = validateWorkshop(treeBoard({ ...spec, parents: [{ label: 'Phishing' }, { label: 'Pretexting' }, { label: 'Physical', place: true, under: 'Pretexting' }] }).board)
    expect(placed.cards.find(card => card.id === 'node-physical')!.laneId).toBe('tray')
    expect(() => treeBoard({ ...spec, parents: [{ label: 'Phishing' }, { label: 'Email', under: 'Phishing' }] }))
      .toThrow('Email is given, so it sits under Social engineering. To have it placed under another parent, say place.')
    expect(() => treeBoard({ ...spec, parents: [{ label: 'Physical', place: true }, { label: 'Badges', place: true, under: 'Physical' }, { label: 'Phishing' }, { label: 'Pretexting' }] }))
      .toThrow('Badges sits under Social engineering or a parent that is already on the tree.')
    expect(() => treeBoard({ ...spec, parents: [{ label: 'Phishing' }, { label: 'phishing' }] })).toThrow(/is there twice/)
    expect(() => treeBoard({ ...spec, cards: [...spec.cards, { label: 'Vishing', under: 'Pretexting' }] })).toThrow(/is there twice/)
  })

  it('a card let go on the tree but on no card is never a silent snap back; an emptied tree takes its root back (owner, 2026-12-04)', () => {
    const { board } = made()
    const main = nestLayout(board, {}).parts.find(part => part.name === 'column-tree')!
    const space = { x: main.x + main.width - 20, y: main.y + main.height - 20 }
    // Far drops go back to the tray (the tree's emptyDrop rule): said, never silent.
    expect(nestKit.refusalAt(board, 'card-vishing', { x: 10, y: 10 }, space, {})?.reason).toBe('A card let go on empty space goes back to To place. Let go on the card it goes under.')
    expect(nestKit.chooser(board, 'card-vishing', { x: 10, y: 10 }, {})!(space)).toEqual(board)
    // A tree whose parents are all to place: its root alone on the tree may go to the tray, and comes back anywhere.
    const bare = validateWorkshop(treeBoard({ ...spec, parents: spec.parents.map(item => ({ label: item.label, place: true })) }).board)
    const emptied = ok(bare, { kind: 'nest_card', card: { id: 'node-social-engineering' }, lane: { id: 'tray' } })
    const at = nestLayout(emptied, {}).parts.find(part => part.name === 'column-tree')!
    const middle = { x: at.x + at.width / 2, y: at.y + at.height / 2 }
    expect(nestKit.refusalAt(emptied, 'card-vishing', { x: 10, y: 10 }, middle, {})?.reason).toBe('Put Social engineering in Kinds of social engineering first: items sit under it.')
    expect(nestKit.refusalAt(emptied, 'node-social-engineering', { x: 10, y: 10 }, middle, {})).toBeNull()
    const back = nestKit.chooser(emptied, 'node-social-engineering', { x: 10, y: 10 }, {})!(middle)
    expect(back.cards.find(card => card.id === 'node-social-engineering')!.laneId).toBe('tree')
  })
})

describe('pipeline: stations with fixed arrows, one piece per slot, captions after grading', () => {
  const spec = { title: 'How a chatbot is made', stations: [{ label: 'Collect', caption: 'Gather lots of text' }, { label: 'Pre-train', caption: 'Learn from lots of text' },
    { label: 'Fine-tune', caption: 'Learn to follow instructions' }, { label: 'Ship', caption: 'Put it in front of people' }],
    pieces: ['Web text', 'Next-word prediction', 'Human feedback', 'Chat app'], decoys: ['Spreadsheet macro'] }
  const made = () => { const out = pipelineBoard(spec); return { board: validateWorkshop(out.board), key: out.key } }

  it('is a map of slots left to right: one rule holds every slot to one piece', () => {
    const { board } = made()
    expect(pipelineSlots(board)).toEqual(['slot-collect', 'slot-pre-train', 'slot-fine-tune', 'slot-ship'])
    expect(board.lanes.find(lane => lane.id === 'slot-ship')!.station!.column).toBe(3)
    expect(behaviourLines(board)).toContain('Each slot holds 1.')
    expect(board.behaviour!.rules.find(rule => rule.kind === 'capacity')).toMatchObject({ where: slotsWhere, max: 1 })
    // The tray never lists the pieces in their right order.
    expect(board.cards.map(card => card.label).slice(0, 4)).not.toEqual(spec.pieces)
    expect(pipelineRun(board)).toEqual(['slot-collect', 'slot-pre-train', 'slot-fine-tune', 'slot-ship'])
    const loop = validateWorkshop(pipelineBoard({ ...spec, loop: true }).board)
    expect(pipelineRun(loop)).toEqual(['slot-collect', 'slot-pre-train', 'slot-fine-tune', 'slot-ship', 'slot-collect'])
    // '*slots' is a pipeline's: a board of columns has no slots.
    expect(() => validateWorkshop({ version: 1, title: 'x', lanes: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }], cards: [],
      behaviour: { version: 1, rev: 0, rules: [{ id: 'r', on: true, severity: 'refuse', set: { by: 'T', at: 'now', via: 'chat' }, kind: 'capacity', where: '*slots', max: 1 }] } })).toThrow('Only a pipeline has slots.')
  })

  it('a piece goes to any slot (the arrows are the flow, not a path); a full slot refuses, in the rule’s words', () => {
    const { board } = made()
    const piece = (label: string) => board.cards.find(card => card.label === label)!.id
    expect(freeOfPaths(board, board.cards[0])).toBe(true)
    let next = ok(board, move(piece('Chat app'), 'slot-ship'), move(piece('Web text'), 'slot-collect'))
    // Straight to the last slot from the tray, and on to a slot no arrow joins: fine for a piece.
    next = ok(next, move(piece('Chat app'), 'slot-pre-train'))
    expect(workshopCandidate(next, piece('Human feedback'), 'slot-pre-train')).toBeNull()
    expect(workshopRefusal(next, piece('Human feedback'), 'slot-pre-train')).toBe('Pre-train holds 1. It has 1.')
    expect(no(next, move(piece('Human feedback'), 'slot-pre-train')).reason).toBe('Pre-train holds 1. It has 1.')
    // A move made anyway past the rule is still offered (the standard for every smart component).
    expect(applyWorkshopEdits(next, [{ ...move(piece('Human feedback'), 'slot-pre-train'), override: true }], tim)).not.toHaveProperty('refused')
    expect(checkBehaviour(next, ok(next, move(piece('Human feedback'), 'slot-fine-tune')))).toEqual({ ok: true, warnings: [] })
  })

  it('captions only after grading: never on the board, drawn from the truth', () => {
    const { board, key } = made()
    // The key keeps the captions with the answer (the store, never the board), for its own slots only.
    expect(readQuizKey(board, key)).toEqual(key)
    expect(() => readQuizKey(board, { flow: { ...key.flow, captions: { pieces: 'Not a slot' } } })).toThrow(/flow’s own slots/)
    expect(JSON.stringify(board)).not.toMatch(/Learn from lots of text/)
    expect(pipelineCaption(board, 'slot-pre-train')).toBe('')
    const art = (b: Workshop) => JSON.stringify(workshopToSlate(b))
    expect(art(board)).not.toMatch(/Learn from lots of text/)
    const shown = validateWorkshop({ ...board, truth: truthFromKey('slot', key.flow) })
    expect(pipelineCaption(shown, 'slot-pre-train')).toBe('Learn from lots of text')
    expect(() => readTruth({ t: 'slots', slot: { 'slot-pre-train': 'nope' } }, board)).toThrow(/puts a card on each slot/)
    expect(() => readTruth({ t: 'slots', slot: {}, captions: { 'slot-ship': '<b>x</b>' } }, board)).toThrow(/plain words/)
  })

  it('grades per slot through the contract; complete and right runs a packet, then a medium burst; a wrong slot shakes', () => {
    const { board, key } = made()
    const piece = (label: string) => board.cards.find(card => card.label === label)!.id
    const right = ok(board, move(piece('Web text'), 'slot-collect'), move(piece('Next-word prediction'), 'slot-pre-train'), move(piece('Human feedback'), 'slot-fine-tune'), move(piece('Chat app'), 'slot-ship'))
    const grade = gradeResponse(right, readResponse(right, pipelineResponse(right)), key)
    expect(grade.perQuestion[0]).toMatchObject({ correct: true, points: 4, max: 4 })
    const delight = pipelineDelight(right, null, grade.perQuestion[0].marks)
    expect(delight).toEqual({ ripple: null, travel: [piece('Web text'), piece('Next-word prediction'), piece('Human feedback'), piece('Chat app')], burst: 'medium', shake: [] })
    const wrong = ok(board, move(piece('Web text'), 'slot-collect'), move(piece('Spreadsheet macro'), 'slot-pre-train'), move(piece('Human feedback'), 'slot-fine-tune'), move(piece('Chat app'), 'slot-ship'))
    const graded = gradeResponse(wrong, readResponse(wrong, pipelineResponse(wrong)), key).perQuestion[0]
    expect(graded).toMatchObject({ correct: false, points: 3 })
    expect(pipelineDelight(wrong, null, graded.marks)).toMatchObject({ travel: [], burst: null, shake: [piece('Spreadsheet macro')] })
    // Before the grade, a drop earns a ripple and nothing that says right or wrong.
    expect(pipelineDelight(wrong, piece('Chat app'))).toEqual({ ripple: piece('Chat app'), travel: [], burst: null, shake: [] })
  })

  it('graded, a decoy in a slot is ringed wrong and its slot names the piece that belongs there; a right piece is ringed right', () => {
    // r2 TEST walk: a decoy dropped into a graded flow's slot was drawn as if nothing were wrong.
    const { board, key } = made()
    const piece = (label: string) => board.cards.find(card => card.label === label)!.id
    const wrong = ok(board, move(piece('Web text'), 'slot-collect'), move(piece('Spreadsheet macro'), 'slot-pre-train'), move(piece('Human feedback'), 'slot-fine-tune'), move(piece('Chat app'), 'slot-ship'))
    const node = (b: Workshop, id: string, options = {}) => workshopToSlate(b, { native: true, ...options }).nodes.find(item => item.options.id === id)!.options as Record<string, any>
    // Before the truth: nothing says right or wrong.
    expect(node(wrong, 'card-' + piece('Spreadsheet macro')).text).not.toMatch(/✗/)
    const shown = validateWorkshop({ ...wrong, truth: truthFromKey('slot', key.flow) })
    expect(pipelineCaption(shown, 'slot-pre-train')).toBe('Belongs here: Next-word prediction. Learn from lots of text')
    expect(pipelineCaption(shown, 'slot-collect')).toBe('Gather lots of text')
    for (const options of [{}, { style: { lesson: true } }]) {
      const view = { ...shown, appearance: { palette: { ink: '#f4ecd8', paper: '#0f1c33', accent: '#f2a93b' } } } as Workshop
      for (const b of [shown, validateWorkshop(view)]) {
        const decoy = node(b, 'card-' + piece('Spreadsheet macro'), options)
        expect(decoy).toMatchObject({ borderColor: '#c62828', borderWidth: 3 })
        expect(decoy.text).toMatch(/^✗ Spreadsheet macro/)
        expect(node(b, 'card-' + piece('Web text'), options)).toMatchObject({ borderColor: '#2e7d32', borderWidth: 3 })
        // the piece left in the tray is not marked
        expect(node(b, 'card-' + piece('Next-word prediction'), options).text).not.toMatch(/[✓✗]/)
      }
    }
  })

  it('on a phone: each piece with a pick-a-slot list, a taken slot marked', () => {
    const { board } = made()
    const piece = board.cards.find(card => card.label === 'Web text')!.id
    const next = ok(board, move(piece, 'slot-collect'))
    const rows = pipelineOutline(next)
    expect(rows.find(row => row.cardId === piece)!.at).toBe('slot-collect')
    const other = rows.find(row => row.cardId !== piece)!
    expect(other.choices.find(choice => choice.laneId === 'slot-collect')!.taken).toBe(true)
    expect(other.choices.map(choice => choice.laneId)).toContain('pieces')
    expect(ok(next, other.choices.find(choice => choice.laneId === 'slot-ship')!.edit).cards.find(card => card.id === other.cardId)!.laneId).toBe('slot-ship')
  })
})

describe('catalog and add_component: real smart components, usable on any slate', () => {
  it('lists rank, tree and pipeline in Learn, each with what it teaches better than a column and a team use', () => {
    for (const [id, kind] of [['rank', 'lanes'], ['tree', 'nest'], ['pipeline', 'map']] as const) {
      const entry = catalogEntry(id)!
      expect(entry.group).toBe('learn')
      expect(entry.teams).toMatch(/\w/)
      expect(entry.line.length).toBeLessThanOrEqual(80)
      expect(entry.multiPerSlate).toBe(true)
      expect(entry.loop.src).toBe('/library/' + id + '.svg')
      const board = validateWorkshop(catalogPreset(id, 'our roadmap', samples))
      expect(board.title).toMatch(/our roadmap$/)
      expect(entry.build.kind).toBe(kind)
      const accepted = describeWorkshopEdits(board).filter(edit => edit.accepted).map(edit => edit.kind)
      for (const edit of entry.edits) expect(accepted).toContain(edit)
    }
    expect(catalogEntry('rank')!.teams).toMatch(/Prioritization/)
    expect(catalogEntry('tree')!.teams).toMatch(/Taxonomies/)
    expect(catalogEntry('pipeline')!.teams).toMatch(/Process mapping/)
    expect(catalog.filter(entry => entry.teams).map(entry => entry.id)).toEqual(expect.arrayContaining(['rank', 'tree', 'pipeline']))
  })

  it('a chat phrase resolves to the kind', () => {
    expect(catalogAddRequest('Add a ranking about what to fix first')).toEqual({ id: 'rank', topic: 'what to fix first' })
    expect(catalogAddRequest('Add a board to sort into a tree')).toEqual({ id: 'tree' })
    expect(catalogAddRequest('Add an assemble the flow about how we ship')).toEqual({ id: 'pipeline', topic: 'how we ship' })
    expect(catalogMatch('something to prioritize features with a forced ranking')!.entries).toContain('rank')
    expect(catalogMatch('a template for a taxonomy')!.entries).toContain('tree')
    expect(catalogMatch('something to map how we ship')!.entries).toContain('pipeline')
  })

  it('add_component builds each kind from its spec, through the one gate, its key kept apart', () => {
    expect(Object.keys(learnComponentKinds)).toEqual(['rank', 'tree', 'pipeline'])
    const rank = buildLearnComponent('rank', { title: 'Launch blockers', items: ['Legal', 'Pricing', 'Docs'], top: 2 })
    expect(validateWorkshop(rank.board).rank).toEqual({ lane: 'ranked', top: 2 })
    const tree = buildLearnComponent('tree', { title: 'Who owns what', root: 'Platform', parents: [{ label: 'Infra' }, { label: 'Data' }], cards: [{ label: 'CI', under: 'Infra' }, { label: 'Warehouse', under: 'Data' }], graded: true })
    expect(validateWorkshop(tree.board).nest?.layout).toBe('tree')
    expect(JSON.stringify(tree.board)).not.toContain('"parent"')
    expect(tree.key).toEqual({ tree: { parent: { 'card-ci': 'node-infra', 'card-warehouse': 'node-data' } } })
    const pipe = buildLearnComponent('pipeline', { title: 'Incident flow', stations: [{ label: 'Detect' }, { label: 'Triage' }, { label: 'Fix' }], pieces: ['Alert', 'On-call', 'Patch'] })
    expect(pipelineSlots(validateWorkshop(pipe.board))).toHaveLength(3)
    expect(() => buildLearnComponent('pipeline', { title: 'x', stations: [{ label: 'A' }, { label: 'B' }], pieces: ['only one'] })).toThrow('A pipeline has one piece for each station.')
    expect(() => buildLearnComponent('rank', { title: 'x', items: ['one'] })).toThrow('A ranking has 2 to 12 items.')
  })
})
