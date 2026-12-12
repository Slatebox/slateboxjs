import { s as J, r as K } from "./ShapeRegistry-COccCkU9.mjs";
import { a as Q } from "./slateboxjs.mjs";
function rt(t, p) {
  if (t.connectionPreview?.container)
    return;
  console.log(
    "CONNECTION_HANDLES_DEBUG: Showing preview for",
    p,
    "on",
    t.id
  ), t.hideConnectionPreview();
  const v = t.svgGroup.root();
  t.connectionPreview = {
    container: v.group().attr("pointer-events", "none")
  };
  const h = t.options.width, i = t.options.height, s = 75, c = t.getRotation(), o = t.resizeTarget ?? t.backgroundRect, { matrix: u, cx: b, cy: l } = t.restingGeometry(o), f = t.connectionHandles[p];
  if (!f) {
    console.warn("CONNECTION_HANDLES_DEBUG: Handle not found for direction", p);
    return;
  }
  const a = f.bbox(), n = {
    x: a.x + a.width / 2,
    y: a.y + a.height / 2
  }, g = n.x - b, r = n.y - l, w = Math.sqrt(g * g + r * r), x = g / w, e = r / w, d = o.bbox(), N = d.x + d.width / 2, k = d.y + d.height / 2, P = u.inverse(), Y = x * P.a + e * P.c, D = x * P.b + e * P.d;
  let y, C;
  const L = Math.abs(Y);
  Math.abs(D) > L ? D < 0 ? (y = N, C = d.y) : (y = N, C = d.y + d.height) : Y < 0 ? (y = d.x, C = k) : (y = d.x + d.width, C = k);
  const _ = ([S, B], { a: $, b: q, c: W, d: V, e: j, f: F }) => [S * $ + B * W + j, S * q + B * V + F], [O, H] = _([y, C], u), m = Math.sqrt(
    Math.pow(O - b, 2) + Math.pow(H - l, 2)
  ), z = m, X = m + s + z, G = b + x * X, R = l + e * X, I = G - h / 2, U = R - i / 2;
  if (!t.connectionPreview.container) {
    console.warn("CONNECTION_HANDLES_DEBUG: Preview container not found");
    return;
  }
  t.connectionPreview.node = Z(
    t,
    t.connectionPreview.container,
    I,
    U,
    h,
    i,
    c
    // Pass rotation angle to preview
  );
  const M = m + s - w, E = {
    x: n.x + x * M,
    y: n.y + e * M
  };
  t.connectionPreview.connector = t.connectionPreview.container.line(n.x, n.y, E.x, E.y).stroke({ color: "#007cff", width: 2, opacity: 0.7 }).attr("pointer-events", "none"), A(
    t.connectionPreview.container,
    n,
    E
  );
}
function T(t) {
  if (String(t.options.vectorPath || t.options.shape || "rectangle").toLowerCase() !== "rectangle")
    return K(t.options.shape, t.options.vectorPath);
}
function Z(t, p, v, h, i, s, c = 0) {
  let o;
  const u = t.options.backgroundColor || "#007cff", b = "#ffffff", l = 2, f = 0.6, a = v + i / 2, n = h + s / 2;
  switch (t.options.shape) {
    case "circle":
      const g = Math.min(i, s) / 2;
      o = p.circle(g * 2).center(a, n).fill(u).stroke({ color: b, width: l }).opacity(f), c !== 0 && o.rotate(c, a, n);
      break;
    case "ellipse":
      o = p.ellipse(i, s).center(a, n).fill(u).stroke({ color: b, width: l }).opacity(f), c !== 0 && o.rotate(c, a, n);
      break;
    default:
      if (t.options.svgContent) {
        o = p.rect(i, s).move(v, h).fill("none").stroke({ color: b, width: l }).opacity(f).radius(4);
        const r = p.nested().size(i, s).move(v, h), w = Q(t);
        w && r.svg(w), t._previewViewboxTimeoutId = setTimeout(() => {
          if (t._destroyed) return;
          const x = r.children()[0];
          if (x) {
            let e = x.bbox();
            (e.width <= 0 || e.height <= 0) && (e = t.calculatePathBounds(
              t.options.svgContent,
              i,
              s
            )), e.width > 0 && e.height > 0 && (r.viewbox(e.x, e.y, e.width, e.height), r.node.setAttribute("preserveAspectRatio", "none")), x.fill(u).opacity(f);
          }
        }, 1), r.attr("pointer-events", "none"), c !== 0 && (o.rotate(c, a, n), r.rotate(c, a, n));
      } else if (T(t)) {
        const r = T(t), w = J(r, i, s);
        o = p.nested().size(i, s).move(v, h);
        const x = o.path(w ? w.path : r.path).fill(u).stroke({ color: b, width: l }).attr("vector-effect", "non-scaling-stroke");
        if (t.isCustomShape() && x.attr("fill-rule", t.options.fillRule === "evenodd" ? "evenodd" : "nonzero"), w)
          o.viewbox(w.viewBox);
        else
          try {
            const e = x.bbox();
            o.viewbox(e.width > 0 && e.height > 0 ? `${e.x} ${e.y} ${e.width} ${e.height}` : r.viewBox);
          } catch {
            o.viewbox(r.viewBox);
          }
        if (String(t.options.vectorPath || t.options.shape || "").toLowerCase() !== "circle" && o.attr("preserveAspectRatio", "none"), o.attr({ overflow: "visible", opacity: f }).attr("data-preview-shape", "path"), c !== 0) {
          const e = p.group();
          e.add(o), e.rotate(c, a, n);
        }
      } else
        o = p.rect(i, s).move(v, h).fill(u).stroke({ color: b, width: l }).opacity(f).radius(4), c !== 0 && o.rotate(c, a, n);
      break;
  }
  return o.attr("pointer-events", "none");
}
function A(t, p, v) {
  const h = v.x - p.x, i = v.y - p.y, s = Math.sqrt(h * h + i * i);
  if (s === 0) return;
  const c = h / s, o = i / s, u = 12, b = 6, l = v.x, f = v.y, a = l - c * u, n = f - o * u, g = -o * b, r = c * b, w = [
    [l, f],
    [a + g, n + r],
    [a - g, n - r],
    [l, f]
  ];
  t.polygon(w).fill("#007cff").opacity(0.8).attr("pointer-events", "none");
}
export {
  rt as showPlugPreview
};
//# sourceMappingURL=plugPreview-Bwg2ICrT.mjs.map
