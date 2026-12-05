// Drop cues (owner, 2026-12-05: "when I start dragging, or clicking, it would be nice to know where I can drop"). While
// a card of a smart board is held, selected by a tap, or on a keyboard move, every place its rules let it go is lit
// (a lane, a slot, the line of an axis, a node of a tree that may hold it, a free cell), the places they refuse are
// dimmed and marked, the place under the pointer says why it is refused, and a dashed ghost shows where the card would
// land. The places come from the same rules a drop is judged by (the board's kit, or its lanes' rules), so a person and
// an agent always meet the same answer. Drawn for the view only: never saved, never exported, never a pointer target.
// Calm: shown at once and put away at once, no motion of their own.
// A chunk of its own (dropCuesLazy.ts): fetched the first time a card may be picked, never by a plain slate.
import { workshopDestinations, workshopNodeIds, workshopRefusal, type Workshop, type WorkshopBoardLayout, type WorkshopPalette } from './model'
import { boardPalette, contrast, mix, readableOn } from './appearance'
import { chromeScaleAt } from './boardChrome'
import type { NodeJSON } from '../core/Serialization'
import type { WorldPoint } from '../core/DragPolicy'
import type { WorkshopBoardKit } from './native'

/** A place a card may go (open) or may not (with the rules' reason), in board coordinates. */
export interface DropTarget {
  /** The part it marks (column-<lane>, card-<id>, a band of a line, a cell): data-cue-target, for tests and assistive tools. */
  name: string
  x: number
  y: number
  width: number
  height: number
  open: boolean
  /** Why the rules refuse it (shown when the pointer is over it, and kept as data-cue-reason). */
  reason?: string
  /** An axis's line through the place: lit along its length as well. */
  line?: { x1: number; x2: number; y: number }
  /** A card that may hold the one in hand (a tree's node): ringed, not filled. */
  ring?: boolean
}

/** What the cues show now. */
export interface DropCueState {
  origin: { x: number; y: number }
  targets: DropTarget[]
  /** The place under the pointer or the keyboard's choice: lit more strongly, or (refused) with its reason beside it. */
  over?: string | null
  /** A refusal under the pointer that is not one of the targets (a kit's own sentence). */
  refusal?: { text: string; x: number; y: number } | null
  /** Where the card would land: its box in board coordinates, and its outline (a marker's triangle) when it is not a box. */
  ghost?: { x: number; y: number; width: number; height: number; path?: string; text?: string } | null
  /** The board's palette (a course era's), for colors that read on its columns. */
  palette?: WorkshopPalette
  /** Draw above this element (the last lane column), under every other note. */
  above?: Element | null
  /** The card in hand when it is not moving (picked by a tap or the keyboard): ringed, so it is plain which card goes. */
  picked?: { x: number; y: number; width: number; height: number; path?: string } | null
  /** Zoomed out (a phone), lines and words grow by this so they still read on screen (chromeScaleAt; 1 at 75% and up). */
  scale?: number
}

const svgNS = 'http://www.w3.org/2000/svg'

/** The cue colors for a board: its palette's accent on its columns, else the slate's own accept and refuse colors. */
export function cueInk(palette?: WorkshopPalette) {
  if (!palette) return { open: '#1f7a5c', refuse: '#c2410c', dim: '#6b6a64', halo: '#ffffff' }
  const p = boardPalette(palette)
  // The first of the choices that reads on the board's columns (its accent first), else black or white.
  const pick = (min: number, ...choices: string[]) => choices.find(color => /^#[0-9a-f]{6}$/i.test(color) && contrast(color, p.column) >= min) ?? readableOn(p.column, '#111111', '#ffffff')
  return { open: pick(3, palette.accent, '#6fd0a4', '#1f7a5c'), refuse: pick(4.5, '#ff9a62', '#b93c0b'), dim: mix(p.column, pick(3, palette.ink, palette.paper), 0.35), halo: p.column }
}

function make(name: string, attributes: Record<string, string | number>) {
  const node = document.createElementNS(svgNS, name)
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value))
  return node
}

const rounded = (x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.max(0, Math.min(r, w / 2, h / 2))
  return `M ${x + k} ${y} H ${x + w - k} Q ${x + w} ${y} ${x + w} ${y + k} V ${y + h - k} Q ${x + w} ${y + h} ${x + w - k} ${y + h} H ${x + k} Q ${x} ${y + h} ${x} ${y + h - k} V ${y + k} Q ${x} ${y} ${x + k} ${y} Z`
}

