/** Three slates and the talks given on them: a system in three layers, a roadmap with its own drawn shapes, a part with real holes. And slates that are hard to start flat from. */
import type { StoredSlate, ViewBox } from "../../../src/solid/types";
import { line, note, picture, slate } from "./slates";

/** A step with no move is flat. */
export interface TalkStep { frame: ViewBox; phone?: ViewBox; move?: string; lit?: string[]; framed?: string[]; hidden?: string[]; flat?: string[]; turn?: number; tilt?: number; lens?: number; look?: string }
export interface Talk { slate: StoredSlate; steps: TalkStep[] }
const box = (x: number, y: number, width: number, height: number): ViewBox => ({ x, y, width, height });

function system(): Talk {
  const rows = [
    ["people", "People", "#ffe3ec", "#ff4d8d", "#ffffff", ["Shopper app", "Web store", "Store staff", "Partner portal", "Support desk"], 290, 240],
    ["services", "Services", "#fff0d0", "#ffb627", "#0b1030", ["Payments", "Checkout", "Shipping", "Catalog", "Search", "Accounts"], 240, 200],
    ["data", "Data", "#d8f6e8", "#22b981", "#06281c", ["Ledger", "Orders", "Events", "Products", "Index", "Profiles"], 240, 200],
  ] as const, id = (name: string) => name.toLowerCase().replace(" ", "-");
  const joins: Record<string, string[]> = {
    "shopper-app": ["checkout"], "web-store": ["checkout"], "store-staff": ["shipping"], "partner-portal": ["catalog"], "support-desk": ["accounts"], checkout: ["payments", "orders"], catalog: ["search", "products"],
    payments: ["ledger"], shipping: ["orders", "events"], search: ["index"], accounts: ["profiles"],
  };
  // The frames are at the back.
  const nodes = [...rows.map(([frame, name, plate], r) =>
    note(frame, 60, 40 + r * 280, 1480, 236, { text: name, backgroundColor: plate, fontFamily: "Manrope, Arial, sans-serif", fontWeight: "bold", fontSize: 25, fontColor: "#39415f", textXAlign: "left", textYAlign: "top", solidThickness: 12 })), ...rows.flatMap(([, , , color, ink, names, pitch, wide], r) => names.map((n, i) => note(id(n), 100 + i * pitch, 128 + r * 280, wide, 110, { text: n, backgroundColor: color, fontColor: ink, fontFamily: "Manrope, Arial, sans-serif", fontWeight: "bold", fontSize: 28, solidThickness: 36, lines: (joins[id(n)] ?? []).map((to) => ({ ...line(id(n), to, { lineColor: "#7b86a6", lineWidth: 5 }), id: `${id(n)}>${to}` })) })))];
  const chain = ["shopper-app", "checkout", "payments", "orders", "ledger"], whole = box(60, 40, 1480, 792);
  return { slate: slate(nodes, { containerStyle: { backgroundColor: "#ffffff" } }), steps: [
    { frame: whole }, { frame: box(60, 40, 900, 560), phone: box(70, 60, 500, 760) },
    { frame: box(60, 40, 900, 560), phone: box(70, 60, 500, 760), move: "follow", lit: chain, look: "night" },
    { frame: whole, move: "layers", lit: ["orders", "checkout", "shipping", "shopper-app", "web-store", "store-staff"], look: "night" },
    { frame: whole },
  ] };
}

