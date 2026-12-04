// A board's appearance, as data on the board (Workshop.appearance): saved, synced and undone with the board, carried
// into library snapshots and forks, and drawn by the one drawing every surface uses (the live canvas, the still
// renderer, a preview). A small vocabulary, the same for every kind of board: how strong the columns' borders, headers
// and fills are, grid lines, compact cards and a color for a column (or a 2 by 2's quadrant) from one palette. The
// set_appearance edit (edits.ts) is the one way to change it: chat, exec, the AI turn and the board's own chips.

/** The palette a column takes a color from: soft fills that keep dark words readable (the cards' own named colors). */
export const appearancePalette: Record<string, string> = {
  red: '#f4b6b6', orange: '#f9cf9f', yellow: '#fbe79b', green: '#bfe3b4', blue: '#b9d4f1', purple: '#d7c3ee', pink: '#f6c1dc',
  teal: '#b2e0dc', brown: '#dcc3a8', gray: '#e0e0e0',
}
/** A 2 by 2's quadrants, by the key its parts are named with (column-q-do-now), and what they are called. */
export const appearanceQuadrants: Record<string, string> = { 'q-do-now': 'Do now', 'q-plan': 'Plan it', 'q-later': 'Later', 'q-skip': 'Skip' }

export interface WorkshopAppearance {
  /** The columns' outlines (normal when left out). */
  borders?: 'subtle' | 'strong'
  /** The column headers: subtle is quieter, strong is bold with a deeper fill. */
  headers?: 'subtle' | 'strong'
  headerSize?: 'large'
  /** The columns' fills: soft is paler, strong deeper. */
  fill?: 'soft' | 'strong'
  /** Grid lines: dark lines between the columns (a 2 by 2's quadrant lines). */
  lines?: true
  density?: 'compact'
  /** A column's color from the palette, by lane id (on a 2 by 2, also a quadrant's key, q-do-now). */
  colors?: Record<string, string>
  /**
   * The slate's own colors, for a board that sits on a designed slate (a course's era, a dark team slate): its ink (the
   * words), its paper (the slate's background) and its accent. The board takes them for its columns, headers, counters,
   * cards and chrome (title, callout, chips), so every word stays readable on a dark slate as on a light one
   * (boardPalette). Set as data by whoever designs the slate; a column's own color is then left out.
   */
  palette?: WorkshopPalette
}

/** A designed slate's colors, as #rrggbb. */
export interface WorkshopPalette { ink: string; paper: string; accent: string }

const levels: Record<string, string[]> = { borders: ['subtle', 'strong'], headers: ['subtle', 'strong'], headerSize: ['large'], fill: ['soft', 'strong'], density: ['compact'] }

/** A board's appearance, checked. A color for a column that is gone is dropped; anything unknown is left out. */
export function readAppearance(input: unknown, keys: string[]): WorkshopAppearance | undefined {
  // Null (a stored document or an agent's JSON) is no look, as left out is.
  if (input === null || input === undefined) return undefined
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('A board’s appearance is an object.')
  const raw = input as Record<string, unknown>
  const out: Record<string, unknown> = {}
  for (const [key, values] of Object.entries(levels)) {
    if (raw[key] === undefined) continue
    if (!values.includes(raw[key] as string)) throw new Error(`A board’s ${key} is ${values.join(' or ')}.`)
    out[key] = raw[key]
  }
  if (raw.palette !== undefined && raw.palette !== null) {
    const palette = raw.palette as Record<string, unknown>
    if (!palette || typeof palette !== 'object' || Array.isArray(palette)) throw new Error('A board’s palette is its ink, paper and accent.')
    const extra = Object.keys(palette).find(key => !['ink', 'paper', 'accent'].includes(key))
    if (extra) throw new Error('A board’s palette does not take ' + extra + '.')
    for (const key of ['ink', 'paper', 'accent']) if (!hex6(palette[key] as string)) throw new Error('A board’s palette gives its ink, paper and accent as #rrggbb.')
    out.palette = { ink: (palette.ink as string).toLowerCase(), paper: (palette.paper as string).toLowerCase(), accent: (palette.accent as string).toLowerCase() }
  }
  if (raw.lines !== undefined && typeof raw.lines !== 'boolean') throw new Error('A board’s lines are on or off.')
  if (raw.lines) out.lines = true
  if (raw.colors !== undefined) {
    if (!raw.colors || typeof raw.colors !== 'object' || Array.isArray(raw.colors)) throw new Error('A board’s colors are by column.')
    const colors: Record<string, string> = {}
    for (const [key, name] of Object.entries(raw.colors as Record<string, unknown>)) {
      if (!keys.includes(key)) continue
      if (typeof name !== 'string' || !appearancePalette[name]) throw new Error('Use a color such as ' + Object.keys(appearancePalette).slice(0, 4).join(', ') + '.')
      colors[key] = name
    }
    if (Object.keys(colors).length) out.colors = colors
  }
  return Object.keys(out).length ? out as WorkshopAppearance : undefined
}