/** Move an outline (absolute M, L, H, V, Q, C and Z, as notes' outlines are written) by dx, dy. */
export function shiftPath(d: string, dx: number, dy: number): string {
  const out: string[] = []
  const tokens = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? []
  let command = ''
  let index = 0
  for (const token of tokens) {
    if (/[A-Za-z]/.test(token)) { command = token; index = 0; out.push(token); continue }
    const n = Number(token)
    const shift = command === 'H' ? dx : command === 'V' ? dy : index % 2 === 0 ? dx : dy
    out.push(String(Math.round((n + shift) * 100) / 100))
    index++
  }
  return out.join(' ')
}

/** The two groups the cues are drawn in (under the notes, and above them for words), and how to draw or clear them. */
export function createDropCues(slate: any) {
  const root: SVGSVGElement | undefined = slate?.canvas?.node
  const under = make('g', { 'data-drop-cues': '', 'pointer-events': 'none', 'data-export-never': '' }) as SVGGElement
  const top = make('g', { 'data-drop-cues-top': '', 'pointer-events': 'none', 'data-export-never': '' }) as SVGGElement
  let gone = false
  const clear = () => {
    while (under.firstChild) under.removeChild(under.firstChild)
    while (top.firstChild) top.removeChild(top.firstChild)
    under.remove()
    top.remove()
  }
  return {
    clear,
    draw(state: DropCueState) {
      if (gone || !root) return
      clear()
      if (!state.targets.length && !state.ghost) return
      const ink = cueInk(state.palette)
      const k = Math.max(1, state.scale ?? 1)
      for (const group of [under, top]) group.setAttribute('transform', `translate(${state.origin.x} ${state.origin.y})`)
      for (const target of state.targets) {
        const over = state.over === target.name
        const pad = target.ring ? 5 * k : 0
        const box = { x: target.x - pad, y: target.y - pad, w: target.width + pad * 2, h: target.height + pad * 2 }
        const shape = make('path', {
          d: rounded(box.x, box.y, box.w, box.h, target.ring ? 12 : 10),
          'data-cue-target': target.name, 'data-cue': target.open ? (over ? 'over' : 'open') : 'refused',
          ...(target.reason && { 'data-cue-reason': target.reason }),
          fill: target.ring ? 'none' : target.open ? ink.open : ink.dim,
          'fill-opacity': target.open ? (over ? 0.18 : 0.1) : 0.28,
          stroke: target.open ? ink.open : ink.refuse,
          'stroke-width': (target.open ? (over ? 3 : 2) : 1.5) * k,
          'stroke-opacity': target.open ? (over ? 0.95 : 0.75) : 0.6,
          ...(!target.open && { 'stroke-dasharray': `${6 * k} ${5 * k}` }),
        })
        under.appendChild(shape)
        if (target.line && target.open) {
          under.appendChild(make('line', { x1: target.line.x1, y1: target.line.y, x2: target.line.x2, y2: target.line.y, stroke: ink.open, 'stroke-width': (over ? 14 : 10) * k,
            'stroke-opacity': over ? 0.35 : 0.22, 'stroke-linecap': 'round', 'data-cue-line': target.name }))
        }
        if (!target.open) {
          // A small no-entry mark at its top right corner, above the notes so a card in the way never hides it.
          const cx = box.x + box.w - 12 * k, cy = box.y + 12 * k
          const mark = make('g', { 'data-cue-mark': target.name })
          mark.appendChild(make('circle', { cx, cy, r: 7 * k, fill: ink.halo, stroke: ink.refuse, 'stroke-width': 1.75 * k }))
          mark.appendChild(make('line', { x1: cx - 4.5 * k, y1: cy + 4.5 * k, x2: cx + 4.5 * k, y2: cy - 4.5 * k, stroke: ink.refuse, 'stroke-width': 1.75 * k, 'stroke-linecap': 'round' }))
          top.appendChild(mark)
        }
        if (!target.open && over && target.reason) say(target.reason, box.x + box.w / 2, box.y - 8 * k)
      }
      if (state.picked) {
        // The card waiting to go: a ring just outside it (under it, so its words stay clear).
        // A marker's triangle: its own outline, stroked wide under it, so the ring follows the triangle and not its box.
        const p = state.picked, gap = 5 * k
        under.appendChild(make('path', p.path
          ? { d: shiftPath(p.path, p.x, p.y), fill: 'none', stroke: ink.open, 'stroke-width': gap * 2 + 3 * k, 'stroke-linejoin': 'round', 'stroke-opacity': 0.95, 'data-cue-picked': '' }
          : { d: rounded(p.x - gap, p.y - gap, p.width + gap * 2, p.height + gap * 2, 12 * k), fill: 'none', stroke: ink.open, 'stroke-width': 3 * k, 'stroke-opacity': 0.95, 'data-cue-picked': '' }))
      }
      if (state.refusal) say(state.refusal.text, state.refusal.x, state.refusal.y)
      if (state.ghost) {
        const g = state.ghost
        under.appendChild(make('path', { d: g.path ? shiftPath(g.path, g.x, g.y) : rounded(g.x, g.y, g.width, g.height, 10), fill: ink.open, 'fill-opacity': 0.12,
          stroke: ink.open, 'stroke-width': 2 * k, 'stroke-dasharray': `${7 * k} ${5 * k}`, 'data-cue-ghost': '' }))
        if (g.text) {
          const words = make('text', { x: g.x + g.width / 2, y: g.y - 8 * k, 'text-anchor': 'middle', 'font-size': 18 * k, 'font-weight': 600, fill: ink.open,
            stroke: ink.halo, 'stroke-width': 4 * k, 'paint-order': 'stroke', 'stroke-linejoin': 'round', 'font-family': 'var(--slatebox-board-font, system-ui, sans-serif)', 'data-cue-ghost-text': '' })
          words.textContent = g.text
          top.appendChild(words)
        }
      }
      // Under the notes, just above the lane columns; the words and marks at the canvas's end, above every note.
      const above = state.above && state.above.parentNode === root ? state.above : null
      if (under.firstChild) root.insertBefore(under, above ? above.nextSibling : root.firstChild)
      if (top.firstChild) root.appendChild(top)

      function say(text: string, x: number, y: number) {
        const words = make('text', { x, y, 'text-anchor': 'middle', 'font-size': 16 * k, 'font-weight': 600, fill: ink.refuse, stroke: ink.halo, 'stroke-width': 4 * k,
          'paint-order': 'stroke', 'stroke-linejoin': 'round', 'font-family': 'var(--slatebox-board-font, system-ui, sans-serif)', 'data-cue-said': '' })
        words.textContent = text
        top.appendChild(words)
      }
    },
    destroy() {
      gone = true
      clear()
    },
  }
}

