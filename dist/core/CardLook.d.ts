/**
 * The edge a card wears: a deeper shade of its own fill (a #rrggbb fill; anything else has no edge of its own), the
 * lightest one from 62% of a light fill down that stands at least 3:1 off the fill (WCAG's non-text contrast), so the
 * edge reads on any paper; on the light canvas it stands further off still (the sticky paper's: about 3.6:1 on white).
 * A dark fill's edge is 62% of it, as before.
 */
export declare function cardEdge(fill: string | undefined): string | undefined;
/**
 * The card look (owner, 2026-11-30: "sticky notes across all of the homepage", and the product matches it): how a
 * board's card is drawn when nothing says otherwise. The sticky note's paper (the palette's Lemon, the sticky
 * preset's fill) with dark words in the host's type (the app and the site draw notes in Manrope), rounded corners, a 2px edge in a deeper shade of the fill and a soft
 * drop shadow, so a card reads as a card lifted off its lane. A card made from a note, a slate's own notes, a board's
 * appearance and a kit's own fills (a role, a red lane) keep theirs: only the plain default changed. The marketing
 * site's note-look.js `card` is the same look.
 */
export declare const DEFAULT_CARD_LOOK: Readonly<{
    backgroundColor: "#fdeea6";
    textColor: "#1b1f1d";
    borderColor: string;
    borderWidth: 2;
    cornerRadius: 10;
    /** The filter (Filters.ts) a plain card wears. */
    effect: 'dropShadow';
}>;
/** The fill a kit names for a plain card before the card look (it now means DEFAULT_CARD_LOOK's paper). */
export declare const PLAIN_CARD_FILL = "#fffdf6";
