// slateboxjs/boards/still: one renderer for a slate's boards anywhere it is shown read-only (the app's slate cards and
// previews, the library gallery, the marketing site), with the same attachWorkshop and kits the live canvas uses
// (library spec §7.2; owner, 2026-11-23: "the preview should match the final view").
//
// A still is the board read-only, its chrome at the board's size; a draft (a library preview) wears its dashed frame.
// Both are laid out as a desktop canvas shows them, whatever the size of the card they are drawn into.
//
// The renderer imports nothing from the rest of the engine. The host hands it loaders (createStillRenderer): the workshop
// model (attachWorkshop), the kits (slateboxjs/boards, slateboxjs/boards/nest), the rulebook and the canvas (Slate), each
// fetched on first need. So the host keeps one copy of each module and of the rule registry, a page that never draws a
// board never loads them, and the package's CommonJS build (which turns an engine-internal import() into a require a
// bundler would load at once) carries no import at all. The app passes import('slateboxjs/boards') and friends; the
// marketing site passes its own engine files (assets/engine/*.mjs).
import type { Workshop, WorkshopNoteStyle, AttachedWorkshop } from '../workshops/model'

type Box = { x: number; y: number; width: number; height: number }
type Point = { x: number; y: number }

/** The boards drawn by a kit of their own (slateboxjs/boards); a nested board's kit is a chunk of its own too. */
export const KIT_KINDS = ['launch-plan', 'hiring-plan', 'pipeline', 'budget', 'nest', 'grid', 'axis']

// How a board's lanes and cards look on a slate: the family, size and corners of the note a new slate starts with, with
// dark text because lanes keep the workshop's own pale fills. Cards are drawn as the slate's own notes (workshopStyle).
export const workshopNoteStyle = {
  fontFamily: 'Manrope',
  fontSize: 18,
  laneFontSize: 20,
  captionFontSize: 14,
  textColor: '#1d2b2a',
  borderColor: '#c5ccc4',
  borderWidth: 1,
  cornerRadius: 10,
}

const lanePitch = 244
const finite = (value: unknown): value is number => Number.isFinite(value)

/**
 * How many lanes sit side by side on a canvas this wide. One to a row on a phone, so card text stays at its full size;
 * on a wider canvas as many as fit at 70% or more. A map keeps its stations where its author put them.
 */
export function lanesPerRow(width: number, workshop: any): number | undefined {
  const lanes = workshop?.lanes?.length ?? 0
  if (!lanes || workshop.lanes[0].station) return undefined
  if (width < 600) return 1
  const fit = Math.floor(width / (lanePitch * 0.7))
  return fit >= lanes ? undefined : Math.max(2, fit)
}

/**
 * Where a slate's first board sits when the slate has not recorded a place for it: to the right of the slate's own
 * notes, level with their top, or near the corner of an empty slate. The same rule attachWorkshop applies on the canvas.
 */
export function workshopOrigin(options: any, nodes: any[] | undefined): Point {
  const saved = options?.workshopOrigin
  if (finite(saved?.x) && finite(saved?.y)) return { x: saved.x, y: saved.y }
  const notes = (nodes ?? []).filter(node => finite(node?.options?.xPos) && finite(node?.options?.yPos))
  if (!notes.length) return { x: 40, y: 40 }
  const right = Math.max(...notes.map(({ options: o }) => o.xPos + (Number(o.width) || 0)))
  const top = Math.min(...notes.map(({ options: o }) => o.yPos))
  return { x: Math.round(right + 80), y: Math.round(top) }
}

/** A note's type size as the canvas reads it: a number of pixels, or "14pt" as a new slate stores it. */
function pixels(size: unknown): number | undefined {
  if (typeof size === 'number') return size
  const match = /^([\d.]+)\s*(pt|px)?$/.exec(String(size ?? '').trim())
  if (!match) return undefined
  return Math.round(Number(match[1]) * (match[2] === 'pt' ? 4 / 3 : 1))
}

type ModelModule = typeof import('../workshops/model')
type ModelParts = Pick<ModelModule, 'attachWorkshop' | 'rulebookLoaded' | 'DEFAULT_NOTE_STYLE' | 'workshopCardLookOf'> & Partial<Pick<ModelModule, 'DEFAULT_CARD_LOOK'>> & { boardChromeStyles?: string }
type KitsModule = { kitFor(kind: string): unknown; boardLayoutFor(width: number): any }

