// slateboxjs/catalog: everything a person can add to a slate (library final.md §2.4, §2.8).
//
// One list, read by the panel's library, the + menu, the chat (local "what can I add?" and
// "Add a retro"), exec's components.list, agents and the site. Pure data and small functions:
// no drawing, no DOM. An entry is listed only when its kind is built and every edit it lists has
// a phrase that parses on its sample (the app's listing-gate test). Presets are data that ship
// with the engine, not slates stored in a database.
import type { Workshop, WorkshopLane, WorkshopWeigh } from './model'
import type { WorkshopBoardKind, WorkshopEditKindName } from './edits'
import type { BehaviourRule, RuleKindId } from './behaviour'

export const catalogVersion = '1.0'

export type CatalogGroup = 'plan' | 'decide' | 'meetings' | 'track' | 'map' | 'make' | 'learn'
export const catalogGroups: { id: CatalogGroup | 'all'; label: string }[] = [
  { id: 'all', label: 'All' }, { id: 'plan', label: 'Plan' }, { id: 'decide', label: 'Decide' },
  { id: 'meetings', label: 'Meetings' }, { id: 'track', label: 'Track' }, { id: 'map', label: 'Map' }, { id: 'make', label: 'Make & print' },
  { id: 'learn', label: 'Learn' },
]

/** One thing a board does, the edit that does it, and how to say it. */
export interface CatalogMove { edit: WorkshopEditKindName; words: string; say: string; rule?: RuleKindId }

export interface CatalogEntry {
  /** Stable: /new#add=<id>, exec, analytics. */
  id: string
  group: CatalogGroup
  name: string
  /** One line under the name. */
  line: string
  /** The job it does, in the words people search with. */
  synonyms: string[]
  build: { kind: WorkshopBoardKind; sample?: CatalogSample }
  /** What a person says to add it: the first is the Add button's message. */
  addSay: string[]
  /** The workshop_edits this board offers, joined to the engine's edit table (not copied): each has a move with a phrase. */
  edits: WorkshopEditKindName[]
  /** The rule kinds a person can give it by chat (behaviour.ts). */
  rules: RuleKindId[]
  /**
   * What a person can do with it, each with the phrase that does it ("Say it like this"). Slots the app
   * fills from the live board and checks against its parser: {card}, {lane}, {other} (another lane),
   * {busy} (a lane with cards), {ruled} (a lane with a limit rule); on a plan {later} (a date after its
   * line), {dates} (a few days inside it), {month} (a month ahead) and {band} (a role band); on a nested
   * board {pile} and {other pile} (cards at the top), {item} (a card with nothing under it), {parent} (a
   * card with cards under it) and {opportunity}; on a 2 by 2 {scored} (a card on the square) and {waiting} (one in the tray); on an
   * org chart {person}, {manager} and {open} (an open role); with owners {kr} (a key result) and {owner} (a team).
   */
  moves: CatalogMove[]
  limits: string[]
  /** A looping picture of its signature drag; the caption is the rule's own sentence. */
  loop: { src: string; alt: string; caption: string; steps: string[] }
  /** A slate holds several boards side by side (up to maxBoardsPerSlate), this one among them. */
  multiPerSlate: true
  /**
   * Round 2 (courses): what it shows that sorting chips into columns cannot, in a sentence: the reason a course or a
   * builder picks it for a concept (the "better than a column" rule).
   */
  teaches?: string
  /** How a team uses it on its own slate, after any course: the "useful after the course" rule. */
  teamUse?: string
  /** What add_component takes for it (chat, MCP, exec), field by field, when it takes more than a topic. */
  add?: { kind: string; fields: Record<string, string> }
  /**
   * What a team uses it for on its own slate, past a course (round 2's standing rule: every interaction is useful after
   * the course): "Prioritization, a retro's what to fix first, forced-order voting".
   */
  teams?: string
}

const preset = (by = 'Slatebox'): BehaviourRule['set'] => ({ by, at: '2026-11-21T00:00:00.000Z', via: 'preset' })
type Lanes = { title: string; lanes: WorkshopLane[]; rules?: Array<Record<string, unknown>>; weigh?: WorkshopWeigh }

/** The lane presets: lanes and default rules, no cards (cards are notes a person brings). */
const lanePresets: Record<string, Lanes> = {
  'now-next-later': { title: 'Now, next, later', lanes: [{ id: 'now', label: 'Now' }, { id: 'next', label: 'Next' }, { id: 'later', label: 'Later' }],
    rules: [{ kind: 'capacity', where: 'next', max: 3 }] },
  // Pros weigh against cons (each card 1 to 5); the criteria the choice is judged by and what it costs sit beside them.
  'pros-cons': { title: 'Pros and cons', lanes: [{ id: 'pros', label: 'Pros' }, { id: 'cons', label: 'Cons' }, { id: 'criteria', label: 'Criteria' }, { id: 'costs', label: 'Costs' }],
    rules: [], weigh: { for: 'pros', against: 'cons' } },
  'must-should-could': { title: 'Must, should, could', lanes: [{ id: 'must', label: 'Must' }, { id: 'should', label: 'Should' }, { id: 'could', label: 'Could' },
    { id: 'wont', label: "Won't" }], rules: [{ kind: 'capacity', where: 'must', max: 3 }, { kind: 'capacity', where: 'could', max: 2 }, { kind: 'bin', lane: 'wont' }] },
  retro: { title: 'Retro', lanes: [{ id: 'well', label: 'Went well' }, { id: 'change', label: 'Change' }, { id: 'try', label: 'Try' }],
    rules: [{ kind: 'capacity', where: 'well', max: 3 }, { kind: 'capacity', where: 'change', max: 3 }, { kind: 'capacity', where: 'try', max: 3 }] },
  triage: { title: 'Triage', lanes: [{ id: 'new', label: 'New' }, { id: 'today', label: 'Today' }, { id: 'waiting', label: 'Waiting' }, { id: 'done', label: 'Done' }],
    rules: [{ kind: 'capacity', where: 'today', max: 3 }] },
  'team-board': { title: 'Team board', lanes: [{ id: 'todo', label: 'To do' }, { id: 'doing', label: 'Doing' }, { id: 'review', label: 'Review' },
    { id: 'done', label: 'Done' }, { id: 'wont', label: "Won't do" }],
    rules: [{ kind: 'path', from: 'any', noSkip: true }, { kind: 'capacity', where: 'doing', max: 3 }, { kind: 'bin', lane: 'wont' }] },
}

const decisionPath = (): Workshop => ({ version: 1, title: 'Decision path', lanes: [
  { id: 'question', label: 'The question', station: { column: 0, row: 0, next: ['option-a', 'option-b'], outcome: 'Say what you are deciding.' } },
  { id: 'option-a', label: 'Option A', station: { column: 1, row: 0, next: ['decide'], outcome: 'Weigh the first option.' } },
  { id: 'option-b', label: 'Option B', station: { column: 1, row: 1, next: ['decide'], outcome: 'Weigh the second option.' } },
  { id: 'decide', label: 'Decide', station: { column: 2, row: 0, next: [], outcome: 'Write down what you chose and why.' } },
], cards: [{ id: 'token', label: 'Our choice', laneId: 'question' }] })

