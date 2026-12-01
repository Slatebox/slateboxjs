// The card look: how a board's card is drawn when nothing says otherwise. A module of its own, imported by the workshop
// model and the boards only, so the canvas a page loads first carries none of it (slatebox.com's first-seconds budget).
import { NOTE_PRESETS } from './NoteDefaults';

const channel = (v: number) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }
const luminance = (rgb: number[]) => { const [r, g, b] = rgb.map(channel); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
/** The contrast ratio (WCAG) of two #rrggbb colors as channel lists. */
const ratio = (a: number[], b: number[]) => { const [x, y] = [luminance(a), luminance(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }

/**
 * The edge a card wears: a deeper shade of its own fill (a #rrggbb fill; anything else has no edge of its own), the
 * lightest one from 62% of a light fill down that stands at least 3:1 off the fill (WCAG's non-text contrast), so the
 * edge reads on any paper; on the light canvas it stands further off still (the sticky paper's: about 3.6:1 on white).
 * A dark fill's edge is 62% of it, as before.
 */
export function cardEdge(fill: string | undefined): string | undefined {
  const m = /^#([0-9a-f]{6})$/i.exec(String(fill ?? '').trim())
  if (!m) return undefined
  const rgb = m[1].match(/../g)!.map(h => parseInt(h, 16))
  let edge = rgb.map(v => Math.round(v * 0.62))
  for (let k = 62; luminance(rgb) >= 0.18 && k >= 20; k--) {
    edge = rgb.map(v => Math.round(v * k / 100))
    if (ratio(edge, rgb) >= 3) break
  }
  return '#' + edge.map(v => v.toString(16).padStart(2, '0')).join('')
}

/**
 * The card look (owner, 2026-11-30: "sticky notes across all of the homepage", and the product matches it): how a
 * board's card is drawn when nothing says otherwise. The sticky note's paper (the palette's Lemon, the sticky
 * preset's fill) with dark words in the host's type (the app and the site draw notes in Manrope), rounded corners, a 2px edge in a deeper shade of the fill and a soft
 * drop shadow, so a card reads as a card lifted off its lane. A card made from a note, a slate's own notes, a board's
 * appearance and a kit's own fills (a role, a red lane) keep theirs: only the plain default changed. The marketing
 * site's note-look.js `card` is the same look.
 */
export const DEFAULT_CARD_LOOK = Object.freeze({
  backgroundColor: NOTE_PRESETS.sticky.style.backgroundColor,
  textColor: NOTE_PRESETS.sticky.style.foregroundColor,
  borderColor: cardEdge(NOTE_PRESETS.sticky.style.backgroundColor) as string,
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: 'dropShadow' as const,
});

/** The fill a kit names for a plain card before the card look (it now means DEFAULT_CARD_LOOK's paper). */
export const PLAIN_CARD_FILL = '#fffdf6';
