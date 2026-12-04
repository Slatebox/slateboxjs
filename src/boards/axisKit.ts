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
import { createBoardLayer, layerInk, type LayerShape } from '../workshops/boardLayer'
import { partNotes, workshopEditsBetween } from './readouts'

/** The board's geometry: a wide strip. Rows add a band each; the class's spread adds room under the line. */
/** A paired spectrum's arrow: bright enough on a course's navy and on paper. */
const SHIFT = 'var(--slatebox-board-shift, #a855f7)'
/** The class's spread: a soft blue that reads on paper and on navy. */
const BIN = 'var(--slatebox-board-bin, #7fa6c4)'
const WIDE = 1600, PAD = 90, BAND = 120, CHIP_W = 168, CHIP_H = 60, TRAY_H = 104, HIST_H = 86, NAME_H = 40

export interface AxisGeometry { parts: PartPlace[]; width: number; height: number; lineY: number; pad: number; bands: { id: string; top: number; height: number }[]; histTop: number | null; trayTop: number }

const answerSet = (board: Workshop) => new Set(axisAnswerCards(board))
const showsSpread = (board: Workshop) => tallyRule(board)?.as === 'distribution'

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
  const width = narrow ? Math.max(300, layout.width ?? 390) : WIDE
  const pad = narrow ? 36 : PAD
  const chipW = narrow ? 112 : CHIP_W, chipH = narrow ? 52 : CHIP_H
  const { line, tray } = axisAreas(board)
  const parts: PartPlace[] = []
  const placed = board.cards.filter(card => card.laneId === line && card.at !== undefined)
  const fan = levels(board, placed.filter(card => !card.range), width, chipW)
  const rows = axis.rows ?? [{ id: '', label: '' }]
  const most = (id: string) => Math.max(0, ...placed.filter(card => (card.row ?? '') === id).map(card => fan.get(card.id) ?? 0))
  const bands: AxisGeometry['bands'] = []
  let y = NAME_H + (axis.anchors?.length ? 30 : 0)
  for (const row of rows) {
    const height = BAND + most(row.id) * (chipH + 6)
    bands.push({ id: row.id, top: y, height })
    y += height
  }
  const lineY = y + 14
  const histTop = showsSpread(board) ? lineY + 104 : null
  const under = histTop !== null ? histTop + HIST_H + 36 : lineY + 54
  // A phone: a stepper per answer chip under the line (− value +), the outline a finger answers with.
  const answer = answerSet(board)
  const steppers = narrow ? board.cards.filter(card => answer.has(card.id)) : []
  const stepTop = under
  const trayTop = stepTop + steppers.length * 56 + (steppers.length ? 10 : 0)
  parts.push({ name: 'column-' + line, x: 0, y: 0, width, height: (histTop !== null ? histTop + HIST_H + 28 : lineY + 44), fill: 'transparent', lineWidth: 0 })
  parts.push({ name: 'lane-' + line, x: 8, y: 4, width: Math.min(360, width - 16), height: 32, text: board.lanes[0].label, fill: 'transparent', lineWidth: 0, fontSize: 15 })
  parts.push({ name: 'caption-' + line, x: width - 220, y: 4, width: 212, height: 32, text: axisRules.caption(board, line), fill: 'transparent', lineWidth: 0, fontSize: 14 })
  // Placed chips: in their row's band, standing on their stem; fanned upward when they would overlap.
  for (const card of placed) {
    const band = bands.find(item => item.id === (card.row ?? '')) ?? bands[0]
    const level = fan.get(card.id) ?? 0
    const top = band.top + band.height - chipH - 26 - level * (chipH + 6)
    if (card.range) {
      const x1 = axisX(board, card.range[0], width, pad), x2 = axisX(board, card.range[1], width, pad)
      const left = Math.min(x1, x2 - 64 / 2), w = Math.max(64, x2 - x1)
      parts.push({ name: 'card-' + card.id, x: Math.min(left, width - pad - w), y: top, width: w, height: chipH, text: card.label + '\n' + axisText(board, card.range[0]) + ' to ' + axisText(board, card.range[1]), fontSize: narrow ? 12 : 14 })
      parts.push({ name: 'handle-lo-' + card.id, x: x1 - 22, y: top - 4, width: 44, height: chipH + 8 })
      parts.push({ name: 'handle-hi-' + card.id, x: x2 - 22, y: top - 4, width: 44, height: chipH + 8 })
      continue
    }
    const x = axisX(board, card.at!, width, pad)
    parts.push({ name: 'card-' + card.id, x: x - chipW / 2, y: top, width: chipW, height: chipH, text: card.label + '\n' + axisText(board, card.at!), fontSize: narrow ? 12 : 14,
      ...(axisLocked(board).has(card.id) && { fill: '#ece7da', borderStyle: 'dashed' as const }) })
  }
  steppers.forEach((card, i) => {
    const top = stepTop + i * 56
    parts.push({ name: 'handle-dec-' + card.id, x: 8, y: top, width: 44, height: 44 })
    parts.push({ name: 'handle-inc-' + card.id, x: width - 52, y: top, width: 44, height: 44 })
  })
  // The tray: chips not placed yet, in a row (wrapping).
  parts.push({ name: 'column-' + tray, x: 0, y: trayTop, width, height: TRAY_H, fill: 'transparent', line: '#c9c2b2', lineWidth: 1, borderStyle: 'dashed' })
  parts.push({ name: 'lane-' + tray, x: 12, y: trayTop + 6, width: 200, height: 28, text: board.lanes[1].label, fill: 'transparent', lineWidth: 0, fontSize: 14 })
  parts.push({ name: 'caption-' + tray, x: 216, y: trayTop + 6, width: 200, height: 28, text: axisRules.caption(board, tray), fill: 'transparent', lineWidth: 0, fontSize: 13 })
  const waiting = board.cards.filter(card => card.laneId === tray)
  const perRow = Math.max(1, Math.floor((width - 24) / (chipW + 12)))
  waiting.forEach((card, i) => {
    parts.push({ name: 'card-' + card.id, x: 12 + (i % perRow) * (chipW + 12), y: trayTop + 38 + Math.floor(i / perRow) * (chipH + 8), width: chipW, height: chipH, text: card.label, fontSize: narrow ? 12 : 14 })
  })
  const trayRows = Math.max(1, Math.ceil(waiting.length / perRow))
  const height = trayTop + Math.max(TRAY_H, 38 + trayRows * (chipH + 8))
  parts.find(part => part.name === 'column-' + tray)!.height = height - trayTop
  return { parts, width, height, lineY, pad, bands, histTop, trayTop }
}