const move = (edit: WorkshopEditKindName, words: string, say: string, rule?: RuleKindId): CatalogMove => ({ edit, words, say, ...(rule && { rule }) })
// The rule phrases first: they are what "Say it like this" shows of a board's behaviour.
const laneMoves = (path = move('add_rule', 'Cards move one column at a time', 'Cards move one column at a time', 'path'), more: CatalogMove[] = []) => [
  move('add_rule', 'Limit a column', 'Let {busy} hold 1', 'capacity'), path, ...more,
  move('move_card', 'Move a card', 'Move {card} to {other}'), move('add_card', 'Add a card', 'Add a card called Snacks to {lane}'),
  move('rename_card', 'Rename a card', 'Rename {card} to Review notes'), move('remove_card', 'Remove a card', 'Remove {card}'),
  move('rename_lane', 'Rename a column', 'Rename {lane} to Blocked'), move('rename_workshop', 'Rename the board', 'Rename the board to Team review'),
  move('set_rule', 'Warn instead of refusing', 'Just warn me when {ruled} is full'), move('remove_rule', 'Remove a rule', 'Remove the {ruled} rule'),
]
// The first limit every entry says: how many boards a slate holds (maxBoardsPerSlate, below).
const laneLimits = ['Up to 8 boards on one slate, side by side; past that, it opens on a new slate.', 'Up to 5 columns and 24 cards.']
const edits = (moves: CatalogMove[]) => [...new Set(moves.map(item => item.edit))]
const rules = (moves: CatalogMove[]) => [...new Set(moves.flatMap(item => item.rule ? [item.rule] : []))]
const lanesEntry = (id: string, group: CatalogGroup, name: string, line: string, synonyms: string[], caption: string, steps: string[], extra: Partial<CatalogEntry> = {}): CatalogEntry => ({
  id, group, name, line, synonyms, build: { kind: 'lanes' }, addSay: ['Add ' + article(name) + name.toLowerCase(), 'Add ' + article(name) + name.toLowerCase() + ' about {topic}'],
  edits: edits(extra.moves ?? laneMoves()), rules: rules(extra.moves ?? laneMoves()), moves: laneMoves(), limits: laneLimits,
  loop: { src: '/library/' + id + '.svg', alt: name + ': ' + steps.join(' '), caption, steps }, multiPerSlate: true, ...extra,
})
const withMoves = (moves: CatalogMove[]) => ({ moves, edits: edits(moves), rules: rules(moves) })
// A plan's moves, its rule phrases first: what "Say it like this" shows of how it behaves.
const planMoves = (line: string) => line ? [move('add_rule', 'Let a task slip, in red', 'Let things slip past ' + line + ' but show them in red', 'deadline'),
  move('set_rule', 'Stop a slip at what waits on it', 'Stop me instead of pushing dependent tasks', 'cascade'),
  move('add_rule', 'Add a freeze', 'Nothing ships in code freeze, {dates}', 'blackout'), move('add_rule', 'Keep a team’s tasks apart', '{lane}’s tasks can’t overlap', 'overlap'),
  move('add_rule', 'Lock a task', 'Lock {card}', 'locked'), move('add_rule', 'Snap to weeks', 'Snap to weeks', 'snap'),
  move('set_task', 'Stretch a task', 'Make {card} 3 days'), move('set_launch_day', 'Move ' + line, 'Move ' + line + ' to {later}'),
  move('link_tasks', 'Make a task wait on another', '{card} waits on {other card}'), move('add_card', 'Add a task', 'Add a task called Docs to {lane}'),
  move('rename_card', 'Rename a task', 'Rename {card} to Review notes')]
  : [move('add_rule', 'Keep a runway floor', 'Never let runway drop below 15 months', 'deadline'), move('add_rule', 'Lock a signed offer', 'Lock {card}', 'locked'),
    move('set_rule', 'Stop a slip at what waits on it', 'Stop me instead of pushing dependent hires', 'cascade'),
    move('set_task', 'Move a hire', 'Push {card} to {month}'), move('set_band_cost', 'Price a role band', '{band} costs $16k a month'),
    move('set_funding', 'Move the round', 'Move the round to {month}'), move('add_card', 'Add a hire', 'Add a Designer to {lane}'), move('rename_card', 'Rename a hire', 'Rename {card} to Staff eng')]
/** A plan: a launch plan, a customer go-live or a hiring plan. */
const plan = (id: string, name: string, line: string, synonyms: string[], caption: string, steps: string[], sample: CatalogSample = 'launch-plan',
  kind: WorkshopBoardKind = 'launch-plan'): CatalogEntry => ({ id, group: 'plan', name, line, synonyms, build: { kind, sample },
  addSay: ['Add ' + article(name) + name.toLowerCase(), 'Add ' + article(name) + name.toLowerCase() + ' about {topic}'],
  ...withMoves(planMoves(kind === 'hiring-plan' ? '' : sample === 'go-live' ? 'go-live' : 'launch')),
  limits: [kind === 'hiring-plan' ? 'Cost is per role band, never per person. On a phone it is read-only.' : 'Up to 12 tasks on 2 to 4 teams.', laneLimits[0]],
  loop: { src: '/library/' + id + '.svg', alt: name + ': ' + steps.join(' '), caption, steps }, multiPerSlate: true })
// A nested board's moves (nest.ts), its rule phrases first.
const nestMoves = (piles: boolean, tree: CatalogMove[]) => [...(piles ? [move('add_rule', 'Weight piles by ARR', 'Weight by ARR', 'rank'),
  move('add_rule', 'Cap a pile', 'Piles hold at most 2', 'children'), move('add_rule', 'Send far drops to Unsorted', 'Drops in empty space go to Unsorted', 'emptyDrop'),
  move('add_rule', 'Group piles into themes', 'Group {pile} and {other pile} into Product', 'depth'), move('nest_card', 'Move a note to a pile', 'Move {item} to {pile}'),
  move('merge_cards', 'Merge two piles', 'Merge {other pile} into {pile}'), move('set_layout', 'Hand the top piles to a discovery tree', 'Turn the top 3 piles into a discovery tree'),
  move('add_card', 'Add a note', 'Add a note called Slow exports to {pile}'), move('set_source', 'Say who said it', '{item} came from Initech')] : [...tree,
  move('nest_card', 'Move a card under another', 'Move {item} under {parent}')]), move('rename_card', 'Rename a card', 'Rename {item} to Self-serve import'), move('remove_card', 'Remove a card', 'Remove {item}')]
const breakDown = [move('set_rule', 'Make a warning a rule', 'Stop me when an action is not under a cause', 'nests'), move('add_card', 'Ask why once more', 'Add a cause called Unclear pricing page under {parent}')]
/** A nested board: piles (Sort the evidence) or a tree (Discovery tree, Break down a problem, Incident review). */
const nestEntry = (id: string, group: CatalogGroup, name: string, line: string, synonyms: string[], sample: CatalogSample, caption: string, steps: string[], moves: CatalogMove[]): CatalogEntry =>
  // A name that is a verb ("Sort the evidence") is added as a board to do it.
  ({ id, group, name, line, synonyms, build: { kind: 'nest', sample }, addSay: [0, 1].map(i => 'Add ' + (/^(?:sort|break)\b/i.test(name) ? 'a board to ' : article(name)) + name.toLowerCase() + (i ? ' about {topic}' : '')),
    ...withMoves(moves), limits: ['Up to 40 cards. On a phone it is an outline.', laneLimits[0]], loop: { src: '/library/' + id + '.svg', alt: name + ': ' + steps.join(' '), caption, steps }, multiPerSlate: true })
