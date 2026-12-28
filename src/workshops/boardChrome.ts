// A board's chrome: drawn from data in the board's own layer and never saved. Its title, its rules as a
// legend of chips and as badges where they act (a column's bin or gate on its header, a path rule on the seam
// between two columns), the focus frame with its "Editing" and "Done" tags, and a draft's dashed frame with
// its "Preview · not added yet" tag. Rules stay data: every chip and badge is generated from the board's
// rulebook by boardLegend, so it cannot drift from what the rules do, and a rule a column's counter already
// shows ("2 / 3") is not said again. Nothing here is a note: it is never saved, exported as a note, or a card.
import type { Workshop, WorkshopBoardLayout } from './model'
import { rulebook, rulebookLoaded } from './kinds'
import { workshopLean } from './weigh'
import { asButton, renderLayerShapes, type LayerShape } from './boardLayer'
import { HEADER_TARGET, LANE_ROW, LANE_TOP, laneHeaderBoxes } from './laneHeader'
import { learnModel } from './learnHooks'
import { boardPalette } from './appearance'

/** Colours of the chrome, as tokens a host sets (light and dark) with these defaults behind them. */
export const chromeInk = {
  title: 'var(--slatebox-board-title, #1f3d33)',
  chip: 'var(--slatebox-board-chip, #f2efe4)',
  chipInk: 'var(--slatebox-board-chip-ink, #3d4b46)',
  focus: 'var(--slatebox-board-focus, #1f4a3a)',
  focusInk: 'var(--slatebox-board-focus-ink, #ffffff)',
  focusTint: 'var(--slatebox-board-focus-tint, #1f4a3a0b)',
  preview: 'var(--slatebox-board-preview, #8a6a1f)',
  previewFill: 'var(--slatebox-board-preview-fill, #f6cf86)',
  previewInk: 'var(--slatebox-board-preview-ink, #1f3d33)',
  halo: 'var(--slatebox-board-halo, #ffffff)',
  badge: 'var(--slatebox-board-badge, #ffffff)',
  badgeLine: 'var(--slatebox-board-grid, #d9ddd5)',
  badgeInk: 'var(--slatebox-board-ink, #34433f)',
}

export type LegendIcon = 'bin' | 'gate' | 'step' | 'oneway' | 'clock' | 'flag' | 'push' | 'lock' | 'rule'

/** One thing a board's legend says: an icon, a few words, and where on the board the same icon stands (if anywhere). */
export interface LegendItem {
  icon: LegendIcon
  /** A few words ("One column at a time"); the rule's full sentence stays the refusal and the chat's answer. */
  text: string
  /** A rule that only warns: its chip is outlined dashed. */
  warn?: boolean
  /** The column whose header carries the icon. */
  lane?: string
  /** The seams (from column, to column) that carry the icon. */
  seams?: [string, string][]
}

interface RuleData { kind: string; on?: boolean; severity?: string; lane?: string; into?: string; needs?: string[]; from?: string; to?: string[]; noSkip?: boolean }

const labelOf = (board: Workshop, id: string) => board.lanes.find(lane => lane.id === id)?.label ?? id
const trim = (sentence: string) => sentence.replace(/\.$/, '')
const fieldWords: Record<string, string> = { amount: 'an amount', owner: 'an owner', due: 'a date', estimate: 'an estimate' }

/**
 * What a board's legend says, from its rules (as data). A column's limit is left out: its counter says it.
 * - A board of columns: which way it leans when it weighs two columns, then its rulebook's rules that are on (a bin, a gate, a path).
 * - A launch plan, hiring plan or pipeline: its own sentences, a few words each (the rulebook must have loaded;
 *   until it has, the legend is empty).
 * - A map: nothing (its stations say what they hold).
 */
export function boardLegend(board: Workshop): LegendItem[] {
  if (board.lanes[0]?.station) return []
  if (board.kind) return kitLegend(board)
  const items: LegendItem[] = []
  // A board that weighs says first which way it leans ("Leans Pros, 7 to 4"); its columns' counters say their weights.
  const lean = workshopLean(board)
  if (lean) items.push({ icon: 'flag', text: lean.words })
  const lanes = board.lanes.map(lane => lane.id)
  const rules = ((board.behaviour as { rules?: RuleData[] } | undefined)?.rules ?? []).filter(rule => rule.on !== false)
  for (const rule of rules) {
    const warn = rule.severity === 'warn' || undefined
    const at = (item: LegendItem) => items.push(warn ? { ...item, warn } : item)
    if (rule.kind === 'bin' && rule.lane) at({ icon: 'bin', text: labelOf(board, rule.lane) + ' is a bin', lane: rule.lane })
    else if (rule.kind === 'gate' && rule.into) at({ icon: 'gate', text: labelOf(board, rule.into) + ' needs ' + (rule.needs ?? []).map(need => fieldWords[need] ?? need).join(' and '), lane: rule.into })
    else if (rule.kind === 'path' && rule.from) {
      if (!rule.to) at({ icon: 'step', text: 'One column at a time', seams: lanes.slice(1).map((id, i) => [lanes[i], id] as [string, string]) })
      else {
        const from = rule.from
        const seams = rule.to.filter(id => Math.abs(lanes.indexOf(id) - lanes.indexOf(from)) === 1).map(id => [from, id] as [string, string])
        at({ icon: 'oneway', text: labelOf(board, from) + ' → ' + rule.to.map(id => labelOf(board, id)).join(' or ') + ' only', seams })
      }
    }
  }
  return items
}

