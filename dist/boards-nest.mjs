import { partNotes as me, headlessDrag as we, inside as U, tint as R, o as xe, w as ye, partsGeometry as ge, registerBoardKit as ke } from "./boards.mjs";
import { createBoardLayer as Ie, applyWorkshopEdits as P, appearanceEditsBetween as Me, H as ee, layerInk as b } from "./workshop-model.mjs";
import { nestKids as T, nestAreas as D, nestSubtree as Y, nestPlace as Q, checkNest as re, nestLegal as oe, nestEmptyDrop as le, nestRules as ze, nestRoots as de, nestCardText as Se } from "./workshop-nest.mjs";
import { nestScores as F, nestAxes as ce, nestQuadrants as _e, quadrantOf as ve } from "./workshop-nest-plus.mjs";
const Oe = {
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
}, Ae = (e) => Oe[e.role ?? ""] ?? "#fffdf6", C = 64, G = 8, K = 220, j = 84, Ee = 1.3, Be = 1.35, Le = 54, $e = 30, ne = { "do-now": "#d5e9e3", plan: "#dedef4", later: "#f3eee0", skip: "#efd7dc" }, W = (e, t) => e.nest?.layout === "matrix" ? "matrix" : t.narrow ? "outline" : e.nest?.layout ?? "clusters", ae = (e, t) => !t.narrow && !!e.nest?.owners?.length && e.nest?.layout === "tree";
function fe(e) {
  const t = !!e.narrow, l = t ? Math.max(260, Math.min(358, (e.width ?? 358) - 16)) : 560;
  return { narrow: t, size: l, left: t ? 8 : K + 16, top: t ? 56 : j + 26, w: t ? 92 : 136, h: t ? 34 : 44 };
}
function De(e, t, l, i = 0) {
  const s = e.left + t / 10 * e.size, r = e.top + (10 - l) / 10 * e.size;
  return { x: Math.min(e.left + e.size - e.w, Math.max(e.left, s - e.w / 2 + i)), y: Math.min(e.top + e.size - e.h, Math.max(e.top, r - e.h / 2 + i)) };
}
function Re(e, t) {
  const l = (i) => Math.max(0, Math.min(10, Math.round(i)));
  return { x: l((t.x + e.w / 2 - e.left) / e.size * 10), y: l(10 - (t.y + e.h / 2 - e.top) / e.size * 10) };
}
function X(e, t) {
  const l = [], i = (s, r) => {
    l.push({ card: s, depth: r });
    for (const h of T(e, s.id)) i(h, r + 1);
  };
  for (const s of de(e, t)) i(s, 0);
  return l;
}
const te = (e, t) => ye(Se(e, t), t);
function H(e, t = {}) {
  const l = W(e, t), { main: i, tray: s } = D(e), r = [], h = t.lesson && l === "tree" ? Ee : t.lesson && l === "outline" ? Be : 1, a = (d) => Math.round(d * h), x = !!t.lesson && l === "outline", c = (d, g, S, v, z) => {
    r.push({ name: "lane-" + d, x: g, y: S, width: v - ee, height: a(40), text: e.lanes.find((E) => E.id === d).label, fill: d === s ? "#e9e5da" : "#d5e9e3", fontSize: a(16) }), r.push({ name: "caption-" + d, x: g, y: S + a(x ? 41 : 44), width: v, height: a(26), text: z, fill: "transparent", lineWidth: 0, fontSize: a(14) });
  }, y = (d) => ze.caption(e, d), u = (d, g, S, v, z = C) => r.push({ name: "card-" + d.id, x: g, y: S, width: v, height: z, text: te(e, d), fill: Ae(d), fontSize: a(14) });
  if (l === "matrix") {
    const d = fe(t), g = ce(e), S = (m) => (e.behaviour?.rules ?? []).find((n) => n.on && n.kind === "quadrant" && n.quadrant === m);
    for (const m of _e) {
      const n = d.left + (m.high[0] ? d.size / 2 : 0), o = d.top + (m.high[1] ? 0 : d.size / 2), f = e.cards.filter((L) => ve(e, L) === m.id).length, I = S(m.id);
      r.push({ name: "column-q-" + m.id, x: n, y: o, width: d.size / 2, height: d.size / 2, fill: R(ne[m.id], 0.35), line: R(ne[m.id], 0.1) }), r.push({
        name: "caption-q-" + m.id,
        x: n + 6,
        y: o + (m.high[1] ? 6 : d.size / 2 - 32),
        width: d.size / 2 - 12 - ee,
        height: 26,
        fill: "transparent",
        lineWidth: 0,
        fontSize: d.narrow ? 12 : 14,
        text: m.label + " · " + (I ? f + " / " + I.max : String(f)),
        ...I && f > I.max && { ink: xe.ink }
      });
    }
    r.push({ name: "caption-axis-y", x: d.left, y: d.top - 26, width: 200, height: 22, text: "↑ " + g.y.label, fill: "transparent", lineWidth: 0, fontSize: 13 }), r.push({ name: "caption-axis-x", x: d.left + d.size - 200, y: d.top + d.size + 4, width: 200, height: 22, text: g.x.label + " →", fill: "transparent", lineWidth: 0, fontSize: 13 });
    const v = /* @__PURE__ */ new Map();
    for (const m of e.cards) {
      const n = F(e, m);
      if (!n) continue;
      const o = n.x + ":" + n.y, f = (v.get(o) ?? 0) * 8;
      v.set(o, (v.get(o) ?? 0) + 1);
      const I = De(d, n.x, n.y, f);
      r.push({ name: "card-" + m.id, x: I.x, y: I.y, width: d.w, height: d.h, text: te(e, m), fill: "#fffdf6", fontSize: d.narrow ? 11 : 13 });
    }
    const z = X(e, s);
    let E, A;
    if (d.narrow) {
      let m = d.top + d.size + 34;
      c(s, 8, m, d.size, y(s)), m += 76, z.forEach(({ card: n }) => {
        u(n, 8, m, d.size, 40), m += 46;
      }), E = d.size + 16, A = m + 10, r.unshift({ name: "column-" + s, x: 2, y: d.top + d.size + 30, width: E - 4, height: A - d.top - d.size - 30, fill: R("#e9e5da", 0.5), line: R("#e9e5da", 0.1) });
    } else
      c(s, 8, 6, K - 16, y(s)), z.forEach(({ card: m }, n) => u(m, 8, j + n * (C + G), K - 16)), E = d.left + d.size + 16, A = Math.max(j + Math.max(1, z.length + 1) * (C + G), d.top + d.size + 34), r.unshift({ name: "column-" + s, x: 2, y: 0, width: K - 4, height: A, fill: R("#e9e5da", 0.5), line: R("#e9e5da", 0.1) });
    return c(i, d.left, d.narrow ? 0 : 6, d.narrow ? d.size : Math.min(d.size, 640), y(i)), r.splice(r.findIndex((m) => m.name === "caption-" + i), 1), r.unshift({ name: "column-" + i, x: d.left - 6, y: (d.narrow, 0), width: d.size + 12, height: d.top + d.size + 30, fill: R("#d5e9e3", 0.75), line: R("#d5e9e3", 0.1) }), { parts: r, width: E, height: A };
  }
  if (l === "outline") {
    const d = Math.max(300, t.width ?? 358);
    let g = 0;
    const S = !!t.lesson, v = a(S ? 48 : 52);
    for (const z of [i, s]) {
      const E = g;
      c(z, 8, g + 6, d - 16, y(z)), g += a(S ? 76 : 82);
      const A = X(e, z);
      if (S && z === s) {
        const m = Math.floor((d - 24) / 2);
        A.forEach(({ card: n }, o) => u(n, 8 + o % 2 * (m + 8), g + Math.floor(o / 2) * v, m, a(44))), g += Math.ceil(A.length / 2) * v;
      } else
        for (const { card: m, depth: n } of A)
          u(m, 8 + 20 * n, g, d - 16 - 20 * n, a(44)), g += v;
      g += a(S ? 12 : 44), r.unshift({ name: "column-" + z, x: 2, y: E, width: d - 4, height: g - E, fill: R(z === s ? "#e9e5da" : "#d5e9e3", 0.6), line: R("#d5e9e3", 0.1) }), g += 10;
    }
    return { parts: r, width: d, height: g };
  }
  const p = !!t.lesson && l === "tree", w = a(K), k = a(j), B = a(p ? Le : C), q = X(e, s), M = !!t.lesson && !q.length;
  c(s, 8, 6, w - 16, y(s)), q.forEach(({ card: d }, g) => u(d, 8, k + g * (B + G), w - 16, B));
  const N = M ? k + 8 : k + Math.max(1, q.length + (p ? 0 : 1)) * (B + G), O = w + 16;
  let $, _;
  if (l === "clusters") {
    const S = de(e, i);
    let v = j, z = 0;
    S.forEach((E, A) => {
      A && A % 4 === 0 && (v += z + 16, z = 0);
      const m = O + A % 4 * 220;
      let n = v;
      const o = (f, I) => {
        u(f, m + 12 * I, n, 208 - 12 * I, I ? C : 56), n += (I ? C : 56) + 6;
        for (const L of T(e, f.id)) o(L, I + 1);
      };
      o(E, 0), z = Math.max(z, n - v);
    }), $ = O + 4 * 220 + 8, _ = Math.max(N, v + z + C + 40), c(i, O, 6, Math.min($ - O - 8, 640), y(i));
  } else {
    const d = a(192), g = B + a(p ? $e : 44), S = ae(e, t) ? e.nest.owners : [], v = k + (S.length ? 64 : 0);
    S.forEach((m, n) => {
      const o = e.cards.filter((f) => f.owner === m.id).length;
      r.push({ name: "caption-owner-" + m.id, x: O + n * 152, y: j - 4, width: 140, height: 52, text: m.label + `
` + o, fill: "#f3eee0", fontSize: 14 });
    });
    let z = 0, E = 0;
    const A = (m, n) => {
      E = Math.max(E, n);
      const f = T(e, m.id).map((L) => A(L, n + 1)), I = f.length ? (f[0] + f[f.length - 1]) / 2 : z++;
      return u(m, O + I * d, v + n * g, a(176), B), I;
    };
    for (const m of T(e, null, i)) A(m, 0);
    $ = O + Math.max(3, z, S.length * 152 / d) * d + 8, _ = Math.max(N, v + (E + 1) * g + a(p ? 24 : 56)), c(i, O, 6, Math.min($ - O - 8, 640), y(i));
  }
  return r.unshift(
    { name: "column-" + i, x: O - 6, y: 0, width: $ - O + 4, height: _, fill: R("#d5e9e3", 0.75), line: R("#d5e9e3", 0.1) },
    { name: "column-" + s, x: 2, y: 0, width: w - 4, height: M ? N : _, fill: R("#e9e5da", 0.5), line: R("#e9e5da", 0.1), ...M && { borderStyle: "dashed" } }
  ), { parts: r, width: $, height: _ };
}
function Te(e, t) {
  if (W(e, t.layout) !== "tree") return [];
  const { parts: l } = H(e, t.layout), i = new Map(l.map((s) => [s.name, s]));
  return e.cards.flatMap((s) => {
    const r = s.parentId && i.get("card-" + s.parentId), h = i.get("card-" + s.id);
    if (!r || !h) return [];
    const a = r.x + r.width / 2, x = r.y + r.height, c = h.x + h.width / 2, y = h.y, u = (x + y) / 2;
    return [{ t: "path", d: `M ${a} ${x} V ${u} H ${c} V ${y}`, color: b.week, width: 2 }];
  }).concat(Ne(e, i));
}
function Ne(e, t) {
  if (e.truth?.t !== "parents") return [];
  const l = [];
  for (const [i, s] of Object.entries(e.truth.parent)) {
    if (s === null) continue;
    const r = e.cards.find((B) => B.id === i), h = t.get("card-" + s), a = t.get("card-" + i);
    if (!r || !h || !a) continue;
    const x = h.x + h.width / 2, c = h.y + h.height, y = a.x + a.width / 2, u = a.y;
    if (r.parentId === s) {
      const B = (c + u) / 2;
      l.push({ t: "path", d: `M ${x} ${c} V ${B} H ${y} V ${u}`, color: b.accept, width: 5, strokeOpacity: 0.35, role: "truth-ghost" });
      continue;
    }
    const p = a.x + a.width / 2, w = a.y, k = Math.atan2(c - w, x - p) * 180 / Math.PI;
    l.push({ t: "path", d: `M ${p} ${w} L ${x} ${c}`, color: b.refuse, width: 2, dash: "6 6", role: "truth-hint", arrow: { x, y: c, angle: k } });
  }
  return l;
}
function V(e, t, l) {
  for (let i = e.length - 1; i >= 0; i--) {
    const s = e[i];
    if (s.name.startsWith("card-") && !l.has(s.name.slice(5)) && U(s, t)) return s.name.slice(5);
  }
  return null;
}
function J(e, t, l) {
  const i = e.cards.find((s) => s.id === l);
  return i.laneId === D(e).tray ? null : t === "tree" || !i.parentId || e.cards.some((s) => s.parentId === l) ? l : i.parentId;
}
function qe(e, t, l, i, s, r) {
  const h = e.cards.find((u) => u.id === l);
  if (J(e, t, l) === l) return { laneId: h.laneId, under: l, before: null };
  const x = h.parentId ?? null, c = (x ? T(e, x) : T(e, null, h.laneId)).filter((u) => u.id !== r), y = i.y > s.y + s.height / 2;
  return { laneId: h.laneId, under: x, before: y ? c[c.findIndex((u) => u.id === l) + 1]?.id ?? null : l };
}
function Z(e, t, l, i, s) {
  if (t !== "tree") return null;
  const r = new Set(Y(e, i)), h = oe(e, i);
  let a = null, x = 80;
  for (const c of l) {
    const y = c.name.slice(5), u = c.name.startsWith("card-") && c.y <= s.y && !r.has(y) && h.find((w) => w.spot.under === y && w.spot.before === null), p = Math.hypot(Math.max(c.x - s.x, 0, s.x - c.x - c.width), Math.max(c.y - s.y, 0, s.y - c.y - c.height));
    u && p <= x && (a = u.next, x = p);
  }
  return a;
}
const He = (e, t) => e === t || JSON.stringify(e.cards) === JSON.stringify(t.cards);
function se(e, t, l, i, s) {
  const { main: r, tray: h } = D(e);
  return e.cards.find((a) => a.id === i)?.laneId !== h || t === "outline" && T(e, null, r).length ? !1 : U(l.find((a) => a.name === "column-" + r), s) && !V(l, s, /* @__PURE__ */ new Set());
}
function ie(e, t) {
  const { main: l, tray: i } = D(e), s = e.cards.find((c) => c.id === t);
  if (!s || s.laneId !== i) return null;
  const r = le(e, t);
  if (r) return { board: r };
  if ((e.behaviour?.rules ?? []).find((c) => c.on && c.kind === "emptyDrop")?.drop === "unsorted" && T(e, null, l).length)
    return { refused: "A card let go on empty space goes back to " + e.lanes[1].label + ". Let go on the card it goes under." };
  const a = Q(e, t, { laneId: l, under: null, before: null });
  if (!a) return null;
  const x = e.behaviour ? re(e, a) : null;
  return x && "refused" in x ? { refused: x.refused.sentence, override: { edit: { kind: "nest_card", card: { id: t }, lane: { id: l } }, to: "to " + e.lanes[0].label } } : { board: a };
}
function We(e, t) {
  const l = [], i = new Set((e.nest?.aliases ?? []).map(([n]) => n));
  for (const [n, o] of t.nest?.aliases ?? [])
    !i.has(n) && e.cards.some((f) => f.id === n) && !t.cards.some((f) => f.id === n) && l.push({ kind: "merge_cards", card: { id: n }, into: { id: o } });
  let s = e;
  if (l.length) {
    const n = P(e, l);
    "refused" in n || (s = n.workshop);
  }
  const r = new Map(s.cards.map((n) => [n.id, n])), h = /* @__PURE__ */ new Set(), a = [], x = [], c = [], y = [], u = [], p = [], w = [];
  for (const n of t.cards) {
    if (r.has(n.id) || n.parentId || n.role !== "pile") continue;
    const o = t.cards.filter((f) => f.parentId === n.id);
    o.length !== 1 || !r.has(o[0].id) || (a.push({ kind: "start_pile", card: { id: o[0].id }, ...n.label !== "New pile" && { label: n.label } }), h.add(n.id).add(o[0].id));
  }
  for (const n of s.cards) t.cards.some((o) => o.id === n.id) || x.push({ kind: "remove_card", card: { id: n.id } });
  for (const n of t.nest?.fields ?? [])
    (s.nest?.fields ?? []).some((o) => o.id === n.id) || c.push({ kind: "add_field", label: n.label, ...n.currency && { currency: n.currency }, ...n.flag && { flag: !0 } });
  for (const n of t.nest?.fields ?? []) {
    const o = (s.nest?.fields ?? []).find((f) => f.id === n.id);
    o && o.label !== n.label && c.push({ kind: "rename_field", field: n.id, label: n.label });
  }
  for (const n of t.nest?.owners ?? []) (s.nest?.owners ?? []).some((o) => o.id === n.id) || c.push({ kind: "add_owner", label: n.label });
  t.nest && s.nest?.layout !== t.nest.layout && c.push({ kind: "set_layout", layout: t.nest.layout });
  const k = ce(t), B = new Set(k ? t.cards.filter((n) => {
    const o = r.get(n.id), f = F(t, n);
    if (!f || h.has(n.id)) return !1;
    const I = o && F(s, o);
    return !I || I.x !== f.x || I.y !== f.y;
  }).map((n) => n.id) : []), q = [...B].map((n) => {
    const o = F(t, t.cards.find((f) => f.id === n));
    return { kind: "score_card", card: { id: n }, x: o.x, y: o.y };
  }), M = t.cards.filter((n) => !r.has(n.id) && !h.has(n.id)), N = /* @__PURE__ */ new Set();
  for (; N.size < M.length; ) {
    const n = M.filter((o) => !N.has(o.id) && (!o.parentId || !M.some((f) => f.id === o.parentId) || N.has(o.parentId)));
    if (!n.length) break;
    for (const o of n)
      N.add(o.id), y.push({
        kind: "add_card",
        lane: { id: o.laneId },
        label: o.label,
        ...o.parentId && { under: { id: o.parentId } },
        ...o.role && { role: o.role },
        ...o.source && { source: o.source }
      });
  }
  const O = (n) => {
    let o = 0;
    for (let f = t.cards.find((I) => I.id === n); f?.parentId && o < 12; f = t.cards.find((I) => I.id === f.parentId)) o++;
    return o;
  }, $ = (n, o) => (o.parentId ? T(n, o.parentId) : T(n, null, o.laneId)).map((f) => f.id), _ = t.cards.filter((n) => {
    const o = r.get(n.id);
    if (!o || h.has(n.id) || B.has(n.id)) return !1;
    if (o.parentId !== n.parentId || o.laneId !== n.laneId && !n.parentId) return !0;
    const f = $(t, n).filter((L) => r.has(L)), I = $(s, o).filter((L) => f.includes(L));
    return f[f.indexOf(n.id) - 1] !== I[I.indexOf(n.id) - 1];
  }), d = new Map(_.map((n) => [n.id, $(t, n).indexOf(n.id)]));
  _.sort((n, o) => O(n.id) - O(o.id) || (n.parentId ?? n.laneId).localeCompare(o.parentId ?? o.laneId) || d.get(o.id) - d.get(n.id));
  for (const n of _) {
    const o = $(t, n), f = o[o.indexOf(n.id) + 1];
    u.push({ kind: "nest_card", card: { id: n.id }, ...n.parentId ? { under: { id: n.parentId } } : { lane: { id: n.laneId } }, ...f && { before: { id: f } } });
  }
  for (const n of t.cards) {
    const o = r.get(n.id);
    !o || h.has(n.id) || (o.label !== n.label && w.push({ kind: "rename_card", card: { id: n.id }, label: n.label }), n.role && o.role !== n.role && p.push({ kind: "set_role", card: { id: n.id }, role: n.role }), n.source && o.source !== n.source && w.push({ kind: "set_source", card: { id: n.id }, source: n.source }));
  }
  for (const n of t.cards) {
    const o = r.get(n.id);
    for (const f of /* @__PURE__ */ new Set([...Object.keys(o?.fields ?? {}), ...Object.keys(n.fields ?? {})]))
      B.has(n.id) && (f === k.x.id || f === k.y.id) || o?.fields?.[f] !== n.fields?.[f] && w.push({ kind: "set_field", card: { id: n.id }, field: f, value: n.fields?.[f] ?? null });
  }
  const g = [], S = /* @__PURE__ */ new Map(), v = (n) => {
    if (S.has(n.id)) return S.get(n.id);
    const o = t.cards.find((I) => I.id === n.parentId), f = r.has(n.id) ? r.get(n.id).owner : o ? r.has(o.id) ? r.get(o.id).owner : v(o) : void 0;
    return S.set(n.id, f), f;
  };
  t.cards.forEach(v);
  for (const n of [...t.cards].sort((o, f) => O(o.id) - O(f.id))) {
    const o = S.get(n.id);
    if (!n.owner || n.owner === o) continue;
    const I = Y(t, n.id).slice(1).filter((L) => S.get(L) === o && t.cards.find((pe) => pe.id === L).owner === n.owner);
    g.push({ kind: "set_owner", card: { id: n.id }, owner: n.owner, carry: I.map((L) => ({ id: L })) });
    for (const L of [n.id, ...I]) S.set(L, n.owner);
  }
  for (const n of t.lanes) {
    const o = s.lanes.find((f) => f.id === n.id);
    o && o.label !== n.label && w.push({ kind: "rename_lane", lane: { id: n.id }, label: n.label });
  }
  e.title !== t.title && w.push({ kind: "rename_workshop", title: t.title });
  const z = [...l, ...a, ...x, ...c, ...y], E = [...q, ...w, ...g, ...Me(e, t)], A = [...z, ...u, ...p, ...E];
  if (!u.length || !p.length) return A;
  const m = [...z, ...p, ...u, ...E];
  return "refused" in P(e, A) && !("refused" in P(e, m)) ? m : A;
}
function ue(e, t, l) {
  if (!ae(e, l)) return null;
  const i = H(e, l).parts.find((s) => s.name.startsWith("caption-owner-") && U(s, t));
  return i ? i.name.slice(14) : null;
}
function Ce(e, t, l) {
  const i = /* @__PURE__ */ new Map();
  return (s) => {
    const r = ue(e, s, l);
    if (r) {
      if (!i.has(r)) {
        const h = P(e, [{ kind: "set_owner", card: { id: t }, owner: r }]);
        i.set(r, "refused" in h ? null : h.workshop);
      }
      return i.get(r);
    }
  };
}
function he(e, t, l, i, s) {
  const r = fe(s), { parts: h } = H(e, s), a = e.cards.find((w) => w.id === t);
  if (a.laneId !== D(e).tray && U(h.find((w) => w.name === "column-" + D(e).tray), i)) {
    const w = Q(e, t, { laneId: D(e).tray, under: null, before: null });
    return w ? { board: w } : null;
  }
  const x = { x: i.x - l.x, y: i.y - l.y };
  if (!U({ x: r.left - r.w / 2, y: r.top - r.h / 2, width: r.size + r.w, height: r.size + r.h }, { x: x.x + r.w / 2, y: x.y + r.h / 2 })) return null;
  const { x: c, y } = Re(r, x), u = F(e, a);
  if (u && u.x === c && u.y === y) return { board: e };
  const p = P(e, [{ kind: "score_card", card: { id: t }, x: c, y }]);
  return "refused" in p ? { refused: p.refused.reason } : { board: p.workshop };
}
function Pe(e, t, l, i) {
  const s = /* @__PURE__ */ new Map();
  return (r) => {
    const h = Math.round(r.x) + ":" + Math.round(r.y);
    if (!s.has(h)) {
      const a = he(e, t, l, r, i);
      s.size > 400 && s.clear(), s.set(h, a && "board" in a ? a.board : e);
    }
    return s.get(h);
  };
}
const Ue = {
  laneCues: !0,
  places: (e, t) => H(e, t),
  notes: (e, t, l, i) => me(H(e, t).parts, e, l, i),
  editsBetween: We,
  layer: (e) => Ie(e, Te),
  cardKeys: "Right puts it under the card above it, Left takes it out, Up and Down move it among its neighbours.",
  label(e, t) {
    const l = e.cards.find((s) => "card-" + s.id === t);
    if (!l) return null;
    const i = e.cards.find((s) => s.id === l.parentId);
    return l.label + (l.role ? ", " + l.role : "") + (i ? ", under " + i.label : ", in " + e.lanes.find((s) => s.id === l.laneId).label);
  },
  chooser(e, t, l, i = {}) {
    if (W(e, i) === "matrix") return Pe(e, t, l, i);
    const s = Ce(e, t, i), r = oe(e, t), h = r.map((M) => M.next), { main: a, tray: x } = D(e), c = e.cards.find((M) => M.id === t), y = W(e, i), u = y === "outline" && !!i.lesson && e.nest?.layout === "tree", p = h.length > 1 ? we(e, "card-" + t, l, (M) => ge(H(M, i).parts), (M, N) => M.closest(h, { stickiness: 4 }).withFloating({ ghost: { opacity: 0.3 } }).whenFar(N, { gapIn: 40, gapOut: 56 })) : null, { parts: w } = H(e, i), k = new Set(Y(e, t));
    let B, q;
    return (M) => {
      const N = s(M);
      if (N !== void 0) return N ?? e;
      const O = y === "outline" && !u ? null : V(w, M, k);
      if (O) {
        const _ = qe(e, u ? "tree" : y, O, M, w.find((g) => g.name === "card-" + O), t), d = r.find((g) => g.spot.laneId === _.laneId && g.spot.under === _.under && g.spot.before === _.before);
        if (d) return d.next;
      }
      if (se(e, y, w, t, M)) {
        if (q === void 0 && (q = ie(e, t)), q && "refused" in q) return Z(e, y, w, t, M) ?? e;
        const _ = p ? p(M) : e;
        if (_.cards.find((d) => d.id === t)?.laneId === a) return _;
        if (q) return q.board;
      }
      const $ = p ? p(M) : e;
      if (!He($, e)) return $;
      if (c.laneId !== x && U(w.find((_) => _.name === "column-" + x), M))
        return Q(e, t, { laneId: x, under: null, before: null }) ?? e;
      if (U(w.find((_) => _.name === "column-" + a), M) && !V(w, M, /* @__PURE__ */ new Set())) {
        const _ = Z(e, y, w, t, M);
        return _ || (B === void 0 && (B = le(e, t)), B ?? e);
      }
      return $;
    };
  },
  refusalAt(e, t, l, i, s) {
    const r = W(e, s);
    if (r === "matrix") {
      const k = he(e, t, l, i, s);
      return k && "refused" in k ? { laneId: D(e).main, reason: k.refused } : null;
    }
    const h = ue(e, i, s);
    if (h) {
      const k = P(e, [{ kind: "set_owner", card: { id: t }, owner: h }]);
      return "refused" in k ? { laneId: D(e).main, reason: k.refused.reason } : null;
    }
    const { parts: a } = H(e, s);
    if (se(e, r, a, t, i)) {
      const k = ie(e, t);
      return k && "refused" in k && Z(e, r, a, t, i) ? null : k && "refused" in k ? { laneId: D(e).main, reason: k.refused, ...k.override && { override: k.override } } : null;
    }
    if (r === "outline") return null;
    const x = V(a, i, new Set(Y(e, t))), c = x && J(e, r, x), y = e.cards.find((k) => k.id === t);
    if (!c || c === y.parentId) return null;
    const u = Q(e, t, { laneId: D(e).main, under: c, before: null }), p = u && e.behaviour ? re(e, u) : null, w = e.cards.find((k) => k.id === c);
    return p && "refused" in p ? {
      laneId: D(e).main,
      reason: p.refused.sentence,
      override: { edit: { kind: "nest_card", card: { id: t }, under: { id: c } }, to: "under " + (w?.label || "that card") }
    } : null;
  },
  dropTargets(e, t, l = {}) {
    const i = W(e, l);
    if (i === "matrix") return null;
    const s = e.cards.find((u) => u.id === t);
    if (!s) return null;
    const { main: r, tray: h } = D(e), { parts: a } = H(e, l), x = new Set(Y(e, t)), c = [], y = (u) => a.find((p) => p.name === "column-" + u);
    for (const u of [r, ...s.laneId !== h ? [h] : []]) {
      const p = y(u);
      p && c.push({ name: "column-" + u, x: p.x, y: p.y, width: p.width, height: p.height, open: !0 });
    }
    if (i === "outline") return c;
    for (const u of e.cards) {
      if (x.has(u.id) || u.laneId !== r || u.id === s.parentId || J(e, i, u.id) !== u.id) continue;
      const p = a.find((k) => k.name === "card-" + u.id);
      if (!p) continue;
      const w = P(e, [{ kind: "nest_card", card: { id: t }, under: { id: u.id } }]);
      c.push({
        name: "card-" + u.id,
        x: p.x,
        y: p.y,
        width: p.width,
        height: p.height,
        ring: !0,
        open: !("refused" in w),
        ..."refused" in w && { reason: w.refused.reason }
      });
    }
    return c;
  },
  noteUnder(e, t, l) {
    if (W(e, l) === "matrix") return null;
    const i = V(H(e, l).parts, t, /* @__PURE__ */ new Set());
    return i ? J(e, W(e, l), i) : null;
  },
  keyEdit(e, t, l) {
    const i = e.cards.find((c) => "card-" + c.id === t);
    if (!i) return null;
    const s = F(e, i);
    if (e.nest?.layout === "matrix") {
      const c = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }, [y, u] = c[l.key] ?? [0, 0];
      if (!s || !y && !u) return null;
      const p = s.x + y, w = s.y + u;
      return p < 0 || p > 10 || w < 0 || w > 10 ? null : [{ kind: "score_card", card: { id: i.id }, x: p, y: w }];
    }
    const r = i.parentId ? T(e, i.parentId) : T(e, null, i.laneId), h = r.findIndex((c) => c.id === i.id), a = { id: i.id }, x = (c) => c ? { under: { id: c } } : { lane: { id: i.laneId } };
    switch (l.key) {
      case "ArrowRight":
        return h > 0 && i.laneId !== D(e).tray ? [{ kind: "nest_card", card: a, under: { id: r[h - 1].id } }] : null;
      case "ArrowLeft": {
        const c = e.cards.find((p) => p.id === i.parentId);
        if (!c) return null;
        const y = c.parentId ? T(e, c.parentId) : T(e, null, c.laneId), u = y[y.findIndex((p) => p.id === c.id) + 1];
        return [{ kind: "nest_card", card: a, ...x(c.parentId), ...u && { before: { id: u.id } } }];
      }
      case "ArrowUp":
        return h > 0 ? [{ kind: "nest_card", card: a, ...x(i.parentId), before: { id: r[h - 1].id } }] : null;
      case "ArrowDown":
        return h >= 0 && h < r.length - 1 ? [{ kind: "nest_card", card: a, ...x(i.parentId), ...r[h + 2] && { before: { id: r[h + 2].id } } }] : null;
    }
    return null;
  },
  handleDrag: () => null
};
ke("nest", Ue);
export {
  We as nestEditsBetween,
  Ue as nestKit,
  H as nestLayout
};
