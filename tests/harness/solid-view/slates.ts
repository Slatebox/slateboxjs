/** The page's own slates: a system in layers, a machined part, and grids of many notes to measure with. */
import { inkNote } from "../../../src/operations/ink";
import type { StoredSlate } from "../../../src/solid/types";

let ids = 0;
export const note = (id: string, x: number, y: number, width: number, height: number, more: Record<string, any> = {}): any => {
  const { lines = [], ...options } = more;
  return {
    options: { id, vectorPath: options.shape ?? "roundedrectangle", text: "", xPos: x, yPos: y, width, height, shape: "roundedrectangle", backgroundColor: "#dbe4f0", borderWidth: 0, borderColor: "#cccccc", opacity: 1, fontSize: 15, fontFamily: "Arial, sans-serif", fontColor: "#182033", textXAlign: "middle", textYAlign: "middle", rotate: { rotationAngle: 0 }, ...options },
    relationships: { associations: lines },
  };
};
export const line = (from: string, to: string, more: Record<string, any> = {}) => ({ id: `line-${++ids}`, parentId: from, childId: to, lineType: "curved", lineColor: "#64748b", lineWidth: 2, showChildArrow: true, showParentArrow: false, ...more });
export const slate = (nodes: any[], options: Record<string, any> = {}): StoredSlate => ({ options: { id: "demo", name: "Demo", containerStyle: { backgroundColor: "#ffffff" }, viewPort: { gridSize: 10, snapToGrid: true }, ...options }, nodes }) as StoredSlate;

export function systemMap(dark = false): StoredSlate {
  const frame = (id: string, y: number, text: string, color: string) => note(id, 80, y, 1180, 230, { text, shape: "roundedrectangle", backgroundColor: color, fontSize: 17, fontWeight: "bold", textXAlign: "left", textYAlign: "top", fontColor: dark ? "#cbd6ec" : "#3a4661" });
  const card = (id: string, x: number, y: number, text: string, color: string, ink: string, lines: any[] = [], more = {}) => note(id, x, y, 190, 92, { text, backgroundColor: color, fontColor: ink, lines, ...more });
  const blue = ["#2f6fed", "#ffffff"], teal = ["#12a594", "#ffffff"], amber = ["#ffc53d", "#33260a"], coral = ["#f2715a", "#ffffff"], violet = ["#7c5cf0", "#ffffff"], paper = dark ? ["#e8edf7", "#182033"] : ["#ffffff", "#182033"];
  const f = dark ? ["#26304a", "#233047", "#212b3f"] : ["#e6edfb", "#e3f1ee", "#efeaf9"];
  return slate([
    frame("people", 60, "Where people are", f[0]), frame("services", 360, "Services", f[1]), frame("data", 660, "Where data rests", f[2]),
    card("web", 150, 130, "Web app", blue[0], blue[1], [line("web", "gateway", { label: "HTTPS" }), line("web", "live")]),
    card("phone", 400, 130, "Phone app", blue[0], blue[1], [line("phone", "gateway")]),
    card("chat", 650, 130, "Ask Slatebox", violet[0], violet[1], [line("chat", "agents", { label: "asks" })]),
    card("embed", 900, 130, "Shared page", paper[0], paper[1], [line("embed", "gateway")]),
    card("gateway", 150, 430, "Gateway", teal[0], teal[1], [line("gateway", "accounts"), line("gateway", "slates")]),
    card("live", 400, 430, "Live room", teal[0], teal[1], [line("live", "slates")]),
    card("agents", 650, 430, "Agent runner", violet[0], violet[1], [line("agents", "queue"), line("agents", "live")]),
    card("render", 900, 430, "Picture maker", coral[0], coral[1], [line("render", "files", { label: "PNG, STEP" })]),
    card("accounts", 150, 730, "Accounts", paper[0], paper[1]),
    note("slates", 400, 722, 190, 108, { text: "Slates", shape: "ellipse", backgroundColor: amber[0], fontColor: amber[1] }),
    card("queue", 650, 730, "Work queue", paper[0], paper[1], [line("queue", "render")]),
    note("files", 900, 722, 190, 108, { text: "Files", shape: "ellipse", backgroundColor: amber[0], fontColor: amber[1] }),
  ], { containerStyle: { backgroundColor: dark ? "#141a28" : "#f7f8fb" } });
}