/** A plan's or a pipeline's legend: its own sentences in a chip's few words. */
function kitLegend(board: Workshop): LegendItem[] {
  if (!rulebookLoaded()) return []
  let lines: string[]
  try { lines = rulebook().lines(board) } catch { return [] }
  const items: LegendItem[] = []
  for (const line of lines) {
    const text = trim(line)
    // A stage's limit is its counter's to say; a parking area's note says what it is on the board itself.
    if (/ holds \d+$/.test(text) || / holds cards not placed yet/.test(text)) continue
    const warn = / \(a warning only\)$/.test(text) || undefined
    const icon: LegendIcon = /weekend|working day|whole week/i.test(text) ? 'clock' : /slip|push/i.test(text) ? 'push'
      : /hard line|ends by|launch|go-live/i.test(text) ? 'flag' : /lock/i.test(text) ? 'lock' : /one stage at a time/i.test(text) ? 'step' : 'rule'
    items.push({ icon, text: shorten(text), ...(warn && { warn }) })
  }
  return items
}

/** The plans' and pipelines' sentences, in a chip's few words. */
function shorten(text: string): string {
  const plain = text.replace(/ \(a warning only\)$/, '')
  if (/^Days are working days/i.test(plain)) return 'Weekends skipped'
  if (/^A slip pushes the/i.test(plain)) return 'A slip pushes what waits'
  if (/ is a hard line/i.test(plain)) return 'Hard line'
  if (/^Every task ends by (.*)$/i.test(plain)) return plain.replace(/^Every task ends by (.*)$/i, 'Ends by $1')
  if (/^Hires snap to whole weeks$/i.test(plain)) return 'Whole weeks'
  if (/^Deals move one stage at a time$/i.test(plain)) return 'One stage at a time'
  if (/^A won deal needs an amount$/i.test(plain)) return 'Won needs an amount'
  return plain.length > 46 ? plain.slice(0, 44).replace(/\s+\S*$/, '') + '…' : plain
}

/** The width of words at a type size (the layer measures nothing: an average glyph is about half an em). */
export const chromeTextWidth = (text: string, size: number, bold = false) => Math.ceil(text.length * size * (bold ? 0.58 : 0.52))

function icon(kind: LegendIcon, x: number, y: number, color: string, size = 12): LayerShape[] {
  const s = size / 12
  // Points move to (x, y); an arc's radii only scale.
  const at = (d: string) => d.replace(/A(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g, (_, rx, ry) => `A${+rx * s} ${+ry * s}`)
    .replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (_, a, b) => `${+(x + +a * s).toFixed(1)},${+(y + +b * s).toFixed(1)}`)
  const path = (d: string, width = 1.6): LayerShape => ({ t: 'path', d: at(d), color, width: width * s })
  switch (kind) {
    case 'bin': return [path('M2,3 L10,3 M4.5,3 L4.5,1.5 L7.5,1.5 L7.5,3 M3,3 L3.8,11 L8.2,11 L9,3')]
    case 'gate': return [path('M2,11 L2,3 L10,3 L10,11 M6,3 L6,11 M2,7 L10,7')]
    case 'step': return [path('M4,2 L8,6 L4,10', 1.8)]
    case 'oneway': return [path('M1,6 L10,6 M7,3 L10,6 L7,9', 1.8)]
    case 'clock': return [path('M6,1 A5,5 0 1 1 6,11 A5,5 0 1 1 6,1 M6,3.5 L6,6 L8,7.5')]
    case 'flag': return [path('M3,11 L3,1.5 L10,3.5 L3,6')]
    case 'push': return [path('M1,6 L7,6 M4.5,3.5 L7,6 L4.5,8.5 M9.5,2 L9.5,10', 1.7)]
    case 'lock': return [path('M3,6 L9,6 L9,11 L3,11 Z M4.5,6 L4.5,4 Q6,1.5 7.5,4 L7.5,6')]
    default: return [path('M6,1 A5,5 0 1 1 6,11 A5,5 0 1 1 6,1 M6,4 L6,6.5 M6,8.5 L6,8.6', 1.7)]
  }
}

