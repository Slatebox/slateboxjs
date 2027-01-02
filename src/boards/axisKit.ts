// Axis board kit (round 2): a timeline, an estimate or a spectrum on a live slate. The line, its ticks, anchors, stems,
// the truth overlay and the class's spread are the board layer; the chips, the tray and a range's two grips are notes.
//
// Drag (axisDragBehavior): a chip held over the line takes the value under its middle (log10 on a log line), snapped
// to the board's step; on a timeline with rows the row nearest the chip's middle; let go well below the line it goes
// back to the tray. A range estimate's grips set its low and high ends (low never past high, within rangeWidth); its
// middle moves both. Keys: Left and Right move a chip a step (Shift, ten), Up and Down change its row, Enter puts a
// chip from the tray on the middle of the line. On a phone each answer chip has a stepper (− and +) under the line.
import {
  axisAreas, axisAnswered, axisRules, axisHistogram, axisLocked, axisPlace, axisSetRange, axisSnap, axisStep, axisText, axisTicks, axisValueOfX, axisX, closenessInk,
} from '../workshops/axis'
import { axisDistance, axisValueAt } from '../workshops/axisScale'
import { axisAnswerCards } from '../workshops/quiz'
import { revealRule } from '../workshops/learnRules'
import { tallyRule } from '../workshops/tally'
import type { BoardLayerState, HandleResult, PartPlace, Workshop, WorkshopBoardKit, WorkshopBoardLayout, WorkshopCard, WorkshopEdit } from '../workshops/model'
import type { DropTarget } from '../workshops/dropCues'
import { createBoardLayer, layerInk, type LayerShape } from '../workshops/boardLayer'
import { chromeTextWidth } from '../workshops/boardChrome'
import { boardPalette, contrast, mix, readableOn } from '../workshops/appearance'
import type { QuizCloseness } from '../workshops/quiz'
import { markerPath, partNotes, workshopEditsBetween } from './readouts'
export { markerPath }

/** The board's geometry: a wide strip. Rows add a band each; the class's spread adds room under the line. */
/** A paired spectrum's arrow: bright enough on a course's navy and on paper. */
const SHIFT = 'var(--slatebox-board-shift, #a855f7)'
/** The class's spread: a soft blue that reads on paper and on navy. */
const BIN = 'var(--slatebox-board-bin, #7fa6c4)'
const WIDE = 1600, PAD = 90, BAND = 120, CHIP_W = 168, CHIP_H = 60, TRAY_H = 104, HIST_H = 86, NAME_H = 40
/**
 * Learn mode (layout.lesson): the board's words a size up (a course stop is framed from further out than a team slate is
 * worked at), its chips and bands grown to hold them, and a tray with nothing left in it folded to its header.
 */
const LESSON_TYPE = 1.35
/**
 * Learn mode on a phone (layout.lesson with layout.narrow): the narrow strip of a course stop a phone frames edge to edge
 * from a little further out than one to one. Its words and chips half as large again as the phone's 12, its band only as
 * tall as its chips need, and a stepper (− and +) only for a board of one or two answers (a timeline of many is dragged,
 * or keyed, chip by chip: a row of steppers for each would push its line off the phone).
 */
const NARROW_LESSON_TYPE = 1.5
/** How much larger a board's words and rows are: a lesson's, which a board in the studio look has too. */
const typeOf = (board: Workshop, { lesson, narrow }: WorkshopBoardLayout) => lesson || board.look ? (narrow ? NARROW_LESSON_TYPE : LESSON_TYPE) : 1

/** The colors an axis board's layer draws in. */
export interface AxisInk { ink: string; week: string; bar: string; faint: string; halo: string; bin: string; shift: string; close: Record<QuizCloseness, string> }

/**
 * The layer's colors for one board. A board on a designed slate (appearance.palette: a course era's navy, aubergine or
 * paper) draws its line, ticks, words, truth and spread from that palette, against the column fill the palette gives
 * (boardPalette): its notes already follow it, and the host never sets the board's custom properties on a slate with
 * its own background, so the defaults' dark green ink would vanish on a dark era. Words keep 4.5:1, marks 3:1.
 * Elsewhere, the board's custom properties (the app's dark canvas sets them), with the light defaults.
 */
export function axisInk(board: Pick<Workshop, 'appearance'>): AxisInk {
  const palette = board.appearance?.palette
  if (!palette) return { ink: layerInk.canvasInk, week: layerInk.week, bar: layerInk.bar, faint: layerInk.faint, halo: layerInk.halo, bin: BIN, shift: SHIFT, close: { ...closenessInk } }
  const p = boardPalette(palette)
  const fill = p.column
  const words = (...choices: string[]) => {
    const best = readableOn(fill, ...choices)
    return contrast(best, fill) >= 4.5 ? best : readableOn(fill, '#111111', '#ffffff')
  }
  const mark = (...choices: string[]) => {
    const best = readableOn(fill, ...choices)
    return contrast(best, fill) >= 3 ? best : words(palette.ink, palette.paper)
  }
  const ink = words(palette.ink, palette.paper)
  return {
    ink, halo: fill, faint: mix(fill, ink, 0.25), week: mix(fill, ink, 0.5),
    bar: mark(palette.accent, ink), bin: mark('#7fa6c4', '#3f6f8e'), shift: words('#c4a1ff', '#7e22ce'),
    close: { full: words('#6fd0a4', '#1f7a5c'), half: words('#f6cf86', '#a15c07'), off: words('#ff9a62', '#b93c0b') },
  }
}

export interface AxisGeometry { parts: PartPlace[]; width: number; height: number; lineY: number; pad: number; bands: { id: string; top: number; height: number }[]; histTop: number | null; trayTop: number
  /** A size at the scale the board is drawn at (LESSON_TYPE in learn mode, else as given), and its name row's height. */
  r: (size: number) => number; nameH: number }