const BLOBS: Record<string, string> = {
  year: "M93 48.8C94 60.6 91.8 78.6 83.9 87.1C76 95.7 58.4 100 45.6 100C32.8 100 14.7 95.8 7.2 87.2C-0.4 78.7 -0.1 61.5 0 48.8C0.1 36.1 0.1 19 7.7 10.9C15.3 2.8 33.9 -0.8 45.6 0.1C57.3 1.1 69.9 8.5 77.8 16.6C85.7 24.7 92 37.1 93 48.8Z",
  offline: "M99.9 45.3C99.3 57.1 94.3 70.8 86.4 78.8C78.6 86.9 63.8 93.9 52.9 93.6C42 93.4 29.8 85.2 21 77.1C12.2 69.1 1.2 57 0.1 45.3C-1 33.6 5.7 14.4 14.4 6.8C23.2 -0.7 40.3 -0.1 52.9 0.1C65.5 0.3 82.4 0.4 90.2 7.9C98 15.5 100.5 33.4 99.9 45.3Z",
  groups: "M100 52.5C99.6 64.9 94.9 80.6 86.7 88.3C78.5 96.1 62.5 99.4 50.9 99C39.3 98.6 25.8 93.8 17.4 86.1C8.9 78.3 0.8 64.4 0.1 52.5C-0.6 40.6 4.6 23.4 13.1 14.7C21.5 5.9 38.2 0.1 50.9 0C63.6 -0.1 80.9 5.6 89.1 14.3C97.3 23.1 100.4 40.2 100 52.5Z",
  carbon: "M84.7 51.3C84.6 62.2 80.9 75.5 73.7 83.7C66.4 91.8 51.7 100.4 41.3 100C30.9 99.6 18.2 89.4 11.3 81.2C4.4 73.1 0.3 61.5 0 51.3C-0.2 41 2.9 28.3 9.8 19.8C16.7 11.2 30.5 0.3 41.3 0C52 -0.3 67.2 9.6 74.4 18.1C81.6 26.7 84.8 40.3 84.7 51.3Z",
  not: "M100 48.8C100.1 60.7 96.7 76.6 88.8 84.8C81 93 64.3 98.5 52.9 97.9C41.4 97.4 28.8 89.9 20 81.7C11.2 73.5 -0.1 59.6 0 48.8C0.1 38 12 24.9 20.8 16.8C29.6 8.6 41.6 0.6 52.9 0C64.1 -0.5 80.2 5.4 88.1 13.6C96 21.7 99.9 36.9 100 48.8Z",
};
function roadmap(): Talk {
  const font = "Space Grotesk, Arial, sans-serif", blob = (id: string, x: number, y: number, w: number, h: number, more: object) => note(id, x, y, w, h, { shape: "custom", vectorPath: BLOBS[id], fontFamily: font, solidThickness: 40, ...more });
  const join = (from: string, to: string, color: string, wide = 6) => ({ ...line(from, to, { lineColor: color, lineWidth: wide, lineType: "straight", showChildArrow: false }), id: `${from}>${to}` });
  const row = (id: string, y: number, color: string, ink: string, text: string, size: number, more: Array<[string, string, number]>) => [
    blob(id, 480, y, 250, 110, { text, backgroundColor: color, fontColor: ink, fontSize: size, fontWeight: "bold", lines: [join(id, more[0][0], color)] }),
    ...more.map(([k, words, s], i) => note(k, 800 + i * 320, y + 5, 260, 100, { text: words, backgroundColor: "#141c4f", borderColor: color, borderWidth: 4, fontColor: "#eef1ff", fontSize: s, fontFamily: font, solidThickness: 34, lines: more[i + 1] ? [join(k, more[i + 1][0], color)] : [] })),
  ];
  const sky = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="780" height="546"><defs><linearGradient id="a" x2=".6" y2="1"><stop stop-color="#070b2a"/><stop offset="1" stop-color="#249a72"/></linearGradient><radialGradient id="b" cx=".35" cy=".3"><stop stop-color="#ff4d8d"/><stop offset=".55" stop-color="#ff6b35"/><stop offset="1" stop-color="#2a1030"/></radialGradient></defs><rect width="780" height="546" fill="url(#a)"/><g fill="#fff" opacity=".7"><circle cx="120" cy="90" r="3"/><circle cx="230" cy="60" r="2"/><circle cx="610" cy="120" r="3"/><circle cx="660" cy="330" r="2"/><circle cx="150" cy="400" r="2"/><circle cx="520" cy="470" r="3"/></g><g transform="rotate(-14 390 280)"><path d="M60 280A330 73 0 0 1 720 280" fill="none" stroke="#ffb627" stroke-width="14"/><circle cx="390" cy="280" r="174" fill="url(#b)"/><path d="M60 280A330 73 0 0 0 720 280" fill="none" stroke="#ffb627" stroke-width="14"/></g><circle cx="640" cy="112" r="27" fill="#3ddc97"/></svg>')}`;
  const stars = Array.from({ length: 60 }, (_, i) => { const r = 6 + ((i * 7) % 12); return note(`star${i}`, -2700 + ((i * 1259.7) % 4900), -1100 + ((i * 733.1) % 2400), r, r, { shape: "circle", backgroundColor: "#ffffff", opacity: 0.25 + ((i * 13) % 10) / 18, solidKind: "flat" }); });
  const nodes = [
    ...stars, note("title", -2460, 20, 1700, 260, { text: "2027: three bets", backgroundColor: "transparent", fontColor: "#ffffff", fontFamily: "Anton, Arial, sans-serif", fontSize: 190, textXAlign: "left" }),
    note("tag", -2460, -170, 500, 120, { text: "Roadmap", backgroundColor: "#ff4d8d", fontColor: "#ffffff", fontSize: 50, fontFamily: font, solidThickness: 30 }),
    note("planet", 620, -640, 780, 546, { shape: "hexagon", image: sky, imageFit: "cover", imageOrigWidth: 780, imageOrigHeight: 546, backgroundColor: "#4cc9f0", solidKind: "add", solidThickness: 60 }),
    blob("year", -135, 0, 530, 570, { text: "2027\nroadmap", backgroundColor: "#9b5de5", fontColor: "#ffffff", fontSize: 84, fontFamily: "Anton, Arial, sans-serif", solidThickness: 46, lines: [["offline", "#ff4d8d"], ["groups", "#ffb627"], ["carbon", "#3ddc97"], ["not", "#4cc9f0"]].map(([to, color]) => join("year", to, color, 8)) }),
    ...row("offline", 0, "#ff4d8d", "#ffffff", "Bet 1:\nOffline maps", 24, [["o1", "Q1: maps that\nwork on a plane", 23], ["o2", "Q2: routes saved\nfor 30 days", 23]]),
    ...row("groups", 150, "#ffb627", "#0b1030", "Bet 2:\nGroup trips", 24, [["g1", "Q2: one plan for\nthe whole group", 23], ["g2", "Q3: split the costs\nin the app", 23]]),
    ...row("carbon", 300, "#3ddc97", "#0b1030", "Bet 3:\nCarbon receipts", 24, [["c1", "Q3: the footprint\nof every booking", 23], ["c2", "Q4: the greener\nroute by default", 23]]),
    ...row("not", 450, "#4cc9f0", "#0b1030", "Not this year", 27, [["n1", "Hotel\nbookings", 28], ["n2", "A desktop\napp", 28]]),
  ];
  const map = box(-150, -20, 1560, 610), tall = box(440, -40, 660, 640), flat = stars.map((s) => s.options.id), three = ["year", "offline", "o1", "o2", "groups", "g1", "g2", "carbon", "c1", "c2"];
  return { slate: slate(nodes, { containerStyle: { backgroundColor: "#070b2a" } }), steps: [
    { frame: box(-2560, -300, 3100, 1000), phone: box(-2540, -260, 1700, 900) }, { frame: map, phone: tall },
    { frame: box(460, -650, 1000, 800), phone: box(476, -650, 800, 850), move: "follow", lit: ["offline", "o1", "o2", "planet"], flat, framed: ["groups", "g1", "g2"] },
    { frame: map, phone: tall, move: "follow", lit: three, framed: ["not", "n1", "n2"], flat },
    { frame: box(-150, -660, 1560, 1250), phone: tall },
  ] };
}