/** A rounded box as a path (a frame, a chip, a badge). */
const roundRect = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r},${y} H${x + w - r} A${r},${r} 0 0 1 ${x + w},${y + r} V${y + h - r} A${r},${r} 0 0 1 ${x + w - r},${y + h} H${x + r} A${r},${r} 0 0 1 ${x},${y + h - r} V${y + r} A${r},${r} 0 0 1 ${x + r},${y} Z`

interface ChipLook { fill?: string; ink?: string; line?: string; bold?: boolean; role?: string; width?: number }

/** A chip's width at a scale. */
function chipWidth(item: { icon?: LegendIcon; text: string }, k: number, bold = false) {
  return Math.round(10 * k + (item.icon ? 17 * k : 0) + chromeTextWidth(item.text, 13 * k, bold) + 10 * k)
}

function chip(x: number, y: number, item: { icon?: LegendIcon; text: string; warn?: boolean }, k: number, look: ChipLook = {}): LayerShape[] {
  const h = 24 * k, pad = 10 * k, iconW = item.icon ? 17 * k : 0
  const width = look.width ?? chipWidth(item, k, look.bold)
  const ink = look.ink ?? chromeInk.chipInk
  const shapes: LayerShape[] = [{ t: 'path', d: roundRect(x, y, width, h, h / 2), color: item.warn ? chromeInk.preview : look.line ?? 'none', width: 1,
    fill: look.fill ?? chromeInk.chip, ...(item.warn && { dash: '3 3' }), ...(look.role && { role: look.role + '-box' }) }]
  if (item.icon) shapes.push(...icon(item.icon, x + pad, y + 6 * k, ink, 12 * k))
  // A pill given its own width (a callout's kicker, measured generously for capitals) centers its words in it.
  const centered = look.width !== undefined && !item.icon
  shapes.push({ t: 'text', x: centered ? x + width / 2 : x + pad + iconW, y: y + 16.5 * k, text: item.text, color: ink, size: 13 * k, role: look.role ?? 'legend',
    ...(centered && { anchor: 'middle' as const }), ...(look.bold && { bold: true }) })
  return shapes
}

/** A kicker's pill: capitals are wider than the average glyph the chips are measured by. */
const kickerChipWidth = (kicker: string, k: number) => Math.round(24 * k + chromeTextWidth(kicker.toUpperCase(), 13 * k, true) * 1.22)

/** A badge on the board: an icon in a small circle (a column's header corner, or a seam). */
function badge(kind: LegendIcon, cx: number, cy: number, role: string, ink: BoardInk = defaultInk): LayerShape[] {
  return [{ t: 'path', d: roundRect(cx - 11, cy - 11, 22, 22, 11), color: ink.badgeLine, width: 1, fill: ink.badge, role },
    ...icon(kind, cx - 6, cy - 6, ink.badgeInk)]
}

/** The chrome's colors for one board: the host's tokens, or on a designed slate the board's palette (appearance.palette). */
interface BoardInk { title: string; chip: string; chipInk: string; kicker: string; kickerInk: string; badge: string; badgeInk: string; badgeLine: string }
const defaultInk: BoardInk = { title: chromeInk.title, chip: chromeInk.chip, chipInk: chromeInk.chipInk, kicker: chromeInk.focus, kickerInk: chromeInk.focusInk,
  badge: chromeInk.badge, badgeInk: chromeInk.badgeInk, badgeLine: chromeInk.badgeLine }
export function boardInk(board: Pick<Workshop, 'appearance'>): BoardInk {
  const palette = board.appearance?.palette
  if (!palette) return defaultInk
  const p = boardPalette(palette)
  return { title: p.title, chip: p.chip, chipInk: p.chipInk, kicker: p.kicker, kickerInk: p.kickerInk, badge: p.badge, badgeInk: p.badgeInk, badgeLine: p.badgeLine }
}

/** The callout's prompt type: the host's display face when it sets one (a course's serif), else the board font. */
export const CALLOUT_FONT = 'var(--slatebox-board-display-font, var(--slatebox-board-font, system-ui, sans-serif))'

/** Words wrapped to a width at a type size (the chrome's measure), at most `most` lines; the last is cut with "…". */
export function chromeWrap(text: string, size: number, width: number, most: number, bold = true): string[] {
  const words = text.split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const next = line ? line + ' ' + word : word
    if (line && chromeTextWidth(next, size, bold) > width) { lines.push(line); line = word }
    else line = next
  }
  if (line) lines.push(line)
  if (lines.length <= most) return lines
  const kept = lines.slice(0, most)
  let last = kept[most - 1]
  while (last.length > 1 && chromeTextWidth(last + '…', size, bold) > width) last = last.replace(/\s*\S+$/, '') || last.slice(0, -1)
  kept[most - 1] = last.replace(/[\s,.;:–-]+$/, '') + '…'
  return kept
}

/**
 * A title on as few lines as hold it (at most three), the lines about the same length (never a lone last word under a
 * full line): the narrowest room, down to half of it, that still holds the words on that many lines unshortened. Past
 * three lines it is chromeWrap's (shortened with …).
 */
function balancedWrap(text: string, size: number, width: number, most = 3): string[] {
  let lines = chromeWrap(text, size, width, most)
  const n = lines.length
  if (n < 2 || lines[n - 1].endsWith('…')) return lines
  for (let room = width - 8; room >= width / 2; room -= 8) {
    const next = chromeWrap(text, size, room, most)
    if (next.length !== n || next[n - 1].endsWith('…')) break
    lines = next
  }
  return lines
}

export interface ChromeOptions {
  /** The board's layout (columns per row), as it is drawn: where a badge stands. */
  layout?: WorkshopBoardLayout
  /** The board is in focus: a solid frame with "Editing" and "Done". */
  focused?: boolean
  /** The board is a draft not yet added (a library preview): a dashed frame tagged "Preview · not added yet". */
  draft?: boolean
  /**
   * The chrome's type scale: max(1, 0.75 / zoom), at most CHROME_MAX_SCALE, so a board's name stays readable in an overview of
   * many boards (chromeScaleAt). Past CHROME_CHIPS_MAX_SCALE the chips are left out.
   */
  scale?: number
  /**
   * Learn mode (attachWorkshop's `lesson`): the rule chips are an editor's to read and are left out; the title stays as
   * the one plain instruction line, a size up in the host's display face (CALLOUT_FONT).
   */
  lesson?: boolean
  /** The scale of the frame's tags (chromeTagScaleAt): at least `scale`. */
  tagScale?: number
  /** A phone: the legend starts on the row under the title. */
  narrow?: boolean
  /**
   * The width the board keeps on its slate (workshopReserve): its name may use that much before it is shortened.
   * Left out, the board's own width.
   */
  room?: number
  /** Where each column is drawn (board coordinates), for the badges. A kit or a map has none. */
  places?: { laneId: string; x: number; y: number; width: number; row: number }[]
}

/** The words of the draft tag. */
export const DRAFT_TAG = 'Preview · not added yet'

/** The size of a board's title in learn mode, where it is the learner's one instruction line (18 elsewhere). */
export const LESSON_TITLE = 24
/** The largest the chrome's type grows when zoomed out: a board's name stays about 12px on screen down to an 11% overview. */
export const CHROME_MAX_SCALE = 6
/** Past this scale (a zoom under 30%) the legend's chips are left out and the board's name alone is drawn. */
export const CHROME_CHIPS_MAX_SCALE = 2.5
/** The chrome's type scale at a zoom: max(1, 0.75 / zoom), at most CHROME_MAX_SCALE (in steps of 0.05, so a redraw waits for a real change). */
export const chromeScaleAt = (zoom: number) => Math.round(Math.min(CHROME_MAX_SCALE, Math.max(1, 0.75 / (zoom > 0 ? zoom : 1))) * 20) / 20
/**
 * The scale of a frame's tags ("Editing", "Done", the draft's tag) at a zoom: never smaller on screen than at 100%, and with
 * `finger` (a board in focus on a phone, where "Done" is a button) at least a finger's 40px tall.
 */
export const chromeTagScaleAt = (zoom: number, finger = false, k = 1) => Math.max(k, (finger ? 40 / 24 : 1) / (zoom > 0 ? zoom : 1))

/** Where the chrome's parts go, in board coordinates (0,0 is the board's origin, `size` its drawn box). */
export function boardChromeLayout(board: Workshop, size: { x?: number; y?: number; width: number; height: number }, options: ChromeOptions = {}) {
  const left = size.x ?? 0, top = size.y ?? 0
  const k = Math.min(CHROME_MAX_SCALE, Math.max(1, options.scale ?? 1))
  // Zoomed far out the chips would be specks: the board's name alone says which board it is. A line in the studio look (a
  // timeline, an estimate) shows how it is used by itself, so its rules are left to the rules panel and the chat.
  const legend = k > CHROME_CHIPS_MAX_SCALE || options.lesson || (board.kind === 'axis' && board.look) ? [] : boardLegend(board)
  // A learner's one instruction line is a size up (it is all the chrome says in learn mode).
  const base = options.lesson ? LESSON_TITLE : 18
  const titleSize = base * k, rowH = (options.lesson ? LESSON_TITLE + 12 : 30) * k
  // The room for the name and the question. In the studio look on a phone it is the screen's own at full size (342 of 390
  // points, the canvas keeps 24 free on each side), so a long question never makes the whole board small to fit it.
  const phone = options.narrow && board.look, given = phone ? 342 : options.room ?? 0, least = phone ? 342 : 360
  // A name longer than its room is shortened to fit it (with "…"), so it never runs into the next board. On a phone at
  // full size the room is the board's own width (the screen's); zoomed out, and on a wider screen, the room the board keeps.
  const shorten = (name: string, scale: number) => {
    const room = Math.max(size.width, options.narrow && !phone && scale <= 1 ? 0 : given) - 4
    if (chromeTextWidth(name, base * scale, true) <= room) return name
    const fits = Math.max(3, Math.floor(room / (base * scale * 0.58)) - 1)
    return name.slice(0, fits).replace(/\s+\S*$/, '').replace(/[\s,.;:–-]+$/, '') + '…'
  }
  // A board with a callout (Workshop.callout) asks its question above its title row: a kicker pill, then the prompt in
  // large type, wrapped to the board's room. Without its own words the callout's prompt is the board's title, and the
  // title row keeps only the legend.
  const callout = board.callout
  const titleShown = !callout || Boolean(callout.text)
  // The prompt is the board's content more than its label: zoomed out it grows only a little (at most 1.6 times), and
  // its lines are wrapped to the board's room at the size drawn, so it never runs into the next board.
  const promptScale = Math.min(k, 1.6)
  const promptSize = 26 * promptScale, promptLead = Math.round(promptSize * 1.24), kickerK = 1.15 * promptScale
  const promptRoom = Math.max(size.width, Math.min(640, given), least) - 4
  const prompt = callout ? chromeWrap(callout.text ?? board.title, promptSize, promptRoom, phone ? 6 : 4) : []
  const title0 = shorten(board.title, k)
  // Learn mode: the learner's one instruction line is never cut short or run past the board (on a phone, past the screen;
  // on a desktop, a check question's long title past its station's plate): it wraps within the board's own width, to as
  // many as three balanced lines, and only past three is it shortened.
  const wrapTitle = Boolean(options.lesson) && titleShown && !legend.length && chromeTextWidth(board.title, titleSize, true) > size.width - 4
  const titleLines = wrapTitle ? balancedWrap(board.title, titleSize, size.width - 4) : [title0]
  const title = titleLines.join(' ')
  const titleLead = Math.round(titleSize * 1.2)
  const titleMore = (titleLines.length - 1) * titleLead
  // The chips' rows are worked out once, at full size, and kept at every zoom: only their size grows. So a board's title
  // row never changes shape as the view zooms, and the titles of boards side by side stay on one line.
  // The legend wraps first-fit within the board's width, so it never runs past the board (TEST walk r2 j).
  const maxX1 = size.width
  const placed1: { x: number; row: number; item: LegendItem; width: number }[] = []
  // Each row's next free x (from the board's left edge, at full size); a phone starts the chips on the row under the name.
  const ends: number[] = [titleShown ? 2 + chromeTextWidth(shorten(board.title, 1), base, true) + 14 : 2]
  if (options.narrow && legend.length) { ends[0] = Infinity; ends.push(2) }
  for (const item of legend) {
    const width = chipWidth(item, 1)
    let row = ends.findIndex(end => end + width <= maxX1)
    if (row < 0) { ends.push(2); row = ends.length - 1 }
    placed1.push({ x: ends[row], row, item, width })
    ends[row] += width + 6
  }
  // Drawn a size up (zoomed out) a row grows k times wider: a chip that would pass the board's right edge is shortened
  // with "…" to the room left, and one with no room even for that is left out; the rows keep their shape.
  const right = left + size.width
  const placed = placed1.flatMap(p => {
    const x = left + Math.round(p.x * k)
    let item = p.item, width = chipWidth(item, k)
    if (x + width > right) {
      let words = item.text
      const fits = (text: string) => x + chipWidth({ ...item, text: text + '…' }, k) <= right
      while (words.length > 1 && !fits(words)) words = words.replace(/\s*\S+$/, '') === words ? words.slice(0, -1) : words.replace(/\s*\S+$/, '') || words.slice(0, -1)
      // (in the studio look no sentence stands there cut)
      if (board.look || !fits(words)) return []
      item = { ...item, text: words.replace(/[\s,.;:–-]+$/, '') + '…' }
      width = chipWidth(item, k)
    }
    return [{ x, row: p.row, item, width }]
  })
  // A callout whose prompt is the title, with no legend, leaves the title row out.
  const rows = !titleShown && !placed1.length ? 0 : Math.max(1, ...placed1.map(p => p.row + 1))
  // The last row ends 14 above the board.
  const titleY = top - 14 * k - rows * rowH - titleMore
  // The callout stands above the title row: its kicker, a gap, the prompt's lines, a gap.
  const kickerH = 24 * kickerK
  const calloutY = callout ? titleY - (rows ? 6 * k : 0) - prompt.length * promptLead - 10 * promptScale - kickerH : titleY
  const kickerWidth = callout ? kickerChipWidth(callout.kicker, kickerK) : 0
  const promptRight = callout ? left + 2 + Math.max(kickerWidth, ...prompt.map(line => chromeTextWidth(line, promptSize, true))) : left
  const framed = Boolean(options.focused || options.draft)
  // The frame stands 16 outside the board (8 on a phone, where the board takes the screen's width).
  const out = options.narrow ? 8 : 16
  const frame = framed ? { x: left - out, y: calloutY - 18 * k, width: size.width + 2 * out, height: top + size.height + out - (calloutY - 18 * k) } : null
  // A frame's tags keep their size on screen however far out the view is (and a finger's size on a phone).
  const tagK = Math.max(k, options.tagScale ?? k)
  // The topmost thing the chrome draws: a frame's tag stands half above its line.
  const above = frame ? frame.y - 12 * tagK : calloutY
  const titleRight = Math.max(titleShown ? left + 2 + Math.max(...titleLines.map(line => chromeTextWidth(line, titleSize, true))) : left, promptRight)
  return { k, tagK, legend, placed, rows, title, titleLines, titleLead, titleShown, titleY, titleSize, titleRight, rowH, frame, top: above,
    callout: callout ? { kicker: callout.kicker, y: calloutY, kickerK, kickerH, kickerWidth, prompt, promptSize, promptLead, promptScale } : null }
}

/**
 * The box the chrome fills with the board, in board coordinates: the board's drawn box grown by the title row and
 * legend, and by the frame and its tags while there is one.
 */
export function boardChromeBox(board: Workshop, size: { width: number; height: number }, options: ChromeOptions = {}) {
  const drawn = boardChromeLayout(board, size, options)
  const box = drawn.frame
  const legendRight = Math.max(size.width, drawn.titleRight, ...drawn.placed.map(item => item.x + item.width))
  const left = box ? box.x : 0, top = drawn.top
  const right = Math.max(box ? box.x + box.width : size.width, legendRight)
  const bottom = box ? box.y + box.height : size.height
  return { x: left, y: top, width: right - left, height: bottom - top }
}

/** The chrome of one board in board coordinates: its title row, and in focus or as a draft its frame and tags. */
export function boardChromeShapes(board: Workshop, size: { x?: number; y?: number; width: number; height: number }, options: ChromeOptions = {}): LayerShape[] {
  const { k, tagK, placed, title, titleLines, titleLead, titleShown, titleY, titleSize, rowH, frame, callout } = boardChromeLayout(board, size, options)
  const lesson = Boolean(options.lesson)
  const left = size.x ?? 0
  const ink = boardInk(board)
  const shapes: LayerShape[] = []
  if (frame) {
    const d = roundRect(frame.x, frame.y, frame.width, frame.height, 18)
    if (options.focused) {
      // The board in focus stands out: a faint wash of the brand inside its frame and a soft ring round it.
      shapes.push({ t: 'path', d, color: chromeInk.focus, width: 12, strokeOpacity: 0.1, fill: chromeInk.focusTint, role: 'focus-glow' })
    }
    shapes.push({ t: 'path', d, color: options.focused ? chromeInk.focus : chromeInk.preview, width: 2,
      ...(!options.focused && { dash: '8 6' }), role: options.focused ? 'focus-frame' : 'draft-frame' })
  }
  if (callout) {
    shapes.push(...chip(left + 2, callout.y, { text: callout.kicker.toUpperCase() }, callout.kickerK, { fill: ink.kicker, ink: ink.kickerInk, bold: true, role: 'board-callout-kicker', width: callout.kickerWidth }))
    const first = callout.y + callout.kickerH + 10 * callout.promptScale + callout.promptSize * 0.92
    shapes.push({ t: 'text', x: left + 2, y: first, text: callout.prompt.join(' '), lines: callout.prompt, lineHeight: callout.promptLead, color: ink.title,
      size: callout.promptSize, bold: true, role: 'board-callout', font: CALLOUT_FONT })
  }
  if (titleShown) shapes.push({ t: 'text', x: left + 2, y: titleY + (lesson ? LESSON_TITLE + 3 : 19) * k, text: title, color: ink.title, size: titleSize, bold: true, role: 'board-title',
    ...(titleLines.length > 1 && { lines: titleLines, lineHeight: titleLead }),
    ...(lesson && { font: CALLOUT_FONT }) })
  for (const p of placed) shapes.push(...chip(p.x, titleY + p.row * rowH + 2 * k, p.item, k, { fill: ink.chip, ink: ink.chipInk }))
  if (frame) {
    const tagY = frame.y - 12 * tagK
    if (options.focused) {
      const editing = { text: 'Editing' }
      shapes.push(...chip(frame.x + 18, tagY, editing, tagK, { fill: chromeInk.focus, ink: chromeInk.focusInk, bold: true, role: 'focus-tag' }))
      shapes.push(...chip(frame.x + 18 + chipWidth(editing, tagK, true) + 6 * tagK, tagY, { text: 'Done' }, tagK,
        { fill: chromeInk.halo, ink: chromeInk.focus, line: chromeInk.focus, bold: true, role: 'focus-done' }))
    } else {
      shapes.push(...chip(frame.x + 18, tagY, { text: DRAFT_TAG }, tagK, { fill: chromeInk.previewFill, ink: chromeInk.previewInk, bold: true, role: 'draft-tag' }))
    }
  }
  return shapes
}

/** The badges where the rules act (a column's header corner, the seam between two columns): drawn above the board's notes. */
export function boardBadgeShapes(board: Workshop, options: ChromeOptions = {}): LayerShape[] {
  const places = options.places
  if (!places?.length || board.kind || board.lanes[0]?.station) return []
  const shapes: LayerShape[] = []
  const place = (id: string) => places.find(item => item.laneId === id)
  // A lane's badge stands in its header's status slot, and a seam's at the first card row: just where the rule's own
  // control is drawn while the board is selected (ruleControls.ts), so the control covers its badge and the rule is
  // never shown twice, and neither ever sits on a lane's name (laneHeader.ts).
  for (const item of boardLegend(board)) {
    const at = item.lane ? place(item.lane) : undefined
    if (at) {
      const { label, strip } = (board.look ? learnModel().laneHeaderStudio : laneHeaderBoxes)(at.x, at.y, 0)
      shapes.push(...badge(item.icon, label.x + HEADER_TARGET / 2, strip.y + strip.height / 2, 'badge-' + item.lane, boardInk(board)))
    }
    for (const [from, to] of item.seams ?? []) {
      const a = place(from), b = place(to)
      // Only between two columns side by side: a wrapped row has no seam.
      if (!a || !b || a.row !== b.row) continue
      shapes.push(...badge(item.icon, (a.x + a.width + b.x) / 2, a.y + LANE_TOP + LANE_ROW / 2, 'seam-' + from + '>' + to, boardInk(board)))
    }
  }
  return shapes
}

/** What a screen reader hears of a board's chrome: its title, then its legend. */
export function boardChromeLabel(board: Workshop): string {
  const legend = boardLegend(board).map(item => item.text)
  const name = board.callout ? board.callout.kicker + ': ' + (board.callout.text ? board.callout.text + ' ' + board.title : board.title) : board.title
  return legend.length ? name + ': ' + legend.join(', ') : name
}

/**
 * The styles a host adds once for boards: the board in focus brings the rest of the canvas down to 32% while the
 * host's canvas element carries the `focusing` class, and a draft's notes are see-through.
 */
export const boardChromeStyles = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`