const answerSet = (board: Workshop) => new Set(axisAnswerCards(board))
const showsSpread = (board: Workshop) => tallyRule(board)?.as === 'distribution'

/** The least a marker is across and tall on screen at a zoom of one: a finger's (44px). */
export const MARKER_HIT = 44
/**
 * A placed value's marker: a rounded card with a small caret on its foot pointing down (owner, 2026-12-16, after the
 * 2026-12-05 triangles), the caret's point on the value, its name and value inside the card (markerPath). Its size is
 * still worked out as the triangle's was, so its box, its hit area and its point are where they were. Every single-value chip of a board is drawn the same
 * size, from its longest name and the longest value the line can show, so a marker never changes shape while it is
 * dragged. Null when a name would not fit one (a timeline's moments): those chips stay cards on stems. Its note's box
 * is the hit area (at least MARKER_HIT each way), see-through outside the card and caret (partNotes, hitBox).
 */
export function axisMarker(board: Workshop, layout: WorkshopBoardLayout = {}): { width: number; height: number; font: number; tri?: { x: number; y: number; width: number; height: number } } | null {
  const narrow = Boolean(layout.narrow)
  // A lesson's words a size up, a phone's too (its chips' narrow learn type, 18: the words a phone station reads at)
  const t = typeOf(board, layout), r = (n: number) => Math.round(n * t)
  const font = r(narrow ? 12 : 14), line = font * 1.3, top = 6, k = 0.8
  const chips = board.cards
  if (!chips.length || board.axis!.range) return null
  const values = [board.axis!.min, board.axis!.max, ...axisTicks(board).map(tick => tick.at), ...chips.flatMap(card => card.at === undefined ? [] : [card.at])]
  const widest = (texts: string[]) => Math.max(0, ...texts.map(text => text.length)) * font * 0.56 + 10
  // A line of words `i` (1 or 2) down a triangle of width w and height k·w has w − (top + i·line)/k of room.
  const need = Math.max(widest(chips.map(card => card.label || ' ')) + (top + line) / k, widest(values.map(value => axisText(board, value))) + (top + 2 * line) / k)
  if (need > r(narrow ? 150 : 200)) return null
  const width = Math.round(Math.max(MARKER_HIT / k, r(narrow ? 64 : 84), need))
  // A lesson board at desktop size keeps phone-layout's chip band (a chip and its stem: lessonBand): a marker taller than
  // the band fits it, in a box as tall as its two lines of words and the triangle it was drawn as (tri: kept so the box,
  // its hit area and its point stay where they were), the words at the lesson's size.
  if (t > 1 && !narrow) {
    const band = lessonBand(r), rows = board.axis!.rows?.length ?? 1
    const room = rows > 1 ? band - 10 : band + 10
    if (Math.round(width * k) > room) {
      const words = Math.ceil(top + 2 * line)
      const triH = Math.max(Math.round(MARKER_HIT * k), Math.min(Math.round(0.8 * band), room - words))
      const triW = Math.round(triH / k)
      const textW = Math.ceil(widest([...chips.map(card => card.label || ' '), ...values.map(value => axisText(board, value))])) + 12
      const boxW = Math.max(triW, textW, MARKER_HIT)
      return { width: boxW, height: words + triH, font, tri: { x: Math.round((boxW - triW) / 2), y: words, width: triW, height: triH } }
    }
  }
  return { width, height: Math.round(width * k), font }
}
/** A lesson axis band at desktop size: as tall as a chip and its stem (phone-layout), whatever its markers are. */
const lessonBand = (r: (n: number) => number) => r(CHIP_H) + 44

/** Chips that would overlap on one row fan out upward in levels, so none hides another. */
function levels(board: Workshop, chips: WorkshopCard[], width: number, chipW: number): Map<string, number> {
  const out = new Map<string, number>()
  const byRow = new Map<string, WorkshopCard[]>()
  for (const card of chips) (byRow.get(card.row ?? '') ?? byRow.set(card.row ?? '', []).get(card.row ?? '')!).push(card)
  for (const row of byRow.values()) {
    const placed: { x: number; level: number }[] = []
    for (const card of [...row].sort((a, b) => a.at! - b.at! || a.id.localeCompare(b.id))) {
      const x = axisX(board, card.at!, width, PAD)
      let level = 0
      while (placed.some(other => other.level === level && Math.abs(other.x - x) < chipW + 6)) level++
      placed.push({ x, level })
      out.set(card.id, level)
    }
  }
  return out
}