/** The keys a board's colors may name: its lanes, and on a 2 by 2 its quadrants. */
export function appearanceKeys(board: { lanes: { id: string }[]; kind?: string; nest?: { layout?: string } }): string[] {
  return [...board.lanes.map(lane => lane.id), ...(board.kind === 'nest' && board.nest?.layout === 'matrix' ? Object.keys(appearanceQuadrants) : [])]
}

const hex6 = (color?: string): color is string => typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color)
/** Blend a #rrggbb color toward white (amount > 0) or black (amount < 0); anything else is kept. */
export function blend(color: string | undefined, amount: number): string | undefined {
  if (!hex6(color)) return color
  const to = amount > 0 ? 255 : 0, a = Math.abs(amount)
  const channel = (i: number) => Math.round(parseInt(color.slice(i, i + 2), 16) * (1 - a) + to * a).toString(16).padStart(2, '0')
  return '#' + channel(1) + channel(3) + channel(5)
}

/** Mix two #rrggbb colors: `amount` of the way from `a` to `b`. */
export function mix(a: string, b: string, amount: number): string {
  if (!hex6(a) || !hex6(b)) return a
  const channel = (i: number) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - amount) + parseInt(b.slice(i, i + 2), 16) * amount).toString(16).padStart(2, '0')
  return '#' + channel(1) + channel(3) + channel(5)
}