// Impact × effort, the reorg sandbox and goals & owners (nestPlus.ts), each with its rule phrases first.
const matrixMoves = [move('add_rule', 'Limit a square', 'Plan it holds 2', 'quadrant'), move('set_rule', 'Make room in Do now', 'Do now holds 4', 'quadrant'),
  move('score_card', 'Move an idea to a square', 'Move {scored} to Later'), move('score_card', 'Score an idea', 'Score {waiting} impact 7, effort 8'),
  move('rename_field', 'Rename the axes', 'Rename the axes Reach and Confidence'), move('add_card', 'Add an idea', 'Add a card called Webhooks'),
  move('rename_card', 'Rename an idea', 'Rename {scored} to Self-serve import'), move('remove_card', 'Remove an idea', 'Remove {scored}')]
const orgMoves = [move('set_rule', 'Change the span of control', 'No manager over 3 reports', 'children'), move('add_rule', 'Keep a role from managing', 'Engineers don’t manage', 'parent'),
  move('set_rule', 'Make a warning a rule', 'Stop me when a manager has no designer', 'contains'), move('nest_card', 'Move someone, with their team', 'Move {manager} under {other manager}'),
  move('set_role', 'Fill an open role', 'Make {open} a manager'), move('add_card', 'Add a hire', 'Add a designer called Mia Holt under {manager}'),
  move('add_field', 'Track a yes/no field', 'Track remote as yes or no'), move('set_field', 'Mark a contractor', '{person} is a contractor'),
  move('rename_card', 'Rename someone', 'Rename {person} to Ravi Shah, Staff'), move('remove_card', 'Remove someone', 'Remove {person}')]
const goalMoves = [move('set_rule', 'Bring what is under a card along', 'When I move a key result, bring its initiatives along', 'sameOwnerAs'),
  move('set_rule', 'Refuse a cross-team owner', 'Stop me when a key result is owned outside its objective’s team', 'sameOwnerAs'),
  move('set_rule', 'Ask about what is under it', 'Ask before moving what is under a card'), move('set_owner', 'Give a card to a team', 'Give {kr} to {owner}'),
  move('add_owner', 'Add a team', 'Add Data as a team'), move('nest_card', 'Move a card under another', 'Move {kr} under {parent}'),
  move('add_card', 'Add an initiative', 'Add an initiative called Status page under {kr}'), move('rename_card', 'Rename a card', 'Rename {kr} to Activation in a week'),
  move('remove_card', 'Remove a card', 'Remove {kr}')]
const nestMore = (id: string, group: CatalogGroup, name: string, line: string, synonyms: string[], sample: CatalogSample, caption: string, steps: string[], moves: CatalogMove[],
  addSay: string, limit: string): CatalogEntry => ({ id, group, name, line, synonyms, build: { kind: 'nest', sample }, addSay: [addSay, addSay + ' about {topic}'], ...withMoves(moves),
  limits: [limit, laneLimits[0]], loop: { src: '/library/' + id + '.svg', alt: name + ': ' + steps.join(' '), caption, steps }, multiPerSlate: true })
// A grid sheet's moves (grid.ts), its rule phrases first: a page people compose by dragging tiles into cells, then print.
const gridMoves = [move('add_rule', 'Limit a kind of tile', 'At most 4 questions per page', 'tileMax'), move('add_rule', 'Let pictures be big', 'Pictures can be 2 by 2', 'tileSpan'),
  move('add_rule', 'Ask every page for a tile', 'Every page needs a word bank', 'tileNeeds'), move('add_rule', 'Say which tiles it uses', 'Only headings, questions, answer lines and word banks', 'tileTypes'),
  move('place_tile', 'Put a tile in a cell', 'Put {card} on Page 1 at row 5 column 2'), move('set_grid', 'Change the grid', 'Make it 3 columns'),
  move('set_page', 'Change the page', 'Make it A4 landscape'), move('add_tile', 'Add a word bank', 'Add a word bank: sun, rain, cloud'),
  move('set_tile', 'Change what a tile says', 'Make {card} say Show each step'), move('add_page', 'Add a page like this one', 'Duplicate Page 1'),
  move('rename_card', 'Rename a tile', 'Rename {card} to Review notes'), move('remove_card', 'Remove a tile', 'Remove {card}')]

const article = (name: string) => /^pros/i.test(name) ? '' : /^[aeiou]/i.test(name) ? 'an ' : 'a '

// Polls, scales, predictions, reflections and sorting checks (tally.ts, learnRules.ts, quiz.ts): boards of columns
// whose cards are answer chips (or one card to write in). The same boards a course plays (Slatebox Learn) and a team
// uses in a meeting. Their moves only say what any board of columns takes.
const learnMoves = [move('move_card', 'Move a chip', 'Move {card} to {other}'), move('rename_lane', 'Rename a choice', 'Rename {lane} to Blocked'),
  move('rename_card', 'Rename a chip', 'Rename {card} to Review notes'), move('rename_workshop', 'Rename the board', 'Rename the board to Team review')]
// A reflection is one column: its card has nowhere to move to, so it offers no move (a dead phrase is never listed).
const reflectMoves = learnMoves.filter(item => item.edit !== 'move_card')
const learnEntry = (id: string, group: CatalogGroup, name: string, line: string, synonyms: string[], caption: string, steps: string[], limit: string,
  moves: CatalogMove[] = learnMoves): CatalogEntry => ({
  id, group, name, line, synonyms, build: { kind: 'lanes' }, addSay: ['Add ' + article(name) + name.toLowerCase(), 'Add ' + article(name) + name.toLowerCase() + ' about {topic}'],
  ...withMoves(moves), limits: [laneLimits[0], limit], loop: { src: '/library/' + id + '.svg', alt: name + ': ' + steps.join(' '), caption, steps }, multiPerSlate: true })

