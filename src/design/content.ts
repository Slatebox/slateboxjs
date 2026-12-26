/**
 * The pictures and words of a design on a live slate: a crop drawn in its frame, words laid out by how they fit, the quiet
 * mark of an empty picture slot, and what an edit leaves to be written with it. A chunk of its own, fetched with the design
 * part (link.ts loadContent); a slate with no page loads none of it. On a server only the pure half does anything:
 * slateboxjs/design/content gives layWords, wordsChange and the maths of a crop to a program with fonts of its own.
 */
import { canvasFont, letterSpacingOf } from "../core/Typography";
import { loadsNothing } from "../operations/svg-value";
import { coverCrop, cropIn, fits, placeOf, type Size } from "./crop";
import { field } from "./fields";
import { layWords, linesOf, ROOM, smallestWords } from "./fit";
import { laysWords, wordsChange } from "./textSet";
import type { ImageCrop, MeasureWords } from "./types";
import { freshTextSet } from "./wordsKey";
import type { CropSession } from "./cropTool";

export * from "./crop";
export { layWords, linesOf, smallestWords, wordArea } from "./fit";
export type { LaidWords, DrawnLine, WordArea } from "./fit";
export { wordsChange, laysWords } from "./textSet";
export type { CropSession } from "./cropTool";

type Options = Record<string, any>;

// ─── Fonts ───────────────────────────────────────────────────────────

let pen: CanvasRenderingContext2D | null | undefined;
/** How wide a line is as the canvas draws it (check.ts and layWords take it as `measure`). */
export const measureWords: MeasureWords = (line, options, size) => {
  pen ??= typeof document === "undefined" ? null : document.createElement("canvas").getContext("2d");
  const letters = [...line].length;
  if (!pen) return letters * size * (0.55 + letterSpacingOf(options));
  pen.font = canvasFont(options, size, options.fontFamily || "sans-serif");
  return pen.measureText(line).width + letterSpacingOf(options) * size * letters;
};