/** A #rrggbb color's relative luminance (WCAG), 0 to 1. */
export function luminance(color: string): number {
  if (!hex6(color)) return 1
  const lin = (i: number) => { const c = parseInt(color.slice(i, i + 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4) }
  return 0.2126 * lin(1) + 0.7152 * lin(3) + 0.0722 * lin(5)
}

/** The WCAG contrast ratio of two #rrggbb colors (1 to 21). */
export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

/** Of `choices`, the color that reads best on `fill`. */
export function readableOn(fill: string, ...choices: string[]): string {
  return choices.reduce((best, item) => (contrast(item, fill) > contrast(best, fill) ? item : best), choices[0])
}

/**
 * A board's colors on a designed slate (appearance.palette): every fill and the words drawn on it, worked out so the
 * words keep at least 4.5:1 (the counters' and the chrome's too). Dark paper lifts the columns a little toward the ink
 * and gives the cards the ink as their paper; light paper tints the columns with the accent and keeps white cards.
 */
export function boardPalette(palette: WorkshopPalette) {
  const dark = luminance(palette.paper) < 0.18
  // Columns and headers are the paper lifted toward the ink (cool on a dark slate, never muddied by the accent); the
  // accent is kept for what asks for the eye: the counters, the callout's kicker, a card's edge.
  const column = dark ? mix(palette.paper, palette.ink, 0.06) : mix(palette.paper, palette.accent, 0.05)
  const header = dark ? mix(palette.paper, palette.ink, 0.15) : mix(palette.paper, palette.accent, 0.15)
  const card = dark ? mix(palette.ink, '#ffffff', 0.35) : mix(palette.paper, '#ffffff', 0.75)
  // Words on each fill: the palette's ink or paper, whichever reads better; failing both, black or white.
  const on = (fill: string) => {
    const best = readableOn(fill, palette.ink, palette.paper)
    return contrast(best, fill) >= 4.5 ? best : readableOn(fill, '#111111', '#ffffff')
  }
  return {
    dark,
    column, columnLine: dark ? mix(palette.paper, palette.ink, 0.2) : mix(palette.paper, palette.accent, 0.3),
    header, headerInk: on(header), headerLine: dark ? mix(palette.paper, palette.ink, 0.3) : mix(palette.paper, palette.accent, 0.4),
    counter: palette.accent, counterInk: on(palette.accent),
    card, cardInk: on(card), cardLine: mix(card, palette.accent, 0.55),
    title: on(palette.paper), chip: mix(palette.paper, palette.ink, dark ? 0.14 : 0.08), chipInk: on(mix(palette.paper, palette.ink, dark ? 0.14 : 0.08)),
    kicker: palette.accent, kickerInk: on(palette.accent),
    badge: mix(palette.paper, palette.ink, dark ? 0.18 : 0.04), badgeInk: on(mix(palette.paper, palette.ink, dark ? 0.18 : 0.04)), badgeLine: mix(palette.paper, palette.accent, 0.5),
  }
}

/** The look of one drawn part that an appearance changes. */
export interface AppearanceLook { fill?: string; line?: string; lineWidth?: number; fontSize?: number; weight?: 'bold'; height?: number; ink?: string }

/**
 * One part's look under a board's appearance, by the part's name (column-, lane-, caption-, card-, unscoped). The same
 * for a board of columns (workshopToSlate) and every kit's parts (partNotes), so every kind of board takes it alike.
 */
export function appearanceLook(appearance: WorkshopAppearance | undefined, name: string, look: AppearanceLook): AppearanceLook {
  const m = appearance && /^(column|lane|caption|card)-(.+)$/.exec(name)
  if (!m) return look
  const a = appearance!, [, part, key] = m, out = { ...look }
  // On a designed slate the palette gives every part its fill and words; a column's own color is left out.
  if (a.palette) {
    const p = boardPalette(a.palette)
    if (part === 'column') Object.assign(out, { fill: p.column, line: p.columnLine, lineWidth: a.borders === 'strong' ? 2.5 : 1.5 })
    else if (part === 'lane') Object.assign(out, { fill: p.header, ink: p.headerInk, line: p.headerLine, lineWidth: a.headers === 'subtle' ? 0 : 1 }, a.headers === 'strong' && { weight: 'bold' })
    else if (part === 'caption' && !/^q-|^axis-/.test(key)) Object.assign(out, { fill: p.counter, ink: p.counterInk, lineWidth: 0 })
    else if (part === 'caption') Object.assign(out, { ink: p.title })
    else if (part === 'card') Object.assign(out, { fill: p.card, ink: p.cardInk, line: p.cardLine })
    if (part === 'lane' && a.headerSize && out.fontSize) out.fontSize = Math.min(36, Math.round(out.fontSize * 1.3))
    if (part === 'card' && a.density && out.height) {
      out.height = Math.max(28, Math.round(out.height * 0.72))
      if (out.fontSize) out.fontSize = Math.max(11, out.fontSize - 2)
    }
    return out
  }
  const color = a.colors?.[key] && appearancePalette[a.colors[key]]
  if (part === 'column') {
    if (color) { out.fill = blend(color, a.fill === 'soft' ? 0.75 : a.fill === 'strong' ? 0.3 : 0.55); out.line = blend(color, -0.25) }
    else if (a.fill) out.fill = blend(out.fill, a.fill === 'soft' ? 0.5 : -0.1)
    if (a.borders === 'strong') { out.lineWidth = 3; out.line = blend(out.line ?? out.fill, -0.45) }
    if (a.borders === 'subtle') { out.lineWidth = 1; out.line = blend(out.line, 0.6) }
    if (a.lines) { out.lineWidth = Math.max(2, out.lineWidth ?? 1); out.line = '#4b5a55' }
  } else if (part === 'lane' || (part === 'caption' && /^q-|^axis-/.test(key))) {
    if (color && part === 'lane') out.fill = color
    if (a.headers === 'strong') {
      out.weight = 'bold'
      if (part === 'lane') { out.fill = blend(out.fill, -0.12); out.lineWidth = 2; out.line = blend(out.fill, -0.4) }
    }
    if (a.headers === 'subtle' && part === 'lane') { out.fill = blend(out.fill, 0.5); out.lineWidth = 0 }
    if (a.headerSize && out.fontSize) out.fontSize = Math.min(36, Math.round(out.fontSize * 1.3))
  } else if (part === 'card' && a.density && out.height) {
    out.height = Math.max(28, Math.round(out.height * 0.72))
    if (out.fontSize) out.fontSize = Math.max(11, out.fontSize - 2)
  }
  return out
}

/**
 * Learn mode's header look (attachWorkshop's `lesson`: a course stop's board, as a learner takes it): a column's name
 * stands on no box of its own, in the era's ink, bold and a size up (the host sets it in the course's display face,
 * WorkshopNoteStyle.headerFontFamily), and its counter (6 placed, All placed) is a pill outlined in the era's accent
 * with its words in that accent, so the board reads as part of the stop rather than a tool's chrome. Only on a designed
 * slate (appearance.palette); a counter with nothing to say stays bare. Words keep 4.5:1 on the column.
 */
export function lessonLook(appearance: WorkshopAppearance | undefined, name: string, look: AppearanceLook, words = ''): AppearanceLook {
  const palette = appearance?.palette
  const m = palette && /^(lane|caption)-(.+)$/.exec(name)
  if (!m) return look
  const p = boardPalette(palette!), [, part, key] = m
  const on = (fill: string, ...choices: string[]) => {
    const best = readableOn(fill, ...choices)
    return contrast(best, fill) >= 4.5 ? best : readableOn(fill, '#111111', '#ffffff')
  }
  if (part === 'lane') {
    return { ...look, fill: 'transparent', line: 'transparent', lineWidth: 0, ink: on(p.column, palette!.ink, palette!.paper), weight: 'bold',
      ...(look.fontSize && { fontSize: Math.round(look.fontSize * 1.25) }) }
  }
  // A quadrant's or an axis's name, or a team's, is a label on the board, not a counter.
  if (/^q-|^axis-|^owner-/.test(key) || !words.trim()) return look
  const accent = on(p.column, palette!.accent, palette!.ink)
  return { ...look, fill: 'transparent', line: accent, lineWidth: 1.5, ink: accent, weight: 'bold' }
}

/** The set_appearance edit's fields (edits.ts): emphasis sets borders, headers and fills together; the rest each set one. */
export interface AppearanceEdit {
  emphasis?: 'subtle' | 'normal' | 'strong'
  borders?: 'subtle' | 'normal' | 'strong'
  headers?: 'subtle' | 'normal' | 'strong'
  headerSize?: 'normal' | 'large'
  fill?: 'soft' | 'normal' | 'strong'
  lines?: boolean
  density?: 'normal' | 'compact'
  color?: string
}

const words: Record<string, Record<string, string>> = {
  borders: { strong: 'stronger column borders', subtle: 'lighter column borders', normal: 'standard column borders' },
  headers: { strong: 'bolder headers', subtle: 'quieter headers', normal: 'standard headers' },
  headerSize: { large: 'bigger headers', normal: 'standard-size headers' },
  fill: { strong: 'deeper column colors', soft: 'a softer background', normal: 'standard column colors' },
  lines: { true: 'grid lines', false: 'no grid lines' },
  density: { compact: 'compact cards', normal: 'roomy cards' },
}

/**
 * The board with an appearance edit made, and what to tell the person. `part` is the column (or quadrant) a color is for:
 * its key and what it is called. Nothing else on the board changes.
 */
export function withAppearance<T extends { appearance?: WorkshopAppearance }>(board: T, edit: AppearanceEdit, part?: { key: string; label: string }):
  { board: T; said: string; changed: boolean } {
  const next: Record<string, unknown> = { ...board.appearance, colors: { ...board.appearance?.colors } }
  const asked: Record<string, string | boolean | undefined> = { ...edit }
  if (edit.emphasis) {
    asked.borders ??= edit.emphasis
    asked.headers ??= edit.emphasis
    asked.fill ??= edit.emphasis === 'subtle' ? 'soft' : edit.emphasis
  }
  const told: string[] = []
  for (const key of Object.keys(words)) {
    const value = asked[key]
    if (value === undefined) continue
    told.push(words[key][String(value)])
    if (value === 'normal' || value === false) delete next[key]
    else next[key] = value
  }
  const colors = next.colors as Record<string, string>
  if (edit.color !== undefined && part) {
    if (edit.color === 'none') { delete colors[part.key]; told.push(part.label + ' in its own color') }
    else { colors[part.key] = edit.color; told.push(part.label + ' in ' + edit.color) }
  }
  if (!Object.keys(colors).length) delete next.colors
  const was = JSON.stringify(board.appearance ?? {})
  const appearance = Object.keys(next).length ? next as WorkshopAppearance : undefined
  const changed = JSON.stringify(appearance ?? {}) !== was
  const made = { ...board, appearance } as T
  if (!appearance) delete made.appearance
  const list = told.length < 2 ? told.join('') : told.slice(0, -1).join(', ') + ' and ' + told.at(-1)
  return { board: made, changed, said: changed ? 'The board now has ' + list + '.' : 'The board already has ' + list + '.' }
}

/** The set_appearance edits that make `before`'s look `after`'s (a whole save of a business board said as its edits). */
export function appearanceEditsBetween(before: { appearance?: WorkshopAppearance }, after: { appearance?: WorkshopAppearance }): (AppearanceEdit & { kind: 'set_appearance'; lane?: { id: string } })[] {
  const a = before.appearance ?? {}, b = after.appearance ?? {}
  const fields: Record<string, unknown> = {}
  for (const key of ['borders', 'headers', 'headerSize', 'fill', 'density'] as const) if (a[key] !== b[key]) fields[key] = b[key] ?? 'normal'
  if (Boolean(a.lines) !== Boolean(b.lines)) fields.lines = Boolean(b.lines)
  const edits: (AppearanceEdit & { kind: 'set_appearance'; lane?: { id: string } })[] = Object.keys(fields).length ? [{ kind: 'set_appearance', ...fields }] : []
  for (const key of new Set([...Object.keys(a.colors ?? {}), ...Object.keys(b.colors ?? {})])) {
    if (a.colors?.[key] !== b.colors?.[key]) edits.push({ kind: 'set_appearance', lane: { id: key }, color: b.colors?.[key] ?? 'none' })
  }
  return edits
}

/**
 * What the board's chips say of its look (ruleControls.ts lays them out): Look, Cards and Lines for the rail, and for each
 * column (or a 2 by 2's quadrant) its swatch, each with the set_appearance edit a press makes and what that press makes.
 */
export function appearanceChips(board: { appearance?: WorkshopAppearance; lanes: { id: string; label: string }[]; nest?: { layout?: string } }, keys: string[]) {
  const look = board.appearance ?? {}, strong = look.borders === 'strong' && look.headers === 'strong'
  const chip = (id: string, label: string, on: boolean, makes: string, edit: AppearanceEdit) => ({ id: 'look:' + id, label, on, said: makes + '. ' + label + ' now.', edit: { kind: 'set_appearance', ...edit } })
  const names = Object.keys(appearancePalette)
  return {
    rail: [
      chip('emphasis', strong ? 'Look: strong' : 'Look: standard', strong, strong ? 'Standard columns' : 'Stronger columns', { emphasis: strong ? 'normal' : 'strong' }),
      chip('density', look.density ? 'Cards: compact' : 'Cards: roomy', !!look.density, look.density ? 'Roomy cards' : 'Compact cards', { density: look.density ? 'normal' : 'compact' }),
      chip('lines', look.lines ? 'Lines: on' : 'Lines: off', !!look.lines, look.lines ? 'No grid lines' : 'Grid lines', { lines: !look.lines }),
    ],
    swatches: keys.flatMap(key => {
      const label = board.lanes.find(lane => lane.id === key)?.label ?? appearanceQuadrants[key], now = look.colors?.[key], next = names[names.indexOf(now!) + 1]
      return label && (board.nest?.layout !== 'matrix' || appearanceQuadrants[key]) ? [{ key, now: now ?? null, swatch: now ? appearancePalette[now] : '#ffffff', sentence: label + ': ' + (now ?? 'own color'),
        said: label + ' in ' + (next ?? 'its own color') + '. Now ' + (now ?? 'its own color') + '.', edit: { kind: 'set_appearance', lane: { id: key }, color: next ?? 'none' } }] : []
    }),
  }
}
