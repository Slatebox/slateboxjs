// Drop cues (owner, 2026-12-05: "when I start dragging, or clicking, it would be nice to know where I can drop"). While
// a card of a smart board is held, selected by a tap, or on a keyboard move, every place its rules let it go is lit
// (a lane, a slot, the line of an axis, a node of a tree that may hold it, a free cell), the places they refuse are
// dimmed and marked, the place under the pointer says why it is refused, and a dashed ghost shows where the card would
// land. The places come from the same rules a drop is judged by (the board's kit, or its lanes' rules), so a person and
// an agent always meet the same answer. Drawn for the view only: never saved, never exported, never a pointer target.
// Calm: shown at once and put away at once, no motion of their own.
import type { WorkshopPalette } from './model'
import { boardPalette, contrast, mix, readableOn } from './appearance'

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