/** The learning boards, whole: lanes, chips, questions and rules (a lane preset brings no cards; these need their chips). */
const learnPresets: Record<string, () => Workshop> = {
  'quick-poll': () => ({ version: 1, title: 'Quick poll', callout: { kicker: 'Quick poll', text: 'Which would you choose?' },
    lanes: [{ id: 'vote-tray', label: 'Your vote' }, { id: 'option-a', label: 'Option A' }, { id: 'option-b', label: 'Option B' }, { id: 'option-c', label: 'Option C' }, { id: 'not-sure', label: 'Not sure yet' }],
    cards: [{ id: 'vote', label: 'My vote', laneId: 'vote-tray' }],
    quiz: { mode: 'practice', tray: 'vote-tray', questions: [{ qid: 'poll', prompt: 'Which would you choose?', lanes: ['option-a', 'option-b', 'option-c', 'not-sure'], cards: ['vote'] }] },
    behaviour: { version: 1, rev: 0, rules: [learnRule(1, { kind: 'tally', show: 'after-answer' })] } }),
  'confidence-scale': () => ({ version: 1, title: 'Confidence scale', callout: { kicker: 'How sure are you?', text: 'How sure are you about this?' },
    lanes: [{ id: 'answer-tray', label: 'Your answer' }, { id: 'level-1', label: 'Not sure' }, { id: 'level-2', label: 'A little sure' }, { id: 'level-3', label: 'Fairly sure' },
      { id: 'level-4', label: 'Very sure' }, { id: 'level-5', label: 'Certain' }],
    cards: [{ id: 'confidence', label: 'My answer', laneId: 'answer-tray' }],
    quiz: { mode: 'practice', tray: 'answer-tray', questions: [{ qid: 'confidence', prompt: 'How sure are you about this?', lanes: ['level-1', 'level-2', 'level-3', 'level-4', 'level-5'], cards: ['confidence'] }] },
    behaviour: { version: 1, rev: 0, rules: [learnRule(1, { kind: 'tally', show: 'after-answer' })] } }),
  // Its answer is kept apart from the board (the app's key store, under keyRef); a reveal rule names the note beside it
  // that shows what really happened once the guess is in (withRevealNote).
  predict: () => ({ version: 1, title: 'Prediction', callout: { kicker: 'Predict', text: 'What do you think happens next?' },
    lanes: [{ id: 'guess-tray', label: 'Your guess' }, { id: 'choice-a', label: 'Choice A' }, { id: 'choice-b', label: 'Choice B' }, { id: 'choice-c', label: 'Choice C' }],
    cards: [{ id: 'guess', label: 'My guess', laneId: 'guess-tray' }],
    quiz: { mode: 'practice', tray: 'guess-tray', questions: [{ qid: 'predict', prompt: 'What do you think happens next?', lanes: ['choice-a', 'choice-b', 'choice-c'], cards: ['guess'] }] },
    behaviour: { version: 1, rev: 0, rules: [learnRule(1, { kind: 'answer', questions: [{ qid: 'predict', type: 'single', keyRef: 'predict' }] })] } }),
  reflect: () => ({ version: 1, title: 'Reflection', callout: { kicker: 'Reflect', text: 'What will you do differently because of this?' },
    lanes: [{ id: 'reflection-lane', label: 'Your reflection' }],
    cards: [{ id: 'reflection', label: 'Write your answer here', laneId: 'reflection-lane' }],
    behaviour: { version: 1, rev: 0, rules: [learnRule(1, { kind: 'write', card: 'reflection', maxChars: 500, private: true })] } }),
  // A ranking (learnBoards.ts): items wait in To rank, Your top 3 holds three in order, the class's order shows once
  // you have ranked. Ungraded (an opinion); add_component's rank { graded } grades it against a key.
  rank: () => ({ version: 1, title: 'Ranking', callout: { kicker: 'Rank it', text: 'Pick your top 3, most important first.' },
    lanes: [{ id: 'rank-tray', label: 'To rank' }, { id: 'ranked', label: 'Your top 3' }],
    cards: [['item-speed', 'Faster search'], ['item-sso', 'Single sign-on'], ['item-export', 'Exports'], ['item-mobile', 'Mobile app'], ['item-alerts', 'Slack alerts']]
      .map(([id, label]) => ({ id, label, laneId: 'rank-tray' })),
    quiz: { mode: 'practice', tray: 'rank-tray', questions: [{ qid: 'rank', prompt: 'Pick your top 3, most important first.', lanes: ['ranked'], cards: ['item-speed', 'item-sso', 'item-export', 'item-mobile', 'item-alerts'] }] },
    rank: { lane: 'ranked', top: 3 },
    behaviour: { version: 1, rev: 0, rules: [learnRule(1, { kind: 'tally', show: 'after-answer' }), { ...learnRule(2, { kind: 'capacity', where: 'ranked', max: 3 }), severity: 'refuse' } as BehaviourRule] } }),
  // A pipeline (learnBoards.ts): stations left to right with fixed arrows, each a slot that holds one piece, the
  // pieces in a tray. Its key (which piece goes where) and slot captions are kept apart from the board.
  pipeline: () => ({ version: 1, title: 'Assemble the flow', callout: { kicker: 'Assemble the flow', text: 'Put each step in its place in the flow.' },
    lanes: [{ id: 'slot-1', label: 'Step 1', station: { column: 0, row: 0, next: ['slot-2'], outcome: 'Step 1 of 4.' } },
      { id: 'slot-2', label: 'Step 2', station: { column: 1, row: 0, next: ['slot-3'], outcome: 'Step 2 of 4.' } },
      { id: 'slot-3', label: 'Step 3', station: { column: 2, row: 0, next: ['slot-4'], outcome: 'Step 3 of 4.' } },
      { id: 'slot-4', label: 'Step 4', station: { column: 3, row: 0, next: [], outcome: 'Step 4 of 4.' } },
      { id: 'pieces', label: 'Pieces', station: { column: 0, row: 1, next: [], outcome: 'The pieces to place.' } }],
    cards: [['piece-review', 'Review'], ['piece-plan', 'Plan'], ['piece-ship', 'Ship'], ['piece-build', 'Build']].map(([id, label]) => ({ id, label, laneId: 'pieces' })),
    quiz: { mode: 'practice', tray: 'pieces', questions: [{ qid: 'flow', prompt: 'Put each step in its place in the flow.', lanes: ['slot-1', 'slot-2', 'slot-3', 'slot-4'], cards: ['piece-review', 'piece-plan', 'piece-ship', 'piece-build'] }] },
    behaviour: { version: 1, rev: 0, rules: [{ ...learnRule(1, { kind: 'capacity', where: '*slots', max: 1 }), severity: 'refuse' } as BehaviourRule] } }),
  'graded-sort': () => ({ version: 1, title: 'Sorting quiz', callout: { kicker: 'Sort it', text: 'Sort each card into its group.' },
    lanes: [{ id: 'sort-tray', label: 'To sort' }, { id: 'group-a', label: 'Group A' }, { id: 'group-b', label: 'Group B' }],
    cards: [{ id: 'item-1', label: 'First item', laneId: 'sort-tray' }, { id: 'item-2', label: 'Second item', laneId: 'sort-tray' },
      { id: 'item-3', label: 'Third item', laneId: 'sort-tray' }, { id: 'item-4', label: 'Fourth item', laneId: 'sort-tray' }],
    quiz: { mode: 'graded', tray: 'sort-tray', questions: [{ qid: 'sort', prompt: 'Sort each card into its group.', lanes: ['group-a', 'group-b'], cards: ['item-1', 'item-2', 'item-3', 'item-4'] }] },
    behaviour: { version: 1, rev: 0, rules: [learnRule(1, { kind: 'answer', questions: [{ qid: 'sort', type: 'sort', keyRef: 'sort' }] })] } }),
}
/** A learning board's preset rule: these rules only warn (they never refuse a move). */
function learnRule(n: number, body: Record<string, unknown>): BehaviourRule {
  return { id: 'rule-' + n, on: true, severity: 'warn', set: preset(), ...body } as unknown as BehaviourRule
}

/**
 * A board with a reveal rule naming slate notes (learnRules.ts): the notes beside a prediction that show what really
 * happened once the guess is in. The host adds the notes; this names them. A board that has a reveal adds them to it.
 */
