import { l as Ae, appearanceChips as _e, H as Me, c as Y, d as ne, workshopLaneHeader as $e, L as Ee, e as Ie, registerRuleControls as Be } from "./workshop-model.mjs";
import { r as Ze } from "./workshop-model.mjs";
const oe = 98, z = 88, ue = 228, re = 24, ge = 5, de = 6, he = 40, Se = 30;
function Pe(i) {
  return i.kind === "pipeline" ? "pipeline" : i.kind === "launch-plan" || i.kind === "hiring-plan" ? "time" : i.kind === "nest" ? "nest" : Ae(i) ? "lanes" : null;
}
const Le = (i) => i.behaviour?.rules ?? [], Te = (i, p) => i.lanes.find((f) => f.id === p)?.label ?? p, ae = (i, p) => i.cards.filter((f) => f.laneId === p).length, ce = (i, p, f) => Math.max(p, Math.min(f, i)), W = (i, p, f, h) => ({ x: Math.round(i - f / 2), y: Math.round(p - h / 2), width: Math.round(f), height: Math.round(h) }), ye = (i, p, f = !0) => Math.ceil((i.length * 13 * 0.55 + (f ? 22 : 0) + 24) * p);
function Ce(i, p) {
  const f = Le(i).find((h) => h.kind === "capacity" && h.where === p.id);
  return f ? { max: f.max, rule: f } : p.capacity !== void 0 ? { max: p.capacity } : null;
}
function le(i, p, f) {
  const h = Ce(i, p);
  return (h?.max ?? null) === f ? [] : h?.rule ? f === null ? [{ kind: "remove_rule", rule: h.rule.id }] : [{ kind: "set_rule", rule: h.rule.id, max: f }] : h || !i.behaviour ? [{ kind: "set_lane_capacity", lane: { id: p.id }, capacity: f }] : f === null ? [] : [{ kind: "add_rule", rule: { kind: "capacity", where: p.id, max: f } }];
}
const De = (i, p, f = !1) => p === null ? i + " holds any number of cards" : i + " holds " + p + (f ? " (a warning only)" : "");
function we(i, p, f) {
  const h = p === "lanes" && !f.label ? $e(i, f) : null, s = f.label ?? h?.label ?? { x: f.x + 6, y: f.y + 6, width: Math.min(ue, f.width - 12) - Me, height: Ee }, a = f.value ?? h?.value, c = Math.max(s.y + s.height, f.caption ? f.caption.y + f.caption.height : -1 / 0) + ne;
  return { label: s, value: a, strip: c, below: (p === "lanes" || p === "pipeline" ? c + Y : s.y + s.height) + 14 };
}
function Oe(i, p, f = {}) {
  const h = Pe(i);
  if (!h) return [];
  const s = ce(f.scale ?? 1, 1, 3), a = 44 * s, c = { width: p?.width ?? i.lanes.length * 244, height: p?.height ?? oe + z }, l = p?.places ?? [], b = [], C = Le(i);
  let P = 0;
  const x = c.height + 18 * s, g = (n) => {
    const o = n.look.label ?? "", e = n.look.shape ?? "chip", d = e === "step" ? a : Math.max(a, ye(o, s, !!n.look.icon));
    b.push({ ...n, look: { ...n.look, shape: e }, hit: { x: Math.round(P), y: Math.round(x), width: d, height: Math.round(a) } }), P += d + 8 * s;
  }, { rail: $, swatches: E } = _e(i, l.map((n) => n.laneId)), T = (n) => {
    const o = E.find((k) => k.key === n), e = l.find((k) => k.laneId === n);
    if (!o || !e) return null;
    const d = we(i, h, e), t = d.label.x + d.label.width + ne + Y / 2;
    if (t + Y / 2 > e.x + e.width + 0.5) return null;
    const r = i.lanes.find((k) => k.id === n)?.label ?? o.sentence.split(":")[0], u = o.now ?? "own", v = o.edit.color;
    let y = d.label.y + d.label.height / 2;
    for (const k of [e.caption, d.value]) k && Ie(W(t, y, Y, Y), k) && (y = Math.max(e.y + Y / 2, k.y - Y / 2));
    const m = W(t, y, Y, Y);
    return {
      id: "color:" + o.key,
      primitive: "look",
      anchor: { kind: "lane", id: o.key },
      hit: m,
      group: r,
      state: { value: o.now, sentence: o.sentence },
      label: r + " color: " + u + ". Press for " + (v && v !== "none" ? v : "its own color") + ".",
      hint: "Change color (now: " + u + ")",
      hintAt: { x: m.x + m.width / 2, y: d.below },
      hintBounds: { left: e.x + 4, right: e.x + (h === "lanes" ? Math.min(ue, e.width) : e.width) - 4 },
      look: { shape: "badge", icon: "color", swatch: o.swatch },
      gestures: { tap: [o.edit] }
    };
  }, F = /* @__PURE__ */ new Set();
  if (h === "lanes" || h === "pipeline") {
    for (const n of i.lanes) {
      const o = l.find((L) => L.laneId === n.id);
      if (!o) continue;
      const e = Ce(i, n), d = e?.rule?.severity === "warn", t = C.some((L) => L.kind === "bin" && L.lane === n.id), r = n.label, u = De(r, e?.max ?? null, d), v = h === "lanes" ? Math.min(ue, o.width) : o.width, y = we(i, h, o), m = Y, k = y.strip + m / 2, A = Math.max(y.label.x + y.label.width + Me, o.x + v - 6), N = (L) => ({ x: L.x + L.width / 2, y: y.below }), H = { left: o.x + 4, right: o.x + v - 4 }, I = (L) => b.push({ ...L, group: r, hintAt: N(L.hit), hintBounds: H }), M = T(n.id);
      if (M && (b.push(M), F.add(n.id)), h === "lanes") {
        const L = C.find((S) => S.kind === "bin" && S.lane === n.id);
        I({
          id: "bin:" + n.id,
          primitive: "bin",
          anchor: { kind: "lane", id: n.id },
          hit: W(y.label.x + m / 2, k, m, m),
          pressed: !!L,
          state: { value: !!L, sentence: L ? r + " is a bin: it archives the cards dropped in it" : r + " is not a bin", ...L && { ruleId: L.id } },
          label: L ? r + " is a bin. Press to make it an ordinary column." : "Make " + r + " a bin that archives cards" + (e ? " (its limit goes)" : "") + ".",
          look: { shape: "badge", icon: "bin", on: !!L },
          gestures: { tap: L ? [{ kind: "remove_rule", rule: L.id }] : [...le(i, n, null), { kind: "add_rule", rule: { kind: "bin", lane: n.id } }] }
        });
      } else if (n.role === "won")
        I({
          id: "gate:" + n.id,
          primitive: "gate",
          anchor: { kind: "lane", id: n.id },
          hit: W(y.label.x + m / 2, k, m, m),
          pressed: !0,
          disabled: !0,
          state: { value: !0, sentence: r + " needs an amount" },
          label: r + " needs an amount. Every pipeline asks a won deal for one, so this stays on.",
          hint: "Always needs an amount",
          look: { shape: "badge", icon: "gate", on: !0 },
          gestures: {}
        });
      else if (!n.role) {
        const L = C.find((S) => S.kind === "gate" && S.into === n.id);
        I({
          id: "gate:" + n.id,
          primitive: "gate",
          anchor: { kind: "lane", id: n.id },
          hit: W(y.label.x + m / 2, k, m, m),
          pressed: !!L,
          state: { value: !!L, sentence: L ? r + " needs an amount" : r + " takes any deal", ...L && { ruleId: L.id } },
          label: L ? r + " needs an amount. Press to let any deal in." : "Make " + r + " need an amount.",
          look: { shape: "badge", icon: "gate", on: !!L },
          gestures: { tap: L ? [{ kind: "remove_rule", rule: L.id }] : [{ kind: "add_rule", rule: { kind: "gate", into: n.id, needs: ["amount"] } }] }
        });
      }
      const O = e?.rule ? [{ kind: "set_rule", rule: e.rule.id, severity: d ? "refuse" : "warn" }] : void 0, K = e && !e.rule ? Math.max(1, ae(i, n.id)) : 1, q = e ? e.max <= 1 ? null : e.max - 1 : null, Q = e ? Math.min(re, e.max + 1) : Math.max(1, ae(i, n.id)), J = h === "pipeline" ? "deal" : "card", D = !y.value && !t ? e ? "limit " + e.max : "no limit" : null, U = D ? Math.max(m, ye(D, 1, !1)) : 0, ee = D ? W(A - m - ne - U / 2, k, U, m) : null, V = y.value ? y.value.x - ne - m / 2 : ee ? ee.x - ne - m / 2 : A - m * 1.5 - ne, ie = !!(e && q !== null && q < K);
      if (e && !t && I({
        id: "capacity-minus:" + n.id,
        primitive: "capacity",
        anchor: { kind: "lane", id: n.id },
        hit: W(V, k, m, m),
        state: { value: e.max, sentence: u, ...e.rule && { ruleId: e.rule.id } },
        ...ie ? {
          disabled: !0,
          label: r + " holds " + ae(i, n.id) + " " + J + "s now, so its limit of " + e.max + " cannot go lower. Move a " + J + " out first.",
          hint: "Holds " + ae(i, n.id) + ": cannot go lower",
          look: { shape: "step", icon: "minus", on: !1 },
          gestures: {}
        } : {
          label: e.max <= 1 ? "Remove the limit on " + r : r + ": hold one fewer " + J + " (now " + e.max + ")",
          hint: e.max <= 1 ? "Remove the limit" : "One fewer (now " + e.max + ")",
          look: { shape: "step", icon: "minus", on: !0 },
          gestures: { tap: le(i, n, q) }
        }
      }), D && ee && I({
        id: "capacity-value:" + n.id,
        primitive: "capacity",
        anchor: { kind: "lane", id: n.id },
        hit: ee,
        state: { value: e?.max ?? null, sentence: u, ...e?.rule && { ruleId: e.rule.id } },
        label: u,
        look: { shape: "value", label: D, on: !!e },
        gestures: {}
      }), !t && (!e || e.max < re) && I({
        id: "capacity-plus:" + n.id,
        primitive: "capacity",
        anchor: { kind: "lane", id: n.id },
        hit: W(A - m / 2, k, m, m),
        state: { value: e?.max ?? null, sentence: u, ...e?.rule && { ruleId: e.rule.id } },
        label: e ? r + ": hold one more " + J + " (now " + e.max + ")" : "Give " + r + " a limit of " + Q,
        hint: e ? "One more (now " + e.max + ")" : "Give it a limit of " + Q,
        look: { shape: "step", icon: "plus", on: !!e },
        gestures: { tap: le(i, n, Q), ...O && { hold: O } }
      }), h === "lanes" && !t) {
        const L = (R) => o.y + oe + R * z - 6, S = o.y + o.height, X = Math.min(e ? L(e.max) : S - 8 * s, S - 8 * s), te = (R) => {
          const j = X + R;
          return j > Math.max(S, X + z) + z * 0.75 ? null : ce(e ? e.max + Math.round(R / z) : Math.round((j + 6 - o.y - oe) / z), K, re);
        }, B = ({ dy: R }) => {
          const j = te(R);
          return !e && (j === null || j >= Math.max(1, ae(i, n.id)) + 1) ? [] : le(i, n, j);
        }, G = e ? "holds " + e.max : "no limit";
        b.push({
          id: "capacity:" + n.id,
          primitive: "capacity",
          anchor: { kind: "lane", id: n.id },
          group: r,
          pointerOnly: !0,
          // Its hit area stays inside the column (a wrapped row's next column starts just under its foot).
          hit: W(o.x + v / 2, Math.min(X, S - a / 2), Math.max(a * 2.4, 104 * s), a),
          state: { value: e?.max ?? null, sentence: u, ...e?.rule && { ruleId: e.rule.id } },
          label: u + ". Drag the line, or press the up and down arrows, to change it" + (e ? "; Delete removes it" : "") + (O ? "; Shift+Enter makes it " + (d ? "refuse" : "a warning only") : "") + ".",
          look: { shape: "line", label: G, on: !!e, warn: d, x1: o.x + 6, x2: o.x + v - 6, y: X },
          gestures: {
            drag: B,
            step: z,
            axis: "y",
            preview: (R) => {
              const j = te(R.dy);
              return j === null ? "No limit" : "holds " + j;
            },
            ...O && { hold: O },
            ...e && { remove: le(i, n, null) }
          }
        });
      }
    }
    if (h === "lanes") {
      for (let o = 0; o + 1 < i.lanes.length; o++) {
        const e = i.lanes[o], d = i.lanes[o + 1], t = l.find((A) => A.laneId === e.id), r = l.find((A) => A.laneId === d.id);
        if (!t || !r || (t.row ?? 0) !== (r.row ?? 0)) continue;
        const u = C.find((A) => A.kind === "path" && A.from === e.id && Array.isArray(A.to)), v = !!u?.to.includes(d.id), y = u ? v ? u.to.length === 1 ? [{ kind: "remove_rule", rule: u.id }] : [{ kind: "set_rule", rule: u.id, to: u.to.filter((A) => A !== d.id) }] : u.to.length >= 4 ? [] : [{ kind: "set_rule", rule: u.id, to: [...u.to, d.id] }] : [{ kind: "add_rule", rule: { kind: "path", from: e.id, to: [d.id] } }], m = v ? e.label + " → " + u.to.map((A) => Te(i, A)).join(" or ") + " only" : "Cards move freely between " + e.label + " and " + d.label, k = (t.x + t.width + r.x) / 2;
        b.push({
          id: "path:" + e.id + ">" + d.id,
          primitive: "path",
          anchor: { kind: "edge", id: e.id, to: d.id },
          hit: W(k, t.y + oe + z / 2, a, a),
          pressed: v,
          state: { value: v, sentence: m, ...u && { ruleId: u.id } },
          label: v ? m + ". Press to let cards move freely." : "Make cards in " + e.label + " go only to " + d.label + ".",
          look: { shape: "badge", icon: v ? "oneway" : "twoway", on: v },
          gestures: { tap: y }
        });
      }
      if (i.lanes.length < ge && l.length) {
        const o = l.filter((r) => (r.row ?? 0) === 0), e = o[o.length - 1], d = e.x + Math.min(ue, e.width) + 16 * s;
        b.push({
          id: "add-lane",
          primitive: "addLane",
          anchor: { kind: "board" },
          hit: { x: Math.round(d), y: Math.round(e.y), width: Math.round(Math.max(a, 64 * s)), height: Math.round(Math.max(a, Math.min(e.height, oe + z))) },
          state: { sentence: i.lanes.length + " of " + ge + " columns" },
          label: "Add a column",
          look: { shape: "ghost", icon: "plus" },
          gestures: { tap: [{ kind: "add_lane", label: "New column" }] }
        });
      }
      const n = C.find((o) => o.kind === "path" && o.from === "any" && o.noSkip);
      g({
        id: "path:any",
        primitive: "path",
        anchor: { kind: "board" },
        pressed: !!n,
        state: { value: !!n, sentence: n ? "Cards move one column at a time" : "Cards may skip columns", ...n && { ruleId: n.id } },
        label: n ? "Cards move one column at a time. Press to let them skip columns." : "Make cards move one column at a time.",
        look: { label: "One column at a time", icon: "step", on: !!n },
        gestures: { tap: n ? [{ kind: "remove_rule", rule: n.id }] : [{ kind: "add_rule", rule: { kind: "path", from: "any", noSkip: !0 } }] }
      }), He(i, C, g);
    }
  }
  if (h === "time") {
    const n = i.kind === "hiring-plan" ? "Hires" : "Tasks", o = C.find((d) => d.kind === "snap"), e = o?.unit;
    if (g({
      id: "snap",
      primitive: "snap",
      anchor: { kind: "axis" },
      state: { value: e ?? null, sentence: e ? n + " snap to whole " + e + "s" : n + " do not snap", ...o && { ruleId: o.id } },
      label: (e ? n + " snap to whole " + e + "s" : n + " do not snap") + ". Press for " + (e === "day" ? "whole weeks" : e === "week" ? "no snap" : "whole days") + ".",
      look: { label: "Snap: " + (e === "day" ? "Day" : e === "week" ? "Week" : "Off"), icon: "snap", on: !!e },
      gestures: { tap: o ? e === "day" ? [{ kind: "set_rule", rule: o.id, unit: "week" }] : [{ kind: "remove_rule", rule: o.id }] : [{ kind: "add_rule", rule: { kind: "snap", unit: "day" } }] }
    }), i.kind === "launch-plan") {
      const d = C.find((y) => y.kind === "deadline"), t = d?.severity === "warn", r = i.launch?.name === "go-live" ? "Go-live" : "Launch day";
      g({
        id: "deadline",
        primitive: "deadline",
        anchor: { kind: "axis" },
        state: { value: d ? t ? "soft" : "hard" : null, sentence: d ? r + " is a " + (t ? "soft" : "hard") + " line" : r + " has no rule yet", ...d && { ruleId: d.id } },
        label: d ? r + " is a " + (t ? "soft" : "hard") + " line. Press to make it " + (t ? "hard" : "soft") + "." : "Make " + r.toLowerCase() + " a hard line.",
        look: { label: d ? t ? "Soft line" : "Hard line" : "Line: none", icon: "flag", on: !!d, warn: t },
        gestures: {
          tap: d ? [{ kind: "set_rule", rule: d.id, severity: t ? "refuse" : "warn" }] : [{ kind: "add_rule", rule: { kind: "deadline", at: "launch" } }],
          ...d && { remove: [{ kind: "remove_rule", rule: d.id }] }
        }
      });
      const u = C.find((y) => y.kind === "cascade"), v = u?.onConflict;
      g({
        id: "cascade",
        primitive: "cascade",
        anchor: { kind: "board" },
        state: { value: v ?? null, sentence: v ? "A slip " + (v === "stop" ? "stops at" : "pushes") + " the tasks that wait on it" : "A slip does what the plan does by itself", ...u && { ruleId: u.id } },
        label: (v ? "A slip " + (v === "stop" ? "stops at" : "pushes") + " what waits on it" : "No rule for a slip") + ". Press for " + (v === "push" ? "stop" : v === "stop" ? "no rule" : "push") + ".",
        look: { label: "A slip: " + (v === "push" ? "pushes" : v === "stop" ? "stops" : "no rule"), icon: "push", on: !!v },
        gestures: { tap: u ? v === "push" ? [{ kind: "set_rule", rule: u.id, onConflict: "stop" }] : [{ kind: "remove_rule", rule: u.id }] : [{ kind: "add_rule", rule: { kind: "cascade", onConflict: "push" } }] }
      });
    }
  }
  if (h === "nest") {
    const n = i.nest?.layout;
    if (n !== "matrix") {
      const r = C.find((M) => M.kind === "depth"), u = r ? r.max : null, v = u ?? de, y = -44 * s, m = 8 * s, k = Se * s, A = m + (v - 1) * k, N = (M) => {
        const O = Math.round((A + M - m) / k) + 1;
        return O > de ? null : ce(O, 1, de);
      }, H = (M) => M === null ? "Cards nest as deep as they like" : M === 1 ? "Cards nest one level deep" : "Cards nest up to " + M + " levels deep", I = (M) => M === u ? [] : M === null ? [{ kind: "remove_rule", rule: r.id }] : r ? [{ kind: "set_rule", rule: r.id, max: M }] : [{ kind: "add_rule", rule: { kind: "depth", max: M } }];
      b.push({
        id: "depth",
        primitive: "depth",
        anchor: { kind: "board" },
        hit: W(y, A, a, a),
        state: { value: u, sentence: H(u), ...r && { ruleId: r.id } },
        label: H(u) + ". Drag the ladder, or press the up and down arrows, to change it" + (r ? "; Delete removes it" : "") + ".",
        look: { shape: "ladder", rungs: de, lit: v, on: !!r, y: m, x1: y, rungGap: k, label: u === null ? "any depth" : u + (u === 1 ? " level" : " levels") },
        gestures: { drag: ({ dy: M }) => I(N(M)), preview: ({ dy: M }) => H(N(M)), step: k, axis: "y", ...r && { remove: I(null) } }
      });
    }
    const o = C.find((r) => r.kind === "children" && !r.role), e = o ? o.max : null, d = Math.max(1, ...i.cards.map((r) => i.cards.filter((u) => u.parentId === r.id).length)), t = e === null ? "A card holds any number under it" : "A card holds at most " + e + " under it";
    if (g({
      id: "children",
      primitive: "children",
      anchor: { kind: "board" },
      pressed: !!o,
      state: { value: e, sentence: t, ...o && { ruleId: o.id } },
      label: t + ". Press to " + (o ? "remove the limit." : "give cards a limit of " + Math.min(he, Math.max(d, 3)) + "."),
      look: { label: e === null ? "Holds: any" : "Holds " + e, icon: "holds", on: !!o },
      gestures: { tap: o ? [{ kind: "remove_rule", rule: o.id }] : [{ kind: "add_rule", rule: { kind: "children", max: Math.min(he, Math.max(d, 3)) } }] }
    }), o && g({
      id: "children-minus",
      primitive: "children",
      anchor: { kind: "board" },
      state: { value: e, sentence: t },
      label: e === null ? "No limit on how many a card holds" : e <= 1 ? "Remove the limit on how many a card holds" : "A card holds one fewer",
      look: { shape: "step", icon: "minus", on: !!o },
      gestures: { tap: e <= 1 ? [{ kind: "remove_rule", rule: o.id }] : [{ kind: "set_rule", rule: o.id, max: e - 1 }] }
    }), o && e < he && g({
      id: "children-plus",
      primitive: "children",
      anchor: { kind: "board" },
      state: { value: e, sentence: t },
      label: "A card holds one more",
      look: { shape: "step", icon: "plus", on: !0 },
      gestures: { tap: [{ kind: "set_rule", rule: o.id, max: e + 1 }] }
    }), n === "clusters") {
      const r = C.find((M) => M.kind === "emptyDrop"), u = r?.drop, v = i.lanes[1]?.label ?? "Unsorted";
      g({
        id: "empty-drop",
        primitive: "emptyDrop",
        anchor: { kind: "board" },
        state: { value: u ?? null, sentence: u === "unsorted" ? "A card let go in empty space goes to " + v : "A card let go in empty space starts a new pile", ...r && { ruleId: r.id } },
        label: "Where a card let go in empty space goes: " + (u === "unsorted" ? v : u === "new-pile" ? "a new pile" : "a new pile (no rule)") + ". Press to change it.",
        look: { label: "Far drop: " + (u === "unsorted" ? v : u === "new-pile" ? "new pile" : "no rule"), icon: "drop", on: !!r },
        gestures: { tap: r ? u === "unsorted" ? [{ kind: "set_rule", rule: r.id, drop: "new-pile" }] : [{ kind: "remove_rule", rule: r.id }] : [{ kind: "add_rule", rule: { kind: "emptyDrop", drop: "unsorted" } }] }
      });
      const y = C.find((M) => M.kind === "rank"), m = y?.by, k = (i.nest?.fields ?? []).filter((M) => !M.flag).map((M) => ({ id: M.id, label: M.label })), A = [{ id: "count", label: "count" }, { id: "sources", label: "customers" }, ...k], N = m ? A.findIndex((M) => M.id === m) : -1, H = A[N + 1], I = (M) => A.find((O) => O.id === M)?.label ?? M ?? "";
      g({
        id: "rank",
        primitive: "rank",
        anchor: { kind: "board" },
        state: { value: m ?? null, sentence: m ? "Piles rank by " + I(m) : "Piles keep their order", ...y && { ruleId: y.id } },
        label: (m ? "Piles rank by " + I(m) : "Piles keep their order") + ". Press for " + (H ? "rank by " + H.label : "no ranking") + ".",
        look: { label: "Rank: " + (m ? I(m) : "off"), icon: "rank", on: !!y },
        gestures: { tap: y ? H ? [{ kind: "set_rule", rule: y.id, by: H.id }] : [{ kind: "remove_rule", rule: y.id }] : [{ kind: "add_rule", rule: { kind: "rank", by: "count" } }] }
      });
    }
  }
  for (const n of $) g({ id: n.id, primitive: "look", anchor: { kind: "board" }, pressed: n.on, state: { value: n.on, sentence: n.label }, label: n.said, look: { label: n.label, on: n.on }, gestures: { tap: [n.edit] } });
  for (const n of E) {
    if (F.has(n.key)) continue;
    const o = T(n.key);
    o && b.push(o);
  }
  return b;
}
const pe = {
  "after-answer": { chip: "Results: after you answer", sentence: "Each column shows what share of everyone chose it, once you have answered" },
  always: { chip: "Results: always", sentence: "Each column shows what share of everyone chose it" },
  host: { chip: "Results: host only", sentence: "Only the host sees what share of everyone chose each column" }
}, fe = ["after-answer", "always", "host"], ve = [140, 280, 500, 1e3];
function He(i, p, f) {
  const h = p.find((a) => a.kind === "tally");
  if (h) {
    const a = String(h.show), c = fe[(fe.indexOf(a) + 1) % fe.length], l = pe[a] ?? pe["after-answer"], b = pe[c];
    f({
      id: "tally",
      primitive: "tally",
      anchor: { kind: "board" },
      pressed: h.on !== !1,
      state: { value: a, sentence: l.sentence, ruleId: h.id },
      label: l.sentence + ". Press for: " + b.sentence.toLowerCase() + ".",
      look: { label: l.chip, on: h.on !== !1 },
      gestures: { tap: [{ kind: "set_rule", rule: h.id, show: c }] }
    });
  }
  const s = p.find((a) => a.kind === "reveal");
  if (s) {
    const a = s.on !== !1, c = (s.notes ?? []).length, l = c === 1 ? "One note" : c + " notes";
    f({
      id: "reveal",
      primitive: "reveal",
      anchor: { kind: "board" },
      pressed: a,
      state: { value: a, sentence: a ? l + " stay hidden until you answer" : l + " show from the start", ruleId: s.id },
      label: a ? l + " stay hidden until you answer. Press to show them from the start." : l + " show from the start. Press to keep them hidden until an answer.",
      look: { label: a ? "Reveal after answer" : "Reveal: off", on: a },
      gestures: { tap: [{ kind: "set_rule", rule: s.id, on: !a }] }
    });
  }
  for (const a of p.filter((c) => c.kind === "write")) {
    const c = a.maxChars, l = ve.find((C) => C > c) ?? ve[0], b = i.cards.find((C) => C.id === a.card)?.label || "The card";
    f({
      id: "write:" + String(a.card),
      primitive: "write",
      anchor: { kind: "card", id: String(a.card) },
      state: { value: c, sentence: b + " takes " + c + " characters", ruleId: a.id },
      label: b + " takes up to " + c + " characters" + (a.private ? ", kept private" : "") + ". Press for " + l + ".",
      look: { label: "Room: " + c + " characters", on: !0 },
      gestures: { tap: [{ kind: "set_rule", rule: a.id, maxChars: l }] }
    });
  }
}
const ze = ["add_rule", "set_rule", "remove_rule", "set_lane_capacity", "add_lane", "set_appearance"], me = "http://www.w3.org/2000/svg", Re = 400, Ne = 10, w = {
  on: "var(--slatebox-board-focus, #1f4a3a)",
  onInk: "var(--slatebox-board-focus-ink, #ffffff)",
  off: "var(--slatebox-board-badge, #ffffff)",
  offLine: "var(--slatebox-board-control-line, #9aa69f)",
  ink: "var(--slatebox-board-ink, #34433f)",
  line: "var(--slatebox-board-accept, #1f7a5c)",
  warn: "var(--slatebox-board-preview, #a8761b)",
  refuse: "var(--slatebox-board-refuse, #c2410c)",
  halo: "var(--slatebox-board-halo, #ffffff)",
  ghost: "var(--slatebox-board-grid, #b9c2bb)",
  chip: "var(--slatebox-board-chip, #f2efe4)"
}, We = "var(--slatebox-board-font, system-ui, sans-serif)", xe = (i) => /var\([^,]+,\s*([^)]+)\)/.exec(i)?.[1].trim() ?? i;
function _(i, p, f) {
  const h = document.createElementNS(me, i);
  for (const [s, a] of Object.entries(p)) h.setAttribute(s, String(a));
  return f?.fill && (h.setAttribute("fill", xe(f.fill)), h.style.setProperty("fill", f.fill)), f?.stroke && (h.setAttribute("stroke", xe(f.stroke)), h.style.setProperty("stroke", f.stroke)), h;
}
function ke(i, p, f, h, s) {
  const a = {
    // An archive box (a bin keeps what is dropped in it; it never deletes): a lid, a box, a handle.
    bin: "M1.5 2 L10.5 2 L10.5 4.5 L1.5 4.5 Z M2.5 4.5 L2.5 10.5 L9.5 10.5 L9.5 4.5 M4.5 6.8 L7.5 6.8",
    gate: "M3 6 L9 6 L9 11 L3 11 Z M4.5 6 L4.5 4 Q6 1.5 7.5 4 L7.5 6",
    oneway: "M1 6 L10 6 M7 3 L10 6 L7 9",
    twoway: "M1 6 L11 6 M4 3 L1 6 L4 9 M8 3 L11 6 L8 9",
    step: "M4 2 L8 6 L4 10",
    minus: "M2.5 6 L9.5 6",
    plus: "M2.5 6 L9.5 6 M6 2.5 L6 9.5",
    flag: "M3 11 L3 1.5 L10 3.5 L3 6",
    push: "M1 6 L7 6 M4.5 3.5 L7 6 L4.5 8.5 M9.5 2 L9.5 10",
    snap: "M1 2 L1 10 M4 2 L4 10 M7 2 L7 10 M10 2 L10 10 M1 6 L10 6",
    drop: "M6 1 L6 8 M3 5 L6 8 L9 5 M2 11 L10 11",
    rank: "M2 10 L2 6 M6 10 L6 3 M10 10 L10 1",
    depth: "M3 1 L3 11 M9 1 L9 11 M3 3 L9 3 M3 6 L9 6 M3 9 L9 9",
    holds: "M6 1 L6 4 M2 7 L2 11 M6 7 L6 11 M10 7 L10 11 M2 7 L10 7 M6 4 L6 7",
    // A drop of paint: the lane's color.
    color: "M6 1.5 C6 1.5 2.5 5.6 2.5 7.8 A3.5 3.5 0 0 0 9.5 7.8 C9.5 5.6 6 1.5 6 1.5 Z"
  };
  if (!i || !a[i]) return null;
  const c = h / 12;
  return _("path", {
    d: a[i],
    transform: `translate(${p} ${f}) scale(${c})`,
    fill: "none",
    "stroke-width": 1.7,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "vector-effect": "non-scaling-stroke",
    "pointer-events": "none"
  }, { stroke: s });
}
function Z(i, p, f, h, s, a = "start", c = !1, l = !1) {
  const b = _("text", {
    x: i,
    y: p,
    "font-size": h,
    "text-anchor": a,
    "font-family": "system-ui, sans-serif",
    "pointer-events": "none",
    ...c ? { "font-weight": 600 } : {},
    ...l ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
  }, { fill: s, ...l ? { stroke: w.halo } : {} });
  return b.style.setProperty("font-family", We), b.textContent = f, b;
}
const se = (i, p, f, h, s) => `M${i + s},${p} H${i + f - s} A${s},${s} 0 0 1 ${i + f},${p + s} V${p + h - s} A${s},${s} 0 0 1 ${i + f - s},${p + h} H${i + s} A${s},${s} 0 0 1 ${i},${p + h - s} V${p + s} A${s},${s} 0 0 1 ${i + s},${p} Z`;
function Xe(i) {
  if (i.hint) return i.hint.length > 42 ? i.hint.slice(0, 41).replace(/\s+\S*$/, "") + "…" : i.hint;
  const p = i.label.split(/\.\s/)[0].replace(/\.$/, "").replace(/\s*\([^)]*\)/g, "");
  return p.length > 42 ? p.slice(0, 41).replace(/\s+\S*$/, "") + "…" : p;
}
function Ge(i, p) {
  if (i.length <= p) return [i];
  const f = i.lastIndexOf(" ", p), h = f > 0 ? i.slice(0, f + 1) : i.slice(0, p);
  let s = i.slice(h.length);
  return s.length > p && (s = s.slice(0, p - 1).replace(/\s+\S*$/, "") + "…"), [h, s];
}
function be(i, p, f, h) {
  const s = _("g", { "pointer-events": "none" }), { hit: a, look: c } = i, l = a.height / 44, b = a.x + a.width / 2, C = a.y + a.height / 2, P = c.warn ? w.warn : w.line;
  if (c.shape === "line") {
    const x = (c.y ?? C) + p.dy;
    s.appendChild(_("line", {
      x1: c.x1 ?? a.x,
      x2: c.x2 ?? a.x + a.width,
      y1: x,
      y2: x,
      "stroke-width": c.on ? 2.5 : 1.5,
      "stroke-dasharray": c.on ? "8 5" : "3 5",
      "stroke-linecap": "round",
      ...c.on ? {} : { opacity: 0.7 }
    }, { stroke: c.on ? P : w.offLine }));
    const g = f ?? (i.pointerOnly ? "" : c.label ?? ""), $ = g || h ? Math.max(84 * l, (Math.max(g.length, h ? 7 : 0) * 13 * 0.56 + 40) * l) : 40 * l, E = 26 * l;
    s.appendChild(_("path", { d: se(b - $ / 2, x - E / 2, $, E, E / 2), "stroke-width": 1.5 }, { fill: c.on ? w.off : w.chip, stroke: c.on ? P : w.offLine })), s.appendChild(_("path", {
      d: `M${b - $ / 2 + 10 * l} ${x - 2 * l} l${4 * l} ${-4 * l} l${4 * l} ${4 * l} M${b - $ / 2 + 10 * l} ${x + 2 * l} l${4 * l} ${4 * l} l${4 * l} ${-4 * l}`,
      fill: "none",
      "stroke-width": 1.6,
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    }, { stroke: c.on ? P : w.ink })), (g || h) && s.appendChild(Z(b + 8 * l, x + 4.5 * l, h ? "Saving…" : g, 13 * l, (c.on, w.ink), "middle", !!c.on));
  } else if (c.shape === "value") {
    const x = Math.min(30, a.height - 8), g = C - x / 2;
    s.appendChild(_("path", { d: se(a.x, g, a.width, x, x / 2), "stroke-width": 1 }, { fill: c.on ? w.off : w.chip, stroke: w.offLine })), s.appendChild(Z(b, C + 4.5, c.label ?? "", 13, w.ink, "middle", !!c.on));
  } else if (c.shape === "chip") {
    const x = 30 * l, g = C - x / 2;
    s.appendChild(_(
      "path",
      { d: se(a.x, g, a.width, x, x / 2), "stroke-width": 1.2, ...c.warn ? { "stroke-dasharray": "3 3" } : {} },
      { fill: c.on ? w.on : w.chip, stroke: c.on ? w.on : w.offLine }
    ));
    const $ = c.on ? w.onInk : w.ink, E = ke(c.icon, a.x + 12 * l, C - 6.5 * l, 13 * l, $);
    E && s.appendChild(E), s.appendChild(Z(a.x + (E ? 32 : 14) * l, C + 4.5 * l, h ? "Saving…" : c.label ?? "", 13 * l, $, "start", !!c.on));
  } else if (c.shape === "badge" || c.shape === "step") {
    const x = (c.shape === "step" ? 13 : 15) * l, g = c.shape === "badge" ? !!c.on : !1;
    s.appendChild(_(
      "circle",
      { cx: b, cy: C, r: x, "stroke-width": 1.4 },
      { fill: c.swatch ?? (g ? w.on : w.off), stroke: c.swatch ? w.ink : g ? w.on : c.shape === "step" && c.on ? P : w.offLine }
    ));
    const $ = ke(c.icon, b - 7 * l, C - 7 * l, 14 * l, g ? w.onInk : w.ink);
    $ && s.appendChild($), h && s.appendChild(_("circle", { cx: b, cy: C, r: x + 3 * l, fill: "none", "stroke-width": 2, "stroke-dasharray": "4 4" }, { stroke: w.line }));
  } else if (c.shape === "ghost") {
    const x = Math.min(l, a.width / 64);
    s.appendChild(_("path", { d: se(a.x, a.y, a.width, a.height, 10 * x), "stroke-width": 1.6, "stroke-dasharray": "6 5" }, { fill: "none", stroke: w.ghost }));
    const g = ke("plus", b - 9 * x, C - 16 * x, 18 * x, w.ink);
    g && s.appendChild(g), s.appendChild(Z(b, C + 18 * x, h ? "Adding…" : "Column", 12 * x, w.ink, "middle"));
  } else if (c.shape === "ladder") {
    const x = c.x1 ?? b, g = c.y ?? a.y, $ = c.rungGap ?? 30 * l, E = c.rungs ?? 6, T = Math.max(1, Math.min(E, Math.round((c.lit ?? E) + p.dy / $))), F = g + (E - 1) * $;
    for (const e of [-10 * l, 10 * l]) s.appendChild(_("line", { x1: x + e, x2: x + e, y1: g - 6 * l, y2: F + 6 * l, "stroke-width": 1.5 }, { stroke: w.offLine }));
    for (let e = 0; e < E; e++) {
      const d = e < T && (c.on || p.dy !== 0);
      s.appendChild(_("line", { x1: x - 10 * l, x2: x + 10 * l, y1: g + e * $, y2: g + e * $, "stroke-width": d ? 3 : 1.5, "stroke-linecap": "round" }, { stroke: d ? P : w.offLine }));
    }
    const n = g + (T - 1) * $, o = f ?? c.label ?? "";
    s.appendChild(_("circle", { cx: x, cy: n, r: 12 * l, "stroke-width": 1.6 }, { fill: w.off, stroke: c.on ? P : w.ink })), s.appendChild(_("path", { d: `M${x - 4 * l} ${n - 1 * l} l${4 * l} ${-4 * l} l${4 * l} ${4 * l} M${x - 4 * l} ${n + 1 * l} l${4 * l} ${4 * l} l${4 * l} ${-4 * l}`, fill: "none", "stroke-width": 1.5 }, { stroke: w.ink })), s.appendChild(Z(x, g - 16 * l, h ? "Saving…" : "Depth", 12 * l, w.ink, "middle", !0, !0)), (f || p.dy) && s.appendChild(Z(x + 18 * l, n + 4 * l, o, 12 * l, w.ink, "start", !0, !0));
  }
  return s;
}
function Ye(i, p, f, h = {}) {
  const s = i?.canvas?.node;
  if (!s || typeof document > "u") return { update() {
  }, remove() {
  } };
  const a = document.createElementNS(me, "g");
  a.setAttribute("data-rule-controls", ""), a.setAttribute("data-board-scope", p), a.setAttribute("role", "group"), a.setAttribute("aria-label", "How this board behaves: controls"), a.setAttribute("data-export-never", "");
  let c = f, l = h.origin ?? { x: 0, y: 0 }, b = !1, C = null, P = null, x, g = null;
  const $ = (n) => {
    const o = a.getScreenCTM?.();
    if (!o || typeof s.createSVGPoint != "function") return { x: n.clientX, y: n.clientY };
    const e = s.createSVGPoint();
    e.x = n.clientX, e.y = n.clientY;
    const d = e.matrixTransform(o.inverse());
    return { x: d.x, y: d.y };
  };
  async function E(n, o, e) {
    if (!o?.length || C || b) return;
    C = n.id, T();
    let d = !1;
    try {
      d = !!await h.onRuleEdit?.(o, e);
    } catch {
      d = !1;
    }
    if (C = null, b) return;
    P = { id: n.id, ok: d, until: Date.now() + 2e3 }, clearTimeout(x), x = setTimeout(() => {
      P = null, T();
    }, 2e3), T();
    const t = c.find((r) => r.id === n.id);
    h.announce?.(d ? (t?.state.sentence ?? e) + "." : "Not changed.");
  }
  function T() {
    if (b) return;
    const n = document.activeElement, o = n && a.contains(n) ? n.getAttribute("data-rule-control") : null;
    for (; a.firstChild; ) a.removeChild(a.firstChild);
    a.setAttribute("transform", `translate(${l.x} ${l.y})`);
    const e = /* @__PURE__ */ new Map(), d = (t, r) => {
      if (!t.group) {
        a.appendChild(r);
        return;
      }
      let u = e.get(t.group);
      u || (u = _("g", { role: "group", "aria-label": t.group + " controls", "data-rule-group": t.group }), e.set(t.group, u), a.appendChild(u)), u.appendChild(r);
    };
    for (const t of c) {
      if (t.look.shape === "value") {
        const B = _("g", { "data-rule-readout": t.id, "aria-hidden": "true", "pointer-events": "none" });
        B.appendChild(be(t, { dy: 0 }, null, !1)), d(t, B);
        continue;
      }
      const r = g?.control.id === t.id && g.moved, u = r ? g.delta : { dx: 0, dy: 0 }, v = r ? t.gestures.preview?.(u) ?? null : null, y = _("g", {
        "data-rule-control": t.id,
        "data-primitive": t.primitive,
        role: t.gestures.drag ? "slider" : "button",
        tabindex: t.pointerOnly ? -1 : 0,
        ...t.pointerOnly ? { "aria-hidden": "true" } : {},
        ...t.disabled ? { "aria-disabled": "true" } : {},
        "aria-label": t.label,
        ...t.pressed !== void 0 && !t.gestures.drag ? { "aria-pressed": String(t.pressed) } : {},
        ...t.gestures.drag ? { "aria-valuetext": t.state.sentence } : {},
        cursor: t.disabled ? "not-allowed" : t.gestures.drag ? t.gestures.axis === "x" ? "ew-resize" : "ns-resize" : "pointer"
      });
      y.style.setProperty("outline", "none");
      const m = be(t, u, v, C === t.id);
      t.disabled && m.setAttribute("opacity", "0.5"), y.appendChild(m);
      const { hit: k } = t, A = _("rect", {
        x: k.x,
        y: k.y + (t.look.shape === "line" || t.look.shape === "ladder" ? u.dy : 0),
        width: k.width,
        height: k.height,
        rx: Math.min(k.width, k.height) / 2,
        "pointer-events": "all",
        "data-rule-hit": ""
      }, { fill: "transparent" });
      A.style.setProperty("touch-action", "none"), y.appendChild(A);
      const N = _("rect", {
        x: k.x - 3,
        y: k.y - 3 + (t.look.shape === "line" ? u.dy : 0),
        width: k.width + 6,
        height: k.height + 6,
        rx: Math.min(k.width, k.height) / 2 + 3,
        fill: "none",
        "stroke-width": 2.5,
        "pointer-events": "none",
        "data-rule-focus": "",
        opacity: 0
      }, { stroke: w.line });
      y.appendChild(N);
      const H = _("title", {});
      H.textContent = t.label, y.appendChild(H);
      const I = Math.min(k.width, k.height) / 44, M = t.look.shape === "line" || t.look.shape === "ladder" ? null : Xe(t), O = 12 * I, K = O * 0.58, q = 8 * I, Q = O * 1.3, J = t.hintBounds ? t.hintBounds.right - t.hintBounds.left : 1 / 0, D = M ? Ge(M, Math.max(8, Math.floor((J - q * 2) / K))) : [], U = D.length ? Math.max(...D.map((B) => B.trimEnd().length)) * K + q * 2 : 0, ee = 22 * I + (D.length - 1) * Q;
      let V = t.hintAt?.x ?? k.x + k.width / 2;
      const ie = t.hintAt?.y ?? k.y - 8 * I;
      if (t.hintBounds) {
        const { left: B, right: G } = t.hintBounds;
        V = U >= G - B ? (B + G) / 2 : Math.max(B + U / 2, Math.min(G - U / 2, V));
      }
      const L = D.length ? _(
        "path",
        { d: se(V - U / 2, ie - 16 * I, U, ee, 11 * I), "stroke-width": 1, "pointer-events": "none", "data-rule-hint-back": "" },
        { fill: w.off, stroke: w.offLine }
      ) : null, S = D.length ? Z(V, ie, D.length === 1 ? D[0] : "", O, w.ink, "middle", !0, !1) : null;
      S && D.length > 1 && D.forEach((B, G) => {
        const R = document.createElementNS(me, "tspan");
        R.setAttribute("x", String(V)), R.setAttribute("dy", String(G ? Q : 0)), R.textContent = B, S.appendChild(R);
      });
      const X = (B) => {
        for (const G of [L, S])
          G?.setAttribute("opacity", B ? "1" : "0"), G?.setAttribute("visibility", B ? "visible" : "hidden");
      };
      L && S && (S.setAttribute("data-rule-hint", ""), y.appendChild(L), y.appendChild(S), X(!1));
      let te;
      if (y.addEventListener("focus", () => {
        N.setAttribute("opacity", "1"), X(!0);
      }), y.addEventListener("blur", () => {
        N.setAttribute("opacity", "0"), X(!1);
      }), y.addEventListener("pointerenter", () => {
        clearTimeout(te), te = setTimeout(() => {
          !b && y.isConnected && X(!0);
        }, Re);
      }), y.addEventListener("pointerleave", () => {
        clearTimeout(te), document.activeElement !== y && X(!1);
      }), F(y, t), P?.id === t.id && P.until > Date.now()) {
        const B = P.ok ? t.state.sentence : "Not changed";
        y.appendChild(Z(V, t.hintAt ? ie : k.y - 8 * (k.height / 44), B, 13 * I, P.ok ? w.line : w.refuse, "middle", !0, !0)), y.setAttribute("data-rule-flash", B);
      }
      d(t, y);
    }
    s.lastChild !== a && s.appendChild(a), o && a.querySelector(`[data-rule-control="${CSS.escape ? CSS.escape(o) : o}"]`)?.focus({ preventScroll: !0 });
  }
  function F(n, o) {
    const e = (d) => d.stopPropagation();
    n.addEventListener("mousedown", e), n.addEventListener("touchstart", e, { passive: !0 }), n.addEventListener("dblclick", (d) => {
      d.stopPropagation(), d.preventDefault();
    }), n.addEventListener("pointerdown", (d) => {
      if (d.stopPropagation(), d.preventDefault(), C || g) return;
      const t = {
        control: o,
        start: $(d),
        delta: { dx: 0, dy: 0 },
        moved: !1,
        holdDone: !1,
        pointerId: d.pointerId,
        client: { x: d.clientX, y: d.clientY },
        strayed: !1
      };
      g = t;
      const r = () => {
        t.strayed = !0, clearTimeout(t.holdTimer);
      }, u = (m) => {
        g === t && m.pointerId !== t.pointerId && r();
      }, v = (m) => {
        if (g !== t || m.pointerId !== t.pointerId) return;
        if (!t.control.gestures.drag) {
          Math.hypot(m.clientX - t.client.x, m.clientY - t.client.y) >= Ne && r();
          return;
        }
        const k = $(m), A = { dx: k.x - t.start.x, dy: k.y - t.start.y };
        !t.moved && Math.hypot(A.dx, A.dy) < 5 || (m.preventDefault(), t.moved = !0, clearTimeout(t.holdTimer), t.delta = t.control.gestures.axis === "x" ? { dx: A.dx, dy: 0 } : { dx: 0, dy: A.dy }, T());
      }, y = (m) => {
        if (m.pointerId !== t.pointerId || (window.removeEventListener("pointermove", v, !0), window.removeEventListener("pointerup", y, !0), window.removeEventListener("pointercancel", y, !0), window.removeEventListener("pointerdown", u, !0), g !== t)) return;
        g = null, clearTimeout(t.holdTimer);
        const k = t.control;
        if (m.type === "pointercancel" || t.holdDone || t.strayed && !t.moved) {
          T();
          return;
        }
        if (m.stopPropagation(), t.moved && k.gestures.drag) {
          const A = k.gestures.preview?.(t.delta) ?? k.label, N = k.gestures.drag(t.delta);
          T(), E(k, N, A);
        } else k.gestures.tap ? E(k, k.gestures.tap, k.label) : T();
      };
      window.addEventListener("pointermove", v, !0), window.addEventListener("pointerup", y, !0), window.addEventListener("pointercancel", y, !0), window.addEventListener("pointerdown", u, !0), o.gestures.hold && (t.holdTimer = setTimeout(() => {
        g !== t || t.moved || (t.holdDone = !0, E(t.control, t.control.gestures.hold, t.control.label));
      }, 550));
    }), n.addEventListener("click", e), n.addEventListener("contextmenu", (d) => {
      d.preventDefault(), d.stopPropagation(), o.gestures.hold && E(o, o.gestures.hold, o.label);
    }), n.addEventListener("keydown", (d) => {
      const t = d.key, { gestures: r } = o;
      let u;
      if ((t === "Enter" || t === " ") && d.shiftKey && r.hold) u = r.hold;
      else if (t === "Enter" || t === " ") u = r.tap;
      else if ((t === "Delete" || t === "Backspace") && r.remove) u = r.remove;
      else if (r.drag && r.step && /^Arrow(Up|Down|Left|Right)$/.test(t)) {
        const v = t === "ArrowUp" || t === "ArrowLeft" ? -1 : 1;
        u = r.drag(r.axis === "x" ? { dx: v * r.step, dy: 0 } : { dx: 0, dy: v * r.step });
      } else return;
      d.preventDefault(), d.stopPropagation(), E(o, u, o.label);
    });
  }
  return T(), {
    update(n, o) {
      b || (c = n, o && (l = o), g && !n.some((e) => e.id === g.control.id) ? g = null : g && (g = { ...g, control: n.find((e) => e.id === g.control.id) }), T());
    },
    remove() {
      b = !0, clearTimeout(x), g && clearTimeout(g.holdTimer), a.remove();
    }
  };
}
Be({ controls: Oe, draw: Ye });
export {
  Re as HINT_DELAY,
  ze as RULE_CONTROL_EDITS,
  Ne as STRAY_PX,
  w as controlInk,
  Ye as drawRuleControls,
  Ge as hintLines,
  Xe as hintOf,
  Oe as ruleControls,
  Pe as ruleControlsFamily,
  Ze as ruleControlsLayoutOf
};
