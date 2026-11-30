/**
 * NoteDefaults.ts - how a note is drawn when nothing says otherwise.
 *
 * The Node constructor starts from these, and anything that draws notes on a
 * host's behalf (a workshop's lanes and cards) starts from the same values, so
 * its notes sit beside an ordinary note as members of one family.
 */
export const DEFAULT_NOTE_STYLE = Object.freeze({
  fontSize: 14,
  fontFamily: "Arial, sans-serif",
  fontColor: "#000000",
  borderColor: "#cccccc",
  borderWidth: 1,
  backgroundColor: "#f0f0f0",
});

/**
 * The notes the toolbar makes (the app's QuickNodeActions): a text note has no
 * fill or border and at least 20 point text; a sticky note is the default note
 * (a 160 x 68 rounded rectangle) in sticky yellow (the palette's Lemon) with dark
 * text, no border and the post-it shadow. An operation's own shape, size and
 * style win over a preset. (The older square "stickynote" shape stays registered
 * for slates that use it.) The sticky colours match the app's STICKY_NOTE
 * (noteStyle.mjs, the palette's Lemon); the app's sticky-note test checks the two agree.
 */
export const NOTE_PRESETS = Object.freeze({
  text: Object.freeze({
    shape: "rectangle",
    width: 270,
    height: 40,
    style: Object.freeze({
      opacity: 0,
      borderOpacity: 0,
      textOpacity: 1,
      backgroundColor: "#ffffff",
      foregroundColor: "#000000",
      fontSize: 20,
    }),
  }),
  sticky: Object.freeze({
    shape: "roundedrectangle",
    width: 160,
    height: 68,
    style: Object.freeze({
      borderOpacity: 0,
      borderWidth: 0,
      effect: "postItNote",
      backgroundColor: "#fdeea6",
      foregroundColor: "#1b1f1d",
    }),
  }),
});

export type NotePreset = keyof typeof NOTE_PRESETS;

/** The edge a card wears: a deeper shade of its own fill (a #rrggbb fill; anything else has no edge of its own). */
export function cardEdge(fill: string | undefined): string | undefined {
  const m = /^#([0-9a-f]{6})$/i.exec(String(fill ?? '').trim())
  if (!m) return undefined
  return '#' + m[1].match(/../g)!.map(h => Math.round(parseInt(h, 16) * 0.62).toString(16).padStart(2, '0')).join('')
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