/** Where every note of an axis board goes, in board coordinates. */
export function axisLayout(board: Workshop, layout: WorkshopBoardLayout = {}): AxisGeometry {
  const axis = board.axis!
  const narrow = Boolean(layout.narrow)
  const width = narrow ? Math.max(300, layout.width ?? 390) : board.look && !layout.lesson ? 1000 : WIDE
  const pad = narrow ? 36 : PAD
  const t = typeOf(board, layout), r = (n: number) => Math.round(n * t)
  const chipW = narrow ? r(112) : r(CHIP_W), chipH = narrow ? r(52) : r(CHIP_H), chipFont = narrow ? r(12) : r(14), nameH = r(NAME_H)
  const { line, tray } = axisAreas(board)
  const parts: PartPlace[] = []
  const placed = board.cards.filter(card => card.laneId === line && card.at !== undefined)
  // Placed single values are markers when the board's names fit one (axisMarker), else cards on stems.
  const marker = axisMarker(board, layout)
  const fan = levels(board, placed.filter(card => !card.range), width, marker ? marker.width : chipW)
  const rows = axis.rows ?? [{ id: '', label: '' }]
  const most = (id: string) => Math.max(0, ...placed.filter(card => (card.row ?? '') === id).map(card => fan.get(card.id) ?? 0))
  const bands: AxisGeometry['bands'] = []
  let y = nameH + r(axis.anchors?.length ? 30 : 0)
  const lesson = t > 1, studio = lesson && !layout.lesson
  const lessonPhone = lesson && narrow
  for (const row of rows) {
    // learn mode's band is as tall as its chip (or marker) and stem need (the editor's 120 leaves room to grab a chip from
    // above); a placed value stacks by its marker's height when the board draws markers
    const unit = marker ? marker.height : chipH
    const height = (lessonPhone ? unit + 34 : lesson ? lessonBand(r) : r(BAND)) + most(row.id) * (unit + 6)
    bands.push({ id: row.id, top: y, height })
    y += height
  }
  const lineY = y + 14
  // Learn mode's spread sits close under the line (the tick words are all that is between), and a lesson's tray waits in
  // that room while a chip is still to place: a lesson board shows its tray before it is answered and the class's spread
  // after (drawn once the answers are released, the tray folded by then), never both, so the stop is framed closer.
  let histTop = showsSpread(board) ? lineY + r(lesson ? 64 : 104) : null
  const waiting = board.cards.filter(card => card.laneId === tray)
  // a lesson's tray takes the spread's room while a chip waits in it
  const trayInSpread = lesson && waiting.length
  // On a team's slate the host may see the spread while a chip still waits: there it stands under the tray (`below`).
  const below = studio && waiting.length && histTop
  const under = histTop && !trayInSpread ? histTop + HIST_H + 36 : lineY + r(54)
  // A phone: a stepper per answer chip under the line (− value +), the outline a finger answers with.
  const answer = answerSet(board)
  const answers = board.cards.filter(card => answer.has(card.id))
  const steppers = !narrow || (lessonPhone && answers.length > 2) ? [] : answers
  // (in the studio look the first one lies on the line's own numbers, so the tray stays 16 under the line's paper)
  const trayTop = under + (steppers.length && steppers.length * 56 + (studio ? -56 : 10))
  parts.push({ name: 'column-' + line, x: 0, y: 0, width, height: (histTop && !below ? histTop + HIST_H + 28 : lineY + (studio ? r(54) - 16 : 44)), fill: 'transparent', lineWidth: 0 })
  parts.push({ name: 'lane-' + line, x: 8, y: 4, width: Math.min(r(360), width - 16), height: nameH - 8, text: board.lanes[0].label, fill: 'transparent', lineWidth: 0, fontSize: r(15) })
  // In learn mode the counter's pill keeps the board's right edge (partNotes fits a pill to its words).
  parts.push({ name: 'caption-' + line, x: width - 220, y: 4, width: 212, height: nameH - 8, text: axisRules.caption(board, line), fill: 'transparent', lineWidth: 0, fontSize: r(14), ...(t > 1 && { textXAlign: 'right' as const }) })
  // Placed chips: in their row's band, standing on their stem; fanned upward when they would overlap.
  for (const card of placed) {
    const band = bands.find(item => item.id === (card.row ?? '')) ?? bands[0]
    const level = fan.get(card.id) ?? 0
    const top = band.top + band.height - chipH - 26 - level * (chipH + 6)
    if (card.range) {
      const x1 = axisX(board, card.range[0], width, pad), x2 = axisX(board, card.range[1], width, pad)
      const left = Math.min(x1, x2 - 32), w = Math.max(64, x2 - x1)
      parts.push({ name: 'card-' + card.id, x: Math.min(left, width - pad - w), y: top, width: w, height: chipH, text: card.label + '\n' + axisText(board, card.range[0]) + ' to ' + axisText(board, card.range[1]), fontSize: chipFont })
      // Each grip reaches from the chip's end down past the line: the bar's end on the line is pulled as well as the chip's.
      const gripH = lineY + 18 - (top - 4)
      parts.push({ name: 'handle-lo-' + card.id, x: x1 - 22, y: top - 4, width: 44, height: gripH })
      parts.push({ name: 'handle-hi-' + card.id, x: x2 - 22, y: top - 4, width: 44, height: gripH })
      continue
    }
    const x = axisX(board, card.at!, width, pad)
    if (marker) {
      // Its tip on the line (the band nearest the line), or at the foot of its own band (a row above, on a stem); fanned
      // markers stand one above another on stems.
      const last = band === bands[bands.length - 1]
      const tip = (last ? lineY - 2 : band.top + band.height - 10) - level * (marker.height + 6)
      parts.push({ name: 'card-' + card.id, x: x - marker.width / 2, y: tip - marker.height, width: marker.width, height: marker.height, text: card.label + '\n' + axisText(board, card.at!),
        fontSize: marker.font, marker: true, textYAlign: 'middle',
        ...(axisLocked(board).has(card.id) && { fill: '#ece7da', ink: '#1d2b2a', borderStyle: 'dashed' as const }) })
      continue
    }
    parts.push({ name: 'card-' + card.id, x: x - chipW / 2, y: top, width: chipW, height: chipH, text: card.label + '\n' + axisText(board, card.at!), fontSize: chipFont,
      ...(axisLocked(board).has(card.id) && { fill: '#ece7da', ink: '#1d2b2a', borderStyle: 'dashed' as const }) })
  }
  steppers.forEach((card, i) => {
    const top = under + i * 56 - (studio ? 56 : 0)
    parts.push({ name: 'handle-dec-' + card.id, x: 8, y: top, width: 44, height: 44 })
    parts.push({ name: 'handle-inc-' + card.id, x: width - 52, y: top, width: 44, height: 44 })
  })
  // The tray: chips not placed yet, in a row (wrapping). In learn mode an empty one folds to its header: still where a
  // chip let go well below the line goes back to (axisDragBehavior), so a learner can always take one back out.
  const trayHead = r(38)
  parts.push({ name: 'column-' + tray, x: 0, y: trayTop, width, height: TRAY_H, fill: 'transparent', line: '#c9c2b2', lineWidth: 1, borderStyle: 'dashed' })
  parts.push({ name: 'lane-' + tray, x: 12, y: trayTop + 6, width: 200, height: trayHead - 10, text: board.lanes[1].label, fill: 'transparent', lineWidth: 0, fontSize: r(14) })
  parts.push({ name: 'caption-' + tray, x: 216, y: trayTop + 6, width: 200, height: trayHead - 10, text: axisRules.caption(board, tray), fill: 'transparent', lineWidth: 0, fontSize: r(lesson ? 14 : 13) })
  // A chip that becomes a marker on the line waits as that marker (owner, 2026-12-05: "it should be one right away"):
  // the same card and caret, its name in it, in the same box a finger holds (MARKER_HIT), so
  // it never changes shape when it is picked up, and the place it is held by stays over its tip on the way to the line.
  const waitW = marker?.width ?? chipW, waitH = marker?.height ?? chipH
  const perRow = Math.max(1, Math.floor((width - 24) / (waitW + 12)))
  waiting.forEach((card, i) => {
    parts.push({ name: 'card-' + card.id, x: 12 + (i % perRow) * (waitW + 12), y: trayTop + trayHead + Math.floor(i / perRow) * (waitH + 8), width: waitW, height: waitH, text: card.label,
      fontSize: marker?.font ?? chipFont, ...(marker && { marker: true, textYAlign: 'middle' as const }) })
  })
  let height = trayTop + (lesson && !waiting.length ? trayHead + 14 : Math.max(r(TRAY_H), trayHead + Math.max(1, Math.ceil(waiting.length / perRow)) * (waitH + 8)))
  parts.find(part => part.name === 'column-' + tray)!.height = height - trayTop
  if (below) height = (histTop = height + 16) + HIST_H + 28
  // A lesson's tray waits in the spread's room (trayInSpread), inside the line's lighter band: the band reaches the
  // tray's foot, so a waiting marker's tip never hangs below it (TEST v2.10.11, 1440: 11px out).
  if (trayInSpread && !studio) parts[0].height = Math.max(parts[0].height, height)
  return { parts, width, height, lineY, pad, bands, histTop, trayTop, r, nameH }
}