function part(): Talk {
  const font = "Manrope, Arial, sans-serif", cx = 800, cy = 400, ear = 268, r0 = 178, r1 = 74, lean = Math.acos((r0 - r1) / ear), hull: number[][] = [];
  const arc = (x: number, r: number, a: number, b: number, n: number) => { for (let i = 0; i <= n; i++) { const t = a + ((b - a) * i) / n; hull.push([x + r * Math.cos(t), cy + r * Math.sin(t)]); } };
  arc(cx + ear, r1, -lean, lean, 26); arc(cx, r0, lean, Math.PI - lean, 22); arc(cx - ear, r1, Math.PI - lean, Math.PI + lean, 26); arc(cx, r0, Math.PI + lean, 2 * Math.PI - lean, 22);
  const x = cx - ear - r1, y = cy - r0, path = `M${hull.map(([a, b]) => `${(a - x).toFixed(2)} ${(b - y).toFixed(2)}`).join("L")}Z`;
  const hole = (id: string, a: number, b: number, r: number) => note(id, a - r, b - r, 2 * r, 2 * r, { shape: "circle", backgroundColor: "#f3efe6", solidKind: "cut" });
  const card = (id: string, a: number, text: string) => note(id, a, 60, 300, 84, { text, backgroundColor: "#ffffff", borderColor: "#b9b09c", borderWidth: 3, fontColor: "#22252e", fontSize: 27, fontWeight: "bold", fontFamily: font, solidThickness: 16, lines: [{ ...line(id, "flange", { lineColor: "#8a8478", lineWidth: 5 }), id: `${id}>flange` }] });
  const nodes = [
    note("flange", x, y, 2 * (ear + r1), 2 * r0, { shape: "custom", vectorPath: path, backgroundColor: "#ff6a3d", solidThickness: 46 }),
    hole("bore", cx, cy, 84), hole("left", cx - ear, cy, 33), hole("right", cx + ear, cy, 33), hole("top", cx, cy - 130, 13), hole("foot", cx, cy + 130, 13),
    card("bolts", 210, "M10 bolts, two"), card("cable", 1090, "Cable, 29 mm"),
    note("size", 430, 640, 740, 70, { text: "120 mm", backgroundColor: "transparent", fontColor: "#6d675c", fontSize: 34, fontFamily: font }),
  ];
  const whole = box(200, 50, 1200, 670), near = box(440, 195, 720, 510);
  return { slate: slate(nodes, { containerStyle: { backgroundColor: "#f3efe6" } }), steps: [
    { frame: whole }, { frame: near }, { frame: near, move: "rise", lit: ["flange", "size"], tilt: 40, turn: -22, lens: 0.7, look: "night" },
    { frame: whole, move: "hold", lit: ["flange", "bolts", "cable"], hidden: ["size"], phone: box(420, 170, 760, 560) }, { frame: whole },
  ] };
}

