/**
 * fontFiles.ts: gets a font's files, and fits a note's words again once they are here. Its own chunk, fetched the first
 * time a font has to be (FontLoader.ts, noteSettle.ts), so a page's first load never carries it.
 *
 * It imports nothing the main entry holds: a name more there moves every other chunk's size.
 */
import type { Node } from "./Node";
import type { Slate } from "./Slate";
import type { FontWait, HostFonts } from "./FontLoader";

/** How long a font may take before its stand-in is settled on (a firewall that drops requests never answers). */
const LIMIT_MS = 15000;
/** The stylesheets added here, by family in lower case: words drawn before one came were measured in a stand-in. */
const sheets = new Map<string, HTMLLinkElement>();
/** The notes drawn without their font: should it come after all, each is drawn in it (`arrived`). */
const without = new Map<Node, { slate: any; key: string; arrived: () => void }>();

const documentFonts = (): any => (document as any).fonts;

/** Whether the page has an @font-face for this family. */
function declared(family: string): boolean {
  let found = false;
  documentFonts()?.forEach?.((face: any) => {
    if (String(face?.family).replace(/['"]/g, "").trim().toLowerCase() === family.toLowerCase()) found = true;
  });
  return found;
}

/**
 * Whether this device has the font itself. Measured: document.fonts.check() says yes for a family nobody has. Words in
 * a font that is not here are as wide as in whatever follows it in the list.
 */
function onDevice(family: string): boolean {
  const ink = document.createElement("canvas").getContext?.("2d");
  if (!ink) return false;
  const width = (list: string) => {
    ink.font = `72px ${list}`;
    return ink.measureText("mmMwWLliI0&@").width;
  };
  return ["serif", "monospace"].some((other) => width(`'${family}', ${other}`) !== width(other));
}

/** Add a stylesheet; false when it cannot be read. */
function addSheet(key: string, href: string): Promise<boolean> {
  return new Promise((resolve) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    // The page's exports read it too (they carry the font), which a sheet from another address allows only this way.
    link.crossOrigin = "anonymous";
    link.href = href;
    // Safari's engine gives the page no new sheet while another still loads, unless that one is for another medium.
    link.media = "print";
    link.onload = () => {
      // (written on the sheet: a change of the link's own medium asks for it a second time there)
      if (link.sheet) link.sheet.media.mediaText = "all";
      resolve(true);
    };
    link.onerror = () => resolve(false);
    sheets.set(key, link);
    document.head.appendChild(link);
  });
}

/** Get a family: from the page's own faces, the host, this device, or Google Fonts. → whether it is here. */
export async function fetchFont(family: string, host?: HostFonts): Promise<boolean> {
  if (typeof document === "undefined") return true; // nothing is drawn here
  const key = family.toLowerCase();
  let timer: any;
  const here = await Promise.race([
    get(family, key, host).catch(() => false),
    new Promise<boolean>((resolve) => { timer = setTimeout(() => resolve(false), LIMIT_MS); }),
  ]);
  clearTimeout(timer);
  if (here) {
    // (once FontLoader.ts has it down as here)
    setTimeout(() => {
      for (const [node, one] of without) if (one.key === key && without.delete(node)) one.arrived();
    }, 0);
  } else {
    // Taken away, so asking again asks for its files again: a face that failed is never tried twice.
    sheets.get(key)?.remove?.();
    sheets.delete(key);
    console.warn(`Slatebox: the font ${family} could not be loaded; its words are drawn in a stand-in.`);
  }
  return here;
}

async function get(family: string, key: string, host?: HostFonts): Promise<boolean> {
  if (!declared(family)) {
    const href = host
      ? await host(family)
      : !onDevice(family) && `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@300;400;500;600;700&display=swap`;
    if (!href || !(await addSheet(key, href))) return onDevice(family);
  }
  // A stylesheet only names the files: the words are measured in the face itself. (Rejected: its file did not come.)
  // Safari's engine says a sheet has loaded a while before the page has its faces, when others are loading beside it.
  do {
    const known = declared(family);
    const faces = await documentFonts()?.load?.(`12px "${family}"`);
    if (!faces || faces.length || known) return true;
    await new Promise((resolve) => setTimeout(resolve, 20));
  } while (sheets.has(key));
  return false;
}

/** The first family of a CSS font list, without its quotes. */
const firstOf = (list: unknown): string => String(list).split(",")[0].replace(/['"]/g, "").trim();

/**
 * A note's words were drawn in `face` (as CSS writes a font), and its font was not known to be here: once it is, they are
 * wrapped and fitted again (`refit`). A font the page or the device already had changes nothing, and nor does a face that
 * never loads. When the font cannot be had, the drawing names the stand-in it is in, and the host is told
 * (events.onFontStandIn). A slate asks for each font once, also when an earlier slate could not have it. `words`: its
 * letters no Latin file holds. `there`: what document.fonts.check() said as it was drawn. `wait`: what FontLoader.ts's
 * `fontWait` said then. `named`: the font list to draw in when the font came after its stand-in was settled on.
 */
export async function fontDrawn(slate: Slate, node: Node, face: string, words: string, there: boolean, wait: FontWait | undefined, fontWait: ((list: any, again?: boolean) => FontWait) | undefined, refit: (slate: Slate, node: Node) => void, named?: string): Promise<void> {
  const s: any = slate;
  const list = node.options.fontFamily;
  const family = firstOf(list);
  const key = family.toLowerCase();
  const asked: Set<string> = (s._fontsAsked ??= new Set());
  // The list that names the font, of one that does not.
  const naming = (standIn: string) => (String(list).includes(",") ? list! : `'${family}', ${standIn}`);
  let [drawn = named, known] = (await wait) ?? [];
  if (known) {
    // An earlier slate could not have it, or this one: this one asks for it once, and its other notes wait with it.
    const again = fontWait!(list, !asked.has(key));
    asked.add(key);
    drawn = again ? (await again)[0] : naming(drawn!);
  }
  if (wait) asked.add(key);
  // (gone, or given another font meanwhile)
  if (s._destroyed || node.options.fontFamily !== list) return;
  if (drawn && firstOf(drawn) !== family) {
    drawnInStandIn(s, node, family, drawn);
    for (const [other, one] of without) if (one.slate._destroyed) without.delete(other);
    without.set(node, { slate, key, arrived: () => void fontDrawn(slate, node, face, words, false, null, fontWait, refit, naming(drawn)) });
    return;
  }
  const fetched = sheets.has(key);
  if (there && !fetched) return;
  // Notes in one face wait together.
  const waits: Map<string, Map<Node, string | undefined>> = (s._fontWaits ??= new Map());
  const waiting = waits.get(face + words);
  if (waiting) return void waiting.set(node, drawn);
  waits.set(face + words, new Map([[node, drawn]]));
  const load = async (font: string): Promise<any[]> => (words ? documentFonts().load(font, words) : documentFonts().load(font));
  // (a weight no browser reads is drawn as none; a face that does not come leaves the words as they were drawn)
  const faces = await load(face).catch(() => load(`12px "${family}"`)).catch(() => []);
  const nodes = waits.get(face + words)!;
  waits.delete(face + words);
  if (s._destroyed || !(faces?.length || fetched)) return;
  for (const [each, fonts] of nodes) {
    if (fonts) (each as any).textElement?.attr("font-family", fonts);
    refit(slate, each);
  }
}

function drawnInStandIn(s: any, node: any, family: string, standIn: string): void {
  if (node._removed || !node.textElement) return;
  node.textElement.attr("font-family", standIn);
  // Each note is told once, in batches.
  const told: Set<string> = (s._standInsTold ??= new Set());
  const key = `${family} ${node.id}`;
  if (told.has(key)) return;
  told.add(key);
  const batches: Map<string, string[]> = (s._standIns ??= new Map());
  const batch = batches.get(family + standIn);
  if (batch) return void batch.push(node.id);
  const notes = [node.id];
  batches.set(family + standIn, notes);
  setTimeout(() => {
    batches.delete(family + standIn);
    if (s._destroyed) return;
    try {
      // (of a list the note brought itself: the first one that is here)
      const names = standIn.split(",").map(firstOf);
      const drawnIn = String(node.options.fontFamily).includes(",") ? names.find((name) => declared(name) || onDevice(name)) ?? names.pop() : names[0];
      s.options.events?.onFontStandIn?.({ family, drawnIn, notes });
    } catch (error) {
      console.warn("SLATE_EVENTS_DEBUG: onFontStandIn handler threw", error);
    }
  }, 0);
}
