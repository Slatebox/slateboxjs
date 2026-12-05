import { partNotes as me, headlessDrag as we, inside as j, tint as q, o as xe, w as ye, partsGeometry as ge, registerBoardKit as ke } from "./boards.mjs";
import { createBoardLayer as Ie, applyWorkshopEdits as P, appearanceEditsBetween as Me, H as ee, layerInk as b } from "./workshop-model.mjs";
import { nestKids as H, nestAreas as B, nestSubtree as G, nestPlace as Q, checkNest as re, nestLegal as oe, nestEmptyDrop as de, nestRules as ze, nestRoots as le, nestCardText as Se } from "./workshop-nest.mjs";
import { nestScores as K, nestAxes as ce, nestQuadrants as ve, quadrantOf as _e } from "./workshop-nest-plus.mjs";
const Ae = {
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
}, Oe = (e) => Ae[e.role ?? ""] ?? "#fffdf6", C = 64, J = 8, U = 220, F = 84, Ee = 1.3, ne = { "do-now": "#d5e9e3", plan: "#dedef4", later: "#f3eee0", skip: "#efd7dc" }, N = (e, t) => e.nest?.layout === "matrix" ? "matrix" : t.narrow ? "outline" : e.nest?.layout ?? "clusters", ae = (e, t) => !t.narrow && !!e.nest?.owners?.length && e.nest?.layout === "tree";
function fe(e) {
  const t = !!e.narrow, l = t ? Math.max(260, Math.min(358, (e.width ?? 358) - 16)) : 560;
  return { narrow: t, size: l, left: t ? 8 : U + 16, top: t ? 56 : F + 26, w: t ? 92 : 136, h: t ? 34 : 44 };
}
function $e(e, t, l, s = 0) {
  const i = e.left + t / 10 * e.size, r = e.top + (10 - l) / 10 * e.size;
  return { x: Math.min(e.left + e.size - e.w, Math.max(e.left, i - e.w / 2 + s)), y: Math.min(e.top + e.size - e.h, Math.max(e.top, r - e.h / 2 + s)) };
}
function De(e, t) {
  const l = (s) => Math.max(0, Math.min(10, Math.round(s)));
  return { x: l((t.x + e.w / 2 - e.left) / e.size * 10), y: l(10 - (t.y + e.h / 2 - e.top) / e.size * 10) };
}
function X(e, t) {
  const l = [], s = (i, r) => {
    l.push({ card: i, depth: r });
    for (const f of H(e, i.id)) s(f, r + 1);
  };
  for (const i of le(e, t)) s(i, 0);
  return l;
}
const te = (e, t) => ye(Se(e, t), t);
function W(e, t = {}) {
  const l = N(e, t), { main: s, tray: i } = B(e), r = [], f = t.lesson && l === "tree" ? Ee : 1, a = (d) => Math.round(d * f), m = (d, k, M, v, S) => {
    r.push({ name: "lane-" + d, x: k, y: M, width: v - ee, height: a(40), text: e.lanes.find((O) => O.id === d).label, fill: d === i ? "#e9e5da" : "#d5e9e3", fontSize: a(16) }), r.push({ name: "caption-" + d, x: k, y: M + a(44), width: v, height: a(26), text: S, fill: "transparent", lineWidth: 0, fontSize: a(14) });
  }, c = (d) => ze.caption(e, d), x = (d, k, M, v, S = C) => r.push({ name: "card-" + d.id, x: k, y: M, width: v, height: S, text: te(e, d), fill: Oe(d), fontSize: a(14) });
  if (l === "matrix") {
    const d = fe(t), k = ce(e), M = (w) => (e.behaviour?.rules ?? []).find((I) => I.on && I.kind === "quadrant" && I.quadrant === w);
    for (const w of ve) {
      const I = d.left + (w.high[0] ? d.size / 2 : 0), D = d.top + (w.high[1] ? 0 : d.size / 2), n = e.cards.filter((p) => _e(e, p) === w.id).length, o = M(w.id);
      r.push({ name: "column-q-" + w.id, x: I, y: D, width: d.size / 2, height: d.size / 2, fill: q(ne[w.id], 0.35), line: q(ne[w.id], 0.1) }), r.push({
        name: "caption-q-" + w.id,
        x: I + 6,
        y: D + (w.high[1] ? 6 : d.size / 2 - 32),
        width: d.size / 2 - 12 - ee,
        height: 26,
        fill: "transparent",
        lineWidth: 0,
        fontSize: d.narrow ? 12 : 14,
        text: w.label + " · " + (o ? n + " / " + o.max : String(n)),
        ...o && n > o.max && { ink: xe.ink }
      });
    }
    r.push({ name: "caption-axis-y", x: d.left, y: d.top - 26, width: 200, height: 22, text: "↑ " + k.y.label, fill: "transparent", lineWidth: 0, fontSize: 13 }), r.push({ name: "caption-axis-x", x: d.left + d.size - 200, y: d.top + d.size + 4, width: 200, height: 22, text: k.x.label + " →", fill: "transparent", lineWidth: 0, fontSize: 13 });
    const v = /* @__PURE__ */ new Map();
    for (const w of e.cards) {
      const I = K(e, w);
      if (!I) continue;
      const D = I.x + ":" + I.y, n = (v.get(D) ?? 0) * 8;
      v.set(D, (v.get(D) ?? 0) + 1);
      const o = $e(d, I.x, I.y, n);
      r.push({ name: "card-" + w.id, x: o.x, y: o.y, width: d.w, height: d.h, text: te(e, w), fill: "#fffdf6", fontSize: d.narrow ? 11 : 13 });
    }
    const S = X(e, i);
    let O, $;
    if (d.narrow) {
      let w = d.top + d.size + 34;
      m(i, 8, w, d.size, c(i)), w += 76, S.forEach(({ card: I }) => {
        x(I, 8, w, d.size, 40), w += 46;
      }), O = d.size + 16, $ = w + 10, r.unshift({ name: "column-" + i, x: 2, y: d.top + d.size + 30, width: O - 4, height: $ - d.top - d.size - 30, fill: q("#e9e5da", 0.5), line: q("#e9e5da", 0.1) });
    } else
      m(i, 8, 6, U - 16, c(i)), S.forEach(({ card: w }, I) => x(w, 8, F + I * (C + J), U - 16)), O = d.left + d.size + 16, $ = Math.max(F + Math.max(1, S.length + 1) * (C + J), d.top + d.size + 34), r.unshift({ name: "column-" + i, x: 2, y: 0, width: U - 4, height: $, fill: q("#e9e5da", 0.5), line: q("#e9e5da", 0.1) });
    return m(s, d.left, d.narrow ? 0 : 6, d.narrow ? d.size : Math.min(d.size, 640), c(s)), r.splice(r.findIndex((w) => w.name === "caption-" + s), 1), r.unshift({ name: "column-" + s, x: d.left - 6, y: (d.narrow, 0), width: d.size + 12, height: d.top + d.size + 30, fill: q("#d5e9e3", 0.75), line: q("#d5e9e3", 0.1) }), { parts: r, width: O, height: $ };
  }
  if (l === "outline") {
    const d = Math.max(300, t.width ?? 358);
    let k = 0;
    for (const M of [s, i]) {
      const v = k;
      m(M, 8, k + 6, d - 16, c(M)), k += 82;
      for (const { card: S, depth: O } of X(e, M))
        x(S, 8 + 20 * O, k, d - 16 - 20 * O, 44), k += 52;
      k += 44, r.unshift({ name: "column-" + M, x: 2, y: v, width: d - 4, height: k - v, fill: q(M === i ? "#e9e5da" : "#d5e9e3", 0.6), line: q("#d5e9e3", 0.1) }), k += 10;
    }
    return { parts: r, width: d, height: k };
  }
  const u = a(U), h = a(F), y = a(C), g = X(e, i), A = !!t.lesson && !g.length;
  m(i, 8, 6, u - 16, c(i)), g.forEach(({ card: d }, k) => x(d, 8, h + k * (y + J), u - 16, y));
  const z = A ? h + 8 : h + Math.max(1, g.length + 1) * (y + J), _ = u + 16;
  let E, L;
  if (l === "clusters") {
    const M = le(e, s);
    let v = F, S = 0;
    M.forEach((O, $) => {
      $ && $ % 4 === 0 && (v += S + 16, S = 0);
      const w = _ + $ % 4 * 220;
      let I = v;
      const D = (n, o) => {
        x(n, w + 12 * o, I, 208 - 12 * o, o ? C : 56), I += (o ? C : 56) + 6;
        for (const p of H(e, n.id)) D(p, o + 1);
      };
      D(O, 0), S = Math.max(S, I - v);
    }), E = _ + 4 * 220 + 8, L = Math.max(z, v + S + C + 40), m(s, _, 6, Math.min(E - _ - 8, 640), c(s));
  } else {
    const d = a(192), k = y + a(44), M = ae(e, t) ? e.nest.owners : [], v = h + (M.length ? 64 : 0);
    M.forEach((w, I) => {
      const D = e.cards.filter((n) => n.owner === w.id).length;
      r.push({ name: "caption-owner-" + w.id, x: _ + I * 152, y: F - 4, width: 140, height: 52, text: w.label + `
` + D, fill: "#f3eee0", fontSize: 14 });
    });
    let S = 0, O = 0;
    const $ = (w, I) => {
      O = Math.max(O, I);
      const n = H(e, w.id).map((p) => $(p, I + 1)), o = n.length ? (n[0] + n[n.length - 1]) / 2 : S++;
      return x(w, _ + o * d, v + I * k, a(176), y), o;
    };
    for (const w of H(e, null, s)) $(w, 0);
    E = _ + Math.max(3, S, M.length * 152 / d) * d + 8, L = Math.max(z, v + (O + 1) * k + a(56)), m(s, _, 6, Math.min(E - _ - 8, 640), c(s));
  }
  return r.unshift(
    { name: "column-" + s, x: _ - 6, y: 0, width: E - _ + 4, height: L, fill: q("#d5e9e3", 0.75), line: q("#d5e9e3", 0.1) },
    { name: "column-" + i, x: 2, y: 0, width: u - 4, height: A ? z : L, fill: q("#e9e5da", 0.5), line: q("#e9e5da", 0.1), ...A && { borderStyle: "dashed" } }
  ), { parts: r, width: E, height: L };
}
function Re(e, t) {
  if (N(e, t.layout) !== "tree") return [];
  const { parts: l } = W(e, t.layout), s = new Map(l.map((i) => [i.name, i]));
  return e.cards.flatMap((i) => {
    const r = i.parentId && s.get("card-" + i.parentId), f = s.get("card-" + i.id);
    if (!r || !f) return [];
    const a = r.x + r.width / 2, m = r.y + r.height, c = f.x + f.width / 2, x = f.y, u = (m + x) / 2;
    return [{ t: "path", d: `M ${a} ${m} V ${u} H ${c} V ${x}`, color: b.week, width: 2 }];
  }).concat(Be(e, s));
}
function Be(e, t) {
  if (e.truth?.t !== "parents") return [];
  const l = [];
  for (const [s, i] of Object.entries(e.truth.parent)) {
    if (i === null) continue;
    const r = e.cards.find((A) => A.id === s), f = t.get("card-" + i), a = t.get("card-" + s);
    if (!r || !f || !a) continue;
    const m = f.x + f.width / 2, c = f.y + f.height, x = a.x + a.width / 2, u = a.y;
    if (r.parentId === i) {
      const A = (c + u) / 2;
      l.push({ t: "path", d: `M ${m} ${c} V ${A} H ${x} V ${u}`, color: b.accept, width: 5, strokeOpacity: 0.35, role: "truth-ghost" });
      continue;
    }
    const h = a.x + a.width / 2, y = a.y, g = Math.atan2(c - y, m - h) * 180 / Math.PI;
    l.push({ t: "path", d: `M ${h} ${y} L ${m} ${c}`, color: b.refuse, width: 2, dash: "6 6", role: "truth-hint", arrow: { x: m, y: c, angle: g } });
  }
  return l;
}
function V(e, t, l) {
  for (let s = e.length - 1; s >= 0; s--) {
    const i = e[s];
    if (i.name.startsWith("card-") && !l.has(i.name.slice(5)) && j(i, t)) return i.name.slice(5);
  }
  return null;
}
function Y(e, t, l) {
  const s = e.cards.find((i) => i.id === l);
  return s.laneId === B(e).tray ? null : t === "tree" || !s.parentId || e.cards.some((i) => i.parentId === l) ? l : s.parentId;
}
function Le(e, t, l, s, i, r) {
  const f = e.cards.find((u) => u.id === l);
  if (Y(e, t, l) === l) return { laneId: f.laneId, under: l, before: null };
  const m = f.parentId ?? null, c = (m ? H(e, m) : H(e, null, f.laneId)).filter((u) => u.id !== r), x = s.y > i.y + i.height / 2;
  return { laneId: f.laneId, under: m, before: x ? c[c.findIndex((u) => u.id === l) + 1]?.id ?? null : l };
}
function Z(e, t, l, s, i) {
  if (t !== "tree") return null;
  const r = new Set(G(e, s)), f = oe(e, s);
  let a = null, m = 80;
  for (const c of l) {
    const x = c.name.slice(5), u = c.name.startsWith("card-") && c.y <= i.y && !r.has(x) && f.find((y) => y.spot.under === x && y.spot.before === null), h = Math.hypot(Math.max(c.x - i.x, 0, i.x - c.x - c.width), Math.max(c.y - i.y, 0, i.y - c.y - c.height));
    u && h <= m && (a = u.next, m = h);
  }
  return a;
}
const qe = (e, t) => e === t || JSON.stringify(e.cards) === JSON.stringify(t.cards);
function ie(e, t, l, s, i) {
  const { main: r, tray: f } = B(e);
  return e.cards.find((a) => a.id === s)?.laneId !== f || t === "outline" && H(e, null, r).length ? !1 : j(l.find((a) => a.name === "column-" + r), i) && !V(l, i, /* @__PURE__ */ new Set());
}
function se(e, t) {
  const { main: l, tray: s } = B(e), i = e.cards.find((c) => c.id === t);
  if (!i || i.laneId !== s) return null;
  const r = de(e, t);
  if (r) return { board: r };
  if ((e.behaviour?.rules ?? []).find((c) => c.on && c.kind === "emptyDrop")?.drop === "unsorted" && H(e, null, l).length)
    return { refused: "A card let go on empty space goes back to " + e.lanes[1].label + ". Let go on the card it goes under." };
  const a = Q(e, t, { laneId: l, under: null, before: null });
  if (!a) return null;
  const m = e.behaviour ? re(e, a) : null;
  return m && "refused" in m ? { refused: m.refused.sentence, override: { edit: { kind: "nest_card", card: { id: t }, lane: { id: l } }, to: "to " + e.lanes[0].label } } : { board: a };
}
function He(e, t) {
  const l = [], s = new Set((e.nest?.aliases ?? []).map(([n]) => n));
  for (const [n, o] of t.nest?.aliases ?? [])
    !s.has(n) && e.cards.some((p) => p.id === n) && !t.cards.some((p) => p.id === n) && l.push({ kind: "merge_cards", card: { id: n }, into: { id: o } });
  let i = e;
  if (l.length) {
    const n = P(e, l);
    "refused" in n || (i = n.workshop);
  }
  const r = new Map(i.cards.map((n) => [n.id, n])), f = /* @__PURE__ */ new Set(), a = [], m = [], c = [], x = [], u = [], h = [], y = [];
  for (const n of t.cards) {
    if (r.has(n.id) || n.parentId || n.role !== "pile") continue;
    const o = t.cards.filter((p) => p.parentId === n.id);
    o.length !== 1 || !r.has(o[0].id) || (a.push({ kind: "start_pile", card: { id: o[0].id }, ...n.label !== "New pile" && { label: n.label } }), f.add(n.id).add(o[0].id));
  }
  for (const n of i.cards) t.cards.some((o) => o.id === n.id) || m.push({ kind: "remove_card", card: { id: n.id } });
  for (const n of t.nest?.fields ?? [])
    (i.nest?.fields ?? []).some((o) => o.id === n.id) || c.push({ kind: "add_field", label: n.label, ...n.currency && { currency: n.currency }, ...n.flag && { flag: !0 } });
  for (const n of t.nest?.fields ?? []) {
    const o = (i.nest?.fields ?? []).find((p) => p.id === n.id);
    o && o.label !== n.label && c.push({ kind: "rename_field", field: n.id, label: n.label });
  }
  for (const n of t.nest?.owners ?? []) (i.nest?.owners ?? []).some((o) => o.id === n.id) || c.push({ kind: "add_owner", label: n.label });
  t.nest && i.nest?.layout !== t.nest.layout && c.push({ kind: "set_layout", layout: t.nest.layout });
  const g = ce(t), A = new Set(g ? t.cards.filter((n) => {
    const o = r.get(n.id), p = K(t, n);
    if (!p || f.has(n.id)) return !1;
    const R = o && K(i, o);
    return !R || R.x !== p.x || R.y !== p.y;
  }).map((n) => n.id) : []), z = [...A].map((n) => {
    const o = K(t, t.cards.find((p) => p.id === n));
    return { kind: "score_card", card: { id: n }, x: o.x, y: o.y };
  }), _ = t.cards.filter((n) => !r.has(n.id) && !f.has(n.id)), E = /* @__PURE__ */ new Set();
  for (; E.size < _.length; ) {
    const n = _.filter((o) => !E.has(o.id) && (!o.parentId || !_.some((p) => p.id === o.parentId) || E.has(o.parentId)));
    if (!n.length) break;
    for (const o of n)
      E.add(o.id), x.push({
        kind: "add_card",
        lane: { id: o.laneId },
        label: o.label,
        ...o.parentId && { under: { id: o.parentId } },
        ...o.role && { role: o.role },
        ...o.source && { source: o.source }
      });
  }
  const L = (n) => {
    let o = 0;
    for (let p = t.cards.find((R) => R.id === n); p?.parentId && o < 12; p = t.cards.find((R) => R.id === p.parentId)) o++;
    return o;
  }, d = (n, o) => (o.parentId ? H(n, o.parentId) : H(n, null, o.laneId)).map((p) => p.id), k = t.cards.filter((n) => {
    const o = r.get(n.id);
    if (!o || f.has(n.id) || A.has(n.id)) return !1;
    if (o.parentId !== n.parentId || o.laneId !== n.laneId && !n.parentId) return !0;
    const p = d(t, n).filter((T) => r.has(T)), R = d(i, o).filter((T) => p.includes(T));
    return p[p.indexOf(n.id) - 1] !== R[R.indexOf(n.id) - 1];
  }), M = new Map(k.map((n) => [n.id, d(t, n).indexOf(n.id)]));
  k.sort((n, o) => L(n.id) - L(o.id) || (n.parentId ?? n.laneId).localeCompare(o.parentId ?? o.laneId) || M.get(o.id) - M.get(n.id));
  for (const n of k) {
    const o = d(t, n), p = o[o.indexOf(n.id) + 1];
    u.push({ kind: "nest_card", card: { id: n.id }, ...n.parentId ? { under: { id: n.parentId } } : { lane: { id: n.laneId } }, ...p && { before: { id: p } } });
  }
  for (const n of t.cards) {
    const o = r.get(n.id);
    !o || f.has(n.id) || (o.label !== n.label && y.push({ kind: "rename_card", card: { id: n.id }, label: n.label }), n.role && o.role !== n.role && h.push({ kind: "set_role", card: { id: n.id }, role: n.role }), n.source && o.source !== n.source && y.push({ kind: "set_source", card: { id: n.id }, source: n.source }));
  }
  for (const n of t.cards) {
    const o = r.get(n.id);
    for (const p of /* @__PURE__ */ new Set([...Object.keys(o?.fields ?? {}), ...Object.keys(n.fields ?? {})]))
      A.has(n.id) && (p === g.x.id || p === g.y.id) || o?.fields?.[p] !== n.fields?.[p] && y.push({ kind: "set_field", card: { id: n.id }, field: p, value: n.fields?.[p] ?? null });
  }
  const v = [], S = /* @__PURE__ */ new Map(), O = (n) => {
    if (S.has(n.id)) return S.get(n.id);
    const o = t.cards.find((R) => R.id === n.parentId), p = r.has(n.id) ? r.get(n.id).owner : o ? r.has(o.id) ? r.get(o.id).owner : O(o) : void 0;
    return S.set(n.id, p), p;
  };
  t.cards.forEach(O);
  for (const n of [...t.cards].sort((o, p) => L(o.id) - L(p.id))) {
    const o = S.get(n.id);
    if (!n.owner || n.owner === o) continue;
    const R = G(t, n.id).slice(1).filter((T) => S.get(T) === o && t.cards.find((pe) => pe.id === T).owner === n.owner);
    v.push({ kind: "set_owner", card: { id: n.id }, owner: n.owner, carry: R.map((T) => ({ id: T })) });
    for (const T of [n.id, ...R]) S.set(T, n.owner);
  }
  for (const n of t.lanes) {
    const o = i.lanes.find((p) => p.id === n.id);
    o && o.label !== n.label && y.push({ kind: "rename_lane", lane: { id: n.id }, label: n.label });
  }
  e.title !== t.title && y.push({ kind: "rename_workshop", title: t.title });
  const $ = [...l, ...a, ...m, ...c, ...x], w = [...z, ...y, ...v, ...Me(e, t)], I = [...$, ...u, ...h, ...w];
  if (!u.length || !h.length) return I;
  const D = [...$, ...h, ...u, ...w];
  return "refused" in P(e, I) && !("refused" in P(e, D)) ? D : I;
}
function ue(e, t, l) {
  if (!ae(e, l)) return null;
  const s = W(e, l).parts.find((i) => i.name.startsWith("caption-owner-") && j(i, t));
  return s ? s.name.slice(14) : null;
}
function Te(e, t, l) {
  const s = /* @__PURE__ */ new Map();
  return (i) => {
    const r = ue(e, i, l);
    if (r) {
      if (!s.has(r)) {
        const f = P(e, [{ kind: "set_owner", card: { id: t }, owner: r }]);
        s.set(r, "refused" in f ? null : f.workshop);
      }
      return s.get(r);
    }
  };
}
function he(e, t, l, s, i) {
  const r = fe(i), { parts: f } = W(e, i), a = e.cards.find((y) => y.id === t);
  if (a.laneId !== B(e).tray && j(f.find((y) => y.name === "column-" + B(e).tray), s)) {
    const y = Q(e, t, { laneId: B(e).tray, under: null, before: null });
    return y ? { board: y } : null;
  }
  const m = { x: s.x - l.x, y: s.y - l.y };
  if (!j({ x: r.left - r.w / 2, y: r.top - r.h / 2, width: r.size + r.w, height: r.size + r.h }, { x: m.x + r.w / 2, y: m.y + r.h / 2 })) return null;
  const { x: c, y: x } = De(r, m), u = K(e, a);
  if (u && u.x === c && u.y === x) return { board: e };
  const h = P(e, [{ kind: "score_card", card: { id: t }, x: c, y: x }]);
  return "refused" in h ? { refused: h.refused.reason } : { board: h.workshop };
}
function We(e, t, l, s) {
  const i = /* @__PURE__ */ new Map();
  return (r) => {
    const f = Math.round(r.x) + ":" + Math.round(r.y);
    if (!i.has(f)) {
      const a = he(e, t, l, r, s);
      i.size > 400 && i.clear(), i.set(f, a && "board" in a ? a.board : e);
    }
    return i.get(f);
  };
}
const Ne = {
  laneCues: !0,
  places: (e, t) => W(e, t),
  notes: (e, t, l, s) => me(W(e, t).parts, e, l, s),
  editsBetween: He,
  layer: (e) => Ie(e, Re),
  cardKeys: "Right puts it under the card above it, Left takes it out, Up and Down move it among its neighbours.",
  label(e, t) {
    const l = e.cards.find((i) => "card-" + i.id === t);
    if (!l) return null;
    const s = e.cards.find((i) => i.id === l.parentId);
    return l.label + (l.role ? ", " + l.role : "") + (s ? ", under " + s.label : ", in " + e.lanes.find((i) => i.id === l.laneId).label);
  },
  chooser(e, t, l, s = {}) {
    if (N(e, s) === "matrix") return We(e, t, l, s);
    const i = Te(e, t, s), r = oe(e, t), f = r.map((z) => z.next), { main: a, tray: m } = B(e), c = e.cards.find((z) => z.id === t), x = N(e, s), u = f.length > 1 ? we(e, "card-" + t, l, (z) => ge(W(z, s).parts), (z, _) => z.closest(f, { stickiness: 4 }).withFloating({ ghost: { opacity: 0.3 } }).whenFar(_, { gapIn: 40, gapOut: 56 })) : null, { parts: h } = W(e, s), y = new Set(G(e, t));
    let g, A;
    return (z) => {
      const _ = i(z);
      if (_ !== void 0) return _ ?? e;
      const E = x === "outline" ? null : V(h, z, y);
      if (E) {
        const d = Le(e, x, E, z, h.find((M) => M.name === "card-" + E), t), k = r.find((M) => M.spot.laneId === d.laneId && M.spot.under === d.under && M.spot.before === d.before);
        if (k) return k.next;
      }
      if (ie(e, x, h, t, z)) {
        if (A === void 0 && (A = se(e, t)), A && "refused" in A) return Z(e, x, h, t, z) ?? e;
        const d = u ? u(z) : e;
        if (d.cards.find((k) => k.id === t)?.laneId === a) return d;
        if (A) return A.board;
      }
      const L = u ? u(z) : e;
      if (!qe(L, e)) return L;
      if (c.laneId !== m && j(h.find((d) => d.name === "column-" + m), z))
        return Q(e, t, { laneId: m, under: null, before: null }) ?? e;
      if (j(h.find((d) => d.name === "column-" + a), z) && !V(h, z, /* @__PURE__ */ new Set())) {
        const d = Z(e, x, h, t, z);
        return d || (g === void 0 && (g = de(e, t)), g ?? e);
      }
      return L;
    };
  },
  refusalAt(e, t, l, s, i) {
    const r = N(e, i);
    if (r === "matrix") {
      const g = he(e, t, l, s, i);
      return g && "refused" in g ? { laneId: B(e).main, reason: g.refused } : null;
    }
    const f = ue(e, s, i);
    if (f) {
      const g = P(e, [{ kind: "set_owner", card: { id: t }, owner: f }]);
      return "refused" in g ? { laneId: B(e).main, reason: g.refused.reason } : null;
    }
    const { parts: a } = W(e, i);
    if (ie(e, r, a, t, s)) {
      const g = se(e, t);
      return g && "refused" in g && Z(e, r, a, t, s) ? null : g && "refused" in g ? { laneId: B(e).main, reason: g.refused, ...g.override && { override: g.override } } : null;
    }
    if (r === "outline") return null;
    const m = V(a, s, new Set(G(e, t))), c = m && Y(e, r, m), x = e.cards.find((g) => g.id === t);
    if (!c || c === x.parentId) return null;
    const u = Q(e, t, { laneId: B(e).main, under: c, before: null }), h = u && e.behaviour ? re(e, u) : null, y = e.cards.find((g) => g.id === c);
    return h && "refused" in h ? {
      laneId: B(e).main,
      reason: h.refused.sentence,
      override: { edit: { kind: "nest_card", card: { id: t }, under: { id: c } }, to: "under " + (y?.label || "that card") }
    } : null;
  },
  dropTargets(e, t, l = {}) {
    const s = N(e, l);
    if (s === "matrix") return null;
    const i = e.cards.find((u) => u.id === t);
    if (!i) return null;
    const { main: r, tray: f } = B(e), { parts: a } = W(e, l), m = new Set(G(e, t)), c = [], x = (u) => a.find((h) => h.name === "column-" + u);
    for (const u of [r, ...i.laneId !== f ? [f] : []]) {
      const h = x(u);
      h && c.push({ name: "column-" + u, x: h.x, y: h.y, width: h.width, height: h.height, open: !0 });
    }
    if (s === "outline") return c;
    for (const u of e.cards) {
      if (m.has(u.id) || u.laneId !== r || u.id === i.parentId || Y(e, s, u.id) !== u.id) continue;
      const h = a.find((g) => g.name === "card-" + u.id);
      if (!h) continue;
      const y = P(e, [{ kind: "nest_card", card: { id: t }, under: { id: u.id } }]);
      c.push({
        name: "card-" + u.id,
        x: h.x,
        y: h.y,
        width: h.width,
        height: h.height,
        ring: !0,
        open: !("refused" in y),
        ..."refused" in y && { reason: y.refused.reason }
      });
    }
    return c;
  },
  noteUnder(e, t, l) {
    if (N(e, l) === "matrix") return null;
    const s = V(W(e, l).parts, t, /* @__PURE__ */ new Set());
    return s ? Y(e, N(e, l), s) : null;
  },
  keyEdit(e, t, l) {
    const s = e.cards.find((c) => "card-" + c.id === t);
    if (!s) return null;
    const i = K(e, s);
    if (e.nest?.layout === "matrix") {
      const c = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }, [x, u] = c[l.key] ?? [0, 0];
      if (!i || !x && !u) return null;
      const h = i.x + x, y = i.y + u;
      return h < 0 || h > 10 || y < 0 || y > 10 ? null : [{ kind: "score_card", card: { id: s.id }, x: h, y }];
    }
    const r = s.parentId ? H(e, s.parentId) : H(e, null, s.laneId), f = r.findIndex((c) => c.id === s.id), a = { id: s.id }, m = (c) => c ? { under: { id: c } } : { lane: { id: s.laneId } };
    switch (l.key) {
      case "ArrowRight":
        return f > 0 && s.laneId !== B(e).tray ? [{ kind: "nest_card", card: a, under: { id: r[f - 1].id } }] : null;
      case "ArrowLeft": {
        const c = e.cards.find((h) => h.id === s.parentId);
        if (!c) return null;
        const x = c.parentId ? H(e, c.parentId) : H(e, null, c.laneId), u = x[x.findIndex((h) => h.id === c.id) + 1];
        return [{ kind: "nest_card", card: a, ...m(c.parentId), ...u && { before: { id: u.id } } }];
      }
      case "ArrowUp":
        return f > 0 ? [{ kind: "nest_card", card: a, ...m(s.parentId), before: { id: r[f - 1].id } }] : null;
      case "ArrowDown":
        return f >= 0 && f < r.length - 1 ? [{ kind: "nest_card", card: a, ...m(s.parentId), ...r[f + 2] && { before: { id: r[f + 2].id } } }] : null;
    }
    return null;
  },
  handleDrag: () => null
};
ke("nest", Ne);
export {
  He as nestEditsBetween,
  Ne as nestKit,
  W as nestLayout
};