export function withRevealNotes(board: Workshop, noteIds: string[], by = 'Slatebox'): Workshop {
  const behaviour = board.behaviour ?? { version: 1 as const, rev: 0, rules: [] }
  const had = behaviour.rules.find(rule => rule.kind === 'reveal') as (BehaviourRule & { notes: string[] }) | undefined
  const set = { by, at: new Date().toISOString(), via: 'preset' as const }
  const rules = had
    ? behaviour.rules.map(rule => rule === had ? { ...had, notes: [...new Set([...(had.notes ?? []), ...noteIds])], set } as BehaviourRule : rule)
    : [...behaviour.rules, { id: nextId(behaviour.rules), kind: 'reveal', after: 'answer', notes: [...new Set(noteIds)], on: true, severity: 'warn', set } as unknown as BehaviourRule]
  return { ...board, behaviour: { ...behaviour, rev: behaviour.rev + 1, rules } }
}
const nextId = (rules: { id: string }[]) => { let n = 1; while (rules.some(rule => rule.id === 'rule-' + n)) n++; return 'rule-' + n }

export const catalog: readonly CatalogEntry[] = [
  lanesEntry('now-next-later', 'plan', 'Now / Next / Later', 'Order work loosely; Next holds 3', ['roadmap', 'plan work', 'priorities', 'order work', 'backlog'],
    'Next holds 3.', ['Drag a note into a column: it becomes a card.', 'A full column dims and says why.'], { addSay: ['Add a Now / Next / Later board', 'Add a Now / Next / Later board about {topic}'] }),
  lanesEntry('pros-cons', 'decide', 'Pros and cons', 'Weigh one decision: pros against cons, with criteria and costs', ['pro con', 'pros cons', 'pro/con analysis', 'weigh a decision', 'decide', 'tradeoffs', 'trade-offs', 'weighted', 'criteria', 'costs'],
    'Weighs Pros against Cons.', ['Drag a note in: it becomes a point.', 'Give a point a weight: the lean follows.'], { addSay: ['Add pros and cons', 'Add pros and cons for {topic}'],
      ...withMoves([move('set_card_points', 'Weigh a point', 'Weigh {card} 3'), move('set_weighing', 'Weigh other columns', 'Weigh {lane} against {other}'), ...laneMoves()]),
      limits: [...laneLimits, 'A point weighs 1 to 5; one with no weight counts 1.'] }),
  lanesEntry('must-should-could', 'decide', 'Must / Should / Could', 'Prioritize with limits', ['moscow', 'prioritise', 'prioritize', 'priorities', 'features', 'scope'],
    'Could holds 2.', ['Drop a card in Must or Could.', 'A full column refuses, in its own words.'], { addSay: ['Add a Must / Should / Could board', 'Add a Must / Should / Could board about {topic}'] }),
  { id: 'decision-path', group: 'decide', name: 'Decision path', line: 'Walk through a choice step by step', synonyms: ['decision tree', 'walk through', 'flow', 'choice', 'path', 'decide'],
    build: { kind: 'map' }, addSay: ['Add a decision path', 'Add a decision path about {topic}'],
    ...withMoves([move('add_station', 'Add a step', 'Add Follow-up after {lane}'), move('connect_stations', 'Connect two steps', 'Connect {lane} to {other}'),
      move('move_card', 'Move the token', 'Move {card} to {other}'), move('rename_lane', 'Rename a step', 'Rename {lane} to Build it')]), limits: ['Up to 5 steps on a 3 by 3 grid.', laneLimits[0]],
    loop: { src: '/library/decision-path.svg', alt: 'Decision path: the token moves only along connected steps.', caption: 'Not connected', steps: ['Drag the token along a path.', 'A step with no path to it dims.'] }, multiPerSlate: true },
  lanesEntry('retro', 'meetings', 'Retro', 'Went well, change, try: 3 cards each', ['retrospective', 'retro', 'run a retro', 'team meeting', 'look back', 'lessons'],
    'Try holds 3.', ['A note turns into a card and back.', 'Each column holds 3; the fourth is refused.']),
  lanesEntry('triage', 'track', 'Triage', 'Sort incoming work; Today holds 3', ['triage', 'inbox', 'incoming', 'support', 'bugs', 'sort work', 'track work'],
    'Today holds 3.', ['A card goes into Today.', 'A full Today refuses.'], { addSay: ['Add a triage board', 'Add a triage board about {topic}'] }),
  lanesEntry('team-board', 'track', 'Team board', 'Your working agreements, enforced: limits, paths, a bin', ['kanban', 'team board', 'working agreements', 'wip limit', 'to do doing done', 'track work', 'sprint'],
    'Doing holds 3.', ['A full Doing shows 3 of 3 and dims.', 'The next card dragged to Doing is refused with that sentence.'], {
      addSay: ['Add a team board', 'Add a team board about {topic}'],
      ...withMoves(laneMoves(move('add_rule', 'Send cards one way', 'From {busy} cards go only to {other}', 'path'), [move('add_rule', 'Add a bin', 'Make {lane} a bin', 'bin')])) }),
  plan('launch-plan', 'Launch plan', 'Tasks on real dates toward launch day, with your rules', ['launch', 'timeline', 'gantt', 'schedule', 'deadline', 'release date', 'code freeze'],
    'A slip pushes the tasks that wait on it.', ['Slide a task: what waits on it follows.', 'Past launch it stops.']),
  plan('customer-go-live', 'Customer go-live', 'Us and the customer, toward one go-live date', ['go-live', 'onboarding', 'implementation', 'rollout', 'kickoff'],
    'Days are working days: weekends don’t count.', ['Slide a task: weekends don’t count.', 'Past go-live it stops.'], 'go-live'),
  plan('hiring-plan', 'Hiring plan', 'Hires over the year, with runway', ['hiring', 'headcount', 'recruiting', 'hires', 'runway', 'burn'],
    'Hires snap to whole weeks.', ['Drag a hire later: runway grows.', 'Below your floor it stops.'], 'hiring-plan', 'hiring-plan'),
  nestEntry('sort-evidence', 'decide', 'Sort the evidence', 'Pile up what customers said; piles rank as you sort', ['affinity', 'synthesis', 'interviews', 'research', 'feedback', 'themes', 'feature requests', 'cluster'],
    'sort-evidence', 'Piles rank by number of customers.', ['Drag a note to another pile: the counts change and the piles re-rank.', 'Let go in empty space: a new pile.'], nestMoves(true, [])),
  nestEntry('discovery-tree', 'decide', 'Discovery tree', 'Outcome, opportunities, solutions: what to build next', ['opportunity solution tree', 'discovery', 'outcome', 'what to build', 'product discovery', 'opportunities'],
    'discovery-tree', 'Solutions sit under an opportunity.', ['Drag a solution under the outcome: refused, in the rule’s words.', 'Say “Let solutions sit under the outcome for now”: it lands.'],
    nestMoves(false, [move('add_rule', 'Let a card sit elsewhere', 'Let solutions sit under the outcome for now', 'nests'), move('set_rule', 'Warn instead of blocking', 'Warn instead of blocking', 'nests'),
      move('add_rule', 'Cap an opportunity', 'An opportunity holds at most 2 solutions', 'children'), move('add_card', 'Add a solution', 'Add a solution called Sample data under {opportunity}')])),
  nestEntry('break-down-problem', 'decide', 'Break down a problem', 'Ask why until you reach causes you can act on', ['issue tree', 'root cause', '5 whys', 'five whys', 'problem', 'why', 'diagnose'],
    'break-down', 'Actions sit under a cause (a warning only).', ['Drag a cause under another: why, once more.', 'An action off a cause is flagged, never refused.'], nestMoves(false, breakDown)),
  nestEntry('incident-review', 'meetings', 'Incident review', 'What broke, why, and what to fix', ['incident', 'postmortem', 'post-mortem', 'outage', 'retro', 'root cause'],
    'incident-review', 'Actions sit under a cause (a warning only).', ['Drag a cause under the incident.', 'An action off a cause is flagged.'], nestMoves(false, breakDown)),
  nestMore('impact-effort', 'decide', 'Impact × effort', 'Score ideas on two axes; Do now holds 3', ['2x2', 'impact effort', 'prioritise', 'prioritize', 'quick wins', 'grooming', 'bets', 'value effort', 'matrix'],
    'impact-effort', 'Do now holds 3.', ['Drag an idea across the square: its scores follow.', 'A fourth into Do now is refused, naming the weakest there.'], matrixMoves,
    'Add an impact × effort board', 'Up to 40 cards, scored 0 to 10. On a phone it is a 358 px square.'),
  nestMore('reorg-sandbox', 'plan', 'Reorg & hiring sandbox', 'Try who reports to whom before you announce it', ['org chart', 'reorg', 'reporting lines', 'team structure', 'span of control', 'managers', 'headcount', 'hiring'],
    'reorg', 'Open roles don’t manage.', ['Drag a manager: the whole team comes along.', 'Under an open role it is refused.'], orgMoves,
    'Add a reorg & hiring sandbox', 'Up to 40 people. Roles and yes/no fields only, never salaries. Paste a list of name, role, manager to fill it. On a phone it is an outline; move people by chat.'),
  nestMore('goals-owners', 'plan', 'Goals & owners', 'Objectives, key results and the teams that own them', ['okr', 'okrs', 'goals', 'objectives', 'key results', 'quarterly planning', 'ownership', 'owners'],
    'goals', 'A card is owned by the team that owns what it sits under (a warning only).', ['Drop a key result on another team.', 'It lands, flagged cross-team.'], goalMoves,
    'Add a goals & owners board', 'Up to 40 cards and 8 teams. On a phone it is an outline; change teams by chat.'),
  { id: 'printable-page', group: 'make', name: 'Printable page', line: 'Snap tiles into a page’s cells, then print it or save a PDF',
    synonyms: ['worksheet', 'printable', 'print', 'handout', 'flashcards', 'bingo', 'sticker sheet', 'comic page', 'layout', 'compose a page', 'pdf', 'page builder', 'snap'],
    build: { kind: 'grid', sample: 'worksheet' }, addSay: ['Add a printable page', 'Add a printable page about {topic}'], ...withMoves(gridMoves),
    limits: ['Letter or A4, 1 to 12 rows and 1 to 8 columns of cells, up to 4 pages and 120 tiles.', laneLimits[0]],
    loop: { src: '/library/printable-page.svg', alt: 'Printable page: drag a tile from the tray onto a cell; it snaps there, and a taken cell refuses.', caption: 'Tiles snap to free cells; none overlap.',
      steps: ['Drag a stamp from the tray: a copy snaps into the cell.', 'Print the page, or save it as a PDF.'] }, multiPerSlate: true },
  { id: 'sales-pipeline', group: 'track', name: 'Sales pipeline', line: 'Move deals through stages toward a target', synonyms: ['deals', 'sales', 'pipeline', 'crm', 'track deals', 'forecast', 'customers'],
    build: { kind: 'pipeline', sample: 'pipeline' }, addSay: ['Add a sales pipeline', 'Add a sales pipeline about {topic}'],
    ...withMoves([move('move_card', 'Carry a deal on', 'Move {card} to {other}'), move('set_amount', 'Price a deal', 'Make {card} $40k'),
      move('set_target', 'Set the target', 'Set the target to $300k'), move('add_card', 'Add a deal', 'Add a deal called Initech to {lane}'),
      move('add_rule', 'Ask for an amount', '{lane} needs an amount', 'gate'), move('add_rule', 'Limit a stage', 'Let {busy} hold 1', 'capacity')]), limits: ['Up to 16 deals.', laneLimits[0]],
    loop: { src: '/library/sales-pipeline.svg', alt: 'Sales pipeline: carry a deal on; stages it cannot skip dim; the forecast moves.', caption: 'Proposal holds 3.', steps: ['Carry a deal to the next stage.', 'A full stage refuses.'] }, multiPerSlate: true },
  { id: 'budget', group: 'plan', name: 'Budget', line: 'Split a fixed total across teams', synonyms: ['budget', 'money', 'spend', 'allocate', 'costs'],
    build: { kind: 'budget', sample: 'budget' }, addSay: ['Add a budget', 'Add a budget about {topic}'],
    ...withMoves([move('shift_budget', 'Move money between teams', 'Move $10k from {lane} to {other}'), move('set_amount', 'Price a line item', 'Make {card} $20k'),
      move('add_card', 'Add a line item', 'Add a line item called Events for $10k to {lane}')]), limits: ['The total stays fixed.', laneLimits[0]],
    loop: { src: '/library/budget.svg', alt: 'Budget: move money between teams; the total stays fixed.', caption: 'The total stays fixed.', steps: ['Move a divider between teams.', 'The total stays the same.'] }, multiPerSlate: true },
  learnEntry('quick-poll', 'meetings', 'Quick poll', 'Everyone drops a vote; the shares show once you answer', ['poll', 'vote', 'survey', 'quick poll', 'show of hands', 'straw poll', 'icebreaker'],
    'Each column shows what share of everyone chose it, once you have answered.', ['Drag your vote into a column.', 'The columns show how everyone chose.'], 'Up to 5 choices, each with its share.'),
  learnEntry('confidence-scale', 'meetings', 'Confidence scale', 'Five steps from not sure to certain; see how sure the room is', ['confidence', 'how sure', 'fist of five', 'scale', 'rating', 'temperature check', 'gut check'],
    'Each column shows what share of everyone chose it, once you have answered.', ['Drag your answer to how sure you are.', 'The steps show how sure everyone is.'], 'Five steps, each with its share.'),
  learnEntry('predict', 'learn', 'Prediction', 'Guess first; the answer appears once your guess is in', ['predict', 'prediction', 'guess', 'reveal', 'what happens next', 'hypothesis'],
    'Grades 1 question. The answers are kept apart from the board.', ['Drag your guess into a choice.', 'What really happened appears beside it.'], 'Up to 5 choices. The answer is kept apart from the board.'),
  learnEntry('reflect', 'learn', 'Reflection', 'One card that is yours to write in, kept private', ['reflect', 'reflection', 'journal', 'takeaway', 'write', 'exit ticket', 'lesson learned'],
    'The card in Your reflection is yours to write in, up to 500 characters; only you see it.', ['Tap the card and write your answer.', 'Your words are kept for you alone.'], 'Up to 500 characters, kept for you alone.', reflectMoves),
  learnEntry('graded-sort', 'learn', 'Sorting quiz', 'Sort cards into groups, then check how many are right', ['sort', 'sorting', 'categorize', 'categorise', 'classify', 'group', 'quiz', 'knowledge check'],
    'Grades 1 question. The answers are kept apart from the board.', ['Drag each card into its group.', 'Right cards get a tick, wrong ones a cross.'], 'Up to 8 cards in 2 to 5 groups. The answers are kept apart from the board.'),
  ...axisEntries(),
  // Round 2 (learnBoards.ts, learnKinds.ts): each says in its line what it shows that a column of chips can't.
  { ...learnEntry('rank', 'learn', 'Ranking', 'Rank them, then see the class’s order: you can’t put everything first',
    ['rank', 'ranking', 'prioritize', 'prioritise', 'priorities', 'top 3', 'forced ranking', 'order', 'stack rank', 'vote', 'what to fix first'],
    'Your top 3 holds 3.', ['Drag the cards into your order: the others spring aside.', 'The class’s order appears beside yours, up or down by how many places.'],
    'Up to 12 items; a top 1 to 12 counts. The class’s order is counted from everyone’s answers, never who.'),
    teams: 'Prioritization, a retro’s what to fix first, feature voting with a forced order.' },
  { ...nestEntry('tree', 'learn', 'Sort into a tree', 'Shows what is a kind of what, the hierarchy a column flattens',
    ['tree', 'taxonomy', 'hierarchy', 'classify', 'categorize', 'categorise', 'kind of', 'breakdown', 'ownership', 'org chart', 'sort into a tree'],
    'sort-tree', 'A card sits under its own kind.', ['Drag a card under the kind it belongs to: a group carries its cards with it.', 'After checking, the expert tree shows as ghost lines.'],
    [move('nest_card', 'Move a card under another', 'Move {item} under {parent}'), move('rename_card', 'Rename a card', 'Rename {item} to Self-serve import'),
      move('rename_workshop', 'Rename the board', 'Rename the board to Team review')]),
    limits: ['Up to 8 groups and 12 cards to place. On a phone it is an outline with indent buttons.', laneLimits[0]],
    teams: 'Taxonomies, ownership maps, feature breakdowns.' },
  { ...learnEntry('pipeline', 'learn', 'Assemble the flow', 'The arrows show what feeds what, not just the order a column gives',
    ['pipeline', 'flow', 'process', 'process map', 'how we ship', 'steps', 'sequence', 'workflow', 'incident flow', 'assemble the flow'],
    'Each slot holds 1.', ['Drop each piece on its slot: a full slot refuses.', 'Right and complete: a packet runs along the arrows.'],
    'Up to 6 slots and 10 pieces, decoys included. Slot captions show only after checking.'),
    build: { kind: 'map' as const }, teams: 'Process mapping, onboarding’s how we ship, an incident’s flow.' },
]

