/**
 * native.ts - run a workshop as real notes on a live Slate.
 *
 * attachWorkshop draws a validated workshop model onto a Slate the host already
 * has (pan, zoom, minimap, selection, inline editing and all) and keeps the notes
 * in step with the model. The model stays the one saved source of truth: the notes
 * are its drawing, they are never written into the slate's own document, and the
 * workshop's rules decide where a card may be dropped.
 *
 * Plain JavaScript, no React. The only thing it asks of the engine is the drag
 * policy in core/DragPolicy.ts.
 */

import { v1AssociationToV2, v1NodeToV2, v2NodeToV1 } from '../core/compat'
import type { NodeJSON } from '../core/Serialization'
import { prefersReducedMotion, type DragPolicy, type NodeCapabilities, type WorldPoint } from '../core/DragPolicy'
import {
  businessKind, validateWorkshop, workshopBoardScope, workshopFreeSpot, workshopCandidate, workshopCardAsNote, workshopCardAsNoteRefusal, workshopCardLines, workshopCardLookOf, workshopCardNoteText, workshopDestinations,
  roundedBox, workshopReserve, workshopLaneSpoken, workshopLaneHeld, workshopLaneHeader, workshopLanePlaces, workshopLineRefusal, workshopLinesOf, workshopNewLine, workshopNodeIds, workshopNoteCandidate, workshopRules,
  workshopCardLabelOf, workshopCardNoteWords, workshopKeepsLink, workshopNoteIdOf, workshopKeepsPicture, workshopNoteRefusal, workshopRefusal, workshopRenamedLines, workshopStandInId, workshopTakesLines, workshopTakesNotes, workshopToSlate, workshopWithLine,
  workshopWithoutLine, workshopOverrideCandidate, workshopOverrideLine, workshopLayout, type Workshop, type WorkshopBoardLayout, type WorkshopCard, type WorkshopCardAsNote, type WorkshopCardLook,
  type WorkshopLine, type WorkshopNoteOffer, type WorkshopNoteStyle,
} from './model'
import { applyWorkshopEdits, type WorkshopEdit } from './edits'
import { createBoardLayer } from './boardLayer'
import { createDropCues, type DropTarget } from './dropCues'
import { boardChromeBox, chromeScaleAt, chromeTagScaleAt, createBoardChrome, CHROME_MAX_SCALE } from './boardChrome'
import { ruleControlsLayoutOf } from './laneHeader'
import { mapEditsBetween, mapGripLabel, mapGripNotes, mapGripOf, mapGripSize, mapPathDrop, mapStationAt, paintMap } from './mapPaths'
import { revealRule, writeRules, writtenText } from './learnRules'
import { tallyAnswered } from './tally'
import { axisAnswerCards, type QuizTruth } from './quiz'
import { learnModel } from './learnHooks'

/**
 * What a person changed. A move names the card and its new lane; a rename names the lane or
 * card and its new label. `noteToCard`: an ordinary note became card `cardId` at the foot of
 * `laneId`, or just before card `before` when that is where an undo puts it back (it left the
 * slate's drawing). `asNote` is what the note had that the card does not show (line breaks,
 * shape, size), kept for its way back. `cardToNote`: card `cardId` left the board and is now
 * the ordinary note `noteId` in the drawing. A note's lines stay joined to it either way:
 * `noteToCard.lines` are the note's lines as the drawing had them (a card's lines are the board's,
 * see Workshop.lines); `noteToCard.day` is the plan day the note was let go on, where its task starts. `line`: a person drew or changed a line with a card at one end (`set`), or
 * took one away (`remove`, its id). `via: 'undo'`: the change is this person's undo or redo putting
 * a trade back, not a gesture of their own (a host says nothing about it that a drop would).
 */
export interface WorkshopChangeEvent {
  cardId?: string
  laneId?: string
  /** A ranking (learnBoards.ts): the place the card took in the ranked column, 0 first (move_card index). */
  index?: number
  rename?: { laneId?: string; cardId?: string; label: string }
  noteToCard?: { noteId: string; label: string; look?: WorkshopCardLook; asNote?: WorkshopCardAsNote; before?: string; lines?: WorkshopLine[]; under?: string; day?: number }
  cardToNote?: { noteId: string }
  line?: { set: WorkshopLine; remove?: undefined } | { remove: string; set?: undefined }
  /**
   * A business board's change as edits for applyWorkshopEdits (every drag, handle, key and rename on a
   * launch plan, pipeline or budget): a server applies them to its board as it stands, so two people
   * changing different tasks or deals both keep their change.
   */
  edits?: WorkshopEdit[]
  via?: 'undo'
  /**
   * A person wrote in a card a write rule names (learnRules.ts) while answering: its words, cut to the rule's room. A
   * private answer is the host's to keep for that person alone; the board (`next`) is unchanged.
   */
  write?: { cardId: string; text: string }
  /** A move a rule refused, made anyway once the person confirmed it (confirmOverride): the server marks who and when. */
  override?: true
  /**
   * With `override`: the rule's sentence the person agreed to (what the card's mark keeps). A server that makes the move
   * again on a newer board and would break something else asks the person again instead of saving it.
   */
  reason?: string
}

/** A drop a rule refuses that may be made anyway: what confirmOverride shows the person. */
export interface WorkshopOverrideAsk {
  cardId: string
  laneId: string
  /** The card's and the lane's names. */
  card: string
  lane: string
  /** The rule's sentence: what moving it anyway breaks. */
  reason: string
  /**
   * Where the move takes the card, in words, when it is more than a lane: "to start Thu 17 Dec" (a plan's task in
   * time), "under Activation to 40%" (a nested board). Left out, the move is to `lane`.
   */
  to?: string
}

/** One note a board kit draws: its artwork name (lane-, card-, caption-, column-, handle-, gauge-), box from the origin and look. */
export interface PartPlace {
  name: string
  x: number
  y: number
  width: number
  height: number
  text?: string
  fill?: string
  ink?: string
  line?: string
  lineWidth?: number
  fontSize?: number
  weight?: 'bold'
  /** A picture the note shows (an address a card keeps, workshopKeepsPicture), with the picture's own size. */
  image?: string
  imageOrigWidth?: number
  imageOrigHeight?: number
  /** The note's outline when it is not a plain box (a rounded tile, a speech bubble, a box with rules across it). */
  vectorPath?: string
  borderStyle?: 'solid' | 'dashed' | 'dotted'
  textXAlign?: 'left' | 'center' | 'right'
  textYAlign?: 'top' | 'middle' | 'bottom'
  /** A placed value's marker on an axis (axisMarker): a triangle pointing down, drawn in a box the whole of which takes the pointer. */
  marker?: boolean
}

export type { DropTarget } from './dropCues'

/** What a board layer is told on each redraw. */
export interface BoardLayerState {
  origin: { x: number; y: number }
  layout: WorkshopBoardLayout
  /** A continuous drag held at a bound: the handle and the sentence shown beside it. */
  clamp: { name: string; text: string } | null
  /** The board on show is a preview the rules refuse. */
  refused: boolean
  /** Draw above this element (the last lane column), so the layer sits under every other note. */
  above?: Element | null
  /** A person clicked the arrow from `waitsOn` to `cardId` (launch plan). */
  onUnlink?(cardId: string, waitsOn: string): void
  /** What the canvas shows of the board now, in board coordinates: words the board says are set inside it. */
  view?: { x: number; y: number; width: number; height: number } | null
  /** Say something to a screen reader (the slate's announcer). */
  announce?(text: string): void
  /** The card the person is on: selected, under the pointer, or held by one of its grips (a plan shows that bar's grips). */
  focus?: string | null
  /** The host has put the whole board in focus (setFocused): a kit shows what only a board in focus shows (a plan's span grips, a map's path controls). */
  boardFocused?: boolean
  /** A map's path the person picked outside focus ("from>to"), outlined; the host offers "Change this board". */
  picked?: string | null
  /** A map's grip size in board units: a finger's on screen at the zoom the board is shown at (mapGripSize). */
  gripSize?: number
  /** A person picked a map's path (outside focus). */
  onPick?(key: string): void
  /**
   * What the host released to this person once graded (round 2): the truth a reveal with truth draws (true spots,
   * drift lines). Never from the board: only what the host passes (AttachWorkshopOptions.release, setRelease).
   */
  release?: WorkshopRelease | null
  /** This person's own earlier values (a paired spectrum's shift arrow), by chip id, as the host passes them. */
  earlier?: Record<string, number> | null
  /** A learner answering (AttachWorkshopOptions.answering). */
  answering?: boolean
}

/** What a host releases to one person once their answer is graded: the truth to draw (quiz.ts QuizTruth). */
export interface WorkshopRelease { truth?: QuizTruth }

export interface BoardLayer {
  draw(board: Workshop, preview: Workshop | null, state: BoardLayerState): void
  destroy(): void
}

/** What a handle drag means at a pointer position: the board to show, and why it stops when it is held at a bound. */
/**
 * A drop the rules refuse that may be made anyway (model.ts, "Moving a card anyway"): the one edit that makes it with
 * override true, and where it takes the card in words ("to start Thu 17 Dec", "under Activation to 40%"). The host is
 * asked (confirmOverride) before it is made.
 */
export interface WorkshopOverrideOffer { edit: WorkshopEdit; to?: string }

export interface HandleResult {
  next: Workshop; clampedReason?: string; refusal?: string
  /** A refused grip that may be let go anyway: asked, with the refusal's sentence. */
  override?: WorkshopOverrideOffer
  /** The layout to draw `next` in while the grip is held (a plan's line keeps its day width and the plan grows); left out, the board's own. */
  layout?: WorkshopBoardLayout
}

/**
 * Everything a business board (launch plan, pipeline, budget) adds to the native drawing: where its
 * notes go, its board layer, its Dragology chooser and handles, and its keys. Kits come from
 * slateboxjs/boards (kitFor(kind)), loaded only for a slate that holds one of these boards.
 */
export interface WorkshopBoardKit {
  places(board: Workshop, layout: WorkshopBoardLayout): { parts: PartPlace[]; width: number; height: number }
  /** The parts as slate notes at `origin`, in the host's note style. */
  notes(board: Workshop, layout: WorkshopBoardLayout, origin: { x: number; y: number }, style: WorkshopNoteStyle): NodeJSON[]
  /** The edits that turn one board into another (WorkshopChangeEvent.edits). */
  editsBetween(before: Workshop, after: Workshop): WorkshopEdit[]
  /** What a screen reader calls a handle. */
  label?(board: Workshop, part: string): string | null
  layer(slate: any): BoardLayer
  /** Always used for this kind: the lane under the pointer is never the whole answer. */
  chooser: WorkshopCandidateChooser
  /**
   * Why a drop at this point is refused (an illegal stage, a task that may not wait on that one); null when it is not.
   * `lands`: the chooser still places the card where the rules let it (a plan's bar stops at its line or hops a
   * freeze), and the reason is said beside it; when that place is where the card already is, the drop is refused.
   */
  refusalAt(board: Workshop, cardId: string, grab: { x: number; y: number }, point: { x: number; y: number }, layout: WorkshopBoardLayout): { laneId: string; reason: string; lands?: boolean; override?: WorkshopOverrideOffer } | null
  handleDrag(board: Workshop, handleId: string, grab: { x: number; y: number }, layout: WorkshopBoardLayout): ((point: { x: number; y: number }) => HandleResult) | null
  keyEdit?(board: Workshop, part: string, key: { key: string; shiftKey: boolean }): WorkshopEdit[] | null
  /**
   * Where an edit made anyway takes its card, in words, when it is more than a lane ("to start Thu 17 Dec", "to start
   * work Mon 15 Feb"): the "Move anyway?" dialog's title for a key or a chat move. Left out, the lane.
   */
  overrideWords?(board: Workshop, edit: WorkshopEdit): string | undefined
  /**
   * A key that offers a choice on a focused part (a launch plan's L: what this task waits on). Null when
   * the key means nothing here; a sentence when there is nothing to choose. The key again offers the next
   * choice, Enter makes it, Escape cancels.
   */
  keyChoices?(board: Workshop, part: string, key: string): { said: string; edits: WorkshopEdit[] }[] | string | null
  /** What a screen reader is told a focused card's keys do, after its name. */
  cardKeys?: string
  /** What a screen reader calls one of this board's cards, when its column alone does not say where it is (an axis chip's value). */
  cardName?: (board: Workshop, cardId: string) => string | null
  /** Outline the lanes a held card may go to. Off for a launch plan, where every team takes every task. */
  laneCues: boolean
  /**
   * The drop cues' places for a card in hand (dropCues.ts): where its rules let it go, and where they refuse it and why, in
   * board coordinates (an axis's line and tray, a tree's nodes that may hold it, a sheet's free cells). Null or left out:
   * the board's lanes, when laneCues is on.
   */
  dropTargets?(board: Workshop, cardId: string, layout: WorkshopBoardLayout): DropTarget[] | null
  /** The card a part belongs to (a card, or one of its grips); null for any other part. Left out, only a card's own note. */
  cardOfPart?(board: Workshop, part: string): string | null
  /** A nest board: the card an ordinary note dropped at this point sits under; null for none. */
  noteUnder?(board: Workshop, point: { x: number; y: number }, layout: WorkshopBoardLayout): string | null
  /** A plan: the calendar day (a fraction, from its first day) under this point, where a note dropped there starts; null off the days. */
  noteDay?(board: Workshop, point: { x: number; y: number }, layout: WorkshopBoardLayout): number | null
  /** A grid sheet: the cell (1-based) under this point of a page, where a note dropped there becomes a tile; null off the cells. */
  noteCell?(board: Workshop, point: { x: number; y: number }, layout: WorkshopBoardLayout): { row: number; col: number } | null
}

/**
 * A change the workshop's rules did not allow, with the reason as a sentence (empty when a card
 * that cannot become a note was dropped outside every lane). `noteId` names an ordinary note
 * a lane refused.
 */
export interface WorkshopRefusalEvent {
  cardId?: string
  noteId?: string
  laneId?: string | null
  rename?: { laneId?: string; cardId?: string; label: string }
  reason: string
}

/**
 * The one workshop note that is selected: a card or a lane; or a map's path the person picked (outside focus,
 * where a path is fixed: the host offers "Change this board"). Null when the selection is anything else.
 */
export type WorkshopSelection = { cardId: string } | { laneId: string } | { path: { from: string; to: string } } | null

/**
 * Chooses the board a pointer position means while a card is held. Called once as
 * the drag begins with the board, the card and where on the card it was grabbed;
 * returns a function from a pointer position (in board coordinates: world units
 * from the artwork's origin) to the board that a drop there would produce. Return
 * null to leave the choice to the lane under the pointer.
 */
export type WorkshopCandidateChooser = (board: Workshop, cardId: string, grab: { x: number; y: number }, layout?: WorkshopBoardLayout) =>
  ((point: { x: number; y: number }) => Workshop) | null

export interface AttachWorkshopOptions {
  /**
   * A move, rename or conversion was committed. `next` is validated; the host persists it.
   * For a conversion, return a promise of what the save came to. The conversion shows on this
   * screen at once, but collaborators (and the slate's onSlateChanged) hear of it only once
   * the promise says true; until then the slate holds its drawing saves (Slate.whenHeldSettled).
   * A host that returns no promise has saved it already.
   * - true: it was saved, and is sent to collaborators.
   * - false (or a rejected promise): it was refused. The drawing is put back (the note returns to the canvas, or
   *   leaves it again). The board is put back too, unless the host has drawn a newer one.
   * - 'taken': someone else made this same trade first (they put the note in a lane, or took
   *   the card off the lanes). This person's copy of the note leaves the canvas, nothing is
   *   brought back, and the board is the host's to draw.
   * - anything else (the host went away before it knew): nothing is sent or put back.
   */
  onChange?: (next: Workshop, change: WorkshopChangeEvent) => void | Promise<boolean | 'taken' | void>
  /** A drop or rename was refused. */
  onRefuse?: (refusal: WorkshopRefusalEvent) => void
  /**
   * A drop a rule refuses on a lane board or a map, which the person may make anyway: show them the rule's sentence
   * with "Move anyway" and "Cancel", and answer true (or a promise of true) to move it. The card goes back first, as
   * a refused drop does; confirmed, it moves and is marked with who (overrideBy) and when, and onChange hears it with
   * `override: true`. Left out, a refused drop is only refused. A hard limit (model.ts workshopHardLimit) is never offered.
   */
  confirmOverride?: (ask: WorkshopOverrideAsk) => boolean | Promise<boolean>
  /** The name a card moved anyway is marked with on this screen (the server stamps its own). Left out, "You". */
  overrideBy?: () => string
  /** The board a held or keyboard-staged card would produce, or null when there is none. */
  onPreview?: (candidate: Workshop | null) => void
  /** Draw the same artwork with nothing draggable or editable. */
  readOnly?: boolean
  /**
   * A learner taking a knowledge check (Workshop.quiz): only its answer chips move, and they move on a view-only
   * slate too (the host keeps where they go for that person alone, never on the board). Nothing is renamed, no card
   * becomes a note, no note becomes a card, no line is drawn and no rule control or "move anyway" is offered.
   */
  answering?: boolean
  /**
   * While answering: what this person already wrote in the board's write cards (learnRules.ts), by card id, so a
   * learner who comes back sees their own words. A card with nothing written shows its own label as the invitation.
   */
  written?: Record<string, string>
  /**
   * While answering: what the host released once this person's answer was graded (round 2): `truth` for a reveal
   * with truth (an axis board's true spots and drift lines). The board never holds it. Change it with setRelease.
   */
  release?: WorkshopRelease | null
  /** While answering: this person's own earlier values by chip id (a paired spectrum draws how far they moved). */
  earlier?: Record<string, number> | null
  /** Top-left corner of the artwork in world units. Defaults to the right of what the slate already holds. */
  origin?: { x: number; y: number }
  /** Replace how a pointer position picks among the legal boards (see dragologyCandidates). */
  chooseCandidate?: WorkshopCandidateChooser
  /** Wrap the lanes into rows, for a host too narrow for all of them side by side. Change it later with setLayout. */
  layout?: WorkshopBoardLayout
  /** Draw lanes and cards in the host's note style. What is left out is what an ordinary engine note gets. */
  style?: WorkshopNoteStyle
  /**
   * The selection came to rest on one card or one lane of this workshop, moved from
   * one to another, or left them (null): for a host that talks about what is
   * selected. Also called with null when the workshop is destroyed with one selected.
   */
  onSelect?: (selection: WorkshopSelection) => void
  /** Required for a launch plan, a pipeline or a budget: its kit from slateboxjs/boards. */
  kit?: WorkshopBoardKit
  /**
   * The board's scope on a slate of many boards (1 to 12 lowercase letters and digits): each of its notes
   * is named `<scope>:<name>` (`b2:card-<id>`, see workshopNodeIds.of), so two boards made from one preset
   * never share a name, and a board only ever treats its own notes as its parts. Left out, or `main`, the
   * notes keep the names a slate of one board has always had.
   */
  scope?: string
  /**
   * The boxes (world units) a note this board puts "beside the board" must stay clear of: the other boards
   * on the slate. Asked each time (a card taken to the canvas, a note a lane refuses, a keyboard move off
   * the lanes, a card let go on top of another board); the note goes past them along its row.
   */
  avoid?: () => { x: number; y: number; width: number; height: number }[]
  /**
   * Draw the board as a draft not yet added (a library preview): view-only, its notes see-through
   * (`data-workshop-draft`), inside a dashed frame tagged "Preview · not added yet".
   */
  draft?: boolean
  /**
   * Draw the board as a still picture (a slate's card in a list, a thumbnail): view-only, and its chrome at the
   * board's own size whatever the zoom, as an export shows it, so a card shrinks the title with the board instead of
   * growing it to stay readable as the live canvas does when zoomed out. Not redrawn as the view changes.
   */
  still?: boolean
  /**
   * The most the board's chrome (its title row and legend) grows as the view zooms out (chromeScaleAt): 1 keeps it at
   * the board's own size, as a still's, while the board stays live. For a board that sits among its own slate's notes
   * (a course stop's callout and question stand just above it), where a title grown for an overview of many boards
   * would run under those notes. CHROME_MAX_SCALE unless given; a still's is 1 whatever is given.
   */
  chromeMaxScale?: number
  /**
   * Learn mode: the board as a learner takes it on a course stop (the course player's). Its chrome keeps one plain
   * instruction line (its title, in the host's display face) and leaves out the rule chips an editor reads; a tray with
   * nothing left in it folds to its header, still a place to drop a card back; headers and counters take the era's
   * look (appearance.ts lessonLook) and a kit draws its words a size up. Present mode and ordinary slates leave it out.
   */
  lesson?: boolean
  /**
   * Draw the board's chrome: its title and its rules as a legend above it, badges where the rules act, and the
   * frame of a board in focus or of a draft (boardChrome.ts). Drawn from data, never saved. On unless false.
   */
  chrome?: boolean
  /** A person pressed "Done" on the frame of the board in focus: the host takes it out of focus. */
  onFocusDone?: () => void
  /**
   * Draw the board's rule controls (slateboxjs/workshops/controls, library spec §4.3): the drag primitives of its
   * rulebook on the board itself, as native shapes. 'always' (a builder slate), 'selected' (while the board is in
   * focus, or one of its cards or columns is selected), or 'off' (the default). Never on a view-only board, a draft
   * or a still. The controls' module must have loaded (import('slateboxjs/workshops/controls')); until it has, none
   * are drawn, and setControls draws them once it has.
   */
  controls?: RuleControlsMode
  /** A rule control was changed: its edits (add_rule, set_rule, remove_rule…), to save through the host's own door. True once saved. */
  onRuleEdit?: (edits: WorkshopEdit[], sentence: string) => Promise<boolean> | boolean
}

/** When a board shows its rule controls. */
export type RuleControlsMode = 'off' | 'selected' | 'always'

/** What the controls' module lends a board once it has loaded (slateboxjs/workshops/controls registers it). */
export interface RuleControlsHooks {
  controls: (board: Workshop, layout: { places?: { laneId: string; x: number; y: number; width: number; height: number; row?: number }[]; width: number; height: number }, options: { scale?: number; finger?: boolean }) => unknown[]
  draw: (slate: any, boardId: string, controls: any[], options: { onRuleEdit?: (edits: WorkshopEdit[], sentence: string) => Promise<boolean> | boolean; origin?: { x: number; y: number }; announce?: (text: string) => void }) =>
    { update(controls: any[], origin?: { x: number; y: number }): void; remove(): void }
}
let ruleControlsHooks: RuleControlsHooks | null = null
const ruleControlBoards = new Set<() => void>()
/** The controls' module registers itself as it loads; every board already attached draws its controls. */
export function registerRuleControls(hooks: RuleControlsHooks) {
  ruleControlsHooks = hooks
  for (const paint of ruleControlBoards) paint()
}

