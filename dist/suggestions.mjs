import { canvasZoom as Mt, boxOf as W, plainLine as ot, agentColor as Et, clip as F, agentName as Pt, overlap as Nt, hexPoints as Dt } from "./presence.mjs";
function Ot(s, a = NaN) {
  const c = (k, v) => {
    const p = Number(k ?? v ?? NaN);
    return Number.isFinite(p) ? p : a;
  };
  return { x: c(s?.x, s?.xPos), y: c(s?.y, s?.yPos) };
}
function Lt(s) {
  const { xPos: a, yPos: c, ...k } = s;
  return { ...k, ...Ot(s, 0) };
}
const Kt = "ghost-", z = (s) => Kt + s;
function J(s) {
  const a = [];
  for (const c of Array.isArray(s) ? s : [])
    if (!(!c || typeof c.actionId != "string"))
      for (const k of Array.isArray(c.items) ? c.items : [])
        k && k.state === "pending" && typeof k.id == "string" && a.push({ action: c, item: k });
  return a;
}
const Rt = Object.freeze({
  canMove: !1,
  canResize: !1,
  canRotate: !1,
  canDelete: !1,
  canDuplicate: !1,
  canConnect: !1,
  canEditText: !1,
  canSelect: !1,
  persist: !1,
  exportable: !1
}), ht = "Roboto, Helvetica, Arial, sans-serif", yt = "#b91c1c";
function pt(s, a) {
  const c = s.x + s.w / 2, k = s.y + s.h / 2, v = a.x + a.w / 2 - c, p = a.y + a.h / 2 - k;
  if (!v && !p) return { x: c, y: k };
  const b = v ? s.w / 2 / Math.abs(v) : 1 / 0, R = p ? s.h / 2 / Math.abs(p) : 1 / 0, X = Math.min(b, R, 1);
  return { x: c + v * X, y: k + p * X };
}
function mt(s) {
  const a = s.changes || {};
  if (typeof a.text == "string") return "Suggests: “" + F(ot(a.text), 48) + "”";
  const c = Object.keys(a), k = c.some((p) => ["xPos", "yPos", "x", "y"].includes(p)), v = c.some((p) => ["width", "height"].includes(p));
  return k && c.every((p) => ["xPos", "yPos", "x", "y"].includes(p)) ? "Suggests moving it here" : v && c.every((p) => ["width", "height"].includes(p)) ? "Suggests resizing it" : "Suggests restyling it";
}
const Tt = [["add", "note", "notes"], ["update", "change", "changes"], ["remove", "removal", "removals"], ["link", "line", "lines"], ["unlink", "line removed", "lines removed"]];
function $t(s) {
  return Tt.map(([a, c, k]) => {
    const v = s.filter((p) => p.kind === a).length;
    return v ? v + " " + (v === 1 ? c : k) : "";
  }).filter(Boolean).join(", ");
}
const nt = (s, a) => !s || !a ? s || a : { x: Math.min(s.x, a.x), y: Math.min(s.y, a.y), w: Math.max(s.x + s.w, a.x + a.w) - Math.min(s.x, a.x), h: Math.max(s.y + s.h, a.y + a.h) - Math.min(s.y, a.y) };
function Bt(s, a = {}) {
  const c = s?.v2 && typeof s.v2.canvas?.group == "function" ? s.v2 : s, k = a.toNode ?? Lt, v = () => a.canAct ? !!a.canAct() : !1;
  let p = [], b = null, R = !1, X = "";
  const O = /* @__PURE__ */ new Map();
  let it = [], H = [], T = null, V = "pointer", Z = !1;
  const xt = typeof c.setDragPolicy == "function" ? c.setDragPolicy({
    governs: (t) => typeof t?.id == "string" && O.has(t.id) ? Rt : null,
    onEnd: () => ({ accept: !1 }),
    onNotesReplaced() {
      O.clear(), ut(!0);
    }
  }) : () => {
  }, st = (t) => typeof c.withPolicyAuthority == "function" ? c.withPolicyAuthority(t) : t();
  function vt() {
    return b && b.node?.isConnected !== !1 && b.node?.parentNode || (b = c.canvas.group(), b.attr({ "data-agent-suggestions": "", "data-export-never": "" })), b;
  }
  const j = (t) => t ? c.nodes?.one?.(t) : void 0, q = (t) => t ? W(j(t)) ?? W(j(z(t))) : null, Q = (t) => Pt(t);
  function wt() {
    const t = /* @__PURE__ */ new Map();
    for (const { action: e, item: n } of J(p))
      n.kind === "add" && n.nodeId && n.node?.options && t.set(z(n.nodeId), { item: n, action: e });
    st(() => {
      for (const [e, n] of O) {
        const u = t.get(e);
        u && JSON.stringify(u.item.node) === n.json && c.nodes?.one?.(e) === n.node || (c.nodes?.one?.(e) === n.node && c.nodes.remove(e), O.delete(e));
      }
      for (const [e, { item: n, action: u }] of t) {
        if (O.has(e) || n.nodeId && j(n.nodeId)) continue;
        const h = { ...n.node.options, id: e };
        let r;
        try {
          r = c.nodes.add(k(h));
        } catch {
          continue;
        }
        O.set(e, { node: r, json: JSON.stringify(n.node) }), Promise.resolve(r?.ready).then(() => {
          if (R || O.get(e)?.node !== r) return;
          r.applyGovernance?.();
          const d = r.svgGroup?.node;
          d && (d.style.opacity = "0.72", d.style.pointerEvents = "none", d.setAttribute("data-agent-ghost", n.nodeId || ""), d.setAttribute("aria-label", "Suggested by " + Q(u) + ", not kept yet: " + ot(n.node?.options?.text ?? "")), et(!1), lt());
        }).catch(() => {
        });
      }
    });
  }
  function It(t, e, n, u, h, r, d, f = h ? "keep" : "discard") {
    const w = Math.round(18 + 6.8 * n.length), m = t.group().attr({
      role: "button",
      tabindex: 0,
      "aria-label": u,
      cursor: "pointer",
      "pointer-events": "all",
      "data-suggestion-button": f
    });
    m.rect(w, 22).radius(11).move(e, 0).fill(h ? r : "#ffffff").stroke({ color: r, width: 1.5 }), m.text((y) => y.plain(n)).font({ size: 12, weight: 600, family: ht, anchor: "middle" }).fill(h ? "#ffffff" : r).attr({ x: e + w / 2, y: 15 });
    const B = (y) => {
      y.stopPropagation?.(), y.preventDefault?.(), d();
    };
    let L = !1;
    return m.on("pointerdown", (y) => {
      L = !0, y.stopPropagation?.();
    }), m.on("mousedown", (y) => {
      y.stopPropagation?.(), L || y.preventDefault?.();
    }), m.on("click", (y) => {
      const i = L || !y.detail;
      L = !1, i ? B(y) : (y.stopPropagation?.(), y.preventDefault?.());
    }), m.on("keydown", (y) => {
      (y.key === "Enter" || y.key === " ") && B(y);
    }), w;
  }
  function U(t, e, n, u, h, r, d, f) {
    const w = t.group().attr(e), m = w.group();
    let B = 0;
    return r.forEach(([L, y, i, x], l) => {
      B += It(m, B, L, y, !l, h, x, i) + 6;
    }), w.transform({ translateX: n.x, translateY: n.y, scale: 1 / u, originX: 0, originY: 0 }), m.attr("transform", `translate(${d < 0 ? d - B + 6 : d} ${f})`), w;
  }
  const kt = (t) => Math.round(18 + 6.8 * t.length) + 6 + Math.round(18 + 6.8 * 11), tt = (t) => Math.round(28 + 7 * F(t, 64).length), at = (t, e, n, u) => {
    const h = e.card?.state, r = " the suggestion from " + Q(t).replace(/ · /g, ", ") + ": " + u, d = { actionId: t.actionId, itemId: e.id }, f = h === "unclear", w = f ? "Try again anyway" : h ? "Approve" : n, m = h ? "Decline" : "Discard";
    return /^(running|done|declined)$/.test(h) ? [] : [[w, w + r, "keep", () => f ? _.tryAgain(d) : _.keep(d)], [m, m + r, "discard", () => _.discard(d)]];
  };
  function rt(t, e, n, u, h) {
    const r = t.group().attr({ "data-suggestion-tag": "", "pointer-events": "none" }), d = F(u, 64);
    r.rect(tt(u), 22).radius(11).fill("#ffffff").stroke({ color: h, width: 1.2 }).attr("fill-opacity", 0.95), r.polygon(Dt(12, 12, 6)).fill(h), r.text((f) => f.plain(d)).font({ size: 12, family: ht }).fill("#111827").attr({ x: 22, y: 16 }), r.transform({ translateX: e.x, translateY: e.y, scale: 1 / n, originX: 0, originY: 0 });
  }
  function G(t, e = "pointer") {
    e === "focus" && t !== null && t === T || (T = t, V = e, b?.node?.querySelectorAll?.("[data-on-hover]").forEach((n) => dt(n, n.getAttribute("data-suggestion-controls") === t)));
  }
  const dt = (t, e) => {
    t.style.display = e ? "" : "none", t.style.visibility = e ? "" : "hidden";
  };
  function ct(t) {
    const e = typeof document < "u" ? document.activeElement : null, n = !!(e && b?.node?.contains?.(e)), u = n ? e.closest("[data-suggestion-hit]")?.getAttribute("data-suggestion-hit") : null, h = n ? e.closest("[data-suggestion-button]") : null, r = h?.parentElement?.closest("[data-suggestion-controls], [data-suggestion-all]"), d = (w, m) => `[${w}="${String(m).replace(/["\\]/g, "\\$&")}"]`, f = u != null ? d("data-suggestion-hit", u) : h && r ? (r.hasAttribute("data-suggestion-all") ? d("data-suggestion-all", r.getAttribute("data-suggestion-all")) : d("data-suggestion-controls", r.getAttribute("data-suggestion-controls"))) + " " + d("data-suggestion-button", h.getAttribute("data-suggestion-button")) : null;
    Z = !0;
    try {
      t();
    } finally {
      Z = !1;
    }
    f && document.activeElement !== e && b?.node?.querySelector?.(f)?.focus?.({ preventScroll: !0 });
  }
  function lt() {
    const t = b?.node, e = t?.parentNode;
    if (!t || !e) return;
    const n = [...e.children].find((u) => u.hasAttribute("data-agent-presence"));
    t.nextElementSibling && t.nextElementSibling !== n && ct(() => e.appendChild(t)), n?.nextElementSibling && e.appendChild(n);
  }
  function et(t = !1) {
    if (R) return;
    const e = Mt(c), n = J(p), u = JSON.stringify([e.toFixed(4), v(), At(n), n.map(({ action: d, item: f }) => [d.actionId, d.label, d.colorIndex, d.origin, d.via, d.invitedBy, f])]), h = !!b?.node?.isConnected;
    if (!t && u === X && (h || !n.length)) return;
    X = u, T && !n.some(({ item: d }) => d.id === T) && (T = null);
    const r = vt();
    ct(() => {
      r.clear(), bt(r, e, n);
    }), lt(), n.length || (b?.remove(), b = null, H = []);
  }
  function bt(t, e, n) {
    const u = v(), h = [], r = [], d = /* @__PURE__ */ new Map();
    for (const { action: i, item: x } of n) {
      const l = d.get(i.actionId) ?? { action: i, items: [], frame: null };
      l.items.push(x), d.set(i.actionId, l), x.kind === "add" && (l.frame = nt(l.frame, W(j(z(x.nodeId || "")))));
    }
    for (const i of d.values())
      if (!i.frame)
        for (const x of i.items)
          (x.kind === "link" || x.kind === "unlink") && (i.frame = nt(nt(i.frame, q(x.parentId ?? x.association?.parentId)), q(x.association?.childId)));
    const f = 6 / e, w = 28 / e, m = (i, x, l) => ({ x: i, y: x, w: l, h: 22 / e }), L = [...[...d.values()].filter((i) => i.frame).map((i) => i.frame = { x: i.frame.x - 2 * f, y: i.frame.y - 2 * f, w: i.frame.w + 4 * f, h: i.frame.h + 4 * f })];
    for (const i of c.nodes?.allNodes || []) if (!O.has(i?.id)) {
      const x = W(i);
      x && L.push(x);
    }
    const y = (i, x) => {
      const l = L.filter((D) => D !== x), N = (D) => l.reduce((o, I) => o + Nt(D, I), 0);
      let P = i.find((D) => !N(D));
      return P || (P = [...i, ...[1, 2, 3, 4].map((o) => ({ ...i[0], y: i[0].y - o * w })), ...[1, 2, 3, 4].map((o) => ({ ...i[1] ?? i[0], y: (i[1] ?? i[0]).y + o * w }))].reduce((o, I) => N(I) < N(o) ? I : o)), L.push(P), P;
    };
    for (const { action: i, items: x, frame: l } of d.values()) {
      const N = Et(i.colorIndex), P = Q(i), D = t.group().attr({ "data-suggestion-group": i.actionId });
      if (l) {
        const o = $t(x);
        D.rect(l.w, l.h).move(l.x, l.y).radius(10 / e).fill("none").stroke({ color: N, width: 1.5 / e, dasharray: `${10 / e} ${6 / e}` }).attr({ "pointer-events": "none", "data-suggestion-frame": i.actionId });
        const I = tt(P + " · " + o) / e, Y = y([m(l.x, l.y - w, I), m(l.x, l.y + l.h + f, I), m(l.x + f, l.y + f, I)], l);
        rt(D, Y, e, P + " · " + o, N);
        const g = x.filter((K) => K.card).length, C = "Keep all" + (g ? " suggestions" : ""), E = kt(C) / e, S = l.x + l.w - E, A = u && g < x.length ? y([m(S, l.y + l.h + f, E), m(S, l.y - w, E), m(l.x, l.y + l.h + w + f, E)], l) : null, M = " of the suggestion from " + P.replace(/ · /g, ", ") + ": " + o;
        A && U(
          D,
          { "data-suggestion-all": i.actionId },
          A,
          e,
          N,
          [[C, C + M, "keep-all", () => _.keepAll(i.actionId)], ["Discard all", "Discard all" + M, "discard-all", () => _.discardAll(i.actionId)]],
          0,
          0
        ), r.push({ actionId: i.actionId, frame: l, tag: Y, all: A, words: o });
      }
      for (const o of x) {
        const I = D.group().attr({ "data-suggestion": o.id, "data-suggestion-kind": o.kind, "data-action": i.actionId }), Y = { color: o.kind === "remove" || o.kind === "unlink" ? yt : N, width: 2 / e, dasharray: `${8 / e} ${5 / e}` };
        let g = null, C = !1;
        if (o.kind === "link" || o.kind === "unlink") {
          const E = q(o.parentId ?? o.association?.parentId), S = q(o.association?.childId);
          if (!E || !S) {
            I.remove();
            continue;
          }
          const A = pt(E, S), M = pt(S, E);
          I.line(A.x, A.y, M.x, M.y).stroke({ ...Y, width: 2.5 / e }).attr({ "pointer-events": "none", "data-suggestion-line": "" }), g = { x: Math.min(A.x, M.x), y: Math.min(A.y, M.y), w: Math.abs(M.x - A.x), h: Math.abs(M.y - A.y) }, I.attr({ role: "img", "aria-label": P + (o.kind === "unlink" ? " suggests removing this line" : " suggests this line") });
        } else {
          if (g = W(j(o.kind === "add" ? z(o.nodeId || "") : o.nodeId)), !g) {
            I.remove();
            continue;
          }
          I.rect(g.w + 2 * f, g.h + 2 * f).move(g.x - f, g.y - f).radius(f).fill("none").stroke(Y).attr({ "pointer-events": "none", "data-suggestion-outline": "" });
          const E = ot(o.kind === "add" ? o.node?.options?.text ?? "" : j(o.nodeId)?.options?.text ?? "");
          if (o.kind === "add") {
            const S = o.card?.state, A = at(i, o, "Keep", (S ? "" : "add ") + "“" + F(E, 40) + "”");
            if (u && A.length) {
              I.rect(g.w, g.h).move(g.x, g.y).fill("#fff").attr({
                "fill-opacity": 0,
                "pointer-events": "all",
                tabindex: 0,
                role: "group",
                "aria-label": "Suggested by " + P + ": " + F(E, 60) + ". " + (S ? A[0][0] + " or decline it." : "Keep or discard it alone."),
                "data-suggestion-hit": o.id
              });
              const M = U(I, { "data-suggestion-controls": o.id, "data-on-hover": "" }, { x: g.x + g.w, y: g.y + g.h }, e, N, A, -6, -28);
              T !== o.id && dt(M.node, !1);
              const K = I.node;
              K.addEventListener("pointerenter", ($) => {
                $.pointerType !== "touch" && G(o.id);
              }), K.addEventListener("pointerleave", ($) => {
                $.pointerType !== "touch" && T === o.id && V === "pointer" && !K.contains(document.activeElement) && G(null);
              }), K.addEventListener("pointerup", ($) => {
                if ($.pointerType !== "touch" || $.target?.closest?.("[data-suggestion-button]")) return;
                const gt = !(T === o.id && V !== "pointer");
                G(gt ? o.id : null, "tap"), gt && K.querySelector("[data-suggestion-hit]")?.focus?.({ preventScroll: !0 });
              }), K.addEventListener("focusin", () => G(o.id, "focus")), K.addEventListener("focusout", ($) => {
                !Z && T === o.id && !K.contains($.relatedTarget) && G(null);
              }), C = !0;
            }
          } else {
            const S = o.kind === "update", A = P + " — " + (S ? mt(o) : "Suggests removing this note"), M = tt(A) / e;
            rt(I, y([m(g.x - f, g.y - f - w, M), m(g.x - f, g.y + g.h + 2 * f, M)], null), e, A, S ? N : yt), u && (U(I, { "data-suggestion-controls": o.id }, { x: g.x + g.w + f, y: g.y + g.h + f }, e, N, at(
              i,
              o,
              S ? "Keep" : "Remove",
              S ? mt(o).replace(/^Suggests/, "change “" + F(E, 24) + "”,").replace(/: “/, " to “") : "remove “" + F(E, 40) + "”"
            ), -1, 6), C = !0);
          }
        }
        h.push({
          actionId: i.actionId,
          itemId: o.id,
          kind: o.kind,
          nodeId: o.nodeId ?? null,
          ghostId: o.kind === "add" && o.nodeId ? z(o.nodeId) : null,
          label: P,
          box: g,
          controls: C,
          frame: l
        });
      }
    }
    H = r, it = h;
  }
  function At(t) {
    const e = /* @__PURE__ */ new Set();
    for (const { item: n } of t)
      n.nodeId && (e.add(n.nodeId), e.add(z(n.nodeId))), n.parentId && e.add(n.parentId), n.association?.childId && (e.add(n.association.childId), e.add(z(n.association.childId)));
    return [...e].map((n) => {
      const u = W(j(n));
      return u ? n + ":" + [u.x, u.y, u.w, u.h].map(Math.round).join(",") : "";
    }).join(";");
  }
  function ut(t = !1) {
    R || (wt(), et(t));
  }
  const St = setInterval(() => {
    !R && J(p).length && et(!1);
  }, 250);
  function ft(t, e) {
    if (!v()) return;
    const n = e ? a.onKeepAll : a.onDiscardAll;
    if (n) return n(t);
    const u = J(p).filter(({ action: r }) => r.actionId === t), h = u.some(({ item: r }) => r.kind === "add");
    for (const { item: r } of u) (!h || r.kind !== "link") && !(e && r.card) && (e ? a.onKeep : a.onDiscard)?.({ actionId: t, itemId: r.id });
  }
  const _ = {
    set(t) {
      R || (p = Array.isArray(t) ? t.filter((e) => e && typeof e.actionId == "string") : [], ut());
    },
    shown: () => it.map((t) => ({ ...t, box: t.box && { ...t.box }, frame: t.frame && { ...t.frame } })),
    groups: () => H.map((t) => ({ ...t })),
    keep(t) {
      v() && a.onKeep?.(t);
    },
    discard(t) {
      v() && a.onDiscard?.(t);
    },
    tryAgain(t) {
      v() && (a.onTryAgain ?? a.onKeep)?.(t);
    },
    keepAll: (t) => ft(t, !0),
    discardAll: (t) => ft(t, !1),
    destroy() {
      if (!R) {
        R = !0, clearInterval(St), st(() => {
          for (const [t, e] of O) c.nodes?.one?.(t) === e.node && c.nodes.remove(t);
        }), O.clear();
        try {
          xt();
        } catch {
        }
        b?.remove(), b = null;
      }
    }
  };
  return _;
}
export {
  Kt as GHOST_PREFIX,
  Bt as createAgentSuggestions,
  z as ghostIdOf,
  $t as groupWords,
  J as pendingItems,
  Lt as storedNote
};