/** The kit's view of a board's step on the line, in its own unit. */
const stepOf = (board: Workshop) => axisStep(board)
const nudge = (board: Workshop, value: number, steps: number) => {
  const axis = board.axis!
  if (axis.scale === 'log') {
    // A twentieth of a decade per step, carried on until the snapped value moves: on a coarse snap (one figure) a single
    // twentieth rounds back to where it was, and Left, Right and the phone's stepper would do nothing.
    const start = axisSnap(board, value), dir = Math.sign(steps)
    let v = value, out = start, moved = 0
    for (let i = 0; i < 400 && moved < Math.abs(steps); i++) {
      v *= 10 ** (dir * 0.05)
      const next = axisSnap(board, v)
      if (next !== out) { out = next; moved++ }
      if (v <= axis.min || v >= axis.max) break
    }
    return out
  }
  return axisSnap(board, value + steps * stepOf(board))
}

/**
 * The native drag of an axis chip (wired from native.ts through the kit's chooser, as a plan's grips are): the board a
 * pointer position means. The chip's middle (the pointer less where it was grabbed, plus half the chip) is the value,
 * through the line's scale and snapped; the row is the nearest band; well below the line, the tray.
 */
export function axisDragBehavior(board: Workshop, cardId: string, grab: { x: number; y: number }, layout: WorkshopBoardLayout = {}): ((point: { x: number; y: number }) => Workshop) | null {
  const card = board.cards.find(item => item.id === cardId)
  if (!card || axisLocked(board).has(cardId)) return null
  const g = axisLayout(board, layout)
  const part = g.parts.find(item => item.name === 'card-' + cardId)!
  const below = g.lineY + 60
  return point => {
    const mid = { x: point.x - grab.x + part.width / 2, y: point.y - grab.y + part.height / 2 }
    if (mid.y > below && !(g.histTop !== null && mid.y < g.histTop + HIST_H)) return card.at === undefined ? board : axisPlace(board, cardId, null)
    if (card.range) {
      // The middle of a range moves both ends, keeping its width.
      const from = axisValueOfX(board, part.x + part.width / 2, g.width, g.pad), to = axisValueOfX(board, mid.x, g.width, g.pad)
      const axis = board.axis!
      const [lo, hi] = card.range
      const shift = axis.scale === 'log' ? (v: number) => v * (to / from) : (v: number) => v + (to - from)
      let a = shift(lo), b = shift(hi)
      if (a < axis.min) { b = axis.scale === 'log' ? b * axis.min / a : b + axis.min - a; a = axis.min }
      if (b > axis.max) { a = axis.scale === 'log' ? a * axis.max / b : a - (b - axis.max); b = axis.max }
      return axisSetRange(board, cardId, a, b)
    }
    const value = axisValueOfX(board, mid.x, g.width, g.pad)
    const row = board.axis!.rows ? g.bands.reduce((best, band) => Math.abs(band.top + band.height / 2 - mid.y) < Math.abs(best.top + best.height / 2 - mid.y) ? band : best).id : undefined
    return axisPlace(board, cardId, value, row)
  }
}

