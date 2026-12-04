import { partNotes as ce, headlessDrag as ae, inside as K, tint as E, o as fe, w as ue, partsGeometry as he, registerBoardKit as pe } from "./boards.mjs";
import { createBoardLayer as me, applyWorkshopEdits as j, appearanceEditsBetween as we, H as b, layerInk as G } from "./workshop-model.mjs";
import { nestKids as R, nestAreas as D, nestSubtree as J, nestPlace as Q, checkNest as xe, nestLegal as ye, nestEmptyDrop as ge, nestRules as ke, nestRoots as te, nestCardText as Ie } from "./workshop-nest.mjs";
import { nestScores as F, nestAxes as ie, nestQuadrants as ze, quadrantOf as Me } from "./workshop-nest-plus.mjs";
const _e = {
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
}, Se = (e) => _e[e.role ?? ""] ?? "#fffdf6", B = 64, P = 8, W = 220, C = 84, ee = { "do-now": "#d5e9e3", plan: "#dedef4", later: "#f3eee0", skip: "#efd7dc" }, N = (e, t) => e.nest?.layout === "matrix" ? "matrix" : t.narrow ? "outline" : e.nest?.layout ?? "clusters", se = (e, t) => !t.narrow && !!e.nest?.owners?.length && e.nest?.layout === "tree";
function re(e) {
  const t = !!e.narrow, l = t ? Math.max(260, Math.min(358, (e.width ?? 358) - 16)) : 560;
  return { narrow: t, size: l, left: t ? 8 : W + 16, top: t ? 56 : C + 26, w: t ? 92 : 136, h: t ? 34 : 44 };
}
function Ae(e, t, l, s = 0) {
  const i = e.left + t / 10 * e.size, r = e.top + (10 - l) / 10 * e.size;
  return { x: Math.min(e.left + e.size - e.w, Math.max(e.left, i - e.w / 2 + s)), y: Math.min(e.top + e.size - e.h, Math.max(e.top, r - e.h / 2 + s)) };
}
function ve(e, t) {
  const l = (s) => Math.max(0, Math.min(10, Math.round(s)));
  return { x: l((t.x + e.w / 2 - e.left) / e.size * 10), y: l(10 - (t.y + e.h / 2 - e.top) / e.size * 10) };
}
function V(e, t) {
  const l = [], s = (i, r) => {
    l.push({ card: i, depth: r });
    for (const c of R(e, i.id)) s(c, r + 1);
  };
  for (const i of te(e, t)) s(i, 0);
  return l;
}
const ne = (e, t) => ue(Ie(e, t), t);
function L(e, t = {}) {
  const l = N(e, t), { main: s, tray: i } = D(e), r = [], c = (o, a, _, I, z) => {
    r.push({ name: "lane-" + o, x: a, y: _, width: I - b, height: 40, text: e.lanes.find((k) => k.id === o).label, fill: o === i ? "#e9e5da" : "#d5e9e3", fontSize: 16 }), r.push({ name: "caption-" + o, x: a, y: _ + 44, width: I, height: 26, text: z, fill: "transparent", lineWidth: 0, fontSize: 14 });
  }, m = (o) => ke.caption(e, o), w = (o, a, _, I, z = B) => r.push({ name: "card-" + o.id, x: a, y: _, width: I, height: z, text: ne(e, o), fill: Se(o), fontSize: 14 });
  if (l === "matrix") {
    const o = re(t), a = ie(e), _ = (f) => (e.behaviour?.rules ?? []).find((g) => g.on && g.kind === "quadrant" && g.quadrant === f);
    for (const f of ze) {
      const g = o.left + (f.high[0] ? o.size / 2 : 0), O = o.top + (f.high[1] ? 0 : o.size / 2), S = e.cards.filter((H) => Me(e, H) === f.id).length, v = _(f.id);
      r.push({ name: "column-q-" + f.id, x: g, y: O, width: o.size / 2, height: o.size / 2, fill: E(ee[f.id], 0.35), line: E(ee[f.id], 0.1) }), r.push({
        name: "caption-q-" + f.id,
        x: g + 6,
        y: O + (f.high[1] ? 6 : o.size / 2 - 32),
        width: o.size / 2 - 12 - b,
        height: 26,
        fill: "transparent",
        lineWidth: 0,
        fontSize: o.narrow ? 12 : 14,
        text: f.label + " · " + (v ? S + " / " + v.max : String(S)),
        ...v && S > v.max && { ink: fe.ink }
      });
    }
    r.push({ name: "caption-axis-y", x: o.left, y: o.top - 26, width: 200, height: 22, text: "↑ " + a.y.label, fill: "transparent", lineWidth: 0, fontSize: 13 }), r.push({ name: "caption-axis-x", x: o.left + o.size - 200, y: o.top + o.size + 4, width: 200, height: 22, text: a.x.label + " →", fill: "transparent", lineWidth: 0, fontSize: 13 });
    const I = /* @__PURE__ */ new Map();
    for (const f of e.cards) {
      const g = F(e, f);
      if (!g) continue;
      const O = g.x + ":" + g.y, S = (I.get(O) ?? 0) * 8;
      I.set(O, (I.get(O) ?? 0) + 1);
      const v = Ae(o, g.x, g.y, S);
      r.push({ name: "card-" + f.id, x: v.x, y: v.y, width: o.w, height: o.h, text: ne(e, f), fill: "#fffdf6", fontSize: o.narrow ? 11 : 13 });
    }
    const z = V(e, i);
    let k, A;
    if (o.narrow) {
      let f = o.top + o.size + 34;
      c(i, 8, f, o.size, m(i)), f += 76, z.forEach(({ card: g }) => {
        w(g, 8, f, o.size, 40), f += 46;
      }), k = o.size + 16, A = f + 10, r.unshift({ name: "column-" + i, x: 2, y: o.top + o.size + 30, width: k - 4, height: A - o.top - o.size - 30, fill: E("#e9e5da", 0.5), line: E("#e9e5da", 0.1) });
    } else
      c(i, 8, 6, W - 16, m(i)), z.forEach(({ card: f }, g) => w(f, 8, C + g * (B + P), W - 16)), k = o.left + o.size + 16, A = Math.max(C + Math.max(1, z.length + 1) * (B + P), o.top + o.size + 34), r.unshift({ name: "column-" + i, x: 2, y: 0, width: W - 4, height: A, fill: E("#e9e5da", 0.5), line: E("#e9e5da", 0.1) });
    return c(s, o.left, o.narrow ? 0 : 6, o.narrow ? o.size : Math.min(o.size, 640), m(s)), r.splice(r.findIndex((f) => f.name === "caption-" + s), 1), r.unshift({ name: "column-" + s, x: o.left - 6, y: (o.narrow, 0), width: o.size + 12, height: o.top + o.size + 30, fill: E("#d5e9e3", 0.75), line: E("#d5e9e3", 0.1) }), { parts: r, width: k, height: A };
  }
  if (l === "outline") {
    const o = Math.max(300, t.width ?? 358);
    let a = 0;
    for (const _ of [s, i]) {
      const I = a;
      c(_, 8, a + 6, o - 16, m(_)), a += 82;
      for (const { card: z, depth: k } of V(e, _))
        w(z, 8 + 20 * k, a, o - 16 - 20 * k, 44), a += 52;
      a += 44, r.unshift({ name: "column-" + _, x: 2, y: I, width: o - 4, height: a - I, fill: E(_ === i ? "#e9e5da" : "#d5e9e3", 0.6), line: E("#d5e9e3", 0.1) }), a += 10;
    }
    return { parts: r, width: o, height: a };
  }
  const u = V(e, i);
  c(i, 8, 6, W - 16, m(i)), u.forEach(({ card: o }, a) => w(o, 8, C + a * (B + P), W - 16));
  const M = C + Math.max(1, u.length + 1) * (B + P), h = W + 16;
  let x, y;
  if (l === "clusters") {
    const _ = te(e, s);
    let I = C, z = 0;
    _.forEach((k, A) => {
      A && A % 4 === 0 && (I += z + 16, z = 0);
      const f = h + A % 4 * 220;
      let g = I;
      const O = (S, v) => {
        w(S, f + 12 * v, g, 208 - 12 * v, v ? B : 56), g += (v ? B : 56) + 6;
        for (const H of R(e, S.id)) O(H, v + 1);
      };
      O(k, 0), z = Math.max(z, g - I);
    }), x = h + 4 * 220 + 8, y = Math.max(M, I + z + B + 40), c(s, h, 6, Math.min(x - h - 8, 640), m(s));
  } else {
    const a = B + 44, _ = se(e, t) ? e.nest.owners : [], I = C + (_.length ? 64 : 0);
    _.forEach((f, g) => {
      const O = e.cards.filter((S) => S.owner === f.id).length;
      r.push({ name: "caption-owner-" + f.id, x: h + g * 152, y: C - 4, width: 140, height: 52, text: f.label + `
` + O, fill: "#f3eee0", fontSize: 14 });
    });
    let z = 0, k = 0;
    const A = (f, g) => {
      k = Math.max(k, g);
      const S = R(e, f.id).map((H) => A(H, g + 1)), v = S.length ? (S[0] + S[S.length - 1]) / 2 : z++;
      return w(f, h + v * 192, I + g * a, 176), v;
    };
    for (const f of R(e, null, s)) A(f, 0);
    x = h + Math.max(3, z, _.length * 152 / 192) * 192 + 8, y = Math.max(M, I + (k + 1) * a + 56), c(s, h, 6, Math.min(x - h - 8, 640), m(s));
  }
  return r.unshift(
    { name: "column-" + s, x: h - 6, y: 0, width: x - h + 4, height: y, fill: E("#d5e9e3", 0.75), line: E("#d5e9e3", 0.1) },
    { name: "column-" + i, x: 2, y: 0, width: W - 4, height: y, fill: E("#e9e5da", 0.5), line: E("#e9e5da", 0.1) }
  ), { parts: r, width: x, height: y };
}
function Oe(e, t) {
  if (N(e, t.layout) !== "tree") return [];
  const { parts: l } = L(e, t.layout), s = new Map(l.map((i) => [i.name, i]));
  return e.cards.flatMap((i) => {
    const r = i.parentId && s.get("card-" + i.parentId), c = s.get("card-" + i.id);
    if (!r || !c) return [];
    const m = r.x + r.width / 2, w = r.y + r.height, u = c.x + c.width / 2, M = c.y, h = (w + M) / 2;
    return [{ t: "path", d: `M ${m} ${w} V ${h} H ${u} V ${M}`, color: G.week, width: 2 }];
  }).concat($e(e, s));
}
function $e(e, t) {
  if (e.truth?.t !== "parents") return [];
  const l = [];
  for (const [s, i] of Object.entries(e.truth.parent)) {
    if (i === null) continue;
    const r = e.cards.find((a) => a.id === s), c = t.get("card-" + i), m = t.get("card-" + s);
    if (!r || !c || !m) continue;
    const w = c.x + c.width / 2, u = c.y + c.height, M = m.x + m.width / 2, h = m.y;
    if (r.parentId === i) {
      const a = (u + h) / 2;
      l.push({ t: "path", d: `M ${w} ${u} V ${a} H ${M} V ${h}`, color: G.accept, width: 5, strokeOpacity: 0.35, role: "truth-ghost" });
      continue;
    }
    const x = m.x + m.width / 2, y = m.y, o = Math.atan2(u - y, w - x) * 180 / Math.PI;
    l.push({ t: "path", d: `M ${x} ${y} L ${w} ${u}`, color: G.refuse, width: 2, dash: "6 6", role: "truth-hint", arrow: { x: w, y: u, angle: o } });
  }
  return l;
}
function T(e, t, l) {
  for (let s = e.length - 1; s >= 0; s--) {
    const i = e[s];
    if (i.name.startsWith("card-") && !l.has(i.name.slice(5)) && K(i, t)) return i.name.slice(5);
  }
  return null;
}
function Y(e, t, l) {
  const s = e.cards.find((i) => i.id === l);
  return s.laneId === D(e).tray ? null : t === "tree" || !s.parentId || e.cards.some((i) => i.parentId === l) ? l : s.parentId;
}
function Ee(e, t, l, s, i, r) {
  const c = e.cards.find((h) => h.id === l);
  if (Y(e, t, l) === l) return { laneId: c.laneId, under: l, before: null };
  const w = c.parentId ?? null, u = (w ? R(e, w) : R(e, null, c.laneId)).filter((h) => h.id !== r), M = s.y > i.y + i.height / 2;
  return { laneId: c.laneId, under: w, before: M ? u[u.findIndex((h) => h.id === l) + 1]?.id ?? null : l };
}
const Re = (e, t) => e === t || JSON.stringify(e.cards) === JSON.stringify(t.cards);
function De(e, t) {
  const l = [], s = new Set((e.nest?.aliases ?? []).map(([n]) => n));
  for (const [n, d] of t.nest?.aliases ?? [])
    !s.has(n) && e.cards.some((p) => p.id === n) && !t.cards.some((p) => p.id === n) && l.push({ kind: "merge_cards", card: { id: n }, into: { id: d } });
  let i = e;
  if (l.length) {
    const n = j(e, l);
    "refused" in n || (i = n.workshop);
  }
  const r = new Map(i.cards.map((n) => [n.id, n])), c = /* @__PURE__ */ new Set(), m = [], w = [], u = [], M = [], h = [], x = [], y = [];
  for (const n of t.cards) {
    if (r.has(n.id) || n.parentId || n.role !== "pile") continue;
    const d = t.cards.filter((p) => p.parentId === n.id);
    d.length !== 1 || !r.has(d[0].id) || (m.push({ kind: "start_pile", card: { id: d[0].id }, ...n.label !== "New pile" && { label: n.label } }), c.add(n.id).add(d[0].id));
  }
  for (const n of i.cards) t.cards.some((d) => d.id === n.id) || w.push({ kind: "remove_card", card: { id: n.id } });
  for (const n of t.nest?.fields ?? [])
    (i.nest?.fields ?? []).some((d) => d.id === n.id) || u.push({ kind: "add_field", label: n.label, ...n.currency && { currency: n.currency }, ...n.flag && { flag: !0 } });
  for (const n of t.nest?.fields ?? []) {
    const d = (i.nest?.fields ?? []).find((p) => p.id === n.id);
    d && d.label !== n.label && u.push({ kind: "rename_field", field: n.id, label: n.label });
  }
  for (const n of t.nest?.owners ?? []) (i.nest?.owners ?? []).some((d) => d.id === n.id) || u.push({ kind: "add_owner", label: n.label });
  t.nest && i.nest?.layout !== t.nest.layout && u.push({ kind: "set_layout", layout: t.nest.layout });
  const o = ie(t), a = new Set(o ? t.cards.filter((n) => {
    const d = r.get(n.id), p = F(t, n);
    if (!p || c.has(n.id)) return !1;
    const $ = d && F(i, d);
    return !$ || $.x !== p.x || $.y !== p.y;
  }).map((n) => n.id) : []), _ = [...a].map((n) => {
    const d = F(t, t.cards.find((p) => p.id === n));
    return { kind: "score_card", card: { id: n }, x: d.x, y: d.y };
  }), I = t.cards.filter((n) => !r.has(n.id) && !c.has(n.id)), z = /* @__PURE__ */ new Set();
  for (; z.size < I.length; ) {
    const n = I.filter((d) => !z.has(d.id) && (!d.parentId || !I.some((p) => p.id === d.parentId) || z.has(d.parentId)));
    if (!n.length) break;
    for (const d of n)
      z.add(d.id), M.push({
        kind: "add_card",
        lane: { id: d.laneId },
        label: d.label,
        ...d.parentId && { under: { id: d.parentId } },
        ...d.role && { role: d.role },
        ...d.source && { source: d.source }
      });
  }
  const k = (n) => {
    let d = 0;
    for (let p = t.cards.find(($) => $.id === n); p?.parentId && d < 12; p = t.cards.find(($) => $.id === p.parentId)) d++;
    return d;
  }, A = (n, d) => (d.parentId ? R(n, d.parentId) : R(n, null, d.laneId)).map((p) => p.id), f = t.cards.filter((n) => {
    const d = r.get(n.id);
    if (!d || c.has(n.id) || a.has(n.id)) return !1;
    if (d.parentId !== n.parentId || d.laneId !== n.laneId && !n.parentId) return !0;
    const p = A(t, n).filter((q) => r.has(q)), $ = A(i, d).filter((q) => p.includes(q));
    return p[p.indexOf(n.id) - 1] !== $[$.indexOf(n.id) - 1];
  }), g = new Map(f.map((n) => [n.id, A(t, n).indexOf(n.id)]));
  f.sort((n, d) => k(n.id) - k(d.id) || (n.parentId ?? n.laneId).localeCompare(d.parentId ?? d.laneId) || g.get(d.id) - g.get(n.id));
  for (const n of f) {
    const d = A(t, n), p = d[d.indexOf(n.id) + 1];
    h.push({ kind: "nest_card", card: { id: n.id }, ...n.parentId ? { under: { id: n.parentId } } : { lane: { id: n.laneId } }, ...p && { before: { id: p } } });
  }
  for (const n of t.cards) {
    const d = r.get(n.id);
    !d || c.has(n.id) || (d.label !== n.label && y.push({ kind: "rename_card", card: { id: n.id }, label: n.label }), n.role && d.role !== n.role && x.push({ kind: "set_role", card: { id: n.id }, role: n.role }), n.source && d.source !== n.source && y.push({ kind: "set_source", card: { id: n.id }, source: n.source }));
  }
  for (const n of t.cards) {
    const d = r.get(n.id);
    for (const p of /* @__PURE__ */ new Set([...Object.keys(d?.fields ?? {}), ...Object.keys(n.fields ?? {})]))
      a.has(n.id) && (p === o.x.id || p === o.y.id) || d?.fields?.[p] !== n.fields?.[p] && y.push({ kind: "set_field", card: { id: n.id }, field: p, value: n.fields?.[p] ?? null });
  }
  const O = [], S = /* @__PURE__ */ new Map(), v = (n) => {
    if (S.has(n.id)) return S.get(n.id);
    const d = t.cards.find(($) => $.id === n.parentId), p = r.has(n.id) ? r.get(n.id).owner : d ? r.has(d.id) ? r.get(d.id).owner : v(d) : void 0;
    return S.set(n.id, p), p;
  };
  t.cards.forEach(v);
  for (const n of [...t.cards].sort((d, p) => k(d.id) - k(p.id))) {
    const d = S.get(n.id);
    if (!n.owner || n.owner === d) continue;
    const $ = J(t, n.id).slice(1).filter((q) => S.get(q) === d && t.cards.find((le) => le.id === q).owner === n.owner);
    O.push({ kind: "set_owner", card: { id: n.id }, owner: n.owner, carry: $.map((q) => ({ id: q })) });
    for (const q of [n.id, ...$]) S.set(q, n.owner);
  }
  for (const n of t.lanes) {
    const d = i.lanes.find((p) => p.id === n.id);
    d && d.label !== n.label && y.push({ kind: "rename_lane", lane: { id: n.id }, label: n.label });
  }
  e.title !== t.title && y.push({ kind: "rename_workshop", title: t.title });
  const H = [...l, ...m, ...w, ...u, ...M], X = [..._, ...y, ...O, ...we(e, t)], U = [...H, ...h, ...x, ...X];
  if (!h.length || !x.length) return U;
  const Z = [...H, ...x, ...h, ...X];
  return "refused" in j(e, U) && !("refused" in j(e, Z)) ? Z : U;
}
function oe(e, t, l) {
  if (!se(e, l)) return null;
  const s = L(e, l).parts.find((i) => i.name.startsWith("caption-owner-") && K(i, t));
  return s ? s.name.slice(14) : null;
}
function qe(e, t, l) {
  const s = /* @__PURE__ */ new Map();
  return (i) => {
    const r = oe(e, i, l);
    if (r) {
      if (!s.has(r)) {
        const c = j(e, [{ kind: "set_owner", card: { id: t }, owner: r }]);
        s.set(r, "refused" in c ? null : c.workshop);
      }
      return s.get(r);
    }
  };
}
function de(e, t, l, s, i) {
  const r = re(i), { parts: c } = L(e, i), m = e.cards.find((y) => y.id === t);
  if (m.laneId !== D(e).tray && K(c.find((y) => y.name === "column-" + D(e).tray), s)) {
    const y = Q(e, t, { laneId: D(e).tray, under: null, before: null });
    return y ? { board: y } : null;
  }
  const w = { x: s.x - l.x, y: s.y - l.y };
  if (!K({ x: r.left - r.w / 2, y: r.top - r.h / 2, width: r.size + r.w, height: r.size + r.h }, { x: w.x + r.w / 2, y: w.y + r.h / 2 })) return null;
  const { x: u, y: M } = ve(r, w), h = F(e, m);
  if (h && h.x === u && h.y === M) return { board: e };
  const x = j(e, [{ kind: "score_card", card: { id: t }, x: u, y: M }]);
  return "refused" in x ? { refused: x.refused.reason } : { board: x.workshop };
}
function Be(e, t, l, s) {
  const i = /* @__PURE__ */ new Map();
  return (r) => {
    const c = Math.round(r.x) + ":" + Math.round(r.y);
    if (!i.has(c)) {
      const m = de(e, t, l, r, s);
      i.size > 400 && i.clear(), i.set(c, m && "board" in m ? m.board : e);
    }
    return i.get(c);
  };
}
const Le = {
  laneCues: !0,
  places: (e, t) => L(e, t),
  notes: (e, t, l, s) => ce(L(e, t).parts, e, l, s),
  editsBetween: De,
  layer: (e) => me(e, Oe),
  cardKeys: "Right puts it under the card above it, Left takes it out, Up and Down move it among its neighbours.",
  label(e, t) {
    const l = e.cards.find((i) => "card-" + i.id === t);
    if (!l) return null;
    const s = e.cards.find((i) => i.id === l.parentId);
    return l.label + (l.role ? ", " + l.role : "") + (s ? ", under " + s.label : ", in " + e.lanes.find((i) => i.id === l.laneId).label);
  },
  chooser(e, t, l, s = {}) {
    if (N(e, s) === "matrix") return Be(e, t, l, s);
    const i = qe(e, t, s), r = ye(e, t), c = r.map((a) => a.next), { main: m, tray: w } = D(e), u = e.cards.find((a) => a.id === t), M = N(e, s), h = c.length > 1 ? ae(e, "card-" + t, l, (a) => he(L(a, s).parts), (a, _) => a.closest(c, { stickiness: 4 }).withFloating({ ghost: { opacity: 0.3 } }).whenFar(_, { gapIn: 40, gapOut: 56 })) : null, { parts: x } = L(e, s), y = new Set(J(e, t));
    let o;
    return (a) => {
      const _ = i(a);
      if (_ !== void 0) return _ ?? e;
      const I = M === "outline" ? null : T(x, a, y);
      if (I) {
        const k = Ee(e, M, I, a, x.find((f) => f.name === "card-" + I), t), A = r.find((f) => f.spot.laneId === k.laneId && f.spot.under === k.under && f.spot.before === k.before);
        if (A) return A.next;
      }
      const z = h ? h(a) : e;
      return Re(z, e) ? u.laneId !== w && K(x.find((k) => k.name === "column-" + w), a) ? Q(e, t, { laneId: w, under: null, before: null }) ?? e : K(x.find((k) => k.name === "column-" + m), a) && !T(x, a, /* @__PURE__ */ new Set()) ? (o === void 0 && (o = ge(e, t)), o ?? e) : z : z;
    };
  },
  refusalAt(e, t, l, s, i) {
    const r = N(e, i);
    if (r === "matrix") {
      const o = de(e, t, l, s, i);
      return o && "refused" in o ? { laneId: D(e).main, reason: o.refused } : null;
    }
    const c = oe(e, s, i);
    if (c) {
      const o = j(e, [{ kind: "set_owner", card: { id: t }, owner: c }]);
      return "refused" in o ? { laneId: D(e).main, reason: o.refused.reason } : null;
    }
    if (r === "outline") return null;
    const { parts: m } = L(e, i), w = T(m, s, new Set(J(e, t))), u = w && Y(e, r, w), M = e.cards.find((o) => o.id === t);
    if (!u || u === M.parentId) return null;
    const h = Q(e, t, { laneId: D(e).main, under: u, before: null }), x = h && e.behaviour ? xe(e, h) : null, y = e.cards.find((o) => o.id === u);
    return x && "refused" in x ? {
      laneId: D(e).main,
      reason: x.refused.sentence,
      override: { edit: { kind: "nest_card", card: { id: t }, under: { id: u } }, to: "under " + (y?.label || "that card") }
    } : null;
  },
  noteUnder(e, t, l) {
    if (N(e, l) === "matrix") return null;
    const s = T(L(e, l).parts, t, /* @__PURE__ */ new Set());
    return s ? Y(e, N(e, l), s) : null;
  },
  keyEdit(e, t, l) {
    const s = e.cards.find((u) => "card-" + u.id === t);
    if (!s) return null;
    const i = F(e, s);
    if (e.nest?.layout === "matrix") {
      const u = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }, [M, h] = u[l.key] ?? [0, 0];
      if (!i || !M && !h) return null;
      const x = i.x + M, y = i.y + h;
      return x < 0 || x > 10 || y < 0 || y > 10 ? null : [{ kind: "score_card", card: { id: s.id }, x, y }];
    }
    const r = s.parentId ? R(e, s.parentId) : R(e, null, s.laneId), c = r.findIndex((u) => u.id === s.id), m = { id: s.id }, w = (u) => u ? { under: { id: u } } : { lane: { id: s.laneId } };
    switch (l.key) {
      case "ArrowRight":
        return c > 0 && s.laneId !== D(e).tray ? [{ kind: "nest_card", card: m, under: { id: r[c - 1].id } }] : null;
      case "ArrowLeft": {
        const u = e.cards.find((x) => x.id === s.parentId);
        if (!u) return null;
        const M = u.parentId ? R(e, u.parentId) : R(e, null, u.laneId), h = M[M.findIndex((x) => x.id === u.id) + 1];
        return [{ kind: "nest_card", card: m, ...w(u.parentId), ...h && { before: { id: h.id } } }];
      }
      case "ArrowUp":
        return c > 0 ? [{ kind: "nest_card", card: m, ...w(s.parentId), before: { id: r[c - 1].id } }] : null;
      case "ArrowDown":
        return c >= 0 && c < r.length - 1 ? [{ kind: "nest_card", card: m, ...w(s.parentId), ...r[c + 2] && { before: { id: r[c + 2].id } } }] : null;
    }
    return null;
  },
  handleDrag: () => null
};
pe("nest", Le);
export {
  De as nestEditsBetween,
  Le as nestKit,
  L as nestLayout
};
