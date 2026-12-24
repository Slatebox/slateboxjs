/**
 * What every page loads of the design part: the names of its fields, and the way to the rest (index.ts), a chunk of its
 * own that a slate with no page never fetches. A server has it from the start (operations/index.ts).
 */
type Design = Omit<typeof import("./index"), "UNITS_PER" | "NOTE_UNITS">;
let design: Design | undefined;

/** The design part when it is here. */
export const designNow = () => design;
export const installDesign = (part: Omit<Design, "loadContent">) => (design = part as Design);

/** Fetch a part once. A fetch that failed is tried again by the next call. */
const once = <T>(get: () => Promise<T>): (() => Promise<T>) => {
  let coming: Promise<T> | undefined;
  return () => (coming ??= get().catch((error) => {
    coming = undefined;
    throw error;
  }));
};
export const loadDesign = once<Design>(() => import("./index").then(installDesign));

type Content = typeof import("./content");
let content: Content | undefined;
/** The pictures and words of a design (content.ts) when they are here; loadContent fetches them, with the design part. */
export const contentNow = () => content;
export const loadContent = once<Content>(() => loadDesign().then((part) => part.loadContent()).then((part) => (content = part)));

/** Fetch what draws pages and answers for them on the canvas (slate.pages). A host may fetch it sooner. */
export const loadPages = once(() => import("./view"));

/** The options a note holds for its page (types.ts DesignFields; a test holds the two equal). */
const FIELD = /^(page(Name|Index|Set|Id)?|set|look|partName|slot|imageCrop|text(Fit|Set)|styleRefs)$/;

/**
 * Fetch the design part for a note that is a page, a set or on a page, or whose picture or words a design lays out, and
 * draw it as one; `changed`: one that may just have stopped being one.
 */
export const meetNote = (node: any, changed?: boolean) => {
  const { options, slate } = node, paged = slate?.pages || options.page || options.pageId || options.set;
  if (!(changed || paged || options.slot || options.imageCrop || options.textFit)) return;
  const ready = loadDesign().then(({ pages }) => Promise.all([
    paged && loadPages().then(({ meet }) => meet(node, pages, contentNow)),
    loadContent().then((part) => part.redraw(node, changed)),
  ])).catch(console.warn);
  // An export waits for this, so a picture taken right after a load is cut at the pages' edges and cropped too (core/Export.ts).
  if (slate) slate.pagesReady = ready;
  return ready;
};

/** The new places of the notes an operation took along with their pages, but for the ones it names. */
export const movedAlong = (before: { nodes: any[] }, after: { nodes: any[] }, but: readonly string[]) => design?.pages.moves(before.nodes, after.nodes, but) ?? [];

/** Lay out the words and crops a plan left to be, once it is drawn: of the notes there are now, not of the ones an undo may put in their place. */
export const settlePlan = (slate: any, packages: any[]): void => {
  const notes = slate.pagesReady && [...slate.nodes.allNodes];
  slate.pagesReady?.then(() => content?.settleNotes(slate, packages, notes));
};

/**
 * The fields a package gives a note (null removes one). They are stored at once, so a save meanwhile holds them; one its
 * field cannot hold goes back to what was there, when the design part is here to say so (fields.ts checkFields).
 */
export function takeFields(node: any, sent: Record<string, any>) {
  const { options, slate } = node, was = { ...options };
  let mine = false;
  for (const key in sent) if (FIELD.test(key)) {
    options[key] = sent[key] ?? undefined;
    mine = true;
  }
  if (mine) slate.pagesReady = loadDesign().then((part) => {
    part.checkFields(options, sent, was);
    return meetNote(node, true);
  }).catch(console.warn);
}