/** What the renderer is given by its host: a loader for each part of the engine it draws with. */
export interface StillModules {
  /** slateboxjs/workshops/model */
  model: () => Promise<ModelParts>
  /** slateboxjs/boards (the business boards' kits) */
  boards: () => Promise<KitsModule>
  /** slateboxjs/boards/nest (the nested boards' kit; registers itself with the kits) */
  nest: () => Promise<unknown>
  /** slateboxjs/boards/grid (the grid sheet's kit; registers itself with the kits). Needed only to draw a grid sheet. */
  grid?: () => Promise<unknown>
  /** slateboxjs/boards/axis (a timeline's, estimate's or spectrum's kit; registers itself with the kits). Needed only to draw an axis board. */
  axis?: () => Promise<unknown>
  /** slateboxjs/workshops/behaviour (the rulebook; registers itself with the model) */
  behaviour: () => Promise<unknown>
  /** slateboxjs (or slateboxjs/canvas): the canvas class renderStill draws on */
  Slate?: () => Promise<any>
  /** The host's type for lanes and captions (a page without Manrope passes its own family, e.g. 'Arial, sans-serif'). */
  noteStyle?: Partial<typeof workshopNoteStyle>
}

/**
 * What a card looks like on this slate: the slate's own first note with words on it, so a card and a note side by side
 * are the same kind of thing. A slate with no notes yet draws its cards in the card look (DEFAULT_CARD_LOOK: the sticky
 * paper, a deeper edge, rounded corners, a soft shadow), unless `plainCards` (a board made before the card look) says to
 * draw them as the plain engine note it drew then. A note's shadow (its shape effect) is the cards' too. Accepts stored
 * notes (xPos, foregroundColor, vectorPath, filters) and live ones (x, fontColor, shape, filters).
 */
export function workshopCardLook(nodes: any[] | undefined, model: Pick<ModelModule, 'DEFAULT_NOTE_STYLE' | 'workshopCardLookOf'> & Partial<Pick<ModelModule, 'DEFAULT_CARD_LOOK'>>, base: typeof workshopNoteStyle = workshopNoteStyle,
  { plainCards }: { plainCards?: boolean } = {}) {
  const note = followed(nodes)
  if (!note) {
    // At the app's reading size, so a card on a phone stays readable at 100%. A model from before the card look
    // (no DEFAULT_CARD_LOOK) draws the plain engine note it drew then.
    const card: any = model.DEFAULT_CARD_LOOK
    if (card && !plainCards) return { ...card, fontFamily: base.fontFamily, fontSize: base.fontSize }
    const plain: any = model.DEFAULT_NOTE_STYLE
    return { backgroundColor: plain.backgroundColor, textColor: plain.fontColor, fontFamily: plain.fontFamily, fontSize: base.fontSize,
      borderColor: plain.borderColor, borderWidth: plain.borderWidth, cornerRadius: 0 }
  }
  const rounded = [note.vectorPath, note.shape, note.shapeHint].some(value => /rounded/i.test(String(value ?? '')))
  const look: any = model.workshopCardLookOf({
    backgroundColor: note.backgroundColor, textColor: note.fontColor ?? note.foregroundColor, fontFamily: note.fontFamily,
    fontSize: pixels(note.fontSize), borderColor: note.borderColor, borderWidth: note.borderWidth,
  } as any)
  const effect = note.filters?.vect
  return look || rounded ? { ...look, cornerRadius: rounded ? base.cornerRadius : 0, ...(!plainCards && CARD_EFFECTS.includes(effect) && { effect }) } : undefined
}

/** The note a slate's cards follow: its first with words on it (never a comment note or a picture). */
const followed = (nodes: any[] | undefined) => (nodes ?? []).map(node => node?.options ?? {}).find(o => String(o.text ?? '').trim() && !o.isComment && !o.image)

/** The shape effects a card takes from the slate's note: its shadows. */
const CARD_EFFECTS = ['postItNote', 'dropShadow']

/**
 * The style a board is drawn in on a slate holding `nodes`: the lanes in the lane style, the cards as the slate's own
 * notes. `plainCards`: the board was made before the card look, and its cards are drawn as they were.
 */
