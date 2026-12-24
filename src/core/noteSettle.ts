/**
 * noteSettle.ts: what happens after a note is drawn (Slate.noteDrawn), fetched the first time a note is drawn so a
 * page's first load never carries it (it only runs after the slate is drawn).
 *
 * - A note the canvas grew to fit its words as it drew it (Node.fitHeightToText) is told to the host once the current
 *   batch of drawing is done (events.onNotesSettled), each note once per batch with the size it was first drawn from.
 *   Only a host that listens is told; nothing is broadcast, sent to the room or recorded for undo.
 * - Words drawn before their font was here were wrapped and measured in a stand-in: the font is asked for, and they are
 *   wrapped and fitted again once it is here (fontFiles.ts; one wait per face, only for such notes).
 * - A note grown as it was drawn is fitted once more when the page's fonts are ready and laid out (a local app measured
 *   97 on the first load, 99 on the next); its lines follow the new size, as on a resize.
 *
 * Node.wordsDrawn calls noteDrawn. The state lives on the slate (_settled, _settledTimer, _recheck, _recheckQueued; fontFiles.ts's _fontWaits, _fontsAsked, _standIns, _standInsTold), made on first use;
 * every wait checks the slate is not destroyed before it acts.
 */
import type { Node } from "./Node";
import type { Slate, SettledNote } from "./Slate";
import type { FontWait } from "./FontLoader";

type Size = { width: number; height: number };
type AskFont = (list: any, again?: boolean) => FontWait;

/**
 * A note was drawn from `height`: when it grew to fit its words as it was drawn (Node.fitHeightToText, which keeps its
 * width), the host is told the size it was drawn from. `fontWait`: FontLoader.ts's, what to wait for before its font is here.
 * `drawn`: the height a note had once first drawn; none for one whose words were only drawn again.
 */
export function noteDrawn(node: Node, height?: number, fontWait?: AskFont, drawn?: number): void {
  const slate = (node as any).slate as Slate | undefined;
  if (!slate) return;
  const told = () => {
    if (node.options.height !== height) noteSettled(slate, node, { width: node.options.width || 100, height: height || 0 });
  };
  // A note with its own line height is measured by ownLines.ts: fitted once that has come (or cannot), and only then told.
  if (drawn) (node as any)._fitted = [drawn];
  if (drawn && node.options.lineHeight != null) void import("./ownLines").then((m) => m.fitOwnLines(node, height)).catch(() => {}).then(told);
  else told();
  refitWhenFontLoads(slate, node, fontWait);
}

function noteSettled(slate: Slate, node: Node, before: Size): void {
  const s: any = slate;
  if (s._destroyed || typeof s.options.events?.onNotesSettled !== "function") return;
  const settled: Map<string, Size> = (s._settled ??= new Map());
  if (!settled.has(node.id)) settled.set(node.id, { width: before.width, height: before.height });
  recheckWhenFontsReady(slate, node);
  if (s._settledTimer) return;
  s._settledTimer = setTimeout(() => flushSettled(slate), 0);
}

/**
 * When the note's font may not be here, its words may have been wrapped and measured in a stand-in: fontFiles.ts wraps
 * and fits them again once it is (which grows the note when its own face needs more room, and tells the host). A font
 * already here costs one check.
 */
function refitWhenFontLoads(slate: Slate, node: Node, fontWait?: AskFont): void {
  const { fontFamily, fontSize, fontStyle, fontWeight, text } = node.options;
  const face = `${fontStyle || ""} ${fontWeight || ""} ${Number(fontSize) || 16}px "${String(fontFamily).split(",")[0].replace(/['"]/g, "").trim()}"`.trim();
  // The letters no Latin file holds: other scripts come in files of their own.
  const words = String(text || "").replace(/[\0-\xff]+/g, "");
  let there = false;
  try {
    there = document.fonts.check(face, words || " ");
  } catch {
    // no fonts to ask about, or a weight no browser reads: its words may not be measured in their font
  }
  const wait = fontWait?.(fontFamily);
  if (wait || !there) import("./fontFiles").then((files) => files.fontDrawn(slate, node, face, words, there, wait, fontWait, refitQuietly), () => {});
}

/**
 * A note grown as it was drawn is fitted once more when the page's fonts are ready and laid out (the words a page draws
 * while it is still opening can measure shorter than they are drawn once it has settled). Only grown notes; a note
 * fitted again that grows is told again, and one that fits stays as it is.
 */
function recheckWhenFontsReady(slate: Slate, node: Node): void {
  const s: any = slate;
  if (typeof document === "undefined" || typeof requestAnimationFrame === "undefined") return;
  const fonts: any = (document as any).fonts;
  if (!fonts?.ready?.then) return;
  const recheck: Set<Node> = (s._recheck ??= new Set());
  recheck.add(node);
  if (s._recheckQueued) return;
  s._recheckQueued = true;
  const frame = () => new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
  // A face the drawn words asked for starts loading only once they are laid out: wait a frame, then for every face
  // still loading (fonts.ready is a new promise each time loading starts), then a frame.
  const settled = async () => {
    await frame();
    for (let i = 0; i < 5 && fonts.status === "loading"; i++) await Promise.resolve(fonts.ready).catch(() => undefined);
    await frame();
  };
  settled().then(() => {
    s._recheckQueued = false;
    const nodes = [...recheck];
    recheck.clear();
    if (s._destroyed) return;
    for (const waiting of nodes) refitQuietly(slate, waiting);
  });
}

/** Fit one note's words again (refitWhenFontLoads, recheckWhenFontsReady): a note that fails leaves the rest to fit. */
function refitQuietly(slate: Slate, node: Node): void {
  try {
    refitText(slate, node);
  } catch (error) {
    console.warn("SLATE_EVENTS_DEBUG: words not fitted", error);
  }
}

/** Wrap and fit a drawn note's words again: words wrapped and measured in a fallback face can need more room in their own. */
function refitText(slate: Slate, node: Node): void {
  const n: any = node;
  if (n._removed || !n.textElement || n.nestedSvg) return;
  n.renderWrappedText(n.options.text || "");
  n.centerText();
  const height = n.options.height;
  n.fitHeightToText();
  if (n.options.height === height) return;
  n._fitted?.push(n.options.height);
  noteSettled(slate, node, { width: n.options.width || 100, height: height || 0 });
  // Drawn a while ago, its lines are already drawn: they follow the note's new size, as on a resize.
  n.svgGroup?.fire?.("transform");
}

function flushSettled(slate: Slate): void {
  const s: any = slate;
  s._settledTimer = null;
  if (s._destroyed) return;
  const settled: Map<string, Size> = s._settled;
  const notes: SettledNote[] = [];
  for (const [id, before] of settled) {
    const node: any = slate.nodes.one(id);
    if (!node || node._removed) continue;
    const { width, height } = node.options;
    if (width === before.width && height === before.height) continue;
    notes.push({ id, width, height, before });
  }
  settled.clear();
  if (!notes.length) return;
  try {
    s.options.events?.onNotesSettled?.(notes);
  } catch (error) {
    console.warn("SLATE_EVENTS_DEBUG: onNotesSettled threw", error);
  }
}