/** A range's grip: its end follows the pointer (snapped), never past the other end, within the board's rangeWidth. */
function rangeGrip(board: Workshop, end: 'lo' | 'hi', cardId: string, grab: { x: number; y: number }, layout: WorkshopBoardLayout): ((point: { x: number; y: number }) => HandleResult) | null {
  const card = board.cards.find(item => item.id === cardId)
  if (!card?.range) return null
  const g = axisLayout(board, layout)
  const part = g.parts.find(item => item.name === 'handle-' + end + '-' + cardId)!
  const width = board.behaviour?.rules.find(rule => rule.kind === 'rangeWidth' && rule.on) as unknown as { min?: number; max?: number } | undefined
  const axis = board.axis!
  return point => {
    let value = axisSnap(board, axisValueOfX(board, point.x - grab.x + part.width / 2, g.width, g.pad))
    const [lo, hi] = card.range!
    let clampedReason: string | undefined
    if (end === 'lo' && value > hi) { value = hi; clampedReason = 'The low end stays at or below the high end.' }
    if (end === 'hi' && value < lo) { value = lo; clampedReason = 'The high end stays at or above the low end.' }
    const other = end === 'lo' ? hi : lo
    const w = axisDistance(axis, value, other)
    const far = (d: number) => axis.scale === 'log' ? (end === 'lo' ? other / 10 ** d : other * 10 ** d) : (end === 'lo' ? other - d : other + d)
    if (width?.max !== undefined && w > width.max) { value = axisSnap(board, far(width.max)); clampedReason = 'This range is as wide as the board allows: commit to a narrower band.' }
    if (width?.min !== undefined && w < width.min) { value = axisSnap(board, far(width.min)); clampedReason = 'This range is as narrow as the board allows.' }
    const next = end === 'lo' ? axisSetRange(board, cardId, value, hi) : axisSetRange(board, cardId, lo, value)
    return { next, ...(clampedReason && { clampedReason }) }
  }
}

/** A phone's stepper: one step down or up, whatever the finger does after pressing it. */
function stepper(board: Workshop, dir: -1 | 1, cardId: string): (() => HandleResult) | null {
  const card = board.cards.find(item => item.id === cardId)
  if (!card || axisLocked(board).has(cardId)) return null
  const axis = board.axis!
  const start = card.at ?? axisValueAt(axis, 0.5)
  const value = card.at === undefined ? axisSnap(board, start) : nudge(board, start, dir)
  const next = card.range ? axisSetRange(board, cardId, nudge(board, card.range[0], dir), nudge(board, card.range[1], dir)) : axisPlace(board, cardId, value)
  return () => ({ next })
}

/** The edits between two axis boards: place_card or set_value for each chip that moved, then whatever else changed. */
export function axisEditsBetween(before: Workshop, after: Workshop): WorkshopEdit[] {
  const edits: WorkshopEdit[] = []
  let base = before
  for (const card of after.cards) {
    const was = before.cards.find(item => item.id === card.id)
    if (!was) continue
    if (was.at === card.at && was.row === card.row && was.laneId === card.laneId && JSON.stringify(was.range) === JSON.stringify(card.range)) continue
    if (card.at === undefined) edits.push({ kind: 'place_card', card: { id: card.id }, tray: true })
    else if (card.range) edits.push({ kind: 'set_value', card: { id: card.id }, low: card.range[0], high: card.range[1] })
    else edits.push({ kind: 'place_card', card: { id: card.id }, at: card.at, ...(card.row !== undefined && card.row !== was.row && { row: { id: card.row } }) })
    base = { ...base, cards: base.cards.map(item => item.id === card.id ? card : item) }
  }
  return [...edits, ...workshopEditsBetween(base, after)]
}

