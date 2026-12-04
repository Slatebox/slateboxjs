import { partNotes as he, headlessDrag as pe, inside as P, tint as L, o as me, w as we, partsGeometry as xe, registerBoardKit as ye } from "./boards.mjs";
import { createBoardLayer as ge, applyWorkshopEdits as F, appearanceEditsBetween as ke, H as b, layerInk as Q } from "./workshop-model.mjs";
import { nestKids as H, nestAreas as q, nestSubtree as X, nestPlace as J, checkNest as se, nestLegal as Ie, nestEmptyDrop as re, nestRules as ze, nestRoots as oe, nestCardText as Me } from "./workshop-nest.mjs";
import { nestScores as K, nestAxes as de, nestQuadrants as Se, quadrantOf as _e } from "./workshop-nest-plus.mjs";
const ve = {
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
}, Ae = (e) => ve[e.role ?? ""] ?? "#fffdf6", N = 64, G = 8, U = 220, j = 84, Oe = 1.3, ee = { "do-now": "#d5e9e3", plan: "#dedef4", later: "#f3eee0", skip: "#efd7dc" }, C = (e, t) => e.nest?.layout === "matrix" ? "matrix" : t.narrow ? "outline" : e.nest?.layout ?? "clusters", le = (e, t) => !t.narrow && !!e.nest?.owners?.length && e.nest?.layout === "tree";
function ce(e) {
  const t = !!e.narrow, l = t ? Math.max(260, Math.min(358, (e.width ?? 358) - 16)) : 560;
  return { narrow: t, size: l, left: t ? 8 : U + 16, top: t ? 56 : j + 26, w: t ? 92 : 136, h: t ? 34 : 44 };
}
function Ee(e, t, l, o = 0) {
  const s = e.left + t / 10 * e.size, r = e.top + (10 - l) / 10 * e.size;
  return { x: Math.min(e.left + e.size - e.w, Math.max(e.left, s - e.w / 2 + o)), y: Math.min(e.top + e.size - e.h, Math.max(e.top, r - e.h / 2 + o)) };
}
function $e(e, t) {
  const l = (o) => Math.max(0, Math.min(10, Math.round(o)));
  return { x: l((t.x + e.w / 2 - e.left) / e.size * 10), y: l(10 - (t.y + e.h / 2 - e.top) / e.size * 10) };
}
function Y(e, t) {
  const l = [], o = (s, r) => {
    l.push({ card: s, depth: r });
    for (const f of H(e, s.id)) o(f, r + 1);
  };
  for (const s of oe(e, t)) o(s, 0);
  return l;
}
const ne = (e, t) => we(Me(e, t), t);
function W(e, t = {}) {
  const l = C(e, t), { main: o, tray: s } = q(e), r = [], f = t.lesson && l === "tree" ? Oe : 1, a = (d) => Math.round(d * f), h = (d, x, z, _, M) => {
    r.push({ name: "lane-" + d, x, y: z, width: _ - b, height: a(40), text: e.lanes.find((O) => O.id === d).label, fill: d === s ? "#e9e5da" : "#d5e9e3", fontSize: a(16) }), r.push({ name: "caption-" + d, x, y: z + a(44), width: _, height: a(26), text: M, fill: "transparent", lineWidth: 0, fontSize: a(14) });
  }, c = (d) => ze.caption(e, d), y = (d, x, z, _, M = N) => r.push({ name: "card-" + d.id, x, y: z, width: _, height: M, text: ne(e, d), fill: Ae(d), fontSize: a(14) });
  if (l === "matrix") {
    const d = ce(t), x = de(e), z = (p) => (e.behaviour?.rules ?? []).find((I) => I.on && I.kind === "quadrant" && I.quadrant === p);
    for (const p of Se) {
      const I = d.left + (p.high[0] ? d.size / 2 : 0), D = d.top + (p.high[1] ? 0 : d.size / 2), n = e.cards.filter((u) => _e(e, u) === p.id).length, i = z(p.id);
      r.push({ name: "column-q-" + p.id, x: I, y: D, width: d.size / 2, height: d.size / 2, fill: L(ee[p.id], 0.35), line: L(ee[p.id], 0.1) }), r.push({
        name: "caption-q-" + p.id,
        x: I + 6,
        y: D + (p.high[1] ? 6 : d.size / 2 - 32),
        width: d.size / 2 - 12 - b,
        height: 26,
        fill: "transparent",
        lineWidth: 0,
        fontSize: d.narrow ? 12 : 14,
        text: p.label + " · " + (i ? n + " / " + i.max : String(n)),
        ...i && n > i.max && { ink: me.ink }
      });
    }
    r.push({ name: "caption-axis-y", x: d.left, y: d.top - 26, width: 200, height: 22, text: "↑ " + x.y.label, fill: "transparent", lineWidth: 0, fontSize: 13 }), r.push({ name: "caption-axis-x", x: d.left + d.size - 200, y: d.top + d.size + 4, width: 200, height: 22, text: x.x.label + " →", fill: "transparent", lineWidth: 0, fontSize: 13 });
    const _ = /* @__PURE__ */ new Map();
    for (const p of e.cards) {
      const I = K(e, p);
      if (!I) continue;
      const D = I.x + ":" + I.y, n = (_.get(D) ?? 0) * 8;
      _.set(D, (_.get(D) ?? 0) + 1);
      const i = Ee(d, I.x, I.y, n);
      r.push({ name: "card-" + p.id, x: i.x, y: i.y, width: d.w, height: d.h, text: ne(e, p), fill: "#fffdf6", fontSize: d.narrow ? 11 : 13 });
    }
    const M = Y(e, s);
    let O, $;
    if (d.narrow) {
      let p = d.top + d.size + 34;
      h(s, 8, p, d.size, c(s)), p += 76, M.forEach(({ card: I }) => {
        y(I, 8, p, d.size, 40), p += 46;
      }), O = d.size + 16, $ = p + 10, r.unshift({ name: "column-" + s, x: 2, y: d.top + d.size + 30, width: O - 4, height: $ - d.top - d.size - 30, fill: L("#e9e5da", 0.5), line: L("#e9e5da", 0.1) });
    } else
      h(s, 8, 6, U - 16, c(s)), M.forEach(({ card: p }, I) => y(p, 8, j + I * (N + G), U - 16)), O = d.left + d.size + 16, $ = Math.max(j + Math.max(1, M.length + 1) * (N + G), d.top + d.size + 34), r.unshift({ name: "column-" + s, x: 2, y: 0, width: U - 4, height: $, fill: L("#e9e5da", 0.5), line: L("#e9e5da", 0.1) });
    return h(o, d.left, d.narrow ? 0 : 6, d.narrow ? d.size : Math.min(d.size, 640), c(o)), r.splice(r.findIndex((p) => p.name === "caption-" + o), 1), r.unshift({ name: "column-" + o, x: d.left - 6, y: (d.narrow, 0), width: d.size + 12, height: d.top + d.size + 30, fill: L("#d5e9e3", 0.75), line: L("#d5e9e3", 0.1) }), { parts: r, width: O, height: $ };
  }
  if (l === "outline") {
    const d = Math.max(300, t.width ?? 358);
    let x = 0;
    for (const z of [o, s]) {
      const _ = x;
      h(z, 8, x + 6, d - 16, c(z)), x += 82;
      for (const { card: M, depth: O } of Y(e, z))
        y(M, 8 + 20 * O, x, d - 16 - 20 * O, 44), x += 52;
      x += 44, r.unshift({ name: "column-" + z, x: 2, y: _, width: d - 4, height: x - _, fill: L(z === s ? "#e9e5da" : "#d5e9e3", 0.6), line: L("#d5e9e3", 0.1) }), x += 10;
    }
    return { parts: r, width: d, height: x };
  }
  const m = a(U), w = a(j), g = a(N), k = Y(e, s), A = !!t.lesson && !k.length;
  h(s, 8, 6, m - 16, c(s)), k.forEach(({ card: d }, x) => y(d, 8, w + x * (g + G), m - 16, g));
  const S = A ? w + 8 : w + Math.max(1, k.length + 1) * (g + G), v = m + 16;
  let E, B;
  if (l === "clusters") {
    const z = oe(e, o);
    let _ = j, M = 0;
    z.forEach((O, $) => {
      $ && $ % 4 === 0 && (_ += M + 16, M = 0);
      const p = v + $ % 4 * 220;
      let I = _;
      const D = (n, i) => {
        y(n, p + 12 * i, I, 208 - 12 * i, i ? N : 56), I += (i ? N : 56) + 6;
        for (const u of H(e, n.id)) D(u, i + 1);
      };
      D(O, 0), M = Math.max(M, I - _);
    }), E = v + 4 * 220 + 8, B = Math.max(S, _ + M + N + 40), h(o, v, 6, Math.min(E - v - 8, 640), c(o));
  } else {
    const d = a(192), x = g + a(44), z = le(e, t) ? e.nest.owners : [], _ = w + (z.length ? 64 : 0);
    z.forEach((p, I) => {
      const D = e.cards.filter((n) => n.owner === p.id).length;
      r.push({ name: "caption-owner-" + p.id, x: v + I * 152, y: j - 4, width: 140, height: 52, text: p.label + `
` + D, fill: "#f3eee0", fontSize: 14 });
    });
    let M = 0, O = 0;
    const $ = (p, I) => {
      O = Math.max(O, I);
      const n = H(e, p.id).map((u) => $(u, I + 1)), i = n.length ? (n[0] + n[n.length - 1]) / 2 : M++;
      return y(p, v + i * d, _ + I * x, a(176), g), i;
    };
    for (const p of H(e, null, o)) $(p, 0);
    E = v + Math.max(3, M, z.length * 152 / d) * d + 8, B = Math.max(S, _ + (O + 1) * x + a(56)), h(o, v, 6, Math.min(E - v - 8, 640), c(o));
  }
  return r.unshift(
    { name: "column-" + o, x: v - 6, y: 0, width: E - v + 4, height: B, fill: L("#d5e9e3", 0.75), line: L("#d5e9e3", 0.1) },
    { name: "column-" + s, x: 2, y: 0, width: m - 4, height: A ? S : B, fill: L("#e9e5da", 0.5), line: L("#e9e5da", 0.1), ...A && { borderStyle: "dashed" } }
  ), { parts: r, width: E, height: B };
}
function De(e, t) {
  if (C(e, t.layout) !== "tree") return [];
  const { parts: l } = W(e, t.layout), o = new Map(l.map((s) => [s.name, s]));
  return e.cards.flatMap((s) => {
    const r = s.parentId && o.get("card-" + s.parentId), f = o.get("card-" + s.id);
    if (!r || !f) return [];
    const a = r.x + r.width / 2, h = r.y + r.height, c = f.x + f.width / 2, y = f.y, m = (h + y) / 2;
    return [{ t: "path", d: `M ${a} ${h} V ${m} H ${c} V ${y}`, color: Q.week, width: 2 }];
  }).concat(Re(e, o));
}
function Re(e, t) {
  if (e.truth?.t !== "parents") return [];
  const l = [];
  for (const [o, s] of Object.entries(e.truth.parent)) {
    if (s === null) continue;
    const r = e.cards.find((A) => A.id === o), f = t.get("card-" + s), a = t.get("card-" + o);
    if (!r || !f || !a) continue;
    const h = f.x + f.width / 2, c = f.y + f.height, y = a.x + a.width / 2, m = a.y;
    if (r.parentId === s) {
      const A = (c + m) / 2;
      l.push({ t: "path", d: `M ${h} ${c} V ${A} H ${y} V ${m}`, color: Q.accept, width: 5, strokeOpacity: 0.35, role: "truth-ghost" });
      continue;
    }
    const w = a.x + a.width / 2, g = a.y, k = Math.atan2(c - g, h - w) * 180 / Math.PI;
    l.push({ t: "path", d: `M ${w} ${g} L ${h} ${c}`, color: Q.refuse, width: 2, dash: "6 6", role: "truth-hint", arrow: { x: h, y: c, angle: k } });
  }
  return l;
}
function V(e, t, l) {
  for (let o = e.length - 1; o >= 0; o--) {
    const s = e[o];
    if (s.name.startsWith("card-") && !l.has(s.name.slice(5)) && P(s, t)) return s.name.slice(5);
  }
  return null;
}
function Z(e, t, l) {
  const o = e.cards.find((s) => s.id === l);
  return o.laneId === q(e).tray ? null : t === "tree" || !o.parentId || e.cards.some((s) => s.parentId === l) ? l : o.parentId;
}
function Be(e, t, l, o, s, r) {
  const f = e.cards.find((m) => m.id === l);
  if (Z(e, t, l) === l) return { laneId: f.laneId, under: l, before: null };
  const h = f.parentId ?? null, c = (h ? H(e, h) : H(e, null, f.laneId)).filter((m) => m.id !== r), y = o.y > s.y + s.height / 2;
  return { laneId: f.laneId, under: h, before: y ? c[c.findIndex((m) => m.id === l) + 1]?.id ?? null : l };
}
const Le = (e, t) => e === t || JSON.stringify(e.cards) === JSON.stringify(t.cards);
function te(e, t, l, o, s) {
  const { main: r, tray: f } = q(e);
  return e.cards.find((a) => a.id === o)?.laneId !== f || t === "outline" && H(e, null, r).length ? !1 : P(l.find((a) => a.name === "column-" + r), s) && !V(l, s, /* @__PURE__ */ new Set());
}
function ie(e, t) {
  const { main: l, tray: o } = q(e), s = e.cards.find((c) => c.id === t);
  if (!s || s.laneId !== o) return null;
  const r = re(e, t);
  if (r) return { board: r };
  if ((e.behaviour?.rules ?? []).find((c) => c.on && c.kind === "emptyDrop")?.drop === "unsorted" && H(e, null, l).length)
    return { refused: "A card let go on empty space goes back to " + e.lanes[1].label + ". Let go on the card it goes under." };
  const a = J(e, t, { laneId: l, under: null, before: null });
  if (!a) return null;
  const h = e.behaviour ? se(e, a) : null;
  return h && "refused" in h ? { refused: h.refused.sentence, override: { edit: { kind: "nest_card", card: { id: t }, lane: { id: l } }, to: "to " + e.lanes[0].label } } : { board: a };
}
function qe(e, t) {
  const l = [], o = new Set((e.nest?.aliases ?? []).map(([n]) => n));
  for (const [n, i] of t.nest?.aliases ?? [])
    !o.has(n) && e.cards.some((u) => u.id === n) && !t.cards.some((u) => u.id === n) && l.push({ kind: "merge_cards", card: { id: n }, into: { id: i } });
  let s = e;
  if (l.length) {
    const n = F(e, l);
    "refused" in n || (s = n.workshop);
  }
  const r = new Map(s.cards.map((n) => [n.id, n])), f = /* @__PURE__ */ new Set(), a = [], h = [], c = [], y = [], m = [], w = [], g = [];
  for (const n of t.cards) {
    if (r.has(n.id) || n.parentId || n.role !== "pile") continue;
    const i = t.cards.filter((u) => u.parentId === n.id);
    i.length !== 1 || !r.has(i[0].id) || (a.push({ kind: "start_pile", card: { id: i[0].id }, ...n.label !== "New pile" && { label: n.label } }), f.add(n.id).add(i[0].id));
  }
  for (const n of s.cards) t.cards.some((i) => i.id === n.id) || h.push({ kind: "remove_card", card: { id: n.id } });
  for (const n of t.nest?.fields ?? [])
    (s.nest?.fields ?? []).some((i) => i.id === n.id) || c.push({ kind: "add_field", label: n.label, ...n.currency && { currency: n.currency }, ...n.flag && { flag: !0 } });
  for (const n of t.nest?.fields ?? []) {
    const i = (s.nest?.fields ?? []).find((u) => u.id === n.id);
    i && i.label !== n.label && c.push({ kind: "rename_field", field: n.id, label: n.label });
  }
  for (const n of t.nest?.owners ?? []) (s.nest?.owners ?? []).some((i) => i.id === n.id) || c.push({ kind: "add_owner", label: n.label });
  t.nest && s.nest?.layout !== t.nest.layout && c.push({ kind: "set_layout", layout: t.nest.layout });
  const k = de(t), A = new Set(k ? t.cards.filter((n) => {
    const i = r.get(n.id), u = K(t, n);
    if (!u || f.has(n.id)) return !1;
    const R = i && K(s, i);
    return !R || R.x !== u.x || R.y !== u.y;
  }).map((n) => n.id) : []), S = [...A].map((n) => {
    const i = K(t, t.cards.find((u) => u.id === n));
    return { kind: "score_card", card: { id: n }, x: i.x, y: i.y };
  }), v = t.cards.filter((n) => !r.has(n.id) && !f.has(n.id)), E = /* @__PURE__ */ new Set();
  for (; E.size < v.length; ) {
    const n = v.filter((i) => !E.has(i.id) && (!i.parentId || !v.some((u) => u.id === i.parentId) || E.has(i.parentId)));
    if (!n.length) break;
    for (const i of n)
      E.add(i.id), y.push({
        kind: "add_card",
        lane: { id: i.laneId },
        label: i.label,
        ...i.parentId && { under: { id: i.parentId } },
        ...i.role && { role: i.role },
        ...i.source && { source: i.source }
      });
  }
  const B = (n) => {
    let i = 0;
    for (let u = t.cards.find((R) => R.id === n); u?.parentId && i < 12; u = t.cards.find((R) => R.id === u.parentId)) i++;
    return i;
  }, d = (n, i) => (i.parentId ? H(n, i.parentId) : H(n, null, i.laneId)).map((u) => u.id), x = t.cards.filter((n) => {
    const i = r.get(n.id);
    if (!i || f.has(n.id) || A.has(n.id)) return !1;
    if (i.parentId !== n.parentId || i.laneId !== n.laneId && !n.parentId) return !0;
    const u = d(t, n).filter((T) => r.has(T)), R = d(s, i).filter((T) => u.includes(T));
    return u[u.indexOf(n.id) - 1] !== R[R.indexOf(n.id) - 1];
  }), z = new Map(x.map((n) => [n.id, d(t, n).indexOf(n.id)]));
  x.sort((n, i) => B(n.id) - B(i.id) || (n.parentId ?? n.laneId).localeCompare(i.parentId ?? i.laneId) || z.get(i.id) - z.get(n.id));
  for (const n of x) {
    const i = d(t, n), u = i[i.indexOf(n.id) + 1];
    m.push({ kind: "nest_card", card: { id: n.id }, ...n.parentId ? { under: { id: n.parentId } } : { lane: { id: n.laneId } }, ...u && { before: { id: u } } });
  }
  for (const n of t.cards) {
    const i = r.get(n.id);
    !i || f.has(n.id) || (i.label !== n.label && g.push({ kind: "rename_card", card: { id: n.id }, label: n.label }), n.role && i.role !== n.role && w.push({ kind: "set_role", card: { id: n.id }, role: n.role }), n.source && i.source !== n.source && g.push({ kind: "set_source", card: { id: n.id }, source: n.source }));
  }
  for (const n of t.cards) {
    const i = r.get(n.id);
    for (const u of /* @__PURE__ */ new Set([...Object.keys(i?.fields ?? {}), ...Object.keys(n.fields ?? {})]))
      A.has(n.id) && (u === k.x.id || u === k.y.id) || i?.fields?.[u] !== n.fields?.[u] && g.push({ kind: "set_field", card: { id: n.id }, field: u, value: n.fields?.[u] ?? null });
  }
  const _ = [], M = /* @__PURE__ */ new Map(), O = (n) => {
    if (M.has(n.id)) return M.get(n.id);
    const i = t.cards.find((R) => R.id === n.parentId), u = r.has(n.id) ? r.get(n.id).owner : i ? r.has(i.id) ? r.get(i.id).owner : O(i) : void 0;
    return M.set(n.id, u), u;
  };
  t.cards.forEach(O);
  for (const n of [...t.cards].sort((i, u) => B(i.id) - B(u.id))) {
    const i = M.get(n.id);
    if (!n.owner || n.owner === i) continue;
    const R = X(t, n.id).slice(1).filter((T) => M.get(T) === i && t.cards.find((ue) => ue.id === T).owner === n.owner);
    _.push({ kind: "set_owner", card: { id: n.id }, owner: n.owner, carry: R.map((T) => ({ id: T })) });
    for (const T of [n.id, ...R]) M.set(T, n.owner);
  }
  for (const n of t.lanes) {
    const i = s.lanes.find((u) => u.id === n.id);
    i && i.label !== n.label && g.push({ kind: "rename_lane", lane: { id: n.id }, label: n.label });
  }
  e.title !== t.title && g.push({ kind: "rename_workshop", title: t.title });
  const $ = [...l, ...a, ...h, ...c, ...y], p = [...S, ...g, ..._, ...ke(e, t)], I = [...$, ...m, ...w, ...p];
  if (!m.length || !w.length) return I;
  const D = [...$, ...w, ...m, ...p];
  return "refused" in F(e, I) && !("refused" in F(e, D)) ? D : I;
}
function ae(e, t, l) {
  if (!le(e, l)) return null;
  const o = W(e, l).parts.find((s) => s.name.startsWith("caption-owner-") && P(s, t));
  return o ? o.name.slice(14) : null;
}
function He(e, t, l) {
  const o = /* @__PURE__ */ new Map();
  return (s) => {
    const r = ae(e, s, l);
    if (r) {
      if (!o.has(r)) {
        const f = F(e, [{ kind: "set_owner", card: { id: t }, owner: r }]);
        o.set(r, "refused" in f ? null : f.workshop);
      }
      return o.get(r);
    }
  };
}
function fe(e, t, l, o, s) {
  const r = ce(s), { parts: f } = W(e, s), a = e.cards.find((g) => g.id === t);
  if (a.laneId !== q(e).tray && P(f.find((g) => g.name === "column-" + q(e).tray), o)) {
    const g = J(e, t, { laneId: q(e).tray, under: null, before: null });
    return g ? { board: g } : null;
  }
  const h = { x: o.x - l.x, y: o.y - l.y };
  if (!P({ x: r.left - r.w / 2, y: r.top - r.h / 2, width: r.size + r.w, height: r.size + r.h }, { x: h.x + r.w / 2, y: h.y + r.h / 2 })) return null;
  const { x: c, y } = $e(r, h), m = K(e, a);
  if (m && m.x === c && m.y === y) return { board: e };
  const w = F(e, [{ kind: "score_card", card: { id: t }, x: c, y }]);
  return "refused" in w ? { refused: w.refused.reason } : { board: w.workshop };
}
function Te(e, t, l, o) {
  const s = /* @__PURE__ */ new Map();
  return (r) => {
    const f = Math.round(r.x) + ":" + Math.round(r.y);
    if (!s.has(f)) {
      const a = fe(e, t, l, r, o);
      s.size > 400 && s.clear(), s.set(f, a && "board" in a ? a.board : e);
    }
    return s.get(f);
  };
}
const We = {
  laneCues: !0,
  places: (e, t) => W(e, t),
  notes: (e, t, l, o) => he(W(e, t).parts, e, l, o),
  editsBetween: qe,
  layer: (e) => ge(e, De),
  cardKeys: "Right puts it under the card above it, Left takes it out, Up and Down move it among its neighbours.",
  label(e, t) {
    const l = e.cards.find((s) => "card-" + s.id === t);
    if (!l) return null;
    const o = e.cards.find((s) => s.id === l.parentId);
    return l.label + (l.role ? ", " + l.role : "") + (o ? ", under " + o.label : ", in " + e.lanes.find((s) => s.id === l.laneId).label);
  },
  chooser(e, t, l, o = {}) {
    if (C(e, o) === "matrix") return Te(e, t, l, o);
    const s = He(e, t, o), r = Ie(e, t), f = r.map((S) => S.next), { main: a, tray: h } = q(e), c = e.cards.find((S) => S.id === t), y = C(e, o), m = f.length > 1 ? pe(e, "card-" + t, l, (S) => xe(W(S, o).parts), (S, v) => S.closest(f, { stickiness: 4 }).withFloating({ ghost: { opacity: 0.3 } }).whenFar(v, { gapIn: 40, gapOut: 56 })) : null, { parts: w } = W(e, o), g = new Set(X(e, t));
    let k, A;
    return (S) => {
      const v = s(S);
      if (v !== void 0) return v ?? e;
      const E = y === "outline" ? null : V(w, S, g);
      if (E) {
        const d = Be(e, y, E, S, w.find((z) => z.name === "card-" + E), t), x = r.find((z) => z.spot.laneId === d.laneId && z.spot.under === d.under && z.spot.before === d.before);
        if (x) return x.next;
      }
      if (te(e, y, w, t, S)) {
        if (A === void 0 && (A = ie(e, t)), A && "refused" in A) return e;
        const d = m ? m(S) : e;
        if (d.cards.find((x) => x.id === t)?.laneId === a) return d;
        if (A) return A.board;
      }
      const B = m ? m(S) : e;
      return Le(B, e) ? c.laneId !== h && P(w.find((d) => d.name === "column-" + h), S) ? J(e, t, { laneId: h, under: null, before: null }) ?? e : P(w.find((d) => d.name === "column-" + a), S) && !V(w, S, /* @__PURE__ */ new Set()) ? (k === void 0 && (k = re(e, t)), k ?? e) : B : B;
    };
  },
  refusalAt(e, t, l, o, s) {
    const r = C(e, s);
    if (r === "matrix") {
      const k = fe(e, t, l, o, s);
      return k && "refused" in k ? { laneId: q(e).main, reason: k.refused } : null;
    }
    const f = ae(e, o, s);
    if (f) {
      const k = F(e, [{ kind: "set_owner", card: { id: t }, owner: f }]);
      return "refused" in k ? { laneId: q(e).main, reason: k.refused.reason } : null;
    }
    const { parts: a } = W(e, s);
    if (te(e, r, a, t, o)) {
      const k = ie(e, t);
      return k && "refused" in k ? { laneId: q(e).main, reason: k.refused, ...k.override && { override: k.override } } : null;
    }
    if (r === "outline") return null;
    const h = V(a, o, new Set(X(e, t))), c = h && Z(e, r, h), y = e.cards.find((k) => k.id === t);
    if (!c || c === y.parentId) return null;
    const m = J(e, t, { laneId: q(e).main, under: c, before: null }), w = m && e.behaviour ? se(e, m) : null, g = e.cards.find((k) => k.id === c);
    return w && "refused" in w ? {
      laneId: q(e).main,
      reason: w.refused.sentence,
      override: { edit: { kind: "nest_card", card: { id: t }, under: { id: c } }, to: "under " + (g?.label || "that card") }
    } : null;
  },
  noteUnder(e, t, l) {
    if (C(e, l) === "matrix") return null;
    const o = V(W(e, l).parts, t, /* @__PURE__ */ new Set());
    return o ? Z(e, C(e, l), o) : null;
  },
  keyEdit(e, t, l) {
    const o = e.cards.find((c) => "card-" + c.id === t);
    if (!o) return null;
    const s = K(e, o);
    if (e.nest?.layout === "matrix") {
      const c = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }, [y, m] = c[l.key] ?? [0, 0];
      if (!s || !y && !m) return null;
      const w = s.x + y, g = s.y + m;
      return w < 0 || w > 10 || g < 0 || g > 10 ? null : [{ kind: "score_card", card: { id: o.id }, x: w, y: g }];
    }
    const r = o.parentId ? H(e, o.parentId) : H(e, null, o.laneId), f = r.findIndex((c) => c.id === o.id), a = { id: o.id }, h = (c) => c ? { under: { id: c } } : { lane: { id: o.laneId } };
    switch (l.key) {
      case "ArrowRight":
        return f > 0 && o.laneId !== q(e).tray ? [{ kind: "nest_card", card: a, under: { id: r[f - 1].id } }] : null;
      case "ArrowLeft": {
        const c = e.cards.find((w) => w.id === o.parentId);
        if (!c) return null;
        const y = c.parentId ? H(e, c.parentId) : H(e, null, c.laneId), m = y[y.findIndex((w) => w.id === c.id) + 1];
        return [{ kind: "nest_card", card: a, ...h(c.parentId), ...m && { before: { id: m.id } } }];
      }
      case "ArrowUp":
        return f > 0 ? [{ kind: "nest_card", card: a, ...h(o.parentId), before: { id: r[f - 1].id } }] : null;
      case "ArrowDown":
        return f >= 0 && f < r.length - 1 ? [{ kind: "nest_card", card: a, ...h(o.parentId), ...r[f + 2] && { before: { id: r[f + 2].id } } }] : null;
    }
    return null;
  },
  handleDrag: () => null
};
ye("nest", We);
export {
  qe as nestEditsBetween,
  We as nestKit,
  W as nestLayout
};