const GENERIC = /^(serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-[a-z-]+|-apple-system)$/i;
const familyOf = (options: Options) => `${options.fontFamily ?? ""}`.split(",")[0].trim().replace(/['"]/g, "");
/** Every face a note's words are drawn in. */
const facesOf = (options: Options) => [options.fontWeight, ...(Array.isArray(options.textLines) ? options.textLines.map((line: any) => line?.weight) : [])].filter((weight, i) => !i || weight).map((fontWeight) => canvasFont({ ...options, fontWeight }, 16, `"${familyOf(options)}"`));

/** Whether a note's words can be measured in its own font: it is on this machine, or it has loaded. */
export function fontReady(options: Options): boolean {
  const family = familyOf(options), fonts: any = typeof document === "undefined" ? undefined : (document as any).fonts;
  if (!fonts?.check || !family || GENERIC.test(family)) return true;
  // One the page serves: loaded for these letters. A browser says yes to a name it has never heard of, so any other font
  // must also measure the same whatever stands in for it.
  const served = [...fonts].some((face: any) => face.family.replace(/['"]/g, "").toLowerCase() === family.toLowerCase());
  return facesOf(options).every((face) => {
    if (served) return fonts.check(face, `${options.text ?? ""}`);
    measureWords("", options, 16);
    if (!pen) return true;
    const [one, other] = ["monospace", "serif"].map((instead) => ((pen!.font = `${face}, ${instead}`), pen!.measureText("mMwWiIl10").width));
    return one === other;
  });
}

/** Resolves with whether a note's font came: at once if it is here, else when it has loaded, for as long as a page waits for one. */
async function fontComes(options: Options): Promise<boolean> {
  const fonts: any = (document as any).fonts;
  for (let i = 0; i < 40 && !fontReady(options); i += 1) {
    // The page may name the font only later (a style sheet on its way), so it is asked for again.
    await Promise.race([Promise.all(facesOf(options).map((face) => fonts.load(face, `${options.text ?? ""}`))).catch(() => {}), new Promise((done) => setTimeout(done, 250))]);
    if (!fontReady(options)) await new Promise((done) => setTimeout(done, 250));
  }
  return fontReady(options);
}

// ─── Words ───────────────────────────────────────────────────────────

const smallestOf = (node: any): number | undefined => {
  const page = field(node.slate?.nodes?.one?.(node.options.pageId)?.options ?? {}, "page");
  return page && smallestWords(page);
};
const layoutOf = (node: any, options: Options = node.options) => layWords(options, measureWords, smallestOf(node), node.textArea());
const gone = (node: any) => !node?.slate || node._destroyed || node._removed;
const redrawing = new WeakSet<object>();

/** Draw a note's words from their stored layout while it is true of them, else laid out here (nothing is written). Node.centerText calls it last. */
export function drawWords(node: any): void {
  drawMark(node);
  const { options, textElement } = node;
  if (!textElement || node.nestedSvg || !laysWords(options) || !`${options.text ?? ""}`.trim()) return;
  const fresh = freshTextSet(options), stored = fresh?.lines.length ? fresh : null, lines = linesOf(options, stored ?? layoutOf(node));
  if (!stored && !redrawing.has(node) && !fontReady(options)) {
    redrawing.add(node);
    fontComes(options).then((came) => {
      redrawing.delete(node);
      if (came && !gone(node)) node.centerText();
    });
  }
  const area = node.placeArea(), high = lines.reduce((sum, line) => sum + line.height, 0), align = options.textYAlign;
  let y = (Number(node.backgroundRect?.y?.()) || 0) + (Number(options.textOffset?.y) || 0) + area.y + (align === "top" ? 5 : align === "bottom" ? area.h - 5 - high : (area.h - high) / 2);
  // The lines are placed one by one, each in the middle of its own height, as checkPage reads them; svg.js spaces lines by
  // one size and a list of paragraphs (Node.applyLineStyles), which stay out of it.
  node._lineParas = null;
  textElement.text(lines.map((line) => line.text).join("\n"));
  const el = textElement.node as SVGTextElement, round = (n: number) => `${Math.round(n * 100) / 100}`, spacing = letterSpacingOf(options);
  el.removeAttribute("transform");
  el.setAttribute("dominant-baseline", "central");
  el.setAttribute("font-size", round(lines[0].size / lines[0].share));
  el.querySelectorAll("tspan").forEach((span, i) => {
    const line = lines[i];
    if (!line) return;
    span.removeAttribute("dy");
    span.setAttribute("x", el.getAttribute("x") ?? "0");
    span.setAttribute("y", round(y + line.height / 2));
    // (Safari centers a line of another size by its parent's, unless the line says it too)
    span.setAttribute("dominant-baseline", "central");
    if (line.share !== 1) span.setAttribute("font-size", round(line.size));
    // A length in em is worked out where it is written, so a larger line says its own.
    if (line.share !== 1 && spacing) span.setAttribute("letter-spacing", round(line.size * spacing));
    if (line.color && loadsNothing(line.color)) span.setAttribute("fill", line.color);
    if (line.weight) span.setAttribute("font-weight", line.weight);
    y += line.height;
  });
}

/** The box a person types in, with the words as large and as far apart as they are drawn, and fitted again as they type. */
export function matchEditor(node: any, box: HTMLElement): void {
  const { options } = node;
  if (!laysWords(options)) return;
  const area = node.placeArea(), room = node.textArea(), edge = (room.w - Math.max(24, room.w - ROOM)) / 2;
  const side = Math.max(0, (area.w - room.w) / 2) + edge, face = canvasFont(options, 16, "x").split(" ");
  Object.assign(box.style, {
    padding: `5px ${side}px`, width: `${area.w}px`, height: `${area.h}px`, marginLeft: `${area.x}px`, marginTop: `${area.y}px`, overflow: "visible", wordBreak: "normal", overflowWrap: "anywhere",
    fontStyle: options.fontStyle === "italic" ? "italic" : "", fontWeight: face.find((word) => /^(bold|\d{3})$/.test(word)) ?? "normal",
    letterSpacing: `${letterSpacingOf(options)}em`, textTransform: options.textTransform || "", lineHeight: `${options.lineHeight || 1.3}`,
  });
  const fit = () => {
    const text = (box.innerText || box.textContent || "").replace(/\n+$/, ""), { size, height } = layoutOf(node, { ...options, textSet: undefined, text: text.trim() ? text : "x" });
    box.style.fontSize = `${size}px`;
    if (height) box.style.height = `${height - (options.height - area.h)}px`;
  };
  box.addEventListener("input", fit);
  fit();
  // A browser reads words in the case they are shown in: the editor (core/Editor.ts) is given them as they were typed.
  if (options.textTransform) Object.defineProperty(box, "innerText", {
    get() {
      box.style.textTransform = "none";
      const words = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "innerText")!.get!.call(box);
      box.style.textTransform = options.textTransform;
      return words;
    },
    set: (words) => (box.textContent = words),
  });
}

// ─── What an edit leaves to be written ───────────────────────────────

const writes = (slate: any, node: any) => !gone(node) && !slate._destroyed && !slate.isReadOnly?.() && !slate.isCommentOnly?.() && !slate.governanceOf?.(node);
const told = (id: string, options: Options) => ({ type: "onNodeOptionsChanged", data: { id, options } });

/** Bring one note's stored layout and crop up to date with it. The packages that say so, none when both were. */
function settleNote(slate: any, node: any): any[] {
  const { options } = node, packages: any[] = [], changed: Options = {};
  const crop = field(options, "imageCrop"), frame = frameOf(options);
  // (a copy made a moment ago does not know its picture's size yet, and a crop is never worked out again from a guess)
  if (crop && options.image && sized(node) && !fits(crop, pictureSize(node), frame)) options.imageCrop = changed.imageCrop = cropIn(crop, pictureSize(node), frame);
  const words = node.textElement && wordsChange(options, measureWords, smallestOf(node), node.textArea());
  if (words && words.textSet && !fontReady(options)) settleLater(slate, node);
  else if (words) {
    changed.textSet = words.textSet;
    options.textSet = words.textSet ?? undefined;
    if (words.height) {
      node.setSize(options.width, words.height);
      packages.push({ type: "onNodeResized", data: { id: node.id, width: options.width, height: options.height } });
    } else node.centerText();
  }
  return Object.keys(changed).length ? [...packages, told(node.id, changed)] : packages;
}

const settling = new WeakSet<object>();
/** The same once the note is drawn and its font is here: part of the edit's own step while that is still open, else no step at all. */
function settleLater(slate: any, node: any): Promise<void> {
  if (settling.has(node)) return Promise.resolve();
  settling.add(node);
  return Promise.resolve(node.ready)
    .then(() => fontComes(node.options))
    .then(async (came) => {
      settling.delete(node);
      const write = () => {
        const packages = settleNote(slate, node);
        if (packages.length) slate.collab.send(packages);
      };
      if (!came || !writes(slate, node)) return;
      if (slate.undoRedo?.hasPending?.()) write();
      else await slate.othersChange(write);
    })
    .catch((error) => {
      settling.delete(node);
      console.warn("DESIGN: a note's words were not laid out", error);
    });
}

// Changing the ink for contrast leaves line breaks and crops alone. On a page without stored
// line breaks, measuring these labels would turn one color pick into another send per label.
// Filter per package so an actual text or size edit in the same batch still lays out the note.
const inkOnly = (type: string, data: any) => type === "onNodeTextChanged" && data?.fontColor !== undefined
  && Object.keys(data).every(key => key === "id" || key === "fontColor" || key === "textOpacity");

/** The packages a person's own change sends, with what it left to be written (Collab.send): one step for them, for the room and for a save. */
export function withContent(slate: any, packages: any[]): any[] {
  if (slate.drawingOthersChange?.()) return packages;
  // (a move changes neither words nor pictures: its notes are left as they are)
  const ids = new Set(packages.flatMap(({ type, data }) => {
    if (inkOnly(type, data)) return [];
    return [data?.id, ...(type === "onNodeAdded" ? [data?.nodeOptions].flat().map((each: any) => each?.id) : [])];
  }).filter(Boolean));
  const more: any[] = [];
  for (const id of ids) {
    const node = slate.nodes?.one?.(id);
    if (!node || !writes(slate, node)) continue;
    if (node.svgGroup) more.push(...settleNote(slate, node));
    else if (laysWords(node.options)) settleLater(slate, node);
  }
  return more.length ? [...packages, ...more] : packages;
}

/**
 * Lay out the words and crops a plan left to be, once it is drawn (core/SlateOperations.ts): of the notes its packages
 * name. `notes` are the ones there were then, not the ones an undo may have put in their place.
 */
export function settleNotes(slate: any, packages: any[], notes: any[]): void {
  const ids = new Set(packages.flatMap(({ type, data }) => {
    if (inkOnly(type, data)) return [];
    return [data?.id, ...[data?.nodeOptions].flat().map((each) => each?.id)];
  }));
  for (const node of notes) {
    if (ids.has(node.id) && (node.options.pageId || node.options.textFit || node.options.imageCrop) && writes(slate, node)) settleLater(slate, node);
  }
}

// ─── Pictures ────────────────────────────────────────────────────────

export const frameOf = (options: Options): Size => {
  const width = Number(options.width) || 100, height = Number(options.height) || 60;
  // A circle is drawn round inside its note (Images.fit).
  return `${options.vectorPath || options.shape}`.toLowerCase() === "circle" ? { width: 1, height: 1 } : { width, height };
};
const known = new WeakMap<object, { url: string; size?: Size }>();

/** The picture's own size: as it loaded, or as the note says until it has. */
export function pictureSize(node: any): Size {
  const { image: url, imageOrigWidth: width, imageOrigHeight: height } = node.options;
  const seen = known.get(node);
  if (seen?.url === url && seen?.size) return seen!.size!;
  if (seen?.url !== url && typeof Image !== "undefined") {
    const mine: { url: string; size?: Size } = { url }, picture = new Image();
    known.set(node, mine);
    picture.onload = () => {
      if (!picture.naturalWidth || !picture.naturalHeight) return;
      mine.size = { width: picture.naturalWidth, height: picture.naturalHeight };
      if (!gone(node) && Math.abs(mine.size.width / mine.size.height / ((width || 1) / (height || 1)) - 1) > 0.005) node.images?.fit();
    };
    picture.src = url;
  }
  return { width: Number(width) || 1, height: Number(height) || 1 };
}

/** Whether that is the picture's own size: a note that was never told one says its own width and height instead (Images.set). */
const sized = (node: any) => { pictureSize(node); return Boolean(known.get(node)?.size) && known.get(node)!.url === node.options.image; };

const previews = new WeakMap<object, ImageCrop>();
/** Draw a crop without storing it (the crop tool); undefined goes back to the stored one. */
export function preview(node: any, crop?: ImageCrop): void {
  if (crop) previews.set(node, crop);
  else previews.delete(node);
  node.images?.fit();
}

/** Lay a picture in its pattern's box as its crop says (Images.fit, after it has laid it out whole). */
export function drawPicture(node: any, image: any, box: [number, number]): void {
  const crop = previews.get(node) ?? field(node.options, "imageCrop");
  if (!image) return;
  node.opensCrop = () => opensCrop(node);
  if (!crop) return void image.attr("transform", null);
  const { transform, ...place } = placeOf(cropIn(crop, pictureSize(node), frameOf(node.options)), { width: box[0], height: box[1] });
  image.attr({ ...place, preserveAspectRatio: "none", transform: transform || null });
}

const isEmptySlot = (options: Options) => (options.slot === "picture" || options.slot === "logo") && !options.image && !options.svgContent;
const MARK = "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M15 9a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0";

/** The mark of a picture's place that is still empty: for whoever edits the slate, never in an export or for a viewer. */
function drawMark(node: any): void {
  const group: SVGGElement | undefined = node.svgGroup?.node, { options } = node;
  if (!group) return;
  let mark: Element | null = node._emptySlot ?? null;
  if (!isEmptySlot(options) || node.slate?.isReadOnly?.()) {
    mark?.remove();
    node._emptySlot = null;
    return;
  }
  if (!mark) {
    mark = node._emptySlot = document.createElementNS("http://www.w3.org/2000/svg", "path");
    for (const [name, value] of Object.entries({ d: MARK, "data-empty-slot": "", "data-export-never": "", "aria-hidden": "true", "pointer-events": "none", fill: "none", stroke: "#8b8f98", "stroke-width": "1.25", "stroke-linejoin": "round", opacity: "0.7" })) mark!.setAttribute(name, value);
    group.append(mark!);
  }
  const size = Math.min(options.width, options.height) * 0.3;
  mark!.setAttribute("transform", `translate(${(options.width - size) / 2} ${(options.height - size) / 2}) scale(${size / 24})`);
}

/** Draw a note again after its design `changed`, or for the first time as a design's (link.ts); an ordinary note is drawn already. */
export function redraw(node: any, changed?: boolean): void {
  const { options } = node;
  if (gone(node) || !node.svgGroup || !(changed || laysWords(options) || options.page || options.slot || options.imageCrop)) return;
  node.images?.fit();
  if (!node.textElement) return drawMark(node);
  // (its own size back, for one the design no longer lays out)
  node.applyTextStyle();
}

// ─── A person's hands on a picture ───────────────────────────────────

export const mayEdit = (node: any) => !gone(node) && !node.options.isLocked && writes(node.slate, node) && node.slate.options?.enabled !== false;
const isFrame = (options: Options) => Boolean((options.image && (options.pageId || options.imageCrop)) || options.slot === "picture" || options.slot === "logo") && !options.svgContent && !options.media;
const sessions = new WeakMap<object, CropSession | "opening">();

/** The crop in progress on a slate, for the host's own controls. events.onPictureCrop(session | null) says when it changes. */
export const cropSession = (slate: any): CropSession | null => {
  const session = sessions.get(slate);
  return session && session !== "opening" ? session : null;
};

/** Open the crop of a picture note. False when there is none to open here. */
export function openCrop(node: any): boolean {
  const { slate } = node;
  if (!node.options.image || !mayEdit(node)) return false;
  if (sessions.has(slate)) return true;
  sessions.set(slate, "opening");
  import("./cropTool").then(
    ({ startCrop }) => {
      if (!mayEdit(node)) return void sessions.delete(slate);
      const tell = (session: CropSession | null) => slate.options?.events?.onPictureCrop?.(session);
      const session = startCrop(node, () => {
        sessions.delete(slate);
        tell(null);
      });
      sessions.set(slate, session);
      tell(session);
    },
  ).catch((error) => {
    sessions.delete(slate);
    console.warn("DESIGN: the crop did not open", error);
  });
  return true;
}

/** A double-click or Enter on a picture of a design opens its crop (Node.handleDoubleClickEdit, Keyboard); words over a picture are edited as ever. */
export const opensCrop = (node: any): boolean => isFrame(node.options) && !`${node.options.text ?? ""}`.trim() && openCrop(node);

/** Change a note as this person's own step: drawn here, sent to the room and to a save, one undo. */
export function write(node: any, packages: any[]): void {
  const { slate } = node;
  slate.collab.invoke(packages);
  slate.collab.send(packages);
  // Kept by a press that goes on to do something else: a step of its own, not part of that (as with words, Slate.recordUndoFor).
  if (slate.undoRedo?.inGesture?.()) slate.undoRedo.forceSnapshot();
}
export const writeCrop = (node: any, crop: ImageCrop) => write(node, [told(node.id, { imageCrop: crop })]);

const isSolid = ({ opacity = 1, backgroundColor: color }: Options) => opacity > 0.3 && Boolean(color) && !/^(transparent|none)$/.test(color);

/** The topmost picture frame, filled or empty, under a place on the screen: where a picture let go there belongs. Words laid over a picture are looked through; a filled shape is not. */
export function pictureFrameAt(slate: any, client: { x: number; y: number }): any | null {
  const node = slate.hitTestNodes(slate.clientToWorld(client), slate.nodes.allNodes.filter(({ options }: any) => !options.hidden && !options.page && !options.set && (isFrame(options) || isSolid(options))));
  return node && isFrame(node.options) && mayEdit(node) ? node : null;
}

/** Put another picture in a frame. The frame, its shape and its place in the order stay; the picture fills it from its middle. */
export function swapPicture(slate: any, id: string, picture: { url: string; width: number; height: number; alt?: string }): boolean {
  const node = slate.nodes.one(id);
  if (!node || !mayEdit(node) || !(picture.width > 0 && picture.height > 0)) return false;
  const { url, width, height, alt = node.options.photo ? "" : undefined } = picture;
  write(node, [
    { type: "onNodeImageChanged", data: { id, img: url, w: width, h: height, ...(alt !== undefined && { alt }) } },
    told(id, { imageCrop: coverCrop(picture, frameOf(node.options)) }),
  ]);
  return true;
}