/** What a drop's judgement says of the card in hand (native.ts's Outcome, as far as the cues read it). */
type CueOutcome = { kind: 'outside' | 'home' } | { kind: 'refused'; laneId: string; reason: string } | { kind: 'candidate'; laneId: string; next: Workshop }

/** What an attached board lends its cues: its slate, kit and origin, and its notes as drawn (attachWorkshop's own). */
export interface CardCuesHost {
  slate: any
  kit?: WorkshopBoardKit
  origin: { x: number; y: number }
  owned: Map<string, any>
  drawn: Map<string, Record<string, any>>
  noteId(name: string): string
  notesOf(model: Workshop): NodeJSON[]
}

/** The card in hand now, and how: held by a drag, staged from the keys, or picked (with a mouse aiming it). */
export interface CardCuesNow {
  board: Workshop
  layout: WorkshopBoardLayout
  cardId: string
  held: { outcome: CueOutcome } | null
  staged: { laneId: string | null; next: Workshop } | null
  armed: { cardId: string } | null
  aim: { outcome: CueOutcome } | null
  /** Where the pointer is (a drag's, or a mouse aiming a picked card), in world units. */
  point: WorldPoint | null
  zoom: number
}

/**
 * A board's drop cues: the places a card may go and may not (the kit's, else its lanes'), the one under a point, and
 * their drawing for the card in hand now. Only needed once a card is picked, so it rides in this chunk with the drawing.
 */