/** The layer: the line, ticks and words at its ends, anchors, stems, the class's spread, a shift arrow and the truth. */
export function paintAxis(board: Workshop, state: Pick<BoardLayerState, 'layout' | 'release' | 'earlier' | 'answering'> & Partial<BoardLayerState>): LayerShape[] {
  const axis = board.axis!
  const g = axisLayout(board, state.layout)
  const { width, pad, lineY } = g
  // Learn mode's words a size up (axisLayout's type), as the chips are.
  const fs = g.r
  const x = (value: number) => axisX(board, value, width, pad)
  const out: LayerShape[] = []
  const answer = answerSet(board)
  const ink = axisInk(board)
  // Words the layer sets just above the line (the truth's value, "You stayed put") go above a marker standing there: the
  // marker is a note, drawn over the layer, and would hide them.
  const markers = g.parts.filter(part => part.marker)
  const clear = (at: number, y: number) => markers.reduce((top, part) => at >= part.x - 4 && at <= part.x + part.width + 4 && top > part.y - 6 && top < part.y + part.height + 18 ? Math.min(top, part.y - 8) : top, y)
  // The line and its ticks.
  out.push({ t: 'line', x1: pad, y1: lineY, x2: width - pad, y2: lineY, color: ink.ink, width: 4, role: 'axis-line' })
  // (in the studio look every value is written, or every second or third one, so that none runs into the next; on a phone too,
  // there by how wide the words are)
  const ticks = axisTicks(board), named = ticks.filter(tick => tick.major)
  const every = board.look ? Math.ceil(fs(9) * Math.max(...named.map(tick => tick.text.length)) * (named.length - 1) / (width - 2 * pad))
    : state.layout?.narrow && named[1] ? Math.ceil((Math.max(...named.map(tick => chromeTextWidth(tick.text, fs(12)))) + 6) / (x(named[1].at) - x(named[0].at))) : 1
  for (const tick of ticks) {
    out.push({ t: 'line', x1: x(tick.at), y1: lineY - (tick.major ? 10 : 6), x2: x(tick.at), y2: lineY + (tick.major ? 10 : 6), color: ink.ink, width: tick.major ? 2 : 1 })
    if (tick.major && !(named.indexOf(tick) % every)) out.push({ t: 'text', x: x(tick.at), y: lineY + fs(30) + 4, text: tick.text, color: ink.ink, size: fs(state.layout?.narrow ? 12 : 15), anchor: 'middle', role: 'axis-tick' })
  }
  // (in the studio look the two ends share one size that fits the board, and where they would meet the left one stands a line higher)
  const ends = board.look && axis.labels ? axis.labels.map(text => chromeTextWidth(text, 1, true)) : [0, 0], size = Math.min(fs(16), (width - 20) / Math.max(...ends))
  axis.labels?.forEach((text, i) => {
    const from = Math.min(pad, width - 10 - ends[i] * size), meet = !i && (ends[0] + ends[1]) * size + 24 > width - 2 * pad
    out.push({ t: 'text', x: i ? width - from : from, y: lineY - 18 - (meet ? size * 1.25 : 0), text, color: ink.ink, size, anchor: i ? 'end' : 'start', bold: true, role: 'axis-end' })
  })
  // Anchors: sourced marks shown from the start ("GPT-2: 1.5 billion").
  for (const anchor of axis.anchors ?? []) {
    out.push({ t: 'line', x1: x(anchor.at), y1: g.nameH + fs(22), x2: x(anchor.at), y2: lineY, color: ink.week, width: 2, dash: '5 5', role: 'axis-anchor' })
    out.push({ t: 'rect', x: x(anchor.at) - 7, y: lineY - 7, w: 14, h: 14, rx: 3, color: ink.week })
    out.push({ t: 'text', x: x(anchor.at), y: g.nameH + fs(14), text: anchor.label, color: ink.ink, size: fs(14), anchor: 'middle', halo: ink.halo })
  }
  // Stems: each placed chip stands on its value.
  for (const part of g.parts) {
    if (!part.name.startsWith('card-')) continue
    const card = board.cards.find(item => 'card-' + item.id === part.name)!
    if (card.at === undefined) continue
    if (card.range) {
      out.push({ t: 'rect', x: x(card.range[0]), y: lineY - 6, w: Math.max(2, x(card.range[1]) - x(card.range[0])), h: 12, rx: 6, color: ink.bar, opacity: 0.55, role: 'axis-range' })
      // Its two grips, drawn on the chip's ends (above the notes) and on the bar's ends on the line, so a person sees what to pull.
      for (const end of ['lo', 'hi'] as const) {
        const grip = g.parts.find(item => item.name === 'handle-' + end + '-' + card.id)
        if (!grip) continue
        out.push({ t: 'rect', x: grip.x + grip.width / 2 - 5, y: part.y + 8, w: 10, h: part.height - 16, rx: 5, color: ink.bar, role: 'grip-' + end })
        // On the line each end is a small triangle pointing down onto its value, as a placed marker's caret does.
        const ex = x(card.range[end === 'lo' ? 0 : 1])
        out.push({ t: 'path', d: `M ${ex - 9} ${lineY - 16} H ${ex + 9} L ${ex} ${lineY - 1} Z`, color: ink.bar, fill: ink.bar, width: 1.5, role: 'grip-' + end + '-line' })
      }
      continue
    }
    // A marker's tip touches the line: a stem only for one standing higher (fanned, or on a row above).
    if (part.marker && part.y + part.height >= lineY - 4) continue
    out.push({ t: 'line', x1: x(card.at), y1: part.y + part.height, x2: x(card.at), y2: lineY, color: ink.ink, width: 2, role: 'axis-stem' })
    out.push({ t: 'rect', x: x(card.at) - 6, y: lineY - 6, w: 12, h: 12, rx: 6, color: answer.has(card.id) ? ink.bar : ink.week })
  }
  // The class's spread (a distribution tally): shown when the rule says, labelled you, class median and truth.
  const rule = tallyRule(board)
  const host = board.tally?.viewer === 'host'
  const due = rule && (rule.show === 'always' || host || (rule.show === 'after-answer' && axisAnswered(board)))
  if (g.histTop !== null && board.tally?.as === 'distribution' && due) {
    const top = g.histTop
    for (const bar of axisHistogram(board, width, pad, HIST_H)) {
      if (bar.h > 0) out.push({ t: 'rect', x: bar.x + 2, y: top + HIST_H - bar.h, w: Math.max(1, bar.w - 4), h: bar.h, rx: 3, color: ink.bin, opacity: 0.6, role: 'axis-bin', anim: { kind: 'drop', key: 'bin-' + bar.x, delay: 30 } })
    }
    out.push({ t: 'line', x1: pad, y1: top + HIST_H, x2: width - pad, y2: top + HIST_H, color: ink.faint, width: 1 })
    const labels: { at: number; text: string; color: string }[] = []
    const mine = board.cards.find(card => answer.has(card.id) && card.at !== undefined)
    if (mine) labels.push({ at: mine.range ? (mine.range[0] + mine.range[1]) / 2 : mine.at!, text: 'you', color: ink.shift })
    if (board.tally.median !== undefined) labels.push({ at: board.tally.median, text: 'class median', color: ink.ink })
    const truth = state.release?.truth
    if (truth?.t === 'values' && revealRule(board)?.truth) for (const value of Object.values(truth.at)) labels.push({ at: value, text: 'truth', color: ink.close.full })
    // One row just above the spread, under the tick words (stacking them upward ran "class median" into the 50, 60 and
    // 70 on a phone, TEST v2.10.11): labels packed left to right so none covers another, kept on the board; a label
    // pushed off its own mark is tied to it by a short leader.
    for (const place of axisSpreadLabels(labels.map(label => ({ x: x(label.at), text: label.text })), fs(14), width)) {
      const label = labels[place.i]
      out.push({ t: 'line', x1: place.at, y1: top - 4, x2: place.at, y2: top + HIST_H, color: label.color, width: 2, dash: label.text === 'class median' ? '6 4' : undefined, role: 'axis-mark-' + label.text.replace(' ', '-') })
      if (place.at < place.left + 2 || place.at > place.right - 2) {
        const near = Math.min(Math.max(place.at, place.left + 2), place.right - 2)
        out.push({ t: 'line', x1: place.at, y1: top - 4, x2: near, y2: top - 8, color: label.color, width: 1.5, role: 'axis-label-leader' })
      }
      out.push({ t: 'text', x: (place.left + place.right) / 2, y: top - 8, text: label.text, color: label.color, size: fs(14), anchor: 'middle', bold: true, halo: ink.halo, role: 'axis-label' })
    }
    out.push({ t: 'text', x: width - pad, y: top + HIST_H + fs(20), text: board.tally.n + (board.tally.n === 1 ? ' answer' : ' answers'), color: ink.ink, size: fs(13), anchor: 'end' })
  }
  // A paired spectrum: how far this person moved since their earlier answer (the host passes only their own).
  for (const [id, was] of Object.entries(state.earlier ?? {})) {
    const card = board.cards.find(item => item.id === id)
    if (!card || card.at === undefined || !Number.isFinite(was)) continue
    const a = x(was), b = x(card.at), y = lineY - 40
    out.push({ t: 'rect', x: a - 7, y: lineY - 7, w: 14, h: 14, rx: 7, color: ink.week, role: 'axis-earlier' })
    if (Math.abs(b - a) > 8) {
      const d = 'M' + a + ' ' + (lineY - 8) + ' C' + a + ' ' + y + ' ' + b + ' ' + y + ' ' + (b - Math.sign(b - a) * 10) + ' ' + (lineY - 14)
      out.push({ t: 'path', d, color: ink.shift, width: 3, role: 'axis-shift', arrow: { x: b - Math.sign(b - a) * 6, y: lineY - 10, angle: b > a ? 60 : 120 }, anim: { kind: 'draw', key: 'shift-' + id + '-' + was + '-' + card.at } })
    }
    const moved = axis.scale === 'log' ? '×' + Number((card.at / was).toPrecision(2)) : (card.at - was >= 0 ? '+' : '−') + Number(Math.abs(card.at - was).toPrecision(3))
    out.push({ t: 'text', x: (a + b) / 2, y: clear((a + b) / 2, y - 6), text: Math.abs(b - a) > 8 ? 'You moved ' + moved : 'You stayed put', color: ink.shift, size: fs(15), anchor: 'middle', bold: true, halo: ink.halo, role: 'axis-shift-label' })
  }
  // The truth, for this person once graded: only from the host's release, never from the board.
  const truth = state.release?.truth
  if (truth?.t === 'values' && revealRule(board)?.truth) {
    const ids = Object.keys(truth.at).sort((p, q) => truth.at[p] - truth.at[q])
    ids.forEach((id, i) => {
      const value = truth.at[id]
      const tx = x(value)
      const close = truth.close[id] ?? 'off'
      const tone = ink.close[close]
      const card = board.cards.find(item => item.id === id)
      const guess = card?.range ? undefined : card?.at
      if (guess !== undefined && Math.abs(x(guess) - tx) > 2) {
        out.push({ t: 'path', d: 'M' + x(guess) + ' ' + (lineY + 16) + ' Q' + (x(guess) + tx) / 2 + ' ' + (lineY + 40) + ' ' + tx + ' ' + (lineY + 16), color: tone, width: 3, role: 'axis-drift-' + close,
          arrow: { x: tx, y: lineY + 16, angle: tx > x(guess) ? -30 : 210 }, anim: { kind: 'draw', key: 'drift-' + id + '-' + guess + '-' + value, delay: 160 + i * 140 } })
      }
      out.push({ t: 'rect', x: tx - 9, y: lineY - 9, w: 18, h: 18, rx: 9, color: tone, role: 'axis-truth', anim: { kind: board.axis!.mode === 'estimate' ? 'pulse' : 'drop', key: 'truth-' + id + '-' + value, delay: i * 140 } })
      out.push({ t: 'text', x: tx, y: clear(tx, lineY - 18), text: axisText(board, value), color: tone, size: fs(14), anchor: 'middle', bold: true, halo: ink.halo, role: 'axis-truth-label' })
    })
  }
  return out
}

