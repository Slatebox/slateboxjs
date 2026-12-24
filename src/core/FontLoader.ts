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

/** The fonts taken to be on every computer, the names for a system's own font, and no font named at all. */
const SYSTEM = /^(|.*system(-ui|font)?|ui-.*|arial|helvetica|times( new roman)?|courier( new)?|georgia|verdana|(sans-)?serif|monospace|cursive|fantasy)$/;

/** Each other family asked about, in lower case: here, on its way, or (false) not to be had. */
const fonts = new Map<string, boolean | Promise<void>>();

/** The first family of a CSS font list, without its quotes. */
const familyOf = (list: unknown): string => String(list || "").split(",")[0].replace(/['"]/g, "").trim();
const keyOf = (list: unknown): string => familyOf(list).toLowerCase();
const stateOf = (list: unknown) => SYSTEM.test(keyOf(list)) || fonts.get(keyOf(list));

/**
 * The font list a note's words are drawn and measured in: its own font first, then its stand-ins, so words are never
 * drawn in whatever the browser falls back to. A font that could not be had is not named, so an export names the font
 * on the screen. A list that brings its own fallbacks is drawn in those, so its words stay as they are.
 */
export function drawnFamily(list: string): string {
  const family = familyOf(list);
  const own = /,(.+)/.exec(list)?.[1].trim();
  // The fonts on every computer that look most like it: drawn until it arrives, and when it cannot be had.
  const standIn = own
    || (/mono$|courier/i.test(family) ? "Courier New, monospace"
      : /serif|slab|garamond|lora|fraunces|abril|gravitas|graduate|nixie/i.test(family) ? "Georgia, serif"
        : "Arial, sans-serif");
  return stateOf(list) === false ? standIn : own || SYSTEM.test(keyOf(list)) ? list : `'${family}', ${standIn}`;
}

/** Whether a font needs no loading: one on every computer, or one that has loaded. */
export const isFontLoaded = (fontFamily: string): boolean => stateOf(fontFamily) === true;

/**
 * Load a font by name: resolves once its words can be measured, or once it cannot be had. Asked again while it is on
 * its way, or once it is here, it asks for nothing more.
 */
export function loadFont(fontFamily: string): Promise<void> {
  const state = stateOf(fontFamily);
  if (state instanceof Promise) return state;
  if (state === true) return Promise.resolve();
  const family = familyOf(fontFamily);
  const wait = import("./fontFiles")
    .then((files) => files.fetchFont(family, (globalThis as any).SLATEBOX_FONTS))
    .catch(() => false)
    .then((here) => void fonts.set(keyOf(family), here));
  fonts.set(keyOf(family), wait);
  return wait;
}

/**
 * What to wait for after words are drawn in a font: null when it is here. The promise answers the font list they are
 * drawn in then (without the font, when it cannot be had), and whether that was known before, so nobody was asked. One
 * that could not be had is asked for `again` only when told so.
 */
export function fontWait(list: any, again?: boolean): FontWait {
  const state = stateOf(list);
  return state === true ? null : Promise.resolve((state === false && !again) || loadFont(list)).then((known) => [drawnFamily(list), known]);
}

/** Load every font the slate's notes use. */
export async function loadAllFonts(slate: any): Promise<void> {
  const used = new Set<string>((slate.nodes?.allNodes || []).map((node: any) => node.options?.fontFamily));
  await Promise.all([...used].map((font) => loadFont(font)));
}
