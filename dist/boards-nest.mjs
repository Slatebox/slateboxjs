import { partNotes as ue, headlessDrag as he, inside as $, tint as D, o as pe, w as me, partsGeometry as we, registerBoardKit as xe } from "./boards.mjs";
import { createBoardLayer as ye, applyWorkshopEdits as F, appearanceEditsBetween as ge, H as Z, layerInk as ke } from "./workshop-model.mjs";
import { nestKids as B, nestAreas as R, nestSubtree as V, nestPlace as P, checkNest as ie, nestLegal as Ie, nestEmptyDrop as se, nestRules as ze, nestRoots as re, nestCardText as Me } from "./workshop-nest.mjs";
import { nestScores as K, nestAxes as oe, nestQuadrants as ve, quadrantOf as _e } from "./workshop-nest-plus.mjs";
const Se = {
  pile: "#fbdfac",
  theme: "#efd7dc",
  outcome: "#d5e9e3",
  opportunity: "#dedef4",
  problem: "#efd7dc",
  cause: "#fbdfac",
  action: "#dcebf3",
  objective: "#d5e9e3",
  "key result": "#dedef4",
  initiative: "#dcebf3",
  manager: "#d5e9e3",
  "open role": "#f3eee0",
  designer: "#efd7dc"
}, Ae = (e) => Se[e.role ?? ""] ?? "#fffdf6", L = 64, j = 8, T = 220, C = 84, b = { "do-now": "#d5e9e3", plan: "#dedef4", later: "#f3eee0", skip: "#efd7dc" }, N = (e, t) => e.nest?.layout === "matrix" ? "matrix" : t.narrow ? "outline" : e.nest?.layout ?? "clusters", le = (e, t) => !t.narrow && !!e.nest?.owners?.length && e.nest?.layout === "tree";
function de(e) {
  const t = !!e.narrow, d = t ? Math.max(260, Math.min(358, (e.width ?? 358) - 16)) : 560;
  return { narrow: t, size: d, left: t ? 8 : T + 16, top: t ? 56 : C + 26, w: t ? 92 : 136, h: t ? 34 : 44 };
}
function Oe(e, t, d, o = 0) {
  const i = e.left + t / 10 * e.size, s = e.top + (10 - d) / 10 * e.size;
  return { x: Math.min(e.left + e.size - e.w, Math.max(e.left, i - e.w / 2 + o)), y: Math.min(e.top + e.size - e.h, Math.max(e.top, s - e.h / 2 + o)) };
}
function Ee(e, t) {
  const d = (o) => Math.max(0, Math.min(10, Math.round(o)));
  return { x: d((t.x + e.w / 2 - e.left) / e.size * 10), y: d(10 - (t.y + e.h / 2 - e.top) / e.size * 10) };
}
function J(e, t) {
  const d = [], o = (i, s) => {
    d.push({ card: i, depth: s });
    for (const c of B(e, i.id)) o(c, s + 1);
  };
  for (const i of re(e, t)) o(i, 0);
  return d;
}
const ee = (e, t) => me(Me(e, t), t);
function W(e, t = {}) {
  const d = N(e, t), { main: o, tray: i } = R(e), s = [], c = (r, g, m, k, M) => {
    s.push({ name: "lane-" + r, x: g, y: m, width: k - Z, height: 40, text: e.lanes.find((_) => _.id === r).label, fill: r === i ? "#e9e5da" : "#d5e9e3", fontSize: 16 }), s.push({ name: "caption-" + r, x: g, y: m + 44, width: k, height: 26, text: M, fill: "transparent", lineWidth: 0, fontSize: 14 });
  }, p = (r) => ze.caption(e, r), w = (r, g, m, k, M = L) => s.push({ name: "card-" + r.id, x: g, y: m, width: k, height: M, text: ee(e, r), fill: Ae(r), fontSize: 14 });
  if (d === "matrix") {
    const r = de(t), g = oe(e), m = (a) => (e.behaviour?.rules ?? []).find((x) => x.on && x.kind === "quadrant" && x.quadrant === a);
    for (const a of ve) {
      const x = r.left + (a.high[0] ? r.size / 2 : 0), O = r.top + (a.high[1] ? 0 : r.size / 2), S = e.cards.filter((H) => _e(e, H) === a.id).length, A = m(a.id);
      s.push({ name: "column-q-" + a.id, x, y: O, width: r.size / 2, height: r.size / 2, fill: D(b[a.id], 0.35), line: D(b[a.id], 0.1) }), s.push({
        name: "caption-q-" + a.id,
        x: x + 6,
        y: O + (a.high[1] ? 6 : r.size / 2 - 32),
        width: r.size / 2 - 12 - Z,
        height: 26,
        fill: "transparent",
        lineWidth: 0,
        fontSize: r.narrow ? 12 : 14,
        text: a.label + " · " + (A ? S + " / " + A.max : String(S)),
        ...A && S > A.max && { ink: pe.ink }
      });
    }
    s.push({ name: "caption-axis-y", x: r.left, y: r.top - 26, width: 200, height: 22, text: "↑ " + g.y.label, fill: "transparent", lineWidth: 0, fontSize: 13 }), s.push({ name: "caption-axis-x", x: r.left + r.size - 200, y: r.top + r.size + 4, width: 200, height: 22, text: g.x.label + " →", fill: "transparent", lineWidth: 0, fontSize: 13 });
    const k = /* @__PURE__ */ new Map();
    for (const a of e.cards) {
      const x = K(e, a);
      if (!x) continue;
      const O = x.x + ":" + x.y, S = (k.get(O) ?? 0) * 8;
      k.set(O, (k.get(O) ?? 0) + 1);
      const A = Oe(r, x.x, x.y, S);
      s.push({ name: "card-" + a.id, x: A.x, y: A.y, width: r.w, height: r.h, text: ee(e, a), fill: "#fffdf6", fontSize: r.narrow ? 11 : 13 });
    }
    const M = J(e, i);
    let _, I;
    if (r.narrow) {
      let a = r.top + r.size + 34;
      c(i, 8, a, r.size, p(i)), a += 76, M.forEach(({ card: x }) => {
        w(x, 8, a, r.size, 40), a += 46;
      }), _ = r.size + 16, I = a + 10, s.unshift({ name: "column-" + i, x: 2, y: r.top + r.size + 30, width: _ - 4, height: I - r.top - r.size - 30, fill: D("#e9e5da", 0.5), line: D("#e9e5da", 0.1) });
    } else
      c(i, 8, 6, T - 16, p(i)), M.forEach(({ card: a }, x) => w(a, 8, C + x * (L + j), T - 16)), _ = r.left + r.size + 16, I = Math.max(C + Math.max(1, M.length + 1) * (L + j), r.top + r.size + 34), s.unshift({ name: "column-" + i, x: 2, y: 0, width: T - 4, height: I, fill: D("#e9e5da", 0.5), line: D("#e9e5da", 0.1) });
    return c(o, r.left, r.narrow ? 0 : 6, r.narrow ? r.size : Math.min(r.size, 640), p(o)), s.splice(s.findIndex((a) => a.name === "caption-" + o), 1), s.unshift({ name: "column-" + o, x: r.left - 6, y: (r.narrow, 0), width: r.size + 12, height: r.top + r.size + 30, fill: D("#d5e9e3", 0.75), line: D("#d5e9e3", 0.1) }), { parts: s, width: _, height: I };
  }
  if (d === "outline") {
    const r = Math.max(300, t.width ?? 358);
    let g = 0;
    for (const m of [o, i]) {
      const k = g;
      c(m, 8, g + 6, r - 16, p(m)), g += 82;
      for (const { card: M, depth: _ } of J(e, m))
        w(M, 8 + 20 * _, g, r - 16 - 20 * _, 44), g += 52;
      g += 44, s.unshift({ name: "column-" + m, x: 2, y: k, width: r - 4, height: g - k, fill: D(m === i ? "#e9e5da" : "#d5e9e3", 0.6), line: D("#d5e9e3", 0.1) }), g += 10;
    }
    return { parts: s, width: r, height: g };
  }
  const f = J(e, i);
  c(i, 8, 6, T - 16, p(i)), f.forEach(({ card: r }, g) => w(r, 8, C + g * (L + j), T - 16));
  const v = C + Math.max(1, f.length + 1) * (L + j), h = T + 16;
  let y, z;
  if (d === "clusters") {
    const m = re(e, o);
    let k = C, M = 0;
    m.forEach((_, I) => {
      I && I % 4 === 0 && (k += M + 16, M = 0);
      const a = h + I % 4 * 220;
      let x = k;
      const O = (S, A) => {
        w(S, a + 12 * A, x, 208 - 12 * A, A ? L : 56), x += (A ? L : 56) + 6;
        for (const H of B(e, S.id)) O(H, A + 1);
      };
      O(_, 0), M = Math.max(M, x - k);
    }), y = h + 4 * 220 + 8, z = Math.max(v, k + M + L + 40), c(o, h, 6, Math.min(y - h - 8, 640), p(o));
  } else {
    const g = L + 44, m = le(e, t) ? e.nest.owners : [], k = C + (m.length ? 64 : 0);
    m.forEach((a, x) => {
      const O = e.cards.filter((S) => S.owner === a.id).length;
      s.push({ name: "caption-owner-" + a.id, x: h + x * 152, y: C - 4, width: 140, height: 52, text: a.label + `
` + O, fill: "#f3eee0", fontSize: 14 });
    });
    let M = 0, _ = 0;
    const I = (a, x) => {
      _ = Math.max(_, x);
      const S = B(e, a.id).map((H) => I(H, x + 1)), A = S.length ? (S[0] + S[S.length - 1]) / 2 : M++;
      return w(a, h + A * 192, k + x * g, 176), A;
    };
    for (const a of B(e, null, o)) I(a, 0);
    y = h + Math.max(3, M, m.length * 152 / 192) * 192 + 8, z = Math.max(v, k + (_ + 1) * g + 56), c(o, h, 6, Math.min(y - h - 8, 640), p(o));
  }
  return s.unshift(
    { name: "column-" + o, x: h - 6, y: 0, width: y - h + 4, height: z, fill: D("#d5e9e3", 0.75), line: D("#d5e9e3", 0.1) },
    { name: "column-" + i, x: 2, y: 0, width: T - 4, height: z, fill: D("#e9e5da", 0.5), line: D("#e9e5da", 0.1) }
  ), { parts: s, width: y, height: z };
}
function De(e, t) {
  if (N(e, t.layout) !== "tree") return [];
  const { parts: d } = W(e, t.layout), o = new Map(d.map((i) => [i.name, i]));
  return e.cards.flatMap((i) => {
    const s = i.parentId && o.get("card-" + i.parentId), c = o.get("card-" + i.id);
    if (!s || !c) return [];
    const p = s.x + s.width / 2, w = s.y + s.height, f = c.x + c.width / 2, v = c.y, h = (w + v) / 2;
    return [{ t: "path", d: `M ${p} ${w} V ${h} H ${f} V ${v}`, color: ke.week, width: 2 }];
  });
}
function U(e, t, d) {
  for (let o = e.length - 1; o >= 0; o--) {
    const i = e[o];
    if (i.name.startsWith("card-") && !d.has(i.name.slice(5)) && $(i, t)) return i.name.slice(5);
  }
  return null;
}
function Q(e, t, d) {
  const o = e.cards.find((i) => i.id === d);
  return o.laneId === R(e).tray ? null : t === "tree" || !o.parentId || e.cards.some((i) => i.parentId === d) ? d : o.parentId;
}
function Re(e, t, d, o, i, s) {
  const c = e.cards.find((h) => h.id === d);
  if (Q(e, t, d) === d) return { laneId: c.laneId, under: d, before: null };
  const w = c.parentId ?? null, f = (w ? B(e, w) : B(e, null, c.laneId)).filter((h) => h.id !== s), v = o.y > i.y + i.height / 2;
  return { laneId: c.laneId, under: w, before: v ? f[f.findIndex((h) => h.id === d) + 1]?.id ?? null : d };
}
const Be = (e, t) => e === t || JSON.stringify(e.cards) === JSON.stringify(t.cards);
function ne(e, t, d, o, i) {
  const { main: s, tray: c } = R(e);
  return e.cards.find((p) => p.id === o)?.laneId !== c || t === "outline" && B(e, null, s).length ? !1 : $(d.find((p) => p.name === "column-" + s), i) && !U(d, i, /* @__PURE__ */ new Set());
}
function te(e, t) {
  const { main: d, tray: o } = R(e), i = e.cards.find((f) => f.id === t);
  if (!i || i.laneId !== o) return null;
  const s = se(e, t);
  if (s) return { board: s };
  if ((e.behaviour?.rules ?? []).find((f) => f.on && f.kind === "emptyDrop")?.drop === "unsorted" && B(e, null, d).length)
    return { refused: "A card let go on empty space goes back to " + e.lanes[1].label + ". Let go on the card it goes under." };
  const p = P(e, t, { laneId: d, under: null, before: null });
  if (!p) return null;
  const w = e.behaviour ? ie(e, p) : null;
  return w && "refused" in w ? { refused: w.refused.sentence, override: { edit: { kind: "nest_card", card: { id: t }, lane: { id: d } }, to: "to " + e.lanes[0].label } } : { board: p };
}
function qe(e, t) {
  const d = [], o = new Set((e.nest?.aliases ?? []).map(([n]) => n));
  for (const [n, l] of t.nest?.aliases ?? [])
    !o.has(n) && e.cards.some((u) => u.id === n) && !t.cards.some((u) => u.id === n) && d.push({ kind: "merge_cards", card: { id: n }, into: { id: l } });
  let i = e;
  if (d.length) {
    const n = F(e, d);
    "refused" in n || (i = n.workshop);
  }
  const s = new Map(i.cards.map((n) => [n.id, n])), c = /* @__PURE__ */ new Set(), p = [], w = [], f = [], v = [], h = [], y = [], z = [];
  for (const n of t.cards) {
    if (s.has(n.id) || n.parentId || n.role !== "pile") continue;
    const l = t.cards.filter((u) => u.parentId === n.id);
    l.length !== 1 || !s.has(l[0].id) || (p.push({ kind: "start_pile", card: { id: l[0].id }, ...n.label !== "New pile" && { label: n.label } }), c.add(n.id).add(l[0].id));
  }
  for (const n of i.cards) t.cards.some((l) => l.id === n.id) || w.push({ kind: "remove_card", card: { id: n.id } });
  for (const n of t.nest?.fields ?? [])
    (i.nest?.fields ?? []).some((l) => l.id === n.id) || f.push({ kind: "add_field", label: n.label, ...n.currency && { currency: n.currency }, ...n.flag && { flag: !0 } });
  for (const n of t.nest?.fields ?? []) {
    const l = (i.nest?.fields ?? []).find((u) => u.id === n.id);
    l && l.label !== n.label && f.push({ kind: "rename_field", field: n.id, label: n.label });
  }
  for (const n of t.nest?.owners ?? []) (i.nest?.owners ?? []).some((l) => l.id === n.id) || f.push({ kind: "add_owner", label: n.label });
  t.nest && i.nest?.layout !== t.nest.layout && f.push({ kind: "set_layout", layout: t.nest.layout });
  const r = oe(t), g = new Set(r ? t.cards.filter((n) => {
    const l = s.get(n.id), u = K(t, n);
    if (!u || c.has(n.id)) return !1;
    const E = l && K(i, l);
    return !E || E.x !== u.x || E.y !== u.y;
  }).map((n) => n.id) : []), m = [...g].map((n) => {
    const l = K(t, t.cards.find((u) => u.id === n));
    return { kind: "score_card", card: { id: n }, x: l.x, y: l.y };
  }), k = t.cards.filter((n) => !s.has(n.id) && !c.has(n.id)), M = /* @__PURE__ */ new Set();
  for (; M.size < k.length; ) {
    const n = k.filter((l) => !M.has(l.id) && (!l.parentId || !k.some((u) => u.id === l.parentId) || M.has(l.parentId)));
    if (!n.length) break;
    for (const l of n)
      M.add(l.id), v.push({
        kind: "add_card",
        lane: { id: l.laneId },
        label: l.label,
        ...l.parentId && { under: { id: l.parentId } },
        ...l.role && { role: l.role },
        ...l.source && { source: l.source }
      });
  }
  const _ = (n) => {
    let l = 0;
    for (let u = t.cards.find((E) => E.id === n); u?.parentId && l < 12; u = t.cards.find((E) => E.id === u.parentId)) l++;
    return l;
  }, I = (n, l) => (l.parentId ? B(n, l.parentId) : B(n, null, l.laneId)).map((u) => u.id), a = t.cards.filter((n) => {
    const l = s.get(n.id);
    if (!l || c.has(n.id) || g.has(n.id)) return !1;
    if (l.parentId !== n.parentId || l.laneId !== n.laneId && !n.parentId) return !0;
    const u = I(t, n).filter((q) => s.has(q)), E = I(i, l).filter((q) => u.includes(q));
    return u[u.indexOf(n.id) - 1] !== E[E.indexOf(n.id) - 1];
  }), x = new Map(a.map((n) => [n.id, I(t, n).indexOf(n.id)]));
  a.sort((n, l) => _(n.id) - _(l.id) || (n.parentId ?? n.laneId).localeCompare(l.parentId ?? l.laneId) || x.get(l.id) - x.get(n.id));
  for (const n of a) {
    const l = I(t, n), u = l[l.indexOf(n.id) + 1];
    h.push({ kind: "nest_card", card: { id: n.id }, ...n.parentId ? { under: { id: n.parentId } } : { lane: { id: n.laneId } }, ...u && { before: { id: u } } });
  }
  for (const n of t.cards) {
    const l = s.get(n.id);
    !l || c.has(n.id) || (l.label !== n.label && z.push({ kind: "rename_card", card: { id: n.id }, label: n.label }), n.role && l.role !== n.role && y.push({ kind: "set_role", card: { id: n.id }, role: n.role }), n.source && l.source !== n.source && z.push({ kind: "set_source", card: { id: n.id }, source: n.source }));
  }
  for (const n of t.cards) {
    const l = s.get(n.id);
    for (const u of /* @__PURE__ */ new Set([...Object.keys(l?.fields ?? {}), ...Object.keys(n.fields ?? {})]))
      g.has(n.id) && (u === r.x.id || u === r.y.id) || l?.fields?.[u] !== n.fields?.[u] && z.push({ kind: "set_field", card: { id: n.id }, field: u, value: n.fields?.[u] ?? null });
  }
  const O = [], S = /* @__PURE__ */ new Map(), A = (n) => {
    if (S.has(n.id)) return S.get(n.id);
    const l = t.cards.find((E) => E.id === n.parentId), u = s.has(n.id) ? s.get(n.id).owner : l ? s.has(l.id) ? s.get(l.id).owner : A(l) : void 0;
    return S.set(n.id, u), u;
  };
  t.cards.forEach(A);
  for (const n of [...t.cards].sort((l, u) => _(l.id) - _(u.id))) {
    const l = S.get(n.id);
    if (!n.owner || n.owner === l) continue;
    const E = V(t, n.id).slice(1).filter((q) => S.get(q) === l && t.cards.find((fe) => fe.id === q).owner === n.owner);
    O.push({ kind: "set_owner", card: { id: n.id }, owner: n.owner, carry: E.map((q) => ({ id: q })) });
    for (const q of [n.id, ...E]) S.set(q, n.owner);
  }
  for (const n of t.lanes) {
    const l = i.lanes.find((u) => u.id === n.id);
    l && l.label !== n.label && z.push({ kind: "rename_lane", lane: { id: n.id }, label: n.label });
  }
  e.title !== t.title && z.push({ kind: "rename_workshop", title: t.title });
  const H = [...d, ...p, ...w, ...f, ...v], Y = [...m, ...z, ...O, ...ge(e, t)], G = [...H, ...h, ...y, ...Y];
  if (!h.length || !y.length) return G;
  const X = [...H, ...y, ...h, ...Y];
  return "refused" in F(e, G) && !("refused" in F(e, X)) ? X : G;
}
function ce(e, t, d) {
  if (!le(e, d)) return null;
  const o = W(e, d).parts.find((i) => i.name.startsWith("caption-owner-") && $(i, t));
  return o ? o.name.slice(14) : null;
}
function Le(e, t, d) {
  const o = /* @__PURE__ */ new Map();
  return (i) => {
    const s = ce(e, i, d);
    if (s) {
      if (!o.has(s)) {
        const c = F(e, [{ kind: "set_owner", card: { id: t }, owner: s }]);
        o.set(s, "refused" in c ? null : c.workshop);
      }
      return o.get(s);
    }
  };
}
function ae(e, t, d, o, i) {
  const s = de(i), { parts: c } = W(e, i), p = e.cards.find((z) => z.id === t);
  if (p.laneId !== R(e).tray && $(c.find((z) => z.name === "column-" + R(e).tray), o)) {
    const z = P(e, t, { laneId: R(e).tray, under: null, before: null });
    return z ? { board: z } : null;
  }
  const w = { x: o.x - d.x, y: o.y - d.y };
  if (!$({ x: s.left - s.w / 2, y: s.top - s.h / 2, width: s.size + s.w, height: s.size + s.h }, { x: w.x + s.w / 2, y: w.y + s.h / 2 })) return null;
  const { x: f, y: v } = Ee(s, w), h = K(e, p);
  if (h && h.x === f && h.y === v) return { board: e };
  const y = F(e, [{ kind: "score_card", card: { id: t }, x: f, y: v }]);
  return "refused" in y ? { refused: y.refused.reason } : { board: y.workshop };
}
function We(e, t, d, o) {
  const i = /* @__PURE__ */ new Map();
  return (s) => {
    const c = Math.round(s.x) + ":" + Math.round(s.y);
    if (!i.has(c)) {
      const p = ae(e, t, d, s, o);
      i.size > 400 && i.clear(), i.set(c, p && "board" in p ? p.board : e);
    }
    return i.get(c);
  };
}
const He = {
  laneCues: !0,
  places: (e, t) => W(e, t),
  notes: (e, t, d, o) => ue(W(e, t).parts, e, d, o),
  editsBetween: qe,
  layer: (e) => ye(e, De),
  cardKeys: "Right puts it under the card above it, Left takes it out, Up and Down move it among its neighbours.",
  label(e, t) {
    const d = e.cards.find((i) => "card-" + i.id === t);
    if (!d) return null;
    const o = e.cards.find((i) => i.id === d.parentId);
    return d.label + (d.role ? ", " + d.role : "") + (o ? ", under " + o.label : ", in " + e.lanes.find((i) => i.id === d.laneId).label);
  },
  chooser(e, t, d, o = {}) {
    if (N(e, o) === "matrix") return We(e, t, d, o);
    const i = Le(e, t, o), s = Ie(e, t), c = s.map((m) => m.next), { main: p, tray: w } = R(e), f = e.cards.find((m) => m.id === t), v = N(e, o), h = c.length > 1 ? he(e, "card-" + t, d, (m) => we(W(m, o).parts), (m, k) => m.closest(c, { stickiness: 4 }).withFloating({ ghost: { opacity: 0.3 } }).whenFar(k, { gapIn: 40, gapOut: 56 })) : null, { parts: y } = W(e, o), z = new Set(V(e, t));
    let r, g;
    return (m) => {
      const k = i(m);
      if (k !== void 0) return k ?? e;
      const M = v === "outline" ? null : U(y, m, z);
      if (M) {
        const I = Re(e, v, M, m, y.find((x) => x.name === "card-" + M), t), a = s.find((x) => x.spot.laneId === I.laneId && x.spot.under === I.under && x.spot.before === I.before);
        if (a) return a.next;
      }
      if (ne(e, v, y, t, m)) {
        if (g === void 0 && (g = te(e, t)), g && "refused" in g) return e;
        const I = h ? h(m) : e;
        if (I.cards.find((a) => a.id === t)?.laneId === p) return I;
        if (g) return g.board;
      }
      const _ = h ? h(m) : e;
      return Be(_, e) ? f.laneId !== w && $(y.find((I) => I.name === "column-" + w), m) ? P(e, t, { laneId: w, under: null, before: null }) ?? e : $(y.find((I) => I.name === "column-" + p), m) && !U(y, m, /* @__PURE__ */ new Set()) ? (r === void 0 && (r = se(e, t)), r ?? e) : _ : _;
    };
  },
  refusalAt(e, t, d, o, i) {
    const s = N(e, i);
    if (s === "matrix") {
      const r = ae(e, t, d, o, i);
      return r && "refused" in r ? { laneId: R(e).main, reason: r.refused } : null;
    }
    const c = ce(e, o, i);
    if (c) {
      const r = F(e, [{ kind: "set_owner", card: { id: t }, owner: c }]);
      return "refused" in r ? { laneId: R(e).main, reason: r.refused.reason } : null;
    }
    const { parts: p } = W(e, i);
    if (ne(e, s, p, t, o)) {
      const r = te(e, t);
      return r && "refused" in r ? { laneId: R(e).main, reason: r.refused, ...r.override && { override: r.override } } : null;
    }
    if (s === "outline") return null;
    const w = U(p, o, new Set(V(e, t))), f = w && Q(e, s, w), v = e.cards.find((r) => r.id === t);
    if (!f || f === v.parentId) return null;
    const h = P(e, t, { laneId: R(e).main, under: f, before: null }), y = h && e.behaviour ? ie(e, h) : null, z = e.cards.find((r) => r.id === f);
    return y && "refused" in y ? {
      laneId: R(e).main,
      reason: y.refused.sentence,
      override: { edit: { kind: "nest_card", card: { id: t }, under: { id: f } }, to: "under " + (z?.label || "that card") }
    } : null;
  },
  noteUnder(e, t, d) {
    if (N(e, d) === "matrix") return null;
    const o = U(W(e, d).parts, t, /* @__PURE__ */ new Set());
    return o ? Q(e, N(e, d), o) : null;
  },
  keyEdit(e, t, d) {
    const o = e.cards.find((f) => "card-" + f.id === t);
    if (!o) return null;
    const i = K(e, o);
    if (e.nest?.layout === "matrix") {
      const f = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }, [v, h] = f[d.key] ?? [0, 0];
      if (!i || !v && !h) return null;
      const y = i.x + v, z = i.y + h;
      return y < 0 || y > 10 || z < 0 || z > 10 ? null : [{ kind: "score_card", card: { id: o.id }, x: y, y: z }];
    }
    const s = o.parentId ? B(e, o.parentId) : B(e, null, o.laneId), c = s.findIndex((f) => f.id === o.id), p = { id: o.id }, w = (f) => f ? { under: { id: f } } : { lane: { id: o.laneId } };
    switch (d.key) {
      case "ArrowRight":
        return c > 0 && o.laneId !== R(e).tray ? [{ kind: "nest_card", card: p, under: { id: s[c - 1].id } }] : null;
      case "ArrowLeft": {
        const f = e.cards.find((y) => y.id === o.parentId);
        if (!f) return null;
        const v = f.parentId ? B(e, f.parentId) : B(e, null, f.laneId), h = v[v.findIndex((y) => y.id === f.id) + 1];
        return [{ kind: "nest_card", card: p, ...w(f.parentId), ...h && { before: { id: h.id } } }];
      }
      case "ArrowUp":
        return c > 0 ? [{ kind: "nest_card", card: p, ...w(o.parentId), before: { id: s[c - 1].id } }] : null;
      case "ArrowDown":
        return c >= 0 && c < s.length - 1 ? [{ kind: "nest_card", card: p, ...w(o.parentId), ...s[c + 2] && { before: { id: s[c + 2].id } } }] : null;
    }
    return null;
  },
  handleDrag: () => null
};
xe("nest", He);
export {
  qe as nestEditsBetween,
  He as nestKit,
  W as nestLayout
};
