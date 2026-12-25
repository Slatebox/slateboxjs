/** Slates of notes that stand as cylinders and boxes, as they are drawn (standing.ts), beside others that do not: ?slate=standing-owner, cloudMap, carried, arch, lids, chosen, bracket, crowd (&n=1000). */
import { prepareShape, storeCustomShape } from "../../../src/shapes";
import type { StoredSlate } from "../../../src/solid/types";
import { line, note, slate } from "./slates";
const O: Record<string, string> = {
  cylinder: "M0 14A50 14 0 0 1 100 14V86A50 14 0 0 1 0 86ZM0 14A50 14 0 0 1 100 14A50 14 0 0 1 0 14Z", disk: "M0 12A50 12 0 0 1 100 12V48A50 12 0 0 1 0 48ZM0 12A50 12 0 0 1 100 12A50 12 0 0 1 0 12Z",
  bucket: "M0 10A50 10 0 0 1 100 10L86 90A36 10 0 0 1 14 90ZM0 10A50 10 0 0 1 100 10A50 10 0 0 1 0 10Z", pipe: "M10 0H90A10 20 0 0 1 90 40H10A10 20 0 0 1 10 0ZM90 0A10 20 0 0 1 90 40A10 20 0 0 1 90 0Z",
  cloud: "M18 84H82A18 18 0 0 0 88 49A24 24 0 0 0 58 22A26 26 0 0 0 16 42A21 21 0 0 0 18 84Z", gateway: "M0 16H74V0L100 50L74 100V84H0Z", octagon: "M29.3 0H70.7L100 29.3V70.7L70.7 100H29.3L0 70.7V29.3Z", pentagon: "M50 0L97.6 34.5L79.4 90.5H20.6L2.4 34.5Z", hexagon: "M25 0H75L100 43.3L75 86.6H25L0 43.3Z",
  node: "M0 20L80 20L80 100L0 100ZM0 20L20 0L100 0L80 20ZM80 20L100 0L100 80L80 100Z", oval: "M50 0A50 30 0 1 1 50 60A50 30 0 1 1 50 0Z",
  star: "M16.985 19.501l-.952-5.55 4.033-3.932-5.574-.81L12 4.16 9.508 9.21l-5.574.81 4.033 3.931-.952 5.551L12 16.881l4.985 2.62z", triangle: "M12 4.922L4.197 19h15.606L12 4.922z", diamond: "M12 2.617L2.617 12 12 21.383 21.383 12 12 2.617z", circle: "M50 0A50 50 0 1 1 50 100A50 50 0 1 1 50 0Z",
};
const own = (d: string, name: string) => { const o: any = {}, made: any = prepareShape({ name, d, fillRule: "nonzero" }); storeCustomShape(o, made.shape); return o; };
const put = (id: string, x: number, y: number, w: number, h: number, shape: string, text: string, fill: string, ink: string, more: Record<string, any> = {}) => note(id, x, y, w, h, { ...(O[shape] ? own(O[shape], shape) : shape ? { shape, vectorPath: shape } : {}), text, backgroundColor: fill, fontColor: ink, fontSize: 16, ...more });
const paper = { containerStyle: { backgroundColor: "#ffffff" } };

/** What the owner drew: a note, a line, a cylinder with a white border. */
export const owner = (): StoredSlate => slate([
  note("a", 100, 60, 146, 93, { text: "asdf", backgroundColor: "#f8f0a8", fontColor: "#222222", fontSize: 18, lines: [line("a", "db", { lineType: "straight", lineWidth: 3, lineColor: "#666666" })] }),
  put("db", 335, 119, 93.5, 120.5, "cylinder", "", "#2c4a3b", "#ffffff", { borderWidth: 1, borderColor: "#ffffff" }),
], paper);