/** The kit's view of a board's step on the line, in its own unit. */
const stepOf = (board: Workshop) => axisStep(board)
const nudge = (board: Workshop, value: number, steps: number) => {
  const axis = board.axis!
  if (axis.scale === 'log') return axisSnap(board, value * 10 ** (steps * 0.05))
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
  const x = (value: number) => axisX(board, value, width, pad)
  const out: LayerShape[] = []
  const answer = answerSet(board)
  // The line and its ticks.
  out.push({ t: 'line', x1: pad, y1: lineY, x2: width - pad, y2: lineY, color: layerInk.canvasInk, width: 4, role: 'axis-line' })
  for (const tick of axisTicks(board)) {
    out.push({ t: 'line', x1: x(tick.at), y1: lineY - (tick.major ? 10 : 6), x2: x(tick.at), y2: lineY + (tick.major ? 10 : 6), color: layerInk.canvasInk, width: tick.major ? 2 : 1 })
    if (tick.major) out.push({ t: 'text', x: x(tick.at), y: lineY + 34, text: tick.text, color: layerInk.canvasInk, size: state.layout?.narrow ? 12 : 15, anchor: 'middle', role: 'axis-tick' })
  }
  if (axis.labels) {
    out.push({ t: 'text', x: pad, y: lineY - 18, text: axis.labels[0], color: layerInk.canvasInk, size: 16, anchor: 'start', bold: true, role: 'axis-end' })
    out.push({ t: 'text', x: width - pad, y: lineY - 18, text: axis.labels[1], color: layerInk.canvasInk, size: 16, anchor: 'end', bold: true, role: 'axis-end' })
  }
  // Anchors: sourced marks shown from the start ("GPT-2: 1.5 billion").
  for (const anchor of axis.anchors ?? []) {
    out.push({ t: 'line', x1: x(anchor.at), y1: NAME_H + 22, x2: x(anchor.at), y2: lineY, color: layerInk.week, width: 2, dash: '5 5', role: 'axis-anchor' })
    out.push({ t: 'rect', x: x(anchor.at) - 7, y: lineY - 7, w: 14, h: 14, rx: 3, color: layerInk.week })
    out.push({ t: 'text', x: x(anchor.at), y: NAME_H + 14, text: anchor.label, color: layerInk.canvasInk, size: 14, anchor: 'middle', halo: layerInk.halo })
  }
  // Stems: each placed chip stands on its value.
  for (const part of g.parts) {
    if (!part.name.startsWith('card-')) continue
    const card = board.cards.find(item => 'card-' + item.id === part.name)!
    if (card.at === undefined) continue
    if (card.range) {
      out.push({ t: 'rect', x: x(card.range[0]), y: lineY - 6, w: Math.max(2, x(card.range[1]) - x(card.range[0])), h: 12, rx: 6, color: layerInk.bar, opacity: 0.55, role: 'axis-range' })
      // Its two grips, drawn on the chip's ends (above the notes) so a person sees what to pull.
      for (const end of ['lo', 'hi'] as const) {
        const grip = g.parts.find(item => item.name === 'handle-' + end + '-' + card.id)
        if (grip) out.push({ t: 'rect', x: grip.x + grip.width / 2 - 5, y: grip.y + 12, w: 10, h: grip.height - 24, rx: 5, color: layerInk.bar, role: 'grip-' + end })
      }
      continue
    }
    out.push({ t: 'line', x1: x(card.at), y1: part.y + part.height, x2: x(card.at), y2: lineY, color: layerInk.canvasInk, width: 2, role: 'axis-stem' })
    out.push({ t: 'rect', x: x(card.at) - 6, y: lineY - 6, w: 12, h: 12, rx: 6, color: answer.has(card.id) ? layerInk.bar : layerInk.week })
  }
  // The class's spread (a distribution tally): shown when the rule says, labelled you, class median and truth.
  const rule = tallyRule(board)
  const host = board.tally?.viewer === 'host'
  const due = rule && (rule.show === 'always' || host || (rule.show === 'after-answer' && axisAnswered(board)))
  if (g.histTop !== null && board.tally?.as === 'distribution' && due) {
    const top = g.histTop
    for (const bar of axisHistogram(board, width, pad, HIST_H)) {
      if (bar.h > 0) out.push({ t: 'rect', x: bar.x + 2, y: top + HIST_H - bar.h, w: Math.max(1, bar.w - 4), h: bar.h, rx: 3, color: BIN, opacity: 0.6, role: 'axis-bin', anim: { kind: 'drop', key: 'bin-' + bar.x, delay: 30 } })
    }
    out.push({ t: 'line', x1: pad, y1: top + HIST_H, x2: width - pad, y2: top + HIST_H, color: layerInk.faint, width: 1 })
    const labels: { at: number; text: string; color: string }[] = []
    const mine = board.cards.find(card => answer.has(card.id) && card.at !== undefined)
    if (mine) labels.push({ at: mine.range ? (mine.range[0] + mine.range[1]) / 2 : mine.at!, text: 'you', color: SHIFT })
    if (board.tally.median !== undefined) labels.push({ at: board.tally.median, text: 'class median', color: layerInk.canvasInk })
    const truth = state.release?.truth
    if (truth?.t === 'values' && revealRule(board)?.truth) for (const value of Object.values(truth.at)) labels.push({ at: value, text: 'truth', color: closenessInk.full })
    labels.forEach((label, i) => {
      out.push({ t: 'line', x1: x(label.at), y1: top - 4 - i * 17 + 2, x2: x(label.at), y2: top + HIST_H, color: label.color, width: 2, dash: label.text === 'class median' ? '6 4' : undefined, role: 'axis-mark-' + label.text.replace(' ', '-') })
      out.push({ t: 'text', x: x(label.at), y: top - 8 - i * 17, text: label.text, color: label.color, size: 14, anchor: 'middle', bold: true, halo: layerInk.halo, role: 'axis-label' })
    })
    out.push({ t: 'text', x: width - pad, y: top + HIST_H + 20, text: board.tally.n + (board.tally.n === 1 ? ' answer' : ' answers'), color: layerInk.canvasInk, size: 13, anchor: 'end' })
  }
  // A paired spectrum: how far this person moved since their earlier answer (the host passes only their own).
  for (const [id, was] of Object.entries(state.earlier ?? {})) {
    const card = board.cards.find(item => item.id === id)
    if (!card || card.at === undefined || !Number.isFinite(was)) continue
    const a = x(was), b = x(card.at), y = lineY - 40
    out.push({ t: 'rect', x: a - 7, y: lineY - 7, w: 14, h: 14, rx: 7, color: layerInk.week, role: 'axis-earlier' })
    if (Math.abs(b - a) > 8) {
      const d = 'M' + a + ' ' + (lineY - 8) + ' C' + a + ' ' + y + ' ' + b + ' ' + y + ' ' + (b - Math.sign(b - a) * 10) + ' ' + (lineY - 14)
      out.push({ t: 'path', d, color: SHIFT, width: 3, role: 'axis-shift', arrow: { x: b - Math.sign(b - a) * 6, y: lineY - 10, angle: b > a ? 60 : 120 }, anim: { kind: 'draw', key: 'shift-' + id + '-' + was + '-' + card.at } })
    }
    const moved = axis.scale === 'log' ? '×' + Number((card.at / was).toPrecision(2)) : (card.at - was >= 0 ? '+' : '−') + Number(Math.abs(card.at - was).toPrecision(3))
    out.push({ t: 'text', x: (a + b) / 2, y: y - 6, text: Math.abs(b - a) > 8 ? 'You moved ' + moved : 'You stayed put', color: SHIFT, size: 15, anchor: 'middle', bold: true, halo: layerInk.halo, role: 'axis-shift-label' })
  }
  // The truth, for this person once graded: only from the host's release, never from the board.
  const truth = state.release?.truth
  if (truth?.t === 'values' && revealRule(board)?.truth) {
    const ids = Object.keys(truth.at).sort((p, q) => truth.at[p] - truth.at[q])
    ids.forEach((id, i) => {
      const value = truth.at[id]
      const tx = x(value)
      const close = truth.close[id] ?? 'off'
      const ink = closenessInk[close]
      const card = board.cards.find(item => item.id === id)
      const guess = card?.range ? undefined : card?.at
      if (guess !== undefined && Math.abs(x(guess) - tx) > 2) {
        out.push({ t: 'path', d: 'M' + x(guess) + ' ' + (lineY + 16) + ' Q' + (x(guess) + tx) / 2 + ' ' + (lineY + 40) + ' ' + tx + ' ' + (lineY + 16), color: ink, width: 3, role: 'axis-drift-' + close,
          arrow: { x: tx, y: lineY + 16, angle: tx > x(guess) ? -30 : 210 }, anim: { kind: 'draw', key: 'drift-' + id + '-' + guess + '-' + value, delay: 160 + i * 140 } })
      }
      out.push({ t: 'rect', x: tx - 9, y: lineY - 9, w: 18, h: 18, rx: 9, color: ink, role: 'axis-truth', anim: { kind: board.axis!.mode === 'estimate' ? 'pulse' : 'drop', key: 'truth-' + id + '-' + value, delay: i * 140 } })
      out.push({ t: 'text', x: tx, y: lineY - 18, text: axisText(board, value), color: ink, size: 14, anchor: 'middle', bold: true, halo: layerInk.halo, role: 'axis-truth-label' })
    })
  }
  return out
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
  handleDrag(board, handleId, grab, layout) {
    const m = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(handleId)
    if (!m) return null
    if (m[1] === 'lo' || m[1] === 'hi') return rangeGrip(board, m[1], m[2], grab, layout)
    const step = stepper(board, m[1] === 'dec' ? -1 : 1, m[2])
    return step ? () => step() : null
  },
  keyEdit,
  cardKeys: 'Left and Right move it along the line, Shift for ten steps; Up and Down change its row; Escape takes it back to the tray.',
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