/** A plate with real size: bosses, a pocket and holes. 10 units to a millimetre. */
export function part(dark = false): StoredSlate {
  const hole = (id: string, x: number, y: number, size: number, depth: number | null = null) => note(id, x, y, size, size, { shape: "circle", solidKind: "cut", solidDepth: depth, backgroundColor: "#475569" });
  return slate([
    note("plate", 100, 100, 1000, 600, { text: "Mounting plate", backgroundColor: "#9fb0c8", textYAlign: "bottom", fontSize: 24, solidThickness: 60 }),
    note("rail", 330, 150, 540, 90, { text: "Rail", backgroundColor: "#6f87ad", fontColor: "#ffffff", solidThickness: 50 }),
    note("boss", 500, 320, 200, 200, { text: "Boss", shape: "circle", backgroundColor: "#f0a53b", solidThickness: 110, fontSize: 22 }),
    note("pocket", 760, 320, 260, 200, { solidKind: "cut", solidDepth: 30, backgroundColor: "#475569" }),
    note("block", 170, 330, 220, 160, { text: "Sensor", backgroundColor: "#22304d", fontColor: "#ffffff", solidThickness: 70 }),
    hole("h1", 140, 140, 70), hole("h2", 990, 140, 70), hole("h3", 140, 590, 70), hole("h4", 990, 590, 70),
  ], { space3d: { v: 1, mmPerUnit: 0.1, unit: "mm", thickness: 30 }, containerStyle: { backgroundColor: dark ? "#141a28" : "#f7f8fb" } });
}

const HUES = ["#2f6fed", "#12a594", "#ffc53d", "#f2715a", "#7c5cf0", "#e8edf7", "#8fd3f4", "#f7b7d2"];
/** `count` notes with words, in frames of 25, a line from each to the next. */
export function many(count: number, dark = false): StoredSlate {
  const nodes: any[] = [], frames = Math.ceil(count / 25), across = Math.ceil(Math.sqrt(frames * 1.3));
  for (let f = 0; f < frames && nodes.length < count; f++) {
    const fx = (f % across) * 900, fy = Math.floor(f / across) * 640;
    nodes.push(note(`f${f}`, fx, fy, 840, 580, { text: `Team ${f + 1}`, backgroundColor: dark ? "#26304a" : "#e9eef8", textYAlign: "top", fontWeight: "bold", fontColor: dark ? "#cbd6ec" : "#3a4661" }));
    for (let i = 0; i < 24 && nodes.length < count; i++) {
      const id = `n${f}-${i}`, hue = HUES[(f + i) % HUES.length];
      nodes.push(note(id, fx + 40 + (i % 6) * 130, fy + 60 + Math.floor(i / 6) * 125, 106, 80, { text: `Step ${i + 1}`, shape: i % 7 === 3 ? "ellipse" : "roundedrectangle", backgroundColor: hue, fontColor: ["#ffc53d", "#e8edf7", "#8fd3f4", "#f7b7d2"].includes(hue) ? "#182033" : "#ffffff", lines: i % 6 < 5 && i < 23 && nodes.length + 1 < count ? [line(id, `n${f}-${i + 1}`)] : [] }));
    }
  }
  return slate(nodes, { containerStyle: { backgroundColor: dark ? "#141a28" : "#f7f8fb" } });
}