/**
 * Where the spread's labels (you, class median, truth) sit along one row: each centred on its mark where it can be,
 * else pushed along just far enough that no two cover each other, all within the board (a 4-unit margin). Widths are
 * a bold face's (0.62 of the size a letter), generous so the row holds in any face the host draws.
 */
export function axisSpreadLabels(labels: { x: number; text: string }[], size: number, width: number): { i: number; at: number; left: number; right: number }[] {
  const gap = 8, edge = 4
  const rows = labels.map((label, i) => ({ i, at: label.x, w: Math.ceil(label.text.length * size * 0.62) + 6 })).sort((a, b) => a.at - b.at || a.i - b.i)
  const left: number[] = []
  rows.forEach((row, k) => { left[k] = Math.max(edge, row.at - row.w / 2, k ? left[k - 1] + rows[k - 1].w + gap : edge) })
  for (let k = rows.length - 1; k >= 0; k--) left[k] = Math.max(edge, Math.min(left[k], (k < rows.length - 1 ? left[k + 1] - gap : width - edge) - rows[k].w))
  return rows.map((row, k) => ({ i: row.i, at: row.at, left: left[k], right: left[k] + row.w }))
}

function keyEdit(board: Workshop, part: string, { key, shiftKey }: { key: string; shiftKey: boolean }): WorkshopEdit[] | null {
  const grip = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(part)
  const id = grip ? grip[2] : /^card-(.+)$/.exec(part)?.[1]
  const card = id ? board.cards.find(item => item.id === id) : undefined
  if (!card || axisLocked(board).has(card.id)) return null
  const steps = (shiftKey ? 10 : 1) * (key === 'ArrowLeft' ? -1 : key === 'ArrowRight' ? 1 : 0)
  if (card.range && grip && (grip[1] === 'lo' || grip[1] === 'hi') && steps) {
    const [lo, hi] = card.range
    const moved = nudge(board, grip[1] === 'lo' ? lo : hi, steps)
    return [{ kind: 'set_value', card: { id: card.id }, low: grip[1] === 'lo' ? Math.min(moved, hi) : lo, high: grip[1] === 'hi' ? Math.max(moved, lo) : hi }]
  }
  if (steps && card.at !== undefined) {
    if (card.range) return [{ kind: 'set_value', card: { id: card.id }, low: nudge(board, card.range[0], steps), high: nudge(board, card.range[1], steps) }]
    return [{ kind: 'place_card', card: { id: card.id }, at: nudge(board, card.at, steps) }]
  }
  if (key === 'Enter' && card.at === undefined) return [{ kind: 'place_card', card: { id: card.id }, at: axisValueAt(board.axis!, 0.5) }]
  const rows = board.axis!.rows
  if (rows && card.at !== undefined && (key === 'ArrowUp' || key === 'ArrowDown')) {
    const at = rows.findIndex(row => row.id === card.row)
    const next = rows[Math.min(rows.length - 1, Math.max(0, at + (key === 'ArrowUp' ? -1 : 1)))]
    return next.id === card.row ? null : [{ kind: 'place_card', card: { id: card.id }, at: card.at, row: { id: next.id } }]
  }
  if ((key === 'Escape' || key === 'Backspace') && card.at !== undefined) return [{ kind: 'place_card', card: { id: card.id }, tray: true }]
  return null
}