/** Words that wrap to many lines, pictures, a gradient behind it all, and lanes: what a drawn copy gets wrong first. */
export function hard(kind: string): StoredSlate {
  const long = "Every team has a wall of notes. Slatebox keeps the wall, and what was decided on it, in one place that anybody can open, search and change.", texts = [long, `${long} ${long}`, "Short one"];
  const words = [0, 1, 2, 3, 4, 5].map((i) => note(`w${i}`, 60 + (i % 3) * 420, 60 + Math.floor(i / 3) * 360, 380, 320, { text: texts[i % 3], fontSize: 16 + (i % 3) * 3, textXAlign: ["left", "middle", "right"][i % 3], backgroundColor: ["#ffe08a", "#cfe3ff", "#d8f6e8"][i % 3] }));
  if (kind === "long-words") return slate(words, { containerStyle: { backgroundColor: "#ffffff" } });
  if (kind === "pictures") return slate([0, 1, 2, 3].map((i) => note(`p${i}`, 60 + (i % 2) * 640, 60 + Math.floor(i / 2) * 400, 600, 360, { image: picture, imageOrigWidth: 320, imageOrigHeight: 200, imageFit: i % 2 ? "contain" : "cover", backgroundColor: "#22304d", solidKind: i < 2 ? "add" : undefined, borderWidth: i * 2, borderColor: "#2f6fed", text: "" })), { containerStyle: { backgroundColor: "#ffffff" } });
  return slate(words, { containerStyle: { backgroundColor: "#ffffff", backgroundColorAsGradient: true, backgroundGradientColors: ["#ffe9c9", "#bcd8ff"], backgroundGradientAngle: 90 } });
}

export const TALKS: Record<string, () => Talk> = { "talk-system": system, "talk-roadmap": roadmap, "talk-part": part };