export function createCardCues(host: CardCuesHost) {
  const { kit, origin, owned, drawn, noteId } = host
  const cues = createDropCues(host.slate)
  /** The targets worked out for one card on one board (the rules' answers do not change while it waits). */
  let targetsFor: { cardId: string; board: Workshop; layout: WorkshopBoardLayout; targets: DropTarget[] } | null = null
  const local = (point: WorldPoint) => ({ x: point.x - origin.x, y: point.y - origin.y })

  /** The places a card may go and may not: the kit's, else the lanes'. */
  function targets(cardId: string, board: Workshop, layout: WorkshopBoardLayout): DropTarget[] {
    if (targetsFor && targetsFor.cardId === cardId && targetsFor.board === board && targetsFor.layout === layout) return targetsFor.targets
    let found: DropTarget[] | null = null
    try {
      found = kit?.dropTargets?.(board, cardId, layout) ?? null
    } catch (error) {
      console.warn('WORKSHOP: the board kit could not say where the card may go', error)
    }
    if (!found) found = !kit || kit.laneCues ? laneTargets(cardId, board, layout) : []
    targetsFor = { cardId, board, layout, targets: found }
    return found
  }

  /** Each lane a card may go to (and, in a ranking, its own lane, where it takes another place), and each that refuses it. */
  function laneTargets(cardId: string, board: Workshop, layout: WorkshopBoardLayout): DropTarget[] {
    const card = board.cards.find(item => item.id === cardId)
    if (!card) return []
    const open = new Set(workshopDestinations(board, cardId).map(lane => lane.id))
    // A kit's columns as it places them; a board of lanes (a map's stations too) as its columns are drawn.
    const boxes = kit ? kit.places(board, layout).parts.filter(part => part.name.startsWith('column-')).map(part => ({ laneId: part.name.slice(7), x: part.x, y: part.y, width: part.width, height: part.height }))
      : board.lanes.flatMap(lane => {
        const o = owned.get(noteId(workshopNodeIds.column(lane.id)))?.options
        return o ? [{ laneId: lane.id, x: (o.x ?? 0) - origin.x, y: (o.y ?? 0) - origin.y, width: o.width ?? 0, height: o.height ?? 0 }] : []
      })
    const out: DropTarget[] = []
    for (const lane of board.lanes) {
      const home = lane.id === card.laneId
      if (home && board.rank?.lane !== lane.id) continue
      const box = boxes.find(item => item.laneId === lane.id)
      if (!box) continue
      const ok = home || open.has(lane.id)
      out.push({ name: workshopNodeIds.column(lane.id), x: box.x, y: box.y, width: box.width, height: box.height, open: ok,
        ...(!ok && { reason: workshopRefusal(board, cardId, lane.id) ?? 'That move is not available.' }) })
    }
    return out
  }

  /** The target under a world point (the last one listed that holds it: a node of a tree over its board). */
  function at(list: DropTarget[], point: WorldPoint) {
    const spot = local(point)
    let found: DropTarget | null = null
    for (const target of list) {
      const pad = target.ring ? 5 : 0
      if (spot.x >= target.x - pad && spot.x <= target.x + target.width + pad && spot.y >= target.y - pad && spot.y <= target.y + target.height + pad) found = target
    }
    return found
  }

  /** Draw the cues for the card in hand now. */
  function paint(now: CardCuesNow) {
    const { board, cardId, held, staged, armed, aim, point } = now
    const list = targets(cardId, board, now.layout)
    const outcome: CueOutcome | null = held ? held.outcome : staged ? (staged.laneId ? { kind: 'candidate' as const, laneId: staged.laneId, next: staged.next } : null) : aim?.outcome ?? null
    const under = point ? at(list, point) : staged?.laneId ? list.find(target => target.name === workshopNodeIds.column(staged!.laneId!)) ?? null : null
    let over = under?.name ?? null
    if (outcome?.kind === 'candidate' && !under) over = list.find(target => target.name === workshopNodeIds.column(outcome.laneId))?.name ?? null
    // A kit's own refusal under the pointer (a rule of what sits under what), said where the pointer is.
    const said = point && local(point)
    const scale = chromeScaleAt(now.zoom)
    const refusal = outcome?.kind === 'refused' && said && (!under || under.open) ? { text: outcome.reason, x: said.x, y: said.y - 28 * scale } : null
    let ghost: { x: number; y: number; width: number; height: number; path?: string; text?: string } | null = null
    if (outcome?.kind === 'candidate') {
      const note = host.notesOf(outcome.next).find(item => item.options.id === workshopNodeIds.card(cardId))?.options as Record<string, any> | undefined
      if (note) {
        ghost = { x: Number(note.xPos) - origin.x, y: Number(note.yPos) - origin.y, width: Number(note.width), height: Number(note.height) }
        // A marker shows its outline, and (when the card is not on its way there under the pointer, which reads it itself)
        // the value it would read.
        if (note.hitBox) Object.assign(ghost, { path: note.vectorPath as string, ...(!held && { text: String(note.text ?? '').split('\n').pop() }) })
      }
    }
    const above = board.lanes.map(lane => owned.get(noteId(workshopNodeIds.column(lane.id)))?.svgGroup?.node as Element | undefined)
      .reduce<Element | null>((top, node) => !node ? top : !top || top.compareDocumentPosition(node) & 4 ? node : top, null)
    // A card picked but not moving is ringed where it sits, so it is plain which card goes.
    const stillId = !held && !staged && armed ? noteId(workshopNodeIds.card(armed.cardId)) : null
    const still = stillId ? owned.get(stillId)?.options : null
    const shape = stillId ? drawn.get(stillId) : null
    const picked = still ? { x: (still.x ?? 0) - origin.x, y: (still.y ?? 0) - origin.y, width: still.width ?? 0, height: still.height ?? 0,
      ...(shape?.hitBox && shape.vectorPath && { path: String(shape.vectorPath) }) } : null
    cues.draw({ origin, targets: list, over, refusal, ghost, palette: board.appearance?.palette, above, picked, scale })
  }

  return { targets, at, paint, clear: cues.clear, destroy: cues.destroy }
}
