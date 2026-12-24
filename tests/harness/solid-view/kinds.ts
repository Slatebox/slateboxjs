/** Every kind of note a slate can hold, side by side, for the tests of presenting: harness ?slate=kinds-<group>, and ?slate=kinds-many&n=300 for a slate of mixed ones. */
import { getShapeNames } from "../../../src/core/ShapeRegistry";
import { inkNote } from "../../../src/operations/ink";
import { parseMediaUrl, storeMedia } from "../../../src/operations/media";
import { prepareShape, storeCustomShape } from "../../../src/shapes";
import type { StoredSlate } from "../../../src/solid/types";
import { line, note, picture, slate } from "./slates";

/** The shape menu's paths, stored as the shape itself. */
const MENU: Record<string, string> = {
  "Line": "M2,12 L22,12",
  "Rectangle": "M3 3h18v18H3z",
  "Rounded Rectangle": "M7 4a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7z",
  "Circle": "M 3 12 a 9.4 9.4 90 1 1 18.8 0 a 9.4 9.4 90 1 1 -18.8 0",
  "Star": "M16.985 19.501l-.952-5.55 4.033-3.932-5.574-.81L12 4.16 9.508 9.21l-5.574.81 4.033 3.931-.952 5.551L12 16.881l4.985 2.62z",
  "Trapeze": "M6.649 3.98l-3.2 15.99H20.56l-3.2-15.99H6.65z",
  "Triangle": "M12 4.922L4.197 19h15.606L12 4.922z",
  "Rhombus": "M12 2.617L2.617 12 12 21.383 21.383 12 12 2.617z",
  "Pentagon": "M11.976 3.28l-8.791 7.052L6.7 20h10.6l3.515-9.666-8.84-7.053",
  "Parallelogram": "M6.463 5L2.544 19h14.993l3.919-14H6.463z",
  "Octagon": " M15.172 4H8.828L4 8.828v6.344L8.828 20h6.344L20 15.172V8.828L15.172 4z",
  "Hexagon": "M16.817 4H7.183l-4.4 8 4.4 8h9.634l4.4-8-4.4-8",
  "Cross": "M15 4H9v5H4v6h5v5h6v-5h5V9h-5V4z",
  "Cloud": "M11.358 4.095c-.592 0-1.157.344-1.512.945L8.96 6.543l-1.638-.6a.783.783 0 0 0-.272-.048c-.521 0-1.021.546-1.021 1.305 0 .064.003.127.01.19l.236 2.033-2.028.282c-.616.086-1.152.744-1.152 1.595 0 .666.333 1.233.798 1.48l1.594.842-.595 1.701a2.65 2.65 0 0 0-.147.877c0 1.312.91 2.305 1.938 2.305.286 0 .56-.073.816-.216l1.81-1.013 1.03 1.8c.304.529.79.829 1.294.829.466 0 .913-.254 1.221-.712l1.196-1.782 1.752 1.238c.24.17.505.256.781.256.826 0 1.572-.814 1.572-1.905l-.001-.061-.037-1.429 1.315-.556c.857-.362 1.473-1.325 1.473-2.454 0-1.218-.717-2.234-1.661-2.523l-1.673-.51.204-1.737c.009-.075.013-.152.013-.23 0-.925-.623-1.605-1.296-1.605-.198 0-.387.055-.564.163l-1.96 1.2-1.014-2.063c-.34-.691-.952-1.1-1.596-1.1z",
  "Speech": "M 18.4761 5 H 7.102 C 5.3888 5 4 6.3888 4 8.102 V 13.5307 c 0 1.7132 1.3888 3.102 3.102 3.102 H 13.8297 l 2.803 4.2412 l 0.9018 -4.2412 h 0.9418 c 1.7132 0 3.102 -1.3888 3.102 -3.102 V 8.102 C 21.5781 6.3888 20.1893 5 18.4761 5 z",
  "Right Arrow": "M13 4.828V8H4v8h9v3.172L21.172 12 13 4.828z",
  "Right & Left Arrow": "M22.586 12L15 4.414V9H9V4.414L1.414 12 9 19.586V15h6v4.586L22.586 12z",
  "Left Arrow": "M11 4.828V8h9v8h-9v3.172L2.828 12 11 4.828z",
  "Sticky Note": "M5 4.5h12l5 5v7a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3z M17 4.5v3a2 2 0 0 0 2 2h3"
};
/** The outlines of the architecture views. */
const OUTLINES: Record<string, string> = {
  "cylinder": "M0 14A50 14 0 0 1 100 14V86A50 14 0 0 1 0 86ZM0 14A50 14 0 0 1 100 14A50 14 0 0 1 0 14Z",
  "disk": "M0 12A50 12 0 0 1 100 12V48A50 12 0 0 1 0 48ZM0 12A50 12 0 0 1 100 12A50 12 0 0 1 0 12Z",
  "bucket": "M0 10A50 10 0 0 1 100 10L86 90A36 10 0 0 1 14 90ZM0 10A50 10 0 0 1 100 10A50 10 0 0 1 0 10Z",
  "pipe": "M10 0H90A10 20 0 0 1 90 40H10A10 20 0 0 1 10 0ZM90 0A10 20 0 0 1 90 40A10 20 0 0 1 90 0Z",
  "cloud": "M18 84H82A18 18 0 0 0 88 49A24 24 0 0 0 58 22A26 26 0 0 0 16 42A21 21 0 0 0 18 84Z",
  "gateway": "M0 16H74V0L100 50L74 100V84H0Z",
  "oval": "M50 0A50 30 0 1 1 50 60A50 30 0 1 1 50 0Z",
  "octagon": "M29.3 0H70.7L100 29.3V70.7L70.7 100H29.3L0 70.7V29.3Z",
  "pentagon": "M50 0L97.6 34.5L79.4 90.5H20.6L2.4 34.5Z",
  "hexagon": "M25 0H75L100 43.3L75 86.6H25L0 43.3Z",
  "window": "M0 0H100V80H0ZM0 0H100V16H0Z",
  "rack": "M0 0H100V90H0ZM0 0H100V30H0ZM0 60H100V90H0Z",
  "folded": "M0 0H78L100 22V100H0ZM78 0V22H100Z",
  "card": "M0 0H100V64H0ZM0 12H100V24H0Z",
  "shield": "M50 0L100 14V50A60 60 0 0 1 50 100A60 60 0 0 1 0 50V14Z",
  "relay": "M0 50L18 6V26H82V6L100 50L82 94V74H18V94Z"
};

