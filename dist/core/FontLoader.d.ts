/**
 * FontLoader.ts: which font a note's words are really drawn in, and loading the ones that are not here yet.
 *
 * `document.fonts.check()` cannot tell a font that is here from one nobody has: it is true for both. So a font counts as
 * here only when the page declares it, this device has it, or its stylesheet and its file have arrived. The fetching is
 * a chunk of its own (fontFiles.ts), asked for after the words are drawn (noteSettle.ts).
 */
/**
 * Where a host serves its fonts: `globalThis.SLATEBOX_FONTS = (family) => address`. It answers the address of a
 * stylesheet that declares the family, or null for one it does not have; then nobody else is asked. Without it, Google
 * Fonts is.
 */
export type HostFonts = (family: string) => string | null | undefined | Promise<string | null | undefined>;
/** What fontWait answers. */
export type FontWait = Promise<[drawn: string, known: unknown]> | null;
/**
 * The font list a note's words are drawn and measured in: its own font first, then its stand-ins, so words are never
 * drawn in whatever the browser falls back to. A font that could not be had is not named, so an export names the font
 * on the screen. A list that brings its own fallbacks is drawn in those, so its words stay as they are.
 */
export declare function drawnFamily(list: string): string;
/** Whether a font needs no loading: one on every computer, or one that has loaded. */
export declare const isFontLoaded: (fontFamily: string) => boolean;
/**
 * Load a font by name: resolves once its words can be measured, or once it cannot be had. Asked again while it is on
 * its way, or once it is here, it asks for nothing more.
 */
export declare function loadFont(fontFamily: string): Promise<void>;
/**
 * What to wait for after words are drawn in a font: null when it is here. The promise answers the font list they are
 * drawn in then (without the font, when it cannot be had), and whether that was known before, so nobody was asked. One
 * that could not be had is asked for `again` only when told so.
 */
export declare function fontWait(list: any, again?: boolean): FontWait;
/** Load every font the slate's notes use. */
export declare function loadAllFonts(slate: any): Promise<void>;