/** The axis boards' entries (round 2): a timeline, an estimate, a spectrum. */
function axisEntries(): CatalogEntry[] {
  const axisMoves = (place: string) => [move('place_card', 'Place a chip', place), move('rename_card', 'Rename a chip', 'Rename {card} to Review notes'),
    move('rename_workshop', 'Rename the board', 'Rename the board to Team review')]
  const entry = (id: 'timeline' | 'estimate' | 'spectrum', name: string, line: string, synonyms: string[], caption: string, steps: string[], limit: string, moves: CatalogMove[],
    teaches: string, teamUse: string, add: CatalogEntry['add']): CatalogEntry => ({
    id, group: 'learn', name, line, synonyms, build: { kind: 'axis', sample: id }, addSay: ['Add ' + article(name) + name.toLowerCase(), 'Add ' + article(name) + name.toLowerCase() + ' about {topic}'],
    ...withMoves(moves), limits: [laneLimits[0], limit], loop: { src: '/library/' + id + '.svg', alt: name + ': ' + steps.join(' '), caption, steps }, multiPerSlate: true, teaches, teamUse, add })
  return [
    entry('timeline', 'Timeline', 'Place events on a timeline; see how far apart they really are', ['timeline', 'place on a timeline', 'when did it happen', 'history', 'chronology', 'dates', 'years', 'order events'],
      'Values snap to every year.', ['Drag a chip onto its year: it stands on the line.', 'Once graded, the true years drop in with a line from each guess.'], 'Up to 12 chips on one line, with up to 6 rows.',
      [move('place_card', 'Place a chip', 'Put {card} at 2012'), ...axisMoves('Put {card} at 2012').slice(1)],
      'It shows distance in time, not just order: a crowded few years and a quiet decade look different, and two events can share a year.',
      'Project history, a release retro, roadmap guesses against what really happened.',
      { kind: 'timeline', fields: { title: 'What the timeline asks.', range: '[start, end] of the line.', unit: 'year, month or day.', chips: 'The events to place (up to 12).', rows: 'Optional rows, one per lab or team (2 to 6).' } }),
    entry('estimate', 'Estimate', 'Commit to a number on a line, or a range; see how close you were', ['estimate', 'guess the number', 'how many', 'how much', 'number line', 'calibration', 'planning poker', 'sizing', 'guess the metric'],
      'Under the line, everyone’s answers show as a spread, once you have answered.', ['Drag your marker to a number (a log line for big ones).', 'The true number lands; the class’s spread shows under the line.'], 'One marker, or a low and a high end. Linear or log.',
      [move('set_value', 'Set your estimate', 'Set my guess to 175 billion'), ...axisMoves('').slice(1)],
      'You commit to a size with no options to rule out; a log line makes a hundredfold jump felt, and a range teaches calibration.',
      'Estimation calibration, planning-poker style sizing, a guess-the-metric kickoff.',
      { kind: 'estimate', fields: { title: 'What to estimate.', scale: 'linear or log.', min: 'Where the line starts.', max: 'Where it ends.', unit: 'number, percent, year, month or day.', range: 'True for a low and a high end.', anchors: 'Optional known marks, [{label, at}].' } }),
    entry('spectrum', 'Spectrum', 'Say where you stand between two ends; see where the room stands', ['spectrum', 'where do you stand', 'fist of five', 'alignment', 'agree disagree', 'slider', 'stance', 'opinion scale'],
      'Under the line, everyone’s answers show as a spread, once you have answered.', ['Drag your marker between the two ends.', 'The room’s spread appears; asked again later, an arrow shows how far you moved.'], 'One marker between two ends; no right answer.',
      [move('set_value', 'Say where you stand', 'Set my answer to 70'), ...axisMoves('').slice(1)],
      'Opinions are continuous: a few columns hide where people really are, and asked twice it shows how far each person moved.',
      'Fist-of-five, alignment checks, where the team stands in a meeting (the host alone can see the spread live).',
      { kind: 'spectrum', fields: { title: 'What to ask.', labels: 'The words at its two ends.' } }),
  ]
}