export const axisKit: WorkshopBoardKit = {
  laneCues: false,
  places: (board, layout) => axisLayout(board, layout),
  notes: (board, layout, origin, style) => partNotes(axisLayout(board, layout).parts, board, origin, style),
  editsBetween: axisEditsBetween,
  layer: slate => createBoardLayer(slate, (board, state) => paintAxis(board, state)),
  chooser: (board, cardId, grab, layout) => axisDragBehavior(board, cardId, grab, layout),
  refusalAt(board, cardId) {
    const card = board.cards.find(item => item.id === cardId)
    return card && axisLocked(board).has(cardId) ? { laneId: card.laneId, reason: '“' + card.label + '” is an anchor: it stays put.' } : null
  },
  dropTargets(board, cardId, layout) {
    const card = board.cards.find(item => item.id === cardId)
    if (!card || axisLocked(board).has(cardId)) return []
    const g = axisLayout(board, layout)
    const { tray } = axisAreas(board)
    // The line: each row's band down to the line (a chip takes the value under it, snapped), lit along the line itself.
    const out: DropTarget[] = g.bands.map((band, i) => {
      const last = i === g.bands.length - 1
      const bottom = last ? g.lineY + 22 : band.top + band.height
      return { name: 'band-' + (band.id || 'line'), x: g.pad - 16, y: band.top, width: g.width - 2 * g.pad + 32, height: bottom - band.top, open: true,
        ...(last && { line: { x1: g.pad, x2: g.width - g.pad, y: g.lineY } }) }
    })
    // The tray, for a chip on the line: let go there, it goes back.
    const box = card.laneId !== tray ? g.parts.find(part => part.name === 'column-' + tray) : undefined
    if (box) out.push({ name: 'column-' + tray, x: box.x, y: box.y, width: box.width, height: box.height, open: true })
    return out
  },
  handleDrag(board, handleId, grab, layout) {
    const m = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(handleId)
    if (!m) return null
    if (m[1] === 'lo' || m[1] === 'hi') return rangeGrip(board, m[1], m[2], grab, layout)
    return stepper(board, m[1] === 'dec' ? -1 : 1, m[2])
  },
  keyEdit,
  cardKeys: 'Left and Right move it along the line, Shift for ten steps; Up and Down change its row; Escape takes it back to the tray.',
  cardName(board, cardId) {
    const card = board.cards.find(item => item.id === cardId)
    if (!card) return null
    const label = card.label || 'Empty chip'
    const anchor = axisLocked(board).has(card.id)
    const row = card.row && board.axis?.rows?.find(item => item.id === card.row)?.label
    if (card.range) return label + ', ' + axisText(board, card.range[0]) + ' to ' + axisText(board, card.range[1]) + '. Left and Right move the range; its two ends move on their own.'
    if (card.at !== undefined) {
      return label + ', at ' + axisText(board, card.at) + (row ? ' on ' + row : '') + (anchor ? ': an anchor, it stays put.'
        : '. Left and Right move it along the line, Shift for ten steps' + (board.axis?.rows ? '; Up and Down change its row' : '') + '; Escape takes it back to the tray.')
    }
    return label + ', in ' + board.lanes[1].label + '. Enter puts it on the middle of the line.'
  },
  cardOfPart: (board, part) => {
    const m = /^(?:card|handle-(?:lo|hi|dec|inc))-(.+)$/.exec(part)
    return m && board.cards.some(card => card.id === m[1]) ? m[1] : null
  },
  label(board, part) {
    const m = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(part)
    const card = m ? board.cards.find(item => item.id === m[2]) : undefined
    if (!m || !card) return null
    if (m[1] === 'lo' || m[1] === 'hi') return (m[1] === 'lo' ? 'Low end' : 'High end') + ' of ' + card.label + ', ' + axisText(board, card.range![m[1] === 'lo' ? 0 : 1]) + '. Left and Right move it.'
    return (m[1] === 'dec' ? 'Lower ' : 'Raise ') + card.label + (card.at !== undefined ? ', now ' + axisText(board, card.at) : '') + '.'
  },
}