/** A system drawn with the Cloud architecture shapes, joined. */
export const cloudMap = (): StoredSlate => slate([
  put("users", 60, 60, 150, 110, "oval", "Users", "#f1f5f9", "#334155", { borderWidth: 2, borderColor: "#475569", lines: [line("users", "cdn")] }),
  put("cdn", 330, 55, 180, 120, "cloud", "CDN", "#ede9fe", "#4c1d95", { borderWidth: 2, borderColor: "#7c3aed", lines: [line("cdn", "gate")] }),
  put("gate", 630, 60, 190, 110, "gateway", "Gateway", "#ede9fe", "#4c1d95", { borderWidth: 2, borderColor: "#7c3aed", lines: [line("gate", "svc"), line("gate", "fn")] }),
  put("svc", 330, 260, 170, 110, "roundedrectangle", "Service", "#dbeafe", "#1e3a8a", { borderWidth: 2, borderColor: "#2563eb", lines: [line("svc", "db"), line("svc", "cache"), line("svc", "stream")] }),
  put("fn", 640, 250, 170, 130, "pentagon", "Function", "#e0f2fe", "#075985", { borderWidth: 2, borderColor: "#0369a1", lines: [line("fn", "stream")] }),
  put("db", 60, 460, 170, 130, "cylinder", "Orders", "#dcfce7", "#14532d", { borderWidth: 2, borderColor: "#16a34a" }),
  put("cache", 320, 470, 190, 110, "disk", "Cache", "#ccfbf1", "#134e4a", { borderWidth: 2, borderColor: "#0d9488" }),
  put("stream", 600, 470, 220, 100, "pipe", "Stream", "#ffedd5", "#7c2d12", { borderWidth: 2, borderColor: "#c2410c", lines: [line("stream", "files")] }),
  put("files", 930, 455, 180, 130, "bucket", "Files", "#f5ede3", "#5b3a1e", { borderWidth: 2, borderColor: "#8b5e34" }),
  put("node", 930, 240, 140, 140, "node", "", "#e2e8f0", "#1e293b", { borderWidth: 2, borderColor: "#475569" }),
], paper);

/** A cylinder with a note on its front, beside another. */
export const carried = (): StoredSlate => slate([
  note("web", 60, 90, 180, 110, { text: "Web", backgroundColor: "#dbeafe" }), put("db", 400, 60, 170, 220, "cylinder", "", "#dcfce7", "#14532d", { borderWidth: 2, borderColor: "#16a34a" }), note("dot", 455, 140, 60, 60, { shape: "ellipse", vectorPath: "ellipse", text: "", backgroundColor: "#f87171" }),
], paper);

/** What a person can choose: a body on any outline, or none. */
export const chosen = (): StoredSlate => slate([
  put("round", 60, 60, 130, 130, "circle", "Round", "#12a594", "#ffffff", { solidForm: "cylinder" }), put("disc", 260, 60, 130, 130, "circle", "Disc", "#8fd3f4", "#182033"), put("square", 460, 60, 130, 130, "rectangle", "Box", "#94a3b8", "#0f172a", { solidForm: "box" }), put("sheet", 660, 60, 130, 130, "rectangle", "Sheet", "#cbd5e1", "#0f172a"),
  put("flat", 60, 260, 130, 170, "cylinder", "Flat", "#ffc53d", "#33260a", { solidForm: "slab" }), put("silo", 260, 240, 90, 200, "cylinder", "Silo", "#334155", "#ffffff"), put("post", 460, 260, 200, 160, "diamond", "Post", "#f2915a", "#ffffff", { solidForm: "cylinder", solidThickness: 60 }), put("crate", 760, 260, 160, 140, "node", "Crate", "#e2e8f0", "#1e293b", { borderWidth: 2, borderColor: "#475569" }),
], paper);