export interface AttachedWorkshop {
  /** Redraw from a new model, moving only what changed. A drag in progress is cancelled first. */
  update(next: Workshop): void
  /** Show a proposed model without committing it; null restores the committed one. Cards cannot be moved while a proposal is shown. */
  preview(candidate: Workshop | null): void
  /** Switch between playable and view-only. */
  setReadOnly(readOnly: boolean): void
  /**
   * Show the refusal cue on a lane (outline, reason on its caption, announcement)
   * for a move the host itself had to turn down, such as a save that lost a race.
   */
  refuse(laneId: string, reason: string): void
  /**
   * Arrange the lanes differently (a phone turned on its side, a pane opened beside
   * the canvas). The same notes glide to their new places; a drag in progress is
   * cancelled first.
   */
  setLayout(layout: WorkshopBoardLayout): void
  /**
   * Take a card off the lanes as an ordinary note just beside the board, as a drop on the
   * canvas would (a conversation's "make this a note"). Null when it was done; otherwise the
   * reason it stays a card.
   */
  toCanvas(cardId: string): string | null
  /** Remove the workshop's notes and its policy. Every other note on the slate is left as it was. */
  destroy(): void
  /** The committed model. */
  readonly value: Workshop
  /** Where the artwork's top-left corner is, in world units. */
  readonly origin: { x: number; y: number }
  /** The layout in use. */
  readonly layout: WorkshopBoardLayout
  /** The box the committed board fills in the current layout, in world units (for slate.fitToWidth). */
  readonly bounds: { x: number; y: number; width: number; height: number }
  /**
   * The box the board and its chrome fill (world units): the bounds, grown upward by the title row and legend, and
   * out by the frame while the board is in focus or a draft. What a host fits to, so the title is never cut off.
   */
  readonly frame: { x: number; y: number; width: number; height: number }
  /**
   * The frame as the chrome is drawn at a zoom: zoomed out, the title row and legend grow (chromeScaleAt), so they reach
   * further above the board than `frame` (taken at 100%) says. A host fitting the view at a zoom under 75% fits to this,
   * so the title is not cut off under whatever sits over the canvas's top edge.
   */
  frameAt(zoom: number): { x: number; y: number; width: number; height: number }
  /** Resolves once the artwork for the current model is on the slate. */
  whenDrawn(): Promise<void>
  /**
   * Put the board in focus (true) or take it out (false): the host's "Change this board" is about
   * this board. Every note of the board carries `data-workshop-focused` while it is in focus, through
   * redraws, so a kit can show what only a focused board shows and assistive tools can tell. Focus
   * changes nothing a person can move; it is the host's to give and to take away.
   */
  setFocused(focused: boolean): void
  /** Whether the board is in focus (setFocused). */
  readonly focused: boolean
  /** When the board shows its rule controls (AttachWorkshopOptions.controls). */
  setControls(mode: RuleControlsMode): void
  /**
   * Draw the eye to the board's question: its callout (Workshop.callout) pulses, or its title when it has none. A host
   * calls it when a person tries to go on before answering. Nothing moves under reduced motion; answers whether it drew.
   */
  pulse(): boolean
  /** What this person wrote in the board's write cards (learnRules.ts), by card id. */
  readonly written: Record<string, string>
  /**
   * The host released this person's graded result (round 2): a reveal with truth draws it (an axis board's true spots,
   * drift lines and the class's spread labels); null takes it away. A reveal after the host shows its notes now.
   */
  setRelease(release: WorkshopRelease | null): void
  /**
   * While answering: this person's own earlier values by chip id (a paired spectrum draws how far they moved), as the
   * host learns them after the board was attached (the earlier answer was made on another board); null takes them away.
   */
  setEarlier(earlier: Record<string, number> | null): void
}

type Kind = 'lane' | 'card' | 'caption' | 'column' | 'image' | 'handle' | 'gauge'
/** A change package for collaborators. */
type SlatePackageLike = { type: string; data: Record<string, unknown> }
type Outcome =
  | { kind: 'outside' }
  | { kind: 'home' }
  | { kind: 'refused'; laneId: string; reason: string; near?: boolean; override?: WorkshopOverrideOffer }
  | { kind: 'candidate'; laneId: string; next: Workshop; said?: string }

const ACCEPT = '#1f7a5c', OFFER = '#5b9a85', REFUSE = '#c2410c'
/** The outline of what a host's proposal adds or changes: dashed, in the brand's dark amber, so it reads as not yet kept. */
const PROPOSED = '#a8761b'
/** The everyday names of the slate's shapes (ShapeRegistry), as the app's shape notice uses them. */
const SHAPE_WORDS: Record<string, string> = {
  diamond: 'diamond', rhombus: 'diamond', ellipse: 'oval', oval: 'oval', circle: 'circle', star: 'star', triangle: 'triangle',
  pentagon: 'pentagon', hexagon: 'hexagon', octagon: 'octagon', trapezium: 'trapezium', parallelogram: 'parallelogram',
  rarrow: 'arrow', larrow: 'arrow', arrow: 'arrow', stickynote: 'sticky note',
}
const decoration: Partial<NodeCapabilities> = { canMove: false, canSelect: false }
/** Why a line may not join two boards' cards (a slate of many boards), said to the person who drew it. */
const ACROSS_BOARDS = 'A card\'s line joins notes and cards on its own board.'

/**
 * The boards attached to each slate, so a card let go on another board can be handed to it: that board
 * says first whether it would take the card (as a note dropped there), then takes it once the card has
 * left its own board. Released from one board and adopted by the other, or neither (plan §2.4).
 */
interface BoardHandOff {
  /** What this board would do with `note` dropped at `point`: null when the point is on none of its lanes. */
  verdict(note: any, point: WorldPoint): { laneId: string; laneLabel: string; reason: string | null } | null
  /** Take `note` dropped at `point` (as onFreeDrop); `from` is where it goes back should the save fail. */
  take(note: any, point: WorldPoint, from: WorldPoint): 'taken' | 'refused' | void
  /** Show a refusal on one of its lanes (outline and the reason on its caption), said by the board the card stays on. */
  flash(laneId: string, reason: string): void
}
const boardsOnSlate = new WeakMap<object, Set<BoardHandOff>>()

/** What an artwork name (lane-<id>, card-<id>, ...) draws. */
function partOf(name: string): { kind: Kind; key: string } | null {
  const match = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(name)
  return match ? { kind: match[1] as Kind, key: match[2] } : null
}

/**
 * Draw `workshop` on `slate` as native notes and let people play it.
 *
 * @example
 * const board = attachWorkshop(slate, model, {
 *   onChange: (next, change) => save(next),
 *   onRefuse: ({ reason }) => toast(reason),
 * })
 * board.update(modelFromServer)
 * board.destroy()
 */
