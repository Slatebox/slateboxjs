import { x as J, g as K, r as Q } from "./canvas-canvas-BpXd98uV.mjs";
function nt(t, p) {
if (t.connectionPreview?.container)
return;
t.id, t.hideConnectionPreview();
const v = t.svgGroup.root();
t.connectionPreview = {
container: v.group().attr("pointer-events", "none")
};
const h = t.options.width, s = t.options.height, i = 75, c = t.getRotation(), o = t.resizeTarget ?? t.backgroundRect, { matrix: u, cx: b, cy: l } = t.restingGeometry(o), w = t.connectionHandles[p];
if (!w) {
console.warn("NODE_DEBUG: No handle for", p);
return;
}
const a = w.bbox(), n = {
x: a.x + a.width / 2,
y: a.y + a.height / 2
}, g = n.x - b, r = n.y - l, f = Math.sqrt(g * g + r * r), x = g / f, e = r / f, d = o.bbox(), E = d.x + d.width / 2, Y = d.y + d.height / 2, C = u.inverse(), D = x * C.a + e * C.c, X = x * C.b + e * C.d;
let y, P;
const L = Math.abs(D);
Math.abs(X) > L ? X < 0 ? (y = E, P = d.y) : (y = E, P = d.y + d.height) : D < 0 ? (y = d.x, P = Y) : (y = d.x + d.width, P = Y);
const _ = ([B, S], { a: H, b: W, c: I, d: V, e: j, f: F }) => [B * H + S * I + j, B * W + S * V + F], [z, G] = _([y, P], u), m = Math.sqrt(
Math.pow(z - b, 2) + Math.pow(G - l, 2)
), O = m, N = m + i + O, R = b + x * N, U = l + e * N, $ = R - h / 2, q = U - s / 2;
if (!t.connectionPreview.container) {
console.warn("NODE_DEBUG: No preview");
return;
}
t.connectionPreview.node = Z(
t,
t.connectionPreview.container,
$,
q,
h,
s,
c
);
const M = m + i - f, k = {
x: n.x + x * M,
y: n.y + e * M
};
t.connectionPreview.connector = t.connectionPreview.container.line(n.x, n.y, k.x, k.y).stroke({ color: "#007cff", width: 2, opacity: 0.7 }).attr("pointer-events", "none"), A(
t.connectionPreview.container,
n,
k
);
}
function T(t) {
if (String(t.options.vectorPath || t.options.shape || "rectangle").toLowerCase() !== "rectangle")
return Q(t.options.shape, t.options.vectorPath);
}
function Z(t, p, v, h, s, i, c = 0) {
let o;
const u = t.options.backgroundColor || "#007cff", b = "#ffffff", l = 2, w = 0.6, a = v + s / 2, n = h + i / 2;
switch (t.options.shape) {
case "circle":
const g = Math.min(s, i) / 2;
o = p.circle(g * 2).center(a, n).fill(u).stroke({ color: b, width: l }).opacity(w), c !== 0 && o.rotate(c, a, n);
break;
case "ellipse":
o = p.ellipse(s, i).center(a, n).fill(u).stroke({ color: b, width: l }).opacity(w), c !== 0 && o.rotate(c, a, n);
break;
default:
if (t.options.svgContent) {
o = p.rect(s, i).move(v, h).fill("none").stroke({ color: b, width: l }).opacity(w).radius(4);
const r = p.nested().size(s, i).move(v, h), f = J(t);
f && r.svg(f), t._previewViewboxTimeoutId = setTimeout(() => {
if (t._destroyed) return;
const x = r.children()[0];
if (x) {
let e = x.bbox();
(e.width <= 0 || e.height <= 0) && (e = t.calculatePathBounds(
t.options.svgContent,
s,
i
)), e.width > 0 && e.height > 0 && (r.viewbox(e.x, e.y, e.width, e.height), r.node.setAttribute("preserveAspectRatio", "none")), x.fill(u).opacity(w);
}
}, 1), r.attr("pointer-events", "none"), c !== 0 && (o.rotate(c, a, n), r.rotate(c, a, n));
} else if (T(t)) {
const r = T(t), f = K(r, s, i);
o = p.nested().size(s, i).move(v, h);
const x = o.path(f ? f.path : r.path).fill(u).stroke({ color: b, width: l }).attr("vector-effect", "non-scaling-stroke");
if (t.isCustomShape() && x.attr("fill-rule", t.options.fillRule === "evenodd" ? "evenodd" : "nonzero"), f)
o.viewbox(f.viewBox);
else
try {
const e = x.bbox();
o.viewbox(e.width > 0 && e.height > 0 ? `${e.x} ${e.y} ${e.width} ${e.height}` : r.viewBox);
} catch {
o.viewbox(r.viewBox);
}
if (String(t.options.vectorPath || t.options.shape || "").toLowerCase() !== "circle" && o.attr("preserveAspectRatio", "none"), o.attr({ overflow: "visible", opacity: w }).attr("data-preview-shape", "path"), c !== 0) {
const e = p.group();
e.add(o), e.rotate(c, a, n);
}
} else
o = p.rect(s, i).move(v, h).fill(u).stroke({ color: b, width: l }).opacity(w).radius(4), c !== 0 && o.rotate(c, a, n);
break;
}
return o.attr("pointer-events", "none");
}
function A(t, p, v) {
const h = v.x - p.x, s = v.y - p.y, i = Math.sqrt(h * h + s * s);
if (i === 0) return;
const c = h / i, o = s / i, u = 12, b = 6, l = v.x, w = v.y, a = l - c * u, n = w - o * u, g = -o * b, r = c * b, f = [
[l, w],
[a + g, n + r],
[a - g, n - r],
[l, w]
];
t.polygon(f).fill("#007cff").opacity(0.8).attr("pointer-events", "none");
}
export {
nt as showPlugPreview
};