export function workshopStyle(nodes: any[] | undefined, model: Pick<ModelModule, 'DEFAULT_NOTE_STYLE' | 'workshopCardLookOf'> & Partial<Pick<ModelModule, 'DEFAULT_CARD_LOOK'>>, base: typeof workshopNoteStyle = workshopNoteStyle,
  { plainCards }: { plainCards?: boolean } = {}): WorkshopNoteStyle {
  // (no note to follow: the look above is the default, and a board in the studio look gives its cards its own paper)
  return { ...base, card: workshopCardLook(nodes, model, base, { plainCards }), plainCards, cardDefault: !followed(nodes) }
}

const boardIdPattern = /^[a-z0-9]{1,12}$/
const isBoard = (record: any) => record?.model?.kind === 'workshop' && Boolean(record.model.workshop)
const order = (id: string) => Number(/^b(\d+)$/.exec(id)?.[1] ?? Infinity)

export interface StillBoard { id: string; workshop: Workshop; origin: Point | null }

/**
 * Every board a saved slate holds, first board first. The first board (creative) sits at options.workshopOrigin, or
 * beside the slate's notes when none is stored; each further board (boards.<id>, b2, b3, … in the order they were
 * added) at its own origin, null when not recorded.
 */
export function slateBoards(slate: any): StillBoard[] {
  const out: StillBoard[] = []
  if (isBoard(slate?.creative)) out.push({ id: 'main', workshop: slate.creative.model.workshop, origin: workshopOrigin(slate.options, slate.nodes) })
  const stored = slate?.boards && typeof slate.boards === 'object' && !Array.isArray(slate.boards) ? slate.boards : {}
  const further = Object.entries(stored).filter(([id, record]) => boardIdPattern.test(id) && id !== 'main' && isBoard(record))
    .sort(([a], [b]) => order(a) - order(b) || (a < b ? -1 : a > b ? 1 : 0))
  for (const [id, record] of further as [string, any][]) {
    out.push({ id, workshop: record.model.workshop, origin: finite(record.origin?.x) && finite(record.origin?.y) ? { x: record.origin.x, y: record.origin.y } : null })
  }
  return out
}

/** Whether a saved slate holds a board (its first in creative, any further in boards). */
export const holdsBoards = (slate: any) => slateBoards(slate).length > 0

/** A slate holding one board and nothing else: how a smart component (a library item's board) is drawn as a still. */
export function componentSlate(workshop: Workshop, name?: string): any {
  return { options: { name: name ?? (workshop as any)?.title ?? 'Board', workshopOrigin: { x: 40, y: 40 } }, nodes: [], creative: { model: { kind: 'workshop', workshop } } }
}

/**
 * The box a slate's notes fill, in world units (stored notes: xPos, yPos, width, height). A note with no size, or one
 * drawn fully see-through (opacity 0), shows nothing, so it is left out: it cannot stretch the frame to an empty corner.
 */
export function notesBox(nodes: any[] | undefined): Box | null {
  const boxes = (nodes ?? []).map(node => node?.options ?? {})
    .filter(o => finite(o.xPos) && finite(o.yPos) && o.opacity !== 0 && Number(o.width) > 0 && Number(o.height) > 0)
    .map(o => ({ x: o.xPos, y: o.yPos, width: Number(o.width), height: Number(o.height) }))
  return union(boxes)
}

function union(boxes: Box[]): Box | null {
  if (!boxes.length) return null
  const x = Math.min(...boxes.map(b => b.x)), y = Math.min(...boxes.map(b => b.y))
  const right = Math.max(...boxes.map(b => b.x + b.width)), bottom = Math.max(...boxes.map(b => b.y + b.height))
  return { x, y, width: right - x, height: bottom - y }
}

/** Containers whose shapes are definitions, not drawing: never part of what a still shows. */
const NOT_DRAWN_HERE = 'defs, marker, clipPath, clippath, mask, pattern, symbol, linearGradient, radialGradient, filter'

/**
 * The world box of everything drawn on the canvas in `host` (its first svg's user space), or null where the browser
 * cannot measure (no layout, or a DOM without SVG geometry, as in unit tests).
 */