const svgNS = 'http://www.w3.org/2000/svg'

export interface BoardChromeState extends ChromeOptions {
  board: Workshop
  /** The board's scope on a slate of many boards ('main' for the first): said on the chrome's groups (data-board-scope). */
  scope?: string
  origin: { x: number; y: number }
  /** The board's drawn box, in board coordinates. */
  size: { width: number; height: number }
  /** The first of the board's notes in the canvas: the title row goes just under it (under every note of the board). */
  under?: Element | null
  /** A person pressed "Done" on the focus frame. */
  onDone?: () => void
  /** The most the chrome grows zoomed out (attachWorkshop's chromeMaxScale; 1 for a still): its box at a zoom too. */
  maxScale?: number
}

export interface BoardChrome {
  draw(state: BoardChromeState): void
  /** Pulse the board's callout (or its title): the eye is drawn to its question. False under reduced motion or with nothing drawn. */
  pulse(): boolean
  destroy(): void
}

/**
 * What a slate knows of each board's chrome (slate.boardChromes): the box it fills at a zoom, so a fit to the content
 * includes every board's name and legend; and its plain drawing (the title row and badges at full size, no frame or tags),
 * which an export (a PNG, an SVG, Present) shows in place of the chrome as it is drawn for the view now.
 */
export interface BoardChromeEntry {
  /** The board's scope on its slate ('main' for the first). */
  readonly scope: string
  /** A library preview, not part of the slate: left out of an export. */
  readonly draft: boolean
  /** The box the board and its chrome fill at a zoom (world units), as the chrome would be drawn at that zoom. */
  box(zoom: number): { x: number; y: number; width: number; height: number } | null
  /** The box of the plain drawing (world units). */
  plainBox(): { x: number; y: number; width: number; height: number } | null
  /** Draw the plain chrome into an export's copies of this board's two groups (under the notes, and its badges). */
  paintPlain(under: Element, over: Element | null): void
}