const HUES = [["#2f6fed", "#ffffff"], ["#12a594", "#ffffff"], ["#ffc53d", "#33260a"], ["#f2715a", "#ffffff"], ["#7c5cf0", "#ffffff"], ["#8fd3f4", "#182033"], ["#f7b7d2", "#3b1230"]];
type Made = { label: string; options: Record<string, any>; w: number; h: number; extra?: (x: number, y: number, id: string) => any[]; lines?: (id: string, x: number, y: number) => any[] };
const as = (label: string, options: Record<string, any>, w = 200, h = 150): Made => ({ label, options: { text: "Words", ...options }, w, h });
const path = (label: string, d: string, more: Record<string, any> = {}, w = 180, h = 150): Made => {
  const options: Record<string, any> = { text: "" }, made: any = prepareShape({ name: label, d, fillRule: more.fillRule ?? "nonzero" });
  if (made.ok) storeCustomShape(options as any, made.shape); else Object.assign(options, { shape: "custom", vectorPath: d });
  return as(label, { ...options, ...more }, w, h);
};
const art = (label: string, inner: string, w = 200, h = 150): Made => {
  const markup = inner.startsWith("<svg") ? inner : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 75">${inner}</svg>`, viewBox = /viewBox="([^"]+)"/.exec(markup)![1].split(/[ ,]+/).map(Number);
  return as(label, { text: "", svgContent: markup, artwork: { v: 1, viewBox, fit: "meet", align: "xMidYMid", tokens: {} }, shape: "rectangle", vectorPath: "rectangle", backgroundColor: "transparent" }, w, h);
};
const DEFS = '<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#8fd3f4"/><stop offset="1" stop-color="#2f6fed"/></linearGradient><clipPath id="c"><circle cx="50" cy="37" r="32"/></clipPath><mask id="m"><rect width="100" height="75" fill="white"/><circle cx="50" cy="37" r="16" fill="black"/></mask><filter id="b"><feGaussianBlur stdDeviation="2"/></filter><pattern id="p" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="3" fill="#f2715a"/></pattern></defs>';
const gear = (() => { let d = ""; for (let i = 0; i < 12; i++) for (const [k, r] of [[0, 38], [0.22, 50], [0.5, 50], [0.72, 38]]) { const a = ((i + k) / 12) * 2 * Math.PI; d += `${d ? "L" : "M"}${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`; } return `${d}ZM65 50A15 15 0 1 0 35 50A15 15 0 1 0 65 50Z`; })();
const photo = { image: picture, imageOrigWidth: 320, imageOrigHeight: 200, imageFit: "cover", text: "", shape: "rectangle", vectorPath: "rectangle" };
const joined = (label: string, more: Record<string, any>): Made => ({
  ...as(label, { text: "From" }, 90, 60),
  extra: (x, y, id) => [note(`${id}-to`, x + 150, y + 90, 90, 60, { text: "To", backgroundColor: "#12a594", fontColor: "#ffffff" })],
  lines: (id, x, y) => [line(id, `${id}-to`, { lineWidth: 4, ...more, ...(more.targetPoint && { targetPoint: { x: x + more.targetPoint.x, y: y + more.targetPoint.y } }) })],
});

export const GROUPS: Record<string, () => Made[]> = {
  registry: () => getShapeNames().map((shape) => as(shape, { shape, vectorPath: shape }, /circle|star|diamond|octagon|sticky/.test(shape) ? 150 : 200)),
  menu: () => Object.entries(MENU).map(([name, d]) => as(name, { shape: d, vectorPath: d }, /circle|star|rhombus|cross|octagon/i.test(name) ? 150 : 200, name === "Line" ? 40 : 150)),
  outlines: () => Object.entries(OUTLINES).map(([name, d]) => path(name, d, { text: "Words", borderWidth: 3, borderColor: "#1f3b2d" }, 190)),
  paths: () => [
    path("gear", gear, {}, 150), path("ring", "M50 0A50 50 0 1 1 50 100A50 50 0 1 1 50 0ZM50 25A25 25 0 1 1 50 75A25 25 0 1 1 50 25Z", { fillRule: "evenodd" }, 150), path("several parts", "M0 0H28V60H0ZM36 20H64V60H36ZM72 35H100V60H72Z"),
    path("heart", "M50 90C20 65 0 48 0 27A25 25 0 0 1 50 18A25 25 0 0 1 100 27C100 48 80 65 50 90Z"), path("bolt", "M60 0L10 58H45L35 100L90 38H54Z", {}, 120), path("map pin", "M50 100C50 100 85 60 85 35A35 35 0 1 0 15 35C15 60 50 100 50 100ZM50 22A13 13 0 1 1 50 48A13 13 0 1 1 50 22Z", { fillRule: "evenodd" }, 110),
    as("open ends", { shape: "M0 60L30 0L60 45L100 10", vectorPath: "M0 60L30 0L60 45L100 10", text: "", borderWidth: 3, borderColor: "#182033" }), as("crosses itself", { shape: "custom", vectorPath: "M50 0L79 90L2 35H98L21 90Z", fillRule: "nonzero", text: "" }, 150), as("crosses itself, even-odd", { shape: "custom", vectorPath: "M50 0L79 90L2 35H98L21 90Z", fillRule: "evenodd", text: "" }, 150),
    as("a line with no area", { shape: "M2,12 L22,12", vectorPath: "M2,12 L22,12", text: "", borderWidth: 4, borderColor: "#e5484d" }, 200, 40), as("no path at all", { shape: "custom", vectorPath: "not a path", text: "" }), as("no such shape", { shape: "no-such-shape", vectorPath: "no-such-shape" }),
  ],
  drawings: () => [
    art("fills", '<rect width="100" height="75" rx="6" fill="#dbeafe"/><circle cx="72" cy="22" r="11" fill="#ffc53d"/><path d="M8 66L38 26L58 50L70 38L92 66Z" fill="#12a594"/>'), art("gradient", `${DEFS}<rect width="100" height="75" fill="url(#g)"/><path d="M0 75V56L30 36L60 60L80 48L100 62V75Z" fill="#1f3b63"/>`),
    art("strokes", '<g fill="none" stroke="#2f6fed" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M10 62V28L50 8L90 28V62Z"/><path d="M40 62V42H60V62"/><circle cx="50" cy="28" r="6"/></g>'), art("fills with strokes", '<g stroke="#182033" stroke-width="2.5"><path d="M10 62V28L50 8L90 28V62Z" fill="#ffd97a"/><path d="M40 62V42H60V62Z" fill="#f2715a"/></g>'),
    art("clip", `${DEFS}<g clip-path="url(#c)"><rect width="100" height="75" fill="#8fd3f4"/><path d="M0 75L40 30L100 75Z" fill="#12a594"/></g>`), art("mask", `${DEFS}<rect x="8" y="6" width="84" height="62" rx="8" fill="#f2715a" mask="url(#m)"/>`), art("blur", `${DEFS}<circle cx="50" cy="40" r="20" fill="#0b1220" opacity=".4" filter="url(#b)"/><circle cx="50" cy="34" r="18" fill="#e5484d"/>`),
    art("pattern", `${DEFS}<rect x="6" y="6" width="88" height="63" rx="6" fill="url(#p)" stroke="#182033"/>`), art("see-through", '<circle cx="38" cy="36" r="26" fill="#e5484d" opacity=".6"/><circle cx="62" cy="36" r="26" fill="#2f6fed" opacity=".6"/>'), art("words in it", '<rect width="100" height="75" rx="8" fill="#182033"/><text x="50" y="45" font-size="22" text-anchor="middle" fill="#fff" font-family="Arial">SALE</text>'),
    art("nothing in it", '<g/>'), art("what the canvas refuses", '<rect width="100" height="75" fill="#2f6fed"/><script>1</script>'),
  ],
  pictures: () => [as("cover", photo), as("contain", { ...photo, imageFit: "contain", backgroundColor: "#182033" }, 150), as("in a circle", { ...photo, shape: "circle", vectorPath: "circle" }, 150), as("solid", { ...photo, solidKind: "add" }), as("border", { ...photo, borderWidth: 8, borderColor: "#ffffff" }), (() => { const film = as("film", { ...photo }, 220, 124); storeMedia(film.options as any, { ...(parseMediaUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ") as any), title: "A film" }); film.options.image = picture; return film; })()],
  looks: () => [
    as("border", { borderWidth: 6, borderColor: "#2f6fed", backgroundColor: "#ffffff", fontColor: "#182033" }), as("dashed border", { borderWidth: 4, borderStyle: "dashed", borderColor: "#e5484d", backgroundColor: "#fff5f5", fontColor: "#182033" }), as("no fill", { borderWidth: 4, borderColor: "#e5484d", backgroundColor: "transparent", fontColor: "#e5484d" }), as("words only", { backgroundColor: "transparent", fontColor: "#7c5cf0", fontSize: 40, fontWeight: "bold" }),
    as("half there", { opacity: 0.5 }), as("gradient", { fillGradient: { type: "linear", angle: 45, stops: [{ offset: 0, color: "#7c5cf0" }, { offset: 1, color: "#f2715a" }] }, fontColor: "#ffffff" }), as("glow", { glow: { color: "#22d3ee", radius: 24, opacity: 0.9 } }), as("raised", { elevation: "e4", backgroundColor: "#ffffff", fontColor: "#182033" }),
    as("turned", { rotate: { rotationAngle: 20 } }), as("turned drum", { rotate: { rotationAngle: 30 }, shape: "ellipse", vectorPath: "ellipse" }), as("very small", { fontSize: 9, text: "Hi" }, 40, 26),
    (() => { const k = inkNote({ tool: "pen", color: "#e5484d", size: 7, points: Array.from({ length: 50 }, (_, i) => [i * 4, 60 + Math.sin(i / 4) * 40, 0.5]) } as any); const { x: _x, y: _y, xPos: _xPos, yPos: _yPos, ...options } = k.options; return { ...as("pen", { ...options, text: "" }), w: k.width, h: k.height }; })(),
  ],
  lines: () => ["straight", "curved", "orthogonal"].map((lineType) => joined(lineType, { lineType })).concat([joined("dashed", { lineDash: "dashed" }), joined("dotted", { lineDash: "dotted" }), joined("free end", { targetPoint: { x: 120, y: 120 } }), joined("both ends", { showParentArrow: true }), joined("see-through", { lineOpacity: 0.35, lineWidth: 8 }), joined("with words", { label: "asks for" })]),
  made: () => [
    { ...as("chart", { text: "150", textYAlign: "top", shape: "rectangle", vectorPath: "rectangle" }, 44, 150), extra: (x, y, id) => [96, 76, 120].map((v, i) => note(`${id}-${i}`, x + 58 * (i + 1), y + 150 - v, 44, v, { text: String(v), textYAlign: "top", fontSize: 14, backgroundColor: HUES[i + 1][0], fontColor: HUES[i + 1][1], shape: "rectangle", vectorPath: "rectangle" })) },
    { ...path("drum with an icon", OUTLINES.cylinder, { text: "Orders", textYAlign: "bottom" }, 170), extra: (x, y, id) => [note(`${id}-icon`, x + 65, y + 58, 40, 40, { ...path("", OUTLINES.shield).options, backgroundColor: "#ffffff" })] },
    { ...as("frame", { text: "", backgroundColor: "#e6ecfa" }, 220, 150), extra: (x, y, id) => [note(`${id}-a`, x + 15, y + 45, 80, 60, { text: "One" }), note(`${id}-b`, x + 125, y + 45, 80, 60, { text: "Two", backgroundColor: "#12a594" })] },
  ],
  /** What a note says on its other side: words both ways, turned, see-through, on a bent wall, standing, in frames and a table, with nothing under them, on a line; and a drawing with letters in it, on a shape that can be turned over. */
  backs: () => [
    as("words", { text: "Read me\nboth sides" }), as("top left", { text: "Top left", textXAlign: "left", textYAlign: "top" }), as("Hebrew", { text: "\u05e9\u05dc\u05d5\u05dd \u05e2\u05d5\u05dc\u05dd" }), as("Arabic", { text: "\u0645\u0631\u062d\u0628\u0627 123" }), as("turned", { text: "Turned 30", rotate: { rotationAngle: 30 } }), as("turned over", { text: "On its head", rotate: { rotationAngle: 180 } }),
    as("half there", { text: "See-through", opacity: 0.5 }), path("drum", OUTLINES.cylinder, { text: "Orders", borderWidth: 3, borderColor: "#1f3b2d" }, 150), as("stands", { text: "Standing", solidForm: "panel stands" }), { ...as("photo", { ...photo, solidForm: "lies" }) }, as("photo stands", photo), as("triangle", { text: "Up", shape: "triangle", vectorPath: "triangle" }),
    { ...as("frame", { text: "Team one", textYAlign: "top", textXAlign: "left", backgroundColor: "#e6ecfa", fontColor: "#182033" }, 220, 150), extra: (x, y, id) => [note(`${id}-a`, x + 15, y + 55, 80, 60, { text: "One" }), note(`${id}-b`, x + 125, y + 55, 80, 60, { text: "Two", backgroundColor: "#12a594" })] },
    { ...as("table", { text: "", backgroundColor: "#ffffff", borderWidth: 2, borderColor: "#94a3b8" }, 210, 140), extra: (x, y, id) => ["Item", "Cost", "Oak", "$40", "Ash", "$25"].map((text, k) => note(`${id}-${k}`, x + 6 + (k % 2) * 100, y + 6 + Math.floor(k / 2) * 43, 98, 41, { text, shape: "rectangle", vectorPath: "rectangle", fontSize: 14, backgroundColor: k < 2 ? "#e2e8f0" : "#f8fafc", fontColor: "#182033" })) },
    as("words alone", { text: "Only words", backgroundColor: "transparent", fontColor: "#182033", fontSize: 30 }), joined("label", { label: "asks for", lineType: "straight" }), art("drawing", '<path d="M6 44C14 20 44 12 66 26L84 14L82 34L94 44L78 46C62 66 20 66 6 44Z" fill="#3f7fb5"/><circle cx="22" cy="38" r="3" fill="#0b1220"/>'),
    art("drawing with letters", '<rect x="2" y="12" width="96" height="51" rx="6" fill="#ffc53d"/><path d="M20 26H36V31H26V35H34V40H26V44H36V49H20ZM44 26H50L62 41V26H68V49H62L50 34V49H44Z" fill="#182033"/>'), as("border", { text: "Border", borderWidth: 6, borderColor: "#e5484d", backgroundColor: "#ffffff", fontColor: "#182033" }), as("diamond", { text: "Yes?", shape: "diamond", vectorPath: "diamond" }, 160),
  ],
  /** Fills and inks people put together; each can be read on its slate. */
  inks: () => [["#ffffff", "#182033"], ["#8b5e3c", "#000000"], ["#a47148", "#111111"], ["#12a594", "#0b1220"], ["#2e7d32", "#ffffff"], ["#66bb6a", "#000000"], ["#ffc53d", "#33260a"], ["#e5484d", "#ffffff"], ["#e5484d", "#000000"], ["#7c5cf0", "#ffffff"], ["#0b1220", "#ffffff"], ["#0b1220", "#8fd3f4"], ["#334155", "#e2e8f0"], ["#dbe4f0", "#2f4a7a"], ["#ff8a65", "#1b1b1b"]].map(([backgroundColor, fontColor], i) => as(`${backgroundColor} ${fontColor}`, { backgroundColor, fontColor, fontSize: 44, fontWeight: "bold", text: "HILL", ...(i % 3 === 1 && { shape: "ellipse", vectorPath: "ellipse" }) }, 220, 170)),
  forms: () => ["dome", "ball", "gem", "drum", "puff", "paper", "panel", "slab"].map((body) => as(body, { solidForm: body }, 170)).concat(["matte", "glossy", "glass", "metal", "glow"].map((of) => as(of, { solidForm: `dome ${of}`, shape: "ellipse", vectorPath: "ellipse" })), [as("stands", { solidForm: "stands" }), as("lies", { solidForm: "lies", shape: "ellipse", vectorPath: "ellipse" })]),
};
const CELL = { w: 320, h: 270 };

/** Notes as a file, an old client or a broken one may have left them: an outline, a drawing or a picture nothing can read. */
const badly = (label: string, d: unknown, more: Record<string, any> = {}): Made => ({ label, options: { shape: "custom", vectorPath: d, ...more }, w: 180, h: 130 });
const drawn = (label: string, svgContent: unknown, artwork: unknown = { v: 1, viewBox: [0, 0, 100, 100], fit: "meet", align: "xMidYMid", tokens: {} }): Made => ({ label, options: { backgroundColor: "transparent", svgContent, artwork }, w: 180, h: 130 });
const inSvg = (inner: string, box = "0 0 100 100") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${inner}</svg>`;
const BROKEN: Record<string, unknown> = {
  "not finite": "M0 0L1e999 5LNaN 4Z", "a letter it does not know": "M0 0L10 10X5 5Z", "never a number": "MNaN,NaNLNaN,NaNZ", "ends in words": "M0 0H100V100H0Z garbage", "halfway": "M0 0H50V50H0ZM60 60LNaN 70L80 90Z", "undefined": "Mundefined undefinedL10 10L0 10Z", "markup": "M<path/>", "two moves": "M0 0H100V100H0ZMM0 0", "signs": "M0 0L--5 5L5+-5Z",
  "a point": "M5 5", "no height": "M0 0L100 0L50 0Z", "half a curve": "M0 0C1 2", "beyond any size": "M0 0L1e300 5L4 1e300Z", "a number": 5, "an object": { d: "M0 0" }, "a list": ["M0 0"],
};
GROUPS.broken = () => [
  as("good", {}), as("good gradient", { fillGradient: { type: "linear", angle: 90, stops: [{ offset: 0, color: "#7c5cf0" }, { offset: 1, color: "#f2715a" }] } }),
  ...Object.entries(BROKEN).flatMap(([label, d]) => [badly(label, d), badly(`${label}, its border`, d, { backgroundColor: "transparent", borderWidth: 6, borderColor: "#182033", borderStyle: "dashed" }), badly(`${label}, a photo in it`, d, { image: picture, imageFit: "contain" }), badly(`${label}, turned`, d, { rotate: { rotationAngle: 20 }, text: "Words" })]),
  as("shape 7", { shape: 7, vectorPath: null }), as("no shape", { shape: {}, vectorPath: {} }), as("one the engine cannot even name", { shape: "custom", vectorPath: { toString: 5, valueOf: 5 } }),
  drawn("no drawing", "<svg"), drawn("half a character", inSvg('<path d="M0 0H90V90H0Z" fill="#f00" id="\ud800"/>'), null), drawn("a piece it cannot read", inSvg('<path d="M0 0LNaN 5L9 9Z" fill="#f00"/><path d="M10 10H90V90H10Z" fill="#00f"/>')), drawn("a line it cannot read", inSvg('<rect width="90" height="90" fill="#0f0"/><path d="M0 0L10 10X5 5" stroke="#f00" stroke-width="4" fill="none"/>')), drawn("odd points", inSvg('<polygon points="1 2 3" stroke="#f00" stroke-width="4" fill="#0f0"/><rect width="60" height="60" fill="#00f"/>')), drawn("not a drawing", 7), drawn("no box", inSvg('<rect width="60" height="60" fill="#00f"/>'), { viewBox: 5, tokens: 5 }),
  as("not a picture", { image: "data:image/png;base64,AAAA" }), as("a picture that is a word", { image: "data:text/plain,%zz", imageFit: "contain" }), as("a picture that is an object", { image: { url: "x" } }),
  as("a radius below nothing", { fillGradient: { type: "radial", radius: -1, stops: [{ offset: 0, color: "#f00000" }, { offset: 1, color: "#00f000" }] } }), as("stops that are none", { fillGradient: { stops: "ab" } }), as("stops of nothing", { fillGradient: { stops: [null, null] } }), as("a shadow of no name", { elevation: "constructor", borderWidth: 4, borderStyle: "dashed" }), as("nowhere", { xPos: "left", yPos: null }), as("a box of words", { width: "wide", height: "high" }),
  as("good last", { shape: "ellipse", vectorPath: "ellipse" }),
];

/** A group as one slate, with the box of each kind. */
export function kinds(group: string, dark = false): StoredSlate & { boxes: Array<{ id: string; label: string; x: number; y: number; width: number; height: number }> } {
  const made = GROUPS[group](), across = Math.ceil(Math.sqrt(made.length * 1.4)), nodes: any[] = [], boxes: any[] = [];
  made.forEach(({ label, options, w, h, extra, lines }, i) => {
    const x = (i % across) * CELL.w, y = Math.floor(i / across) * CELL.h, id = `k${i}`, [fill, ink] = HUES[i % HUES.length];
    nodes.push(note(id, x, y, w, h, { backgroundColor: fill, fontColor: ink, fontSize: 18, ...options, lines: lines?.(id, x, y) ?? [] }), ...(extra?.(x, y, id) ?? []));
    boxes.push({ id, label, x: x - 30, y: y - 30, width: (extra ? 240 : w) + 60, height: (extra ? 150 : h) + 60 });
  });
  return Object.assign(slate(nodes, { containerStyle: { backgroundColor: dark ? "#141a28" : "#f7f8fb" } }), { boxes });
}

/** `count` notes of twelve kinds, over and over, with a line from each to the next in its row. */
export function manyKinds(count: number, dark = false): StoredSlate {
  const { drawings, paths, pictures } = { drawings: GROUPS.drawings(), paths: GROUPS.paths(), pictures: GROUPS.pictures() };
  const twelve: Made[] = [as("card", {}), as("ellipse", { shape: "ellipse", vectorPath: "ellipse" }), path("cylinder", OUTLINES.cylinder, { text: "Orders" }), paths[0], as("diamond", { shape: "diamond", vectorPath: "diamond" }, 150), path("cloud", OUTLINES.cloud, { text: "Outside" }), pictures[0], drawings[0], as("star", { shape: "star", vectorPath: "star" }, 150), path("hexagon", OUTLINES.hexagon, { text: "Gateway" }), drawings[3], as("words", { backgroundColor: "transparent", fontColor: dark ? "#e6ebf6" : "#182033", fontSize: 26 })];
  const across = Math.ceil(Math.sqrt(count * 1.4));
  return slate(Array.from({ length: count }, (_, i) => {
    const { options, w, h } = twelve[(i + Math.floor(i / across) * 5) % 12], [fill, ink] = HUES[i % HUES.length], id = `m${i}`;
    return note(id, (i % across) * CELL.w, Math.floor(i / across) * CELL.h, w, h, { backgroundColor: fill, fontColor: ink, fontSize: 18, ...options, lines: i % across < across - 1 && i + 1 < count ? [line(id, `m${i + 1}`, { lineType: "straight", lineWidth: 3 })] : [] });
  }), { containerStyle: { backgroundColor: dark ? "#141a28" : "#f7f8fb" } });
}