const ICONS: Record<string, string[]> = {"database": ["M50 0C22.4 0 0 3.2 0 7.2L0 29.1C0 33 22.4 36.3 50 36.3C77.6 36.3 100 33 100 29.1L100 7.2C100 3.2 77.6 0 50 0ZM50 46.2C22.4 46.2 0 43 0 39.1L0 61C0 64.9 22.4 68.1 50 68.1C77.6 68.1 100 64.9 100 61L100 39.1C100 43 77.6 46.2 50 46.2ZM50 78.1C22.4 78.1 0 74.9 0 70.9L0 92.8C0 96.8 22.4 100 50 100C77.6 100 100 96.8 100 92.8L100 70.9C100 74.9 77.6 78.1 50 78.1Z", "nonzero", "1"], "bucket": ["M4.2 57.2L14.2 97.1A4.1 4.1 0 0 0 18.3 100L59.6 100A4.1 4.1 0 0 0 63.7 97.2L74.8 56.3L4 56.3ZM74.8 43.8L4 43.8A4.2 4.2 0 0 0 4 52.1L74.8 52.1A4.2 4.2 0 1 0 74.8 43.8ZM8.1 39.6C10.4 39.6 12.3 37.7 12.3 35.4A27.1 27.1 0 1 1 66.5 35.4A4.2 4.2 0 0 0 74.8 35.4A35.4 35.4 0 1 0 4 35.4C4 37.7 5.8 39.6 8.1 39.6Z", "nonzero", "0.79"], "globe": ["M80 45L100 45A52.2 52.2 0 0 0 60 0A76.3 76.3 0 0 1 80 45ZM20 45L0 45A52.2 52.2 0 0 1 40 0A76.3 76.3 0 0 0 20 45ZM50.2 0C50.2 0 35 0 35 45L65 45C65 0 50.2 0 50.2 0ZM20 55L0 55A52.2 52.2 0 0 0 40 100A76.3 76.3 0 0 1 20 55ZM80 55L100 55A52.2 52.2 0 0 1 60 100A76.6 76.6 0 0 0 80 55ZM50 100C50 100 65 100 65 55L35 55C35 100 50 100 50 100Z", "nonzero", "1"], "speed": ["M50 60A10 10 0 0 1 50 40.1A10 10 0 0 1 50 60ZM50 46A4 4 0 1 0 50 54.1A4 4 0 0 0 50 46ZM83.4 86L16.5 86C15.7 86 15 85.7 14.4 85.1A49.7 49.7 0 0 1 0 50C0 22.4 22.4 0 50 0C77.6 0 100 22.4 100 50C100 63.2 94.9 75.7 85.6 85.1A3 3 0 0 1 83.4 86ZM17.8 80.1L82.2 80.1A43.8 43.8 0 0 0 94 50A44.1 44.1 0 0 0 50 6A44.1 44.1 0 0 0 5.9 50A43.8 43.8 0 0 0 17.8 80.1ZM28.6 70.8A3 3 0 0 1 26.3 69.7A30.7 30.7 0 0 1 19.2 50A30.8 30.8 0 0 1 61.1 21.3A3 3 0 1 1 58.9 26.9A24.9 24.9 0 0 0 30.9 65.9A3 3 0 0 1 28.6 70.8ZM71.4 70.8Q70.3 70.8 69.5 70.1A3 3 0 0 1 69.1 65.9A24.9 24.9 0 0 0 73.2 41C72.6 39.5 73.3 37.8 74.9 37.2A3 3 0 0 1 78.7 38.9A30.8 30.8 0 0 1 73.7 69.7C73.1 70.4 72.2 70.7 71.4 70.7ZM55 48A3 3 0 0 1 52.9 42.9L71.1 24.7A3 3 0 1 1 75.4 28.9L57.1 47.1C56.5 47.7 55.8 48 55 48Z", "nonzero", "1.162"], "server": ["M95 50L5 50A5 5 0 0 0 0 55L0 85C0 87.8 2.2 90 5 90L95 90C97.8 90 100 87.8 100 85L100 55C100 52.2 97.8 50 95 50ZM29.6 71.9Q29.2 72.8 28.6 73.5C27.6 74.5 26.3 75 25 75A4.9 4.9 0 0 1 20 70C20 68.7 20.6 67.4 21.4 66.5A5.2 5.2 0 0 1 28.6 66.5C29.5 67.4 30 68.7 30 70A4.8 4.8 0 0 1 29.6 71.9ZM95 0L5 0A5 5 0 0 0 0 5L0 35C0 37.8 2.2 40 5 40L95 40C97.8 40 100 37.8 100 35L100 5C100 2.2 97.8 0 95 0ZM29.6 21.9Q29.2 22.8 28.6 23.6A5 5 0 0 1 25 25A5 5 0 0 1 20 20C20 18.7 20.6 17.4 21.4 16.5A5.2 5.2 0 0 1 28.6 16.5C29.5 17.4 30 18.7 30 20Q30 21 29.6 21.9Z", "nonzero", "1.111"], "users": ["M70.1 40.7A33.2 33.2 0 0 0 53.8 44.8C60.2 50.2 62.9 56.6 63.3 57L63.8 57.9L63.8 67.9L100 67.9L100 58.8C99.5 58.8 92.3 40.7 70.1 40.7ZM86 15.8A15.8 15.8 0 1 1 54.3 15.8A15.8 15.8 0 0 1 86 15.8ZM13.6 15.8C13.6 7.2 20.8 0 29.4 0C38 0 45.2 7.2 45.2 15.8C45.2 24.4 38 31.7 29.4 31.7A16 16 0 0 1 13.6 15.8ZM29.4 40.7A31.5 31.5 0 0 0 0 58.8L0 67.9L58.8 67.9L58.8 58.8C58.8 58.8 51.6 40.7 29.4 40.7Z", "nonzero", "1.473"]};
/** As agents draw an architecture: parts in a frame, each with its icon over its words. */
export const arch = (): StoredSlate => {
  const part = (id: string, x: number, y: number, w: number, h: number, shape: string, text: string, fill: string, ink: string, icon: string, lines: any[] = []) => {
    const [d, fillRule, aspect] = ICONS[icon], o: any = {}, made: any = prepareShape({ name: icon, d, fillRule } as any), tall = 34, wide = tall * Number(aspect); storeCustomShape(o, made.shape);
    return [put(id, x, y, w, h, shape, text, fill, "#0f172a", { borderWidth: 2, borderColor: ink, groupId: id, textOffset: { x: 0, y: 20 }, lines }), note(`${id}-icon`, x + w / 2 - wide / 2, y + h * 0.4 - tall / 2, wide, tall, { ...o, text: "", backgroundColor: ink, groupId: id })];
  };
  return slate([
    note("frame", 40, 40, 960, 420, { text: "Data", backgroundColor: "#e6edfb", fontSize: 17, fontColor: "#3a4661", textXAlign: "left", textYAlign: "top" }),
    ...part("svc", 90, 100, 170, 110, "roundedrectangle", "Accounts", "#dbeafe", "#2563eb", "server", [line("svc", "pg"), line("svc", "redis")]), ...part("cdn", 700, 90, 180, 120, "cloud", "CDN", "#ede9fe", "#7c3aed", "globe", [line("cdn", "s3")]),
    ...part("pg", 90, 290, 170, 130, "cylinder", "Orders", "#dcfce7", "#16a34a", "database"), ...part("redis", 400, 300, 190, 110, "disk", "Sessions", "#ccfbf1", "#0d9488", "speed"), ...part("s3", 700, 290, 180, 130, "bucket", "Uploads", "#f5ede3", "#8b5e34", "bucket"),
  ], paper);
};
/** Cylinders with an icon and names of every length, words beside an icon, with nothing and with a real note on the lid; and three notes to bring onto one. */
export const lids = (): StoredSlate => {
  const db = (id: string, x: number, y: number, w: number, h: number, text: string, icon?: [number, number], more: Record<string, any> = {}) => {
    const [d, fillRule] = ICONS.database, o: any = {}, made: any = prepareShape({ name: "database", d, fillRule } as any); storeCustomShape(o, made.shape);
    return [put(id, x, y, w, h, "cylinder", text, "#dcfce7", "#0f172a", { fontSize: 20, borderWidth: 2, borderColor: "#16a34a", ...(icon && { groupId: id }), ...more }), ...(icon ? [note(`${id}-icon`, x + icon[0], y + icon[1], 40, 40, { ...o, text: "", backgroundColor: "#16a34a", groupId: id })] : [])];
  }, under = { textOffset: { x: 0, y: 45 } };
  return slate([
    ...db("orders", 60, 60, 170, 174, "Orders", [65, 74], under), ...db("customer", 290, 60, 170, 174, "Customer data", [65, 74], under), ...db("product", 520, 60, 170, 174, "Product search", [65, 74], under), ...db("ledger", 750, 60, 230, 174, "Payments ledger of every country", [95, 74], under),
    ...db("left", 60, 320, 200, 200, "Billing data", [20, 80], { textOffset: { x: 30, y: 0 } }), ...db("bare", 320, 320, 170, 174, "Billing database"), ...db("noted", 550, 320, 200, 200, "User sessions", undefined, { textOffset: { x: 0, y: 50 } }), note("on", 610, 380, 80, 44, { text: "Hot", backgroundColor: "#fde68a", fontSize: 16 }), ...db("large", 810, 320, 170, 174, "Payments ledger of every region", [65, 74], { ...under, fontSize: 34 }), ...db("full", 1040, 320, 170, 174, "Payments ledger of every country and region"), note("over", 1067, 351, 116, 112, { text: "Closed", backgroundColor: "#fecaca", fontSize: 16 }),
    note("chip", 60, 620, 60, 40, { text: "Chip", backgroundColor: "#fde68a", fontSize: 14 }), note("wide", 200, 600, 180, 60, { text: "Wide", backgroundColor: "#bfdbfe", fontSize: 14 }), note("long", 520, 600, 400, 110, { text: "Long", backgroundColor: "#fecaca", fontSize: 14 }),
  ], paper);
};
/** A bracket with a real size: a round plate, a hole through it, and a cylinder somebody drew beside it. */
export const bracket = (): StoredSlate => slate([
  put("plate", 60, 60, 200, 200, "circle", "", "#94a3b8", "#0f172a"), put("bore", 130, 130, 60, 60, "circle", "", "#ffffff", "#0f172a", { solidKind: "cut" }), put("pin", 340, 100, 120, 120, "cylinder", "", "#64748b", "#ffffff"), put("post", 520, 100, 120, 120, "cylinder", "", "#64748b", "#ffffff", { solidForm: "cylinder" }),
], { ...paper, space3d: { v: 1, mmPerUnit: 0.5, unit: "mm" } });