/** The chrome entries of a slate's boards (see BoardChromeEntry). */
export function boardChromesOf(slate: any): Set<BoardChromeEntry> {
  if (!slate) return new Set()
  if (!(slate.boardChromes instanceof Set)) slate.boardChromes = new Set<BoardChromeEntry>()
  return slate.boardChromes
}

/** The chrome of one attached board: a group under the board's notes (title, legend, frame) and one above them (badges). */
export function createBoardChrome(slate: any): BoardChrome {
  const root: SVGSVGElement | undefined = slate?.canvas?.node
  const under = typeof document !== 'undefined' ? document.createElementNS(svgNS, 'g') as SVGGElement : null
  const over = typeof document !== 'undefined' ? document.createElementNS(svgNS, 'g') as SVGGElement : null
  for (const group of [under, over]) {
    group?.setAttribute('data-board-chrome', '')
    group?.setAttribute('pointer-events', 'none')
  }
  over?.setAttribute('data-board-badges', '')
  let gone = false
  let last: BoardChromeState | null = null
  const optionsOf = (state: BoardChromeState): ChromeOptions =>
    ({ layout: state.layout, focused: state.focused, draft: state.draft, scale: state.scale, tagScale: state.tagScale, narrow: state.narrow, places: state.places, room: state.room, ...(state.lesson && { lesson: true }) })
  const worldBox = (state: BoardChromeState, options: ChromeOptions) => {
    const box = boardChromeBox(state.board, state.size, options)
    return { x: state.origin.x + box.x, y: state.origin.y + box.y, width: box.width, height: box.height }
  }
  const plain = (state: BoardChromeState): ChromeOptions => ({ ...optionsOf(state), focused: false, draft: false, scale: 1, tagScale: 1 })
  const entry: BoardChromeEntry = {
    get scope() { return last?.scope ?? 'main' },
    get draft() { return Boolean(last?.draft) },
    box(zoom) {
      if (!last) return null
      const k = Math.min(last.maxScale ?? CHROME_MAX_SCALE, chromeScaleAt(zoom))
      return worldBox(last, { ...optionsOf(last), scale: k, tagScale: last.maxScale === 1 ? 1 : chromeTagScaleAt(zoom, Boolean(last.narrow && !last.draft), k) })
    },
    plainBox() { return last ? worldBox(last, plain(last)) : null },
    paintPlain(copyUnder, copyOver) {
      if (!last) return
      const options = plain(last)
      copyUnder.removeAttribute('data-workshop-focused')
      renderLayerShapes(copyUnder as SVGGElement, boardChromeShapes(last.board, { width: last.size.width, height: last.size.height }, options))
      if (copyOver) {
        copyOver.removeAttribute('data-workshop-focused')
        renderLayerShapes(copyOver as SVGGElement, boardBadgeShapes(last.board, options))
      }
    },
  }
  boardChromesOf(slate).add(entry)
  return {
    draw(state) {
      if (gone || !root || !under || !over) return
      last = state
      const options = optionsOf(state)
      for (const group of [under, over]) {
        group.setAttribute('transform', `translate(${state.origin.x} ${state.origin.y})`)
        group.toggleAttribute('data-workshop-focused', Boolean(state.focused))
        group.toggleAttribute('data-workshop-draft', Boolean(state.draft))
        group.setAttribute('data-board-scope', state.scope ?? 'main')
      }
      under.setAttribute('role', 'group')
      under.setAttribute('aria-label', boardChromeLabel(state.board))
      renderLayerShapes(under, boardChromeShapes(state.board, { width: state.size.width, height: state.size.height }, options))
      renderLayerShapes(over, boardBadgeShapes(state.board, options))
      // "Done" is a real button: a click, Enter or Space takes the board out of focus.
      const done = under.querySelector('[data-board-layer="focus-done-box"]')
      if (done && state.onDone) {
        const onDone = state.onDone
        done.setAttribute('aria-label', 'Done changing ' + state.board.title)
        done.setAttribute('pointer-events', 'all')
        asButton(done, 'done', () => onDone())
      }
      // Under the board's notes (so a card is never covered), above anything drawn before the board.
      const first = state.under && state.under.parentNode === root ? state.under : null
      if (first) { if (under.nextSibling !== first) root.insertBefore(under, first) }
      else if (under.parentNode !== root) root.insertBefore(under, root.firstChild)
      // Badges above every note of the board.
      if (over.firstChild) { if (root.lastChild !== over) root.appendChild(over) }
      else if (over.parentNode) over.remove()
    },
    pulse() {
      if (gone || !under || typeof window === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false
      const parts = [...under.querySelectorAll('[data-board-layer="board-callout-kicker-box"], [data-board-layer="board-callout-kicker"], [data-board-layer="board-callout"]')]
      const targets = parts.length ? parts : [...under.querySelectorAll('[data-board-layer="board-title"]')]
      let drawn = false
      for (const element of targets as SVGElement[]) {
        if (typeof element.animate !== 'function') continue
        element.style.setProperty('transform-box', 'fill-box')
        element.style.setProperty('transform-origin', 'left center')
        element.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 520, iterations: 2, easing: 'ease-in-out' })
        drawn = true
      }
      return drawn
    },
    destroy() {
      gone = true
      boardChromesOf(slate).delete(entry)
      under?.remove()
      over?.remove()
    },
  }
}
