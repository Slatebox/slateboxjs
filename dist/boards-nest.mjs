import { partNotes as he, headlessDrag as pe, inside as P, tint as D, o as me, w as we, partsGeometry as xe, registerBoardKit as ye } from "./boards.mjs";
import { createBoardLayer as ge, applyWorkshopEdits as j, appearanceEditsBetween as ke, H as b, layerInk as Q } from "./workshop-model.mjs";
import { nestKids as T, nestAreas as R, nestSubtree as X, nestPlace as G, checkNest as ie, nestLegal as Ie, nestEmptyDrop as re, nestRules as Me, nestRoots as oe, nestCardText as ze } from "./workshop-nest.mjs";
import { nestScores as F, nestAxes as le, nestQuadrants as Se, quadrantOf as _e } from "./workshop-nest-plus.mjs";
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
}, Oe = (e) => ve[e.role ?? ""] ?? "#fffdf6", W = 64, Y = 8, K = 220, U = 84, Ae = 1.3, Ee = 1.35, Le = 54, $e = 30, ee = { "do-now": "#d5e9e3", plan: "#dedef4", later: "#f3eee0", skip: "#efd7dc" }, C = (e, t) => e.nest?.layout === "matrix" ? "matrix" : t.narrow ? "outline" : e.nest?.layout ?? "clusters", de = (e, t) => !t.narrow && !!e.nest?.owners?.length && e.nest?.layout === "tree";
function ce(e) {
  const t = !!e.narrow, d = t ? Math.max(260, Math.min(358, (e.width ?? 358) - 16)) : 560;
  return { narrow: t, size: d, left: t ? 8 : K + 16, top: t ? 56 : U + 26, w: t ? 92 : 136, h: t ? 34 : 44 };
}
function Be(e, t, d, r = 0) {
  const i = e.left + t / 10 * e.size, o = e.top + (10 - d) / 10 * e.size;
  return { x: Math.min(e.left + e.size - e.w, Math.max(e.left, i - e.w / 2 + r)), y: Math.min(e.top + e.size - e.h, Math.max(e.top, o - e.h / 2 + r)) };
}
function De(e, t) {
  const d = (r) => Math.max(0, Math.min(10, Math.round(r)));
  return { x: d((t.x + e.w / 2 - e.left) / e.size * 10), y: d(10 - (t.y + e.h / 2 - e.top) / e.size * 10) };
}
function J(e, t) {
  const d = [], r = (i, o) => {
    d.push({ card: i, depth: o });
    for (const u of T(e, i.id)) r(u, o + 1);
  };
  for (const i of oe(e, t)) r(i, 0);
  return d;
}
const ne = (e, t) => we(ze(e, t), t);
function H(e, t = {}) {
  const d = C(e, t), { main: r, tray: i } = R(e), o = [], u = t.lesson && d === "tree" ? Ae : t.lesson && d === "outline" ? Ee : 1, c = (l) => Math.round(l * u), p = (l, g, S, M, _) => {
    o.push({ name: "lane-" + l, x: g, y: S, width: M - b, height: c(40), text: e.lanes.find((E) => E.id === l).label, fill: l === i ? "#e9e5da" : "#d5e9e3", fontSize: c(16) }), o.push({ name: "caption-" + l, x: g, y: S + c(44), width: M, height: c(26), text: _, fill: "transparent", lineWidth: 0, fontSize: c(14) });
  }, f = (l) => Me.caption(e, l), x = (l, g, S, M, _ = W) => o.push({ name: "card-" + l.id, x: g, y: S, width: M, height: _, text: ne(e, l), fill: Oe(l), fontSize: c(14) });
  if (d === "matrix") {
    const l = ce(t), g = le(e), S = (h) => (e.behaviour?.rules ?? []).find((k) => k.on && k.kind === "quadrant" && k.quadrant === h);
    for (const h of Se) {
      const k = l.left + (h.high[0] ? l.size / 2 : 0), n = l.top + (h.high[1] ? 0 : l.size / 2), s = e.cards.filter((O) => _e(e, O) === h.id).length, a = S(h.id);
      o.push({ name: "column-q-" + h.id, x: k, y: n, width: l.size / 2, height: l.size / 2, fill: D(ee[h.id], 0.35), line: D(ee[h.id], 0.1) }), o.push({
        name: "caption-q-" + h.id,
        x: k + 6,
        y: n + (h.high[1] ? 6 : l.size / 2 - 32),
        width: l.size / 2 - 12 - b,
        height: 26,
        fill: "transparent",
        lineWidth: 0,
        fontSize: l.narrow ? 12 : 14,
        text: h.label + " · " + (a ? s + " / " + a.max : String(s)),
        ...a && s > a.max && { ink: me.ink }
      });
    }
    o.push({ name: "caption-axis-y", x: l.left, y: l.top - 26, width: 200, height: 22, text: "↑ " + g.y.label, fill: "transparent", lineWidth: 0, fontSize: 13 }), o.push({ name: "caption-axis-x", x: l.left + l.size - 200, y: l.top + l.size + 4, width: 200, height: 22, text: g.x.label + " →", fill: "transparent", lineWidth: 0, fontSize: 13 });
    const M = /* @__PURE__ */ new Map();
    for (const h of e.cards) {
      const k = F(e, h);
      if (!k) continue;
      const n = k.x + ":" + k.y, s = (M.get(n) ?? 0) * 8;
      M.set(n, (M.get(n) ?? 0) + 1);
      const a = Be(l, k.x, k.y, s);
      o.push({ name: "card-" + h.id, x: a.x, y: a.y, width: l.w, height: l.h, text: ne(e, h), fill: "#fffdf6", fontSize: l.narrow ? 11 : 13 });
    }
    const _ = J(e, i);
    let E, A;
    if (l.narrow) {
      let h = l.top + l.size + 34;
      p(i, 8, h, l.size, f(i)), h += 76, _.forEach(({ card: k }) => {
        x(k, 8, h, l.size, 40), h += 46;
      }), E = l.size + 16, A = h + 10, o.unshift({ name: "column-" + i, x: 2, y: l.top + l.size + 30, width: E - 4, height: A - l.top - l.size - 30, fill: D("#e9e5da", 0.5), line: D("#e9e5da", 0.1) });
    } else
      p(i, 8, 6, K - 16, f(i)), _.forEach(({ card: h }, k) => x(h, 8, U + k * (W + Y), K - 16)), E = l.left + l.size + 16, A = Math.max(U + Math.max(1, _.length + 1) * (W + Y), l.top + l.size + 34), o.unshift({ name: "column-" + i, x: 2, y: 0, width: K - 4, height: A, fill: D("#e9e5da", 0.5), line: D("#e9e5da", 0.1) });
    return p(r, l.left, l.narrow ? 0 : 6, l.narrow ? l.size : Math.min(l.size, 640), f(r)), o.splice(o.findIndex((h) => h.name === "caption-" + r), 1), o.unshift({ name: "column-" + r, x: l.left - 6, y: (l.narrow, 0), width: l.size + 12, height: l.top + l.size + 30, fill: D("#d5e9e3", 0.75), line: D("#d5e9e3", 0.1) }), { parts: o, width: E, height: A };
  }
  if (d === "outline") {
    const l = Math.max(300, t.width ?? 358);
    let g = 0;
    const S = !!t.lesson;
    for (const M of [r, i]) {
      const _ = g;
      p(M, 8, g + 6, l - 16, f(M)), g += c(82);
      const E = J(e, M);
      if (S && M === i) {
        const A = Math.floor((l - 24) / 2);
        E.forEach(({ card: h }, k) => x(h, 8 + k % 2 * (A + 8), g + Math.floor(k / 2) * c(52), A, c(44))), g += Math.ceil(E.length / 2) * c(52);
      } else
        for (const { card: A, depth: h } of E)
          x(A, 8 + 20 * h, g, l - 16 - 20 * h, c(44)), g += c(52);
      g += c(S ? 20 : 44), o.unshift({ name: "column-" + M, x: 2, y: _, width: l - 4, height: g - _, fill: D(M === i ? "#e9e5da" : "#d5e9e3", 0.6), line: D("#d5e9e3", 0.1) }), g += 10;
    }
    return { parts: o, width: l, height: g };
  }
  const m = !!t.lesson && d === "tree", y = c(K), w = c(U), I = c(m ? Le : W), L = J(e, i), N = !!t.lesson && !L.length;
  p(i, 8, 6, y - 16, f(i)), L.forEach(({ card: l }, g) => x(l, 8, w + g * (I + Y), y - 16, I));
  const z = N ? w + 8 : w + Math.max(1, L.length + (m ? 0 : 1)) * (I + Y), v = y + 16;
  let $, B;
  if (d === "clusters") {
    const S = oe(e, r);
    let M = U, _ = 0;
    S.forEach((E, A) => {
      A && A % 4 === 0 && (M += _ + 16, _ = 0);
      const h = v + A % 4 * 220;
      let k = M;
      const n = (s, a) => {
        x(s, h + 12 * a, k, 208 - 12 * a, a ? W : 56), k += (a ? W : 56) + 6;
        for (const O of T(e, s.id)) n(O, a + 1);
      };
      n(E, 0), _ = Math.max(_, k - M);
    }), $ = v + 4 * 220 + 8, B = Math.max(z, M + _ + W + 40), p(r, v, 6, Math.min($ - v - 8, 640), f(r));
  } else {
    const l = c(192), g = I + c(m ? $e : 44), S = de(e, t) ? e.nest.owners : [], M = w + (S.length ? 64 : 0);
    S.forEach((h, k) => {
      const n = e.cards.filter((s) => s.owner === h.id).length;
      o.push({ name: "caption-owner-" + h.id, x: v + k * 152, y: U - 4, width: 140, height: 52, text: h.label + `
` + n, fill: "#f3eee0", fontSize: 14 });
    });
    let _ = 0, E = 0;
    const A = (h, k) => {
      E = Math.max(E, k);
      const s = T(e, h.id).map((O) => A(O, k + 1)), a = s.length ? (s[0] + s[s.length - 1]) / 2 : _++;
      return x(h, v + a * l, M + k * g, c(176), I), a;
    };
    for (const h of T(e, null, r)) A(h, 0);
    $ = v + Math.max(3, _, S.length * 152 / l) * l + 8, B = Math.max(z, M + (E + 1) * g + c(m ? 24 : 56)), p(r, v, 6, Math.min($ - v - 8, 640), f(r));
  }
  return o.unshift(
    { name: "column-" + r, x: v - 6, y: 0, width: $ - v + 4, height: B, fill: D("#d5e9e3", 0.75), line: D("#d5e9e3", 0.1) },
    { name: "column-" + i, x: 2, y: 0, width: y - 4, height: N ? z : B, fill: D("#e9e5da", 0.5), line: D("#e9e5da", 0.1), ...N && { borderStyle: "dashed" } }
  ), { parts: o, width: $, height: B };
}
function Re(e, t) {
  if (C(e, t.layout) !== "tree") return [];
  const { parts: d } = H(e, t.layout), r = new Map(d.map((i) => [i.name, i]));
  return e.cards.flatMap((i) => {
    const o = i.parentId && r.get("card-" + i.parentId), u = r.get("card-" + i.id);
    if (!o || !u) return [];
    const c = o.x + o.width / 2, p = o.y + o.height, f = u.x + u.width / 2, x = u.y, m = (p + x) / 2;
    return [{ t: "path", d: `M ${c} ${p} V ${m} H ${f} V ${x}`, color: Q.week, width: 2 }];
  }).concat(Te(e, r));
}
function Te(e, t) {
  if (e.truth?.t !== "parents") return [];
  const d = [];
  for (const [r, i] of Object.entries(e.truth.parent)) {
    if (i === null) continue;
    const o = e.cards.find((L) => L.id === r), u = t.get("card-" + i), c = t.get("card-" + r);
    if (!o || !u || !c) continue;
    const p = u.x + u.width / 2, f = u.y + u.height, x = c.x + c.width / 2, m = c.y;
    if (o.parentId === i) {
      const L = (f + m) / 2;
      d.push({ t: "path", d: `M ${p} ${f} V ${L} H ${x} V ${m}`, color: Q.accept, width: 5, strokeOpacity: 0.35, role: "truth-ghost" });
      continue;
    }
    const y = c.x + c.width / 2, w = c.y, I = Math.atan2(f - w, p - y) * 180 / Math.PI;
    d.push({ t: "path", d: `M ${y} ${w} L ${p} ${f}`, color: Q.refuse, width: 2, dash: "6 6", role: "truth-hint", arrow: { x: p, y: f, angle: I } });
  }
  return d;
}
function V(e, t, d) {
  for (let r = e.length - 1; r >= 0; r--) {
    const i = e[r];
    if (i.name.startsWith("card-") && !d.has(i.name.slice(5)) && P(i, t)) return i.name.slice(5);
  }
  return null;
}
function Z(e, t, d) {
  const r = e.cards.find((i) => i.id === d);
  return r.laneId === R(e).tray ? null : t === "tree" || !r.parentId || e.cards.some((i) => i.parentId === d) ? d : r.parentId;
}
function Ne(e, t, d, r, i, o) {
  const u = e.cards.find((m) => m.id === d);
  if (Z(e, t, d) === d) return { laneId: u.laneId, under: d, before: null };
  const p = u.parentId ?? null, f = (p ? T(e, p) : T(e, null, u.laneId)).filter((m) => m.id !== o), x = r.y > i.y + i.height / 2;
  return { laneId: u.laneId, under: p, before: x ? f[f.findIndex((m) => m.id === d) + 1]?.id ?? null : d };
}
const qe = (e, t) => e === t || JSON.stringify(e.cards) === JSON.stringify(t.cards);
function te(e, t, d, r, i) {
  const { main: o, tray: u } = R(e);
  return e.cards.find((c) => c.id === r)?.laneId !== u || t === "outline" && T(e, null, o).length ? !1 : P(d.find((c) => c.name === "column-" + o), i) && !V(d, i, /* @__PURE__ */ new Set());
}
function se(e, t) {
  const { main: d, tray: r } = R(e), i = e.cards.find((f) => f.id === t);
  if (!i || i.laneId !== r) return null;
  const o = re(e, t);
  if (o) return { board: o };
  if ((e.behaviour?.rules ?? []).find((f) => f.on && f.kind === "emptyDrop")?.drop === "unsorted" && T(e, null, d).length)
    return { refused: "A card let go on empty space goes back to " + e.lanes[1].label + ". Let go on the card it goes under." };
  const c = G(e, t, { laneId: d, under: null, before: null });
  if (!c) return null;
  const p = e.behaviour ? ie(e, c) : null;
  return p && "refused" in p ? { refused: p.refused.sentence, override: { edit: { kind: "nest_card", card: { id: t }, lane: { id: d } }, to: "to " + e.lanes[0].label } } : { board: c };
}
function He(e, t) {
  const d = [], r = new Set((e.nest?.aliases ?? []).map(([n]) => n));
  for (const [n, s] of t.nest?.aliases ?? [])
    !r.has(n) && e.cards.some((a) => a.id === n) && !t.cards.some((a) => a.id === n) && d.push({ kind: "merge_cards", card: { id: n }, into: { id: s } });
  let i = e;
  if (d.length) {
    const n = j(e, d);
    "refused" in n || (i = n.workshop);
  }
  const o = new Map(i.cards.map((n) => [n.id, n])), u = /* @__PURE__ */ new Set(), c = [], p = [], f = [], x = [], m = [], y = [], w = [];
  for (const n of t.cards) {
    if (o.has(n.id) || n.parentId || n.role !== "pile") continue;
    const s = t.cards.filter((a) => a.parentId === n.id);
    s.length !== 1 || !o.has(s[0].id) || (c.push({ kind: "start_pile", card: { id: s[0].id }, ...n.label !== "New pile" && { label: n.label } }), u.add(n.id).add(s[0].id));
  }
  for (const n of i.cards) t.cards.some((s) => s.id === n.id) || p.push({ kind: "remove_card", card: { id: n.id } });
  for (const n of t.nest?.fields ?? [])
    (i.nest?.fields ?? []).some((s) => s.id === n.id) || f.push({ kind: "add_field", label: n.label, ...n.currency && { currency: n.currency }, ...n.flag && { flag: !0 } });
  for (const n of t.nest?.fields ?? []) {
    const s = (i.nest?.fields ?? []).find((a) => a.id === n.id);
    s && s.label !== n.label && f.push({ kind: "rename_field", field: n.id, label: n.label });
  }
  for (const n of t.nest?.owners ?? []) (i.nest?.owners ?? []).some((s) => s.id === n.id) || f.push({ kind: "add_owner", label: n.label });
  t.nest && i.nest?.layout !== t.nest.layout && f.push({ kind: "set_layout", layout: t.nest.layout });
  const I = le(t), L = new Set(I ? t.cards.filter((n) => {
    const s = o.get(n.id), a = F(t, n);
    if (!a || u.has(n.id)) return !1;
    const O = s && F(i, s);
    return !O || O.x !== a.x || O.y !== a.y;
  }).map((n) => n.id) : []), N = [...L].map((n) => {
    const s = F(t, t.cards.find((a) => a.id === n));
    return { kind: "score_card", card: { id: n }, x: s.x, y: s.y };
  }), z = t.cards.filter((n) => !o.has(n.id) && !u.has(n.id)), v = /* @__PURE__ */ new Set();
  for (; v.size < z.length; ) {
    const n = z.filter((s) => !v.has(s.id) && (!s.parentId || !z.some((a) => a.id === s.parentId) || v.has(s.parentId)));
    if (!n.length) break;
    for (const s of n)
      v.add(s.id), x.push({
        kind: "add_card",
        lane: { id: s.laneId },
        label: s.label,
        ...s.parentId && { under: { id: s.parentId } },
        ...s.role && { role: s.role },
        ...s.source && { source: s.source }
      });
  }
  const $ = (n) => {
    let s = 0;
    for (let a = t.cards.find((O) => O.id === n); a?.parentId && s < 12; a = t.cards.find((O) => O.id === a.parentId)) s++;
    return s;
  }, B = (n, s) => (s.parentId ? T(n, s.parentId) : T(n, null, s.laneId)).map((a) => a.id), l = t.cards.filter((n) => {
    const s = o.get(n.id);
    if (!s || u.has(n.id) || L.has(n.id)) return !1;
    if (s.parentId !== n.parentId || s.laneId !== n.laneId && !n.parentId) return !0;
    const a = B(t, n).filter((q) => o.has(q)), O = B(i, s).filter((q) => a.includes(q));
    return a[a.indexOf(n.id) - 1] !== O[O.indexOf(n.id) - 1];
  }), g = new Map(l.map((n) => [n.id, B(t, n).indexOf(n.id)]));
  l.sort((n, s) => $(n.id) - $(s.id) || (n.parentId ?? n.laneId).localeCompare(s.parentId ?? s.laneId) || g.get(s.id) - g.get(n.id));
  for (const n of l) {
    const s = B(t, n), a = s[s.indexOf(n.id) + 1];
    m.push({ kind: "nest_card", card: { id: n.id }, ...n.parentId ? { under: { id: n.parentId } } : { lane: { id: n.laneId } }, ...a && { before: { id: a } } });
  }
  for (const n of t.cards) {
    const s = o.get(n.id);
    !s || u.has(n.id) || (s.label !== n.label && w.push({ kind: "rename_card", card: { id: n.id }, label: n.label }), n.role && s.role !== n.role && y.push({ kind: "set_role", card: { id: n.id }, role: n.role }), n.source && s.source !== n.source && w.push({ kind: "set_source", card: { id: n.id }, source: n.source }));
  }
  for (const n of t.cards) {
    const s = o.get(n.id);
    for (const a of /* @__PURE__ */ new Set([...Object.keys(s?.fields ?? {}), ...Object.keys(n.fields ?? {})]))
      L.has(n.id) && (a === I.x.id || a === I.y.id) || s?.fields?.[a] !== n.fields?.[a] && w.push({ kind: "set_field", card: { id: n.id }, field: a, value: n.fields?.[a] ?? null });
  }
  const S = [], M = /* @__PURE__ */ new Map(), _ = (n) => {
    if (M.has(n.id)) return M.get(n.id);
    const s = t.cards.find((O) => O.id === n.parentId), a = o.has(n.id) ? o.get(n.id).owner : s ? o.has(s.id) ? o.get(s.id).owner : _(s) : void 0;
    return M.set(n.id, a), a;
  };
  t.cards.forEach(_);
  for (const n of [...t.cards].sort((s, a) => $(s.id) - $(a.id))) {
    const s = M.get(n.id);
    if (!n.owner || n.owner === s) continue;
    const O = X(t, n.id).slice(1).filter((q) => M.get(q) === s && t.cards.find((ue) => ue.id === q).owner === n.owner);
    S.push({ kind: "set_owner", card: { id: n.id }, owner: n.owner, carry: O.map((q) => ({ id: q })) });
    for (const q of [n.id, ...O]) M.set(q, n.owner);
  }
  for (const n of t.lanes) {
    const s = i.lanes.find((a) => a.id === n.id);
    s && s.label !== n.label && w.push({ kind: "rename_lane", lane: { id: n.id }, label: n.label });
  }
  e.title !== t.title && w.push({ kind: "rename_workshop", title: t.title });
  const E = [...d, ...c, ...p, ...f, ...x], A = [...N, ...w, ...S, ...ke(e, t)], h = [...E, ...m, ...y, ...A];
  if (!m.length || !y.length) return h;
  const k = [...E, ...y, ...m, ...A];
  return "refused" in j(e, h) && !("refused" in j(e, k)) ? k : h;
}
function ae(e, t, d) {
  if (!de(e, d)) return null;
  const r = H(e, d).parts.find((i) => i.name.startsWith("caption-owner-") && P(i, t));
  return r ? r.name.slice(14) : null;
}
function We(e, t, d) {
  const r = /* @__PURE__ */ new Map();
  return (i) => {
    const o = ae(e, i, d);
    if (o) {
      if (!r.has(o)) {
        const u = j(e, [{ kind: "set_owner", card: { id: t }, owner: o }]);
        r.set(o, "refused" in u ? null : u.workshop);
      }
      return r.get(o);
    }
  };
}
function fe(e, t, d, r, i) {
  const o = ce(i), { parts: u } = H(e, i), c = e.cards.find((w) => w.id === t);
  if (c.laneId !== R(e).tray && P(u.find((w) => w.name === "column-" + R(e).tray), r)) {
    const w = G(e, t, { laneId: R(e).tray, under: null, before: null });
    return w ? { board: w } : null;
  }
  const p = { x: r.x - d.x, y: r.y - d.y };
  if (!P({ x: o.left - o.w / 2, y: o.top - o.h / 2, width: o.size + o.w, height: o.size + o.h }, { x: p.x + o.w / 2, y: p.y + o.h / 2 })) return null;
  const { x: f, y: x } = De(o, p), m = F(e, c);
  if (m && m.x === f && m.y === x) return { board: e };
  const y = j(e, [{ kind: "score_card", card: { id: t }, x: f, y: x }]);
  return "refused" in y ? { refused: y.refused.reason } : { board: y.workshop };
}
function Ce(e, t, d, r) {
  const i = /* @__PURE__ */ new Map();
  return (o) => {
    const u = Math.round(o.x) + ":" + Math.round(o.y);
    if (!i.has(u)) {
      const c = fe(e, t, d, o, r);
      i.size > 400 && i.clear(), i.set(u, c && "board" in c ? c.board : e);
    }
    return i.get(u);
  };
}
const Pe = {
  laneCues: !0,
  places: (e, t) => H(e, t),
  notes: (e, t, d, r) => he(H(e, t).parts, e, d, r),
  editsBetween: He,
  layer: (e) => ge(e, Re),
  cardKeys: "Right puts it under the card above it, Left takes it out, Up and Down move it among its neighbours.",
  label(e, t) {
    const d = e.cards.find((i) => "card-" + i.id === t);
    if (!d) return null;
    const r = e.cards.find((i) => i.id === d.parentId);
    return d.label + (d.role ? ", " + d.role : "") + (r ? ", under " + r.label : ", in " + e.lanes.find((i) => i.id === d.laneId).label);
  },
  chooser(e, t, d, r = {}) {
    if (C(e, r) === "matrix") return Ce(e, t, d, r);
    const i = We(e, t, r), o = Ie(e, t), u = o.map((z) => z.next), { main: c, tray: p } = R(e), f = e.cards.find((z) => z.id === t), x = C(e, r), m = x === "outline" && !!r.lesson && e.nest?.layout === "tree", y = u.length > 1 ? pe(e, "card-" + t, d, (z) => xe(H(z, r).parts), (z, v) => z.closest(u, { stickiness: 4 }).withFloating({ ghost: { opacity: 0.3 } }).whenFar(v, { gapIn: 40, gapOut: 56 })) : null, { parts: w } = H(e, r), I = new Set(X(e, t));
    let L, N;
    return (z) => {
      const v = i(z);
      if (v !== void 0) return v ?? e;
      const $ = x === "outline" && !m ? null : V(w, z, I);
      if ($) {
        const l = Ne(e, m ? "tree" : x, $, z, w.find((S) => S.name === "card-" + $), t), g = o.find((S) => S.spot.laneId === l.laneId && S.spot.under === l.under && S.spot.before === l.before);
        if (g) return g.next;
      }
      if (te(e, x, w, t, z)) {
        if (N === void 0 && (N = se(e, t)), N && "refused" in N) return e;
        const l = y ? y(z) : e;
        if (l.cards.find((g) => g.id === t)?.laneId === c) return l;
        if (N) return N.board;
      }
      const B = y ? y(z) : e;
      return qe(B, e) ? f.laneId !== p && P(w.find((l) => l.name === "column-" + p), z) ? G(e, t, { laneId: p, under: null, before: null }) ?? e : P(w.find((l) => l.name === "column-" + c), z) && !V(w, z, /* @__PURE__ */ new Set()) ? (L === void 0 && (L = re(e, t)), L ?? e) : B : B;
    };
  },
  refusalAt(e, t, d, r, i) {
    const o = C(e, i);
    if (o === "matrix") {
      const I = fe(e, t, d, r, i);
      return I && "refused" in I ? { laneId: R(e).main, reason: I.refused } : null;
    }
    const u = ae(e, r, i);
    if (u) {
      const I = j(e, [{ kind: "set_owner", card: { id: t }, owner: u }]);
      return "refused" in I ? { laneId: R(e).main, reason: I.refused.reason } : null;
    }
    const { parts: c } = H(e, i);
    if (te(e, o, c, t, r)) {
      const I = se(e, t);
      return I && "refused" in I ? { laneId: R(e).main, reason: I.refused, ...I.override && { override: I.override } } : null;
    }
    if (o === "outline") return null;
    const p = V(c, r, new Set(X(e, t))), f = p && Z(e, o, p), x = e.cards.find((I) => I.id === t);
    if (!f || f === x.parentId) return null;
    const m = G(e, t, { laneId: R(e).main, under: f, before: null }), y = m && e.behaviour ? ie(e, m) : null, w = e.cards.find((I) => I.id === f);
    return y && "refused" in y ? {
      laneId: R(e).main,
      reason: y.refused.sentence,
      override: { edit: { kind: "nest_card", card: { id: t }, under: { id: f } }, to: "under " + (w?.label || "that card") }
    } : null;
  },
  noteUnder(e, t, d) {
    if (C(e, d) === "matrix") return null;
    const r = V(H(e, d).parts, t, /* @__PURE__ */ new Set());
    return r ? Z(e, C(e, d), r) : null;
  },
  keyEdit(e, t, d) {
    const r = e.cards.find((f) => "card-" + f.id === t);
    if (!r) return null;
    const i = F(e, r);
    if (e.nest?.layout === "matrix") {
      const f = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }, [x, m] = f[d.key] ?? [0, 0];
      if (!i || !x && !m) return null;
      const y = i.x + x, w = i.y + m;
      return y < 0 || y > 10 || w < 0 || w > 10 ? null : [{ kind: "score_card", card: { id: r.id }, x: y, y: w }];
    }
    const o = r.parentId ? T(e, r.parentId) : T(e, null, r.laneId), u = o.findIndex((f) => f.id === r.id), c = { id: r.id }, p = (f) => f ? { under: { id: f } } : { lane: { id: r.laneId } };
    switch (d.key) {
      case "ArrowRight":
        return u > 0 && r.laneId !== R(e).tray ? [{ kind: "nest_card", card: c, under: { id: o[u - 1].id } }] : null;
      case "ArrowLeft": {
        const f = e.cards.find((y) => y.id === r.parentId);
        if (!f) return null;
        const x = f.parentId ? T(e, f.parentId) : T(e, null, f.laneId), m = x[x.findIndex((y) => y.id === f.id) + 1];
        return [{ kind: "nest_card", card: c, ...p(f.parentId), ...m && { before: { id: m.id } } }];
      }
      case "ArrowUp":
        return u > 0 ? [{ kind: "nest_card", card: c, ...p(r.parentId), before: { id: o[u - 1].id } }] : null;
      case "ArrowDown":
        return u >= 0 && u < o.length - 1 ? [{ kind: "nest_card", card: c, ...p(r.parentId), ...o[u + 2] && { before: { id: o[u + 2].id } } }] : null;
    }
    return null;
  },
  handleDrag: () => null
};
ye("nest", Pe);
export {
  He as nestEditsBetween,
  Pe as nestKit,
  H as nestLayout
};
