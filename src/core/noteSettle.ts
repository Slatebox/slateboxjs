/**
 * noteSettle.ts: what happens after a note is drawn (Slate.noteDrawn), fetched the first time a note is drawn so a
 * page's first load never carries it (it only runs after the slate is drawn).
 *
 * - A note the canvas grew to fit its words as it drew it (Node.fitHeightToText) is told to the host once the current
 *   batch of drawing is done (events.onNotesSettled), each note once per batch with the size it was first drawn from.
 *   Only a host that listens is told; nothing is broadcast, sent to the room or recorded for undo.
 * - Words drawn before their web font loaded were wrapped and measured in a fallback face: they are wrapped and fitted
 *   again once the face has loaded (one wait per face, only for such notes).
 * - A note grown as it was drawn is fitted once more when the page's fonts are ready and laid out (a local app measured
 *   97 on the first load, 99 on the next); its lines follow the new size, as on a resize.
 *
 * Node.draw calls noteDrawn. The state lives on the slate (_settled, _settledTimer, _fontWaits, _recheck, _recheckQueued), made on first use;
 * every wait checks the slate is not destroyed before it acts.
 */
import type { Node } from "./Node";
import type { Slate, SettledNote } from "./Slate";

type Size = { width: number; height: number };

/**
 * A note was drawn from `height`: when it grew to fit its words as it was drawn (Node.fitHeightToText, which keeps its
 * width), the host is told the size it was drawn from. `drawn`: the height it had once drawn.
 */
export function noteDrawn(node: Node, height?: number, drawn?: number): void {
  const slate = (node as any).slate as Slate | undefined;
  if (!slate) return;
  const told = () => {
    if (node.options.height !== height) noteSettled(slate, node, { width: node.options.width || 100, height: height || 0 });
  };
  // A note with its own line height is measured by ownLines.ts: fitted once that has come (or cannot), and only then told.
  (node as any)._fitted = [drawn];
  if (node.options.lineHeight != null) void import("./ownLines").then((m) => m.fitOwnLines(node, height)).catch(() => {}).then(told);
  else told();
  refitWhenFontLoads(slate, node);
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
 * When the note's face is a web font not loaded yet, its words were wrapped and measured in a fallback face: they are
 * wrapped and fitted again once the face has loaded (which grows the note when its own face needs more room, and tells
 * the host). A face already loaded costs one check.
 */
function refitWhenFontLoads(slate: Slate, node: Node): void {
  const s: any = slate;
  if (s._destroyed || typeof document === "undefined") return;
  const fonts: any = (document as any).fonts;
  if (!fonts?.check || !fonts?.load) return;
  const family = String(node.options.fontFamily || "").split(",")[0].trim().replace(/['"]/g, "");
  if (!family) return;
  const face = `${Number(node.options.fontSize) || 16}px "${family}"`;
  let loaded = true;
  try {
    loaded = fonts.check(face);
  } catch {
    return;
  }
  if (loaded) return;
  const fontWaits: Map<string, Set<Node>> = (s._fontWaits ??= new Map());
  const waiting = fontWaits.get(face);
  if (waiting) {
    waiting.add(node);
    return;
  }
  fontWaits.set(face, new Set([node]));
  Promise.resolve()
    .then(() => fonts.load(face))
    .catch(() => [])
    .then((faces: any) => {
      const nodes = fontWaits.get(face);
      fontWaits.delete(face);
      // A face that never loads (offline, unknown family) leaves the notes as they were drawn.
      if (s._destroyed || !nodes || !Array.isArray(faces) || !faces.length) return;
      for (const waiting of nodes) refitQuietly(slate, waiting);
    });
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
  if (n.options.height !== height) noteSettled(slate, node, { width: n.options.width || 100, height: height || 0 });
  if (n.options.height !== height) n._fitted?.push(n.options.height);
  // Drawn a while ago, its lines are already drawn: they follow the note's new size, as on a resize.
  if (n.options.height !== height) n.svgGroup?.fire?.("transform");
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
