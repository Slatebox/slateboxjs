import { cameraFor as d } from "./slateboxjs.mjs";
const l = 4, w = [0.6, 0.35, 0.2];
function g(t, r, e) {
  const c = Math.max(1, Math.min(3, Math.round(Number(e) || 1))), i = [];
  for (let o = 1; o <= c; o++)
    i.push({ x: l * o, y: l * o, width: Math.max(0, t), height: Math.max(0, r), opacity: w[o - 1] });
  return i;
}
const y = /* @__PURE__ */ new Set(["circle", "ellipse"]);
function C(t, r, e) {
  const c = r.width || 0, i = r.height || 0, o = y.has(String(r.shape || "").toLowerCase()), a = String(r.backgroundColor || ""), n = a && a !== "none" && a !== "transparent" && !a.includes("-") ? a : "#ffffff", f = r.borderColor && r.borderColor !== "none" ? r.borderColor : "#9aa4b2", m = Math.max(1, Math.min(2, Number(r.borderWidth) || 1)), s = g(c, i, e), x = /round|sticky/i.test(String(r.shape || "")) ? Math.min(8, c / 8, i / 8) : 0;
  for (const h of s.slice().reverse())
    (o ? t.ellipse(h.width, h.height) : t.rect(h.width, h.height).radius(x)).move(h.x, h.y).fill(n).stroke({ color: f, width: m }).attr({ opacity: h.opacity, class: "node-link-stack-card" });
  t.node.setAttribute("data-link-stack", String(s.length)), t.back();
}
const k = 420;
function u(t, r, e) {
  const c = Math.min(Math.max(1, r.width) / Math.max(1, t.width), Math.max(1, r.height) / Math.max(1, t.height)), i = r.x + r.width / 2, o = r.y + r.height / 2;
  return {
    cx: t.x + t.width / 2 - (i - e.w / 2) / c,
    cy: t.y + t.height / 2 - (o - e.h / 2) / c,
    scale: c,
    roll: 0,
    dy: 0
  };
}
function A(t, r, e) {
  return {
    x: (t.x - r.cx) * r.scale + e.w / 2,
    y: (t.y - r.cy) * r.scale + e.h / 2 + (r.dy || 0),
    width: t.width * r.scale,
    height: t.height * r.scale
  };
}
function M(t) {
  return { x: t.w / 3, y: t.h / 3, width: t.w / 3, height: t.h / 3 };
}
function L(t) {
  const { kind: r, box: e, view: c, rest: i } = t, o = t.screen && t.screen.width > 0 && t.screen.height > 0 ? t.screen : M(c), a = Math.max(0, t.duration ?? k), n = { ...i, roll: 0 };
  if (t.reduced) return { from: n, to: n, arc: "cut", duration: 0 };
  switch (r) {
    case "dive":
      return { from: n, to: d(e, c, { cover: !0 }), arc: "direct", duration: a };
    case "enter":
      return { from: u(e, o, c), to: n, arc: "direct", duration: a };
    case "exit":
      return { from: n, to: u(e, o, c), arc: "direct", duration: a };
    case "return":
      return { from: d(e, c, { cover: !0 }), to: n, arc: "direct", duration: a };
    default:
      return { from: n, to: n, arc: "cut", duration: 0 };
  }
}
export {
  k as DRILL_MS,
  w as STACK_OPACITY,
  l as STACK_STEP,
  u as cameraIntoBox,
  C as drawLinkStack,
  L as drillPlan,
  g as linkStackRects,
  M as middleOf,
  A as screenBoxOf
};
//# sourceMappingURL=drillNav-DwVchvTv.mjs.map