export function attachWorkshop(slate: any, workshop: Workshop, options: AttachWorkshopOptions = {}): AttachedWorkshop {
  const scope = workshopBoardScope(options.scope)
  let value = validateWorkshop(workshop)
  const kit = options.kit
  /**
   * A launch plan, pipeline or budget with no kit can be shown, but not played: its lanes and
   * cards are drawn as plain notes, view-only (a host that has not loaded slateboxjs/boards, or
   * a build that predates it, still opens the slate). Playing one needs its kit.
   */
  const kitless = (model: Workshop) => Boolean(businessKind(model)) && !kit
  if (kitless(value) && !options.readOnly && !options.draft && !options.still) throw new Error(`A ${value.kind} board needs its kit: pass kit: kitFor('${value.kind}') from slateboxjs/boards.`)
  // A map has a layer of its own: its paths' hit areas (picked outside focus, removed in focus) and a held grip's words.
  const layer = kit?.layer(slate) ?? (value.lanes[0]?.station ? createBoardLayer(slate, paintMap) : undefined)
  // The board's chrome: its title and legend, badges, and the focus or draft frame (never saved).
  const chrome = options.chrome === false ? null : createBoardChrome(slate)
  /** The chrome's type scale at the zoom the board is shown at, and its frame's tags' (boardChrome.ts). */
  let chromeScale = 1
  let chromeTagScale = 1
  let stopWatchingChromeZoom: (() => void) | null = null
  /** A map's path picked outside focus ("from>to"), until the selection moves on. */
  let picked: string | null = null
  /** The notes that were selected when a path was picked (its pick cleared them). */
  let pickCleared = new Set<string>()
  /** A handle being dragged, and what the pointer last meant. */
  let grip: { name: string; follow: (point: { x: number; y: number }) => HandleResult; last: HandleResult | null } | null = null
  let proposal: Workshop | null = null
  /** What the host asked for; a board without its kit is view-only whatever it asks, and so is a draft. */
  const draft = Boolean(options.draft)
  const still = Boolean(options.still)
  // The most the chrome grows zoomed out: a still's never does; a live board's up to CHROME_MAX_SCALE or its host's cap.
  const asked = Number(options.chromeMaxScale)
  const chromeCap = still ? 1 : Math.min(CHROME_MAX_SCALE, Math.max(1, Number.isFinite(asked) ? asked : CHROME_MAX_SCALE))
  let wantedReadOnly = Boolean(options.readOnly) || draft || still
  const answering = Boolean(options.answering)
  const lesson = Boolean(options.lesson)
  /** An answer chip of the check: the only cards that move while answering. */
  const isChip = (cardId: string) => Boolean(value.quiz?.questions.some(question => question.cards.includes(cardId))) ||
    (value.kind === 'axis' && axisAnswerCards(value).includes(cardId))
  /** What the host released to this person, and their own earlier values. */
  let released: WorkshopRelease | null = options.release ?? null
  let earlier = options.earlier ?? null
  /** A grip of an answer chip (a range's ends) moves while answering. */
  const isChipGrip = (name: string) => answering && Boolean(kit?.cardOfPart) && isChip(kit!.cardOfPart!(value, name) ?? '')
  /** A card this person writes in while answering (a write rule's): the only text they can edit. */
  const isWritten = (cardId: string) => answering && writeRules(value).has(cardId)
  /** What this person wrote in the board's write cards, by card id (kept here, never on the board). */
  const written = new Map<string, string>(Object.entries(options.written ?? {}).filter(([, text]) => typeof text === 'string').map(([id, text]) => [id, String(text)]))
  let readOnly = wantedReadOnly || kitless(value)
  let destroyed = false
  const owned = new Map<string, any>()
  const drawn = new Map<string, Record<string, any>>()
  const links = new Map<string, { parentId: string; childId: string; parent: any; child: any }>()
  /**
   * The slate's own document may already hold a note called lane-<id> or card-<id>.
   * That note stays the document's; the workshop draws its own under another id.
   * `standIn` maps an artwork name to the id its note was given, `drawnAs` back again.
   */
  const standIn = new Map<string, string>()
  const drawnAs = new Map<string, string>()
  let held: { cardId: string; evaluate: ((point: { x: number; y: number }) => Workshop) | null; grab?: { x: number; y: number }; outcome: Outcome } | null = null
  /** A keyboard move on show: to a lane, or (laneId null) off the lanes to the canvas on one side. */
  let staged: { cardId: string; laneId: string | null; side?: -1 | 1; spot?: { x: number; y: number }; next: Workshop } | null = null
  /** The lane a key just offered as "Move anyway" for a card: the next press the same way passes over it. */
  let keyAsked: { cardId: string; laneId: string } | null = null
  // A choice offered by a key on a focused part (keyChoices): the part, the key, the choices and the one on show.
  let picking: { node: string; key: string; choices: { said: string; edits: WorkshopEdit[]; next: Workshop; done: string }[]; at: number } | null = null
  /** An ordinary note being dragged over the board, and what a drop where it is would do. */
  let hovering: { noteId: string; laneId: string | null; refusal: string | null; open: string[] } | null = null
  /** A card whose note was given another id than the card's (the board or the slate had it already): note id → card id. */
  const pairs = new Map<string, string>()
  /** The names this person gave cards here, by card id: an undo or redo puts back only these. */
  const namedHere = new Map<string, string>()
  /** Cards made from notes, by note id: where the note was, so the new card comes from there. */
  const arrivals = new Map<string, { x: number; y: number }>()
  let flash: { laneId: string; reason: string; timer: ReturnType<typeof setTimeout> } | null = null
  /** A handle whose drop was refused: its sentence stays beside it for a while, in the refuse colour. */
  let gripRefusal: { name: string; reason: string; timer: ReturnType<typeof setTimeout> } | null = null
  function showGripRefusal(name: string, reason: string) {
    if (gripRefusal) clearTimeout(gripRefusal.timer)
    gripRefusal = { name, reason, timer: setTimeout(() => { gripRefusal = null; if (!destroyed) draw(proposal ?? value) }, 3000) }
  }
  let pending: Promise<void> = Promise.resolve()
  let wanted: { model: Workshop; skip?: string; grip?: string; animate: boolean } | null = null
  let layout: WorkshopBoardLayout = layoutOf(options.layout, lesson)
  /** The layout the board on show is drawn in: the board's own, or a held grip's (a plan growing under a dragged line). */
  let drawnLayout: WorkshopBoardLayout = layout
  const style: WorkshopNoteStyle = { ...options.style, ...(lesson && { lesson: true }) }
  /** What each lane's column says of a drop while a card is held or staged (see the data-workshop-drop attribute). */
  let drops = new Map<string, 'open' | 'over' | 'refused' | 'closed'>()
  // The notes a shown proposal adds or changes (drawn dashed, and tagged for assistive tools and tests).
  let proposed = new Set<string>()
  /** What onSelect was last told, as a string to compare. */
  let told: string | null = null
  /** The host has put this board in focus (setFocused). */
  let focused = false
  /** When the rule controls show, and their layer while they do. */
  let controlsMode: RuleControlsMode = options.controls ?? 'off'
  let controlsLayer: ReturnType<RuleControlsHooks['draw']> | null = null
  /** Where the chrome last drew the board: its columns and size (what the controls are placed by). */
  let controlsAt: { places?: { laneId: string; x: number; y: number; width: number; height: number; row?: number }[]; width: number; height: number } | null = null
  const paintControlsSoon = () => paintControls()
  ruleControlBoards.add(paintControlsSoon)
  /** A map's grip size, a finger's at the zoom it is shown at; kept while the map is in focus (watchGripZoom). */
  let gripSize = mapGripSize(1)
  let stopWatchingZoom: (() => void) | null = null
  /** A press on a lane's caption or column that may be a tap: it selects that lane when it ends where it began. */
  let tapping: { pointerId: number; laneId: string; x: number; y: number } | null = null
  let tapTimer: ReturnType<typeof setTimeout> | null = null
  /** A selected note is being redrawn after undo, redo or a load; its selection is about to come back. */
  let reselecting = false
  /**
   * The board's lines as they are drawn, by line id: the card note that holds the connector (a
   * line is always held by a card, so it is never saved with the drawing), the note at its other
   * end (null for a free end, on no note), and what was drawn, to compare.
   */
  const drawnLines = new Map<string, { holder: any; other: any; swapped: boolean; key: string }>()
  // An impossible layout is refused before anything is drawn.
  geometry(value)

  const origin = options.origin ? { x: options.origin.x, y: options.origin.y } : besideExistingContent(slate)

  /** A board of many on one slate names its notes in its scope (`b2:card-<id>`); the first board has no prefix. */
  const prefix = scope ? scope + ':' : ''
  /**
   * The artwork name a note of this workshop draws: its id, unless it had to take another, without the
   * board's scope. Null for an id that is not in this board's scope (another board's note).
   */
  const nameOf = (id: string): string | null => drawnAs.get(id) ?? (!prefix ? id : id.startsWith(prefix) ? id.slice(prefix.length) : null)
  // A column goes behind everything, except a 2 by 2's quadrants: they sit on their square, drawn after it (so its look shows).
  const behind = (id: string) => kindOf(id)?.kind === 'column' && !/^column-q-/.test(nameOf(id) ?? '')
  const kindOf = (id: string) => {
    const name = nameOf(id)
    return name === null ? null : partOf(name)
  }
  /** The id of the note that draws `name`: the name (in the board's scope) wherever the slate's document leaves it free. */
  function noteId(name: string): string {
    const given = standIn.get(name)
    if (given) return given
    const own = prefix + name
    // Ours already, under its own name, or nobody's yet.
    if ((owned.has(own) && !drawnAs.has(own)) || !slate.nodes.one?.(own)) return own
    const id = workshopStandInId(own, candidate => Boolean(slate.nodes.one?.(candidate)) || drawnAs.has(candidate))
    standIn.set(name, id)
    drawnAs.set(id, name)
    console.warn(`WORKSHOP: the slate already has a note named "${own}". It stays the slate's own; the workshop draws its note as "${id}".`)
    return id
  }
  /** Where a note put just beside the board goes: there, or along its row past the other boards (options.avoid). */
  function besideSpot(spot: { x: number; y: number; width: number; height: number }, side: 1 | -1 = 1) {
    let avoid: { x: number; y: number; width: number; height: number }[] = []
    try {
      avoid = options.avoid?.() ?? []
    } catch (error) {
      console.warn('WORKSHOP: avoid threw; the note goes just beside the board', error)
    }
    return avoid.length ? workshopFreeSpot(spot, avoid, side) : { x: spot.x, y: spot.y }
  }
  /**
   * A held grip's layout: a plan that grows under the pointer (layout.dayWidth) stops short of the next board
   * on its row (options.avoid), so boards never grow into each other.
   */
  function heldLayout(held: WorkshopBoardLayout | undefined): WorkshopBoardLayout | undefined {
    if (!held?.dayWidth) return held
    let avoid: { x: number; y: number; width: number; height: number }[] = []
    try {
      avoid = options.avoid?.() ?? []
    } catch (error) {
      console.warn('WORKSHOP: avoid threw; the plan grows as it is held', error)
    }
    // The board as it is when nothing is held (the held drawing is the one that grows).
    const { width, height } = kit ? kit.places(value, layout) : geometry(value)
    let room = Infinity
    for (const other of avoid) {
      if (![other.x, other.y, other.width, other.height].every(Number.isFinite)) continue
      if (other.x >= origin.x + width && other.y < origin.y + height && other.y + other.height > origin.y) room = Math.min(room, other.x - 32 - origin.x)
    }
    return Number.isFinite(room) ? { ...held, maxWidth: room } : held
  }
  /** Whether a note's box lies on one of the other boards (options.avoid). */
  function otherBoardUnder(box: { x: number; y: number; width: number; height: number }) {
    let avoid: { x: number; y: number; width: number; height: number }[] = []
    try {
      avoid = options.avoid?.() ?? []
    } catch (error) {
      console.warn('WORKSHOP: avoid threw; the note stays where it was let go', error)
    }
    return avoid.some(other => [other.x, other.y, other.width, other.height].every(Number.isFinite) &&
      box.x < other.x + other.width && box.x + box.width > other.x && box.y < other.y + other.height && box.y + box.height > other.y)
  }

  /**
   * The other board whose lane is under `point`, and whether it would take `cardId` as a note dropped
   * there (reason null) or why not. Null when no other board's lane is there.
   */
  function handOffAt(cardId: string, point: WorldPoint) {
    const others = [...(boardsOnSlate.get(slate) ?? [])].filter(board => board !== handOff)
    if (!others.length) return null
    const { id, note } = noteOfCard(cardId, point)
    const probe = { id, options: note }
    // Its lines to this board's cards would then join two boards.
    const toCards = workshopLinesOf(value, cardId).some(line => value.cards.some(item => item.id !== cardId && (item.id === line.parentId || item.id === line.childId)))
    for (const board of others) {
      let verdict: ReturnType<BoardHandOff['verdict']> = null
      try {
        verdict = board.verdict(probe, point)
      } catch (error) {
        console.warn('WORKSHOP: another board could not say whether it takes the card', error)
      }
      if (verdict) return { board, ...verdict, reason: toCards ? ACROSS_BOARDS : verdict.reason }
    }
    return null
  }

  /**
   * Released from this board, then adopted by `board` once the release is saved (or at once with no host
   * that saves): a release the host refuses puts the card back here and the other board never takes it.
   * Should that board turn it down by then, the note waits just past the boards.
   */
  function handTo(board: BoardHandOff, cardId: string, at: { x: number; y: number; width: number; height: number }, point: WorldPoint) {
    const { added, answer } = release(cardId, at, '', true)
    const back = besideSpot(at)
    const give = () => {
      if (!added || slate.nodes.one(added.id) !== added) return
      let verdict: 'taken' | 'refused' | void = undefined
      try {
        verdict = board.take(added, point, back)
      } catch (error) {
        console.warn('WORKSHOP: another board could not take the card', error)
      }
      if (verdict === 'taken') return
      const x = Math.round(back.x), y = Math.round(back.y)
      added.position?.(x, y, () => slate.updateSelectionResizeRotate?.(), undefined, prefersReducedMotion() ? 0 : 180)
      slate.broadcast?.('onNodesMove', { nodeOptions: [v2NodeToV1({ ...added.options, x, y })] })
    }
    if (!answer || typeof (answer as any).then !== 'function') give()
    else (answer as Promise<unknown>).then(result => { if (result === true && !destroyed) give() }, () => {})
  }


  // ─── Drop cues and tap-to-place ──────────────────────────────────
  // A card in hand (held by a drag, staged from the keys, or picked by a tap or the keyboard's focus) lights every place
  // its rules let it go, dims the places they refuse, and shows a ghost where it would land (dropCues.ts). A card picked
  // by a tap goes where the next tap on a lit place puts it, by the same judgement a drop gets (decide, then onEnd);
  // a second tap on it, or Escape, puts it down again.
  const cues = createDropCues(slate)
  /** The card picked by a tap ('tap') or the keyboard's focus ('key'), waiting for where it goes. */
  let armed: { cardId: string; via: 'tap' | 'key'; grab: { x: number; y: number }; evaluate: ((point: { x: number; y: number }) => Workshop) | null } | null = null
  /** Where a picked card would go from the pointer over the board now (a mouse hovering): its outcome, from `point`. */
  let aim: { point: WorldPoint; outcome: Outcome } | null = null
  /** A press that may be a tap: where, on which of this board's cards (if any), and which card was picked when it began. */
  let press: { pointerId: number; x: number; y: number; world: WorldPoint | null; card: string | null; part: boolean; armed: string | null; via: 'tap' | 'key' | null } | null = null
  /** The targets worked out for one card on one board (the rules' answers do not change while it waits). */
  let targetsFor: { cardId: string; board: Workshop; layout: WorkshopBoardLayout; targets: DropTarget[] } | null = null

  /** Whether this person may move the card now (as a drag of it would be let start). */
  function movable(cardId: string) {
    const card = value.cards.find(item => item.id === cardId)
    if (!card || destroyed || readOnly || proposal || (answering && !isChip(cardId)) || (answering && isWritten(cardId))) return false
    return answering || !viewer()
  }

  function arm(cardId: string, via: 'tap' | 'key') {
    if (!movable(cardId)) return
    const node = owned.get(noteId(workshopNodeIds.card(cardId)))
    const o = node?.options ?? {}
    const grab = { x: (o.width ?? 0) / 2, y: (o.height ?? 0) / 2 }
    let evaluate: ((point: { x: number; y: number }) => Workshop) | null = null
    try {
      evaluate = (kit?.chooser ?? options.chooseCandidate)?.(value, cardId, grab, layout) ?? null
    } catch (error) {
      console.warn('WORKSHOP: chooseCandidate threw; using the lane under the pointer', error)
    }
    const again = armed?.cardId === cardId
    armed = { cardId, via, grab, evaluate }
    aim = null
    paintCues()
    if (via === 'tap' && !again) {
      const card = value.cards.find(item => item.id === cardId)!
      slate.announce?.(`${cardName(card)} picked up. Tap a lit place to move it there; tap it again or press Escape to put it down.`)
    }
  }

  function disarm(say = false) {
    if (!armed) return
    const card = value.cards.find(item => item.id === armed!.cardId)
    armed = null
    aim = null
    paintCues()
    if (say && card) slate.announce?.(`${cardName(card)} put down. It stays where it was.`)
  }

  /** The places a card may go and may not: the kit's, else the lanes'. */
  function cueTargets(cardId: string): DropTarget[] {
    if (targetsFor && targetsFor.cardId === cardId && targetsFor.board === value && targetsFor.layout === drawnLayout) return targetsFor.targets
    let targets: DropTarget[] | null = null
    try {
      targets = kit?.dropTargets?.(value, cardId, drawnLayout) ?? null
    } catch (error) {
      console.warn('WORKSHOP: the board kit could not say where the card may go', error)
    }
    if (!targets) targets = !kit || kit.laneCues ? laneTargets(cardId) : []
    targetsFor = { cardId, board: value, layout: drawnLayout, targets }
    return targets
  }

  /** Each lane a card may go to (and, in a ranking, its own lane, where it takes another place), and each that refuses it. */
  function laneTargets(cardId: string): DropTarget[] {
    const card = value.cards.find(item => item.id === cardId)
    if (!card) return []
    const open = new Set(workshopDestinations(value, cardId).map(lane => lane.id))
    // A kit's columns as it places them; a board of lanes (a map's stations too) as its columns are drawn.
    const boxes = kit ? kit.places(value, drawnLayout).parts.filter(part => part.name.startsWith('column-')).map(part => ({ laneId: part.name.slice(7), x: part.x, y: part.y, width: part.width, height: part.height }))
      : value.lanes.flatMap(lane => {
        const o = owned.get(noteId(workshopNodeIds.column(lane.id)))?.options
        return o ? [{ laneId: lane.id, x: (o.x ?? 0) - origin.x, y: (o.y ?? 0) - origin.y, width: o.width ?? 0, height: o.height ?? 0 }] : []
      })
    const out: DropTarget[] = []
    for (const lane of value.lanes) {
      const home = lane.id === card.laneId
      if (home && value.rank?.lane !== lane.id) continue
      const box = boxes.find(item => item.laneId === lane.id)
      if (!box) continue
      const ok = home || open.has(lane.id)
      out.push({ name: workshopNodeIds.column(lane.id), x: box.x, y: box.y, width: box.width, height: box.height, open: ok,
        ...(!ok && { reason: workshopRefusal(value, cardId, lane.id) ?? 'That move is not available.' }) })
    }
    return out
  }

  /** The target under a world point (the last one listed that holds it: a node of a tree over its board). */
  function targetAt(targets: DropTarget[], point: WorldPoint) {
    const at = local(point)
    let found: DropTarget | null = null
    for (const target of targets) {
      const pad = target.ring ? 5 : 0
      if (at.x >= target.x - pad && at.x <= target.x + target.width + pad && at.y >= target.y - pad && at.y <= target.y + target.height + pad) found = target
    }
    return found
  }

  /** Draw the cues for the card in hand now, or take them away. */
  function paintCues() {
    if (destroyed) return
    if (armed && !movable(armed.cardId)) { armed = null; aim = null }
    const cardId = held?.cardId ?? staged?.cardId ?? armed?.cardId ?? null
    if (!cardId || grip || picking) { cues.clear(); return }
    const targets = cueTargets(cardId)
    const outcome = held ? held.outcome : staged ? (staged.laneId ? { kind: 'candidate' as const, laneId: staged.laneId, next: staged.next } : null) : aim?.outcome ?? null
    const point = held ? lastHeldPoint : aim?.point ?? null
    const under = point ? targetAt(targets, point) : staged?.laneId ? targets.find(target => target.name === workshopNodeIds.column(staged!.laneId!)) ?? null : null
    let over = under?.name ?? null
    if (outcome?.kind === 'candidate' && !under) over = targets.find(target => target.name === workshopNodeIds.column(outcome.laneId))?.name ?? null
    // A kit's own refusal under the pointer (a rule of what sits under what), said where the pointer is.
    const said = point && local(point)
    const scale = chromeScaleAt(zoomNow())
    const refusal = outcome?.kind === 'refused' && said && (!under || under.open) ? { text: outcome.reason, x: said.x, y: said.y - 28 * scale } : null
    let ghost: { x: number; y: number; width: number; height: number; path?: string; text?: string } | null = null
    if (outcome?.kind === 'candidate') {
      const note = notesOf(outcome.next).find(item => item.options.id === workshopNodeIds.card(cardId))?.options
      if (note) {
        ghost = { x: Number(note.xPos) - origin.x, y: Number(note.yPos) - origin.y, width: Number(note.width), height: Number(note.height) }
        // A marker shows its outline, and (when the card is not on its way there under the pointer, which reads it itself)
        // the value it would read.
        if (note.hitBox) Object.assign(ghost, { path: note.vectorPath as string, ...(!held && { text: String(note.text ?? '').split('\n').pop() }) })
      }
    }
    const above = value.lanes.map(lane => owned.get(noteId(workshopNodeIds.column(lane.id)))?.svgGroup?.node as Element | undefined)
      .reduce<Element | null>((top, node) => !node ? top : !top || top.compareDocumentPosition(node) & 4 ? node : top, null)
    // A card picked but not moving is ringed where it sits, so it is plain which card goes.
    const stillId = !held && !staged && armed ? noteId(workshopNodeIds.card(armed.cardId)) : null
    const still = stillId ? owned.get(stillId)?.options : null
    const shape = stillId ? drawn.get(stillId) : null
    const picked = still ? { x: (still.x ?? 0) - origin.x, y: (still.y ?? 0) - origin.y, width: still.width ?? 0, height: still.height ?? 0,
      ...(shape?.hitBox && shape.vectorPath && { path: String(shape.vectorPath) }) } : null
    cues.draw({ origin, targets, over, refusal, ghost, palette: value.appearance?.palette, above, picked, scale })
  }
  /** Where the pointer last was during a drag of a card (for the cues: which place is under it). */
  let lastHeldPoint: WorldPoint | null = null

  /** Put a picked card where a tap at `point` lets it go: the judgement a drop there gets. False when the tap was off its board. */
  function placeAt(cardId: string, point: WorldPoint): boolean {
    const node = owned.get(noteId(workshopNodeIds.card(cardId)))
    if (!node || !armed || !movable(cardId)) { disarm(); return false }
    const { grab, evaluate } = armed
    held = { cardId, evaluate, grab, outcome: { kind: 'home' } }
    const outcome = decide(cardId, point, evaluate)
    if (outcome.kind === 'outside' || outcome.kind === 'home') { held = null; disarm(); return false }
    armed = null
    aim = null
    try {
      policy.onEnd(node, point, { clientX: 0, clientY: 0, pointerType: 'mouse' })
    } finally {
      held = null
    }
    // The card goes to where the board now draws it (or stays, refused): it was never under the pointer.
    draw(value)
    return true
  }

  // A mouse over the board while a card is picked: the place under it is lit, with the ghost or the reason.
  let aimFrame = 0
  const onAim = (event: PointerEvent) => {
    if (!armed || held || grip || event.buttons || event.pointerType === 'touch' || typeof slate.clientToWorld !== 'function') return
    const client = { x: event.clientX, y: event.clientY }
    if (aimFrame) return
    aimFrame = requestAnimationFrame(() => {
      aimFrame = 0
      if (!armed || held || destroyed) return
      const point = slate.clientToWorld(client)
      if (aim && Math.hypot(aim.point.x - point.x, aim.point.y - point.y) < 3) return
      const outcome = decideAimed(armed.cardId, point)
      if (aim && sameOutcome(aim.outcome, outcome) && targetAt(cueTargets(armed.cardId), aim.point) === targetAt(cueTargets(armed.cardId), point)) { aim.point = point; return }
      aim = { point, outcome }
      paintCues()
    })
  }
  /** What a tap at `point` would do with the picked card. */
  function decideAimed(cardId: string, point: WorldPoint): Outcome {
    const was = held
    held = { cardId, evaluate: armed!.evaluate, grab: armed!.grab, outcome: { kind: 'home' } }
    try { return decide(cardId, point, armed!.evaluate) } finally { held = was }
  }
  const onFocusIn = (event: FocusEvent) => {
    const id = (event.target as Element | null)?.closest?.('[data-node-id]')?.getAttribute('data-node-id')
    const part = id && owned.has(id) ? kindOf(id) : null
    if (part?.kind === 'card' && (!armed || armed.cardId !== part.key) && !held) arm(part.key, 'key')
  }
  const onFocusOut = (event: FocusEvent) => {
    if (armed?.via !== 'key') return
    const next = (event.relatedTarget as Element | null)?.closest?.('[data-node-id]')?.getAttribute('data-node-id')
    if (next && owned.has(next) && kindOf(next)?.kind === 'card') return
    disarm()
  }
  // Escape puts a card picked by a tap down (a keyed move's Escape is the card's own, onKeyDown). Only on the slate (or
  // the page, a learner's view-only slate gives the card no focus): a dialog's Escape is the dialog's.
  let escapeTaken: KeyboardEvent | null = null
  const onEscape = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || armed?.via !== 'tap' || staged || held || escapeTaken === event) return
    const target = event.target as Node | null
    const body = slate.element?.ownerDocument?.body
    if (target && target !== body && target !== body?.parentNode && !slate.element?.contains?.(target)) return
    disarm(true)
  }
  slate.element?.addEventListener?.('pointermove', onAim)
  slate.element?.addEventListener?.('focusin', onFocusIn)
  slate.element?.addEventListener?.('focusout', onFocusOut)
  slate.element?.ownerDocument?.addEventListener?.('keydown', onEscape)

  const policy: DragPolicy = {
    governs(node: any) {
      if (owned.get(node.id) !== node) return null
      const kind = kindOf(node.id)?.kind
      // A card is a note: lines are drawn to and from it as to any note, on a board that trades notes and cards.
      // A card this person writes in is edited in place, on a view-only slate too (viewOnlyEdit), and never moves.
      if (kind === 'card' && answering && isWritten(kindOf(node.id)!.key)) return { canMove: false, canEditText: !readOnly && !proposal, canConnect: false, viewOnlyEdit: true }
      if (kind === 'card' && answering) return { canMove: !readOnly && isChip(kindOf(node.id)!.key), canEditText: false, canConnect: false, viewOnlyMove: true }
      if (kind === 'card') return { canMove: !readOnly, canEditText: !readOnly && !proposal && value.kind !== 'release-plan', canConnect: acceptsLines() }
      if (kind === 'lane') return { canMove: false, canEditText: !readOnly && !proposal && !answering }
      // A grip pulled sideways (a plan's edge, launch day, a budget's divider on a laptop) says so under the pointer.
      // On a phone a board is laid out to the screen's width, so a grip never needs to pan the canvas: a finger that
      // stops near the edge would otherwise keep the grip going (a plan's bar losing days it was not dragged).
      if (kind === 'handle' && answering) return isChipGrip(nameOf(node.id)!) ? { canMove: !readOnly && !proposal, canEditText: false, canConnect: false, viewOnlyMove: true, cursor: 'ew-resize', edgePan: false } : decoration
      if (kind === 'handle') return { canMove: !readOnly && !proposal && !answering, canEditText: false, ...(!layout.narrow && { cursor: kit ? 'ew-resize' : 'grab' }), ...(layout.narrow && { edgePan: false }) }
      return decoration
    },
    onStart(node: any, point) {
      const part = kindOf(node.id)!
      const grab = { x: point.x - (node.options.x ?? 0), y: point.y - (node.options.y ?? 0) }
      if (part.kind === 'handle') {
        const follow = readOnly || proposal ? null : kit ? kit.handleDrag(value, nameOf(node.id)!, grab, layout) : mapGripDrag(nameOf(node.id)!)
        if (!follow) return false
        endFlash()
        clearStaged()
        if (gripRefusal) { clearTimeout(gripRefusal.timer); gripRefusal = null }
        grip = { name: nameOf(node.id)!, follow, last: null }
        return true
      }
      const cardId = part.key
      if (readOnly || proposal || !value.cards.some(card => card.id === cardId) || (answering && !isChip(cardId))) return false
      endFlash()
      clearStaged()
      let evaluate: ((point: { x: number; y: number }) => Workshop) | null = null
      try {
        evaluate = (kit?.chooser ?? options.chooseCandidate)?.(value, cardId, grab, layout) ?? null
      } catch (error) {
        console.warn('WORKSHOP: chooseCandidate threw; using the lane under the pointer', error)
      }
      // A drag takes over from a pick: the cues follow the card in hand.
      armed = null
      aim = null
      lastHeldPoint = point
      held = { cardId, evaluate, grab, outcome: { kind: 'home' } }
      draw(value, { skip: cardId })
      return true
    },
    onMove(_node, point) {
      if (grip) {
        grip.last = grip.follow(local(point))
        draw(grip.last.next, { grip: grip.name, layout: heldLayout(grip.last.layout) })
        tell(options.onPreview, grip.last.next === value ? null : grip.last.next)
        return
      }
      if (!held) return
      const was = lastHeldPoint
      lastHeldPoint = point
      const outcome = decide(held.cardId, point, held.evaluate)
      if (sameOutcome(outcome, held.outcome)) {
        // The same outcome, but the pointer passed onto another of the places the cues mark: they follow it.
        if (was && held && targetAt(cueTargets(held.cardId), was) !== targetAt(cueTargets(held.cardId), point)) paintCues()
        return
      }
      held.outcome = outcome
      const candidate = outcome.kind === 'candidate' ? outcome.next : null
      draw(candidate ?? value, { skip: held.cardId })
      tell(options.onPreview, candidate)
    },
    onEnd(node: any, point) {
      if (grip) {
        const { follow, name } = grip
        const result = follow(local(point))
        grip = null
        tell(options.onPreview, null)
        if (result.refusal) {
          // Said on screen as well as aloud: the sentence stays beside the handle, which goes back.
          showGripRefusal(name, result.refusal)
          draw(value)
          slate.announce?.(result.refusal)
          tell(options.onRefuse, { laneId: null, reason: result.refusal })
          // A task's edge let go past a rule: asked whether to set it there anyway.
          const task = result.override && cardOfEdit(result.override.edit)
          if (task) askOverride(task, value.cards.find(item => item.id === task)?.laneId ?? '', result.refusal, result.override)
        } else if (!commitKit(result.next, {})) draw(value)
        const slot = slotOf(value, nameOf(node.id)!)
        return slot ? { accept: true, settle: slot } : { accept: false }
      }
      if (!held) return { accept: false }
      const { cardId, evaluate } = held
      const outcome = decide(cardId, point, evaluate)
      const card = value.cards.find(item => item.id === cardId)!
      held = null
      lastHeldPoint = null
      tell(options.onPreview, null)
      if (outcome.kind === 'candidate' && kit) {
        if (!commitKit(outcome.next, { cardId, laneId: outcome.laneId }, cardId)) { draw(value, { skip: cardId }); return { accept: false } }
        // Landed where the rules let it: the rule that stopped it says why, beside it.
        if (outcome.said) { showGripRefusal('card-' + cardId, outcome.said); slate.announce?.(outcome.said) }
        const slot = slotOf(value, nameOf(node.id)!)
        return slot ? { accept: true, settle: slot } : { accept: true }
      }
      if (outcome.kind === 'candidate') {
        value = outcome.next
        draw(value, { skip: cardId })
        const lane = value.lanes.find(item => item.id === outcome.laneId)!
        slate.announce?.(`${cardName(card)} moved to ${lane.label}. ${workshopLaneSpoken(value, lane.id)}.`)
        // A ranking: the place it took (move_card index).
        const index = value.rank?.lane === outcome.laneId ? { index: learnModel().rankOrder(value).indexOf(cardId) } : {}
        tell(options.onChange, saved(value), { cardId, laneId: outcome.laneId, ...index })
        const slot = slotOf(value, nameOf(node.id)!)
        return slot ? { accept: true, settle: slot } : { accept: true }
      }
      if (outcome.kind === 'refused') {
        // Said where it was going: a plan's bar slid in time or a card nested under another stays in its lane, so the
        // words are the kit's ("to start Tue 1 Dec"), never "to Engineering".
        const words = outcome.override ? outcome.override.to ?? kit?.overrideWords?.(value, outcome.override.edit) : undefined
        refuse(cardName(card), { cardId, laneId: outcome.laneId, reason: outcome.reason }, words ?? (kit && outcome.laneId === card.laneId ? 'there' : undefined))
        // A refused drop is never silent: once the card has glided back (180 ms), it shakes (core/effects: nothing when
        // motion is reduced, nor on a slate without effect()), and the lane says the rule's sentence.
        const shaken = node?.id
        if (shaken) setTimeout(() => { if (!destroyed) slate.effect?.(shaken, 'shake') }, 200)
        // A plan's bar that could go nowhere its rules let it: the rule says why beside the bar.
        if (outcome.near) showGripRefusal('card-' + cardId, outcome.reason)
        // A rule the person may break once they say so: asked, with the rule's sentence. A board kit says which edit
        // makes it anyway (a deal to a stage, a task in time, a card under another); a lane board's drop is the lane.
        if (kit) { if (outcome.override) askOverride(cardId, outcome.laneId, outcome.reason, outcome.override) }
        else if (!outcome.near) askOverride(cardId, outcome.laneId, outcome.reason)
      } else if (outcome.kind === 'outside' && workshopTakesNotes(value) && !viewer() && !answering) {
        // Off the lanes, on the canvas: the card becomes an ordinary note there, or says why it may not.
        const reason = workshopCardAsNoteRefusal(value, cardId)
        if (!reason) {
          const at = { x: node.options.x ?? 0, y: node.options.y ?? 0, width: node.options.width ?? 228, height: node.options.height ?? 76 }
          // Let go on another board's lane: released from this board and adopted by that one, or neither.
          const handOff = handOffAt(cardId, point)
          if (handOff?.reason) {
            draw(value, { skip: cardId })
            handOff.board.flash(handOff.laneId, handOff.reason)
            slate.announce?.(`${cardName(card)} can't go in ${handOff.laneLabel}. ${handOff.reason} It stays where it was.`)
            tell(options.onRefuse, { cardId, laneId: null, reason: handOff.reason })
            return { accept: false }
          }
          if (handOff) {
            handTo(handOff.board, cardId, at, point)
            return { accept: true }
          }
          // Let go on another board but on none of its lanes: the note may not lie on that board, which
          // would not take it. It goes past the boards along its row, and says why.
          const onBoard = otherBoardUnder(at)
          release(cardId, onBoard ? besideSpot(at) : at, onBoard ? ' It was let go on another board, so it waits just past that board.' : '')
          return { accept: true }
        }
        draw(value, { skip: cardId })
        slate.announce?.(reason)
        tell(options.onRefuse, { cardId, laneId: null, reason })
      } else {
        draw(value, { skip: cardId })
        if (outcome.kind === 'outside') {
          slate.announce?.(`${cardName(card)} was not dropped on a lane. It stays where it was.`)
          tell(options.onRefuse, { cardId, laneId: null, reason: '' })
        }
      }
      return { accept: false }
    },
    onCancel(node: any) {
      if (grip) {
        grip = null
        tell(options.onPreview, null)
        draw(value)
        return
      }
      const card = held && value.cards.find(item => item.id === held!.cardId)
      held = null
      tell(options.onPreview, null)
      draw(value, { skip: kindOf(node.id)?.key })
      if (card) slate.announce?.(`Move cancelled. ${cardName(card)} stays where it was.`)
    },
    placeholderOf(node: any) {
      // An unwritten write card shows its label only as the invitation to write: typing replaces it.
      const target = kindOf(node.id)
      if (target?.kind !== 'card' || !isWritten(target.key) || written.get(target.key)) return null
      return cardShownText(target.key, true) || null
    },
    onTextCommit(node: any, text, previous) {
      const target = kindOf(node.id)
      // A learner's own words in a write card: kept here and handed to the host, never written to the board.
      if (target?.kind === 'card' && isWritten(target.key)) {
        if (readOnly || proposal) return false
        const rule = writeRules(value).get(target.key)!
        const words = writtenText(rule, text === cardShownText(target.key, true) ? '' : text)
        const had = written.get(target.key) ?? ''
        if (words === had) { draw(value); return false }
        if (words) written.set(target.key, words)
        else written.delete(target.key)
        slate.announce?.(words ? (rule.private ? 'Your answer is kept for you alone.' : 'Your answer is kept.') : 'Your answer is cleared.')
        tell(options.onChange, saved(value), { cardId: target.key, write: { cardId: target.key, text: words } })
        draw(value)
        return cardShownText(target.key)
      }
      if (!target || readOnly || proposal || answering) return false
      // A card moved anyway shows who and when under its name: that line is not part of a new name.
      const marked = target.kind === 'card' ? workshopOverrideLine(value.cards.find(item => item.id === target.key) ?? {}) : null
      if (marked) text = text.split('\n').filter(line => line.trim() !== marked).join('\n')
      let label = text.replace(/\s+/g, ' ').trim()
      // A card a write rule names takes up to the rule's room (and a card's 80 at most on the board).
      const writing = target.kind === 'card' ? writeRules(value).get(target.key) : undefined
      if (writing) label = writtenText({ ...writing, private: false }, label)
      // A long lane name is shown cut short with an ellipsis (laneHeader.ts fitName): committed as shown, it is no rename.
      const whole = target.kind === 'lane' ? value.lanes.find(item => item.id === target.key)?.label : undefined
      if (whole && label.endsWith('…') && whole !== label && whole.startsWith(label.slice(0, -1).trimEnd())) label = whole
      const edits: WorkshopEdit[] = []
      // On a business board the numbers typed on a card are its days or its amount.
      const business = businessKind(value)
      const read = business && target.kind === 'card' ? workshopRules(business).renamed(value, target.key, label) : null
      if (read) {
        label = read.label
        edits.push(...read.edits)
      }
      const rename = target.kind === 'lane' ? { laneId: target.key, label } : { cardId: target.key, label }
      edits.unshift(target.kind === 'lane' ? { kind: 'rename_lane', lane: { id: target.key }, label } : { kind: 'rename_card', card: { id: target.key }, label })
      // The rule every surface renames by: the edit reducer, with its sentence when it refuses.
      const renamed = applyWorkshopEdits(value, edits)
      if ('refused' in renamed) {
        const { reason } = renamed.refused
        slate.announce?.(`${previous} keeps its name. ${reason}`)
        tell(options.onRefuse, { ...(target.kind === 'lane' ? { laneId: target.key } : { cardId: target.key }), rename, reason })
        return false
      }
      if (JSON.stringify(renamed.workshop) === JSON.stringify(value)) { draw(value); return false }
      // A rename is a step of its own: one undo gives the old name back (a card dropped as an empty
      // note and then named goes back to "New hire" first, then to the empty note). A card's name is
      // put back from the drawing's undo history (onUndoRestore); a lane's is the host's step, saved
      // and undone with the board's other changes (HostStep), so it is not recorded here as well.
      const ownStep = target.kind === 'card'
      if (ownStep) slate.beginHostStep?.()
      value = renamed.workshop
      if (target.kind === 'card') namedHere.set(target.key, label)
      if (ownStep) slate.endHostStep?.()
      draw(value)
      slate.announce?.(read ? renamed.report.edits.map(edit => edit.said).join(' ') : `${previous} renamed to ${label}.`)
      tell(options.onChange, saved(value), { rename, ...(kit ? { edits } : {}) })
      // A business card is redrawn with its numbers; the note's text is the board's to set.
      return read ? false : label
    },
    onKeyDown(node: any, event) {
      const target = kindOf(node.id)
      if (readOnly || proposal || held || grip || event.ctrlKey || event.metaKey || event.altKey) return false
      if (picking && (picking.node !== node.id || !['Enter', 'Escape'].includes(event.key) && event.key.toLowerCase() !== picking.key)) endPicking()
      if (picking && event.key === 'Escape') {
        event.preventDefault()
        endPicking()
        slate.announce?.('Cancelled. Nothing changed.')
        return true
      }
      if (picking && event.key === 'Enter') {
        event.preventDefault()
        const chosen = picking.choices[picking.at]
        picking = null
        tell(options.onPreview, null)
        // The edits chosen are the change: made by the reducer already, sent as they are.
        value = chosen.next
        draw(value)
        slate.announce?.(chosen.done)
        tell(options.onChange, saved(value), { ...(target?.kind === 'card' ? { cardId: target.key } : {}), edits: chosen.edits })
        return true
      }
      const offered = kit?.keyChoices?.(value, nameOf(node.id)!, event.key)
      if (offered) {
        event.preventDefault()
        const choices: { said: string; edits: WorkshopEdit[]; next: Workshop; done: string }[] = []
        const why: string[] = []
        for (const choice of typeof offered === 'string' ? [] : offered) {
          const made = applyWorkshopEdits(value, choice.edits)
          if ('refused' in made) why.push(`${choice.said}: ${made.refused.reason}`)
          else choices.push({ ...choice, next: made.workshop, done: made.report.edits.map(edit => edit.said).join(' ') })
        }
        if (!choices.length) {
          slate.announce?.(typeof offered === 'string' ? offered : why.join(' '))
          return true
        }
        const at = picking && picking.node === node.id ? (picking.at + 1) % choices.length : 0
        picking = { node: node.id, key: event.key.toLowerCase(), choices, at }
        draw(choices[at].next)
        tell(options.onPreview, choices[at].next)
        const more = choices.length > 1 ? ` (${at + 1} of ${choices.length}). Press ${event.key.toUpperCase()} for the next,` : '. Press'
        slate.announce?.(`${choices[at].said}${more} Enter to make it, Escape to cancel.`)
        return true
      }
      const keyed = kit?.keyEdit?.(value, nameOf(node.id)!, { key: event.key, shiftKey: event.shiftKey })
      if (keyed) {
        event.preventDefault()
        const result = applyWorkshopEdits(value, keyed)
        if ('refused' in result) {
          slate.announce?.(result.refused.reason)
          tell(options.onRefuse, { laneId: result.refused.laneId, ...(target?.kind === 'card' ? { cardId: target.key } : {}), reason: result.refused.reason })
          // A key that moves a task past a rule (a day later, past the line or into a freeze): offered as "Move anyway".
          const moved = keyed.length === 1 && result.refused.overridable ? cardOfEdit(keyed[0]) : null
          if (moved) askOverride(moved, value.cards.find(item => item.id === moved)?.laneId ?? '', result.refused.reason, { edit: keyed[0] })
        } else commitKit(result.workshop, target?.kind === 'card' ? { cardId: target.key } : {})
        return true
      }
      if (target?.kind !== 'card') return false
      const card = value.cards.find(item => item.id === target.key)
      if (!card) return false
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        stage(card.id, event.key === 'ArrowLeft' ? -1 : 1)
        return true
      }
      // In a ranking, Up and Down move a ranked card one place (learnBoards.ts rankStep).
      if ((event.key === 'ArrowUp' || event.key === 'ArrowDown') && value.rank?.lane === card.laneId && !stacked()) {
        event.preventDefault()
        const step = learnModel().rankStep(value, card.id, event.key === 'ArrowUp' ? -1 : 1)
        if (step.board) {
          value = step.board
          draw(value)
          tell(options.onChange, saved(value), { cardId: card.id, laneId: card.laneId, index: step.at })
        }
        slate.announce?.(cardName(card) + step.said)
        return true
      }
      // Up and Down mean something once the lanes are in more than one row.
      if ((event.key === 'ArrowUp' || event.key === 'ArrowDown') && stacked()) {
        event.preventDefault()
        stage(card.id, event.key === 'ArrowUp' ? -1 : 1, true)
        return true
      }
      if (staged?.cardId !== card.id) return false
      if (event.key === 'Enter') {
        event.preventDefault()
        const { laneId, next, spot } = staged
        staged = null
        if (laneId === null) {
          tell(options.onPreview, null)
          release(card.id, spot!)
          return true
        }
        const before = value
        value = next
        draw(value)
        reveal(laneId)
        tell(options.onPreview, null)
        const lane = value.lanes.find(item => item.id === laneId)!
        slate.announce?.(`${cardName(card)} moved to ${lane.label}. ${workshopLaneSpoken(value, laneId)}.`)
        tell(options.onChange, saved(value), { cardId: card.id, laneId, ...(kit ? { edits: kit.editsBetween(before, value) } : {}) })
        return true
      }
      if (event.key === 'Escape') {
        event.preventDefault()
        clearStaged()
        slate.announce?.(`Move cancelled. ${cardName(card)} stays where it was.`)
        return true
      }
      return false
    },
    onNotesReplaced() {
      // loadJSON / undo / redo cleared every note, ours included.
      const selected: string[] = (slate.getSelectedNodes?.() ?? []).filter((node: any) => owned.get(node.id) === node).map((node: any) => node.id)
      reselecting = selected.length === 1
      owned.clear()
      drawn.clear()
      links.clear()
      drawnLines.clear()
      // The document that was loaded decides afresh which names are free.
      standIn.clear()
      drawnAs.clear()
      held = null
      staged = null
      draw(proposal ?? value, { animate: false })
      // The card or lane that was selected is a new note now; a person working by
      // keyboard keeps their place on it.
      if (selected.length === 1) {
        pending = pending.then(() => {
          reselecting = false
          const node = owned.get(selected[0])
          if (!destroyed && node && !(slate.getSelectedNodes?.() ?? []).length) {
            const select = () => slate.selectNodes?.([node])
            if (typeof slate.withoutAnnouncements === 'function') slate.withoutAnnouncements(select)
            else select()
          }
          reportSelection()
        })
      }
    },
  }

  // An Escape the card's own keys answered (a keyed move or a choice cancelled, an axis chip back to its tray) is theirs:
  // the card stays picked (onEscape leaves it).
  const ownKeyDown = policy.onKeyDown!
  policy.onKeyDown = (node: any, event: KeyboardEvent) => {
    // A card picked by a tap (told "press Escape to put it down") is put down where it is: the card's own Escape (an
    // axis marker's, back to its tray) would undo where it was placed. A keyed move or a choice in progress (a plan's L)
    // keeps its own Escape.
    const part = kindOf(node?.id)
    if (event.key === 'Escape' && armed?.via === 'tap' && !staged && !held && !picking && !grip && part?.kind === 'card' && part.key === armed.cardId) {
      escapeTaken = event
      disarm(true)
      return true
    }
    const handled = ownKeyDown.call(policy, node, event)
    if (handled && event.key === 'Escape') escapeTaken = event
    return handled
  }

  // An ordinary note carried over the board: the lanes say what a drop would do.
  policy.onFreeMove = (node: any, point: WorldPoint) => {
    if (!acceptsNotes() || node.options?.isComment) return clearHover()
    const laneId = laneAt(point)
    const offer = offerOf(node)
    const obstacle = noteObstacle(node)
    const open = value.lanes.filter(lane => !obstacle && workshopNoteRefusal(value, lane.id, offer) === null).map(lane => lane.id)
    const under = laneId && kit?.noteUnder?.(value, local(point), layout)
    if (under) offer.under = under
    celled(offer, point)
    const refusal = laneId ? obstacle ?? workshopNoteRefusal(value, laneId, offer) : null
    if (hovering && hovering.noteId === node.id && hovering.laneId === laneId && hovering.refusal === refusal) return
    hovering = { noteId: node.id, laneId, refusal, open }
    showCurrent()
  }
  // An ordinary note dropped on a lane becomes a card there, or the lane says why not and it goes back.
  policy.onFreeDrop = (node: any, point: WorldPoint, from?: WorldPoint) => {
    clearHover()
    if (!acceptsNotes() || node.options?.isComment) return
    const laneId = laneAt(point)
    if (!laneId) return
    const offer = offerOf(node)
    const under = kit?.noteUnder?.(value, local(point), layout)
    if (under) offer.under = under
    dated(offer, point)
    celled(offer, point)
    const lane = value.lanes.find(item => item.id === laneId)!
    const reason = noteObstacle(node) ?? workshopNoteRefusal(value, laneId, offer)
    if (reason) {
      endFlash(false)
      flash = { laneId, reason, timer: setTimeout(() => endFlash(), 1500) }
      showCurrent()
      slate.announce?.(`${noteName(offer.label)} can't go in ${lane.label}. ${reason}`)
      tell(options.onRefuse, { noteId: node.id, laneId, reason })
      return 'refused'
    }
    adopt([{ node, offer, from }], laneId)
    return 'taken'
  }
  // Several ordinary notes carried together and dropped on a lane: all become cards there as
  // one step, or none do, they all go back, and the lane says why.
  policy.onFreeGroupDrop = (nodes: any[], point: WorldPoint, from?: WorldPoint[]) => {
    clearHover()
    if (!acceptsNotes() || nodes.some(node => node.options?.isComment)) return
    const laneId = laneAt(point)
    if (!laneId) return
    const lane = value.lanes.find(item => item.id === laneId)!
    const entries = nodes.map(node => ({ node, offer: dated(offerOf(node), point) }))
    const reason = groupRefusal(entries, laneId)
    if (reason) {
      endFlash(false)
      flash = { laneId, reason, timer: setTimeout(() => endFlash(), 1500) }
      showCurrent()
      slate.announce?.(`${names(entries.map(entry => noteName(entry.offer.label)))} can't go in ${lane.label}. ${reason}`)
      for (const { node } of entries) tell(options.onRefuse, { noteId: node.id, laneId, reason })
      return 'refused'
    }
    adopt(entries.map((entry, at) => ({ ...entry, from: from?.[at] })), laneId)
    return 'taken'
  }
  // A note whose words were typed while it sits on a lane (a double-click there makes one) is
  // dropped there: it becomes a card in that lane, or moves out beside the board and the lane
  // says why. A note never sits on a lane looking like a card without being one.
  policy.onFreeTextCommit = (node: any) => {
    if (!acceptsNotes() || node.options?.isComment || !slate.nodes.one(node.id)) return
    const o = node.options ?? {}
    const middle = { x: (o.x ?? 0) + (o.width ?? 0) / 2, y: (o.y ?? 0) + (o.height ?? 0) / 2 }
    const laneId = laneAt(middle)
    if (!laneId) return
    const offer = dated(offerOf(node), middle)
    const lane = value.lanes.find(item => item.id === laneId)!
    const reason = noteObstacle(node) ?? workshopNoteRefusal(value, laneId, offer)
    if (!reason) {
      adopt([{ node, offer }], laneId)
      return
    }
    endFlash(false)
    flash = { laneId, reason, timer: setTimeout(() => endFlash(), 1500) }
    showCurrent()
    slate.announce?.(`${noteName(offer.label)} can't go in ${lane.label}. ${reason} It is beside the board.`)
    tell(options.onRefuse, { noteId: node.id, laneId, reason })
    const { width } = geometry(value)
    const spot = besideSpot({ x: origin.x + width + 32, y: o.y ?? origin.y, width: o.width ?? 0, height: o.height ?? 0 })
    const x = Math.round(spot.x), y = Math.round(spot.y)
    node.position(x, y, () => slate.updateSelectionResizeRotate?.(), undefined, prefersReducedMotion() ? 0 : 180)
    slate.broadcast?.('onNodesMove', { nodeOptions: [v2NodeToV1({ ...node.options, x, y })] })
  }
  policy.undoState = () => ({ cards: value.cards.map(card => ({ ...card })), pairs: [...pairs], lines: (value.lines ?? []).map(line => ({ ...line })) })
  policy.onUndoRestore = (state: any, notes: { added: string[]; removed: string[] }) => {
    if (destroyed) return
    const recorded = new Map<string, WorkshopCard>((state?.cards ?? []).map((card: WorkshopCard) => [card.id, card]))
    const kept = new Map<string, string>(state?.pairs ?? [])
    const cardOf = (noteId: string) => pairs.get(noteId) ?? kept.get(noteId) ?? noteId
    // A note this step brought back was a card since: it leaves the board.
    for (const noteId of notes.added) {
      const cardId = cardOf(noteId)
      const card = value.cards.find(item => item.id === cardId)
      if (!card) continue
      // This board held the card at that step too, so the note is not this card: another board on the
      // slate has a card by the same id (two boards made from one preset), and only that board lets it go.
      if (recorded.has(cardId)) continue
      // Its lines stay joined to the note: a line to a note is the drawing's again (the record holds it).
      value = validateWorkshop({ ...value, cards: value.cards.filter(item => item !== card), lines: workshopRenamedLines(value.lines, cardId, noteId) })
      draw(value)
      const answer = tell(options.onChange, saved(value), { cardId, cardToNote: { noteId }, via: 'undo' })
      slate.holdTrade?.(noteId, answer)
      watch(answer)
    }
    // A note this step took away is a card again, in the lane it was in.
    for (const noteId of notes.removed) {
      const cardId = cardOf(noteId)
      const card = recorded.get(cardId)
      if (!card || value.cards.some(item => item.id === cardId)) continue
      // The lines it had as a card come back with it.
      const recordedLines = ((state?.lines ?? []) as WorkshopLine[]).filter(line => line.parentId === cardId || line.childId === cardId)
      // Its words with its numbers ("Audit log · 3 points"), so it comes back as it was, points and all.
      const words = workshopCardNoteText(value, card)
      const offer = { id: cardId, label: words, ...(card.look ? { look: card.look } : {}), ...(card.asNote ? { asNote: card.asNote } : {}),
        ...(recordedLines.length ? { lines: recordedLines } : {}) }
      const lane = [card.laneId, ...value.lanes.map(item => item.id)].find(id => workshopNoteCandidate(value, id, offer))
      if (!lane) {
        slate.announce?.(`${cardName(card)} could not go back on the board: there is no room for it.`)
        continue
      }
      value = inRecordedPlace(workshopNoteCandidate(value, lane, offer)!, cardId, state?.cards ?? [])
      if (cardId !== noteId) pairs.set(noteId, cardId)
      draw(value)
      // Where it went back among the cards, so every copy of the board puts it in the same place.
      const at = value.cards.findIndex(item => item.id === cardId)
      const before = value.cards.slice(at + 1).find(item => item.laneId === lane)?.id
      const answer = tell(options.onChange, saved(value), { cardId, laneId: lane, noteToCard: { noteId, label: words, ...(card.look ? { look: card.look } : {}),
        ...(card.asNote ? { asNote: card.asNote } : {}), ...(before ? { before } : {}),
        ...(recordedLines.length ? { lines: workshopRenamedLines(recordedLines, cardId, noteId) } : {}) }, via: 'undo' })
      slate.holdTrade?.(noteId, answer)
      watch(answer)
    }
    // A card this person renamed has the name it had at that step. Only a name this person gave it:
    // a name a collaborator gave it since stays.
    for (const card of recorded.values()) {
      const now = value.cards.find(item => item.id === card.id)
      if (!now || now.label === card.label || namedHere.get(card.id) !== now.label) continue
      const edits: WorkshopEdit[] = [{ kind: 'rename_card', card: { id: card.id }, label: card.label }]
      const renamed = applyWorkshopEdits(value, edits)
      if ('refused' in renamed) continue
      value = renamed.workshop
      namedHere.set(card.id, card.label)
      draw(value)
      slate.announce?.(`${cardName(now)} is called ${cardName(card)} again.`)
      tell(options.onChange, saved(value), { rename: { cardId: card.id, label: card.label }, ...(kit ? { edits } : {}), via: 'undo' })
    }
    // The lines between cards and notes are as they were at that step.
    if (Array.isArray(state?.lines)) restoreLines(state.lines as WorkshopLine[])
  }
  // A note at one end of a line of the board arrived (the drawing loaded after the board, a
  // collaborator's note, an undo): the line is drawn to it.
  let joining = false
  policy.onNodeAdded = (node: any) => {
    if (destroyed || owned.get(node.id) === node) return
    // A note the reveal rule names, drawn after the board (the drawing loaded later): hidden or shown as the rule says.
    if (revealRule(value)?.notes?.includes(node.id)) {
      revealed.delete(node.id)
      queueMicrotask(() => { if (!destroyed) Promise.resolve(node.ready).then(() => { if (!destroyed) syncReveal(chromeShown ?? value) }, () => {}) })
    }
    if (joining) return
    if (!(value.lines ?? []).some(line => line.parentId === node.id || line.childId === node.id)) return
    joining = true
    queueMicrotask(() => { joining = false; if (!destroyed) showCurrent() })
  }
  // A person drew, changed or took away a line with a card at one end. The engine has drawn it
  // already; once the gesture that made it is over, the board takes it (or the line goes, and the
  // reason is said).
  policy.onLine = (type: string, data: any) => {
    if (destroyed) return
    queueMicrotask(() => { if (!destroyed) lineChanged(type, data) })
  }

  const releasePolicy = slate.setDragPolicy(policy)
  // This board on the slate's list, so a card let go on it from another board can be handed over.
  const handOff: BoardHandOff = {
    verdict(note, point) {
      if (!acceptsNotes()) return null
      const laneId = laneAt(point)
      if (!laneId) return null
      const offer = offerOf(note)
      const under = kit?.noteUnder?.(value, local(point), layout)
      if (under) offer.under = under
      celled(offer, point)
      return { laneId, laneLabel: value.lanes.find(item => item.id === laneId)!.label, reason: noteObstacle(note) ?? workshopNoteRefusal(value, laneId, offer) }
    },
    take: (note, point, from) => policy.onFreeDrop?.(note, point, from),
    flash(laneId, reason) {
      if (destroyed || !value.lanes.some(item => item.id === laneId)) return
      endFlash(false)
      flash = { laneId, reason, timer: setTimeout(() => endFlash(), 1500) }
      showCurrent()
    },
  }
  if (!boardsOnSlate.has(slate)) boardsOnSlate.set(slate, new Set())
  boardsOnSlate.get(slate)!.add(handOff)
  const watchesSelection = Boolean(options.onSelect || layer || options.onRuleEdit)
  const stopWatchingSelection: (() => void) | undefined = slate.onSelectionChange?.(() => {
    // Another note selected (not by a tap still being decided): the picked card is put down.
    if (armed && !press) {
      const selected: any[] = slate.getSelectedNodes?.() ?? []
      if (selected.length && !selected.some(node => node?.id === noteId(workshopNodeIds.card(armed!.cardId)))) disarm()
    }
    if (!watchesSelection) return
    reportSelection(); refocus()
    if (controlsMode === 'selected') paintControls()
  })
  // The card under the pointer (a plan shows its grips while it is there).
  let hovered: string | null = null
  const onHover = (event: Event) => {
    const target = (event.target as Element | null)?.closest?.('[data-node-id]')
    const id = target?.getAttribute('data-node-id') ?? null
    const next = id && owned.has(id) ? focusOfNote(id) : null
    if (next === hovered) return
    hovered = next
    refocus()
  }
  if (layer) slate.element?.addEventListener?.('pointerover', onHover)
  // Any press on the slate ends a keyboard-staged move: the person has moved on. A press on a lane's
  // caption or the empty part of its column may be a tap, which selects the lane as a tap on its
  // header does: on a phone or from the keyboard, selecting a lane is how a host offers the board's
  // own controls (Boards S2a). A press that moves is a pan or a marquee, never a tap, and a tap
  // followed by another press is a double-click (a note made in the lane), so the lane is selected
  // only once the double-click's time has passed. Only the primary button taps (a right-click is
  // the menu's). A press on a line is the line's (it selects the line, to change its ends or take
  // it away). A press that clears a selection, a note's or a line's, is a deselect, as a click on
  // empty canvas is; only moving from one of this board's lanes to another is a tap.
  const onPress = (event?: PointerEvent) => {
    // A press that may be a tap: on one of this board's cards, or anywhere while one is picked (to put it there).
    press = null
    if (event && !destroyed && (typeof event.button !== 'number' || event.button === 0)) {
      const id = (event.target as Element | null)?.closest?.('[data-node-id]')?.getAttribute('data-node-id') ?? null
      const part = id && owned.has(id) ? kindOf(id) : null
      press = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, world: typeof slate.clientToWorld === 'function' ? slate.clientToWorld({ x: event.clientX, y: event.clientY }) : null,
        card: part?.kind === 'card' ? part.key : null, part: Boolean(part && part.kind !== 'card' && part.kind !== 'column'), armed: armed?.cardId ?? null, via: armed?.via ?? null }
    }
    if (staged) clearStaged()
    // A press anywhere but on a map's path ends that path's pick.
    if (picked && !(event?.target as Element | null)?.closest?.('[data-board-pick]')) {
      picked = null
      if (layerShown) paintLayer(layerShown)
      queueMicrotask(reportSelection)
    }
    tapping = null
    if (tapTimer) { clearTimeout(tapTimer); tapTimer = null }
    // Captions and columns take no pointer of their own (they are drawn under the cards), so the
    // press lands on the canvas: what it is on is found by where it is.
    if (!event || destroyed || typeof slate.clientToWorld !== 'function') return
    if (typeof event.button === 'number' && event.button !== 0) return
    if ((event.target as Element | null)?.closest?.('[data-node-id], [data-connection-id]')) return
    if (slate.getSelectedLine?.()) return
    const lanes = new Set(value.lanes.map(lane => noteId(workshopNodeIds.lane(lane.id))))
    if ((slate.getSelectedNodes?.() ?? []).some((node: any) => !lanes.has(node?.id))) return
    const parts = value.lanes.flatMap(lane => [workshopNodeIds.caption(lane.id), workshopNodeIds.column(lane.id)])
      .map(name => owned.get(noteId(name))).filter(Boolean)
    const hit = parts.length ? slate.hitTestNodes?.(slate.clientToWorld({ x: event.clientX, y: event.clientY }), parts, { padding: 0 }) : null
    const part = hit ? kindOf(hit.id) : null
    if (part) tapping = { pointerId: event.pointerId, laneId: part.key, x: event.clientX, y: event.clientY }
  }
  const onLift = (event: PointerEvent) => {
    const pressed = press
    press = null
    if (pressed && event.pointerId === pressed.pointerId && Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) <= 6 && !held && !grip && !destroyed) {
      if (tapped(pressed)) { tapping = null; if (tapTimer) { clearTimeout(tapTimer); tapTimer = null }; return }
    }
    const tap = tapping
    tapping = null
    if (!tap || event.pointerId !== tap.pointerId || Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > 6) return
    tapTimer = setTimeout(() => {
      tapTimer = null
      if (destroyed || held || grip || !value.lanes.some(lane => lane.id === tap.laneId)) return
      if ((slate.getSelectedNodes?.() ?? []).length || slate.getSelectedLine?.() || slate.element?.ownerDocument?.querySelector?.('.sb-inline-editor')) return
      const lane = owned.get(noteId(workshopNodeIds.lane(tap.laneId)))
      if (lane) slate.selectNodes?.([lane])
    }, 350)
  }
  const onLost = () => { tapping = null; press = null }
  /**
   * A tap. On the picked card again (picked by a tap): put down. With a card picked, on a place the cues light or mark
   * (or a node of a tree that may hold it): the card goes there, or the rule says why not. On a card that may move:
   * picked. Anywhere else with a card picked: put down. True when the tap was this board's to answer.
   */
  function tapped(at: NonNullable<typeof press>): boolean {
    const picked = at.armed && armed?.cardId === at.armed ? at.armed : null
    if (picked && at.card === picked) {
      if (at.via === 'tap') { disarm(true); return true }
      arm(picked, 'tap')
      return true
    }
    if (picked && at.world) {
      const targets = cueTargets(picked)
      const on = targetAt(targets, at.world)
      // On another card: a place for this one only when it is one (a tree's node that may hold it); else that card is picked.
      if (at.card && on?.name !== workshopNodeIds.card(at.card) && movable(at.card)) { arm(at.card, 'tap'); return true }
      // On a lane's name or counter, or a grip: that part's own tap (a lane's name selects the lane); the card is put down.
      if (at.part) { disarm(); return false }
      const node = owned.get(noteId(workshopNodeIds.card(picked)))
      if (placeAt(picked, at.world)) {
        // The tap may have selected a node it landed on, or cleared the selection: the moved card is the selection again.
        if (node) setTimeout(() => {
          if (destroyed || owned.get(node.id) !== node) return
          const select = () => slate.selectNodes?.([node])
          if (typeof slate.withoutAnnouncements === 'function') slate.withoutAnnouncements(select)
          else select()
        }, 0)
        return true
      }
      return false
    }
    if (at.card && movable(at.card)) { arm(at.card, 'tap'); return false }
    return false
  }
  slate.element?.addEventListener?.('pointerdown', onPress, true)
  slate.element?.ownerDocument?.addEventListener?.('pointerup', onLift, true)
  slate.element?.ownerDocument?.addEventListener?.('pointercancel', onLost, true)
  watchChromeZoom()
  draw(value, { animate: false })

  // ─── Rules ───────────────────────────────────────────────────────

  /** What dropping the card at `point` would do. */
  function decide(cardId: string, point: WorldPoint, evaluate: ((point: { x: number; y: number }) => Workshop) | null): Outcome {
    const card = value.cards.find(item => item.id === cardId)
    if (!card) return { kind: 'outside' }
    if (kit) {
      // A business board: its own refusals first, then always its chooser.
      const at = local(point)
      const refused = kit.refusalAt(value, cardId, held?.grab ?? { x: 0, y: 0 }, at, layout)
      if (refused && !refused.lands) return { kind: 'refused', laneId: refused.laneId, reason: refused.reason, ...(refused.override && { override: refused.override }) }
      const { width, height } = geometry(value)
      // Past the board's side but level with it, a drop its rules refuse that may be made anyway (a plan's bar slid
      // past a hard line) is asked about, never turned into a note; above or below the board it leaves as one.
      const level = at.y >= 0 && at.y <= height
      if (refused?.override && level && (at.x < -40 || at.x > width + 40)) return { kind: 'refused', laneId: refused.laneId, reason: refused.reason, override: refused.override }
      if (at.x < -40 || at.y < -40 || at.x > width + 40 || at.y > height + 40) return { kind: 'outside' }
      let chosen: Workshop = value
      try { chosen = evaluate?.(at) ?? value } catch (error) { console.warn('WORKSHOP: the board kit\'s chooser threw', error) }
      if (JSON.stringify(chosen) === JSON.stringify(value)) return refused ? { kind: 'refused', laneId: refused.laneId, reason: refused.reason, near: true, ...(refused.override && { override: refused.override }) } : { kind: 'home' }
      return { kind: 'candidate', laneId: chosen.cards.find(item => item.id === cardId)?.laneId ?? card.laneId, next: chosen, ...(refused && { said: refused.reason }) }
    }
    const columns = value.lanes.map(lane => owned.get(noteId(workshopNodeIds.column(lane.id)))).filter(Boolean)
    // Columns are drawn 4 units apart, and rows of lanes 12; the padding closes both seams.
    const hit = slate.hitTestNodes(point, columns, { padding: 6 })
    const laneId = hit ? kindOf(hit.id)!.key : null
    if (!laneId) return { kind: 'outside' }
    // A ranking: a card goes to the place nearest the pointer in its column.
    if (value.rank?.lane === laneId) {
      const ranked = rankedAt(cardId, laneId, point)
      if (laneId === card.laneId) return ranked === value ? { kind: 'home' } : { kind: 'candidate', laneId, next: ranked! }
      if (ranked) return { kind: 'candidate', laneId, next: ranked }
    }
    if (laneId === card.laneId) return { kind: 'home' }
    const allowed = workshopCandidate(value, cardId, laneId)
    if (!allowed) return { kind: 'refused', laneId, reason: workshopRefusal(value, cardId, laneId) ?? 'That move is not available.' }
    if (!evaluate) return { kind: 'candidate', laneId, next: allowed }
    // The chooser (Dragology's spec, when the host supplies it) picks among the legal boards.
    let chosen: Workshop | null = null
    try {
      chosen = evaluate({ x: point.x - origin.x, y: point.y - origin.y })
    } catch (error) {
      console.warn('WORKSHOP: the candidate chooser threw; using the lane under the pointer', error)
      return { kind: 'candidate', laneId, next: allowed }
    }
    const chosenLane = chosen?.cards.find(item => item.id === cardId)?.laneId
    if (!chosen || !chosenLane || chosenLane === card.laneId) return { kind: 'home' }
    return { kind: 'candidate', laneId: chosenLane, next: chosen }
  }

  /** A ranking's board with the card at the place nearest `point` in the ranked column (learnBoards.ts rankDropped). */
  function rankedAt(cardId: string, laneId: string, point: WorldPoint): Workshop | null {
    const into = value.cards.find(item => item.id === cardId)!.laneId === laneId ? value : workshopCandidate(value, cardId, laneId)
    const place = into && workshopLanePlaces(value, { layout, rows: heldRows() }).places.find(item => item.laneId === laneId)
    return place ? learnModel().rankDropped(value, into!, cardId, local(point).y - place.y - workshopLayout.top - workshopLayout.height / 2, workshopLayout.row) : into
  }

  /** Whether the lanes are in more than one row: wrapped by the layout, or a map with stations above one another. */
  function stacked() {
    if (kit) return false
    return new Set(workshopLanePlaces(value, { layout }).places.map(place => place.row)).size > 1
  }

  /**
   * Stage a keyboard move one lane along (Left and Right: reading order, on through
   * the rows) or, with `vertical`, to the lane above or below in the same column.
   */
  function stage(cardId: string, step: -1 | 1, vertical = false) {
    const card = value.cards.find(item => item.id === cardId)!
    const open = workshopDestinations(value, cardId)
    // Staged off the lanes: the arrow back toward the board comes in at its near end.
    const off = staged?.cardId === cardId && staged.laneId === null ? staged.side : undefined
    if (off !== undefined) {
      if (vertical || step === off) return
      const back = off > 0 ? value.lanes[value.lanes.length - 1] : value.lanes[0]
      clearStaged()
      if (back.id === card.laneId) {
        reveal(back.id, proposal ?? value)
        slate.announce?.(`${cardName(card)} is back in ${back.label}.`)
        return
      }
      if (open.includes(back)) {
        const next = workshopCandidate(value, cardId, back.id)!
        staged = { cardId, laneId: back.id, next }
        draw(next)
        reveal(back.id, next)
        tell(options.onPreview, next)
        slate.announce?.(`${cardName(card)} to ${back.label}: ${workshopLaneSpoken(next, back.id)}. Press Enter to move it, Escape to cancel.`)
        return
      }
      const reason = workshopRefusal(value, cardId, back.id) ?? 'That move is not available.'
      endFlash()
      flash = { laneId: back.id, reason, timer: setTimeout(() => endFlash(), 1500) }
      draw(proposal ?? value)
      reveal(back.id, proposal ?? value)
      slate.announce?.(`${cardName(card)} can't move to ${back.label}. ${reason}`)
      tell(options.onRefuse, { cardId, laneId: back.id, reason })
      return
    }
    const at = staged?.cardId === cardId ? staged.laneId! : card.laneId
    // The lanes on that side, nearest first: every lane along the reading order, or
    // the lanes of this column in the rows above or below.
    let side: typeof value.lanes
    if (vertical) {
      const { places } = workshopLanePlaces(value, { layout })
      const here = places.find(place => place.laneId === at)!
      side = places.filter(place => place.column === here.column && (place.row - here.row) * step > 0)
        .sort((a, b) => (a.row - b.row) * step)
        .map(place => value.lanes.find(lane => lane.id === place.laneId)!)
    } else {
      const index = value.lanes.findIndex(lane => lane.id === at)
      side = step > 0 ? value.lanes.slice(index + 1) : value.lanes.slice(0, index).reverse()
    }
    // The next lane on that side refuses the card: a rule the person may break is offered as "Move anyway", as a drop
    // there is (owner, 2026-11-23); a lane it may never go to (a hard limit, or a host that does not ask) is said
    // aloud and passed over to the next lane that takes it, never skipped in silence.
    // Asked once and not moved: the next press the same way passes over it (to the lanes beyond, as before), so a lane
    // past one the person declined is still reached by keys.
    const closed = side[0] && !open.includes(side[0]) ? side[0] : null
    const declined = closed !== null && keyAsked?.cardId === cardId && keyAsked.laneId === closed.id
    keyAsked = null
    if (closed && !declined) {
      const reason = workshopRefusal(value, cardId, closed.id) ?? 'That move is not available.'
      const offer: WorkshopOverrideOffer | undefined = kit ? { edit: { kind: 'move_card', card: { id: cardId }, lane: { id: closed.id } } } : undefined
      const anyway = Boolean(options.confirmOverride) && !readOnly && !proposal && !viewer() && !answering && (kit
        ? !('refused' in applyWorkshopEdits(value, [{ ...offer!.edit, override: true } as WorkshopEdit], { actor: { by: 'check', via: 'chat' } }))
        : workshopOverrideCandidate(value, cardId, closed.id, { by: 'check', at: new Date(0).toISOString() }) !== null)
      if (anyway) {
        endFlash()
        clearStaged()
        flash = { laneId: closed.id, reason, timer: setTimeout(() => endFlash(), 1500) }
        draw(proposal ?? value)
        reveal(closed.id, proposal ?? value)
        slate.announce?.(`${cardName(card)} can't move to ${closed.label} by this board's rules. ${reason} Move it anyway? Cancel, then press the arrow again to pass over it.`)
        keyAsked = { cardId, laneId: closed.id }
        askOverride(cardId, closed.id, reason, offer)
        return
      }
    }
    const target = side.find(lane => open.includes(lane))
    // Passed over: said with the rule, before where the card goes instead.
    const passed = closed && target ? `${cardName(card)} can't go in ${closed.label}: ${workshopRefusal(value, cardId, closed.id) ?? 'that move is not available.'} ` : ''
    endFlash()
    if (!target) {
      // A lane on that side that the rules close gets the same refusal a drop on it
      // would: the cue on the lane, the reason announced, and onRefuse.
      const closed = side[0]
      if (!closed) {
        // Past the first or the last lane is the canvas: on a board of plain lanes the card may
        // leave the lanes there as an ordinary note.
        if (!vertical && workshopTakesNotes(value)) {
          const reason = workshopCardAsNoteRefusal(value, cardId)
          if (reason) {
            slate.announce?.(reason)
            tell(options.onRefuse, { cardId, laneId: null, reason })
            return
          }
          stageOff(card, step)
          return
        }
        slate.announce?.(`${cardName(card)} has no lane to move to on that side.`)
        return
      }
      const reason = workshopRefusal(value, cardId, closed.id) ?? 'That move is not available.'
      flash = { laneId: closed.id, reason, timer: setTimeout(() => endFlash(), 1500) }
      draw(staged?.next ?? proposal ?? value)
      reveal(closed.id, staged?.next ?? proposal ?? value)
      slate.announce?.(`${cardName(card)} can't move to ${closed.label}. ${reason}`)
      tell(options.onRefuse, { cardId, laneId: closed.id, reason })
      return
    }
    if (target.id === card.laneId) {
      clearStaged()
      reveal(target.id, proposal ?? value)
      slate.announce?.(`${cardName(card)} is back in ${target.label}.`)
      return
    }
    const next = workshopCandidate(value, cardId, target.id)!
    staged = { cardId, laneId: target.id, next }
    draw(next)
    reveal(target.id, next)
    tell(options.onPreview, next)
    slate.announce?.(`${passed}${cardName(card)} to ${target.label}: ${workshopLaneSpoken(next, target.id)}. Press Enter to move it, Escape to cancel.`)
  }

  /**
   * Bring a lane into view when a keyboard move goes to one that is off screen (a
   * wrapped board on a small screen), by the shortest pan that shows its column.
   */
  function reveal(laneId: string, shown: Workshop = value) {
    const place = kit ? partBox(shown, workshopNodeIds.column(laneId)) : workshopLanePlaces(shown, { layout, rows: heldRows() }).places.find(item => item.laneId === laneId)
    const view = slate.canvas?.viewbox?.()
    if (!place || !view || !(view.width > 0) || !(view.height > 0)) return
    const margin = 16
    const shift = (start: number, size: number, from: number, extent: number) => {
      if (size + margin * 2 >= extent) return start - margin - from
      if (start - margin < from) return start - margin - from
      if (start + size + margin > from + extent) return start + size + margin - (from + extent)
      return 0
    }
    const x = shift(origin.x + place.x, place.width, view.x, view.width)
    const y = shift(origin.y + place.y, place.height, view.y, view.height)
    if (x || y) slate.panBy?.({ x, y })
  }

  /** The selection, as the host hears it: the one card or lane of this workshop that is selected, or null. */
  function reportSelection() {
    if (!options.onSelect || reselecting) return
    const selected: any[] = destroyed ? [] : slate.getSelectedNodes?.() ?? []
    const only = selected.length === 1 && owned.get(selected[0].id) === selected[0] ? kindOf(selected[0].id) : null
    // A note selected on the slate ends a path's pick (not the selection the pick itself cleared, which may
    // still be reported while it goes).
    if (picked && selected.some((node: any) => !pickCleared.has(node.id))) { picked = null; if (layerShown) paintLayer(layerShown) }
    const [from, to] = picked ? picked.split('>') : []
    const selection: WorkshopSelection = only?.kind === 'card' ? { cardId: only.key } : only?.kind === 'lane' ? { laneId: only.key }
      : from && to && !only ? { path: { from, to } } : null
    const key = selection ? JSON.stringify(selection) : null
    if (key === told) return
    told = key
    tell(options.onSelect, selection)
  }

  /** Put back the board a key's choice was showing. */
  function endPicking() {
    if (!picking) return
    picking = null
    draw(value)
    tell(options.onPreview, null)
  }

  function clearStaged() {
    if (!staged) return
    staged = null
    tell(options.onPreview, null)
    draw(proposal ?? value)
  }

  /** Stage a card's move off the lanes, just beside the board on that side, where it would become a note. */
  function stageOff(card: WorkshopCard, side: -1 | 1) {
    const { width } = geometry(value)
    const drawnCard = owned.get(noteId(workshopNodeIds.card(card.id)))?.options
    const cardWidth = drawnCard?.width ?? 228
    const spot = besideSpot({ x: side > 0 ? origin.x + width + 32 : origin.x - cardWidth - 32, y: drawnCard?.y ?? origin.y,
      width: cardWidth, height: drawnCard?.height ?? 76 }, side)
    const next = workshopCardAsNote(value, card.id)!
    staged = { cardId: card.id, laneId: null, side, spot, next: value }
    draw(value)
    tell(options.onPreview, next)
    slate.announce?.(`${cardName(card)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`)
  }

  // ─── Notes and cards ─────────────────────────────────────────────

  /** Whether the slate's own events say this person may not edit (a viewer, or comments only). */
  function viewer() {
    return Boolean(slate.isReadOnly?.() || slate.isCommentOnly?.())
  }

  /** Whether an ordinary note dropped on this board can become a card now. */
  function acceptsNotes() {
    return !destroyed && !readOnly && !proposal && !held && !viewer() && !answering && workshopTakesNotes(value)
  }

  function clearHover() {
    if (!hovering) return
    hovering = null
    if (!destroyed) showCurrent()
  }

  /** The lane whose column is under a world point, or null. */
  function laneAt(point: WorldPoint) {
    const columns = value.lanes.map(lane => owned.get(noteId(workshopNodeIds.column(lane.id)))).filter(Boolean)
    const hit = slate.hitTestNodes(point, columns, { padding: 6 })
    return hit ? kindOf(hit.id)?.key ?? null : null
  }

  /**
   * What an ordinary note offers a lane: its id, its words in one line, its look, and what it
   * has that a card does not show (its line breaks, shape and size), kept for its way back.
   */
  function offerOf(node: any): WorkshopNoteOffer {
    const o = node.options ?? {}
    const look = workshopCardLookOf({ backgroundColor: o.backgroundColor, textColor: o.fontColor, fontFamily: o.fontFamily,
      fontSize: o.fontSize, borderColor: o.borderColor, borderWidth: o.borderWidth })
    const words = String(o.text ?? '')
    const label = words.replace(/\s+/g, ' ').trim()
    const asNote: WorkshopCardAsNote = {}
    if (words.trim() !== label && words.length <= 4000) asNote.text = words.trim()
    if (typeof o.shape === 'string' && /^[a-z]{1,24}$/i.test(o.shape)) asNote.shape = o.shape
    for (const key of ['width', 'height'] as const) if (Number.isFinite(o[key]) && o[key] >= 10 && o[key] <= 4000) asNote[key] = Math.round(o[key])
    // Its picture and its link come back with the note.
    if (workshopKeepsPicture(o.image)) {
      asNote.image = { src: o.image }
      for (const [key, from] of [['width', 'imageOrigWidth'], ['height', 'imageOrigHeight']] as const) {
        if (Number.isFinite(o[from]) && o[from] >= 1 && o[from] <= 20000) asNote.image[key] = o[from]
      }
    }
    if (o.link?.data && workshopKeepsLink({ ...(o.link.type ? { type: o.link.type } : {}), data: o.link.data, ...(typeof o.link.show === 'boolean' ? { show: o.link.show } : {}) })) {
      asNote.link = { ...(o.link.type ? { type: o.link.type } : {}), data: o.link.data, ...(typeof o.link.show === 'boolean' ? { show: o.link.show } : {}) }
    }
    const lines = linesOfNote(node)
    return { id: node.id as string, label, ...(look ? { look } : {}), ...(Object.keys(asNote).length ? { asNote } : {}), ...(lines.length ? { lines } : {}) }
  }

  /**
   * Every line an ordinary note has: the drawing's connectors from it and to it (one whose end is
   * free on the canvas too), and the board's lines between it and a card. They stay joined to the
   * card it becomes.
   */
  function linesOfNote(node: any): WorkshopLine[] {
    const found = new Map<string, WorkshopLine>()
    const ours = (id: unknown) => typeof id === 'string' && Boolean(owned.get(id)) && owned.get(id) === slate.nodes.one(id)
    for (const link of node.relationships?.getAssociations?.() ?? []) {
      if (link.targetPoint || !ours(link.childId)) found.set(link.id, lineOf(link))
    }
    for (const other of slate.nodes?.allNodes ?? []) {
      if (other === node || ours(other.id)) continue
      for (const link of other.relationships?.getAssociations?.() ?? []) {
        if (link.childId === node.id && !link.targetPoint) found.set(link.id, lineOf(link))
      }
    }
    for (const line of workshopLinesOf(value, node.id)) found.set(line.id, line)
    return [...found.values()]
  }

  /** "A", "A and B", "A, B and C". */
  function names(list: string[]) {
    return list.length > 1 ? list.slice(0, -1).join(', ') + ' and ' + list.at(-1) : list[0] ?? ''
  }

  /** Why a lane can't take all of these notes at once; null when it can. */
  function groupRefusal(entries: { node: any; offer: WorkshopNoteOffer }[], laneId: string): string | null {
    for (const { node } of entries) {
      const obstacle = noteObstacle(node)
      if (obstacle) return obstacle
    }
    const lane = value.lanes.find(item => item.id === laneId)!
    // On a map the notes become cards free of the step's limit, which counts tokens: one note or several alike.
    const held = workshopLaneHeld(value, laneId)
    if (lane.capacity !== undefined && !lane.station && held + entries.length > lane.capacity) {
      const room = lane.capacity - held
      return room > 0 ? `It has room for ${room} more ${room === 1 ? 'card' : 'cards'}.` : `It already holds ${held} of ${lane.capacity} ${lane.capacity === 1 ? 'card' : 'cards'}.`
    }
    let board = value
    for (const { offer } of entries) {
      const reason = workshopNoteRefusal(board, laneId, offer)
      if (reason) return reason
      board = workshopNoteCandidate(board, laneId, offer)!
    }
    return null
  }

  /** What about a note, rather than about the lane, keeps it a note. Null when nothing does. */
  function noteObstacle(node: any): string | null {
    // A note keeps its lines as a card, a line whose end is free on the canvas too (owner 2026-11-22).
    // A picture or a link goes with the card and comes back with the note, unless the card cannot keep it.
    if (node.options?.image && !workshopKeepsPicture(node.options.image)) return 'A note with a picture kept in the page itself stays a note.'
    const link = node.options?.link
    if (link?.data && !workshopKeepsLink({ ...(link.type ? { type: link.type } : {}), data: link.data })) return 'A note with this link stays a note.'
    // Joined to a card of another board on the slate: as a card here that would be a line between two boards.
    if (joinedToAnotherBoard(node)) return ACROSS_BOARDS
    return null
  }

  /** A note of the slate that another board draws (one of its cards, lanes or captions): never an end of this board's lines. */
  function foreign(node: any): boolean {
    return Boolean(node) && owned.get(node.id) !== node && Boolean(slate.isDerivedNode?.(node))
  }

  /** Whether an ordinary note has a line to or from a card of another board. */
  function joinedToAnotherBoard(node: any): boolean {
    for (const link of node.relationships?.getAssociations?.() ?? []) {
      if (!link.targetPoint && foreign(slate.nodes.one(link.childId))) return true
    }
    for (const other of slate.nodes?.allNodes ?? []) {
      if (other === node || !foreign(other)) continue
      for (const link of other.relationships?.getAssociations?.() ?? []) if (link.childId === node.id && !link.targetPoint) return true
    }
    return false
  }

  const noteName = (label: string) => label || 'This note'
  /** What a card is called in a sentence: its words, or that it has none. */
  const cardName = (card: { label: string }) => card.label || 'The empty card'
  /**
   * What a screen reader hears of a note's shape as it joins or leaves the board: the card is
   * drawn as the board draws its cards, and the shape comes back when it is dragged off. A box
   * looks the same either way, so it says nothing (the app's notice says the same to the eye).
   */
  const shapeWord = (shape?: string) => {
    const key = String(shape ?? '').toLowerCase()
    return key === '' || key === 'rectangle' || key === 'roundedrectangle' ? null : (SHAPE_WORDS[key] ?? 'shape')
  }
  const article = (word: string) => (/^[aeiou]/i.test(word) ? 'an ' : 'a ') + word
  const joinedShape = (cards: { label: string; asNote?: { shape?: string } }[]) => {
    const shaped = cards.flatMap(card => { const word = shapeWord(card.asNote?.shape); return word ? [{ card, word }] : [] })
    if (!shaped.length) return ''
    if (cards.length === 1) {
      const { word } = shaped[0]
      return word === 'shape' ? ' It had its own shape: drag it off the board to get it back.' : ` It was ${article(word)}: drag it off the board to get its ${word} back.`
    }
    return ' ' + shaped.map(({ card, word }) => word === 'shape' ? `${cardName(card)} had its own shape` : `${cardName(card)} was ${article(word)}`).join('; ')
      + ': drag a card off the board to get its shape back.'
  }
  const leftShape = (shape?: string) => {
    const word = shapeWord(shape)
    return !word ? '' : word === 'shape' ? ' It has its shape back.' : ` It is ${article(word)} again.`
  }

  // ─── Lines ───────────────────────────────────────────────────────

  /** Whether a person may draw lines to and from this board's cards now. */
  function acceptsLines() {
    // Lines join the cards of a board of plain lanes: a business board's cards are notes, but carry no lines.
    return !destroyed && !readOnly && !proposal && !viewer() && !answering && workshopTakesLines(value)
  }

  /** A connector as the board keeps a line: its ends and its look, nothing a connector does not draw. */
  function lineOf(link: Record<string, any>): WorkshopLine {
    const line: Record<string, unknown> = { id: link.id, parentId: link.parentId, childId: link.childId }
    for (const key of ['lineColor', 'lineOpacity', 'lineWidth', 'lineDash', 'lineType', 'lineCurveType', 'lineCurviness', 'lineEffect',
      'showParentArrow', 'showChildArrow', 'label'] as const) {
      const item = link[key]
      if (item !== undefined && item !== null && item !== '') line[key] = item
    }
    // A pinned end keeps its spot on the note's edge wherever the line goes.
    for (const key of ['sourceAnchor', 'targetAnchor'] as const) {
      const spot = link[key]
      if (spot && Number.isFinite(spot.x) && Number.isFinite(spot.y)) line[key] = { x: spot.x, y: spot.y }
    }
    // A free end stays at its point on the canvas, pinned to no note.
    const point = link.targetPoint
    if (point && Number.isFinite(point.x) && Number.isFinite(point.y)) {
      line.targetPoint = { x: point.x, y: point.y }
      delete line.targetAnchor
    }
    return line as unknown as WorkshopLine
  }

  /** A line as drawn from its other end: the arrows and the pins change places. */
  function turned<T extends Record<string, any>>(line: T, from: Record<string, any>): T {
    const out: Record<string, any> = { ...line }
    out.showParentArrow = from.showChildArrow ?? true
    out.showChildArrow = from.showParentArrow ?? false
    delete out.sourceAnchor
    delete out.targetAnchor
    if (from.targetAnchor) out.sourceAnchor = from.targetAnchor
    if (from.sourceAnchor) out.targetAnchor = from.sourceAnchor
    return out as T
  }

  /** What a note of the slate is to the board: a card (by its card id), an ordinary note (by its id), or neither. */
  function refOf(node: any): string | null {
    if (!node || slate.nodes.one(node.id) !== node) return null
    if (owned.get(node.id) === node) {
      const part = kindOf(node.id)
      return part?.kind === 'card' && value.cards.some(card => card.id === part.key) ? part.key : null
    }
    // Another board's card is not a note this board's lines may end on.
    return node.options?.isComment || foreign(node) ? null : node.id
  }

  /** The note a line's end names on `model`: the card's note, or the ordinary note. */
  function endOf(model: Workshop, ref: string): any {
    if (model.cards.some(card => card.id === ref)) {
      const node = owned.get(noteId(workshopNodeIds.card(ref)))
      return node?.relationships && node.svgGroup ? node : null
    }
    const node = slate.nodes.one(ref)
    return node && owned.get(ref) !== node && !foreign(node) && node.svgGroup ? node : null
  }

  /**
   * Join ordinary notes with lines that are the drawing's (a card's lines once it is a note).
   * Returns the packages that tell collaborators of them.
   */
  function joinNotes(lines: WorkshopLine[]): SlatePackageLike[] {
    const packages: SlatePackageLike[] = []
    for (const line of lines) {
      const parent = slate.nodes.one(line.parentId)
      if (!parent?.relationships || owned.get(parent.id) === parent || parent.relationships.hasAssociationId?.(line.id)) continue
      // A free end goes back to its point on the canvas.
      if (line.targetPoint) {
        const association = parent.relationships.addFloatingAssociation(line.targetPoint, v1AssociationToV2(line))
        packages.push({ type: 'addRelationship', data: { ...association } })
        continue
      }
      const child = slate.nodes.one(line.childId)
      if (!child || owned.get(child.id) === child) continue
      const association = parent.relationships.addAssociation(child, v1AssociationToV2(line))
      packages.push({ type: 'addRelationship', data: { ...association } })
    }
    return packages
  }

  /**
   * Draw the board's lines on `model`. A line is always held by a card's note (a line from a note
   * to a card is held by the card, its arrows the other way round), so the slate never saves it
   * with the drawing: the board keeps it.
   */
  function drawLines(model: Workshop) {
    const wanted = new Set<string>()
    for (const line of model.lines ?? []) {
      if (line.targetPoint) {
        // A free end: the card holds the line, to its point on the canvas.
        const holder = endOf(model, line.parentId)
        if (!holder || owned.get(holder.id) !== holder) continue
        const link: Record<string, unknown> = { ...line, parentId: holder.id }
        const key = JSON.stringify(link)
        wanted.add(line.id)
        const was = drawnLines.get(line.id)
        if (was && was.key === key && was.holder === holder && !was.other && holder.relationships.hasAssociationId?.(line.id)) continue
        if (was && slate.nodes.one(was.holder.id) === was.holder) was.holder.relationships?.removeAssociation?.(line.id)
        holder.relationships.addFloatingAssociation(line.targetPoint, v1AssociationToV2(link))
        drawnLines.set(line.id, { holder, other: null, swapped: false, key })
        continue
      }
      const parent = endOf(model, line.parentId), child = endOf(model, line.childId)
      if (!parent || !child || parent === child) continue
      const swapped = owned.get(parent.id) !== parent
      const holder = swapped ? child : parent, other = swapped ? parent : child
      const link: Record<string, unknown> = swapped
        ? turned({ ...line, parentId: holder.id, childId: other.id }, line)
        : { ...line, parentId: holder.id, childId: other.id }
      const key = JSON.stringify(link)
      wanted.add(line.id)
      const was = drawnLines.get(line.id)
      if (was && was.key === key && was.holder === holder && was.other === other && holder.relationships.hasAssociationId?.(line.id)) continue
      if (was && slate.nodes.one(was.holder.id) === was.holder) was.holder.relationships?.removeAssociation?.(line.id)
      holder.relationships.addAssociation(other, v1AssociationToV2(link))
      drawnLines.set(line.id, { holder, other, swapped, key })
    }
    for (const [lineId, was] of [...drawnLines]) {
      if (wanted.has(lineId)) continue
      if (slate.nodes.one(was.holder.id) === was.holder && was.holder.relationships?.hasAssociationId?.(lineId)) was.holder.relationships.removeAssociation(lineId)
      drawnLines.delete(lineId)
    }
  }

  /** Take a connector the engine drew off the slate, as the board's host (nothing is sent). */
  function unlink(data: { parentId?: string; id?: string; childId?: string }) {
    const parent = data.parentId ? slate.nodes.one(data.parentId) : null
    const key = data.id ?? data.childId
    if (!parent?.relationships || !key) return
    slate.withPolicyAuthority(() => { if (parent.relationships.hasAssociationId?.(key) || !data.id) parent.relationships.removeAssociation(key) })
  }

  /**
   * A board line whose end a person is moving: the engine takes the line off and adds it again,
   * with the same id, where the end was let go. Both arrive before this is settled, so the move
   * is one change (or is put back), never a line taken away.
   */
  let moving: { lineId: string } | null = null

  /** A line the engine drew, changed or took away with a card at one end: the board takes the change, or it is undone. */
  function lineChanged(type: string, data: any) {
    if (type === 'addRelationship') {
      // One of the board's own lines being drawn again is nothing new.
      if (drawnLines.get(data?.id)?.holder.id === data?.parentId) return
      const free = Boolean(data?.targetPoint)
      const parent = slate.nodes.one(data?.parentId), child = free ? null : slate.nodes.one(data?.childId)
      const from = refOf(parent), to = free ? null : refOf(child)
      // A line that starts on another board's card is that board's to refuse (each board at either end hears of it).
      if (foreign(parent)) return
      const moved = moving?.lineId === data?.id ? value.lines?.find(line => line.id === data?.id) : undefined
      if (moved) moving = null
      const refuse = (reason: string) => {
        unlink(data)
        // A moved end goes back where it was: the line is the board's as before.
        if (moved) draw(proposal ?? value)
        slate.announce?.(reason)
        tell(options.onRefuse, { reason, laneId: null })
      }
      if (!acceptsLines()) { unlink(data); if (moved) draw(proposal ?? value); return }
      // A card's line joins notes and cards of its own board: never a card of another board on the slate.
      if (foreign(child)) return refuse(ACROSS_BOARDS)
      // A card's line ends on a note, on another card, or free on the canvas (a free end is held by its card).
      if (!from || (!to && !free)) return refuse(moved ? 'A card\'s line ends on a note or another card, so that end went back.' : 'A line from a card ends on a note or another card.')
      const far = free ? String(data.childId) : to!
      if (moved) {
        const parentCard = value.cards.some(card => card.id === from), childCard = !free && value.cards.some(card => card.id === to)
        // Neither end on a card now: the line is the drawing's, as the engine has drawn it.
        if (!parentCard && !childCard) return commitLine({ remove: moved.id })
        const line: WorkshopLine = { ...lineOf(data), id: moved.id, parentId: from, childId: far }
        const reason = workshopLineRefusal(value, line)
        if (reason) return refuse(reason)
        unlink(data)
        commitLine({ set: line })
        return
      }
      const line = workshopNewLine(value, from, far, lineOf(data))
      const reason = workshopLineRefusal(value, line)
      if (reason) return refuse(reason)
      unlink(data)
      commitLine({ set: line })
      return
    }
    if (type === 'removeRelationship') {
      const lineId = [...drawnLines].find(([id, was]) => (id === data?.id || (!data?.id && was.other?.id === data?.childId)) && was.holder.id === data?.parentId)?.[0]
      if (!lineId) return
      const was = drawnLines.get(lineId)!
      drawnLines.delete(lineId)
      // A note or card at either end that has left the slate took the line off with it: the board keeps it for when it is back.
      if (slate.nodes.one(was.holder.id) !== was.holder || (was.other && slate.nodes.one(was.other.id) !== was.other) || !acceptsLines()) {
        if (acceptsLines() || destroyed) return
        // A viewer cannot take a line away: it is drawn again.
        return draw(proposal ?? value)
      }
      // An end being moved: its add, already on its way, decides. Taken away only when none comes
      // to the board (an end moved so that no card holds the line keeps it in the drawing).
      moving = { lineId }
      queueMicrotask(() => {
        if (destroyed || moving?.lineId !== lineId) return
        moving = null
        commitLine({ remove: lineId })
      })
      return
    }
    if (type === 'onLinePropertiesChanged') {
      for (const item of Array.isArray(data) ? data : [data]) {
        const entry = [...drawnLines].find(([id, was]) => id === item?.associationId && was.holder.id === item?.id)
        if (!entry) continue
        const [lineId, was] = entry
        const line = value.lines?.find(item => item.id === lineId)
        const link = was.holder.relationships?.getAssociations?.().find((item: any) => item.id === lineId)
        if (!line || !link) continue
        if (!acceptsLines()) { draw(proposal ?? value); continue }
        const look = lineOf(link)
        const next: WorkshopLine = was.swapped
          ? turned({ ...look, id: line.id, parentId: line.parentId, childId: line.childId }, look)
          : { ...look, id: line.id, parentId: line.parentId, childId: line.childId }
        if (JSON.stringify(validateLine(next)) === JSON.stringify(line)) continue
        // The look it was drawn with is now the line's: the next drawing must not take it back.
        drawnLines.set(lineId, { ...was, key: '' })
        commitLine({ set: next })
      }
    }
  }

  /** The line as the board would keep it, or null when it cannot be kept. */
  function validateLine(line: WorkshopLine): WorkshopLine | null {
    return workshopWithLine({ ...value, lines: [] }, line)?.lines?.[0] ?? null
  }

  /**
   * Draw or take away one line on the board, as one undo step, and tell the host. A host that
   * cannot save it has the board put back as it was.
   */
  function commitLine(change: { set: WorkshopLine } | { remove: string }) {
    const before = value.lines?.find(line => line.id === ('set' in change ? change.set.id : change.remove))
    const next = 'set' in change ? workshopWithLine(value, change.set) : workshopWithoutLine(value, change.remove)
    if (!next || next === value) return
    slate.beginHostStep?.()
    value = next
    slate.endHostStep?.()
    draw(proposal ?? value)
    const line = 'set' in change ? change.set : before!
    const ends = [line.parentId, line.childId].map(ref => value.cards.find(card => card.id === ref)?.label ?? slate.nodes.one(ref)?.options?.text?.replace(/\s+/g, ' ').trim() ?? '')
    const named = (index: number) => ends[index] || (index === 1 && line.targetPoint ? 'a point on the canvas' : 'a note')
    slate.announce?.('set' in change
      ? (before ? `The line from ${named(0)} to ${named(1)} changed.` : line.targetPoint ? `${named(0)} has a line to a point on the canvas.` : `${named(0)} is joined to ${named(1)}.`)
      : `The line from ${named(0)} to ${named(1)} was taken away.`)
    const answer = tell(options.onChange, saved(value), { line: change } as WorkshopChangeEvent)
    watch(answer, () => {
      // Not saved: the line is as it was, unless the board has moved on since.
      if (destroyed || value !== next) return
      const back = before ? workshopWithLine(value, before) : 'set' in change ? workshopWithoutLine(value, change.set.id) : null
      if (back) { value = back; draw(proposal ?? value) }
    })
  }

  /** Put the board's lines back as a record of the undo history has them, telling the host of each change. */
  function restoreLines(recorded: WorkshopLine[]) {
    const want = new Map(recorded.map(line => [line.id, line]))
    const have = new Map((value.lines ?? []).map(line => [line.id, line]))
    for (const lineId of have.keys()) if (!want.has(lineId)) commitLine({ remove: lineId })
    for (const [lineId, line] of want) {
      if (JSON.stringify(have.get(lineId)) === JSON.stringify(line)) continue
      if (workshopLineRefusal(value, line) === null) commitLine({ set: line })
    }
  }

  /**
   * Ordinary notes become cards at the foot of `laneId`: they leave the drawing and the board
   * gains the cards, as one undo step. Each card comes from where its note was let go.
   * The note leaves this screen at once, but collaborators hear of it only once the host has
   * saved the trade: refused, or the page gone first, nobody else ever saw it go.
   */
  function adopt(entries: { node: any; offer: WorkshopNoteOffer; from?: WorldPoint }[], laneId: string) {
    let next = value
    const renamed = new Map<string, string>()
    const made = entries.map(({ node, offer, from }) => {
      // A note carried with this one became a card under another id: its lines name that card.
      let lines = offer.lines
      for (const [from, to] of renamed) lines = workshopRenamedLines(lines, from, to)
      next = workshopNoteCandidate(next, laneId, { ...offer, ...(lines ? { lines } : {}) })!
      const card = next.cards[next.cards.length - 1]
      if (card.id !== node.id) renamed.set(node.id, card.id)
      // Should the host not save it, the note goes back where it started, with the lines it had in the drawing.
      const kept = { ...(node.options ?? {}), ...(from ? { x: from.x, y: from.y } : {}) }
      return { node, card, kept, lines: workshopRenamedLines(lines ?? [], node.id, card.id), under: offer.under, day: offer.day }
    })
    slate.beginHostStep?.()
    value = next
    // The board as this step left it: a refusal puts the board back only while nothing newer was drawn.
    let committed = value
    for (const { node, card } of made) {
      if (card.id !== node.id) pairs.set(node.id, card.id)
      arrivals.set(noteId(workshopNodeIds.card(card.id)), { x: node.options?.x ?? 0, y: node.options?.y ?? 0 })
      onlyHere(() => slate.removeNode(node.id))
    }
    slate.endHostStep?.()
    draw(value)
    // A card is selected on its own: the first of them keeps the person's place.
    keepPlaceOn(noteId(workshopNodeIds.card(made[0].card.id)))
    // A card made from an empty note has the board's name for a new item ("New hire"): its name is
    // opened for typing, all selected, so the person just types. Left as it is, the name stays.
    const unnamed = made.length === 1 && workshopCardNoteWords(value, made[0].card) === '' && made[0].card.label ? made[0].card : null
    if (unnamed) nameOnArrival(noteId(workshopNodeIds.card(unnamed.id)), unnamed.label)
    const lane = value.lanes.find(item => item.id === laneId)!
    slate.announce?.(made.length === 1
      ? `${cardName(made[0].card)} is now a card in ${lane.label}. ${workshopLaneSpoken(value, laneId)}.${joinedShape([made[0].card])}`
      : `${names(made.map(({ card }) => cardName(card)))} are now cards in ${lane.label}. ${workshopLaneSpoken(value, laneId)}.${joinedShape(made.map(({ card }) => card))}`)
    for (const { node, card, kept, lines, under, day } of made) {
      // The note's words as the card keeps them, numbers and all ("Audit log · 3 points"): the host makes the same card of them.
      const change = { cardId: card.id, laneId, noteToCard: { noteId: node.id as string, label: workshopCardNoteText(value, card), ...(under && { under }), ...(day !== undefined && { day }),
        ...(card.look ? { look: card.look } : {}), ...(card.asNote ? { asNote: card.asNote } : {}), ...(lines.length ? { lines } : {}) } }
      const dropCard = () => {
        if (value !== committed || !value.cards.some(item => item.id === card.id)) return
        value = validateWorkshop({ ...value, cards: value.cards.filter(item => item.id !== card.id), lines: workshopRenamedLines(value.lines, card.id, node.id) })
        committed = value
        draw(value)
      }
      const answer = tell(options.onChange, saved(value), change)
      slate.holdTrade?.(node.id, answer)
      hear(answer, () => {
        // Saved: now collaborators, and the host's drawing save, hear that the note is gone.
        slate.sendHeld?.([{ type: 'onNodeDeleted', data: { id: node.id, isComment: false } }])
      }, () => {
        // The host could not save it: the note goes back on the canvas, as it was. Nobody else
        // saw it go, so nothing is sent.
        if (destroyed) return
        dropCard()
        if (!slate.nodes.one(kept.id)) {
          slate.beginHostStep?.()
          const back = onlyHere(() => slate.addNode({ ...kept }))
          if (back) back.announcedByCreator = true
          slate.endHostStep?.()
          // Its lines to other notes are the drawing's again; nobody else saw them go either.
          const toNotes = workshopRenamedLines(lines, card.id, node.id).filter(line => !value.cards.some(item => item.id === line.parentId || item.id === line.childId))
          back?.ready?.then?.(() => { if (!destroyed) onlyHere(() => joinNotes(toNotes)) })
        }
        slate.announce?.(`${cardName(card)} could not be saved as a card. It is a note on the canvas again.`)
      }, () => {
        // Someone else put this note on the board first: their card is the note now.
        if (destroyed) return
        dropCard()
        slate.keepTrade?.(node.id)
        slate.announce?.(`Someone else put ${cardName(card)} on the board first.`)
      })
    }
  }

  /**
   * A card leaves the lanes as an ordinary note at `at`, saved with the drawing, as one
   * undo step. The note is drawn as the card was, and gets back what the note it was made
   * from had (its line breaks, shape and size).
   */
  /** The ordinary note a card becomes at `at`: its id, and the note's options. */
  function noteOfCard(cardId: string, at: { x: number; y: number }) {
    const card = value.cards.find(item => item.id === cardId)!
    const drawnCard = drawn.get(noteId(workshopNodeIds.card(cardId))) ?? {}
    // The note comes back under the id of the note the card was made from, unless the slate uses it now.
    const wanted = workshopNoteIdOf(card)
    const id = slate.nodes.one(wanted) ? 'node_' + Math.random().toString(36).slice(2, 11) + '_' + Date.now() : wanted
    const round = (style.cornerRadius ?? 0) > 0
    const kept = card.asNote
    // The words it had, line breaks and all, unless the card has been renamed since.
    const words = workshopCardNoteWords(value, card)
    const note: Record<string, unknown> = {
      id, x: Math.round(at.x), y: Math.round(at.y), width: kept?.width ?? drawnCard.width ?? 228, height: kept?.height ?? drawnCard.height ?? 76, text: words,
      shape: kept?.shape ?? (round ? 'roundedrectangle' : 'rectangle'),
      backgroundColor: card.look?.backgroundColor ?? drawnCard.backgroundColor, fontColor: card.look?.textColor ?? drawnCard.foregroundColor,
      fontSize: card.look?.fontSize ?? drawnCard.fontSize, borderColor: card.look?.borderColor ?? drawnCard.borderColor,
      borderWidth: card.look?.borderWidth ?? drawnCard.borderWidth,
      ...((card.look?.fontFamily ?? drawnCard.fontFamily) ? { fontFamily: card.look?.fontFamily ?? drawnCard.fontFamily } : {}),
    }
    if (kept?.image) Object.assign(note, { image: kept.image.src, ...(kept.image.width ? { imageOrigWidth: kept.image.width } : {}),
      ...(kept.image.height ? { imageOrigHeight: kept.image.height } : {}) })
    if (kept?.link) note.link = { ...kept.link }
    for (const key of Object.keys(note)) if (note[key] === undefined) delete note[key]
    return { id, note }
  }

  function release(cardId: string, at: { x: number; y: number }, why = '', quiet = false): { added: any; answer: unknown } {
    const card = value.cards.find(item => item.id === cardId)!
    const fromLane = value.lanes.find(item => item.id === card.laneId)!
    const place = value.cards.findIndex(item => item.id === cardId)
    const before = value.cards.slice(place + 1).find(item => item.laneId === card.laneId)?.id
    const { id, note } = noteOfCard(cardId, at)
    const kept = card.asNote
    // Its lines stay joined to the note: those to other cards stay on the board, those to notes are the drawing's.
    const cardLines = workshopLinesOf(value, cardId)
    const { leave } = workshopCardLines(value, cardId, id)
    const next = workshopCardAsNote(value, cardId, id)!
    slate.beginHostStep?.()
    value = next
    const committed = value
    if (id !== cardId) pairs.set(id, cardId)
    else pairs.delete(id)
    // Collaborators hear of the note only once the host has saved the trade.
    const added = onlyHere(() => slate.addNode(note))
    if (added) added.announcedByCreator = true
    slate.endHostStep?.()
    draw(value)
    // The lines to notes are joined to the note once it is drawn, on this screen only until the save.
    const joined: Promise<SlatePackageLike[]> = Promise.resolve(added?.ready).then(() =>
      destroyed || !added || slate.nodes.one(id) !== added ? [] : onlyHere(() => joinNotes(leave))).catch(() => [])
    added?.ready?.then?.(() => {
      if (destroyed || slate.nodes.one(id) !== added) return
      const select = () => slate.selectNodes?.([added])
      if (typeof slate.withoutAnnouncements === 'function') slate.withoutAnnouncements(select)
      else select()
    })
    if (!quiet) slate.announce?.(`${cardName(card)} is now a note on the canvas.${why} ${fromLane.label}: ${workshopLaneSpoken(value, fromLane.id)}.${leftShape(kept?.shape)}`)
    const dropNote = () => {
      if (slate.nodes.one(id) !== added) return
      slate.beginHostStep?.()
      onlyHere(() => slate.removeNode(id))
      slate.endHostStep?.()
    }
    const answer = tell(options.onChange, saved(value), { cardId, cardToNote: { noteId: id } })
    slate.holdTrade?.(id, answer)
    hear(answer, () => {
      // Saved: collaborators, and the host's drawing save, hear of the note as it is now, and of its lines.
      joined.then(lines => {
        if (added && slate.nodes.one(id) === added) slate.sendHeld?.([{ type: 'onNodeAdded', data: { id, nodeOptions: v2NodeToV1(added.options) } }, ...lines])
      })
    }, () => {
      // The host could not save it: the note leaves the canvas and the card comes back, in its
      // place, unless the host has drawn a newer board.
      if (destroyed) return
      dropNote()
      if (value === committed && !value.cards.some(item => item.id === cardId)) {
        const offer = { id: cardId, label: card.label, ...(card.look ? { look: card.look } : {}), ...(card.asNote ? { asNote: card.asNote } : {}),
          ...(cardLines.length ? { lines: cardLines } : {}) }
        const back = workshopNoteCandidate(value, card.laneId, offer, before)
        if (back) { value = back; draw(value) }
      }
      slate.announce?.(`${cardName(card)} could not be saved as a note. It is a card again.`)
    }, () => {
      // Someone else took this card off the lanes first: their note is the card now.
      if (destroyed) return
      dropNote()
      // Their note may have the id this person's copy had: it is drawn as the server has it.
      slate.keepTrade?.(id)
      slate.announce?.(`Someone else took ${cardName(card)} off the lanes first.`)
    })
    return { added, answer }
  }

  /** The board with `cardId` back at the place among the cards it had in a recorded board. */
  function inRecordedPlace(board: Workshop, cardId: string, recorded: WorkshopCard[]): Workshop {
    const order = recorded.map(card => card.id)
    const at = order.indexOf(cardId)
    const card = board.cards.find(item => item.id === cardId)
    if (at < 0 || !card) return board
    const rest = board.cards.filter(item => item !== card)
    const before = rest.findIndex(item => { const index = order.indexOf(item.id); return index > at })
    rest.splice(before < 0 ? rest.length : before, 0, card)
    return validateWorkshop({ ...board, cards: rest })
  }

  /** Select the card that a note became, once it is drawn, so a person working by keyboard keeps their place. */
  function keepPlaceOn(id: string) {
    pending = pending.then(() => {
      const node = owned.get(id)
      if (destroyed || !node) return
      const select = () => slate.selectNodes?.([node])
      if (typeof slate.withoutAnnouncements === 'function') slate.withoutAnnouncements(select)
      else select()
    })
  }

  /** Open the card's name for typing once it is drawn, all selected (a card made from an empty note). */
  function nameOnArrival(id: string, label: string) {
    pending = pending.then(() => {
      const node = owned.get(id)
      if (destroyed || readOnly || answering || !node?.editor?.startInline) return
      node.editor.startInline({ text: label, caret: 'all' })
    })
  }

  /** Make a change on this screen only (see Slate.onlyHere); a slate without it makes it as usual. */
  function onlyHere<T>(change: () => T): T {
    return typeof slate.onlyHere === 'function' ? slate.onlyHere(change) : change()
  }

  /**
   * Hear what the host's save of a trade came to: `saved` once it says true (at once for a host
   * that does not answer with a promise), `refused` when it says false or fails, `taken` when
   * someone else made the same trade first, and nothing for any other answer (the host went away
   * before it knew). The slate holds its drawing saves until then.
   */
  function hear(answer: unknown, saved: () => void, refused: () => void, taken: () => void) {
    if (!answer || typeof (answer as any).then !== 'function') return saved()
    const settled = (answer as Promise<unknown>).then(result => {
      if (result === true) saved()
      else if (result === false) refused()
      else if (result === 'taken') taken()
    }, () => refused())
    slate.holdUntil?.(settled)
  }

  /**
   * Offer a refused drop as "Move anyway" (options.confirmOverride). Confirmed, the move is made on the board as it is
   * then (a teammate's change may have come first): marked, drawn, announced and handed to onChange as an override.
   * On a lane board or a map the move is the lane; a board kit's (`offer`) is one edit made with override true (a deal
   * to a stage, a line item to a team, a task in time or to a team, a card under another), handed on as that edit.
   */
  function askOverride(cardId: string, laneId: string, reason: string, offer?: WorkshopOverrideOffer) {
    if (!options.confirmOverride || readOnly || proposal || viewer() || answering) return
    const probe = { by: 'check', at: new Date(0).toISOString() }
    const make = (board: Workshop, who: { by: string; at: string }): { next: Workshop; said?: string } | null => {
      if (!offer) {
        const next = workshopOverrideCandidate(board, cardId, laneId, who)
        return next && { next }
      }
      const made = applyWorkshopEdits(board, [{ ...offer.edit, override: true } as WorkshopEdit], { actor: { by: who.by, via: 'chat' }, now: who.at })
      return 'refused' in made ? null : { next: made.workshop, said: made.report.edits.map(edit => edit.said).join(' ') }
    }
    const probed = make(value, probe)
    if (!probed) return
    const card = value.cards.find(item => item.id === cardId), lane = value.lanes.find(item => item.id === laneId)
    if (!card) return
    // The sentence asked is the one the mark will keep: every rule the move breaks (a plan's task and what waits on it,
    // a stage skipped and full), not only the first the drag met.
    const agreed = probed.next.cards.find(item => item.id === cardId)?.override?.sentence ?? reason
    // Where it goes in words: the kit's (a task in time, a hire's first day of work), else the lane.
    const to = offer?.to ?? (offer && kit?.overrideWords?.(value, offer.edit))
    let answer: boolean | Promise<boolean> | undefined
    const ask: WorkshopOverrideAsk = { cardId, laneId, card: card.label, lane: lane?.label ?? '', reason: agreed, ...(to && { to }) }
    try { answer = options.confirmOverride(ask) } catch (error) {
      console.error('WORKSHOP: confirmOverride threw', error)
      return
    }
    Promise.resolve(answer).then(yes => {
      if (yes !== true || destroyed || readOnly || proposal || viewer()) return
      const moving = value.cards.find(item => item.id === cardId)
      const made = moving && make(value, { by: tell(options.overrideBy) || 'You', at: new Date().toISOString() })
      if (!moving || !made) {
        slate.announce?.(`${moving ? cardName(moving) : 'That card'} can't be moved ${to ?? 'to ' + (lane?.label ?? 'there')} now.`)
        return
      }
      value = made.next
      draw(value)
      slate.announce?.(made.said ?? `${cardName(moving)} moved to ${lane?.label ?? ''} anyway. ${agreed}`)
      const there = value.cards.find(item => item.id === cardId)?.laneId ?? laneId
      // `reason`: the sentence the person agreed to. The server makes the move again on the board as it is then, and
      // asks again when that board would break something else (a teammate's change came first).
      tell(options.onChange, saved(value), { cardId, laneId: there, override: true, reason: agreed, ...(offer && { edits: [{ ...offer.edit, override: true } as WorkshopEdit] }) })
    }, () => { /* not confirmed */ })
  }

  function refuse(cardLabel: string, refusal: { cardId: string; laneId: string; reason: string }, to?: string) {
    endFlash(false)
    flash = { laneId: refusal.laneId, reason: refusal.reason, timer: setTimeout(() => endFlash(), 1500) }
    draw(value, { skip: refusal.cardId })
    const lane = value.lanes.find(item => item.id === refusal.laneId)
    slate.announce?.(`${cardLabel || 'The empty card'} can't move ${to ?? 'to ' + (lane?.label ?? 'that lane')}. ${refusal.reason}`)
    tell(options.onRefuse, refusal)
  }

  function endFlash(redraw = true) {
    if (!flash) return
    clearTimeout(flash.timer)
    flash = null
    if (redraw && !destroyed) showCurrent()
  }

  /**
   * Draw again what is on show at this moment: the board a held card is over, a move
   * staged from the keyboard, a host's proposal, or the committed board. A card in
   * the hand stays in the hand.
   */
  function showCurrent() {
    draw(held && held.outcome.kind === 'candidate' ? held.outcome.next : staged?.next ?? proposal ?? value, { skip: held?.cardId })
  }

  // ─── Drawing ─────────────────────────────────────────────────────

  /** The notes for `model`, with the cues of the moment (legal lanes, the lane under the pointer, a refusal) laid over them. */
  /** What a write card shows: this person's words, else (or with `invitation`) its own label. */
  function cardShownText(cardId: string, invitation = false): string {
    const label = value.cards.find(card => card.id === cardId)?.label ?? ''
    return invitation ? label : written.get(cardId) || label
  }

  /** The notes a reveal rule names that this board has hidden, and what each is drawn at now. */
  const revealed = new Map<string, number>()
  /**
   * Show or hide the notes the board's reveal rule names (learnRules.ts): hidden from a learner or a viewer until they
   * have answered (tallyAnswered), then faded in and said; an editor sees them see-through, marked as hidden until an
   * answer. A note the rule no longer names is shown again.
   */
  function syncReveal(model: Workshop) {
    const rule = revealRule(model)
    const ids = new Set(destroyed ? [] : rule?.notes ?? [])
    const learner = answering || readOnly
    // When the notes are due (a round 2 reveal: learnBoards.ts revealDue).
    const answered = (rule && rule.after !== 'answer') || model.kind === 'axis' ? learnModel().revealDue(model, rule?.after, Boolean(released)) : tallyAnswered(model)
    const said: string[] = []
    for (const id of new Set([...revealed.keys(), ...ids])) {
      const node = slate.nodes?.one?.(id)
      if (!node) { if (!ids.has(id)) revealed.delete(id); continue }
      const want = !ids.has(id) ? 1 : !learner ? 0.55 : answered ? 1 : 0
      const was = revealed.get(id) ?? 1
      if (want !== was) {
        node.setNoteOpacity?.(want, { duration: was === 0 && want === 1 && !prefersReducedMotion() ? 420 : 0 })
        if (was === 0 && want === 1) said.push(String(node.options?.text ?? '').trim())
      }
      node.svgGroup?.node?.toggleAttribute?.('data-workshop-reveal', ids.has(id))
      if (ids.has(id)) revealed.set(id, want)
      else revealed.delete(id)
    }
    const words = said.filter(Boolean).join(' ')
    if (words) slate.announce?.('Revealed: ' + words)
  }

  function artwork(model: Workshop) {
    const nodes = notesOf(model, heldRows())
    const byId = new Map(nodes.map(node => [node.options.id as string, node.options]))
    // A write card shows what this person wrote, or its own label as the invitation to write.
    if (answering) for (const cardId of writeRules(model).keys()) {
      const note = byId.get(workshopNodeIds.card(cardId))
      if (!note) continue
      const words = written.get(cardId)
      note.text = cardShownText(cardId)
      note.textYAlign = words ? 'top' : 'middle'
      note.textXAlign = words ? 'left' : 'center'
      if (!words) { note.textOpacity = 0.62; continue }
      delete note.textOpacity
      // Written words are read as prose at a reading size, the card as tall as they need: when it is the last card of
      // its column, the card and its column grow to hold them (a 500-character reflection never spills out of either).
      const card = model.cards.find(item => item.id === cardId)
      const below = model.cards.filter(item => item.laneId === card?.laneId)
      // a roomy write card (layout.writeCardHeight) is read at the board's own card size, up to 20; any other at 13 to 15
      const size = Math.max(13, Math.min(Number(note.fontSize) || 15, drawnLayout.writeCardHeight ? 20 : 15))
      const width = Number(note.width) || 0, height = Number(note.height) || 0
      const perLine = Math.max(1, Math.floor((width - 24) / (size * 0.47)))
      const lines = words.split(/\s+/).reduce((acc, word) => {
        const last = acc[acc.length - 1]
        if (last && (last + ' ' + word).length <= perLine) acc[acc.length - 1] = last + ' ' + word
        else acc.push(word)
        return acc
      }, [] as string[]).reduce((count, line) => count + Math.max(1, Math.ceil(line.length / perLine)), 0)
      const need = Math.ceil(lines * size * 1.3 + 24)
      note.fontSize = size
      if (need <= height || below[below.length - 1]?.id !== cardId) continue
      const radiusOf = (path: unknown) => Number(/^M\s*([\d.]+)\s+0\s+H/.exec(String(path ?? ''))?.[1] ?? 0)
      note.height = need
      if (note.vectorPath) note.vectorPath = roundedBox(width, need, radiusOf(note.vectorPath))
      const column = card && byId.get(workshopNodeIds.column(card.laneId))
      if (!column) continue
      const bottom = Number(note.yPos) + need + 10
      const top = Number(column.yPos)
      if (bottom > top + Number(column.height)) {
        column.height = bottom - top
        if (column.vectorPath) column.vectorPath = roundedBox(Number(column.width), column.height as number, radiusOf(column.vectorPath))
      }
    }
    const outline = (laneId: string, color: string, width: number, header = false) => {
      const column = byId.get(workshopNodeIds.column(laneId))
      if (column) { column.borderColor = color; column.borderWidth = width; delete column.borderStyle }
      const lane = header && byId.get(workshopNodeIds.lane(laneId))
      if (lane) { lane.borderColor = color; lane.borderWidth = width }
    }
    const moving = held?.cardId ?? staged?.cardId
    drops = new Map()
    // A kit that names its own drop places (an axis, a tree, a sheet) is lit by the drop cues alone: its lanes keep their
    // borders (an axis's whole board framed in the slate's green beside the board's own cue colors read as two answers).
    const lanesLit = !kit?.dropTargets
    if (moving) {
      const from = value.cards.find(card => card.id === moving)?.laneId
      const open = workshopDestinations(value, moving)
      if (!kit || kit.laneCues) for (const lane of open) if (lane.id !== from) { outline(lane.id, OFFER, 2); drops.set(lane.id, 'open') }
      // A business board dims the stages a held card may not go to.
      if (kit?.laneCues) for (const lane of value.lanes) if (!open.includes(lane)) {
        const column = byId.get(workshopNodeIds.column(lane.id))
        if (column) column.backgroundColor = '#e9e8e2'
        drops.set(lane.id, 'closed')
      }
      const over = held ? held.outcome : staged?.laneId ? { kind: 'candidate' as const, laneId: staged.laneId } : null
      if (over?.kind === 'candidate') { if (lanesLit) outline(over.laneId, ACCEPT, 3, true); drops.set(over.laneId, 'over') }
      if (over?.kind === 'refused') { if (lanesLit) outline(over.laneId, REFUSE, 3); drops.set(over.laneId, 'refused') }
    }
    if (hovering && !moving) {
      for (const laneId of hovering.open) if (laneId !== hovering.laneId) { outline(laneId, OFFER, 2); drops.set(laneId, 'open') }
      if (hovering.laneId && !hovering.refusal) { outline(hovering.laneId, ACCEPT, 3, true); drops.set(hovering.laneId, 'over') }
      if (hovering.laneId && hovering.refusal) { outline(hovering.laneId, REFUSE, 3); drops.set(hovering.laneId, 'refused') }
    }
    if (staged?.laneId === null && staged.spot) {
      // Staged off the lanes from the keyboard: the card waits beside the board.
      const card = byId.get(workshopNodeIds.card(staged.cardId))
      if (card) { card.xPos = staged.spot.x; card.yPos = staged.spot.y }
    }
    if (flash) {
      drops.set(flash.laneId, 'refused')
      outline(flash.laneId, REFUSE, 3, true)
      const caption = byId.get(workshopNodeIds.caption(flash.laneId))
      if (caption) {
        caption.text = flash.reason
        caption.foregroundColor = '#b42318'
        // The reason needs the column's width, not the counter's pill.
        if (!kit) {
          const column = byId.get(workshopNodeIds.column(flash.laneId))
          if (column) {
            caption.xPos = (column.xPos as number) + 6
            caption.width = (column.width as number) - 12
            caption.height = 30
            caption.vectorPath = roundedBox(caption.width as number, 30, 0)
            caption.backgroundColor = 'transparent'
          }
        }
      }
    }
    // A proposal looks provisional where it differs from the committed board: each card it adds,
    // moves or renames and each lane it adds or changes is outlined dashed.
    proposed = new Set()
    if (proposal && model === proposal) {
      const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)
      const mark = (id: string) => {
        const options = byId.get(id)
        if (!options) return
        options.borderStyle = 'dashed'
        options.borderColor = PROPOSED
        options.borderWidth = 2
        proposed.add(noteId(id))
      }
      for (const card of model.cards) if (!same(card, value.cards.find(item => item.id === card.id))) mark(workshopNodeIds.card(card.id))
      for (const lane of model.lanes) if (!same(lane, value.lanes.find(item => item.id === lane.id))) mark(workshopNodeIds.lane(lane.id))
    }
    // Each note under the id it is drawn as, and each connector between those ids.
    for (const node of nodes) {
      node.options.id = noteId(node.options.id as string)
      for (const link of node.relationships.associations) {
        link.parentId = noteId(link.parentId as string)
        link.childId = noteId(link.childId as string)
      }
    }
    return nodes
  }

  /**
   * While a card is held or staged each lane keeps at least the committed board's
   * height, so the lane under the pointer does not change shape beneath it.
   */
  function heldRows() {
    return held || staged ? value.lanes.map(lane => value.cards.filter(card => card.laneId === lane.id).length) : undefined
  }

  /**
   * A note whose outline is not its box (an axis marker's triangle) takes the pointer over the whole box (hitBox): a
   * see-through rectangle behind its outline, so a finger near the triangle's edge still holds it (44px each way).
   */
  function hitBox(node: any, v1: Record<string, any>) {
    const group: Element | undefined = node?.svgGroup?.node
    if (!group || typeof document === 'undefined') return
    let rect = [...group.children].find(child => child.hasAttribute('data-sb-hit'))
    if (!v1.hitBox) { rect?.remove(); return }
    if (!rect) {
      rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
      rect.setAttribute('data-sb-hit', '')
      rect.setAttribute('fill', 'transparent')
      rect.setAttribute('pointer-events', 'all')
      group.insertBefore(rect, group.firstChild)
    }
    rect.setAttribute('width', String(v1.width))
    rect.setAttribute('height', String(v1.height))
  }

  function draw(model: Workshop, how: { skip?: string; grip?: string; animate?: boolean; layout?: WorkshopBoardLayout } = {}) {
    if (destroyed) return
    drawnLayout = how.layout ?? layout
    wanted = { model, skip: how.skip, grip: how.grip, animate: how.animate !== false }
    const nodes = artwork(model)
    const waiting: Promise<void>[] = []
    for (const { options: v1 } of nodes) {
      const id = v1.id as string
      if (owned.has(id)) continue
      const arrival = arrivals.get(id)
      arrivals.delete(id)
      const start = arrival && how.animate !== false && !prefersReducedMotion() ? { ...v1, xPos: arrival.x, yPos: arrival.y } : v1
      const node = slate.nodes.add(v1NodeToV2(start))
      owned.set(id, node)
      drawn.set(id, { ...start })
      if (node.ready) waiting.push(node.ready.then(() => {
        if (owned.get(id) !== node) return
        node.applyGovernance?.()
        hitBox(node, v1)
        if (behind(id)) node.toBack?.(false)
        if (kindOf(id)?.kind === 'handle') node.svgGroup?.front?.()
        const label = accessibleName(wanted?.model ?? model, id)
        if (label) node.svgGroup?.node?.setAttribute('aria-label', label)
      }).catch(() => undefined))
    }
    const request = wanted
    pending = Promise.all([pending, ...waiting]).then(() => {
      // Only the latest request is applied; earlier ones were superseded while notes were being created.
      if (destroyed || wanted !== request) return
      settle(artwork(request.model), request)
    }).catch(error => console.warn('WORKSHOP: could not draw the workshop', error))
  }

  function settle(nodes: ReturnType<typeof artwork>, how: { model: Workshop; skip?: string; grip?: string; animate: boolean }) {
    const keep = new Set(nodes.map(node => node.options.id as string))
    const selected: any[] = slate.getSelectedNodes?.() ?? []
    slate.withPolicyAuthority(() => {
      for (const [id, node] of [...owned]) {
        if (keep.has(id)) continue
        for (const [linkId, link] of [...links]) {
          if (link.parentId !== id && link.childId !== id) continue
          link.parent.relationships?.removeAssociation(linkId)
          links.delete(linkId)
        }
        slate.deselectNode?.(node)
        node.editor?.cancelInline?.()
        owned.delete(id)
        drawn.delete(id)
        const name = drawnAs.get(id)
        if (name) { drawnAs.delete(id); standIn.delete(name) }
        slate.nodes.remove(id)
      }
      for (const { options: v1 } of nodes) {
        const id = v1.id as string
        const node = owned.get(id)
        if (!node?.svgGroup) continue
        const before = drawn.get(id) ?? {}
        const editing = node.editor?.isInlineEditing?.()
        if (v1.fontSize !== before.fontSize || v1.foregroundColor !== before.foregroundColor || v1.fontWeight !== before.fontWeight ||
          v1.textOpacity !== before.textOpacity || v1.textYAlign !== before.textYAlign || v1.textXAlign !== before.textXAlign) {
          node.options.fontSize = v1.fontSize
          node.options.fontColor = v1.foregroundColor
          // Bold headers come and go with the board's look (and its undo), not only when a note is made.
          node.options.fontWeight = v1.fontWeight
          // A write card's invitation is drawn quieter than the words written in it.
          if (v1.textOpacity !== before.textOpacity) node.options.textOpacity = v1.textOpacity ?? 1
          if (v1.textYAlign !== before.textYAlign) node.options.textYAlign = v1.textYAlign
          if (v1.textXAlign !== before.textXAlign) node.options.textXAlign = v1.textXAlign ?? 'center'
          node.applyTextStyle?.()
        }
        // The size first, so new words wrap to the note's new width (a counter's pill widening for a refusal).
        if (v1.width !== before.width || v1.height !== before.height || (v1.vectorPath && v1.vectorPath !== before.vectorPath)) {
          if (v1.vectorPath) {
            node.options.width = v1.width
            node.options.height = v1.height
            node.setShape?.(node.options.shape, v1.vectorPath)
            if (behind(id)) node.toBack?.(false)
          } else node.setSize?.(v1.width, v1.height)
        }
        if (v1.text !== before.text && !editing) node.setText?.(v1.text)
        if (v1.backgroundColor !== before.backgroundColor) node.setColors?.(v1.backgroundColor)
        if (v1.borderColor !== before.borderColor || v1.borderWidth !== before.borderWidth || v1.borderStyle !== before.borderStyle) {
          node.options.borderColor = v1.borderColor
          node.options.borderWidth = v1.borderWidth
          node.options.borderStyle = v1.borderStyle
          node.applyBorder?.()
        }
        const placed = v1.xPos !== before.xPos || v1.yPos !== before.yPos ||
          Math.abs((node.options.x ?? 0) - v1.xPos) > 0.5 || Math.abs((node.options.y ?? 0) - v1.yPos) > 0.5
        // The held card is under the pointer; the engine settles it or glides it back.
        if (id !== (how.skip && noteId(workshopNodeIds.card(how.skip))) && id !== (how.grip && noteId(how.grip)) && placed) {
          // A selected note takes its outline with it (a card staged or moved from the
          // keyboard, or moved by a new model, is still the selection). The outline is
          // put away while the note glides and comes back where it comes to rest, as
          // after a drag, so it is never left round the place the note has just left.
          const glide = how.animate && !prefersReducedMotion() ? 180 : 0
          const outline = selected.includes(node) ? () => {
            if (!destroyed && owned.get(id) === node && (slate.getSelectedNodes?.() ?? []).includes(node)) slate.updateSelectionResizeRotate?.()
          } : undefined
          if (outline && glide && selected.length === 1) node.resizeRotate?.disable?.()
          node.position(v1.xPos, v1.yPos, outline, undefined, glide)
        }
        const label = accessibleName(how.model, id)
        if (label && node.svgGroup.node.getAttribute('aria-label') !== label) node.svgGroup.node.setAttribute('aria-label', label)
        if (proposed.has(id)) node.svgGroup.node.setAttribute('data-workshop-proposed', '')
        else node.svgGroup.node.removeAttribute('data-workshop-proposed')
        node.svgGroup.node.toggleAttribute?.('data-workshop-focused', focused)
        node.svgGroup.node.toggleAttribute?.('data-workshop-draft', draft)
        // What the outline colours say, said in the document too: which lanes take the card in hand.
        const part = kindOf(id)
        if (part?.kind === 'column') {
          const drop = drops.get(part.key)
          if (drop) node.svgGroup.node.setAttribute('data-workshop-drop', drop)
          else node.svgGroup.node.removeAttribute('data-workshop-drop')
        }
        if (part?.kind === 'handle') node.svgGroup.front?.()
        hitBox(node, v1)
        drawn.set(id, { ...v1 })
      }
      const wantedLinks = new Map<string, Record<string, any>>()
      for (const node of nodes) for (const link of node.relationships.associations) wantedLinks.set(link.id as string, link)
      for (const [linkId, link] of [...links]) {
        if (wantedLinks.has(linkId) && owned.get(link.parentId) === link.parent && owned.get(link.childId) === link.child) continue
        link.parent.relationships?.removeAssociation(linkId)
        links.delete(linkId)
      }
      for (const [linkId, link] of wantedLinks) {
        if (links.has(linkId)) continue
        const parent = owned.get(link.parentId), child = owned.get(link.childId)
        if (!parent?.relationships || !child?.svgGroup) continue
        parent.relationships.addAssociation(child, v1AssociationToV2(link))
        links.set(linkId, { parentId: link.parentId, childId: link.childId, parent, child })
      }
      drawLines(how.model)
    })
    paintLayer(how.model)
    paintCues()
    chromeShown = how.model
    paintChrome()
    syncReveal(how.model)
    slate.notifyNodeChanged?.()
  }

  /** The board on show the chrome was last drawn from. */
  let chromeShown: Workshop | null = null
  /** Whether the board is drawn for a phone (one column per row, or a kit's narrow layout). */
  function narrowNow() { return Boolean(drawnLayout.narrow) || drawnLayout.lanesPerRow === 1 }
  /** The chrome options for the board as drawn now. */
  function chromeOptions() {
    // The room the board keeps on its slate (the widest it can become): its name may use that before it is shortened.
    let room: number | undefined
    try { room = workshopReserve(value, {}, kit).width } catch { room = undefined }
    return { layout: drawnLayout, focused, draft, scale: chromeScale, tagScale: chromeTagScale, narrow: narrowNow(), room, ...(lesson && { lesson }) }
  }
  /** The chrome's scale and its frame's tags' scale at the zoom now (boardChrome.ts). */
  function chromeScalesNow() {
    // A still picture's chrome scales with its board, as an export's does (and one whose host keeps it at size).
    if (chromeCap === 1) return [1, 1]
    const zoom = zoomNow(), k = Math.min(chromeCap, chromeScaleAt(zoom))
    // On a phone "Done" is a finger's size; a draft's tag is no button, so it only keeps its size.
    return [k, Math.round(chromeTagScaleAt(zoom, narrowNow() && !draft, k) * 20) / 20]
  }
  /** Draw the board's chrome from the board on show: its title and legend, its badges, and its frame. */
  function paintChrome() {
    if (!chrome || destroyed) return
    ;[chromeScale, chromeTagScale] = chromeScalesNow()
    const shown = chromeShown ?? value
    const drawnBox = kit ? kit.places(shown, drawnLayout) : workshopLanePlaces(shown, { layout: drawnLayout })
    const places = kit || shown.lanes[0]?.station ? undefined : (drawnBox as ReturnType<typeof workshopLanePlaces>).places
    // The first of the board's notes in the canvas: the chrome goes just under it.
    let first: Element | null = null
    for (const node of owned.values()) {
      const element: Element | undefined = node.svgGroup?.node
      if (element?.parentNode && (!first || element.compareDocumentPosition(first) & 4)) first = element
    }
    chrome.draw({ board: shown, scope, origin, size: { width: drawnBox.width, height: drawnBox.height }, ...chromeOptions(), places, under: first, maxScale: chromeCap,
      ...(options.onFocusDone && { onDone: () => tell(options.onFocusDone) }) })
    // A kit's columns are its column parts (a pipeline's stages), each with its name and caption: the controls stand
    // beside those words as on a board's columns, never on them (laneHeader.ts).
    const kitColumns = kit ? ruleControlsLayoutOf((drawnBox as { parts: PartPlace[] }).parts, drawnBox.width, drawnBox.height).places : undefined
    const laneColumns = places?.map(place => ({ ...place, ...workshopLaneHeader(shown, place, style) }))
    controlsAt = { places: laneColumns ?? kitColumns, width: drawnBox.width, height: drawnBox.height }
    paintControls()
  }

  /** Whether one of this board's notes is selected now. */
  function selectedHere() {
    const selected: any[] = destroyed ? [] : slate.getSelectedNodes?.() ?? []
    return selected.some(node => owned.get(node.id) === node)
  }
  /** Draw the rule controls, or take them away: only for a board that can be played, never for a draft, a still or a proposal. */
  function paintControls() {
    const hooks = ruleControlsHooks
    const shown = chromeShown ?? value
    const wanted = Boolean(hooks && controlsAt && !destroyed && !readOnly && !draft && !still && !proposal && !answering && controlsMode !== 'off' &&
      (controlsMode === 'always' || focused || selectedHere()))
    if (!wanted) { controlsLayer?.remove(); controlsLayer = null; return }
    let list: unknown[]
    try { list = hooks!.controls(shown, controlsAt!, { scale: Math.min(2, chromeScale), finger: narrowNow() }) } catch { list = [] }
    if (!controlsLayer) {
      controlsLayer = hooks!.draw(slate, scope ?? "main", list as any[], { origin, announce: (text: string) => slate.announce?.(text),
        onRuleEdit: (edits, sentence) => {
          if (destroyed || readOnly || !options.onRuleEdit) return false
          const answer = tell(options.onRuleEdit, edits, sentence)
          return answer instanceof Promise ? answer.then(Boolean, () => false) : Boolean(answer)
        } })
    } else controlsLayer.update(list as any[], origin)
  }

  /**
   * The chrome's words stay readable however far out the view is: at a zoom under 75% they grow (chromeScaleAt), so a
   * board's name is about 12px on screen even in an overview of many boards; a frame's tags never shrink on screen, and on a
   * phone "Done" stays a finger's size. Drawn again once the view settles.
   */
  function watchChromeZoom() {
    const svg: Element | undefined = slate.canvas?.node
    const scalesNow = chromeScalesNow
    ;[chromeScale, chromeTagScale] = scalesNow()
    if (chromeCap === 1 || !chrome || !svg || typeof MutationObserver === 'undefined') return
    let timer: ReturnType<typeof setTimeout> | null = null
    const observer = new MutationObserver(() => {
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => {
        timer = null
        const [k, tagK] = scalesNow()
        if (destroyed || (k === chromeScale && tagK === chromeTagScale)) return
        chromeScale = k
        chromeTagScale = tagK
        paintChrome()
      }, 120)
    })
    observer.observe(svg, { attributes: true, attributeFilter: ['viewBox'] })
    stopWatchingChromeZoom = () => { observer.disconnect(); if (timer) clearTimeout(timer) }
  }

  /** The board on show the layer was last drawn from. */
  let layerShown: Workshop | null = null
  /** The card a note of this board belongs to (a card, or one of a plan's grips). */
  function focusOfNote(id: string): string | null {
    const part = kindOf(id)
    if (!part) return null
    if (part.kind === 'card') return part.key
    return kit?.cardOfPart?.(value, nameOf(id)!) ?? null
  }
  /** The card the person is on: held by a grip, held, under the pointer, or the one selected. */
  function focusNow(): string | null {
    if (grip) return kit?.cardOfPart?.(value, grip.name) ?? null
    if (held) return held.cardId
    if (hovered) return hovered
    const selected: any[] = destroyed ? [] : slate.getSelectedNodes?.() ?? []
    return selected.length === 1 && owned.get(selected[0].id) === selected[0] ? focusOfNote(selected[0].id) : null
  }
  let layerFocus: string | null = null
  /** The selection or the pointer moved to another card: the layer redraws (a plan's grips follow). */
  function refocus() {
    if (destroyed || !layer || !layerShown) return
    if (focusNow() === layerFocus) return
    paintLayer(layerShown)
  }

  function paintLayer(shown: Workshop) {
    if (layer) {
      layerShown = shown
      layerFocus = focusNow()
      // Under every note but the lane columns, drawn from what is on show.
      // The lane column drawn last (columns are sent to the back one by one, so not the last lane's).
      const above = value.lanes.map(lane => owned.get(noteId(workshopNodeIds.column(lane.id)))?.svgGroup?.node as Element | undefined)
        .reduce<Element | null>((top, node) => !node ? top : !top || top.compareDocumentPosition(node) & 4 ? node : top, null)
      const seen = slate.canvas?.viewbox?.()
      const view = seen && [seen.x, seen.y, seen.width, seen.height].every(Number.isFinite)
        ? { x: seen.x - origin.x, y: seen.y - origin.y, width: seen.width, height: seen.height } : null
      layer.draw(value, shown === value ? null : shown, { origin, layout: drawnLayout, above, view, announce: text => slate.announce?.(text), focus: layerFocus,
        boardFocused: focused, picked, onPick: pickPath, gripSize, release: released, earlier, answering,
        clamp: grip?.last?.clampedReason ? { name: grip.name, text: grip.last.clampedReason }
          : held?.outcome.kind === 'candidate' && held.outcome.said ? { name: 'card-' + held.cardId, text: held.outcome.said }
          : !grip && gripRefusal ? { name: gripRefusal.name, text: gripRefusal.reason } : null,
        refused: Boolean(grip?.last?.refusal) || (!grip && Boolean(gripRefusal)),
        onUnlink: (cardId, waitsOn) => {
          if (readOnly || proposal || held || grip || viewer()) return
          // A map's path in focus: removed (cardId is where it leads, waitsOn where it starts).
          const edit: WorkshopEdit = value.lanes[0]?.station ? { kind: 'disconnect_stations', from: { id: waitsOn }, to: { id: cardId } }
            : { kind: 'unlink_tasks', card: { id: cardId }, waitsOn: { id: waitsOn } }
          const result = applyWorkshopEdits(value, [edit])
          if ('refused' in result) slate.announce?.(result.refused.reason)
          else commitKit(result.workshop, value.lanes[0]?.station ? { laneId: waitsOn } : { cardId })
        } })
    }
  }

  /** Board coordinates (world units from the artwork's origin) of a world point. */
  function local(point: WorldPoint) {
    return { x: point.x - origin.x, y: point.y - origin.y }
  }

  /** On a plan, the offer with the day under `point`, so the card starts where the note was let go (the plan snaps it by its rules). */
  function dated(offer: WorkshopNoteOffer, point: WorldPoint): WorkshopNoteOffer {
    const day = kit?.noteDay?.(value, local(point), drawnLayout)
    if (typeof day === 'number' && Number.isFinite(day)) offer.day = day
    return offer
  }

  /** On a grid sheet, the offer with the cell under `point`, so the note becomes a tile in the cell it was let go on. */
  function celled(offer: WorkshopNoteOffer, point: WorldPoint): WorkshopNoteOffer {
    const cell = kit?.noteCell?.(value, local(point), drawnLayout)
    if (cell) offer.cell = cell
    else delete offer.cell
    return offer
  }

  /** The size of a board as drawn now, and (for a kit) its parts. */
  function geometry(model: Workshop) {
    if (kit) return kit.places(model, drawnLayout)
    return { ...workshopLanePlaces(model, { layout }), parts: [] as PartPlace[] }
  }

  /** A kit part's box in board coordinates, with the shape a lane place has. */
  function partBox(model: Workshop, name: string) {
    const part = kit!.places(model, drawnLayout).parts.find(item => item.name === name)
    return part ? { x: part.x, y: part.y, width: part.width, height: part.height } : undefined
  }

  /** The notes for a model: the kit's parts, or the lanes and cards of workshopToSlate. */
  /** The slate's zoom now (screen px per board unit), or 1 before it can say. */
  function zoomNow(): number {
    try { const zoom = slate.getZoom?.(); return typeof zoom === 'number' && zoom > 0 ? zoom : 1 } catch { return 1 }
  }

  /**
   * While a map is in focus its grips and path hit areas stay a finger's size on screen: the host fits the board
   * after putting it in focus (a phone shows it at about half size) and a person may zoom, so once the view has
   * settled the grips are drawn again at the new size. Never while a grip or a card is held.
   */
  function watchGripZoom() {
    stopWatchingZoom?.()
    stopWatchingZoom = null
    gripSize = mapGripSize(zoomNow())
    const svg: Element | undefined = slate.canvas?.node
    if (!mapGripsShown() || !svg || typeof MutationObserver === 'undefined') return
    let timer: ReturnType<typeof setTimeout> | null = null
    const settle = () => {
      timer = null
      if (destroyed || !mapGripsShown()) return
      if (grip || held) { timer = setTimeout(settle, 250); return }
      const next = mapGripSize(zoomNow())
      if (Math.abs(next - gripSize) < 2) return
      gripSize = next
      draw(proposal ?? value)
    }
    const observer = new MutationObserver(() => { if (timer) clearTimeout(timer); timer = setTimeout(settle, 200) })
    observer.observe(svg, { attributes: true, attributeFilter: ['viewBox'] })
    stopWatchingZoom = () => { observer.disconnect(); if (timer) clearTimeout(timer) }
  }

  /** Whether a map shows its path grips: in focus, for a person who may change it. */
  function mapGripsShown() {
    return !kit && Boolean(value.lanes[0]?.station) && focused && !readOnly && !proposal && !viewer()
  }

  /**
   * A map's grip held (in focus): over a step the map shows the path it would make, or holds and says why it
   * cannot; let go, it is one change, the path edits chat and exec make. Over no step (or a link grip over its
   * own step) nothing changes.
   */
  function mapGripDrag(name: string): ((point: { x: number; y: number }) => HandleResult) | null {
    const grip = mapGripOf(name)
    if (!grip || !mapGripsShown()) return null
    const start = value
    return point => {
      const at = mapStationAt(start, point)
      const drop = mapPathDrop(start, grip, grip.kind === 'link' && at === grip.from ? null : at)
      return drop.next ? { next: drop.next } : { next: start, clampedReason: drop.refusal!, refusal: drop.refusal! }
    }
  }

  /** A map's path picked outside focus: it is the selection, outlined, and the host offers "Change this board". */
  function pickPath(key: string) {
    if (destroyed || focused) return
    // The slate's selection goes first (its change reports the selection afresh), then the path is picked.
    const selected: any[] = slate.getSelectedNodes?.() ?? []
    pickCleared = new Set(selected.map((node: any) => node.id))
    picked = key
    if (selected.length) slate.clearSelection?.()
    if (layerShown) paintLayer(layerShown)
    reportSelection()
    const [from, to] = key.split('>')
    const name = (id: string) => value.lanes.find(lane => lane.id === id)?.label ?? id
    slate.announce?.(`Path from ${name(from)} to ${name(to)}. A map's paths stay as they are; change this board to edit them.`)
  }

  function notesOf(model: Workshop, rows?: number[]): NodeJSON[] {
    if (!kit) {
      const nodes = workshopToSlate(model, { native: true, origin, rows, layout, style }).nodes
      // A map in focus shows its path grips (from the committed map, so a held grip is never taken away under the pointer).
      return mapGripsShown() ? [...nodes, ...mapGripNotes(value, origin, gripSize)] : nodes
    }
    // A business board's rules are its chrome (boardChrome.ts): a legend above the board, never a note.
    return kit.notes(model, drawnLayout, origin, style)
  }

  /**
   * Commit a business board's change: the edits between the boards, made by the reducer every surface
   * uses, so a drag can never keep what the rules would refuse. False when nothing was kept.
   */
  function commitKit(next: Workshop, ids: { cardId?: string; laneId?: string }, skip?: string): boolean {
    // A map's grips change its paths: the path edits between the maps (chat's and exec's).
    const edits = kit ? kit.editsBetween(value, next) : mapEditsBetween(value, next)
    if (!edits.length) return false
    const result = applyWorkshopEdits(value, edits)
    if ('refused' in result) {
      slate.announce?.(result.refused.reason)
      tell(options.onRefuse, { ...ids, laneId: result.refused.laneId, reason: result.refused.reason })
      return false
    }
    value = result.workshop
    draw(value, { skip })
    slate.announce?.(result.report.edits.map(edit => edit.said).join(' '))
    tell(options.onChange, saved(value), { ...ids, edits })
    return true
  }

  /** What a screen reader calls a lane or a card: its name, and for a lane how full it is. A lane's counter pill shows
   * "2 / 3" and is named in words, as its lane is ("Went well, 2 of 3"). */
  function accessibleName(model: Workshop, id: string) {
    const target = kindOf(id)
    if (target?.kind === 'lane' || target?.kind === 'caption') {
      // A map's station shows its token itself: it draws no counter to name.
      if (target.kind === 'caption' && model.lanes.some(item => item.station)) return null
      const lane = model.lanes.find(item => item.id === target.key)
      return lane ? `${lane.label}, ${workshopLaneSpoken(model, lane.id)}` : null
    }
    if (target?.kind === 'card') {
      const card = model.cards.find(item => item.id === target.key)
      const own = card && kit?.cardName?.(model, card.id)
      if (own) return own
      const lane = card && model.lanes.find(item => item.id === card.laneId)
      return card && lane ? `${card.label || 'Empty card'}, in ${lane.label}${kit?.cardKeys ? '. ' + kit.cardKeys : ''}` : null
    }
    return target?.kind === 'handle' ? (kit ? kit.label?.(model, nameOf(id)!) ?? null : mapGripLabel(model, nameOf(id)!)) : null
  }

  function slotOf(model: Workshop, nodeId: string) {
    const options = notesOf(model).find(node => node.options.id === nodeId)?.options
    return options ? { x: options.xPos as number, y: options.yPos as number } : null
  }

  function cancelGestures() {
    if (held || grip) slate.cancelGovernedDrag?.('host')
    held = null
    grip = null
    if (staged) { staged = null; tell(options.onPreview, null) }
    endFlash(false)
  }

  return {
    toCanvas(cardId: string) {
      if (destroyed || readOnly || viewer() || answering) return 'This workshop is view-only here.'
      if (!value.cards.some(card => card.id === cardId)) return 'That card is no longer on the board.'
      const reason = workshopCardAsNoteRefusal(value, cardId)
      if (reason) return reason
      if (staged) clearStaged()
      // A proposal on show (the conversation's own preview of this) gives way to the board.
      if (proposal) { cancelGestures(); proposal = null; draw(value); slate.refreshGovernance?.() }
      // Just beside the board, level with where the card is drawn.
      const { width } = geometry(value)
      const drawnCard = owned.get(noteId(workshopNodeIds.card(cardId)))?.options
      const card = value.cards.find(item => item.id === cardId)
      // The note is as big as the note the card was made from, or as the card.
      release(cardId, besideSpot({ x: origin.x + width + 32, y: drawnCard?.y ?? origin.y,
        width: card?.asNote?.width ?? drawnCard?.width ?? 228, height: card?.asNote?.height ?? drawnCard?.height ?? 76 }))
      return null
    },
    get value() { return value },
    get origin() { return { ...origin } },
    get layout() { return { ...layout } },
    get bounds() {
      const { width, height } = geometry(value)
      return { x: origin.x, y: origin.y, width, height }
    },
    get frame() {
      const { width, height } = geometry(value)
      if (!chrome) return { x: origin.x, y: origin.y, width, height }
      // At full size (scale 1), whatever the zoom now: a host fits the view to this box, and the chrome's type only
      // grows once the view is zoomed out, so the box never depends on the view it is about to set. A frame's tags are
      // taken at their size at 100% (on a phone, a finger's).
      const box = boardChromeBox(value, { width, height }, { ...chromeOptions(), scale: 1, tagScale: chromeTagScaleAt(1, narrowNow() && !draft) })
      return { x: origin.x + box.x, y: origin.y + box.y, width: box.width, height: box.height }
    },
    frameAt(zoom: number) {
      const { width, height } = geometry(value)
      if (!chrome) return { x: origin.x, y: origin.y, width, height }
      // A still picture's chrome keeps its size (chromeScalesNow); a live board's grows up to its cap.
      const k = Math.min(chromeCap, chromeScaleAt(zoom))
      const box = boardChromeBox(value, { width, height }, { ...chromeOptions(), scale: k, tagScale: chromeCap === 1 ? 1 : Math.round(chromeTagScaleAt(zoom, narrowNow() && !draft, k) * 20) / 20 })
      return { x: origin.x + box.x, y: origin.y + box.y, width: box.width, height: box.height }
    },
    get focused() { return focused },
    setRelease(next) {
      if (destroyed) return
      released = next ?? null
      syncReveal(chromeShown ?? value)
      if (layerShown) paintLayer(layerShown)
    },
    setEarlier(next) {
      if (destroyed) return
      earlier = next ?? null
      if (layerShown) paintLayer(layerShown)
    },
    setFocused(next) {
      if (destroyed) return
      const was = focused
      focused = Boolean(next)
      for (const node of owned.values()) node.svgGroup?.node?.toggleAttribute?.('data-workshop-focused', focused)
      if (was === focused) return
      // In focus a map's paths are editable (its grips, a path removed by a click) and a plan's span grips say
      // what they are: drawn again. A path picked outside focus is the one being changed now.
      if (picked) { picked = null; queueMicrotask(reportSelection) }
      if (!kit && value.lanes[0]?.station) { cancelGestures(); watchGripZoom(); draw(proposal ?? value) }
      else if (layerShown) paintLayer(layerShown)
      paintChrome()
    },
    pulse() {
      return !destroyed && Boolean(chrome?.pulse())
    },
    get written() { return Object.fromEntries(written) },
    setControls(mode) {
      if (destroyed) return
      controlsMode = mode === 'always' || mode === 'selected' ? mode : 'off'
      paintControls()
    },
    setLayout(next) {
      if (destroyed) throw new Error('This workshop has been detached.')
      const wantedLayout = layoutOf(next, lesson)
      if (kit) kit.places(value, wantedLayout)
      else workshopLanePlaces(value, { layout: wantedLayout })
      if (JSON.stringify(wantedLayout) === JSON.stringify(layout)) return
      cancelGestures()
      layout = wantedLayout
      draw(proposal ?? value)
    },
    whenDrawn: () => pending,
    update(next) {
      if (destroyed) throw new Error('This workshop has been detached.')
      const model = validateWorkshop(next)
      cancelGestures()
      value = model
      const wasReadOnly = readOnly
      readOnly = wantedReadOnly || kitless(value)
      draw(proposal ?? value)
      if (readOnly !== wasReadOnly) slate.refreshGovernance?.()
    },
    preview(candidate) {
      if (destroyed) throw new Error('This workshop has been detached.')
      const model = candidate ? validateWorkshop(candidate) : null
      cancelGestures()
      proposal = model
      paintControls()
      draw(proposal ?? value)
      slate.refreshGovernance?.()
    },
    refuse(laneId, reason) {
      const lane = value.lanes.find(item => item.id === laneId)
      if (destroyed || !lane) return
      endFlash(false)
      flash = { laneId, reason, timer: setTimeout(() => endFlash(), 1500) }
      showCurrent()
      slate.announce?.(`${lane.label}: ${reason}`)
    },
    setReadOnly(next) {
      wantedReadOnly = Boolean(next)
      const effective = wantedReadOnly || kitless(value)
      if (destroyed || readOnly === effective) return
      cancelGestures()
      readOnly = effective
      paintControls()
      draw(proposal ?? value)
      slate.refreshGovernance?.()
    },
    destroy() {
      if (destroyed) return
      cancelGestures()
      destroyed = true
      boardsOnSlate.get(slate)?.delete(handOff)
      stopWatchingZoom?.()
      stopWatchingChromeZoom?.()
      chrome?.destroy()
      ruleControlBoards.delete(paintControlsSoon)
      controlsLayer?.remove()
      controlsLayer = null
      if (gripRefusal) clearTimeout(gripRefusal.timer)
      slate.element?.removeEventListener?.('pointerdown', onPress, true)
      slate.element?.removeEventListener?.('pointermove', onAim)
      slate.element?.removeEventListener?.('focusin', onFocusIn)
      slate.element?.removeEventListener?.('focusout', onFocusOut)
      slate.element?.ownerDocument?.removeEventListener?.('keydown', onEscape)
      if (aimFrame) cancelAnimationFrame(aimFrame)
      armed = null
      cues.destroy()
      if (tapTimer) clearTimeout(tapTimer)
      slate.element?.ownerDocument?.removeEventListener?.('pointerup', onLift, true)
      slate.element?.ownerDocument?.removeEventListener?.('pointercancel', onLost, true)
      stopWatchingSelection?.()
      // The notes a reveal hid are the slate's own: they are shown again as the board goes.
      for (const [id, at] of revealed) if (at !== 1) slate.nodes?.one?.(id)?.setNoteOpacity?.(1, { duration: 0 })
      for (const id of revealed.keys()) slate.nodes?.one?.(id)?.svgGroup?.node?.removeAttribute?.('data-workshop-reveal')
      revealed.clear()
      if (layer) slate.element?.removeEventListener?.('pointerover', onHover)
      slate.withPolicyAuthority(() => {
        for (const [lineId, was] of drawnLines) if (slate.nodes.one(was.holder.id) === was.holder) was.holder.relationships?.removeAssociation?.(lineId)
        for (const [linkId, link] of links) link.parent.relationships?.removeAssociation(linkId)
        for (const [id, node] of owned) {
          slate.deselectNode?.(node)
          node.editor?.cancelInline?.()
          if (slate.nodes.one(id) === node) slate.nodes.remove(id)
        }
      })
      links.clear()
      drawnLines.clear()
      owned.clear()
      drawn.clear()
      standIn.clear()
      drawnAs.clear()
      releasePolicy()
      layer?.destroy()
      reselecting = false
      reportSelection()
      slate.notifyNodeChanged?.()
    },
  }
}