export const picture = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#8fd3f4"/><stop offset="1" stop-color="#fbe3c8"/></linearGradient></defs><rect width="320" height="200" fill="url(#s)"/><circle cx="232" cy="62" r="24" fill="#fff6d6"/><path d="M0 170 80 80 140 150 200 100 320 190V200H0Z" fill="#3a6b7e"/></svg>')}`;
/** One of each thing a note can be drawn with. */
export function mixed(dark = false): StoredSlate {
  const ink = inkNote({ tool: "pen", color: "#e5484d", size: 7, points: Array.from({ length: 40 }, (_, i) => [130 + i * 6, 560 + Math.sin(i / 3.2) * 26, 0.5] as [number, number, number]) });
  return slate([
    note("board", 60, 60, 1000, 600, { text: "One of each", textYAlign: "top", textXAlign: "left", fontSize: 18, backgroundColor: dark ? "#26304a" : "#eef1f8", fontColor: dark ? "#cbd6ec" : "#3a4661" }),
    note("photo", 120, 130, 240, 150, { image: picture, imageFit: "cover", text: "" }),
    note("slab", 420, 130, 240, 150, { image: picture, imageFit: "cover", solidKind: "add", text: "", borderWidth: 0 }),
    note("fade", 720, 130, 260, 150, { text: "Gradient", backgroundColor: "#7c5cf0", fontColor: "#ffffff", fillGradient: { type: "linear", angle: 90, stops: [{ offset: 0, color: "#7c5cf0" }, { offset: 1, color: "#f2715a" }] } }),
    note("edge", 120, 340, 200, 110, { text: "Border", borderWidth: 6, borderColor: "#2f6fed", backgroundColor: "#ffffff" }),
    note("turned", 400, 340, 200, 110, { text: "Turned", backgroundColor: "#ffc53d", rotate: { rotationAngle: 20 } }),
    note("rhomb", 680, 320, 170, 150, { text: "Choice", shape: "diamond", backgroundColor: "#12a594", fontColor: "#ffffff" }),
    note("words", 420, 520, 300, 80, { text: "Words with no fill", backgroundColor: "transparent", fontSize: 24, fontColor: dark ? "#e6ebf6" : "#182033" }),
    note("flat", 780, 530, 200, 80, { text: "Kept flat", solidKind: "flat", backgroundColor: "#8fd3f4" }),
    { options: { id: "stroke", ...ink.options, xPos: ink.x, yPos: ink.y, width: ink.width, height: ink.height, text: "" }, relationships: { associations: [] } },
  ], { containerStyle: { backgroundColor: dark ? "#141a28" : "#ffffff" } });
}

/** `count` notes of the repository's real slates (tests/fixtures), side by side: their own shapes, borders, words, pictures and lines. */
export async function real(count: number, dark = false): Promise<StoredSlate> {
  const files = import.meta.glob(["../../fixtures/real-slates/*.json", "../../fixtures/{how-mcp-works,containers}-slate.json"], { import: "default" }) as Record<string, () => Promise<any>>;
  const order = ["real-slates/workflow", "containers-slate", "real-slates/prod-folded-note-lines", "real-slates/test-overlapping-notes-lines", "how-mcp-works-slate", "real-slates/fishbone"];
  const all = await Promise.all(order.map(async (name) => { const found = await files[`../../fixtures/${name}.json`](), its = found.slate ?? found, nodes = typeof its.nodes === "string" ? JSON.parse(its.nodes) : its.nodes; return nodes as any[]; }));
  const nodes: any[] = [], across = count > 300 ? 4 : 2;
  let x = 0, y = 0, tall = 0;
  for (let n = 0; nodes.length < count; n++) {
    const mine = structuredClone(all[n % all.length]).slice(0, count - nodes.length), here = new Set(mine.map((one: any) => String(one.options.id))), own = (id: unknown) => `s${n}-${id}`;
    const at = (one: any) => [Number(one.options.xPos ?? one.options.x) || 0, Number(one.options.yPos ?? one.options.y) || 0], left = Math.min(...mine.map((one: any) => at(one)[0])), top = Math.min(...mine.map((one: any) => at(one)[1]));
    if (n && n % across === 0) { x = 0; y += tall + 200; tall = 0; }
    let wide = 0;
    for (const one of mine) {
      const o = one.options, [px, py] = at(one);
      wide = Math.max(wide, px - left + (o.width || 0)); tall = Math.max(tall, py - top + (o.height || 0));
      delete o.x; delete o.y;
      Object.assign(o, { id: own(o.id), xPos: px - left + x, yPos: py - top + y, ...(o.groupId && { groupId: own(o.groupId) }) });
      const lines = (one.relationships?.associations ?? []).filter((a: any) => here.has(String(a.childId)) && here.has(String(a.parentId ?? "")));
      one.relationships = { associations: lines.map((a: any) => ({ ...a, id: own(a.id ?? `${a.parentId}-${a.childId}`), parentId: own(a.parentId), childId: own(a.childId) })) };
      nodes.push(one);
    }
    x += wide + 200;
  }
  return slate(nodes, { containerStyle: { backgroundColor: dark ? "#141a28" : "#f7f8fb" } });
}