export function drawnBox(host: Element): Box | null {
  const svg = host.querySelector('svg') as any
  const toWorld = svg?.getScreenCTM?.()?.inverse?.()
  if (!toWorld || typeof DOMPoint === 'undefined') return null
  let x = Infinity, y = Infinity, right = -Infinity, bottom = -Infinity
  for (const shape of svg.querySelectorAll('rect, text, path, image, circle, ellipse, line, polygon, polyline, foreignObject') as any) {
    // What is only defined, never drawn where it stands: a line's arrowhead (a marker, measured at the canvas origin),
    // gradients, patterns, clips and masks. Measured, a slate whose notes sit far from the origin shrank into a corner.
    if (shape.closest(NOT_DRAWN_HERE)) continue
    let b: any, m: any
    try { b = shape.getBBox(); m = shape.getScreenCTM() } catch { continue }
    if (!m || (!b.width && !b.height) || shape.closest('[display="none"], [visibility="hidden"]')) continue
    const toSvg = toWorld.multiply(m)
    for (const [px, py] of [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]]) {
      const point = new DOMPoint(px, py).matrixTransform(toSvg)
      x = Math.min(x, point.x); y = Math.min(y, point.y); right = Math.max(right, point.x); bottom = Math.max(bottom, point.y)
    }
  }
  return Number.isFinite(x) && right > x && bottom > y ? { x, y, width: right - x, height: bottom - y } : null
}

/** The viewbox that shows `frame` whole and centred in a host `w` by `h` pixels, with `pad` world units around it. */
export function fitViewbox(frame: Box, w: number, h: number, pad = 24): Box {
  const fw = frame.width + pad * 2, fh = frame.height + pad * 2
  const scale = Math.min(w / fw, h / fh)
  const vw = w / scale, vh = h / scale
  return { x: frame.x - pad + (fw - vw) / 2, y: frame.y - pad + (fh - vh) / 2, width: vw, height: vh }
}


export interface BoardKit { kit?: unknown; layoutFor: (width: number) => any }

export interface DrawBoardOptions {
  /** 'still' (read-only, a card's picture) or 'draft' (dashed, see-through, view-only, scope pv). */
  how?: 'still' | 'draft'
  origin?: Point
  scope?: string
  /** The screen width the board is laid out for. */
  width?: number
  style?: WorkshopNoteStyle
}

export interface StillOptions {
  /** The world box to show; by default everything the slate holds (its notes and each board with its chrome). */
  frame?: Box
  /** The screen width the boards are laid out for (1440: as a desktop canvas shows them). */
  width?: number
  /** The slate's boards were made before the card look: their cards are drawn as they were (WorkshopNoteStyle.plainCards). */
  plainCards?: boolean
  /**
   * Draw the slate in slices of this many notes, giving the page back between slices (and between boards, and before
   * the picture is measured), so a page that draws many cards never holds the main thread for one long task. 0 or
   * unset: the whole slate in one go, as before. The app's slate cards pass about 24.
   */
  slice?: number
  /** How a slice gives the page back (yieldToPage by default: scheduler.yield where the browser has it, else a task). */
  yieldTo?: () => Promise<unknown>
}

/** Give the page back for a moment: scheduler.yield() where the browser has it (the rest of the work keeps its place), else a new task. */
export function yieldToPage(): Promise<unknown> {
  const scheduler = (globalThis as any).scheduler
  if (typeof scheduler?.yield === 'function') return scheduler.yield()
  return new Promise(resolve => setTimeout(resolve, 0))
}

/**
 * A saved slate cut into slices of `size` notes to load one after another (loadJSON, the first replacing, the rest
 * merged in). Every note is made before any line: the first slices carry the notes without their lines, the last ones
 * the same notes again with their lines (a merge only re-places a note that is already there), so a line between two
 * slices always finds both ends. Only the first slice carries the slate's options. One slice when the slate is small.
 */
export function stillSlices(slateJson: any, size: number): any[] {
  const { creative: _creative, boards: _boards, nodes: _nodes, ...rest } = slateJson ?? {}
  const nodes: any[] = Array.isArray(slateJson?.nodes) ? slateJson.nodes : []
  if (!(size > 0) || nodes.length <= size) return [{ ...rest, nodes }]
  const { options: _options, ...noOptions } = rest
  const cut = (list: any[]) => Array.from({ length: Math.ceil(list.length / size) }, (_, i) => list.slice(i * size, (i + 1) * size))
  const linked = nodes.filter(node => node?.relationships?.associations?.length)
  const bare = nodes.map(node => (node?.relationships?.associations?.length ? { ...node, relationships: { ...node.relationships, associations: [] } } : node))
  return [...cut(bare), ...cut(linked)].map((slice, i) => ({ ...(i === 0 ? rest : noOptions), nodes: slice }))
}

export interface Still {
  /** The read-only canvas. */
  slate: any
  /** The boards drawn on it. */
  boards: AttachedWorkshop[]
  /** The world box shown. */
  frame: Box
  /** Fit the frame to the host again (a resize). */
  fit(): void
  /** Take the picture away: the boards, the observer and the canvas. */
  destroy(): void
}

