import { d as J, a as K } from "./slateboxjs.mjs";
import { s as Q, r as Z } from "./ShapeRegistry-a23FQktT.mjs";
function st(t, p) {
if (t.connectionPreview?.container)
return;
J(
"CONNECTION_HANDLES_DEBUG: Showing preview for",
p,
"on",
t.id
), t.hideConnectionPreview();
const v = t.svgGroup.root();
t.connectionPreview = {
container: v.group().attr("pointer-events", "none")
};
const h = t.options.width, s = t.options.height, i = 75, c = t.getRotation(), o = t.resizeTarget ?? t.backgroundRect, { matrix: u, cx: b, cy: l } = t.restingGeometry(o), w = t.connectionHandles[p];
if (!w) {
console.warn("NODE_DEBUG: No handle for", p);
return;
}
const a = w.bbox(), r = {
x: a.x + a.width / 2,
y: a.y + a.height / 2
}, g = r.x - b, n = r.y - l, f = Math.sqrt(g * g + n * n), x = g / f, e = n / f, d = o.bbox(), E = d.x + d.width / 2, Y = d.y + d.height / 2, P = u.inverse(), D = x * P.a + e * P.c, X = x * P.b + e * P.d;
let y, m;
const T = Math.abs(D);
Math.abs(X) > T ? X < 0 ? (y = E, m = d.y) : (y = E, m = d.y + d.height) : D < 0 ? (y = d.x, m = Y) : (y = d.x + d.width, m = Y);
const _ = ([B, S], { a: H, b: W, c: I, d: V, e: j, f: F }) => [B * H + S * I + j, B * W + S * V + F], [z, G] = _([y, m], u), C = Math.sqrt(
Math.pow(z - b, 2) + Math.pow(G - l, 2)
), O = C, N = C + i + O, R = b + x * N, U = l + e * N, $ = R - h / 2, q = U - s / 2;
if (!t.connectionPreview.container) {
console.warn("NODE_DEBUG: No preview");
return;
}
t.connectionPreview.node = A(
t,
t.connectionPreview.container,
$,
q,
h,
s,
c
);
const M = C + i - f, k = {
x: r.x + x * M,
y: r.y + e * M
};
t.connectionPreview.connector = t.connectionPreview.container.line(r.x, r.y, k.x, k.y).stroke({ color: "#007cff", width: 2, opacity: 0.7 }).attr("pointer-events", "none"), tt(
t.connectionPreview.container,
r,
k
);
}
function L(t) {
if (String(t.options.vectorPath || t.options.shape || "rectangle").toLowerCase() !== "rectangle")
return Z(t.options.shape, t.options.vectorPath);
}
function A(t, p, v, h, s, i, c = 0) {
let o;
const u = t.options.backgroundColor || "#007cff", b = "#ffffff", l = 2, w = 0.6, a = v + s / 2, r = h + i / 2;
switch (t.options.shape) {
case "circle":
const g = Math.min(s, i) / 2;
o = p.circle(g * 2).center(a, r).fill(u).stroke({ color: b, width: l }).opacity(w), c !== 0 && o.rotate(c, a, r);
break;
case "ellipse":
o = p.ellipse(s, i).center(a, r).fill(u).stroke({ color: b, width: l }).opacity(w), c !== 0 && o.rotate(c, a, r);
break;
default:
if (t.options.svgContent) {
o = p.rect(s, i).move(v, h).fill("none").stroke({ color: b, width: l }).opacity(w).radius(4);
const n = p.nested().size(s, i).move(v, h), f = K(t);
f && n.svg(f), t._previewViewboxTimeoutId = setTimeout(() => {
if (t._destroyed) return;
const x = n.children()[0];
if (x) {
let e = x.bbox();
(e.width <= 0 || e.height <= 0) && (e = t.calculatePathBounds(
t.options.svgContent,
s,
i
)), e.width > 0 && e.height > 0 && (n.viewbox(e.x, e.y, e.width, e.height), n.node.setAttribute("preserveAspectRatio", "none")), x.fill(u).opacity(w);
}
}, 1), n.attr("pointer-events", "none"), c !== 0 && (o.rotate(c, a, r), n.rotate(c, a, r));
} else if (L(t)) {
const n = L(t), f = Q(n, s, i);
o = p.nested().size(s, i).move(v, h);
const x = o.path(f ? f.path : n.path).fill(u).stroke({ color: b, width: l }).attr("vector-effect", "non-scaling-stroke");
if (t.isCustomShape() && x.attr("fill-rule", t.options.fillRule === "evenodd" ? "evenodd" : "nonzero"), f)
o.viewbox(f.viewBox);
else
try {
const e = x.bbox();
o.viewbox(e.width > 0 && e.height > 0 ? `${e.x} ${e.y} ${e.width} ${e.height}` : n.viewBox);
} catch {
o.viewbox(n.viewBox);
}
if (String(t.options.vectorPath || t.options.shape || "").toLowerCase() !== "circle" && o.attr("preserveAspectRatio", "none"), o.attr({ overflow: "visible", opacity: w }).attr("data-preview-shape", "path"), c !== 0) {
const e = p.group();
e.add(o), e.rotate(c, a, r);
}
} else
o = p.rect(s, i).move(v, h).fill(u).stroke({ color: b, width: l }).opacity(w).radius(4), c !== 0 && o.rotate(c, a, r);
break;
}
return o.attr("pointer-events", "none");
}
function tt(t, p, v) {
const h = v.x - p.x, s = v.y - p.y, i = Math.sqrt(h * h + s * s);
if (i === 0) return;
const c = h / i, o = s / i, u = 12, b = 6, l = v.x, w = v.y, a = l - c * u, r = w - o * u, g = -o * b, n = c * b, f = [
[l, w],
[a + g, r + n],
[a - g, r - n],
[l, w]
];
t.polygon(f).fill("#007cff").opacity(0.8).attr("pointer-events", "none");
}
export {
st as showPlugPreview
};
//# sourceMappingURL=plugPreview-Dles9CcE.mjs.map