export function catalogEntry(id: string): CatalogEntry | undefined {
  return catalog.find(entry => entry.id === id)
}

/** The entries of a group (or all), in catalogue order. */
export function catalogList(group: CatalogGroup | 'all' = 'all'): CatalogEntry[] {
  return catalog.filter(entry => group === 'all' || entry.group === group)
}

/** The samples a business entry adds: from slateboxjs/workshops/samples (catalogSamples), so this chunk keeps no rules. */
export type CatalogSample = 'launch-plan' | 'go-live' | 'hiring-plan' | 'pipeline' | 'budget' | 'sort-evidence' | 'discovery-tree' | 'break-down' | 'incident-review' | 'sort-tree'
  | 'impact-effort' | 'reorg' | 'goals' | 'worksheet' | 'bingo' | 'flashcards' | 'timeline' | 'estimate' | 'spectrum'
export type CatalogSamples = Partial<Record<CatalogSample, () => Workshop>>

/** The board an entry adds, as data, named after the topic when one is given. A business board needs its sample. */
export function catalogPreset(id: string, topic?: string, samples: CatalogSamples = {}): Workshop {
  const entry = catalogEntry(id)
  if (!entry) throw new Error('There is nothing called ' + id + ' in the library.')
  const named = (title: string) => {
    const about = typeof topic === 'string' ? topic.replace(/\s+/g, ' ').trim().slice(0, 100) : ''
    return (about ? title + ': ' + about : title).slice(0, 120)
  }
  if (entry.build.sample) {
    const sample = samples[entry.build.sample]
    if (!sample) throw new Error('Load slateboxjs/workshops/rules before adding a ' + entry.name.toLowerCase() + '.')
    const board = sample()
    return { ...board, title: topic ? named(entry.name) : board.title }
  }
  // A learning board asks about its topic: the topic names the board, and its callout keeps its kicker and prompt.
  if (learnPresets[id]) { const board = learnPresets[id](); return { ...board, title: topic ? named(board.title) : board.title } }
  if (entry.build.kind === 'map') return { ...decisionPath(), title: named('Decision path') }
  const lanes = lanePresets[id]
  return { version: 1, title: named(lanes.title), lanes: lanes.lanes.map(lane => ({ ...lane })), cards: [], ...(lanes.weigh && { weigh: { ...lanes.weigh } }),
    behaviour: { version: 1, rev: 0, rules: (lanes.rules ?? []).map((rule, index) => ({ id: 'rule-' + (index + 1), on: true, severity: 'refuse', set: preset(), ...rule }) as BehaviourRule) } }
}