export interface StillRenderer {
  loadBoardKit(workshop: any): Promise<BoardKit>
  drawBoard(engine: any, workshop: Workshop, options?: DrawBoardOptions): Promise<AttachedWorkshop>
  drawSlateBoards(engine: any, slate: any, options?: { width?: number; plainCards?: boolean; yieldTo?: () => Promise<unknown> }): Promise<AttachedWorkshop[]>
  renderStill(host: HTMLElement, slateJson: any, options?: StillOptions): Promise<Still>
}

/** The one renderer, drawing with the engine modules its host loads (StillModules). */
export function createStillRenderer(modules: StillModules): StillRenderer {
  let model: Promise<ModelParts> | null = null
  const loadModel = () => (model ??= modules.model())
  const base = { ...workshopNoteStyle, ...modules.noteStyle }

  /** The engine's board chrome styles, added to the page once unless the host has added its own (same element id). */
  function ensureChromeStyles(parts: ModelParts) {
    const css = parts.boardChromeStyles
    if (!css || typeof document === 'undefined' || document.getElementById('sb-board-chrome')) return
    const style = document.createElement('style')
    style.id = 'sb-board-chrome'
    style.textContent = css
    document.head.appendChild(style)
  }

  /**
   * Fetch what a board needs to be drawn as itself: its kit (business boards) and the rulebook (a board with rules, any
   * kit board, a ranking and a board in the studio look: even one without rules is drawn by the code that loads with the
   * rulebook, learnModel.ts).
   */
  async function loadBoardKit(workshop: any): Promise<BoardKit> {
    const needsKit = KIT_KINDS.includes(workshop?.kind)
    const parts = await loadModel()
    const [kits] = await Promise.all([
      needsKit ? modules.boards() : null,
      workshop?.kind === 'nest' ? modules.nest() : null,
      workshop?.kind === 'grid' ? (modules.grid ? modules.grid() : Promise.reject(new Error('Pass a grid loader (slateboxjs/boards/grid) to draw a grid sheet.'))) : null,
      workshop?.kind === 'axis' ? (modules.axis ? modules.axis() : Promise.reject(new Error('Pass an axis loader (slateboxjs/boards/axis) to draw a timeline, an estimate or a spectrum.'))) : null,
      // A kit board's legend is its rulebook's sentences (boardChrome kitLegend), so a kit board needs it too.
      (needsKit || workshop?.look || workshop?.rank || workshop?.behaviour) && !parts.rulebookLoaded() && modules.behaviour(),
    ])
    return kits
      ? { kit: kits.kitFor(workshop.kind), layoutFor: kits.boardLayoutFor }
      : { kit: undefined, layoutFor: (width: number) => ({ lanesPerRow: lanesPerRow(width, workshop) }) }
  }

  /**
   * Draw a board with the one renderer: `how` is 'draft' (dashed, see-through, view-only, scope pv) or 'still'
   * (read-only; a card's picture). `width` is the screen width the board is laid out for: a still is laid out as a
   * desktop canvas shows it, whatever the size of the card it is drawn into.
   */
  async function drawBoard(engine: any, workshop: Workshop, { how = 'still', origin, scope, width = 1440, style }: DrawBoardOptions = {}): Promise<AttachedWorkshop> {
    const parts = await loadModel()
    ensureChromeStyles(parts)
    const { kit, layoutFor } = await loadBoardKit(workshop)
    return parts.attachWorkshop(engine, workshop, {
      readOnly: true, origin, layout: layoutFor(width), style: style ?? workshopStyle(engine.freeNodes?.() ?? [], parts, base),
      // A draft wears its dashed frame; a still's chrome scales with the board, as an export's does.
      ...(how === 'draft' ? { draft: true } : { still: true }),
      ...((scope || how === 'draft') && { scope: scope ?? 'pv' }),
      ...(kit ? { kit } : {}),
    } as any)
  }

  /**
   * Draw every board a saved slate holds onto a still canvas (a slate's card), each where the canvas puts it: the first
   * at the slate's workshop origin, a further board at its own origin and in its scope (b2:…). A board this build cannot
   * draw is left off the picture rather than failing the list. → the attached boards (destroy each to take them away).
   */
  async function drawSlateBoards(engine: any, slate: any, { width = 1440, plainCards, yieldTo }: { width?: number; plainCards?: boolean; yieldTo?: () => Promise<unknown> } = {}): Promise<AttachedWorkshop[]> {
    const own = Array.isArray(slate?.nodes) ? slate.nodes : []
    const style = workshopStyle(own, await loadModel(), base, { plainCards })
    const drawn: AttachedWorkshop[] = []
    for (const board of slateBoards(slate)) {
      if (!board.origin) continue
      // Given a way to (renderStill's slice), the page gets the main thread back before each board is drawn.
      if (yieldTo) await yieldTo()
      const main = board.id === 'main'
      try {
        const attached = await drawBoard(engine, board.workshop, { how: 'still', origin: board.origin, scope: main ? undefined : board.id, width, style })
        await attached.whenDrawn?.()
        drawn.push(attached)
      } catch (err) {
        console.warn('A board on this slate could not be drawn on its picture.', err)
      }
    }
    return drawn
  }

  /**
   * Render a read-only still of a slate's JSON into `host`: a read-only canvas, the slate's notes, each board it holds
   * drawn by its kit (drawSlateBoards), the whole fitted to the host and kept fitted when it resizes. A smart component
   * is drawn by passing componentSlate(workshop). → the still, to destroy when the host goes.
   */
  async function renderStill(host: HTMLElement, slateJson: any, { frame, width = 1440, plainCards, slice = 0, yieldTo = yieldToPage }: StillOptions = {}): Promise<Still> {
    if (!modules.Slate) throw new Error('renderStill needs the canvas: pass a Slate loader to createStillRenderer.')
    const Canvas = await modules.Slate()
    const slate = new Canvas(host, {
      name: slateJson?.options?.name, enabled: false, showMultiSelect: false, showUndoRedo: false, showZoom: false, showbirdsEye: false,
      viewPort: { showCoordinates: false, allowDrag: false }, panZoom: { enabled: false }, events: { isReadOnly: () => true },
    })
    // Sliced (options.slice), the page gets the main thread back between slices, between boards and before the measure.
    const slices = stillSlices(slateJson, slice)
    const sliced = slices.length > 1 || slice > 0
    // Each slice is a piece of one load: what a load ends with (the paint order, the undo baseline) is done once, after
    // the last slice, and never the undo baseline (a still is read-only and keeps no history). The slices after the
    // notes only draw lines, so a note is placed once: k slices cost one load, not k passes over every note made so
    // far. A canvas from before settleLoad (an older engine handed in by the host) loads each slice whole.
    const pieces = slices.length > 1 && typeof slate.settleLoad === 'function'
    const noteSlices = Math.ceil((slateJson?.nodes?.length ?? 0) / slice)
    for (const [i, piece] of slices.entries()) {
      if (i > 0) await yieldTo()
      await (pieces ? slate.loadJSON(piece, i > 0, true, undefined, { partial: true, linesOnly: i >= noteSlices, history: false }) : slate.loadJSON(piece, i > 0, true))
    }
    if (pieces) slate.settleLoad({ history: false })
    const boards = await drawSlateBoards(slate, slateJson, { width, plainCards, ...(sliced && { yieldTo }) })
    if (sliced) await yieldTo()
    // What was drawn, measured on the canvas itself where the browser can: a still's chrome (its title, and the "How this
    // board behaves" legend under it) is drawn at the board's scale, larger than the full-size chrome a board's frame
    // reports, so the reported boxes alone would leave space above and cut the legend off below.
    const reported = union([notesBox(slateJson?.nodes), ...boards.map(board => board.frame ?? board.bounds)].filter(Boolean) as Box[])
    const shown = frame ?? drawnBox(host) ?? reported ?? { x: 0, y: 0, width: 800, height: 450 }
    const fit = () => {
      const w = host.clientWidth, h = host.clientHeight
      if (!w || !h) return
      const box = fitViewbox(shown, w, h)
      slate.canvas?.viewbox?.(box.x, box.y, box.width, box.height)
    }
    fit()
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(fit)
    observer?.observe(host)
    host.dataset.stillDrawn = 'true'
    return {
      slate, boards, frame: shown, fit,
      destroy() {
        observer?.disconnect()
        for (const board of boards) { try { board.destroy() } catch { /* already gone */ } }
        try { slate.destroy?.() } catch { /* already gone */ }
        host.replaceChildren()
        delete host.dataset.stillDrawn
      },
    }
  }

  return { loadBoardKit, drawBoard, drawSlateBoards, renderStill }
}