/**
 * Call a host callback. One that throws is reported and otherwise ignored: by then
 * the workshop has already made up its mind, and its notes must end up where its
 * model says whatever becomes of the host's own code.
 */
/**
 * The board as a host saves it: without the tally counts it was handed (tally.ts), which are one screen's, derived
 * from everyone's answers, and never part of the board everyone shares.
 */
function saved(board: Workshop): Workshop {
  if (!board.tally && !board.truth) return board
  // Nor the truth a reveal draws (one learner's).
  const { tally: _tally, truth: _truth, ...rest } = board
  return rest
}

function tell<A extends unknown[], R>(callback: ((...args: A) => R) | undefined, ...args: A): R | undefined {
  try {
    return callback?.(...args)
  } catch (error) {
    console.error('WORKSHOP: a host callback threw', error)
    return undefined
  }
}

/** Run `failed` when a host's answer to a change is a promise of false: it could not save it. */
/**
 * Hear what a host's save of a change came to: `refused` when it says false, `taken` when it
 * says someone else made the same trade first. Nothing happens for any other answer.
 */
function watch(answer: unknown, refused?: () => void, taken?: () => void) {
  if (!answer || typeof (answer as any).then !== 'function') return
  ;(answer as Promise<unknown>).then(saved => {
    if (saved === false) refused?.()
    else if (saved === 'taken') taken?.()
  }, () => undefined)
}

