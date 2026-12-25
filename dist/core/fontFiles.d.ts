/**
 * fontFiles.ts: gets a font's files, and fits a note's words again once they are here. Its own chunk, fetched the first
 * time a font has to be (FontLoader.ts, noteSettle.ts), so a page's first load never carries it.
 *
 * It imports nothing the main entry holds: a name more there moves every other chunk's size.
 */
import type { Node } from "./Node";
import type { Slate } from "./Slate";
import type { FontWait, HostFonts } from "./FontLoader";
/** Get a family: from the page's own faces, the host, this device, or Google Fonts. → whether it is here. */
export declare function fetchFont(family: string, host?: HostFonts): Promise<boolean>;
/**
 * A note's words were drawn in `face` (as CSS writes a font), and its font was not known to be here: once it is, they are
 * wrapped and fitted again (`refit`). A font the page or the device already had changes nothing, and nor does a face that
 * never loads. When the font cannot be had, the drawing names the stand-in it is in, and the host is told
 * (events.onFontStandIn). A slate asks for each font once, also when an earlier slate could not have it. `words`: its
 * letters no Latin file holds. `there`: what document.fonts.check() said as it was drawn. `wait`: what FontLoader.ts's
 * `fontWait` said then. `named`: the font list to draw in when the font came after its stand-in was settled on.
 */
export declare function fontDrawn(slate: Slate, node: Node, face: string, words: string, there: boolean, wait: FontWait | undefined, fontWait: ((list: any, again?: boolean) => FontWait) | undefined, refit: (slate: Slate, node: Node) => void, named?: string): Promise<void>;