/** One note of each way to a body, red, green and blue by threes, with no words and no border: how much of the screen each covers. */
export const talk = (): StoredSlate => slate([
  put("node", 60, 190, 150, 140, "node", "", "#d92020", "#ffffff"), put("tall", 380, 170, 150, 190, "cylinder", "", "#18a030", "#ffffff", { solidForm: "cylinder", solidThickness: 260 }), put("post", 660, 190, 180, 120, "rectangle", "", "#2040e0", "#ffffff", { solidForm: "cylinder" }),
  put("low", 60, 170, 150, 190, "cylinder", "", "#d92020", "#ffffff", { solidForm: "cylinder", solidThickness: 40 }), put("crate", 360, 200, 180, 110, "rectangle", "", "#18a030", "#ffffff", { solidForm: "box" }), put("disc", 660, 190, 190, 110, "disk", "", "#2040e0", "#ffffff"),
], paper);

/** Many notes, three in ten of them bodies, as the plain ones of speed.mjs stand: rows of parts joined by lines. */
export const crowd = (n: number, bodies = true): StoredSlate => slate(Array.from({ length: n }, (_, i) => {
  const x = (i % 40) * 230, y = Math.floor(i / 40) * 190, kind = i % 10 < 2 ? "cylinder" : i % 10 === 2 ? "node" : "";
  return put(`c${i}`, x, y, 150, 120, kind || "roundedrectangle", `Part ${i}`, kind ? "#dcfce7" : "#dbeafe", "#1e3a8a", { borderWidth: 2, borderColor: "#2563eb", ...(kind && !bodies && { solidForm: "slab" }), lines: i % 3 === 0 && i + 1 < n ? [line(`c${i}`, `c${i + 1}`)] : [] });
}), paper);