/** The card an override's edit moves, by id (kits name cards by id). */
function cardOfEdit(edit: WorkshopEdit): string | null {
  const ref = 'card' in edit ? (edit as { card: unknown }).card : null
  return ref && typeof ref === 'object' && typeof (ref as { id?: unknown }).id === 'string' ? (ref as { id: string }).id : null
}

function sameOutcome(a: Outcome, b: Outcome) {
  // The committed board does not change while a card is held, so the same lane means the same candidate
  // (a business board's candidates differ within a lane too: a task slid along its row).
  if (a.kind === 'candidate' && b.kind === 'candidate') return a.said === b.said && (a.next === b.next || JSON.stringify(a.next) === JSON.stringify(b.next))
  return a.kind === b.kind && (a as any).laneId === (b as any).laneId && (a as any).reason === (b as any).reason
}

/** Only the layout fields a board uses. */
function layoutOf(input?: WorkshopBoardLayout, lesson = false): WorkshopBoardLayout {
  const out: WorkshopBoardLayout = lesson ? { lesson: true } : {}
  if (input?.lanesPerRow !== undefined) out.lanesPerRow = input.lanesPerRow
  if (input?.narrow) out.narrow = true
  if (input?.width !== undefined) out.width = input.width
  if (input?.laneWidth !== undefined) out.laneWidth = input.laneWidth
  if (input?.writeCardHeight !== undefined) out.writeCardHeight = input.writeCardHeight
  return out
}



/** To the right of whatever the slate already holds, level with its top; a small margin on an empty slate. */
function besideExistingContent(slate: any) {
  const nodes: any[] = slate.nodes?.allNodes ?? []
  if (!nodes.length) return { x: 40, y: 40 }
  let right = -Infinity, top = Infinity
  for (const node of nodes) {
    right = Math.max(right, (node.options.x ?? 0) + (node.options.width ?? 0))
    top = Math.min(top, node.options.y ?? 0)
  }
  return { x: Math.round(right + 80), y: Math.round(top) }
}