const plain = (text: string) => text.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9/ ]+/g, ' ').replace(/\s+/g, ' ').trim()

/**
 * "Add a retro", "Add a retro about the Q3 launch", "Add pros and cons for hiring": which entry, and
 * the topic. Null for anything else (a card called Retro, a workshop described in lanes).
 */
export function catalogAddRequest(message: string): { id: string; topic?: string } | null {
  if (typeof message !== 'string' || message.length > 300) return null
  const text = message.trim().replace(/[.!]+$/, '')
  const head = /^(?:please\s+)?(?:add|start|set up|make|create|open)\s+(?:(?:a|an|the|some|our|my)\s+)?(?:new\s+)?/i.exec(text)
  if (!head) return null
  const rest = text.slice(head[0].length)
  for (const entry of [...catalog].sort((a, b) => b.name.length - a.name.length)) {
    const names = [entry.name, ...entry.addSay.map(say => say.replace(/^Add (?:an? )?/i, '').replace(/ (?:about|for) \{topic\}$/, ''))]
    for (const name of names) {
      const words = name.toLowerCase().replace(/\s*\/\s*/g, '\\s*/?\\s*').replace(/ /g, '\\s+')
      const match = new RegExp('^' + words + '(?:\\s+(?:board|component))?(?:\\s+(?:about|for|on)\\s+(.+))?$', 'i').exec(rest)
      if (!match) continue
      // A topic with lanes, a list or amounts in it is a brief: the brief readers make that board, not the preset.
      if (match[1] && /[:;,→]|->|\$|\d\s*(?:k|m|%)\b|\d{3,}/i.test(match[1])) return null
      return match[1] ? { id: entry.id, topic: match[1].trim() } : { id: entry.id }
    }
  }
  return null
}

/**
 * The local answer to a question about the library: "what can I add?" (all), or a job ("something to
 * track deals") ranked by name and synonyms. Null when the message is not about adding (the chat
 * goes on as before).
 */
export function catalogMatch(message: string): { all: boolean; entries: string[] } | null {
  const text = plain(message)
  if (!text || text.length > 200) return null
  if (/^(?:what|which)\s+(?:can|could)\s+(?:i|we|you)\s+(?:add|make|build|put)\b|^(?:show|list|browse)\s+(?:me\s+)?(?:the\s+)?(?:library|components|boards|everything)|^what\s+(?:is|s)\s+in\s+the\s+library/.test(text)) {
    return { all: true, entries: catalog.map(entry => entry.id) }
  }
  // Only a question about what to add: "something to track deals", "I need a board to …", "is there a
  // template for …", "how do I run a retro?". A drawing ("I want a flow chart of …") or a sentence
  // about the board ("we need to limit Doing") is not one: the drawing and the rule grammar read it.
  const thing = '(?:a |an |some |any )?(?:board|template|component|tool|way|something|anything|starter|preset)s? (?:to|for|that)\\b'
  const frame = new RegExp('^(?:(?:something|anything) (?:to|for)\\b|(?:a|an|any) ' + thing + '|(?:i|we) (?:want|need|would like|d like) ' + thing +
    '|(?:is there|do you have|have you got) ' + thing + '|help (?:me|us) (?:pick|choose|find) ' + thing +
    '|how (?:do|can|could|should) (?:i|we) (?:run|track|plan|weigh|prioriti[sz]e|sort|triage|budget|organi[sz]e|decide)\\b)').exec(text)
  if (!frame || /\b(?:draw|diagram|chart|flowchart|sketch|mind map)\b/.test(text)) return null
  // The job, without the question around it: "track deals".
  const words = new Set(text.slice(frame[0].length).split(' ').filter(word => word.length > 2 && !['the', 'and', 'for', 'our', 'with'].includes(word)))
  const scored = catalog.map(entry => {
    const terms = [entry.name, entry.line, ...entry.synonyms].map(plain).join(' ')
    let score = 0
    for (const word of words) if (terms.includes(word) || terms.includes(word.replace(/s$/, ''))) score += entry.synonyms.some(syn => plain(syn).includes(word.replace(/s$/, ''))) ? 2 : 1
    return { id: entry.id, score }
  }).filter(item => item.score > 0).sort((a, b) => b.score - a.score)
  return scored.length ? { all: false, entries: scored.slice(0, 3).map(item => item.id) } : null
}

/** The most boards one slate holds, for now (owner 2026-11-22). */
export const maxBoardsPerSlate = 8

/**
 * Whether an entry can be added to this slate, and if not, the honest sentence (the control is never disabled).
 * `many`: the host puts several boards on one slate, so an entry fits beside the boards there (`boards`, how
 * many it holds; 1 when it only says it has one) up to maxBoardsPerSlate. Without it a slate holds one board.
 */
export function catalogFits(id: string, slate: { hasBoard: boolean; many?: boolean; boards?: number }): { ok: true } | { ok: false; reason: string } {
  if (!catalogEntry(id)) return { ok: false, reason: 'That is not in the library.' }
  if (slate.many) {
    const held = slate.boards ?? (slate.hasBoard ? 1 : 0)
    return held >= maxBoardsPerSlate
      ? { ok: false, reason: `This slate holds ${maxBoardsPerSlate} boards, the most for now. Add it on a new slate?` } : { ok: true }
  }
  return slate.hasBoard ? { ok: false, reason: 'This slate already has a board, so this opens on a new slate.' } : { ok: true }
}
