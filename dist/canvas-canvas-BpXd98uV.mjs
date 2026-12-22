var Dr = Object.create, Qe = Object.defineProperty, Gr = Object.getOwnPropertyDescriptor, zr = Object.getOwnPropertyNames, Br = Object.getPrototypeOf, Fr = Object.prototype.hasOwnProperty, T = (n, t) => () => (t || (n((t = { exports: {} }).exports, t), n = null), t.exports), he = (n, t) => {
let e = {};
for (var i in n)
Qe(e, i, {
get: n[i],
enumerable: !0
});
return Qe(e, Symbol.toStringTag, { value: "Module" }), e;
}, Hr = (n, t, e, i) => {
if (t && typeof t == "object" || typeof t == "function")
for (var s = zr(t), o = 0, r = s.length, a; o < r; o++)
a = s[o], !Fr.call(n, a) && a !== e && Qe(n, a, {
get: ((l) => t[l]).bind(null, a),
enumerable: !(i = Gr(t, a)) || i.enumerable
});
return n;
}, $r = (n, t, e) => (e = n != null ? Dr(Br(n)) : {}, Hr(Qe(e, "default", {
value: n,
enumerable: !0
}), n));
const Yn = {}, Xs = [];
function P(n, t) {
if (Array.isArray(n)) {
for (const e of n) P(e, t);
return;
}
if (typeof n == "object") {
for (const e in n) P(e, n[e]);
return;
}
qs(Object.getOwnPropertyNames(t)), Yn[n] = Object.assign(Yn[n] || {}, t);
}
function ot(n) {
return Yn[n] || {};
}
function Ur() {
return [...new Set(Xs)];
}
function qs(n) {
Xs.push(...n);
}
var Bt = /* @__PURE__ */ T((n, t) => {
t.exports = function(e) {
try {
return !!e();
} catch {
return !0;
}
};
}), hn = /* @__PURE__ */ T((n, t) => {
var e = Bt();
t.exports = !e(function() {
var i = function() {
}.bind();
return typeof i != "function" || i.hasOwnProperty("prototype");
});
}), Vt = /* @__PURE__ */ T((n, t) => {
var e = hn(), i = Function.prototype, s = i.call, o = e && i.bind.bind(s, s);
t.exports = e ? o : function(r) {
return function() {
return s.apply(r, arguments);
};
};
}), Vs = /* @__PURE__ */ T((n, t) => {
var e = Vt();
t.exports = e({}.isPrototypeOf);
}), wt = /* @__PURE__ */ T((n, t) => {
var e = function(i) {
return i && i.Math === Math && i;
};
t.exports = e(typeof globalThis == "object" && globalThis) || e(typeof window == "object" && window) || e(typeof self == "object" && self) || e(typeof global == "object" && global) || e(typeof n == "object" && n) || /* @__PURE__ */ function() {
return this;
}() || Function("return this")();
}), Yr = /* @__PURE__ */ T((n, t) => {
var e = hn(), i = Function.prototype, s = i.apply, o = i.call;
t.exports = typeof Reflect == "object" && Reflect.apply || (e ? o.bind(s) : function() {
return o.apply(s, arguments);
});
}), dn = /* @__PURE__ */ T((n, t) => {
var e = Vt(), i = e({}.toString), s = e("".slice);
t.exports = function(o) {
return s(i(o), 8, -1);
};
}), Zs = /* @__PURE__ */ T((n, t) => {
var e = dn(), i = Vt();
t.exports = function(s) {
if (e(s) === "Function") return i(s);
};
}), Ft = /* @__PURE__ */ T((n, t) => {
var e = typeof document == "object" && document.all;
t.exports = typeof e > "u" && e !== void 0 ? function(i) {
return typeof i == "function" || i === e;
} : function(i) {
return typeof i == "function";
};
}), Re = /* @__PURE__ */ T((n, t) => {
var e = Bt();
t.exports = !e(function() {
return Object.defineProperty({}, 1, { get: function() {
return 7;
} })[1] !== 7;
});
}), xi = /* @__PURE__ */ T((n, t) => {
var e = hn(), i = Function.prototype.call;
t.exports = e ? i.bind(i) : function() {
return i.apply(i, arguments);
};
}), jr = /* @__PURE__ */ T((n) => {
var t = {}.propertyIsEnumerable, e = Object.getOwnPropertyDescriptor, i = e && !t.call({ 1: 2 }, 1);
n.f = i ? function(o) {
var r = e(this, o);
return !!r && r.enumerable;
} : t;
}), Ks = /* @__PURE__ */ T((n, t) => {
t.exports = function(e, i) {
return {
enumerable: !(e & 1),
configurable: !(e & 2),
writable: !(e & 4),
value: i
};
};
}), Wr = /* @__PURE__ */ T((n, t) => {
var e = Vt(), i = Bt(), s = dn(), o = Object, r = e("".split);
t.exports = i(function() {
return !o("z").propertyIsEnumerable(0);
}) ? function(a) {
return s(a) === "String" ? r(a, "") : o(a);
} : o;
}), Qs = /* @__PURE__ */ T((n, t) => {
t.exports = function(e) {
return e == null;
};
}), _i = /* @__PURE__ */ T((n, t) => {
var e = Qs(), i = TypeError;
t.exports = function(s) {
if (e(s)) throw new i("Can't call method on " + s);
return s;
};
}), Js = /* @__PURE__ */ T((n, t) => {
var e = Wr(), i = _i();
t.exports = function(s) {
return e(i(s));
};
}), Oe = /* @__PURE__ */ T((n, t) => {
var e = Ft();
t.exports = function(i) {
return typeof i == "object" ? i !== null : e(i);
};
}), Si = /* @__PURE__ */ T((n, t) => {
t.exports = {};
}), Xr = /* @__PURE__ */ T((n, t) => {
var e = Si(), i = wt(), s = Ft(), o = function(r) {
return s(r) ? r : void 0;
};
t.exports = function(r, a) {
return arguments.length < 2 ? o(e[r]) || o(i[r]) : e[r] && e[r][a] || i[r] && i[r][a];
};
}), qr = /* @__PURE__ */ T((n, t) => {
var e = wt().navigator, i = e && e.userAgent;
t.exports = i ? String(i) : "";
}), Vr = /* @__PURE__ */ T((n, t) => {
var e = wt(), i = qr(), s = e.process, o = e.Deno, r = s && s.versions || o && o.version, a = r && r.v8, l, c;
a && (l = a.split("."), c = l[0] > 0 && l[0] < 4 ? 1 : +(l[0] + l[1])), !c && i && (l = i.match(/Edge\/(\d+)/), (!l || l[1] >= 74) && (l = i.match(/Chrome\/(\d+)/), l && (c = +l[1]))), t.exports = c;
}), to = /* @__PURE__ */ T((n, t) => {
var e = Vr(), i = Bt(), s = wt().String;
t.exports = !!Object.getOwnPropertySymbols && !i(function() {
var o = Symbol("symbol detection");
return !s(o) || !(Object(o) instanceof Symbol) || !Symbol.sham && e && e < 41;
});
}), eo = /* @__PURE__ */ T((n, t) => {
var e = to();
t.exports = e && !Symbol.sham && typeof Symbol.iterator == "symbol";
}), no = /* @__PURE__ */ T((n, t) => {
var e = Xr(), i = Ft(), s = Vs(), o = eo(), r = Object;
t.exports = o ? function(a) {
return typeof a == "symbol";
} : function(a) {
var l = e("Symbol");
return i(l) && s(l.prototype, r(a));
};
}), Zr = /* @__PURE__ */ T((n, t) => {
var e = String;
t.exports = function(i) {
try {
return e(i);
} catch {
return "Object";
}
};
}), io = /* @__PURE__ */ T((n, t) => {
var e = Ft(), i = Zr(), s = TypeError;
t.exports = function(o) {
if (e(o)) return o;
throw new s(i(o) + " is not a function");
};
}), Kr = /* @__PURE__ */ T((n, t) => {
var e = io(), i = Qs();
t.exports = function(s, o) {
var r = s[o];
return i(r) ? void 0 : e(r);
};
}), Qr = /* @__PURE__ */ T((n, t) => {
var e = xi(), i = Ft(), s = Oe(), o = TypeError;
t.exports = function(r, a) {
var l, c;
if (a === "string" && i(l = r.toString) && !s(c = e(l, r)) || i(l = r.valueOf) && !s(c = e(l, r)) || a !== "string" && i(l = r.toString) && !s(c = e(l, r))) return c;
throw new o("Can't convert object to primitive value");
};
}), Jr = /* @__PURE__ */ T((n, t) => {
t.exports = !0;
}), ta = /* @__PURE__ */ T((n, t) => {
var e = wt(), i = Object.defineProperty;
t.exports = function(s, o) {
try {
i(e, s, {
value: o,
configurable: !0,
writable: !0
});
} catch {
e[s] = o;
}
return o;
};
}), so = /* @__PURE__ */ T((n, t) => {
var e = Jr(), i = wt(), s = ta(), o = "__core-js_shared__", r = t.exports = i[o] || s(o, {});
(r.versions || (r.versions = [])).push({
version: "3.49.0",
mode: e ? "pure" : "global",
copyright: "© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.",
license: "https://github.com/zloirock/core-js/blob/v3.49.0/LICENSE",
source: "https://github.com/zloirock/core-js"
});
}), ea = /* @__PURE__ */ T((n, t) => {
var e = so();
t.exports = function(i, s) {
return e[i] || (e[i] = s || {});
};
}), na = /* @__PURE__ */ T((n, t) => {
var e = _i(), i = Object;
t.exports = function(s) {
return i(e(s));
};
}), Ai = /* @__PURE__ */ T((n, t) => {
var e = Vt(), i = na(), s = e({}.hasOwnProperty);
t.exports = Object.hasOwn || function(r, a) {
return s(i(r), a);
};
}), ia = /* @__PURE__ */ T((n, t) => {
var e = Vt(), i = 0, s = Math.random(), o = e(1.1.toString);
t.exports = function(r) {
return "Symbol(" + (r === void 0 ? "" : r) + ")_" + o(++i + s, 36);
};
}), Pe = /* @__PURE__ */ T((n, t) => {
var e = wt(), i = ea(), s = Ai(), o = ia(), r = to(), a = eo(), l = e.Symbol, c = i("wks"), h = a ? l.for || l : l && l.withoutSetter || o;
t.exports = function(d) {
return s(c, d) || (c[d] = r && s(l, d) ? l[d] : h("Symbol." + d)), c[d];
};
}), sa = /* @__PURE__ */ T((n, t) => {
var e = xi(), i = Oe(), s = no(), o = Kr(), r = Qr(), a = Pe(), l = TypeError, c = a("toPrimitive");
t.exports = function(h, d) {
if (!i(h) || s(h)) return h;
var u = o(h, c), f;
if (u) {
if (d === void 0 && (d = "default"), f = e(u, h, d), !i(f) || s(f)) return f;
throw new l("Can't convert object to primitive value");
}
return d === void 0 && (d = "number"), r(h, d);
};
}), oo = /* @__PURE__ */ T((n, t) => {
var e = sa(), i = no();
t.exports = function(s) {
var o = e(s, "string");
return i(o) ? o : o + "";
};
}), oa = /* @__PURE__ */ T((n, t) => {
var e = wt(), i = Oe(), s = e.document, o = i(s) && i(s.createElement);
t.exports = function(r) {
return o ? s.createElement(r) : {};
};
}), ro = /* @__PURE__ */ T((n, t) => {
var e = Re(), i = Bt(), s = oa();
t.exports = !e && !i(function() {
return Object.defineProperty(s("div"), "a", { get: function() {
return 7;
} }).a !== 7;
});
}), ra = /* @__PURE__ */ T((n) => {
var t = Re(), e = xi(), i = jr(), s = Ks(), o = Js(), r = oo(), a = Ai(), l = ro(), c = Object.getOwnPropertyDescriptor;
n.f = t ? c : function(d, u) {
if (d = o(d), u = r(u), l) try {
return c(d, u);
} catch {
}
if (a(d, u)) return s(!e(i.f, d, u), d[u]);
};
}), aa = /* @__PURE__ */ T((n, t) => {
var e = Bt(), i = Ft(), s = /#|\.prototype\./, o = function(h, d) {
var u = a[r(h)];
return u === c ? !0 : u === l ? !1 : i(d) ? e(d) : !!d;
}, r = o.normalize = function(h) {
return String(h).replace(s, ".").toLowerCase();
}, a = o.data = {}, l = o.NATIVE = "N", c = o.POLYFILL = "P";
t.exports = o;
}), la = /* @__PURE__ */ T((n, t) => {
var e = Zs(), i = io(), s = hn(), o = e(e.bind);
t.exports = function(r, a) {
return i(r), a === void 0 ? r : s ? o(r, a) : function() {
return r.apply(a, arguments);
};
};
}), ca = /* @__PURE__ */ T((n, t) => {
var e = Re(), i = Bt();
t.exports = e && i(function() {
return Object.defineProperty(function() {
}, "prototype", {
value: 42,
writable: !1
}).prototype !== 42;
});
}), ha = /* @__PURE__ */ T((n, t) => {
var e = Oe(), i = String, s = TypeError;
t.exports = function(o) {
if (e(o)) return o;
throw new s(i(o) + " is not an object");
};
}), da = /* @__PURE__ */ T((n) => {
var t = Re(), e = ro(), i = ca(), s = ha(), o = oo(), r = TypeError, a = Object.defineProperty, l = Object.getOwnPropertyDescriptor, c = "enumerable", h = "configurable", d = "writable";
n.f = t ? i ? function(f, p, m) {
if (s(f), p = o(p), s(m), typeof f == "function" && p === "prototype" && "value" in m && d in m && !m[d]) {
var g = l(f, p);
g && g[d] && (f[p] = m.value, m = {
configurable: h in m ? m[h] : g[h],
enumerable: c in m ? m[c] : g[c],
writable: !1
});
}
return a(f, p, m);
} : a : function(f, p, m) {
if (s(f), p = o(p), s(m), e) try {
return a(f, p, m);
} catch {
}
if ("get" in m || "set" in m) throw new r("Accessors not supported");
return "value" in m && (f[p] = m.value), f;
};
}), ua = /* @__PURE__ */ T((n, t) => {
var e = Re(), i = da(), s = Ks();
t.exports = e ? function(o, r, a) {
return i.f(o, r, s(1, a));
} : function(o, r, a) {
return o[r] = a, o;
};
}), ao = /* @__PURE__ */ T((n, t) => {
var e = wt(), i = Yr(), s = Zs(), o = Ft(), r = ra().f, a = aa(), l = Si(), c = la(), h = ua(), d = Ai();
so();
var u = function(f) {
var p = function(m, g, b) {
if (this instanceof p) {
switch (arguments.length) {
case 0:
return new f();
case 1:
return new f(m);
case 2:
return new f(m, g);
}
return new f(m, g, b);
}
return i(f, this, arguments);
};
return p.prototype = f.prototype, p;
};
t.exports = function(f, p) {
var m = f.target, g = f.global, b = f.stat, y = f.proto, w = g ? e : b ? e[m] : e[m] && e[m].prototype, v = g ? l : l[m] || h(l, m, {})[m], x = v.prototype, S, E, _, A, C, M, N, R, B;
for (A in p)
S = a(g ? A : m + (b ? "." : "#") + A, f.forced), E = !S && w && d(w, A), M = v[A], E && (f.dontCallGetSet ? (B = r(w, A), N = B && B.value) : N = w[A]), C = E && N ? N : p[A], !(!S && !y && typeof M == typeof C) && (f.bind && E ? R = c(C, e) : f.wrap && E ? R = u(C) : y && o(C) ? R = s(C) : R = C, (f.sham || C && C.sham || M && M.sham) && h(R, "sham", !0), h(v, A, R), y && (_ = m + "Prototype", d(l, _) || h(l, _, {}), h(l[_], A, C), f.real && x && (S || !x[A]) && h(x, A, C)));
};
}), fa = /* @__PURE__ */ T((n, t) => {
var e = Math.ceil, i = Math.floor;
t.exports = Math.trunc || function(o) {
var r = +o;
return (r > 0 ? i : e)(r);
};
}), lo = /* @__PURE__ */ T((n, t) => {
var e = fa();
t.exports = function(i) {
var s = +i;
return s !== s || s === 0 ? 0 : e(s);
};
}), pa = /* @__PURE__ */ T((n, t) => {
var e = lo(), i = Math.max, s = Math.min;
t.exports = function(o, r) {
var a = e(o);
return a < 0 ? i(a + r, 0) : s(a, r);
};
}), ma = /* @__PURE__ */ T((n, t) => {
var e = lo(), i = Math.min;
t.exports = function(s) {
var o = e(s);
return o > 0 ? i(o, 9007199254740991) : 0;
};
}), ga = /* @__PURE__ */ T((n, t) => {
var e = ma();
t.exports = function(i) {
return e(i.length);
};
}), ya = /* @__PURE__ */ T((n, t) => {
var e = Js(), i = pa(), s = ga(), o = function(r) {
return function(a, l, c) {
var h = e(a), d = s(h);
if (d === 0) return !r && -1;
var u = i(c, d), f;
if (r && l !== l) {
for (; d > u; )
if (f = h[u++], f !== f) return !0;
} else for (; d > u; u++) if ((r || u in h) && h[u] === l) return r || u || 0;
return !r && -1;
};
};
t.exports = {
includes: o(!0),
indexOf: o(!1)
};
}), ba = /* @__PURE__ */ T((n, t) => {
t.exports = function() {
};
}), wa = /* @__PURE__ */ T(() => {
var n = ao(), t = ya().includes, e = Bt(), i = ba(), s = e(function() {
return !Array(1).includes();
}), o = e(function() {
return [, 1].includes(void 0, 1);
});
n({
target: "Array",
proto: !0,
forced: s || o
}, { includes: function(a) {
return t(this, a, arguments.length > 1 ? arguments[1] : void 0);
} }), i("includes");
}), co = /* @__PURE__ */ T((n, t) => {
var e = wt(), i = Si();
t.exports = function(s, o) {
var r = i[s + "Prototype"], a = r && r[o];
if (a) return a;
var l = e[s], c = l && l.prototype;
return c && c[o];
};
}), va = /* @__PURE__ */ T((n, t) => {
wa();
var e = co();
t.exports = e("Array", "includes");
}), xa = /* @__PURE__ */ T((n, t) => {
var e = Oe(), i = dn(), s = Pe()("match");
t.exports = function(o) {
var r;
return e(o) && ((r = o[s]) !== void 0 ? !!r : i(o) === "RegExp");
};
}), _a = /* @__PURE__ */ T((n, t) => {
var e = xa(), i = TypeError;
t.exports = function(s) {
if (e(s)) throw new i("The method doesn't accept regular expressions");
return s;
};
}), Sa = /* @__PURE__ */ T((n, t) => {
var e = Pe()("toStringTag"), i = {};
i[e] = "z", t.exports = String(i) === "[object z]";
}), Aa = /* @__PURE__ */ T((n, t) => {
var e = Sa(), i = Ft(), s = dn(), o = Pe()("toStringTag"), r = Object, a = s(/* @__PURE__ */ function() {
return arguments;
}()) === "Arguments", l = function(c, h) {
try {
return c[h];
} catch {
}
};
t.exports = e ? s : function(c) {
var h, d, u;
return c === void 0 ? "Undefined" : c === null ? "Null" : typeof (d = l(h = r(c), o)) == "string" ? d : a ? s(h) : (u = s(h)) === "Object" && i(h.callee) ? "Arguments" : u;
};
}), Ca = /* @__PURE__ */ T((n, t) => {
var e = Aa(), i = String;
t.exports = function(s) {
if (e(s) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
return i(s);
};
}), Ma = /* @__PURE__ */ T((n, t) => {
var e = Pe()("match");
t.exports = function(i) {
var s = /./;
try {
"/./"[i](s);
} catch {
try {
return s[e] = !1, "/./"[i](s);
} catch {
}
}
return !1;
};
}), Ea = /* @__PURE__ */ T(() => {
var n = ao(), t = Vt(), e = _a(), i = _i(), s = Ca(), o = Ma(), r = t("".indexOf);
n({
target: "String",
proto: !0,
forced: !o("includes")
}, { includes: function(l) {
return !!~r(s(i(this)), s(e(l)), arguments.length > 1 ? arguments[1] : void 0);
} });
}), Ta = /* @__PURE__ */ T((n, t) => {
Ea();
var e = co();
t.exports = e("String", "includes");
}), ka = /* @__PURE__ */ T((n, t) => {
var e = Vs(), i = va(), s = Ta(), o = Array.prototype, r = String.prototype;
t.exports = function(a) {
var l = a.includes;
return a === o || e(o, a) && l === o.includes ? i : typeof a == "string" || a === r || e(r, a) && l === r.includes ? s : l;
};
}), Na = /* @__PURE__ */ T((n, t) => {
var e = ka();
t.exports = e;
}), Wt = /* @__PURE__ */ $r(Na());
function Ci(n, t) {
let e;
const i = n.length, s = [];
for (e = 0; e < i; e++) s.push(t(n[e]));
return s;
}
function Ra(n, t) {
let e;
const i = n.length, s = [];
for (e = 0; e < i; e++) t(n[e]) && s.push(n[e]);
return s;
}
function bn(n) {
return n % 360 * Math.PI / 180;
}
function ho(n) {
return n.replace(/([A-Z])/g, function(t, e) {
return "-" + e.toLowerCase();
});
}
function uo(n) {
return n.charAt(0).toUpperCase() + n.slice(1);
}
function Zt(n, t, e, i) {
return (t == null || e == null) && (i = i || n.bbox(), t == null ? t = i.width / i.height * e : e == null && (e = i.height / i.width * t)), {
width: t,
height: e
};
}
function jn(n, t) {
const e = n.origin;
let i = n.ox != null ? n.ox : n.originX != null ? n.originX : "center", s = n.oy != null ? n.oy : n.originY != null ? n.originY : "center";
e != null && ([i, s] = Array.isArray(e) ? e : typeof e == "object" ? [e.x, e.y] : [e, e]);
const o = typeof i == "string", r = typeof s == "string";
if (o || r) {
const { height: a, width: l, x: c, y: h } = t.bbox();
o && (i = (0, Wt.default)(i).call(i, "left") ? c : (0, Wt.default)(i).call(i, "right") ? c + l : c + l / 2), r && (s = (0, Wt.default)(s).call(s, "top") ? h : (0, Wt.default)(s).call(s, "bottom") ? h + a : h + a / 2);
}
return [i, s];
}
const Oa = /* @__PURE__ */ new Set([
"desc",
"metadata",
"title"
]), Wn = (n) => Oa.has(n.nodeName), Pa = (n, t, e = {}) => {
const i = { ...t };
for (const s in i) i[s].valueOf() === e[s] && delete i[s];
Object.keys(i).length ? n.node.setAttribute("data-svgjs", JSON.stringify(i)) : (n.node.removeAttribute("data-svgjs"), n.node.removeAttribute("svgjs:data"));
}, Mi = "http://www.w3.org/2000/svg", Ia = "http://www.w3.org/1999/xhtml", wn = "http://www.w3.org/2000/xmlns/", Ie = "http://www.w3.org/1999/xlink", L = {
window: typeof window > "u" ? null : window,
document: typeof document > "u" ? null : document
};
function La() {
return L.window;
}
var Ei = class {
};
const Xt = {}, Ti = "___SYMBOL___ROOT___";
function Ae(n, t = Mi) {
return L.document.createElementNS(t, n);
}
function et(n, t = !1) {
if (n instanceof Ei) return n;
if (typeof n == "object") return vn(n);
if (n == null) return new Xt[Ti]();
if (typeof n == "string" && n.trim().charAt(0) !== "<") return vn(L.document.querySelector(n));
const e = t ? L.document.createElement("div") : Ae("svg");
return e.innerHTML = n.trim(), n = vn(e.firstElementChild), e.removeChild(e.firstElementChild), n;
}
function $(n, t) {
return t && (t instanceof L.window.Node || t.ownerDocument && t instanceof t.ownerDocument.defaultView.Node) ? t : Ae(n);
}
function nt(n) {
if (!n) return null;
if (n.instance instanceof Ei) return n.instance;
if (n.nodeName === "#document-fragment") return new Xt.Fragment(n);
let t = uo(n.nodeName || "Dom");
return t === "LinearGradient" || t === "RadialGradient" ? t = "Gradient" : Xt[t] || (t = "Dom"), new Xt[t](n);
}
let vn = nt;
function D(n, t = n.name, e = !1) {
return Xt[t] = n, e && (Xt[Ti] = n), qs(Object.getOwnPropertyNames(n.prototype)), n;
}
function Da(n) {
return Xt[n];
}
let Ga = 1e3;
function Je(n) {
return "Svgjs" + uo(n) + Ga++;
}
function fo(n) {
for (let t = n.children.length - 1; t >= 0; t--) fo(n.children[t]);
return n.id && (n.id = Je(n.nodeName)), n;
}
function I(n, t) {
let e, i;
for (n = Array.isArray(n) ? n : [n], i = n.length - 1; i >= 0; i--) for (e in t) n[i].prototype[e] = t[e];
}
function H(n) {
return function(...t) {
const e = t[t.length - 1];
return e && e.constructor === Object && !(e instanceof Array) ? n.apply(this, t.slice(0, -1)).attr(e) : n.apply(this, t);
};
}
function za() {
return this.parent().children();
}
function Ba() {
return this.parent().index(this);
}
function Fa() {
return this.siblings()[this.position() + 1];
}
function Ha() {
return this.siblings()[this.position() - 1];
}
function $a() {
const n = this.position();
return this.parent().add(this.remove(), n + 1), this;
}
function Ua() {
const n = this.position();
return this.parent().add(this.remove(), n ? n - 1 : 0), this;
}
function Ya() {
return this.parent().add(this.remove()), this;
}
function ja() {
return this.parent().add(this.remove(), 0), this;
}
function Wa(n) {
n = et(n), n.remove();
const t = this.position();
return this.parent().add(n, t), this;
}
function Xa(n) {
n = et(n), n.remove();
const t = this.position();
return this.parent().add(n, t + 1), this;
}
function qa(n) {
return n = et(n), n.before(this), this;
}
function Va(n) {
return n = et(n), n.after(this), this;
}
P("Dom", {
siblings: za,
position: Ba,
next: Fa,
prev: Ha,
forward: $a,
backward: Ua,
front: Ya,
back: ja,
before: Wa,
after: Xa,
insertBefore: qa,
insertAfter: Va
});
const po = /^([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)([a-z%]*)$/i, Za = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i, Ka = /rgb\((\d+),(\d+),(\d+)\)/, Qa = /^(#[^\s]+)$/, Ja = /\)\s*,?\s*/, tl = /\s/g, Qi = /^#[a-f0-9]{3}$|^#[a-f0-9]{6}$/i, Ji = /^rgb\(/, ts = /^(\s+)?$/, es = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, el = /\.(jpg|jpeg|png|gif|svg)(\?[^=]+.*)?/i, Et = /[\s,]+/, ki = /[MLHVCSQTAZ]/i;
function nl() {
const n = this.attr("class");
return n == null ? [] : n.trim().split(Et);
}
function il(n) {
return this.classes().indexOf(n) !== -1;
}
function sl(n) {
if (!this.hasClass(n)) {
const t = this.classes();
t.push(n), this.attr("class", t.join(" "));
}
return this;
}
function ol(n) {
return this.hasClass(n) && this.attr("class", this.classes().filter(function(t) {
return t !== n;
}).join(" ")), this;
}
function rl(n) {
return this.hasClass(n) ? this.removeClass(n) : this.addClass(n);
}
P("Dom", {
classes: nl,
hasClass: il,
addClass: sl,
removeClass: ol,
toggleClass: rl
});
const Ue = (n) => n.startsWith("--") ? n : ho(n);
function al(n, t) {
const e = {};
if (arguments.length === 0) {
const i = this.node.style;
for (let s = 0; s < i.length; s++) {
const o = i.item(s), r = i.getPropertyValue(o), a = i.getPropertyPriority(o);
e[o] = a ? `${r} !${a}` : r;
}
return e;
}
if (arguments.length < 2) {
if (Array.isArray(n)) {
for (const i of n) {
const s = Ue(i);
e[i] = this.node.style.getPropertyValue(s);
}
return e;
}
if (typeof n == "string") return this.node.style.getPropertyValue(Ue(n));
if (typeof n == "object") for (const i in n) this.node.style.setProperty(Ue(i), n[i] == null || ts.test(n[i]) ? "" : n[i]);
}
return arguments.length === 2 && this.node.style.setProperty(Ue(n), t == null || ts.test(t) ? "" : t), this;
}
function ll() {
return this.css("display", "");
}
function cl() {
return this.css("display", "none");
}
function hl() {
return this.css("display") !== "none";
}
P("Dom", {
css: al,
show: ll,
hide: cl,
visible: hl
});
function dl(n, t, e) {
if (n == null) return this.data(Ci(Ra(this.node.attributes, (i) => i.nodeName.indexOf("data-") === 0), (i) => i.nodeName.slice(5)));
if (n instanceof Array) {
const i = {};
for (const s of n) i[s] = this.data(s);
return i;
} else if (typeof n == "object") for (t in n) this.data(t, n[t]);
else if (arguments.length < 2) try {
return JSON.parse(this.attr("data-" + n));
} catch {
return this.attr("data-" + n);
}
else this.attr("data-" + n, t === null ? null : e === !0 || typeof t == "string" || typeof t == "number" ? t : JSON.stringify(t));
return this;
}
P("Dom", { data: dl });
function ul(n, t) {
if (typeof arguments[0] == "object") for (const e in n) this.remember(e, n[e]);
else {
if (arguments.length === 1) return this.memory()[n];
this.memory()[n] = t;
}
return this;
}
function fl() {
if (arguments.length === 0) this._memory = {};
else for (let n = arguments.length - 1; n >= 0; n--) delete this.memory()[arguments[n]];
return this;
}
function pl() {
return this._memory = this._memory || {};
}
P("Dom", {
remember: ul,
forget: fl,
memory: pl
});
function ml(n) {
return n.length === 4 ? [
"#",
n.substring(1, 2),
n.substring(1, 2),
n.substring(2, 3),
n.substring(2, 3),
n.substring(3, 4),
n.substring(3, 4)
].join("") : n;
}
function gl(n) {
const t = Math.max(0, Math.min(255, Math.round(n))).toString(16);
return t.length === 1 ? "0" + t : t;
}
function Qt(n, t) {
for (let e = t.length; e--; ) if (n[t[e]] == null) return !1;
return !0;
}
function yl(n, t) {
const e = Qt(n, "rgb") ? {
_a: n.r,
_b: n.g,
_c: n.b,
_d: 0,
space: "rgb"
} : Qt(n, "xyz") ? {
_a: n.x,
_b: n.y,
_c: n.z,
_d: 0,
space: "xyz"
} : Qt(n, "hsl") ? {
_a: n.h,
_b: n.s,
_c: n.l,
_d: 0,
space: "hsl"
} : Qt(n, "lab") ? {
_a: n.l,
_b: n.a,
_c: n.b,
_d: 0,
space: "lab"
} : Qt(n, "lch") ? {
_a: n.l,
_b: n.c,
_c: n.h,
_d: 0,
space: "lch"
} : Qt(n, "cmyk") ? {
_a: n.c,
_b: n.m,
_c: n.y,
_d: n.k,
space: "cmyk"
} : {
_a: 0,
_b: 0,
_c: 0,
space: "rgb"
};
return e.space = t || e.space, e;
}
function bl(n) {
return n === "lab" || n === "xyz" || n === "lch";
}
function xn(n, t, e) {
return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? n + (t - n) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? n + (t - n) * (2 / 3 - e) * 6 : n;
}
var bt = class W {
constructor(...t) {
this.init(...t);
}
static isColor(t) {
return t && (t instanceof W || this.isRgb(t) || this.test(t));
}
static isRgb(t) {
return t && typeof t.r == "number" && typeof t.g == "number" && typeof t.b == "number";
}
static random(t = "vibrant", e) {
const { random: i, round: s, sin: o, PI: r } = Math;
if (t === "vibrant") {
const a = 24 * i() + 57, l = 38 * i() + 45, c = 360 * i();
return new W(a, l, c, "lch");
} else if (t === "sine") {
e = e ?? i();
const a = s(80 * o(2 * r * e / 0.5 + 0.01) + 150), l = s(50 * o(2 * r * e / 0.5 + 4.6) + 200), c = s(100 * o(2 * r * e / 0.5 + 2.3) + 150);
return new W(a, l, c);
} else if (t === "pastel") {
const a = 8 * i() + 86, l = 17 * i() + 9, c = 360 * i();
return new W(a, l, c, "lch");
} else if (t === "dark") {
const a = 10 + 10 * i(), l = 50 * i() + 86, c = 360 * i();
return new W(a, l, c, "lch");
} else if (t === "rgb") {
const a = 255 * i(), l = 255 * i(), c = 255 * i();
return new W(a, l, c);
} else if (t === "lab") {
const a = 100 * i(), l = 256 * i() - 128, c = 256 * i() - 128;
return new W(a, l, c, "lab");
} else if (t === "grey") {
const a = 255 * i();
return new W(a, a, a);
} else throw new Error("Unsupported random color mode");
}
static test(t) {
return typeof t == "string" && (Qi.test(t) || Ji.test(t));
}
cmyk() {
const { _a: t, _b: e, _c: i } = this.rgb(), [s, o, r] = [
t,
e,
i
].map((d) => d / 255), a = Math.min(1 - s, 1 - o, 1 - r);
if (a === 1) return new W(0, 0, 0, 1, "cmyk");
const l = (1 - s - a) / (1 - a), c = (1 - o - a) / (1 - a), h = (1 - r - a) / (1 - a);
return new W(l, c, h, a, "cmyk");
}
hsl() {
const { _a: t, _b: e, _c: i } = this.rgb(), [s, o, r] = [
t,
e,
i
].map((p) => p / 255), a = Math.max(s, o, r), l = Math.min(s, o, r), c = (a + l) / 2, h = a === l, d = a - l, u = h ? 0 : c > 0.5 ? d / (2 - a - l) : d / (a + l), f = h ? 0 : a === s ? ((o - r) / d + (o < r ? 6 : 0)) / 6 : a === o ? ((r - s) / d + 2) / 6 : a === r ? ((s - o) / d + 4) / 6 : 0;
return new W(360 * f, 100 * u, 100 * c, "hsl");
}
init(t = 0, e = 0, i = 0, s = 0, o = "rgb") {
if (t = t || 0, this.space) for (const d in this.space) delete this[this.space[d]];
if (typeof t == "number")
o = typeof s == "string" ? s : o, s = typeof s == "string" ? 0 : s, Object.assign(this, {
_a: t,
_b: e,
_c: i,
_d: s,
space: o
});
else if (t instanceof Array)
this.space = e || (typeof t[3] == "string" ? t[3] : t[4]) || "rgb", Object.assign(this, {
_a: t[0],
_b: t[1],
_c: t[2],
_d: t[3] || 0
});
else if (t instanceof Object) {
const d = yl(t, e);
Object.assign(this, d);
} else if (typeof t == "string") if (Ji.test(t)) {
const d = t.replace(tl, ""), [u, f, p] = Ka.exec(d).slice(1, 4).map((m) => parseInt(m));
Object.assign(this, {
_a: u,
_b: f,
_c: p,
_d: 0,
space: "rgb"
});
} else if (Qi.test(t)) {
const d = (m) => parseInt(m, 16), [, u, f, p] = Za.exec(ml(t)).map(d);
Object.assign(this, {
_a: u,
_b: f,
_c: p,
_d: 0,
space: "rgb"
});
} else throw Error("Unsupported string format, can't construct Color");
const { _a: r, _b: a, _c: l, _d: c } = this, h = this.space === "rgb" ? {
r,
g: a,
b: l
} : this.space === "xyz" ? {
x: r,
y: a,
z: l
} : this.space === "hsl" ? {
h: r,
s: a,
l
} : this.space === "lab" ? {
l: r,
a,
b: l
} : this.space === "lch" ? {
l: r,
c: a,
h: l
} : this.space === "cmyk" ? {
c: r,
m: a,
y: l,
k: c
} : {};
Object.assign(this, h);
}
lab() {
const { x: t, y: e, z: i } = this.xyz(), s = 116 * e - 16, o = 500 * (t - e), r = 200 * (e - i);
return new W(s, o, r, "lab");
}
lch() {
const { l: t, a: e, b: i } = this.lab(), s = Math.sqrt(e ** 2 + i ** 2);
let o = 180 * Math.atan2(i, e) / Math.PI;
return o < 0 && (o *= -1, o = 360 - o), new W(t, s, o, "lch");
}
rgb() {
if (this.space === "rgb") return this;
if (bl(this.space)) {
let { x: t, y: e, z: i } = this;
if (this.space === "lab" || this.space === "lch") {
let { l: u, a: f, b: p } = this;
if (this.space === "lch") {
const { c: x, h: S } = this, E = Math.PI / 180;
f = x * Math.cos(E * S), p = x * Math.sin(E * S);
}
const m = (u + 16) / 116, g = f / 500 + m, b = m - p / 200, y = 16 / 116, w = 8856e-6, v = 7.787;
t = 0.95047 * (g ** 3 > w ? g ** 3 : (g - y) / v), e = 1 * (m ** 3 > w ? m ** 3 : (m - y) / v), i = 1.08883 * (b ** 3 > w ? b ** 3 : (b - y) / v);
}
const s = t * 3.2406 + e * -1.5372 + i * -0.4986, o = t * -0.9689 + e * 1.8758 + i * 0.0415, r = t * 0.0557 + e * -0.204 + i * 1.057, a = Math.pow, l = 31308e-7, c = s > l ? 1.055 * a(s, 1 / 2.4) - 0.055 : 12.92 * s, h = o > l ? 1.055 * a(o, 1 / 2.4) - 0.055 : 12.92 * o, d = r > l ? 1.055 * a(r, 1 / 2.4) - 0.055 : 12.92 * r;
return new W(255 * c, 255 * h, 255 * d);
} else if (this.space === "hsl") {
let { h: t, s: e, l: i } = this;
if (t /= 360, e /= 100, i /= 100, e === 0)
return i *= 255, new W(i, i, i);
const s = i < 0.5 ? i * (1 + e) : i + e - i * e, o = 2 * i - s, r = 255 * xn(o, s, t + 1 / 3), a = 255 * xn(o, s, t), l = 255 * xn(o, s, t - 1 / 3);
return new W(r, a, l);
} else if (this.space === "cmyk") {
const { c: t, m: e, y: i, k: s } = this, o = 255 * (1 - Math.min(1, t * (1 - s) + s)), r = 255 * (1 - Math.min(1, e * (1 - s) + s)), a = 255 * (1 - Math.min(1, i * (1 - s) + s));
return new W(o, r, a);
} else return this;
}
toArray() {
const { _a: t, _b: e, _c: i, _d: s, space: o } = this;
return [
t,
e,
i,
s,
o
];
}
toHex() {
const [t, e, i] = this._clamped().map(gl);
return `#${t}${e}${i}`;
}
toRgb() {
const [t, e, i] = this._clamped();
return `rgb(${t},${e},${i})`;
}
toString() {
return this.toHex();
}
xyz() {
const { _a: t, _b: e, _c: i } = this.rgb(), [s, o, r] = [
t,
e,
i
].map((g) => g / 255), a = s > 0.04045 ? Math.pow((s + 0.055) / 1.055, 2.4) : s / 12.92, l = o > 0.04045 ? Math.pow((o + 0.055) / 1.055, 2.4) : o / 12.92, c = r > 0.04045 ? Math.pow((r + 0.055) / 1.055, 2.4) : r / 12.92, h = (a * 0.4124 + l * 0.3576 + c * 0.1805) / 0.95047, d = (a * 0.2126 + l * 0.7152 + c * 0.0722) / 1, u = (a * 0.0193 + l * 0.1192 + c * 0.9505) / 1.08883, f = h > 8856e-6 ? Math.pow(h, 1 / 3) : 7.787 * h + 16 / 116, p = d > 8856e-6 ? Math.pow(d, 1 / 3) : 7.787 * d + 16 / 116, m = u > 8856e-6 ? Math.pow(u, 1 / 3) : 7.787 * u + 16 / 116;
return new W(f, p, m, "xyz");
}
_clamped() {
const { _a: t, _b: e, _c: i } = this.rgb(), { max: s, min: o, round: r } = Math, a = (l) => s(0, o(r(l), 255));
return [
t,
e,
i
].map(a);
}
}, Y = class mo {
constructor(...t) {
this.init(...t);
}
clone() {
return new mo(this);
}
init(t, e) {
const i = {
x: 0,
y: 0
}, s = Array.isArray(t) ? {
x: t[0],
y: t[1]
} : typeof t == "object" ? {
x: t.x,
y: t.y
} : {
x: t,
y: e
};
return this.x = s.x == null ? i.x : s.x, this.y = s.y == null ? i.y : s.y, this;
}
toArray() {
return [this.x, this.y];
}
transform(t) {
return this.clone().transformO(t);
}
transformO(t) {
O.isMatrixLike(t) || (t = new O(t));
const { x: e, y: i } = this;
return this.x = t.a * e + t.c * i + t.e, this.y = t.b * e + t.d * i + t.f, this;
}
};
function wl(n, t) {
return new Y(n, t).transformO(this.screenCTM().inverseO());
}
function Jt(n, t, e) {
return Math.abs(t - n) < 1e-6;
}
var O = class X {
constructor(...t) {
this.init(...t);
}
static formatTransforms(t) {
const e = t.flip === "both" || t.flip === !0, i = t.flip && (e || t.flip === "x") ? -1 : 1, s = t.flip && (e || t.flip === "y") ? -1 : 1, o = t.skew && t.skew.length ? t.skew[0] : isFinite(t.skew) ? t.skew : isFinite(t.skewX) ? t.skewX : 0, r = t.skew && t.skew.length ? t.skew[1] : isFinite(t.skew) ? t.skew : isFinite(t.skewY) ? t.skewY : 0, a = t.scale && t.scale.length ? t.scale[0] * i : isFinite(t.scale) ? t.scale * i : isFinite(t.scaleX) ? t.scaleX * i : i, l = t.scale && t.scale.length ? t.scale[1] * s : isFinite(t.scale) ? t.scale * s : isFinite(t.scaleY) ? t.scaleY * s : s, c = t.shear || 0, h = t.rotate || t.theta || 0, d = new Y(t.origin || t.around || t.ox || t.originX, t.oy || t.originY), u = d.x, f = d.y, p = new Y(t.position ?? t.px ?? t.positionX ?? NaN, t.py ?? t.positionY ?? NaN), m = p.x, g = p.y, b = new Y(t.translate || t.tx || t.translateX, t.ty || t.translateY), y = b.x, w = b.y, v = new Y(t.relative || t.rx || t.relativeX, t.ry || t.relativeY);
return {
scaleX: a,
scaleY: l,
skewX: o,
skewY: r,
shear: c,
theta: h,
rx: v.x,
ry: v.y,
tx: y,
ty: w,
ox: u,
oy: f,
px: m,
py: g
};
}
static fromArray(t) {
return {
a: t[0],
b: t[1],
c: t[2],
d: t[3],
e: t[4],
f: t[5]
};
}
static isMatrixLike(t) {
return t.a != null || t.b != null || t.c != null || t.d != null || t.e != null || t.f != null;
}
static matrixMultiply(t, e, i) {
const s = t.a * e.a + t.c * e.b, o = t.b * e.a + t.d * e.b, r = t.a * e.c + t.c * e.d, a = t.b * e.c + t.d * e.d, l = t.e + t.a * e.e + t.c * e.f, c = t.f + t.b * e.e + t.d * e.f;
return i.a = s, i.b = o, i.c = r, i.d = a, i.e = l, i.f = c, i;
}
around(t, e, i) {
return this.clone().aroundO(t, e, i);
}
aroundO(t, e, i) {
const s = t || 0, o = e || 0;
return this.translateO(-s, -o).lmultiplyO(i).translateO(s, o);
}
clone() {
return new X(this);
}
decompose(t = 0, e = 0) {
const i = this.a, s = this.b, o = this.c, r = this.d, a = this.e, l = this.f, c = i * r - s * o, h = c > 0 ? 1 : -1, d = h * Math.sqrt(i * i + s * s), u = Math.atan2(h * s, h * i), f = 180 / Math.PI * u, p = (i * o + s * r) / c;
return {
scaleX: d,
scaleY: o * d / (p * i - s) || r * d / (p * s + i),
shear: p,
rotate: f,
translateX: a - t + t * i + e * o,
translateY: l - e + t * s + e * r,
originX: t,
originY: e,
a: this.a,
b: this.b,
c: this.c,
d: this.d,
e: this.e,
f: this.f
};
}
equals(t) {
if (t === this) return !0;
const e = new X(t);
return Jt(this.a, e.a) && Jt(this.b, e.b) && Jt(this.c, e.c) && Jt(this.d, e.d) && Jt(this.e, e.e) && Jt(this.f, e.f);
}
flip(t, e) {
return this.clone().flipO(t, e);
}
flipO(t, e) {
return t === "x" ? this.scaleO(-1, 1, e, 0) : t === "y" ? this.scaleO(1, -1, 0, e) : this.scaleO(-1, -1, t, e || t);
}
init(t) {
const e = X.fromArray([
1,
0,
0,
1,
0,
0
]);
return t = t instanceof ht ? t.matrixify() : typeof t == "string" ? X.fromArray(t.split(Et).map(parseFloat)) : Array.isArray(t) ? X.fromArray(t) : typeof t == "object" && X.isMatrixLike(t) ? t : typeof t == "object" ? new X().transform(t) : arguments.length === 6 ? X.fromArray([].slice.call(arguments)) : e, this.a = t.a != null ? t.a : e.a, this.b = t.b != null ? t.b : e.b, this.c = t.c != null ? t.c : e.c, this.d = t.d != null ? t.d : e.d, this.e = t.e != null ? t.e : e.e, this.f = t.f != null ? t.f : e.f, this;
}
inverse() {
return this.clone().inverseO();
}
inverseO() {
const t = this.a, e = this.b, i = this.c, s = this.d, o = this.e, r = this.f, a = t * s - e * i;
if (!a) throw new Error("Cannot invert " + this);
const l = s / a, c = -e / a, h = -i / a, d = t / a, u = -(l * o + h * r), f = -(c * o + d * r);
return this.a = l, this.b = c, this.c = h, this.d = d, this.e = u, this.f = f, this;
}
lmultiply(t) {
return this.clone().lmultiplyO(t);
}
lmultiplyO(t) {
const e = this, i = t instanceof X ? t : new X(t);
return X.matrixMultiply(i, e, this);
}
multiply(t) {
return this.clone().multiplyO(t);
}
multiplyO(t) {
const e = this, i = t instanceof X ? t : new X(t);
return X.matrixMultiply(e, i, this);
}
rotate(t, e, i) {
return this.clone().rotateO(t, e, i);
}
rotateO(t, e = 0, i = 0) {
t = bn(t);
const s = Math.cos(t), o = Math.sin(t), { a: r, b: a, c: l, d: c, e: h, f: d } = this;
return this.a = r * s - a * o, this.b = a * s + r * o, this.c = l * s - c * o, this.d = c * s + l * o, this.e = h * s - d * o + i * o - e * s + e, this.f = d * s + h * o - e * o - i * s + i, this;
}
scale() {
return this.clone().scaleO(...arguments);
}
scaleO(t, e = t, i = 0, s = 0) {
arguments.length === 3 && (s = i, i = e, e = t);
const { a: o, b: r, c: a, d: l, e: c, f: h } = this;
return this.a = o * t, this.b = r * e, this.c = a * t, this.d = l * e, this.e = c * t - i * t + i, this.f = h * e - s * e + s, this;
}
shear(t, e, i) {
return this.clone().shearO(t, e, i);
}
shearO(t, e = 0, i = 0) {
const { a: s, b: o, c: r, d: a, e: l, f: c } = this;
return this.a = s + o * t, this.c = r + a * t, this.e = l + c * t - i * t, this;
}
skew() {
return this.clone().skewO(...arguments);
}
skewO(t, e = t, i = 0, s = 0) {
arguments.length === 3 && (s = i, i = e, e = t), t = bn(t), e = bn(e);
const o = Math.tan(t), r = Math.tan(e), { a, b: l, c, d: h, e: d, f: u } = this;
return this.a = a + l * o, this.b = l + a * r, this.c = c + h * o, this.d = h + c * r, this.e = d + u * o - s * o, this.f = u + d * r - i * r, this;
}
skewX(t, e, i) {
return this.skew(t, 0, e, i);
}
skewY(t, e, i) {
return this.skew(0, t, e, i);
}
toArray() {
return [
this.a,
this.b,
this.c,
this.d,
this.e,
this.f
];
}
toString() {
return "matrix(" + this.a + "," + this.b + "," + this.c + "," + this.d + "," + this.e + "," + this.f + ")";
}
transform(t) {
if (X.isMatrixLike(t)) return new X(t).multiplyO(this);
const e = X.formatTransforms(t), i = this, { x: s, y: o } = new Y(e.ox, e.oy).transform(i), r = new X().translateO(e.rx, e.ry).lmultiplyO(i).translateO(-s, -o).scaleO(e.scaleX, e.scaleY).skewO(e.skewX, e.skewY).shearO(e.shear).rotateO(e.theta).translateO(s, o);
if (isFinite(e.px) || isFinite(e.py)) {
const a = new Y(s, o).transform(r), l = isFinite(e.px) ? e.px - a.x : 0, c = isFinite(e.py) ? e.py - a.y : 0;
r.translateO(l, c);
}
return r.translateO(e.tx, e.ty), r;
}
translate(t, e) {
return this.clone().translateO(t, e);
}
translateO(t, e) {
return this.e += t || 0, this.f += e || 0, this;
}
valueOf() {
return {
a: this.a,
b: this.b,
c: this.c,
d: this.d,
e: this.e,
f: this.f
};
}
};
function vl() {
return new O(this.node.getCTM());
}
function xl() {
try {
if (typeof this.isRoot == "function" && !this.isRoot()) {
const n = this.rect(1, 1), t = n.node.getScreenCTM();
return n.remove(), new O(t);
}
return new O(this.node.getScreenCTM());
} catch {
return console.warn(`Cannot get CTM from SVG node ${this.node.nodeName}. Is the element rendered?`), new O();
}
}
D(O, "Matrix");
function St() {
if (!St.nodes || St.nodes.svg.node.ownerDocument !== L.document) {
const n = et().size(2, 0);
n.node.style.cssText = [
"opacity: 0",
"position: absolute",
"left: -100%",
"top: -100%",
"overflow: hidden"
].join(";"), n.attr("focusable", "false"), n.attr("aria-hidden", "true"), St.nodes = {
svg: n,
path: n.path().node
};
}
return St.nodes.svg.node.parentNode || St.nodes.svg.addTo(L.document.body || L.document.documentElement), St.nodes;
}
function go(n) {
return !n.width && !n.height && !n.x && !n.y;
}
function _l(n) {
return n === L.document || (L.document.documentElement.contains || function(t) {
for (; t.parentNode; ) t = t.parentNode;
return t === L.document;
}).call(L.document.documentElement, n);
}
var J = class Ve {
constructor(...t) {
this.init(...t);
}
addOffset() {
return this.x += L.window.pageXOffset, this.y += L.window.pageYOffset, new Ve(this);
}
init(t) {
return t = typeof t == "string" ? t.split(Et).map(parseFloat) : Array.isArray(t) ? t : typeof t == "object" ? [
t.left != null ? t.left : t.x,
t.top != null ? t.top : t.y,
t.width,
t.height
] : arguments.length === 4 ? [].slice.call(arguments) : [
0,
0,
0,
0
], this.x = t[0] || 0, this.y = t[1] || 0, this.width = this.w = t[2] || 0, this.height = this.h = t[3] || 0, this.x2 = this.x + this.w, this.y2 = this.y + this.h, this.cx = this.x + this.w / 2, this.cy = this.y + this.h / 2, this;
}
isNulled() {
return go(this);
}
merge(t) {
const e = Math.min(this.x, t.x), i = Math.min(this.y, t.y), s = Math.max(this.x + this.width, t.x + t.width) - e, o = Math.max(this.y + this.height, t.y + t.height) - i;
return new Ve(e, i, s, o);
}
toArray() {
return [
this.x,
this.y,
this.width,
this.height
];
}
toString() {
return this.x + " " + this.y + " " + this.width + " " + this.height;
}
transform(t) {
t instanceof O || (t = new O(t));
let e = 1 / 0, i = -1 / 0, s = 1 / 0, o = -1 / 0;
return [
new Y(this.x, this.y),
new Y(this.x2, this.y),
new Y(this.x, this.y2),
new Y(this.x2, this.y2)
].forEach(function(r) {
r = r.transform(t), e = Math.min(e, r.x), i = Math.max(i, r.x), s = Math.min(s, r.y), o = Math.max(o, r.y);
}), new Ve(e, s, i - e, o - s);
}
};
function yo(n, t, e) {
let i;
try {
if (i = t(n.node), go(i) && !_l(n.node)) throw new Error("Element not in the dom");
} catch {
i = e(n);
}
return i;
}
function Sl() {
const e = yo(this, (i) => i.getBBox(), (i) => {
try {
const s = i.clone().addTo(St().svg).show(), o = s.node.getBBox();
return s.remove(), o;
} catch (s) {
throw new Error(`Getting bbox of element "${i.node.nodeName}" is not possible: ${s.toString()}`);
}
});
return new J(e);
}
function Al(n) {
const i = yo(this, (o) => o.getBoundingClientRect(), (o) => {
throw new Error(`Getting rbox of element "${o.node.nodeName}" is not possible`);
}), s = new J(i);
return n ? s.transform(n.screenCTM().inverseO()) : s.addOffset();
}
function Cl(n, t) {
const e = this.bbox();
return n > e.x && t > e.y && n < e.x + e.width && t < e.y + e.height;
}
P({ viewbox: {
viewbox(n, t, e, i) {
return n == null ? new J(this.attr("viewBox")) : this.attr("viewBox", new J(n, t, e, i));
},
zoom(n, t) {
let { width: e, height: i } = this.attr(["width", "height"]);
if ((!e && !i || typeof e == "string" || typeof i == "string") && (e = this.node.clientWidth, i = this.node.clientHeight), !e || !i) throw new Error("Impossible to get absolute width and height. Please provide an absolute width and height attribute on the zooming element");
const s = this.viewbox(), o = e / s.width, r = i / s.height, a = Math.min(o, r);
if (n == null) return a;
let l = a / n;
l === 1 / 0 && (l = Number.MAX_SAFE_INTEGER / 100), t = t || new Y(e / 2 / o + s.x, i / 2 / r + s.y);
const c = new J(s).transform(new O({
scale: l,
origin: t
}));
return this.viewbox(c);
}
} });
D(J, "Box");
var Ct = class extends Array {
constructor(n = [], ...t) {
if (super(n, ...t), typeof n == "number") return this;
this.length = 0, this.push(...n);
}
};
I([Ct], {
each(n, ...t) {
return typeof n == "function" ? this.map((e, i, s) => n.call(e, e, i, s)) : this.map((e) => e[n](...t));
},
toArray() {
return Array.prototype.concat.apply([], this);
}
});
const ns = [
"toArray",
"constructor",
"each"
];
Ct.extend = function(n) {
n = n.reduce((t, e) => ((0, Wt.default)(ns).call(ns, e) || e[0] === "_" || (e in Array.prototype && (t["$" + e] = Array.prototype[e]), t[e] = function(...i) {
return this.each(e, ...i);
}), t), {}), I([Ct], n);
};
function Xn(n) {
let t = (n + "").trim();
const e = t.match(/^url\((.*)\)$/i);
if (e) {
t = e[1].trim();
const s = t[0];
if (s === '"' || s === "'") {
if (t[t.length - 1] !== s) return null;
t = t.slice(1, -1);
}
}
const i = t.match(Qa);
return i ? i[1].slice(1) : null;
}
function bo(n, t) {
const e = `#${L.window.CSS.escape(t)}`;
return n.nodeType === 1 && n.matches(e) ? n : n.querySelector(e);
}
function Ml(n, t) {
const e = Xn(t);
return e ? bo(n.getRootNode(), e) : null;
}
function Le(n, t, e = `[${t}]`) {
const i = n.getAttribute("id"), s = n.getRootNode();
if (!i || bo(s, i) !== n) return new Ct();
const o = [];
s.nodeType === 1 && s.matches(e) && Xn(s.getAttribute(t)) === i && o.push(nt(s));
for (const r of s.querySelectorAll(e)) Xn(r.getAttribute(t)) === i && o.push(nt(r));
return new Ct(o);
}
function El(n, t) {
return new Ct(Ci((t || L.document).querySelectorAll(n), function(e) {
return nt(e);
}));
}
function Tl(n) {
return El(n, this.node);
}
function kl(n) {
return nt(this.node.querySelector(n));
}
let Nl = 0;
const qn = /* @__PURE__ */ new WeakMap(), Vn = /* @__PURE__ */ new WeakMap(), Zn = () => /* @__PURE__ */ Object.create(null);
function Ni(n) {
const t = n.getEventHolder();
let e = qn.get(t);
return e || (e = Zn(), qn.set(t, e)), e;
}
function Ri(n) {
return n.getEventTarget();
}
function Rl(n) {
qn.delete(n.getEventHolder());
}
function At(n, t, e, i, s) {
const o = e.bind(i || n), r = s || !1, a = et(n), l = Ni(a), c = Ri(a);
t = Array.isArray(t) ? t : t.split(Et);
let h = Vn.get(e);
h || (h = ++Nl, Vn.set(e, h)), t.forEach(function(d) {
const u = d.split(".")[0], f = d.split(".")[1] || "*";
l[u] = l[u] || Zn(), l[u][f] = l[u][f] || Zn(), l[u][f][h] = l[u][f][h] || [], l[u][f][h].push({
listener: o,
options: r
}), c.addEventListener(u, o, r);
});
}
function V(n, t, e, i) {
const s = et(n), o = Ni(s), r = Ri(s);
typeof e == "function" && (e = Vn.get(e), !e) || (t = Array.isArray(t) ? t : (t || "").split(Et), t.forEach(function(a) {
const l = a && a.split(".")[0], c = a && a.split(".")[1];
let h, d;
if (e) {
if (o[l] && o[l][c || "*"]) {
const u = o[l][c || "*"][e];
if (!u) return;
u.forEach(function(f) {
r.removeEventListener(l, f.listener, f.options ?? i ?? !1);
}), delete o[l][c || "*"][e];
}
} else if (l && c) {
if (o[l] && o[l][c]) {
for (d in o[l][c]) V(r, [l, c].join("."), d);
delete o[l][c];
}
} else if (c)
for (a in o) for (h in o[a]) c === h && V(r, [a, c].join("."));
else if (l) {
if (o[l]) {
for (h in o[l]) V(r, [l, h].join("."));
delete o[l];
}
} else {
for (a in o) V(r, a);
Rl(s);
}
}));
}
function Ol(n, t, e, i) {
const s = Ri(n);
return t instanceof L.window.Event || (t = new L.window.CustomEvent(t, {
detail: e,
cancelable: !0,
...i
})), s.dispatchEvent(t), t;
}
var De = class extends Ei {
addEventListener() {
}
dispatch(n, t, e) {
return Ol(this, n, t, e);
}
dispatchEvent(n) {
const t = Ni(this)[n.type];
if (!t) return !0;
for (const e in t) for (const i in t[e]) t[e][i].forEach(function(s) {
s.listener(n);
});
return !n.defaultPrevented;
}
fire(n, t, e) {
return this.dispatch(n, t, e), this;
}
getEventHolder() {
return this;
}
getEventTarget() {
return this;
}
off(n, t, e) {
return V(this, n, t, e), this;
}
on(n, t, e, i) {
return At(this, n, t, e, i), this;
}
removeEventListener() {
}
};
D(De, "EventTarget");
function is() {
}
const me = {
duration: 400,
ease: ">",
delay: 0
}, Pl = {
"fill-opacity": 1,
"stroke-opacity": 1,
"stroke-width": 0,
"stroke-linejoin": "miter",
"stroke-linecap": "butt",
fill: "#000000",
stroke: "#000000",
opacity: 1,
x: 0,
y: 0,
cx: 0,
cy: 0,
width: 0,
height: 0,
r: 0,
rx: 0,
ry: 0,
offset: 0,
"stop-opacity": 1,
"stop-color": "#000000",
"text-anchor": "start"
};
var le = class extends Array {
constructor(...n) {
super(...n), this.init(...n);
}
clone() {
return new this.constructor(this);
}
init(n) {
return typeof n == "number" ? this : (this.length = 0, this.push(...this.parse(n)), this);
}
parse(n = []) {
return n instanceof Array ? n : n.trim().split(Et).map(parseFloat);
}
toArray() {
return Array.prototype.concat.apply([], this);
}
toSet() {
return new Set(this);
}
toString() {
return this.join(" ");
}
valueOf() {
const n = [];
return n.push(...this), n;
}
}, G = class ft {
constructor(...t) {
this.init(...t);
}
convert(t) {
return new ft(this.value, t);
}
divide(t) {
return t = new ft(t), new ft(this / t, this.unit || t.unit);
}
init(t, e) {
return e = Array.isArray(t) ? t[1] : e, t = Array.isArray(t) ? t[0] : t, this.value = 0, this.unit = e || "", typeof t == "number" ? this.value = isNaN(t) ? 0 : isFinite(t) ? t : t < 0 ? -34e37 : 34e37 : typeof t == "string" ? (e = t.match(po), e && (this.value = parseFloat(e[1]), e[5] === "%" ? this.value /= 100 : e[5] === "s" && (this.value *= 1e3), this.unit = e[5])) : t instanceof ft && (this.value = t.valueOf(), this.unit = t.unit), this;
}
minus(t) {
return t = new ft(t), new ft(this - t, this.unit || t.unit);
}
plus(t) {
return t = new ft(t), new ft(this + t, this.unit || t.unit);
}
times(t) {
return t = new ft(t), new ft(this * t, this.unit || t.unit);
}
toArray() {
return [this.value, this.unit];
}
toJSON() {
return this.toString();
}
toString() {
return (this.unit === "%" ? ~~(this.value * 1e8) / 1e6 : this.unit === "s" ? this.value / 1e3 : this.value) + this.unit;
}
valueOf() {
return this.value;
}
};
const Il = /* @__PURE__ */ new Set([
"fill",
"stroke",
"color",
"bgcolor",
"stop-color",
"flood-color",
"lighting-color"
]), wo = [];
function Ll(n) {
wo.push(n);
}
function Dl(n, t, e) {
if (n == null) {
n = {}, t = this.node.attributes;
for (const i of t) n[i.nodeName] = es.test(i.nodeValue) ? parseFloat(i.nodeValue) : i.nodeValue;
return n;
} else {
if (n instanceof Array) return n.reduce((i, s) => (i[s] = this.attr(s), i), {});
if (typeof n == "object" && n.constructor === Object) for (t in n) this.attr(t, n[t]);
else if (t === null) this.node.removeAttribute(n);
else {
if (t == null)
return t = this.node.getAttribute(n), t == null ? Pl[n] : es.test(t) ? parseFloat(t) : t;
t = wo.reduce((i, s) => s(n, i, this), t), typeof t == "number" ? t = new G(t) : Il.has(n) && bt.isColor(t) ? t = new bt(t) : t.constructor === Array && (t = new le(t)), n === "leading" ? this.leading && this.leading(t) : typeof e == "string" ? this.node.setAttributeNS(e, n, t.toString()) : this.node.setAttribute(n, t.toString()), this.rebuild && (n === "font-size" || n === "x") && this.rebuild();
}
}
return this;
}
var Dt = class vo extends De {
constructor(t, e) {
super(), this.node = t, this.type = t.nodeName, e && t !== e && this.attr(e);
}
add(t, e) {
return t = et(t), t.removeNamespace && this.node instanceof L.window.SVGElement && t.removeNamespace(), e == null ? this.node.appendChild(t.node) : t.node !== this.node.childNodes[e] && this.node.insertBefore(t.node, this.node.childNodes[e]), this;
}
addTo(t, e) {
return et(t).put(this, e);
}
children() {
return new Ct(Ci(this.node.children, function(t) {
return nt(t);
}));
}
clear() {
for (; this.node.hasChildNodes(); ) this.node.removeChild(this.node.lastChild);
return this;
}
clone(t = !0, e = !0) {
this.writeDataToDom();
let i = this.node.cloneNode(t);
return e && (i = fo(i)), new this.constructor(i);
}
each(t, e) {
const i = this.children();
let s, o;
for (s = 0, o = i.length; s < o; s++)
t.apply(i[s], [s, i]), e && i[s].each(t, e);
return this;
}
element(t, e) {
return this.put(new vo(Ae(t), e));
}
first() {
return nt(this.node.firstChild);
}
get(t) {
return nt(this.node.childNodes[t]);
}
getEventHolder() {
return this.node;
}
getEventTarget() {
return this.node;
}
has(t) {
return this.index(t) >= 0;
}
html(t, e) {
return this.xml(t, e, Ia);
}
id(t) {
return typeof t > "u" && !this.node.id && (this.node.id = Je(this.type)), this.attr("id", t);
}
index(t) {
return [].slice.call(this.node.childNodes).indexOf(t.node);
}
last() {
return nt(this.node.lastChild);
}
matches(t) {
const e = this.node, i = e.matches || e.matchesSelector || e.msMatchesSelector || e.mozMatchesSelector || e.webkitMatchesSelector || e.oMatchesSelector || null;
return i && i.call(e, t);
}
parent(t) {
let e = this;
if (!e.node.parentNode) return null;
if (e = nt(e.node.parentNode), !t) return e;
do
if (typeof t == "string" ? e.matches(t) : e instanceof t) return e;
while (e = nt(e.node.parentNode));
return e;
}
put(t, e) {
return t = et(t), this.add(t, e), t;
}
putIn(t, e) {
return et(t).add(this, e);
}
remove() {
return this.parent() && this.parent().removeElement(this), this;
}
removeElement(t) {
return this.node.removeChild(t.node), this;
}
replace(t) {
return t = et(t), this.node.parentNode && this.node.parentNode.replaceChild(t.node, this.node), t;
}
round(t = 2, e = null) {
const i = 10 ** t, s = this.attr(e);
for (const o in s) typeof s[o] == "number" && (s[o] = Math.round(s[o] * i) / i);
return this.attr(s), this;
}
svg(t, e) {
return this.xml(t, e, Mi);
}
toString() {
return this.id();
}
words(t) {
return this.node.textContent = t, this;
}
wrap(t) {
const e = this.parent();
if (!e) return this.addTo(t);
const i = e.index(this);
return e.put(t, i).put(this);
}
writeDataToDom() {
return this.each(function() {
this.writeDataToDom();
}), this;
}
xml(t, e, i) {
if (typeof t == "boolean" && (i = e, e = t, t = null), t == null || typeof t == "function") {
e = e ?? !0, this.writeDataToDom();
let a = this;
if (t != null) {
if (a = nt(a.node.cloneNode(!0)), e) {
const l = t(a);
if (a = l || a, l === !1) return "";
}
a.each(function() {
const l = t(this), c = l || this;
l === !1 ? this.remove() : l && this !== c && this.replace(c);
}, !0);
}
return e ? a.node.outerHTML : a.node.innerHTML;
}
e = e ?? !1;
const s = Ae("wrapper", i), o = L.document.createDocumentFragment();
s.innerHTML = t;
for (let a = s.children.length; a--; ) o.appendChild(s.firstElementChild);
const r = this.parent();
return e ? this.replace(o) && r : this.add(o);
}
};
I(Dt, {
attr: Dl,
find: Tl,
findOne: kl
});
D(Dt, "Dom");
var ht = class extends Dt {
constructor(n, t) {
super(n, t), this.dom = {}, this.node.instance = this, (n.hasAttribute("data-svgjs") || n.hasAttribute("svgjs:data")) && this.setData(JSON.parse(n.getAttribute("data-svgjs")) ?? JSON.parse(n.getAttribute("svgjs:data")) ?? {});
}
center(n, t) {
return this.cx(n).cy(t);
}
cx(n) {
return n == null ? this.x() + this.width() / 2 : this.x(n - this.width() / 2);
}
cy(n) {
return n == null ? this.y() + this.height() / 2 : this.y(n - this.height() / 2);
}
defs() {
const n = this.root();
return n && n.defs();
}
dmove(n, t) {
return this.dx(n).dy(t);
}
dx(n = 0) {
return this.x(new G(n).plus(this.x()));
}
dy(n = 0) {
return this.y(new G(n).plus(this.y()));
}
getEventHolder() {
return this;
}
height(n) {
return this.attr("height", n);
}
move(n, t) {
return this.x(n).y(t);
}
parents(n = this.root()) {
const t = typeof n == "string", e = this.root(), i = e && e.node;
t || (n = n && et(n).node);
const s = new Ct();
let o = this;
for (; (o = o.parent()) && o.node !== L.document && o.node.nodeName !== "#document-fragment" && (s.push(o), !(!t && o.node === n || t && o.matches(n))); )
if (i && o.node === i) return null;
return s;
}
reference(n) {
if (n = this.attr(n), !n) return null;
const t = Ml(this.node, n);
return t ? et(t) : null;
}
root() {
const n = this.parent(Da(Ti));
return n && n.root();
}
setData(n) {
return this.dom = n, this;
}
size(n, t) {
const e = Zt(this, n, t);
return this.width(new G(e.width)).height(new G(e.height));
}
width(n) {
return this.attr("width", n);
}
writeDataToDom(n) {
return Pa(this, this.dom, n), super.writeDataToDom();
}
x(n) {
return this.attr("x", n);
}
y(n) {
return this.attr("y", n);
}
};
I(ht, {
bbox: Sl,
rbox: Al,
inside: Cl,
point: wl,
ctm: vl,
screenCTM: xl
});
D(ht, "Element");
const ue = {
stroke: [
"color",
"width",
"opacity",
"linecap",
"linejoin",
"miterlimit",
"dasharray",
"dashoffset"
],
fill: [
"color",
"opacity",
"rule"
],
prefix: function(n, t) {
return t === "color" ? n : n + "-" + t;
}
};
["fill", "stroke"].forEach(function(n) {
const t = {};
let e;
t[n] = function(i) {
if (typeof i > "u") return this.attr(n);
if (typeof i == "string" || i instanceof bt || bt.isRgb(i) || i instanceof ht) this.attr(n, i);
else for (e = ue[n].length - 1; e >= 0; e--) i[ue[n][e]] != null && this.attr(ue.prefix(n, ue[n][e]), i[ue[n][e]]);
return this;
}, P(["Element", "Runner"], t);
});
P(["Element", "Runner"], {
matrix: function(n, t, e, i, s, o) {
return n == null ? new O(this) : this.attr("transform", new O(n, t, e, i, s, o));
},
rotate: function(n, t, e) {
return this.transform({
rotate: n,
ox: t,
oy: e
}, !0);
},
skew: function(n, t, e, i) {
return arguments.length === 1 || arguments.length === 3 ? this.transform({
skew: n,
ox: t,
oy: e
}, !0) : this.transform({
skew: [n, t],
ox: e,
oy: i
}, !0);
},
shear: function(n, t, e) {
return this.transform({
shear: n,
ox: t,
oy: e
}, !0);
},
scale: function(n, t, e, i) {
return arguments.length === 1 || arguments.length === 3 ? this.transform({
scale: n,
ox: t,
oy: e
}, !0) : this.transform({
scale: [n, t],
ox: e,
oy: i
}, !0);
},
translate: function(n, t) {
return this.transform({ translate: [n, t] }, !0);
},
relative: function(n, t) {
return this.transform({ relative: [n, t] }, !0);
},
flip: function(n = "both", t = "center") {
return "xybothtrue".indexOf(n) === -1 && (t = n, n = "both"), this.transform({
flip: n,
origin: t
}, !0);
},
opacity: function(n) {
return this.attr("opacity", n);
}
});
P("radius", { radius: function(n, t = n) {
return (this._element || this).type === "radialGradient" ? this.attr("r", new G(n)) : this.rx(n).ry(t);
} });
P("Path", {
length: function() {
return this.node.getTotalLength();
},
pointAt: function(n) {
return new Y(this.node.getPointAtLength(n));
}
});
P(["Element", "Runner"], { font: function(n, t) {
if (typeof n == "object") {
for (t in n) this.font(t, n[t]);
return this;
}
return n === "leading" ? this.leading(t) : n === "anchor" ? this.attr("text-anchor", t) : n === "size" || n === "family" || n === "weight" || n === "stretch" || n === "variant" || n === "style" ? this.attr("font-" + n, t) : this.attr(n, t);
} });
P("Element", [
"click",
"dblclick",
"mousedown",
"mouseup",
"mouseover",
"mouseout",
"mousemove",
"mouseenter",
"mouseleave",
"touchstart",
"touchmove",
"touchleave",
"touchend",
"touchcancel",
"contextmenu",
"wheel",
"pointerdown",
"pointermove",
"pointerup",
"pointerleave",
"pointercancel"
].reduce(function(n, t) {
const e = function(i) {
return i === null ? this.off(t) : this.on(t, i), this;
};
return n[t] = e, n;
}, {}));
function Gl() {
return this.attr("transform", null);
}
function zl() {
return (this.attr("transform") || "").split(Ja).slice(0, -1).map(function(n) {
const t = n.trim().split("(");
return [t[0].trim(), t[1].split(Et).map(function(e) {
return parseFloat(e);
})];
}).reverse().reduce(function(n, t) {
return t[0] === "matrix" ? n.lmultiply(O.fromArray(t[1])) : n[t[0]].apply(n, t[1]);
}, new O());
}
function Bl(n, t) {
if (this === n) return this;
if (Wn(this.node)) return this.addTo(n, t);
const e = this.screenCTM(), i = n.screenCTM().inverse();
return this.addTo(n, t).untransform().transform(i.multiply(e)), this;
}
function Fl(n) {
return this.toParent(this.root(), n);
}
function Hl(n, t) {
if (n == null || typeof n == "string") {
const i = new O(this).decompose();
return n == null ? i : i[n];
}
O.isMatrixLike(n) || (n = {
...n,
origin: jn(n, this)
});
const e = new O(t === !0 ? this : t || !1).transform(n);
return this.attr("transform", e);
}
P("Element", {
untransform: Gl,
matrixify: zl,
toParent: Bl,
toRoot: Fl,
transform: Hl
});
var dt = class xo extends ht {
flatten() {
return this.each(function() {
if (this instanceof xo) return this.flatten().ungroup();
}), this;
}
ungroup(t = this.parent(), e = t.index(this)) {
return e = e === -1 ? t.children().length : e, this.each(function(i, s) {
return s[s.length - i - 1].toParent(t, e);
}), this.remove();
}
};
D(dt, "Container");
var Oi = class extends dt {
constructor(n, t = n) {
super($("defs", n), t);
}
flatten() {
return this;
}
ungroup() {
return this;
}
};
D(Oi, "Defs");
var at = class extends ht {
};
D(at, "Shape");
var $l = /* @__PURE__ */ he({
cx: () => Ao,
cy: () => Co,
height: () => Eo,
rx: () => Pi,
ry: () => Ii,
width: () => Mo,
x: () => _o,
y: () => So
});
function Pi(n) {
return this.attr("rx", n);
}
function Ii(n) {
return this.attr("ry", n);
}
function _o(n) {
return n == null ? this.cx() - this.rx() : this.cx(n + this.rx());
}
function So(n) {
return n == null ? this.cy() - this.ry() : this.cy(n + this.ry());
}
function Ao(n) {
return this.attr("cx", n);
}
function Co(n) {
return this.attr("cy", n);
}
function Mo(n) {
return n == null ? this.rx() * 2 : this.rx(new G(n).divide(2));
}
function Eo(n) {
return n == null ? this.ry() * 2 : this.ry(new G(n).divide(2));
}
var Ge = class extends at {
constructor(n, t = n) {
super($("ellipse", n), t);
}
size(n, t) {
const e = Zt(this, n, t);
return this.rx(new G(e.width).divide(2)).ry(new G(e.height).divide(2));
}
};
I(Ge, $l);
P("Container", { ellipse: H(function(n = 0, t = n) {
return this.put(new Ge()).size(n, t).move(0, 0);
}) });
D(Ge, "Ellipse");
var To = class extends Dt {
constructor(n = L.document.createDocumentFragment()) {
super(n);
}
xml(n, t, e) {
if (typeof n == "boolean" && (e = t, t = n, n = null), n == null || typeof n == "function") {
const i = new Dt(Ae("wrapper", e));
return i.add(this.node.cloneNode(!0)), i.xml(!1, e);
}
return super.xml(n, !1, e);
}
};
D(To, "Fragment");
var Ul = /* @__PURE__ */ he({
from: () => ko,
to: () => No
});
function ko(n, t) {
return (this._element || this).type === "radialGradient" ? this.attr({
fx: new G(n),
fy: new G(t)
}) : this.attr({
x1: new G(n),
y1: new G(t)
});
}
function No(n, t) {
return (this._element || this).type === "radialGradient" ? this.attr({
cx: new G(n),
cy: new G(t)
}) : this.attr({
x2: new G(n),
y2: new G(t)
});
}
var ze = class extends dt {
constructor(n, t) {
super($(n + "Gradient", typeof n == "string" ? null : n), t);
}
attr(n, t, e) {
return n === "transform" && (n = "gradientTransform"), super.attr(n, t, e);
}
bbox() {
return new J();
}
targets() {
return Le(this.node, "fill");
}
toString() {
return this.url();
}
update(n) {
return this.clear(), typeof n == "function" && n.call(this, this), this;
}
url() {
return "url(#" + this.id() + ")";
}
};
I(ze, Ul);
P({
Container: { gradient(...n) {
return this.defs().gradient(...n);
} },
Defs: { gradient: H(function(n, t) {
return this.put(new ze(n)).update(t);
}) }
});
D(ze, "Gradient");
var Ce = class extends dt {
constructor(n, t = n) {
super($("pattern", n), t);
}
attr(n, t, e) {
return n === "transform" && (n = "patternTransform"), super.attr(n, t, e);
}
bbox() {
return new J();
}
targets() {
return Le(this.node, "fill");
}
toString() {
return this.url();
}
update(n) {
return this.clear(), typeof n == "function" && n.call(this, this), this;
}
url() {
return "url(#" + this.id() + ")";
}
};
P({
Container: { pattern(...n) {
return this.defs().pattern(...n);
} },
Defs: { pattern: H(function(n, t, e) {
return this.put(new Ce()).update(e).attr({
x: 0,
y: 0,
width: n,
height: t,
patternUnits: "userSpaceOnUse"
});
}) }
});
D(Ce, "Pattern");
var un = class extends at {
constructor(t, e = t) {
super($("image", t), e);
}
load(t, e) {
if (!t) return this;
const i = new L.window.Image();
return At(i, "load", function(s) {
const o = this.parent(Ce);
this.width() === 0 && this.height() === 0 && this.size(i.width, i.height), o instanceof Ce && o.width() === 0 && o.height() === 0 && o.size(this.width(), this.height()), typeof e == "function" && e.call(this, s);
}, this), At(i, "load error", function() {
V(i);
}), this.attr("href", i.src = t, Ie);
}
};
Ll(function(n, t, e) {
return (n === "fill" || n === "stroke") && el.test(t) && (t = e.root().defs().image(t)), t instanceof un && (t = e.root().defs().pattern(0, 0, (i) => {
i.add(t);
})), t;
});
P({ Container: { image: H(function(n, t) {
return this.put(new un()).size(0, 0).load(n, t);
}) } });
D(un, "Image");
var Gt = class extends le {
bbox() {
let n = -1 / 0, t = -1 / 0, e = 1 / 0, i = 1 / 0;
return this.forEach(function(s) {
n = Math.max(s[0], n), t = Math.max(s[1], t), e = Math.min(s[0], e), i = Math.min(s[1], i);
}), new J(e, i, n - e, t - i);
}
move(n, t) {
const e = this.bbox();
if (n -= e.x, t -= e.y, !isNaN(n) && !isNaN(t)) for (let i = this.length - 1; i >= 0; i--) this[i] = [this[i][0] + n, this[i][1] + t];
return this;
}
parse(n = [0, 0]) {
const t = [];
n instanceof Array ? n = Array.prototype.concat.apply([], n) : n = n.trim().split(Et).map(parseFloat), n.length % 2 !== 0 && n.pop();
for (let e = 0, i = n.length; e < i; e = e + 2) t.push([n[e], n[e + 1]]);
return t;
}
size(n, t) {
let e;
const i = this.bbox();
for (e = this.length - 1; e >= 0; e--)
i.width && (this[e][0] = (this[e][0] - i.x) * n / i.width + i.x), i.height && (this[e][1] = (this[e][1] - i.y) * t / i.height + i.y);
return this;
}
toLine() {
return {
x1: this[0][0],
y1: this[0][1],
x2: this[1][0],
y2: this[1][1]
};
}
toString() {
const n = [];
for (let t = 0, e = this.length; t < e; t++) n.push(this[t].join(","));
return n.join(" ");
}
transform(n) {
return this.clone().transformO(n);
}
transformO(n) {
O.isMatrixLike(n) || (n = new O(n));
for (let t = this.length; t--; ) {
const [e, i] = this[t];
this[t][0] = n.a * e + n.c * i + n.e, this[t][1] = n.b * e + n.d * i + n.f;
}
return this;
}
}, Li = /* @__PURE__ */ he({
MorphArray: () => Yl,
height: () => ql,
width: () => Xl,
x: () => jl,
y: () => Wl
});
const Yl = Gt;
function jl(n) {
return n == null ? this.bbox().x : this.move(n, this.bbox().y);
}
function Wl(n) {
return n == null ? this.bbox().y : this.move(this.bbox().x, n);
}
function Xl(n) {
const t = this.bbox();
return n == null ? t.width : this.size(n, t.height);
}
function ql(n) {
const t = this.bbox();
return n == null ? t.height : this.size(t.width, n);
}
var Me = class extends at {
constructor(n, t = n) {
super($("line", n), t);
}
array() {
return new Gt([[this.attr("x1"), this.attr("y1")], [this.attr("x2"), this.attr("y2")]]);
}
move(n, t) {
return this.attr(this.array().move(n, t).toLine());
}
plot(n, t, e, i) {
return n == null ? this.array() : (typeof t < "u" ? n = {
x1: n,
y1: t,
x2: e,
y2: i
} : n = new Gt(n).toLine(), this.attr(n));
}
size(n, t) {
const e = Zt(this, n, t);
return this.attr(this.array().size(e.width, e.height).toLine());
}
};
I(Me, Li);
P({ Container: { line: H(function(...n) {
return Me.prototype.plot.apply(this.put(new Me()), n[0] != null ? n : [
0,
0,
0,
0
]);
}) } });
D(Me, "Line");
var tn = class extends dt {
constructor(n, t = n) {
super($("marker", n), t);
}
height(n) {
return this.attr("markerHeight", n);
}
orient(n) {
return this.attr("orient", n);
}
ref(n, t) {
return this.attr("refX", n).attr("refY", t);
}
toString() {
return "url(#" + this.id() + ")";
}
update(n) {
return this.clear(), typeof n == "function" && n.call(this, this), this;
}
width(n) {
return this.attr("markerWidth", n);
}
};
P({
Container: { marker(...n) {
return this.defs().marker(...n);
} },
Defs: { marker: H(function(n, t, e) {
return this.put(new tn()).size(n, t).ref(n / 2, t / 2).viewbox(0, 0, n, t).attr("orient", "auto").update(e);
}) },
marker: { marker(n, t, e, i) {
let s = ["marker"];
return n !== "all" && s.push(n), s = s.join("-"), n = arguments[1] instanceof tn ? arguments[1] : this.defs().marker(t, e, i), this.attr(s, n);
} }
});
D(tn, "Marker");
function oe(n, t) {
return function(e) {
return e == null ? this[n] : (this[n] = e, t && t.call(this), this);
};
}
const Vl = {
"-": function(n) {
return n;
},
"<>": function(n) {
return -Math.cos(n * Math.PI) / 2 + 0.5;
},
">": function(n) {
return Math.sin(n * Math.PI / 2);
},
"<": function(n) {
return -Math.cos(n * Math.PI / 2) + 1;
},
bezier: function(n, t, e, i) {
return function(s) {
return s < 0 ? n > 0 ? t / n * s : e > 0 ? i / e * s : 0 : s > 1 ? e < 1 ? (1 - i) / (1 - e) * s + (i - e) / (1 - e) : n < 1 ? (1 - t) / (1 - n) * s + (t - n) / (1 - n) : 1 : 3 * s * (1 - s) ** 2 * t + 3 * s ** 2 * (1 - s) * i + s ** 3;
};
},
steps: function(n, t = "end") {
t = t.split("-").reverse()[0];
let e = n;
return t === "none" ? --e : t === "both" && ++e, (i, s = !1) => {
let o = Math.floor(i * n);
const r = i * o % 1 === 0;
return (t === "start" || t === "both") && ++o, s && r && --o, i >= 0 && o < 0 && (o = 0), i <= 1 && o > e && (o = e), o / e;
};
}
};
var Di = class {
done() {
return !1;
}
}, Kn = class extends Di {
constructor(n = me.ease) {
super(), this.ease = Vl[n] || n;
}
step(n, t, e) {
return typeof n != "number" ? e < 1 ? n : t : n + (t - n) * this.ease(e);
}
}, en = class extends Di {
constructor(n) {
super(), this.stepper = n;
}
done(n) {
return n.done;
}
step(n, t, e, i) {
return this.stepper(n, t, e, i);
}
};
function ss() {
const n = (this._duration || 500) / 1e3, t = this._overshoot || 0, e = 1e-10, i = Math.PI, s = Math.log(t / 100 + e), o = -s / Math.sqrt(i * i + s * s), r = 3.9 / (o * n);
this.d = 2 * o * r, this.k = r * r;
}
var Zl = class extends en {
constructor(n = 500, t = 0) {
super(), this.duration(n).overshoot(t);
}
step(n, t, e, i) {
if (typeof n == "string") return n;
if (i.done = e === 1 / 0, e === 1 / 0) return t;
if (e === 0) return n;
e > 100 && (e = 16), e /= 1e3;
const s = i.velocity || 0, o = -this.d * s - this.k * (n - t), r = n + s * e + o * e * e / 2;
return i.velocity = s + o * e, i.done = Math.abs(t - r) + Math.abs(s) < 2e-3, i.done ? t : r;
}
};
I(Zl, {
duration: oe("_duration", ss),
overshoot: oe("_overshoot", ss)
});
var Kl = class extends en {
constructor(n = 0.1, t = 0.01, e = 0, i = 1e3) {
super(), this.p(n).i(t).d(e).windup(i);
}
step(n, t, e, i) {
if (typeof n == "string") return n;
if (i.done = e === 1 / 0, e === 1 / 0) return t;
if (e === 0) return n;
const s = t - n;
let o = (i.integral || 0) + s * e;
const r = (s - (i.error || 0)) / e, a = this._windup;
return a !== !1 && (o = Math.max(-a, Math.min(o, a))), i.error = s, i.integral = o, i.done = Math.abs(s) < 1e-3, i.done ? t : n + (this.P * s + this.I * o + this.D * r);
}
};
I(Kl, {
windup: oe("_windup"),
p: oe("P"),
i: oe("I"),
d: oe("D")
});
const Ql = {
M: 2,
L: 2,
H: 1,
V: 1,
C: 6,
S: 4,
Q: 4,
T: 2,
A: 7,
Z: 0
}, Qn = {
M: function(n, t, e) {
return t.x = e.x = n[0], t.y = e.y = n[1], [
"M",
t.x,
t.y
];
},
L: function(n, t) {
return t.x = n[0], t.y = n[1], [
"L",
n[0],
n[1]
];
},
H: function(n, t) {
return t.x = n[0], ["H", n[0]];
},
V: function(n, t) {
return t.y = n[0], ["V", n[0]];
},
C: function(n, t) {
return t.x = n[4], t.y = n[5], [
"C",
n[0],
n[1],
n[2],
n[3],
n[4],
n[5]
];
},
S: function(n, t) {
return t.x = n[2], t.y = n[3], [
"S",
n[0],
n[1],
n[2],
n[3]
];
},
Q: function(n, t) {
return t.x = n[2], t.y = n[3], [
"Q",
n[0],
n[1],
n[2],
n[3]
];
},
T: function(n, t) {
return t.x = n[0], t.y = n[1], [
"T",
n[0],
n[1]
];
},
Z: function(n, t, e) {
return t.x = e.x, t.y = e.y, ["Z"];
},
A: function(n, t) {
return t.x = n[5], t.y = n[6], [
"A",
n[0],
n[1],
n[2],
n[3],
n[4],
n[5],
n[6]
];
}
}, _n = "mlhvqtcsaz".split("");
for (let n = 0, t = _n.length; n < t; ++n) Qn[_n[n]] = /* @__PURE__ */ function(e) {
return function(i, s, o) {
if (e === "H") i[0] = i[0] + s.x;
else if (e === "V") i[0] = i[0] + s.y;
else if (e === "A")
i[5] = i[5] + s.x, i[6] = i[6] + s.y;
else for (let r = 0, a = i.length; r < a; ++r) i[r] = i[r] + (r % 2 ? s.y : s.x);
return Qn[e](i, s, o);
};
}(_n[n].toUpperCase());
function Jl(n) {
return Qn[n.segment[0]](n.segment.slice(1), n.p, n.p0);
}
function Jn(n) {
return n.segment.length && n.segment.length - 1 === Ql[n.segment[0].toUpperCase()];
}
function tc(n, t) {
n.inNumber && jt(n, !1);
const e = ki.test(t);
if (e) n.segment = [t];
else {
const i = n.lastCommand, s = i.toLowerCase();
n.segment = [s === "m" ? i === s ? "l" : "L" : i];
}
return n.inSegment = !0, n.lastCommand = n.segment[0], e;
}
function jt(n, t) {
if (!n.inNumber) throw new Error("Parser Error");
n.number && n.segment.push(parseFloat(n.number)), n.inNumber = t, n.number = "", n.pointSeen = !1, n.hasExponent = !1, Jn(n) && ti(n);
}
function ti(n) {
n.inSegment = !1, n.absolute && (n.segment = Jl(n)), n.segments.push(n.segment);
}
function ec(n) {
if (!n.segment.length) return !1;
const t = n.segment[0].toUpperCase() === "A", e = n.segment.length;
return t && (e === 4 || e === 5);
}
function nc(n) {
return n.lastToken.toUpperCase() === "E";
}
const ic = /* @__PURE__ */ new Set([
" ",
",",
"	",
`
`,
"\r",
"\f"
]);
function sc(n, t = !0) {
let e = 0, i = "";
const s = {
segment: [],
inNumber: !1,
number: "",
lastToken: "",
inSegment: !1,
segments: [],
pointSeen: !1,
hasExponent: !1,
absolute: t,
p0: new Y(),
p: new Y()
};
for (; s.lastToken = i, i = n.charAt(e++); )
if (!(!s.inSegment && tc(s, i))) {
if (i === ".") {
if (s.pointSeen || s.hasExponent) {
jt(s, !1), --e;
continue;
}
s.inNumber = !0, s.pointSeen = !0, s.number += i;
continue;
}
if (!isNaN(parseInt(i))) {
if (s.number === "0" || ec(s)) {
s.inNumber = !0, s.number = i, jt(s, !0);
continue;
}
s.inNumber = !0, s.number += i;
continue;
}
if (ic.has(i)) {
s.inNumber && jt(s, !1);
continue;
}
if (i === "-" || i === "+") {
if (s.inNumber && !nc(s)) {
jt(s, !1), --e;
continue;
}
s.number += i, s.inNumber = !0;
continue;
}
if (i.toUpperCase() === "E") {
s.number += i, s.hasExponent = !0;
continue;
}
if (ki.test(i)) {
if (s.inNumber) jt(s, !1);
else if (Jn(s)) ti(s);
else throw new Error("parser Error");
--e;
}
}
return s.inNumber && jt(s, !1), s.inSegment && Jn(s) && ti(s), s.segments;
}
function oc(n) {
let t = "";
for (let e = 0, i = n.length; e < i; e++)
t += n[e][0], n[e][1] != null && (t += n[e][1], n[e][2] != null && (t += " ", t += n[e][2], n[e][3] != null && (t += " ", t += n[e][3], t += " ", t += n[e][4], n[e][5] != null && (t += " ", t += n[e][5], t += " ", t += n[e][6], n[e][7] != null && (t += " ", t += n[e][7])))));
return t + " ";
}
var zt = class extends le {
bbox() {
return St().path.setAttribute("d", this.toString()), new J(St.nodes.path.getBBox());
}
move(n, t) {
const e = this.bbox();
if (n -= e.x, t -= e.y, !isNaN(n) && !isNaN(t)) for (let i, s = this.length - 1; s >= 0; s--)
i = this[s][0], i === "M" || i === "L" || i === "T" ? (this[s][1] += n, this[s][2] += t) : i === "H" ? this[s][1] += n : i === "V" ? this[s][1] += t : i === "C" || i === "S" || i === "Q" ? (this[s][1] += n, this[s][2] += t, this[s][3] += n, this[s][4] += t, i === "C" && (this[s][5] += n, this[s][6] += t)) : i === "A" && (this[s][6] += n, this[s][7] += t);
return this;
}
parse(n = "M0 0") {
return Array.isArray(n) && (n = Array.prototype.concat.apply([], n).toString()), sc(n);
}
size(n, t) {
const e = this.bbox();
let i, s;
for (e.width = e.width === 0 ? 1 : e.width, e.height = e.height === 0 ? 1 : e.height, i = this.length - 1; i >= 0; i--)
s = this[i][0], s === "M" || s === "L" || s === "T" ? (this[i][1] = (this[i][1] - e.x) * n / e.width + e.x, this[i][2] = (this[i][2] - e.y) * t / e.height + e.y) : s === "H" ? this[i][1] = (this[i][1] - e.x) * n / e.width + e.x : s === "V" ? this[i][1] = (this[i][1] - e.y) * t / e.height + e.y : s === "C" || s === "S" || s === "Q" ? (this[i][1] = (this[i][1] - e.x) * n / e.width + e.x, this[i][2] = (this[i][2] - e.y) * t / e.height + e.y, this[i][3] = (this[i][3] - e.x) * n / e.width + e.x, this[i][4] = (this[i][4] - e.y) * t / e.height + e.y, s === "C" && (this[i][5] = (this[i][5] - e.x) * n / e.width + e.x, this[i][6] = (this[i][6] - e.y) * t / e.height + e.y)) : s === "A" && (this[i][1] = this[i][1] * n / e.width, this[i][2] = this[i][2] * t / e.height, this[i][6] = (this[i][6] - e.x) * n / e.width + e.x, this[i][7] = (this[i][7] - e.y) * t / e.height + e.y);
return this;
}
toString() {
return oc(this);
}
};
const Ro = (n) => {
const t = typeof n;
return t === "number" ? G : t === "string" ? bt.isColor(n) ? bt : Et.test(n) ? ki.test(n) ? zt : le : po.test(n) ? G : ei : Gi.indexOf(n.constructor) > -1 ? n.constructor : Array.isArray(n) ? le : t === "object" ? Ee : ei;
};
var Pt = class {
constructor(n) {
this._stepper = n || new Kn("-"), this._from = null, this._to = null, this._type = null, this._context = null, this._morphObj = null;
}
at(n) {
return this._morphObj.morph(this._from, this._to, n, this._stepper, this._context);
}
done() {
return this._context.map(this._stepper.done).reduce(function(n, t) {
return n && t;
}, !0);
}
from(n) {
return n == null ? this._from : (this._from = this._set(n), this);
}
stepper(n) {
return n == null ? this._stepper : (this._stepper = n, this);
}
to(n) {
return n == null ? this._to : (this._to = this._set(n), this);
}
type(n) {
return n == null ? this._type : (this._type = n, this);
}
_set(n) {
this._type || this.type(Ro(n));
let t = new this._type(n);
return this._type === bt && (t = this._to ? t[this._to[4]]() : this._from ? t[this._from[4]]() : t), this._type === Ee && (t = this._to ? t.align(this._to) : this._from ? t.align(this._from) : t), t = t.toConsumable(), this._morphObj = this._morphObj || new this._type(), this._context = this._context || Array.apply(null, Array(t.length)).map(Object).map(function(e) {
return e.done = !0, e;
}), t;
}
}, ei = class {
constructor(...n) {
this.init(...n);
}
init(n) {
return n = Array.isArray(n) ? n[0] : n, this.value = n, this;
}
toArray() {
return [this.value];
}
valueOf() {
return this.value;
}
}, ve = class Oo {
constructor(...t) {
this.init(...t);
}
init(t) {
return Array.isArray(t) && (t = {
scaleX: t[0],
scaleY: t[1],
shear: t[2],
rotate: t[3],
translateX: t[4],
translateY: t[5],
originX: t[6],
originY: t[7]
}), Object.assign(this, Oo.defaults, t), this;
}
toArray() {
const t = this;
return [
t.scaleX,
t.scaleY,
t.shear,
t.rotate,
t.translateX,
t.translateY,
t.originX,
t.originY
];
}
};
ve.defaults = {
scaleX: 1,
scaleY: 1,
shear: 0,
rotate: 0,
translateX: 0,
translateY: 0,
originX: 0,
originY: 0
};
const rc = (n, t) => n[0] < t[0] ? -1 : n[0] > t[0] ? 1 : 0;
var Ee = class {
constructor(...n) {
this.init(...n);
}
align(n) {
const t = this.values;
for (let e = 0, i = t.length; e < i; ++e) {
if (t[e + 1] === n[e + 1]) {
if (t[e + 1] === bt && n[e + 7] !== t[e + 7]) {
const r = n[e + 7], a = new bt(this.values.splice(e + 3, 5))[r]().toArray();
this.values.splice(e + 3, 0, ...a);
}
e += t[e + 2] + 2;
continue;
}
if (!n[e + 1]) return this;
const s = new n[e + 1]().toArray(), o = t[e + 2] + 3;
t.splice(e, o, n[e], n[e + 1], n[e + 2], ...s), e += t[e + 2] + 2;
}
return this;
}
init(n) {
if (this.values = [], Array.isArray(n)) {
this.values = n.slice();
return;
}
n = n || {};
const t = [];
for (const e in n) {
const i = Ro(n[e]), s = new i(n[e]).toArray();
t.push([
e,
i,
s.length,
...s
]);
}
return t.sort(rc), this.values = t.reduce((e, i) => e.concat(i), []), this;
}
toArray() {
return this.values;
}
valueOf() {
const n = {}, t = this.values;
for (; t.length; ) {
const e = t.shift(), i = t.shift(), s = t.shift();
n[e] = new i(t.splice(0, s));
}
return n;
}
};
const Gi = [
ei,
ve,
Ee
];
function ac(n = []) {
Gi.push(...[].concat(n));
}
function lc() {
I(Gi, {
to(n) {
return new Pt().type(this.constructor).from(this.toArray()).to(n);
},
fromArray(n) {
return this.init(n), this;
},
toConsumable() {
return this.toArray();
},
morph(n, t, e, i, s) {
const o = function(r, a) {
return i.step(r, t[a], e, s[a], s);
};
return this.fromArray(n.map(o));
}
});
}
var de = class extends at {
constructor(n, t = n) {
super($("path", n), t);
}
array() {
return this._array || (this._array = new zt(this.attr("d")));
}
clear() {
return delete this._array, this;
}
height(n) {
return n == null ? this.bbox().height : this.size(this.bbox().width, n);
}
move(n, t) {
return this.attr("d", this.array().move(n, t));
}
plot(n) {
return n == null ? this.array() : this.clear().attr("d", typeof n == "string" ? n : this._array = new zt(n));
}
size(n, t) {
const e = Zt(this, n, t);
return this.attr("d", this.array().size(e.width, e.height));
}
width(n) {
return n == null ? this.bbox().width : this.size(n, this.bbox().height);
}
x(n) {
return n == null ? this.bbox().x : this.move(n, this.bbox().y);
}
y(n) {
return n == null ? this.bbox().y : this.move(this.bbox().x, n);
}
};
de.prototype.MorphArray = zt;
P({ Container: { path: H(function(n) {
return this.put(new de()).plot(n || new zt());
}) } });
D(de, "Path");
var Po = /* @__PURE__ */ he({
array: () => cc,
clear: () => hc,
move: () => dc,
plot: () => uc,
size: () => fc
});
function cc() {
return this._array || (this._array = new Gt(this.attr("points")));
}
function hc() {
return delete this._array, this;
}
function dc(n, t) {
return this.attr("points", this.array().move(n, t));
}
function uc(n) {
return n == null ? this.array() : this.clear().attr("points", typeof n == "string" ? n : this._array = new Gt(n));
}
function fc(n, t) {
const e = Zt(this, n, t);
return this.attr("points", this.array().size(e.width, e.height));
}
var Be = class extends at {
constructor(n, t = n) {
super($("polygon", n), t);
}
};
P({ Container: { polygon: H(function(n) {
return this.put(new Be()).plot(n || new Gt());
}) } });
I(Be, Li);
I(Be, Po);
D(Be, "Polygon");
var Fe = class extends at {
constructor(n, t = n) {
super($("polyline", n), t);
}
};
P({ Container: { polyline: H(function(n) {
return this.put(new Fe()).plot(n || new Gt());
}) } });
I(Fe, Li);
I(Fe, Po);
D(Fe, "Polyline");
var He = class extends at {
constructor(n, t = n) {
super($("rect", n), t);
}
};
I(He, {
rx: Pi,
ry: Ii
});
P({ Container: { rect: H(function(n, t) {
return this.put(new He()).size(n, t);
}) } });
D(He, "Rect");
var Sn = class {
constructor() {
this._first = null, this._last = null;
}
first() {
return this._first && this._first.value;
}
last() {
return this._last && this._last.value;
}
push(n) {
const t = typeof n.next < "u" ? n : {
value: n,
next: null,
prev: null
};
return this._last ? (t.prev = this._last, this._last.next = t, this._last = t) : (this._last = t, this._first = t), t;
}
remove(n) {
n.prev && (n.prev.next = n.next), n.next && (n.next.prev = n.prev), n === this._last && (this._last = n.prev), n === this._first && (this._first = n.next), n.prev = null, n.next = null;
}
shift() {
const n = this._first;
return n ? (this._first = n.next, this._first && (this._first.prev = null), this._last = this._first ? this._last : null, n.value) : null;
}
};
const z = {
nextDraw: null,
frames: new Sn(),
timeouts: new Sn(),
immediates: new Sn(),
timer: () => L.window.performance || L.window.Date,
frame(n) {
const t = z.frames.push({ run: n });
return z.nextDraw === null && (z.nextDraw = L.window.requestAnimationFrame(z._draw)), t;
},
timeout(n, t) {
t = t || 0;
const e = z.timer().now() + t, i = z.timeouts.push({
run: n,
time: e
});
return z.nextDraw === null && (z.nextDraw = L.window.requestAnimationFrame(z._draw)), i;
},
immediate(n) {
const t = z.immediates.push(n);
return z.nextDraw === null && (z.nextDraw = L.window.requestAnimationFrame(z._draw)), t;
},
cancelFrame(n) {
n != null && z.frames.remove(n);
},
clearTimeout(n) {
n != null && z.timeouts.remove(n);
},
cancelImmediate(n) {
n != null && z.immediates.remove(n);
},
_draw(n) {
try {
let t = null;
const e = z.timeouts.last();
for (; (t = z.timeouts.shift()) && (n >= t.time ? t.run() : z.timeouts.push(t), t !== e); )
;
let i = null;
const s = z.frames.last();
for (; i !== s && (i = z.frames.shift()); ) i.run(n);
let o = null;
for (; o = z.immediates.shift(); ) o();
} finally {
const t = z.timeouts.first() || z.frames.first() || z.immediates.first();
z.nextDraw = t ? L.window.requestAnimationFrame(z._draw) : null;
}
}
}, pc = function(n) {
const t = n.start, e = n.runner.duration();
return {
start: t,
duration: e,
end: t + e,
runner: n.runner
};
}, mc = function() {
const n = L.window;
return (n.performance || n.Date).now();
};
var Io = class extends De {
constructor(n = mc) {
super(), this._timeSource = n, this.terminate();
}
active() {
return !!this._nextFrame;
}
finish() {
this._finishing = !0;
try {
this.time(this.getEndTimeOfTimeline() + 1);
} finally {
this._finishing = !1;
}
return this.pause();
}
getEndTime() {
const n = this.getLastRunnerInfo(), t = n ? n.runner.duration() : 0;
return (n ? n.start : this._time) + t;
}
getEndTimeOfTimeline() {
const n = this._runners.map((t) => t.start + t.runner.duration());
return Math.max(0, ...n);
}
getLastRunnerInfo() {
return this.getRunnerInfoById(this._lastRunnerId);
}
getRunnerInfoById(n) {
return this._runners[this._runnerIds.indexOf(n)] || null;
}
pause() {
return this._paused = !0, this._continue();
}
persist(n) {
return n == null ? this._persist : (this._persist = n, this);
}
play() {
return this._paused = !1, this.updateTime()._continue();
}
reverse(n) {
const t = this.speed();
if (n == null) return this.speed(-t);
const e = Math.abs(t);
return this.speed(n ? -e : e);
}
schedule(n, t, e) {
if (n == null) return this._runners.map(pc);
let i = 0;
const s = this.getEndTime();
if (t = t || 0, e == null || e === "last" || e === "after") i = s;
else if (e === "absolute" || e === "start")
i = t, t = 0;
else if (e === "now") i = this._time;
else if (e === "relative") {
const a = this.getRunnerInfoById(n.id);
a && (i = a.start + t, t = 0);
} else if (e === "with-last") {
const a = this.getLastRunnerInfo();
i = a ? a.start : this._time;
} else throw new Error('Invalid value for the "when" parameter');
n.unschedule(), n.timeline(this), n._retired = !1;
const o = n.persist(), r = {
persist: o === null ? this._persist : o,
start: i + t,
runner: n
};
return this._lastRunnerId = n.id, n._runnerInfo = r, this._runners.push(r), this._runners.sort((a, l) => a.start - l.start), this._runnerIds = this._runners.map((a) => a.runner.id), this.updateTime()._continue(), this;
}
seek(n) {
return this.time(this._time + n);
}
source(n) {
return n == null ? this._timeSource : (this._timeSource = n, this);
}
speed(n) {
return n == null ? this._speed : (this._speed = n, this);
}
stop() {
return this.time(0), this.pause();
}
time(n) {
return n == null ? this._time : (this._time = n, this._continue(!0));
}
unschedule(n) {
const t = this._runnerIds.indexOf(n.id);
return t < 0 ? this : (this._runners.splice(t, 1), this._runnerIds.splice(t, 1), n.timeline(null), n._runnerInfo = null, n._retired = !0, this);
}
updateTime() {
return this.active() || (this._lastSourceTime = this._timeSource()), this;
}
_continue(n = !1) {
return z.cancelFrame(this._nextFrame), this._nextFrame = null, n ? this._stepImmediate() : this._paused ? this : (this._nextFrame = z.frame(this._step), this);
}
_stepFn(n = !1) {
const t = this._generation, e = this._timeSource();
let i = e - this._lastSourceTime;
n && (i = 0);
const s = this._speed * i + (this._time - this._lastStepTime);
this._lastSourceTime = e, n || (this._time += s, this._time = this._time < 0 ? 0 : this._time), this._lastStepTime = this._time, this.fire("time", this._time);
const o = this._runners.slice();
for (let a = o.length; a--; ) {
const l = o[a];
if (l.runner._runnerInfo !== l) continue;
const c = l.runner;
this._time - l.start < 0 && c.reset(!0);
}
let r = !1;
for (const a of this._runners.slice()) {
if (a.runner._runnerInfo !== a) continue;
const l = a.runner;
let c = s;
const h = this._time - a.start;
if (h < 0) {
r = !0;
continue;
} else if (h === 0) {
l.reset(), r = !0;
continue;
} else h < c && (c = h);
if (!l.active()) continue;
const d = (this._finishing && l._isDeclarative ? l.finish() : l.step(c)).done;
l._runnerInfo === a && (d ? a.persist !== !0 && l.duration() - l.time() + this._time + a.persist <= this._time && l.unschedule() : r = !0);
}
return t !== this._generation ? this : (r || (r = this._runners.some(({ start: a, runner: l }) => a >= this._time || l.active() && !l.done)), r && !(this._speed < 0 && this._time === 0) || this._runnerIds.length && this._speed < 0 && this._time > 0 ? this._continue() : (this.pause(), this.fire("finished")), this);
}
terminate() {
z.cancelFrame(this._nextFrame), this._generation = (this._generation || 0) + 1, this._startTime = 0, this._speed = 1, this._persist = 0;
for (const { runner: n } of this._runners || [])
n._retired = !0, n._runnerInfo = null;
this._nextFrame = null, this._paused = !0, this._finishing = !1, this._runners = [], this._runnerIds = [], this._lastRunnerId = -1, this._time = 0, this._lastSourceTime = 0, this._lastStepTime = 0, this._step = this._stepFn.bind(this, !1), this._stepImmediate = this._stepFn.bind(this, !0);
}
};
P({ Element: { timeline: function(n) {
return n == null ? (this._timeline = this._timeline || new Io(), this._timeline) : (this._timeline = n, this);
} } });
var Mt = class Ze extends De {
constructor(t) {
super(), this.id = Ze.id++, t = t ?? me.duration, t = typeof t == "function" ? new en(t) : t, this._element = null, this._timeline = null, this._runnerInfo = null, this.done = !1, this._queue = [], this._duration = typeof t == "number" && t, this._isDeclarative = t instanceof en, this._stepper = this._isDeclarative ? t : new Kn(), this._history = {}, this.enabled = !0, this._time = 0, this._lastTime = 0, this._reseted = !0, this.transforms = new O(), this._isAbsoluteTransform = !1, this._hasTransform = !1, this._transformInitialised = !1, this._transformActive = !1, this._retired = !1, this._reverse = !1, this._swing = !1, this._wait = 0, this._times = 1, this._persist = this._isDeclarative ? !0 : null;
}
static sanitise(t, e, i) {
let s = 1, o = !1, r = 0;
return t = t ?? me.duration, e = e ?? me.delay, i = i || "last", typeof t == "object" && !(t instanceof Di) && (e = t.delay ?? e, i = t.when ?? i, o = t.swing || o, s = t.times ?? s, r = t.wait ?? r, t = t.duration ?? me.duration), {
duration: t,
delay: e,
swing: o,
times: s,
wait: r,
when: i
};
}
active(t) {
return t == null ? this.enabled : (this.enabled = t, this);
}
addTransform(t) {
return this.transforms.lmultiplyO(t), this._transformInitialised = !0, this._transformActive = !0, this;
}
after(t) {
return this.on("finished", t);
}
animate(t, e, i) {
const s = Ze.sanitise(t, e, i), o = new Ze(s.duration);
return this._timeline && o.timeline(this._timeline), this._element && o.element(this._element), o.loop(s).schedule(s.delay, s.when);
}
clearTransform() {
return this.transforms = new O(), this;
}
delay(t) {
return this.animate(0, t);
}
duration() {
return this._times * (this._wait + this._duration) - this._wait;
}
during(t) {
return this.queue(null, t);
}
ease(t) {
return this._stepper = new Kn(t), this;
}
element(t) {
return t == null ? this._element : (this._element = t, t._prepareRunner(), this);
}
finish() {
if (!this._isDeclarative) return this.time(this.duration());
const t = this._time;
return this.step(1 / 0), this._time = t, this;
}
loop(t, e, i) {
return typeof t == "object" && (e = t.swing, i = t.wait, t = t.times), this._times = t || 1 / 0, this._swing = e || !1, this._wait = i || 0, this._times === !0 && (this._times = 1 / 0), this;
}
loops(t) {
const e = this._duration + this._wait;
if (t == null) {
const r = Math.floor(this._time / e), a = (this._time - r * e) / this._duration;
return Math.min(r + a, this._times);
}
const i = Math.floor(t), s = t % 1, o = e * i + this._duration * s;
return this.time(o);
}
persist(t) {
return t == null ? this._persist : (this._persist = t, this);
}
position(t) {
const e = this._time, i = this._duration, s = this._wait, o = this._times, r = this._swing, a = this._reverse;
let l;
if (t == null) {
const d = function(f) {
const p = r * Math.floor(f % (2 * (s + i)) / (s + i)), m = p && !a || !p && a, g = Math.pow(-1, m) * (f % (s + i)) / i + m;
return Math.max(Math.min(g, 1), 0);
}, u = o * (s + i) - s;
return l = e <= 0 ? Math.round(d(1e-5)) : e < u ? d(e) : Math.round(d(u - 1e-5)), l;
}
const c = Math.floor(this.loops()), h = r && c % 2 === 0;
return l = c + (h && !a || a && h ? t : 1 - t), this.loops(l);
}
progress(t) {
return t == null ? Math.min(1, this._time / this.duration()) : this.time(t * this.duration());
}
queue(t, e, i, s) {
return this._isDeclarative && (this.done = !1), this._queue.push({
initialiser: t || is,
runner: e || is,
retarget: i,
isTransform: s,
initialised: !1,
finished: !1
}), this.timeline() && this.timeline()._continue(), this;
}
reset(t = !1) {
if (this._reseted) {
const e = !t && this._hasTransform && this.position() !== 0;
return e && !this._transformInitialised ? (this.step(0), this._reseted = !0, this) : (e !== this._transformActive && (this._transformActive = e, this._element && this._element._addRunner(this)), this);
}
return this._reseted || (this.time(0), this._reseted = !0), t && this._transformActive && (this._transformActive = !1, this._element && this._element._addRunner(this)), this;
}
reverse(t) {
return this._reverse = t ?? !this._reverse, this;
}
schedule(t, e, i) {
if (t instanceof Io || (i = e, e = t, t = this.timeline()), !t) throw Error("Runner cannot be scheduled without timeline");
return t.schedule(this, e, i), this;
}
step(t) {
if (!this.enabled) return this;
const e = this.done;
t = t ?? 16, this._time += t;
const i = this.position(), s = this._lastPosition !== i && this._time >= 0;
this._lastPosition = i;
const o = this.duration(), r = this._lastTime <= 0 && this._time > 0;
this._lastTime = this._time, r && this.fire("start", this);
const a = this._isDeclarative;
this.done = !a && this._time >= o, this._reseted = !1;
const l = this._hasTransform && (this._time > 0 || i !== 0);
this._transformActive = l;
let c = !1;
return (s || a) && (this._initialise(s), this.transforms = new O(), c = this._run(a ? t : i), this._transformActive = l, this.fire("step", this)), this.done = this.done || c && a, this.done && !e && this.fire("finished", this), this;
}
time(t) {
if (t == null) return this._time;
const e = t - this._time;
return this.step(e), this;
}
timeline(t) {
return typeof t > "u" ? this._timeline : (this._timeline = t, this);
}
unschedule() {
const t = this.timeline();
return t && t.unschedule(this), this;
}
_initialise(t) {
if (!(!t && !this._isDeclarative))
for (let e = 0, i = this._queue.length; e < i; ++e) {
const s = this._queue[e], o = this._isDeclarative || !s.initialised && t;
t = !s.finished, o && t && (s.initialiser.call(this), s.initialised = !0);
}
}
_rememberMorpher(t, e) {
if (this._history[t] = {
morpher: e,
caller: this._queue[this._queue.length - 1]
}, this._isDeclarative) {
const i = this.timeline();
i && i.play();
}
}
_run(t) {
let e = !0;
for (let i = 0, s = this._queue.length; i < s; ++i) {
const o = this._queue[i];
if (this._isDeclarative && o.finished && !o.isTransform) continue;
const r = o.runner.call(this, t);
o.finished = o.finished || r === !0, e = e && o.finished;
}
return e;
}
_tryRetarget(t, e, i) {
if (this._history[t]) {
if (!this._history[t].caller.initialised) {
const o = this._queue.indexOf(this._history[t].caller);
return this._queue.splice(o, 1), !1;
}
this._history[t].caller.retarget ? this._history[t].caller.retarget.call(this, e, i) : this._history[t].morpher.to(e), this._history[t].caller.finished = !1, this._isDeclarative && (this.done = !1);
const s = this.timeline();
return s && s.play(), !0;
}
return !1;
}
};
Mt.id = 0;
var ni = class {
constructor(n = new O(), t = -1, e = !0, i = !1) {
this.transforms = n, this.id = t, this.done = e, this._isAbsoluteTransform = i, this._transformActive = !0, this._retired = !0;
}
};
I([Mt, ni], { mergeWith(n) {
return new ni(this._isAbsoluteTransform ? this.transforms : n.transforms.lmultiply(this.transforms), n.id, !0, n._isAbsoluteTransform || this._isAbsoluteTransform);
} });
const Lo = (n, t) => n.lmultiplyO(t), Do = (n) => n.transforms, gc = (n) => n._transformActive;
function Go(n) {
const t = n.filter(gc);
let e = 0;
for (let i = 0; i < t.length; ++i) t[i]._isAbsoluteTransform && (e = i);
return t.slice(e);
}
function yc() {
const n = Go(this._transformationRunners.runners).map(Do).reduce(Lo, new O());
this.transform(n), this._transformationRunners.merge(), this._transformationRunners.length() === 1 && (this._frameId = null);
}
var bc = class {
constructor() {
this.runners = [];
}
add(n) {
var t;
if (!(0, Wt.default)(t = this.runners).call(t, n))
return this.runners.push(n), this;
}
edit(n, t) {
const e = this.runners.findIndex((i) => i.id === n);
return e >= 0 && this.runners.splice(e, 1, t), this;
}
getByID(n) {
return this.runners.find((t) => t.id === n);
}
length() {
return this.runners.length;
}
merge() {
let n = null;
for (let t = 0; t < this.runners.length; ++t) {
const e = this.runners[t];
if (n && e.done && n.done && e._retired && n._retired) {
this.remove(e.id);
const i = e.mergeWith(n);
this.edit(n.id, i), n = i, --t;
} else n = e;
}
return this;
}
remove(n) {
const t = this.runners.findIndex((e) => e.id === n);
return t >= 0 && this.runners.splice(t, 1), this;
}
};
P({ Element: {
animate(n, t, e) {
const i = Mt.sanitise(n, t, e), s = this.timeline();
return new Mt(i.duration).loop(i).element(this).timeline(s.play()).schedule(i.delay, i.when);
},
delay(n, t) {
return this.animate(0, n, t);
},
_currentTransform(n) {
const t = this._transformationRunners.runners, e = t.indexOf(n);
return Go(t.slice(0, e + 1)).map(Do).reduce(Lo, new O());
},
_addRunner(n) {
this._transformationRunners.length() === 1 && this._transformationRunners.runners[0].id === -1 && (this._transformationRunners.runners[0].transforms = new O(this)), this._transformationRunners.add(n), z.cancelImmediate(this._frameId), this._frameId = z.immediate(yc.bind(this));
},
_prepareRunner() {
this._frameId == null && (this._transformationRunners = new bc().add(new ni(new O(this))));
}
} });
const wc = (n, t) => n.filter((e) => !(0, Wt.default)(t).call(t, e));
I(Mt, {
attr(n, t) {
return this.styleAttr("attr", n, t);
},
css(n, t) {
return this.styleAttr("css", n, t);
},
styleAttr(n, t, e) {
if (typeof t == "string") return this.styleAttr(n, { [t]: e });
const i = t, s = this._history[n];
if (s && !s.caller.initialised && s.caller.retarget)
return s.caller.retarget.call(this, i), this;
if (this._tryRetarget(n, i)) return this;
let o = new Pt(this._stepper).to(i), r = Object.keys(i);
return this.queue(function() {
o = o.from(this.element()[n](r));
}, function(a) {
return this.element()[n](o.at(a).valueOf()), o.done();
}, function(a) {
const l = wc(Object.keys(a), r);
if (l.length && o.from() != null) {
const h = this.element()[n](l), d = new Ee(o.from()).valueOf();
Object.assign(d, h), o.from(d);
}
const c = new Ee(o.to()).valueOf();
Object.assign(c, a), o.to(c), r = Object.keys(c);
}), this._rememberMorpher(n, o), this;
},
zoom(n, t) {
if (this._tryRetarget("zoom", n, t)) return this;
let e = new Pt(this._stepper).to(new G(n));
return this.queue(function() {
e = e.from(this.element().zoom());
}, function(i) {
return this.element().zoom(e.at(i), t), e.done();
}, function(i, s) {
t = s, e.to(i);
}), this._rememberMorpher("zoom", e), this;
},
transform(n, t, e) {
if (t = n.relative || t, this._hasTransform = !0, this._isAbsoluteTransform = this._isAbsoluteTransform || !t, this._isDeclarative && !t && this._tryRetarget("transform", n)) return this;
const i = O.isMatrixLike(n);
e = n.affine != null ? n.affine : e ?? !i;
const s = new Pt(this._stepper).type(e ? ve : O), o = e ? new Pt(this._stepper).type(O) : s;
let r, a, l, c, h;
function d() {
a = a || this.element(), r = r || jn(n, a), h = new O(t ? void 0 : a), a._addRunner(this);
}
function u(p) {
t || this.clearTransform();
const { x: m, y: g } = new Y(r).transform(a._currentTransform(this)), b = {
...n,
origin: [m, g]
};
b.relative === !0 && delete b.relative;
let y = new O(b), w = this._isDeclarative && l ? l : h, v = s;
if (e) {
const S = y.decompose(m, g), E = w.decompose(m, g);
if (!new ve(S).toArray().concat(new ve(E).toArray()).every(Number.isFinite)) v = o;
else {
y = S, w = E;
const _ = y.rotate, A = w.rotate, C = [
_ - 360,
_,
_ + 360
], M = C.map((B) => Math.abs(B - A)), N = Math.min(...M), R = M.indexOf(N);
y.rotate = C[R];
}
}
t && v === s && (i || (y.rotate = n.rotate || 0), this._isDeclarative && c && (w.rotate = c)), v.from(w), v.to(y);
const x = v.at(p);
return c = x.rotate, l = new O(x), this.addTransform(l), a._addRunner(this), v.done();
}
function f(p) {
r = jn(p, a), n = { ...p };
}
return this.queue(d, u, f, !0), this._isDeclarative && this._rememberMorpher("transform", s), this;
},
x(n) {
return this._queueNumber("x", n);
},
y(n) {
return this._queueNumber("y", n);
},
ax(n) {
return this._queueNumber("ax", n);
},
ay(n) {
return this._queueNumber("ay", n);
},
dx(n = 0) {
return this._queueNumberDelta("x", n);
},
dy(n = 0) {
return this._queueNumberDelta("y", n);
},
dmove(n, t) {
return this.dx(n).dy(t);
},
_queueNumberDelta(n, t) {
if (t = new G(t), this._tryRetarget(n, t)) return this;
const e = new Pt(this._stepper).to(t);
let i = null;
return this.queue(function() {
i = this.element()[n](), e.from(i), e.to(i + t);
}, function(s) {
return this.element()[n](e.at(s)), e.done();
}, function(s) {
e.to(i + new G(s));
}), this._rememberMorpher(n, e), this;
},
_queueObject(n, t) {
if (this._tryRetarget(n, t)) return this;
const e = new Pt(this._stepper).to(t);
return this.queue(function() {
e.from(this.element()[n]());
}, function(i) {
return this.element()[n](e.at(i)), e.done();
}), this._rememberMorpher(n, e), this;
},
_queueNumber(n, t) {
return this._queueObject(n, new G(t));
},
cx(n) {
return this._queueNumber("cx", n);
},
cy(n) {
return this._queueNumber("cy", n);
},
move(n, t) {
return this.x(n).y(t);
},
amove(n, t) {
return this.ax(n).ay(t);
},
center(n, t) {
return this.cx(n).cy(t);
},
size(n, t) {
const e = Zt(this._element, n, t);
return this.width(e.width).height(e.height);
},
width(n) {
return this._queueNumber("width", n);
},
height(n) {
return this._queueNumber("height", n);
},
plot(n, t, e, i) {
if (arguments.length === 4) return this.plot([
n,
t,
e,
i
]);
if (this._tryRetarget("plot", n)) return this;
const s = new Pt(this._stepper).type(this._element.MorphArray).to(n);
return this.queue(function() {
s.from(this._element.array());
}, function(o) {
return this._element.plot(s.at(o)), s.done();
}), this._rememberMorpher("plot", s), this;
},
leading(n) {
return this._queueNumber("leading", n);
},
viewbox(n, t, e, i) {
return this._queueObject("viewbox", new J(n, t, e, i));
},
update(n) {
return typeof n != "object" ? this.update({
offset: arguments[0],
color: arguments[1],
opacity: arguments[2]
}) : (n.opacity != null && this.attr("stop-opacity", n.opacity), n.color != null && this.attr("stop-color", n.color), n.offset != null && this.attr("offset", n.offset), this);
}
});
I(Mt, {
rx: Pi,
ry: Ii,
from: ko,
to: No
});
D(Mt, "Runner");
var fn = class extends dt {
constructor(n, t = n) {
super($("svg", n), t), this.namespace();
}
defs() {
return this.isRoot() ? nt(this.node.querySelector("defs")) || this.put(new Oi()) : this.root().defs();
}
isRoot() {
return !this.node.parentNode || !(this.node.parentNode instanceof L.window.SVGElement) && this.node.parentNode.nodeName !== "#document-fragment";
}
namespace() {
return this.isRoot() ? this.attr({
xmlns: Mi,
version: "1.1"
}).attr("xmlns:xlink", Ie, wn) : this.root().namespace();
}
removeNamespace() {
return this.attr({
xmlns: null,
version: null
}).attr("xmlns:xlink", null, wn).attr("xmlns:svgjs", null, wn);
}
root() {
return this.isRoot() ? this : super.root();
}
};
P({ Container: { nested: H(function() {
return this.put(new fn());
}) } });
D(fn, "Svg", !0);
var zi = class extends dt {
constructor(n, t = n) {
super($("symbol", n), t);
}
};
P({ Container: { symbol: H(function() {
return this.put(new zi());
}) } });
D(zi, "Symbol");
var zo = /* @__PURE__ */ he({
amove: () => Nc,
ax: () => Tc,
ay: () => kc,
build: () => Rc,
center: () => Ec,
cx: () => Cc,
cy: () => Mc,
length: () => xc,
move: () => Ac,
plain: () => vc,
x: () => _c,
y: () => Sc
});
function vc(n) {
return this._build === !1 && this.clear(), this.node.appendChild(L.document.createTextNode(n)), this;
}
function xc() {
return this.node.getComputedTextLength();
}
function _c(n, t = this.bbox()) {
return n == null ? t.x : this.attr("x", this.attr("x") + n - t.x);
}
function Sc(n, t = this.bbox()) {
return n == null ? t.y : this.attr("y", this.attr("y") + n - t.y);
}
function Ac(n, t, e = this.bbox()) {
return this.x(n, e).y(t, e);
}
function Cc(n, t = this.bbox()) {
return n == null ? t.cx : this.attr("x", this.attr("x") + n - t.cx);
}
function Mc(n, t = this.bbox()) {
return n == null ? t.cy : this.attr("y", this.attr("y") + n - t.cy);
}
function Ec(n, t, e = this.bbox()) {
return this.cx(n, e).cy(t, e);
}
function Tc(n) {
return this.attr("x", n);
}
function kc(n) {
return this.attr("y", n);
}
function Nc(n, t) {
return this.ax(n).ay(t);
}
function Rc(n) {
return this._build = !!n, this;
}
var gt = class extends at {
constructor(n, t = n) {
super($("text", n), t), this.dom.leading = this.dom.leading ?? new G(1.3), this._rebuild = !0, this._build = !1;
}
leading(n) {
return n == null ? this.dom.leading : (this.dom.leading = new G(n), this.rebuild());
}
rebuild(n) {
if (typeof n == "boolean" && (this._rebuild = n), this._rebuild) {
const t = this;
let e = 0;
const i = this.dom.leading;
this.each(function(s) {
if (Wn(this.node)) return;
const o = L.window.getComputedStyle(this.node).getPropertyValue("font-size"), r = i * new G(o);
this.dom.newLined && (this.attr("x", t.attr("x")), this.text() === `
` ? e += r : (this.attr("dy", s ? r + e : 0), e = 0));
}), this.fire("rebuild");
}
return this;
}
setData(n) {
return this.dom = n, this.dom.leading = new G(n.leading || 1.3), this;
}
writeDataToDom() {
return super.writeDataToDom({ leading: 1.3 });
}
text(n) {
if (n === void 0) {
const t = this.node.childNodes;
let e = 0;
n = "";
for (let i = 0, s = t.length; i < s; ++i) {
if (t[i].nodeName === "textPath" || Wn(t[i])) {
i === 0 && (e = i + 1);
continue;
}
i !== e && t[i].nodeType !== 3 && nt(t[i]).dom.newLined === !0 && (n += `
`), n += t[i].textContent;
}
return n;
}
if (this.clear().build(!0), typeof n == "function") n.call(this, this);
else {
n = (n + "").split(`
`);
for (let t = 0, e = n.length; t < e; t++) this.newLine(n[t]);
}
return this.build(!1).rebuild();
}
};
I(gt, zo);
P({ Container: {
text: H(function(n = "") {
return this.put(new gt()).text(n);
}),
plain: H(function(n = "") {
return this.put(new gt()).plain(n);
})
} });
D(gt, "Text");
var pn = class extends at {
constructor(n, t = n) {
super($("tspan", n), t), this._build = !1;
}
dx(n) {
return this.attr("dx", n);
}
dy(n) {
return this.attr("dy", n);
}
newLine() {
this.dom.newLined = !0;
const n = this.parent();
if (!(n instanceof gt)) return this;
const t = n.index(this), e = L.window.getComputedStyle(this.node).getPropertyValue("font-size"), i = n.dom.leading * new G(e);
return this.dy(t ? i : 0).attr("x", n.x());
}
text(n) {
return n == null ? this.node.textContent + (this.dom.newLined ? `
` : "") : (typeof n == "function" ? (this.clear().build(!0), n.call(this, this), this.build(!1)) : this.plain(n), this);
}
};
I(pn, zo);
P({
Tspan: { tspan: H(function(n = "") {
const t = new pn();
return this._build || this.clear(), this.put(t).text(n);
}) },
Text: { newLine: function(n = "") {
return this.tspan(n).newLine();
} }
});
D(pn, "Tspan");
var mn = class extends at {
constructor(n, t = n) {
super($("circle", n), t);
}
radius(n) {
return this.attr("r", n);
}
rx(n) {
return this.attr("r", n);
}
ry(n) {
return this.rx(n);
}
size(n) {
return this.radius(new G(n).divide(2));
}
};
I(mn, {
x: _o,
y: So,
cx: Ao,
cy: Co,
width: Mo,
height: Eo
});
P({ Container: { circle: H(function(n = 0) {
return this.put(new mn()).size(n).move(0, 0);
}) } });
D(mn, "Circle");
var ii = class extends dt {
constructor(n, t = n) {
super($("clipPath", n), t);
}
remove() {
return this.targets().forEach(function(n) {
n.unclip();
}), super.remove();
}
targets() {
return Le(this.node, "clip-path");
}
};
P({
Container: { clip: H(function() {
return this.defs().put(new ii());
}) },
Element: {
clipper() {
return this.reference("clip-path");
},
clipWith(n) {
const t = n instanceof ii ? n : this.parent().clip().add(n);
return this.attr("clip-path", "url(#" + t.id() + ")");
},
unclip() {
return this.attr("clip-path", null);
}
}
});
D(ii, "ClipPath");
var Bo = class extends ht {
constructor(n, t = n) {
super($("foreignObject", n), t);
}
};
P({ Container: { foreignObject: H(function(n, t) {
return this.put(new Bo()).size(n, t);
}) } });
D(Bo, "ForeignObject");
var Fo = /* @__PURE__ */ he({
dmove: () => Oc,
dx: () => Pc,
dy: () => Ic,
height: () => Lc,
move: () => Dc,
size: () => Gc,
width: () => zc,
x: () => Bc,
y: () => Fc
});
function Oc(n, t) {
return this.children().forEach((e) => {
let i;
try {
i = e.node instanceof La().SVGSVGElement ? new J(e.attr([
"x",
"y",
"width",
"height"
])) : e.bbox();
} catch {
return;
}
const s = new O(e), o = s.translate(n, t).transform(s.inverse()), r = new Y(i.x, i.y).transform(o);
e.dmove(r.x - i.x, r.y - i.y);
}), this;
}
function Pc(n) {
return this.dmove(n, 0);
}
function Ic(n) {
return this.dmove(0, n);
}
function Lc(n, t = this.bbox()) {
return n == null ? t.height : this.size(t.width, n, t);
}
function Dc(n = 0, t = 0, e = this.bbox()) {
const i = n - e.x, s = t - e.y;
return this.dmove(i, s);
}
function Gc(n, t, e = this.bbox()) {
const i = Zt(this, n, t, e), s = i.width / e.width, o = i.height / e.height;
return this.children().forEach((r) => {
const a = new Y(e).transform(new O(r).inverse());
r.scale(s, o, a.x, a.y);
}), this;
}
function zc(n, t = this.bbox()) {
return n == null ? t.width : this.size(n, t.height, t);
}
function Bc(n, t = this.bbox()) {
return n == null ? t.x : this.move(n, t.y, t);
}
function Fc(n, t = this.bbox()) {
return n == null ? t.y : this.move(t.x, n, t);
}
var gn = class extends dt {
constructor(n, t = n) {
super($("g", n), t);
}
};
I(gn, Fo);
P({ Container: { group: H(function() {
return this.put(new gn());
}) } });
D(gn, "G");
var nn = class extends dt {
constructor(n, t = n) {
super($("a", n), t);
}
target(n) {
return this.attr("target", n);
}
to(n) {
return this.attr("href", n, Ie);
}
};
I(nn, Fo);
P({
Container: { link: H(function(n) {
return this.put(new nn()).to(n);
}) },
Element: {
unlink() {
const n = this.linker();
if (!n) return this;
const t = n.parent();
if (!t) return this.remove();
const e = t.index(n);
return t.add(this, e), n.remove(), this;
},
linkTo(n) {
let t = this.linker();
return t || (t = new nn(), this.wrap(t)), typeof n == "function" ? n.call(t, t) : t.to(n), this;
},
linker() {
const n = this.parent();
return n && n.node.nodeName.toLowerCase() === "a" ? n : null;
}
}
});
D(nn, "A");
var si = class extends dt {
constructor(n, t = n) {
super($("mask", n), t);
}
remove() {
return this.targets().forEach(function(n) {
n.unmask();
}), super.remove();
}
targets() {
return Le(this.node, "mask");
}
};
P({
Container: { mask: H(function() {
return this.defs().put(new si());
}) },
Element: {
masker() {
return this.reference("mask");
},
maskWith(n) {
const t = n instanceof si ? n : this.parent().mask().add(n);
return this.attr("mask", "url(#" + t.id() + ")");
},
unmask() {
return this.attr("mask", null);
}
}
});
D(si, "Mask");
var Ho = class extends ht {
constructor(n, t = n) {
super($("stop", n), t);
}
update(n) {
return (typeof n == "number" || n instanceof G) && (n = {
offset: arguments[0],
color: arguments[1],
opacity: arguments[2]
}), n.opacity != null && this.attr("stop-opacity", n.opacity), n.color != null && this.attr("stop-color", n.color), n.offset != null && this.attr("offset", new G(n.offset)), this;
}
};
P({ Gradient: { stop: function(n, t, e) {
return this.put(new Ho()).update(n, t, e);
} } });
D(Ho, "Stop");
function Hc(n, t) {
if (!n) return "";
if (!t) return n;
let e = n + "{";
for (const i in t) e += ho(i) + ":" + t[i] + ";";
return e += "}", e;
}
var oi = class extends ht {
constructor(n, t = n) {
super($("style", n), t);
}
addText(n = "") {
return this.node.textContent += n, this;
}
font(n, t, e = {}) {
return this.rule("@font-face", {
fontFamily: n,
src: t,
...e
});
}
rule(n, t) {
return this.addText(Hc(n, t));
}
};
P("Dom", {
style(n, t) {
return this.put(new oi()).rule(n, t);
},
fontface(n, t, e) {
return this.put(new oi()).font(n, t, e);
}
});
D(oi, "Style");
var Bi = class extends gt {
constructor(n, t = n) {
super($("textPath", n), t);
}
array() {
const n = this.track();
return n ? n.array() : null;
}
plot(n) {
const t = this.track();
let e = null;
return t && (e = t.plot(n)), n == null ? e : this;
}
track() {
return this.reference("href");
}
};
P({
Container: { textPath: H(function(n, t) {
return n instanceof gt || (n = this.text(n)), n.path(t);
}) },
Text: {
path: H(function(n, t = !0) {
const e = new Bi();
n instanceof de || (n = this.defs().path(n)), e.attr("href", "#" + n, Ie);
let i;
if (t) for (; i = this.node.firstChild; ) e.node.appendChild(i);
return this.put(e);
}),
textPath() {
return this.findOne("textPath");
}
},
Path: {
text: H(function(n) {
return n instanceof gt || (n = new gt().addTo(this.parent()).text(n)), n.path(this);
}),
targets() {
return Le(this.node, "href", "textPath");
}
}
});
Bi.prototype.MorphArray = zt;
D(Bi, "TextPath");
var $o = class extends at {
constructor(n, t = n) {
super($("use", n), t);
}
use(n, t) {
return this.attr("href", (t || "") + "#" + n, Ie);
}
};
P({ Container: { use: H(function(n, t) {
return this.put(new $o()).use(n, t);
}) } });
D($o, "Use");
const Uo = et;
I([
fn,
zi,
un,
Ce,
tn
], ot("viewbox"));
I([
Me,
Fe,
Be,
de
], ot("marker"));
I(gt, ot("Text"));
I(de, ot("Path"));
I(Oi, ot("Defs"));
I([gt, pn], ot("Tspan"));
I([
He,
Ge,
ze,
Mt
], ot("radius"));
I(De, ot("EventTarget"));
I(Dt, ot("Dom"));
I(ht, ot("Element"));
I(at, ot("Shape"));
I([dt, To], ot("Container"));
I(ze, ot("Gradient"));
I(Mt, ot("Runner"));
Ct.extend(Ur());
ac([
G,
bt,
J,
O,
le,
Gt,
zt,
Y
]);
lc();
var os = (n) => (n.changedTouches && (n = n.changedTouches[0]), {
x: n.clientX,
y: n.clientY
}), $c = class {
constructor(n) {
n.remember("_draggable", this), this.el = n, this.drag = this.drag.bind(this), this.startDrag = this.startDrag.bind(this), this.endDrag = this.endDrag.bind(this);
}
init(n) {
n ? (this.el.on("mousedown.drag", this.startDrag), this.el.on("touchstart.drag", this.startDrag, { passive: !1 })) : (this.el.off("mousedown.drag"), this.el.off("touchstart.drag"));
}
startDrag(n) {
const t = !n.type.indexOf("mouse");
if (t && n.which !== 1 && n.buttons !== 0 || this.el.dispatch("beforedrag", {
event: n,
handler: this
}).defaultPrevented) return;
n.preventDefault(), n.stopPropagation(), this.init(!1), this.box = this.el.bbox(), this.lastClick = this.el.point(os(n));
const e = (t ? "mousemove" : "touchmove") + ".drag", i = (t ? "mouseup" : "touchend") + ".drag";
At(window, e, this.drag, this, { passive: !1 }), At(window, i, this.endDrag, this, { passive: !1 }), this.el.fire("dragstart", {
event: n,
handler: this,
box: this.box
});
}
drag(n) {
const { box: t, lastClick: e } = this, i = this.el.point(os(n)), s = i.x - e.x, o = i.y - e.y;
if (!s && !o) return t;
const r = t.x + s, a = t.y + o;
this.box = new J(r, a, t.w, t.h), this.lastClick = i, !this.el.dispatch("dragmove", {
event: n,
handler: this,
box: this.box,
dx: s,
dy: o
}).defaultPrevented && this.move(r, a);
}
move(n, t) {
this.el.type === "svg" ? gn.prototype.move.call(this.el, n, t) : this.el.move(n, t);
}
endDrag(n) {
this.drag(n), this.el.fire("dragend", {
event: n,
handler: this,
box: this.box
}), V(window, "mousemove.drag"), V(window, "touchmove.drag"), V(window, "mouseup.drag"), V(window, "touchend.drag"), this.init(!0);
}
};
I(ht, { draggable(n = !0) {
return (this.remember("_draggable") || new $c(this)).init(n), this;
} });
var fe = (n) => n.touches || [{
clientX: n.clientX,
clientY: n.clientY
}];
I(fn, { panZoom(n) {
if (this.off(".panZoom"), n === !1) return this;
n = n ?? {};
const t = n.zoomFactor ?? 2, e = n.zoomMin ?? Number.MIN_VALUE, i = n.zoomMax ?? Number.MAX_VALUE, s = n.wheelZoom ?? !0, o = n.pinchZoom ?? !0, r = n.panning ?? !0, a = n.panButton ?? 0, l = n.oneFingerPan ?? !1, c = n.margins ?? !1, h = n.wheelZoomDeltaModeLinePixels ?? 17, d = n.wheelZoomDeltaModeScreenPixels ?? 53;
let u, f, p = !1;
const m = this.viewbox(), g = (_) => {
if (!c) return _;
const { top: A, left: C, bottom: M, right: N } = c, { width: R, height: B } = this.attr(["width", "height"]), k = this.node.preserveAspectRatio.baseVal;
let U = 0, K = 0, ut = 0, vt = 0;
if (k.align !== k.SVG_PRESERVEASPECTRATIO_NONE) {
const lt = R / B, $t = m.width / m.height;
if ($t !== lt) {
const Kt = k.meetOrSlice !== k.SVG_MEETORSLICE_SLICE, xt = lt > $t ? "width" : "height", Zi = xt === "width", Ki = Kt && Zi || !Kt && !Zi, Lr = Ki ? lt / $t : $t / lt, Ot = _[xt] - _[xt] * Lr;
Ki ? k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMIN || k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMID || k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMAX ? (U = Ot / 2, K = -Ot / 2) : k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMIN || k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMID || k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMAX ? K = -Ot : (k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMIN || k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMID || k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMAX) && (U = Ot) : k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMID || k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMID || k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMID ? (ut = Ot / 2, vt = -Ot / 2) : k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMIN || k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMIN || k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMIN ? vt = -Ot : (k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMAX || k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMAX || k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMAX) && (ut = Ot);
}
}
const Ht = m.width + m.x - C - U, kt = m.x + N - _.width - K, Nt = m.height + m.y - A - ut, Rt = m.y + M - _.height - vt;
return _.x = Math.min(Ht, Math.max(kt, _.x)), _.y = Math.min(Nt, Math.max(Rt, _.y)), _;
}, b = function(_) {
_.preventDefault();
let A;
switch (_.deltaMode) {
case 1:
A = _.deltaY * h;
break;
case 2:
A = _.deltaY * d;
break;
default:
A = _.deltaY;
}
let C = Math.pow(1 + t, -1 * A / 100) * this.zoom();
const M = this.point(_.clientX, _.clientY);
if (C > i && (C = i), C < e && (C = e), this.dispatch("zoom", {
level: C,
focus: M
}).defaultPrevented) return this;
if (this.zoom(C, M), c) {
const N = g(this.viewbox());
this.viewbox(N);
}
this.dispatch("afterZoom", {
box: this.viewbox(),
focus: M
});
}, y = function(_) {
if (f = fe(_), f.length < 2) {
r && l && x.call(this, _);
return;
}
r && l && S.call(this, _), _.preventDefault(), !this.dispatch("pinchZoomStart", { event: _ }).defaultPrevented && (this.off("touchstart.panZoom", y), p = !0, At(document, "touchmove.panZoom", v, this, { passive: !1 }), At(document, "touchend.panZoom", w, this, { passive: !1 }));
}, w = function(_) {
_.preventDefault();
const A = fe(_);
A.length > 1 || (p = !1, this.dispatch("pinchZoomEnd", { event: _ }), V(document, "touchmove.panZoom", v), V(document, "touchend.panZoom", w), this.on("touchstart.panZoom", y), A.length && r && l && x.call(this, _));
}, v = function(_) {
_.preventDefault();
const A = fe(_), C = this.zoom();
let M = Math.sqrt(Math.pow(f[0].clientX - f[1].clientX, 2) + Math.pow(f[0].clientY - f[1].clientY, 2)) / Math.sqrt(Math.pow(A[0].clientX - A[1].clientX, 2) + Math.pow(A[0].clientY - A[1].clientY, 2));
(C < e && M > 1 || C > i && M < 1) && (M = 1);
const N = {
x: A[0].clientX + 0.5 * (A[1].clientX - A[0].clientX),
y: A[0].clientY + 0.5 * (A[1].clientY - A[0].clientY)
}, R = {
x: f[0].clientX + 0.5 * (f[1].clientX - f[0].clientX),
y: f[0].clientY + 0.5 * (f[1].clientY - f[0].clientY)
}, B = this.point(N.x, N.y), k = this.point(2 * N.x - R.x, 2 * N.y - R.y), U = new J(this.viewbox()).transform(new O().translate(-k.x, -k.y).scale(M, 0, 0).translate(B.x, B.y));
g(U), this.viewbox(U), f = A, this.dispatch("zoom", {
box: U,
focus: k
}), this.dispatch("afterZoom", {
box: this.viewbox(),
focus: k
});
}, x = function(_) {
_.type.indexOf("mouse") > -1 && _.button !== a && _.which !== a + 1 || (f = fe(_), !p && (this.dispatch("panStart", { event: _ }).defaultPrevented || (_.preventDefault(), this.off("mousedown.panZoom", x), u = {
x: f[0].clientX,
y: f[0].clientY
}, At(document, "touchmove.panZoom mousemove.panZoom", E, this, { passive: !1 }), At(document, "touchend.panZoom mouseup.panZoom", S, this, { passive: !1 }))));
}, S = function(_) {
_.preventDefault(), V(document, "touchmove.panZoom mousemove.panZoom", E), V(document, "touchend.panZoom mouseup.panZoom", S), this.on("mousedown.panZoom", x), this.dispatch("panEnd", { event: _ });
}, E = function(_) {
_.preventDefault();
const A = fe(_), C = {
x: A[0].clientX,
y: A[0].clientY
}, M = this.point(C.x, C.y), N = this.point(u.x, u.y), R = [N.x - M.x, N.y - M.y];
if (!R[0] && !R[1]) return;
const B = new J(this.viewbox()).transform(new O().translate(R[0], R[1]));
u = C, g(B), !this.dispatch("panning", {
box: B,
event: _
}).defaultPrevented && this.viewbox(B);
};
return s && this.on("wheel.panZoom", b, this, { passive: !1 }), o && this.on("touchstart.panZoom", y, this, { passive: !1 }), r && this.on("mousedown.panZoom", x, this, { passive: !1 }), this;
} });
const Ye = Object.freeze({ snap: 32, margin: 20, bend: 48, maxObstacles: 48 });
function Yo(n, t, e, i, s = 20) {
const o = t[0] - n[0], r = t[1] - n[1], a = n[0] < e[0], l = n[1] < e[1], c = t[0] < i[0], h = t[1] < i[1];
if (Math.abs(o) <= Ye.snap && Math.abs(r) > Ye.snap) {
const u = (n[0] + t[0]) / 2;
return [[u, n[1]], [u, t[1]]];
}
if (Math.abs(r) <= Ye.snap && Math.abs(o) > Ye.snap) {
const u = (n[1] + t[1]) / 2;
return [[n[0], u], [t[0], u]];
}
if (Math.abs(o) > Math.abs(r)) {
if (a === c) {
const f = Math.max(s, Math.abs(r) / 2), p = n[1] + (r > 0 ? -f : f);
return [[n[0], n[1]], [n[0], p], [t[0], p], [t[0], t[1]]];
}
const u = n[0] + o / 2;
return [[n[0], n[1]], [u, n[1]], [u, t[1]], [t[0], t[1]]];
}
if (l === h) {
const u = Math.max(s, Math.abs(o) / 2), f = n[0] + (o > 0 ? -u : u);
return [[n[0], n[1]], [f, n[1]], [f, t[1]], [t[0], t[1]]];
}
const d = n[1] + r / 2;
return [[n[0], n[1]], [n[0], d], [t[0], d], [t[0], t[1]]];
}
const Uc = 12;
function Yc() {
const n = globalThis.scheduler;
return typeof n?.yield == "function" ? n.yield() : typeof globalThis.MessageChannel == "function" ? new Promise((t) => {
const e = new globalThis.MessageChannel();
e.port1.onmessage = () => {
e.port1.close(), t();
}, e.port2.postMessage(null);
}) : new Promise((t) => setTimeout(t, 0));
}
const jc = () => typeof globalThis.performance?.now == "function" ? globalThis.performance.now() : Date.now();
async function jo(n, { pause: t = Yc, now: e = jc, budget: i = Uc } = {}) {
let s = e(), o = 1;
for (const r of n) {
e() - s >= i && (await t(), s = e(), o += 1);
try {
r();
} catch (a) {
console.warn("SLATE: the line could not load", a);
}
}
return o;
}
let ri = null, An = null;
const ai = /* @__PURE__ */ new Set();
function Wo() {
return An || (An = import("./canvas-handles-BwOf3ejb.mjs").then((n) => ri = n)), An;
}
function Wc() {
const n = [...ai];
if (ai.clear(), !!n.length)
return jo(n.map((t) => () => {
t.showHandles && t.connector?.node?.isConnected && t.update();
}));
}
function rs(n, t) {
if (ri) return ri.updateHandles(n, t);
n.showHandles && (ai.add(n), Wo().then(Wc, (e) => console.warn("[slatebox] a line's end handles could not load", e)));
}
function Xo(n, t, { idleTimeout: e = 3e3, fallbackDelay: i = 200 } = {}) {
if (!n || typeof n.requestAnimationFrame != "function" || typeof n.document > "u") return !1;
let s = !1;
const o = () => {
if (!s) {
s = !0;
try {
t();
} catch (a) {
console.warn("[slatebox] a line's parts could not start loading", a);
}
}
}, r = () => {
typeof n.requestIdleCallback == "function" ? n.requestIdleCallback(o, { timeout: e }) : n.setTimeout(o, i);
};
return n.requestAnimationFrame(() => n.requestAnimationFrame(r)), !0;
}
let Te = null, Cn = null;
const li = /* @__PURE__ */ new Set();
function qo() {
return Cn || (Cn = import("./canvas-orthoRoute-CJ_DPlCH.mjs").then(async ({ orthogonalPoints: n }) => {
Te = { orthogonalPoints: n };
const t = [...li];
return li.clear(), await jo(t), Te;
})), Cn;
}
function Xc(n) {
Te || li.add(n);
}
function qc(n) {
return Te ? Te.orthogonalPoints(n) : (qo(), { points: Yo(n.start, n.end, n.c1, n.c2, n.curveRadius), routed: null });
}
Xo(globalThis, () => {
qo().catch(() => {
}), Wo().catch(() => {
});
});
const ie = (n) => {
if (typeof n == "number") return Math.round(n * 4194304) / 4194304;
if (!n || n.map) return n && n.map(ie);
const t = ie(n.x), e = ie(n.y);
return { ...n, x: t, y: e, width: ie(n.x + n.width) - t, height: ie(n.y + n.height) - e };
};
function Vc(n) {
const t = n.p1, e = n.p2, i = n.c1, s = n.c2;
let o;
const r = e[0] - t[0], a = e[1] - t[1], l = Math.sqrt(r * r + a * a);
if (n.type === "curved" && l >= 1) {
const u = (w, v, x, S) => {
const E = Math.sqrt(w * w + v * v);
return E > 1e-4 ? [w / E, v / E] : u(x, S);
}, f = n.sourceAnchored && n.sourceNormal && n.sourceNormal() || u(t[0] - i[0], t[1] - i[1], r, a), p = n.targetAnchored && n.targetNormal && n.targetNormal() || u(e[0] - s[0], e[1] - s[1], -r, -a), m = typeof n.lineCurviness == "number" ? n.lineCurviness : 0.3, g = Math.max(20, l * (0.12 + m * 0.55)), b = [t[0] + f[0] * g, t[1] + f[1] * g], y = [e[0] + p[0] * g, e[1] + p[1] * g];
o = [
["M", t[0], t[1]],
n.lineCurveType === "quadratic" ? ["Q", (b[0] + y[0]) / 2, (b[1] + y[1]) / 2, e[0], e[1]] : ["C", b[0], b[1], y[0], y[1], e[0], e[1]]
];
} else if (n.type === "orthogonal") {
const [u, f, p, m, g, b, y] = ie([t, e, i, s, n.sourceBox, n.targetBox, n.obstacles]), w = y && g && b ? qc({ source: g, target: b, start: u, end: f, c1: p, c2: m, curveRadius: n.curveRadius, boxes: y, startPinned: n.startPinned, endPinned: n.endPinned }) : { points: Yo(u, f, p, m, n.curveRadius) }, v = w.points.slice(), x = w.routed;
if (x && n.settle && v.length > 1) {
const S = (E, _, A, C) => {
const M = n.settle(A, C);
M && isFinite(M[0]) && isFinite(M[1]) && (v[E] = C === "left" || C === "right" ? [M[0], v[_][1]] : [v[_][0], M[1]]);
};
x.startMoved && S(0, 1, "source", x.startSide), x.endMoved && S(v.length - 1, v.length - 2, "target", x.endSide);
}
o = v.map((S, E) => [E === 0 ? "M" : "L", S[0], S[1]]);
} else
o = [
["M", t[0], t[1]],
["L", e[0], e[1]]
];
const c = Math.hypot(e[0] - t[0], e[1] - t[1]), h = n.markerSourceSize, d = n.markerTargetSize;
if (h && o.length > 1 && c > h * 1.5) {
const u = o[1];
as(o[0], [u[1], u[2]], h, (u[0] === "C" || u[0] === "Q") && u, 1);
}
if (d && o.length > 1 && c > d * 1.5) {
const u = o[o.length - 1], f = u[0] === "C";
as(u, f ? [u[3], u[4]] : o[o.length - 2].slice(-2), d, f && u, 3);
}
return o;
}
function as(n, t, e, i, s) {
const o = n.length, r = n[o - 2], a = n[o - 1];
let l = t[0] - r, c = t[1] - a;
const h = Math.hypot(l, c);
h > 1e-3 && (l /= h, c /= h, n[o - 2] = r + l * e, n[o - 1] = a + c * e, i && (i[s] += l * e, i[s + 1] += c * e));
}
const xe = 2 * Math.PI;
function st(n, t) {
return { x: n, y: t };
}
function yt(n, t, e) {
return st(n.x + (t.x - n.x) * e, n.y + (t.y - n.y) * e);
}
function _e(n, t, e, i) {
return { kind: "cubic", start: n, first: t, second: e, end: i };
}
function ge(n, t) {
return _e(n, n, t, t);
}
function Zc(n, t, e, i, s, o, r) {
if (e = Math.abs(e), i = Math.abs(i), !e || !i || n.x === t.x && n.y === t.y) return ge(n, t);
const a = s * Math.PI / 180, l = Math.cos(a), c = Math.sin(a), h = (n.x - t.x) / 2, d = (n.y - t.y) / 2;
let u = (l * h + c * d) / e, f = (-c * h + l * d) / i;
const p = Math.max(1, Math.hypot(u, f));
e *= p, i *= p, u /= p, f /= p;
const m = u * u + f * f, g = (o === r ? -1 : 1) * Math.sqrt(Math.max(0, (1 - m) / m)), b = g * f, y = -g * u, w = st(e * l, e * c), v = st(-i * c, i * l), x = st(
(n.x + t.x) / 2 + b * w.x + y * v.x,
(n.y + t.y) / 2 + b * w.y + y * v.y
), S = Math.atan2(f - y, u - b);
let E = Math.atan2(-f - y, -u - b) - S;
return r && E < 0 && (E += xe), !r && E > 0 && (E -= xe), { kind: "arc", start: n, end: t, center: x, axisX: w, axisY: v, angle: S, sweep: E };
}
function Fi(n) {
const t = [];
let e = st(0, 0), i = e, s, o;
for (const r of new zt(n)) {
const a = r[0], l = r.slice(1), c = (u) => st(l[u], l[u + 1]);
let h, d;
switch (a) {
case "M":
i = c(0), h = { kind: "move", end: i };
break;
case "H":
h = ge(e, st(l[0], e.y));
break;
case "V":
h = ge(e, st(e.x, l[0]));
break;
case "L":
h = ge(e, c(0));
break;
case "Z":
h = ge(e, i);
break;
case "C":
h = _e(e, c(0), c(2), c(4));
break;
case "S":
h = _e(e, s ? yt(s, e, 2) : e, c(0), c(2));
break;
case "Q":
case "T": {
const u = c(a === "Q" ? 2 : 0);
d = a === "Q" ? c(0) : o ? yt(o, e, 2) : e, h = _e(e, yt(e, d, 2 / 3), yt(u, d, 2 / 3), u);
break;
}
case "A":
h = Zc(e, c(5), l[0], l[1], l[2], l[3], l[4]);
break;
default:
continue;
}
t.push(h), s = a === "C" || a === "S" ? h.second : void 0, o = d, e = h.end;
}
return t;
}
function Hi(n, t) {
return st(
n.center.x + n.axisX.x * Math.cos(t) + n.axisY.x * Math.sin(t),
n.center.y + n.axisX.y * Math.cos(t) + n.axisY.y * Math.sin(t)
);
}
function ls(n, t) {
return st(
-n.axisX.x * Math.sin(t) + n.axisY.x * Math.cos(t),
-n.axisX.y * Math.sin(t) + n.axisY.y * Math.cos(t)
);
}
function Kc(n, t, e, i) {
const s = -n + 3 * t - 3 * e + i, o = 2 * (n - 2 * t + e), r = t - n;
if (Math.abs(s) < Number.EPSILON * Math.max(1, Math.abs(o), Math.abs(r))) return o ? [-r / o] : [];
const a = o * o - 4 * s * r;
if (a < 0) return [];
const l = Math.sqrt(a);
return [(-o - l) / (2 * s), (-o + l) / (2 * s)];
}
function Vo(n, t) {
const e = yt(n.start, n.first, t), i = yt(n.first, n.second, t), s = yt(n.second, n.end, t);
return yt(yt(e, i, t), yt(i, s, t), t);
}
function Zo(n) {
let t = 1 / 0, e = 1 / 0, i = -1 / 0, s = -1 / 0;
function o(r) {
t = Math.min(t, r.x), i = Math.max(i, r.x), e = Math.min(e, r.y), s = Math.max(s, r.y);
}
n.length || o(st(0, 0));
for (const r of n)
if (o(r.end), r.kind !== "move") {
o(r.start);
for (const a of ["x", "y"])
if (r.kind === "cubic")
for (const l of Kc(r.start[a], r.first[a], r.second[a], r.end[a]))
l > 0 && l < 1 && o(Vo(r, l));
else {
const l = Math.atan2(r.axisY[a], r.axisX[a]);
for (const c of [l, l + Math.PI])
(Math.sign(r.sweep) * (c - r.angle) % xe + xe) % xe <= Math.abs(r.sweep) && o(Hi(r, c));
}
}
return { x: t, y: e, x2: i, y2: s, width: i - t, height: s - e, cx: (t + i) / 2, cy: (e + s) / 2 };
}
function Ko(n) {
return Zo(Fi(n));
}
function Qc(n, t) {
const e = new O();
for (const [, i, s] of n.matchAll(/([trsm])([^trsm]*)/gi)) {
const o = (s.match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi) || []).map(Number), [r, a, l, c, h, d] = o;
let u = new O();
switch (i.toLowerCase()) {
case "t":
o.length === 2 && (u = u.translate(r, a));
break;
case "m":
o.length === 6 && (u = new O(r, a, l, c, h, d));
break;
case "r":
o.length === 1 && (u = u.rotate(r, t.x, t.y)), o.length === 3 && (u = u.rotate(r, a, l));
break;
case "s":
(o.length === 1 || o.length === 2) && (u = u.scale(r, a ?? r, t.x, t.y)), o.length === 3 && (u = u.scale(r, r, a, l)), o.length === 4 && (u = u.scale(r, a, l, c));
break;
}
e.multiplyO(u);
}
return e;
}
function Jc(n) {
const t = Math.max(1, Math.ceil(Math.abs(n.sweep) / (Math.PI / 4))), e = n.sweep / t, i = 4 / 3 * Math.tan(e / 4);
let s = n.start;
return Array.from({ length: t }, (o, r) => {
const a = n.angle + r * e, l = a + e, c = r === t - 1 ? n.end : Hi(n, l), h = ls(n, a), d = ls(n, l), u = _e(
s,
st(s.x + i * h.x, s.y + i * h.y),
st(c.x - i * d.x, c.y - i * d.y),
c
);
return s = c, u;
});
}
function th(n, t) {
const e = Fi(n), i = Zo(e), s = Qc(t, st(i.cx, i.cy)), o = (r) => new Y(r.x, r.y).transform(s).toArray().join(",");
return e.map((r) => r.kind === "move" ? "M" + o(r.end) : (r.kind === "arc" ? Jc(r) : [r]).map((l) => "C" + [l.first, l.second, l.end].map(o).join(",")).join("")).join("");
}
function Qo(n, t = 8) {
const e = [];
let i = 0;
for (const s of Fi(n)) {
if (s.kind === "move") {
i++;
continue;
}
for (let o = 0; o <= t; o++) {
const r = o / t;
e.push(s.kind === "cubic" ? Vo(s, r) : Hi(s, s.angle + s.sweep * r));
}
}
return { subpaths: i, points: e };
}
const eh = 48, nh = 2048;
function ih(n) {
if (!n) return [];
let t = Qo(n, eh).points;
const e = Math.ceil(t.length / nh);
return e > 1 && (t = t.filter((i, s) => s % e === 0)), t;
}
function ct(n, t, e) {
try {
const i = n.node.ownerSVGElement || n.node, s = n.node.getScreenCTM(), o = i.getScreenCTM();
if (!s || !o)
return [t, e];
const r = s.a * t + s.c * e + s.e, a = s.b * t + s.d * e + s.f, l = o.a * o.d - o.b * o.c;
if (Math.abs(l) < 1e-10)
return [t, e];
const c = o.d / l, h = -o.b / l, d = -o.c / l, u = o.a / l, f = (o.c * o.f - o.d * o.e) / l, p = (o.b * o.e - o.a * o.f) / l, m = c * r + d * a + f, g = h * r + u * a + p;
return [m, g];
} catch {
return [t, e];
}
}
function $i(n, t, e) {
try {
const i = n.node.ownerSVGElement || n.node, s = n.node.getScreenCTM(), o = i.getScreenCTM();
if (!s || !o)
return [t, e];
const r = o.a * t + o.c * e + o.e, a = o.b * t + o.d * e + o.f, l = s.a * s.d - s.b * s.c;
if (Math.abs(l) < 1e-10)
return [t, e];
const c = s.d / l, h = -s.b / l, d = -s.c / l, u = s.a / l, f = (s.c * s.f - s.d * s.e) / l, p = (s.b * s.e - s.a * s.f) / l, m = c * r + d * a + f, g = h * r + u * a + p;
return [m, g];
} catch {
return [t, e];
}
}
function qt(n) {
const t = n.noteBox?.();
return t ? { ...t, cx: t.x + t.width / 2, cy: t.y + t.height / 2 } : n.bbox();
}
function ke(n) {
const t = qt(n);
return ct(n, t.cx, t.cy);
}
function sh(n) {
const t = n.getScreenCTM && n.getScreenCTM();
if (!t) return t;
try {
let e = n.parentNode;
for (; e && e.nodeType === 1; ) {
if (e.hasAttribute && e.hasAttribute("data-sb-animation-host")) {
const i = e.getScreenCTM && e.getScreenCTM(), s = e.parentNode && e.parentNode.getScreenCTM && e.parentNode.getScreenCTM();
return !i || !s ? t : s.multiply(i.inverse()).multiply(t);
}
if (e.tagName && e.tagName.toLowerCase() === "svg" && !e.ownerSVGElement) break;
e = e.parentNode;
}
} catch {
}
return t;
}
function oh(n, t) {
try {
const e = n && n.node;
let i = e && e.querySelector && e.querySelector("path[data-shape-path]");
if (!i && e && e.querySelectorAll) {
let w = 0;
e.querySelectorAll("svg path:not([data-node-background-path])").forEach((v) => {
if (typeof v.getTotalLength == "function")
try {
const x = v.getBBox(), S = x.width * x.height;
S > w && (w = S, i = v);
} catch {
}
});
}
if (!i || typeof i.getTotalLength != "function") return null;
let s = i.ownerSVGElement;
for (; s && s.ownerSVGElement; ) s = s.ownerSVGElement;
const o = sh(i), r = s && s.getScreenCTM && s.getScreenCTM();
if (!s || !o || !r) return null;
const a = r.inverse().multiply(o), [l, c] = ke(n), h = t[0] - l, d = t[1] - c, u = Math.sqrt(h * h + d * d) || 1, f = h / u, p = d / u;
let m = null, g = -1 / 0;
const b = i.getAttribute("d");
let y = i.__outlineSamples;
(!y || i.__outlineLen !== b) && (y = ih(b), i.__outlineSamples = y, i.__outlineLen = b);
for (const { x: w, y: v } of y) {
const x = a.a * w + a.c * v + a.e, S = a.b * w + a.d * v + a.f;
if (!isFinite(x) || !isFinite(S)) continue;
const E = x - l, _ = S - c, A = E * f + _ * p, C = Math.abs(E * p - _ * f), M = A - C * 1.5;
M > g && (g = M, m = [x, S]);
}
return m;
} catch {
return null;
}
}
function re(n, t) {
const e = oh(n, t);
if (e && isFinite(e[0]) && isFinite(e[1])) {
const g = qt(n), [b, y] = ct(n, g.cx, g.cy), w = Math.max(g.width, g.height, 1) * 3;
if (Math.hypot(e[0] - b, e[1] - y) <= w)
return e;
}
const i = qt(n), [s, o] = $i(n, t[0], t[1]), r = i.cx, a = i.cy, l = s - r, c = o - a, h = Math.sqrt(l * l + c * c);
if (h === 0)
return ct(n, r, a);
const d = l / h, u = c / h;
let f;
if (n.type === "circle") {
const g = parseFloat(n.attr("r")) || 0;
f = [r + g * d, a + g * u];
} else if (n.type === "ellipse") {
const g = parseFloat(n.attr("rx")) || 0, b = parseFloat(n.attr("ry")) || 0, y = Math.atan2(u, d);
f = [
r + g * Math.cos(y),
a + b * Math.sin(y)
];
} else {
const g = i.x, b = i.x + i.width, y = i.y, w = i.y + i.height, v = [];
if (d !== 0) {
const x = (g - r) / d, S = a + x * u;
S >= y && S <= w && x > 0 && v.push([g, S, x]);
}
if (d !== 0) {
const x = (b - r) / d, S = a + x * u;
S >= y && S <= w && x > 0 && v.push([b, S, x]);
}
if (u !== 0) {
const x = (y - a) / u, S = r + x * d;
S >= g && S <= b && x > 0 && v.push([S, y, x]);
}
if (u !== 0) {
const x = (w - a) / u, S = r + x * d;
S >= g && S <= b && x > 0 && v.push([S, w, x]);
}
v.length > 0 ? (v.sort(function(x, S) {
return x[2] - S[2];
}), f = [v[0][0], v[0][1]]) : f = [r, a];
}
const [p, m] = ct(n, f[0], f[1]);
return isNaN(p) || isNaN(m) || !isFinite(p) || !isFinite(m) ? ct(n, r, a) : [p, m];
}
function cs(n, t) {
const e = qt(n), i = e.x + (t.x != null ? t.x : 0.5) * e.width, s = e.y + (t.y != null ? t.y : 0.5) * e.height, [o, r] = ct(n, i, s);
return isNaN(o) || isNaN(r) || !isFinite(o) || !isFinite(r) ? ke(n) : [o, r];
}
function hs(n, t) {
try {
const e = qt(n);
if (!e || !e.width || !e.height) return null;
const [i, s] = $i(n, t[0], t[1]), o = (i - e.x) / e.width, r = (s - e.y) / e.height, a = o, l = 1 - o, c = r, h = 1 - r, d = Math.min(a, l, c, h);
let u = 0, f = 0;
d === a ? u = -1 : d === l ? u = 1 : d === c ? f = -1 : f = 1;
const p = ct(n, e.cx, e.cy), m = ct(n, e.cx + u, e.cy + f), g = m[0] - p[0], b = m[1] - p[1], y = Math.hypot(g, b);
return y > 1e-4 ? [g / y, b / y] : null;
} catch {
return null;
}
}
function ds(n) {
try {
const t = qt(n);
if (!t || !(t.width > 0) || !(t.height > 0)) return null;
const e = [
ct(n, t.x, t.y),
ct(n, t.x + t.width, t.y),
ct(n, t.x, t.y + t.height),
ct(n, t.x + t.width, t.y + t.height)
], i = e.map((a) => a[0]), s = e.map((a) => a[1]), o = Math.min(...i), r = Math.min(...s);
return [o, r].every(isFinite) ? { x: o, y: r, width: Math.max(...i) - o, height: Math.max(...s) - r } : null;
} catch {
return null;
}
}
function rh(n) {
const t = {};
if (!n.source || !n.target)
return [
["M", 0, 0],
["L", 50, 50]
];
const e = ke(n.source), i = ke(n.target);
n.sourceAnchor ? t.point1 = cs(n.source, n.sourceAnchor) : n.sourceAttach === "center" ? t.point1 = e : t.point1 = re(n.source, i), n.targetAnchor ? t.point2 = cs(n.target, n.targetAnchor) : n.targetAttach === "center" ? t.point2 = i : t.point2 = re(n.target, e);
const s = t.point1, o = t.point2, r = (l, c) => l === "left" ? [c[0] - 1e5, c[1]] : l === "right" ? [c[0] + 1e5, c[1]] : l === "top" ? [c[0], c[1] - 1e5] : [c[0], c[1] + 1e5];
let a = null;
if (n.type === "orthogonal" && typeof n.obstacles == "function")
try {
a = n.obstacles() || [];
} catch {
a = [];
}
return Vc({
type: n.type,
p1: s,
p2: o,
c1: e,
c2: i,
sourceAnchored: !!n.sourceAnchor,
targetAnchored: !!n.targetAnchor,
sourceNormal: () => hs(n.source, s),
targetNormal: () => hs(n.target, o),
lineCurviness: n.lineCurviness,
lineCurveType: n.lineCurveType,
curveRadius: n.curveRadius,
obstacles: a,
sourceBox: a ? ds(n.source) : null,
targetBox: a ? ds(n.target) : null,
startPinned: !!n.sourceAnchor || n.sourceAttach === "center",
endPinned: !!n.targetAnchor || n.targetAttach === "center",
settle: (l, c) => l === "source" ? re(n.source, r(c, e)) : re(n.target, r(c, i)),
markerSourceSize: n.markerSource && n.markerSource.size,
markerTargetSize: n.markerTarget && n.markerTarget.size
});
}
const ci = "data-sb-ids", ah = () => "s" + Math.random().toString(36).slice(2, 8), Jo = (n) => (n?.node ?? n)?.closest?.(`[${ci}]`)?.getAttribute(ci) ?? "", us = /* @__PURE__ */ new WeakMap();
function lh(n) {
const e = (typeof n?.root == "function" ? n.root() : null)?.node, i = e ? us.get(e) : null;
if (i?.node?.parentNode && e.contains(i.node)) return i;
const s = n.defs();
return e && s?.node && us.set(e, s), s;
}
function ch(n, t, e, i, s, o) {
if (!n || n === "null") return null;
const a = Math.max(12, i * 3 + 6), l = a, c = a * 0.8, h = Jo(s), d = (e ? "source-" : "target-") + "triangle-" + (h ? h + "-" : "") + Math.random().toString(16).slice(2, 10), u = lh(s).marker(l, c);
u.attr({
id: d,
viewBox: "0 0 " + l + " " + c,
refX: e ? String(l) : "0",
refY: c / 2,
markerUnits: "userSpaceOnUse",
markerWidth: l,
markerHeight: c,
orient: "auto"
});
const f = u.path(), p = c / 2;
return e ? f.attr({
d: "M 0 " + p + " L " + l + " 0 L " + l + " " + c + " z"
}) : f.attr({
d: "M 0 0 L 0 " + c + " L " + l + " " + p + " z"
}), f.fill(o), {
element: u,
id: d,
size: a
};
}
function sn(n, t, e, i) {
i && (n.markers = i), n.markerSourceType = t || "null", n.markerTargetType = e || "null";
for (const [s, o, r, a] of [["markerSource", "marker-start", t, !0], ["markerTarget", "marker-end", e, !1]])
n[s] && (n[s].element.remove(), n.connector.attr(o, null)), n[s] = ch(r, 0, a, n.strokeWidth, n.markers || i, n.color), n[s] && n.connector.attr(o, "url(#" + n[s].id + ")");
return n;
}
function hh(n, t, e) {
return sn(n, t, e);
}
function dh(n, t) {
return n.strokeWidth = t || 2, n.connector.attr("stroke-width", n.strokeWidth), sn(n, n.markerSourceType, n.markerTargetType), n;
}
function fs(n, t) {
n.color = t, n.connector.stroke(t).attr("stroke-width", n.strokeWidth);
for (const e of [n.markerSource, n.markerTarget])
e?.element.children().forEach((i) => {
i.type === "path" && i.fill(t);
});
}
const on = "data-sb-culled", Mn = { active: 0 }, tr = (n, t) => Mn.active && Mn.all ? Mn.all(n, t) : t(), ye = (n, t) => tr([n], t);
function uh(n) {
let t = null, e = null, i = !1, s = !1, o = null;
const r = () => e || (e = import("./canvas-viewCull-CsK7y5X1.mjs").then(
(a) => s ? null : t = new a.ViewCull(n),
(a) => (e = null, console.warn("SLATE: the view could not load", a), null)
));
return {
async enable(a) {
i = !0;
const l = await r();
l && i && !s && (l.pin(o), l.enable(a));
},
disable() {
i = !1, t?.disable();
},
enabled: () => !!t?.enabled(),
refresh: () => t?.refresh(),
pin(a) {
o = a, t?.pin(a);
},
measure: (a) => t ? t.measure(a) : a(),
stats: () => t?.stats() ?? { culled: 0, total: 0 },
held: () => t?.held() ?? [],
destroy() {
s = !0, i = !1, t?.destroy(), t = null;
}
};
}
const Se = (n) => n?.button > 0 || !!n?.ctrlKey && /^Mac/.test(navigator.platform);
function fh(n, t) {
t.current && t.current !== n && er(t.current), t.current = n, n.isSelected = !0, n.showHandles = !0, n.update();
}
function er(n) {
n.isSelected = !1, n.showHandles = !1, n.update();
}
function ph(n, t) {
let e = null;
const i = 5;
function s(a) {
if (Se(a)) {
e = null;
return;
}
e = { x: a.clientX, y: a.clientY };
}
function o(a) {
if (!e) return;
Math.hypot(a.clientX - e.x, a.clientY - e.y) < i && n.onLineClick?.(a), e = null;
}
function r(a) {
n.onLineClick?.(a) === !0 && a.preventDefault();
}
for (const a of [n.hitArea, n.connector])
a.on("mousedown", s), a.on("mouseup", o), a.on("contextmenu", r);
}
function mh(n, t) {
return n.showHandles = t, n.update(), n;
}
function gh(n, t) {
["straight", "curved", "orthogonal"].indexOf(t) != -1 && n.type != t && (n.type = t, n.update());
}
function yh(n, t, e, i) {
for (const [s, o] of [["draggable"], ["select", t || {}], ["resize", i || {}]])
for (const r of [n.source, n.target])
typeof r?.[s] != "function" ? console.warn(`svg.${s}.js is not installed`) : r[s](o);
return n;
}
/*!
 * SVG.js Connectable Plugin v2.2.0
 * =================================
 *
 * A JavaScript library for connecting SVG things - compatible with SVG.js 3.x
 *
 * svg.connectable.js 2.2.0
 * Licensed under the MIT license.
 * Copyright (c) 2014-15 jillix
 * Copyright (c) 2015-17 Loredana Cirstea
 * Copyright (c) 2015 Christian Tzurcanu - Algorithm for creating connector curves, connector paths.
 * Copyright (c) 2025 - Updated for SVG.js 3.x compatibility with optional interactive features
 *
 * */
let Ut = null, En = null;
const Tn = { current: null }, ps = (n) => typeof n == "number" && isFinite(n) ? Math.min(72, Math.max(8, n)) : 13;
function bh(n, t) {
const e = {};
t === void 0 && (t = n, n = {}), Ut = n.container || this.parent() || Ut;
const i = this;
En = n.markers || this.parent() || En, e.container = Ut, e.source = i, e.target = t, e.type = n.type || "straight", e.strokeWidth = n.strokeWidth || 2, e.color = n.color || "#000000", e.clickAreaWidth = n.clickAreaWidth || Math.max(12, e.strokeWidth * 3), e.debugMode = n.debugMode || !1, e.connector = Ut.path().attr("connectortype", "default").fill("none").stroke(e.color).attr("stroke-width", e.strokeWidth), e.hitArea = Ut.path().attr({
connectortype: "hitarea",
fill: "none",
stroke: e.debugMode ? "#ff0000" : "#000000",
"stroke-width": e.clickAreaWidth,
"stroke-opacity": e.debugMode ? 0.5 : 0.01,
"pointer-events": "stroke"
}), e.connector.node.style.cursor = "pointer", e.hitArea.node.style.cursor = "pointer", e.hitArea.back(), e.sourceAttach = n.sourceAttach || "perifery", e.targetAttach = n.targetAttach || "perifery", e.sourceAnchor = n.sourceAnchor || null, e.targetAnchor = n.targetAnchor || null, e.curveRadius = n.curveRadius || 20, e.obstacles = typeof n.obstacles == "function" ? n.obstacles : null, e.lineCurviness = typeof n.lineCurviness == "number" ? n.lineCurviness : 0.3, e.lineCurveType = n.lineCurveType || "cubic", e.markerSourceType = n.markerSource || "null", e.markerTargetType = n.markerTarget || n.marker || "default", e.showHandles = n.showHandles || !1, e.handleRadius = n.handleRadius || 6, e.handleHitRadius = n.handleHitRadius || 14, e.handleContainer = n.handleContainer || n.markers || null, e.handleStrokeWidth = n.handleStrokeWidth || 2, e.handleStroke = n.handleStroke || "#1f6feb", e.handleFill = n.handleFill || "none", e.isSelected = !1, e.computeConnectorCoordinates = function(c) {
return rh(c || e);
}, i.cons = i.cons || [], i.cons.push(e), t.targetCons = t.targetCons || [], t.targetCons.push(e);
const s = (c) => tr([e.source?.node, e.target?.node, e.connector?.node], c);
e.update = () => s(o);
function o() {
if (e.connector.attr("connectortype") == "default") {
const c = e.computeConnectorCoordinates(e);
c.every(([, ...d]) => d.every((u) => isFinite(u))) ? (e.connector.plot(c), e.hitArea.plot(c), rs(e, c), e.positionLabel && e.positionLabel()) : console.error("Invalid coordinate in path data:", c);
}
}
sn(e, e.markerSourceType, e.markerTargetType, En), e.sourceHandle = null, e.targetHandle = null, e.setMarker = function(c, h, d) {
return sn(e, c, h, d);
}, e.setMarkerSettings = function(c, h) {
return hh(e, c, h);
}, e.positionLabel = function() {
!e.label || !e.connector || !e.connector.node || s(r);
};
function r() {
try {
const c = e.connector.node.getTotalLength();
if (!c || !isFinite(c)) return;
const h = typeof e.labelAt == "number" && isFinite(e.labelAt) ? Math.min(0.95, Math.max(0.05, e.labelAt)) : 0.5, d = e.connector.node.getPointAtLength(c * h);
if (e.label.center(d.x, d.y), e.labelBg) {
const u = e.label.bbox();
e.labelBg.size(u.width + 10, u.height + 4).center(d.x, d.y);
}
} catch {
}
}
e.setLabel = function(c) {
if (e.labelText = c == null ? "" : String(c), !e.labelText) {
e.label?.remove(), e.labelBg?.remove(), e.label = e.labelBg = null;
return;
}
e.label ? e.label.text(e.labelText) : (e.labelBg = Ut.rect(0, 0).attr({ fill: "#ffffff", "fill-opacity": 0.85, "pointer-events": "none" }).radius(3), e.label = Ut.text(e.labelText).attr({
"font-size": ps(e.labelFontSize),
"font-family": "Arial, sans-serif",
fill: "#333333",
"text-anchor": "middle",
"pointer-events": "none"
})), e.positionLabel();
}, e.setLabelFontSize = function(c) {
e.labelFontSize = c, e.label && (e.label.attr("font-size", ps(c)), e.positionLabel());
}, e.setStrokeWidth = function(c) {
return dh(e, c);
}, e.setConnectorColor = function(c) {
return fs(e, c), e;
}, e.remove = function() {
const { connector: c, hitArea: h, sourceHandle: d, targetHandle: u, markerSource: f, markerTarget: p } = e;
e.markerSource = e.markerTarget = null;
for (const m of [c, h, d?.element, d?.glyph, u?.element, u?.glyph, f?.element, p?.element, e._sourcePhantomRect, e._targetPhantomRect, e.label, e.labelBg])
try {
m?.remove?.();
} catch {
}
return e;
}, e.getCurrentAnchor = (c) => s(() => a(c));
function a(c) {
const h = c === "source" ? e.source : e.target, d = c === "source" ? e.target : e.source;
if (!h || !h.bbox || !d) return { x: 0.5, y: 0.5 };
try {
const u = ke(d), f = re(h, u), p = $i(h, f[0], f[1]), m = qt(h);
return !m.width || !m.height ? { x: 0.5, y: 0.5 } : {
x: (p[0] - m.x) / m.width,
y: (p[1] - m.y) / m.height
};
} catch {
return { x: 0.5, y: 0.5 };
}
}
e.setAttachmentAnchor = function(c, h) {
return c === "source" ? e.sourceAnchor = h || null : c === "target" && (e.targetAnchor = h || null), e.update(), e;
}, e.updateHandles = function(c) {
rs(e, c);
}, e.selectConnector = function() {
fh(e, Tn);
}, e.deselectConnector = function() {
er(e), Tn.current === e && (Tn.current = null);
}, e.setHandleVisibility = function(c) {
return mh(e, c);
}, e.setType = function(c) {
gh(e, c);
}, e.makeInteractive = function(c, h, d) {
return yh(e, c, h, d);
}, ph(e), e.update(), e.obstacles && Xc(() => {
e.connector?.node?.isConnected && e.update();
});
const l = (c) => {
const h = () => e.update();
return c.on("dragmove beforedrag dragstart dragend resize rotate transform", h), h;
};
return e._sourceUpdateFunction = l(i), e._targetUpdateFunction = l(t), e.updateConnector = () => e.update(), fs(e, e.color), e;
}
I(ht, {
connectable: bh,
makeConnectableAndInteractive: function(n, t, e, i) {
const s = this.connectable(n, t);
return s.makeInteractive(e, i), s;
}
});
const nr = "data-sb-filtered";
function wh(n, t) {
const e = n.attr;
let i, s;
n.attr = function(o, r) {
if (o !== "filter") return e.apply(n, arguments);
if (r === void 0) return i?.attr("filter");
if (!i) {
if (!r) return n;
if (i = n.group().attr(nr, ""), e.call(n, "overflow") !== "visible") {
const a = String(e.call(n, "viewBox")), [l, c, h, d] = a.split(/[\s,]+/);
s = i.nested().attr({ x: l, y: c, width: h, height: d, viewBox: a });
}
(s ?? i).add(t);
}
return i.attr("filter", r), s && (e.call(n, "overflow", r ? "visible" : null), s.attr("overflow", r && !(t.opacity() < 1) ? "visible" : null)), n;
};
}
function vh(n) {
for (const t of Array.from(n.querySelectorAll(`[${nr}]`))) {
const e = t.parentElement, i = t.getAttribute("filter"), s = t.querySelector("path");
s?.parentElement !== t && e.removeAttribute("overflow"), i && e.setAttribute("filter", i), s && t.replaceWith(s);
}
}
let be = null, kn = null, ms = !1;
function gs() {
return kn ?? (kn = import("./canvas-ResizeRotate-BfnQzKPy.mjs").then(
(n) => be = n,
(n) => {
throw kn = null, console.warn("SLATE: the handles could not load", n), n;
}
)), kn;
}
class xh {
constructor(t, e = {}) {
this.real = null, this.wanted = !1, this.node = t, this.options = { ...e }, be ? this.real = new be.ResizeRotate(t, e) : ms || (ms = !0, Xo(globalThis, () => void gs().catch(() => {
})));
}
here() {
return !this.real && be && this.node && (this.real = new be.ResizeRotate(this.node, this.options)), this.real;
}
whenHere(t) {
const e = this.here();
if (e) return t(e);
gs().then(() => {
const i = this.here();
i && t(i);
}, () => {
});
}
enable() {
if (this.here()) return this.real.enable();
this.wanted = !0, this.whenHere((t) => {
this.wanted && t.enable();
});
}
disable() {
if (this.here()) return this.real.disable();
this.wanted = !1;
}
isEnabled() {
return this.here()?.isEnabled() ?? this.wanted;
}
focusKnob() {
return this.here()?.focusKnob() ?? !1;
}
rotateTo(t) {
this.whenHere((e) => e.rotateTo(t));
}
syncOverlay() {
this.here()?.syncOverlay();
}
updateOptions(t) {
this.options = { ...this.options, ...t }, this.here()?.updateOptions(t);
}
refresh() {
this.here()?.refresh();
}
destroy() {
this.wanted = !1, this.real?.destroy(), this.real = null, this.node = null;
}
}
const _h = 0.25, hi = 0.05, Lt = (n) => Math.round(n * 1e4) / 1e4, ce = (n) => Math.max(0, Math.min(1, n));
function ir(n, t) {
if (!Number.isFinite(n) || !Number.isFinite(t)) return null;
const e = ce(n), i = ce(t);
return !(n < 0 || n > 1 || t < 0 || t > 1) && Math.min(e, 1 - e, i, 1 - i) >= _h ? null : Ne({ x: e, y: i });
}
function Ne(n) {
const t = ce(n.x), e = ce(n.y), i = [t, 1 - t, e, 1 - e], s = Math.min(...i);
return s === i[0] ? { x: 0, y: Lt(e) } : s === i[1] ? { x: 1, y: Lt(e) } : s === i[2] ? { x: Lt(t), y: 0 } : { x: Lt(t), y: 1 };
}
function Sh(n, t, e = hi) {
const i = {
ArrowLeft: [-e, 0],
ArrowRight: [e, 0],
ArrowUp: [0, -e],
ArrowDown: [0, e]
}, [s, o] = i[t] || [0, 0], r = Ne(n), a = { x: ce(Lt(r.x + s)), y: ce(Lt(r.y + o)) };
return a.x === 0 || a.x === 1 || a.y === 0 || a.y === 1 ? a : r;
}
function sr(n, t, e) {
if (!e) return { ...n };
const i = e * Math.PI / 180, s = n.x - t.x, o = n.y - t.y;
return { x: t.x + s * Math.cos(i) - o * Math.sin(i), y: t.y + s * Math.sin(i) + o * Math.cos(i) };
}
function rn(n, t) {
const e = { x: n.x + n.width / 2, y: n.y + n.height / 2 }, i = sr(t, e, -(n.rotation || 0));
return { x: (i.x - n.x) / (n.width || 1), y: (i.y - n.y) / (n.height || 1) };
}
function Vf(n, t) {
const e = { x: n.x + n.width / 2, y: n.y + n.height / 2 }, i = sr({ x: n.x + t.x * n.width, y: n.y + t.y * n.height }, e, n.rotation || 0);
return { x: Lt(i.x), y: Lt(i.y) };
}
function Zf(n, t) {
const e = rn(n, t), i = (e.x - 0.5) * n.width, s = (e.y - 0.5) * n.height;
if (Math.abs(i) < 1e-9 && Math.abs(s) < 1e-9) return { x: 0.5, y: 0 };
const o = i !== 0 ? n.width / 2 / Math.abs(i) : 1 / 0, r = s !== 0 ? n.height / 2 / Math.abs(s) : 1 / 0, a = Math.min(o, r);
return Ne({ x: 0.5 + i * a / n.width, y: 0.5 + s * a / n.height });
}
function Ah(n) {
const t = { ...n };
return t.showParentArrow = n.showChildArrow !== !1, t.showChildArrow = !!n.showParentArrow, t.sourceAnchor = n.targetAnchor ?? null, t.targetAnchor = null, t;
}
typeof window < "u" && (window.SVG = Uo);
function Ch(n, t) {
const e = Math.max(1, Number(t) || 1);
return n === "dashed" ? `${e * 4} ${e * 3}` : n === "dotted" ? `0.1 ${e * 2.5}` : null;
}
class Mh {
constructor(t, e = {}) {
this.connections = /* @__PURE__ */ new Map(), this.isActive = !1, this.node = t, this.slate = t.slate, this.options = {
enabled: !1,
padEllipse: !0,
defaultLineColor: "#666666",
defaultLineWidth: 2,
type: "curved",
color: "#007cff",
strokeWidth: 3,
sourceAttach: "perifery",
targetAttach: "perifery",
markerSource: "null",
markerTarget: "default",
showHandles: !0,
curveRadius: 30,
...e
}, this.node.id;
}
enable() {
if (!this.isActive)
try {
this.node.svgGroup.connectable || console.warn("CONNECTOR_DEBUG: svg.connectable.js not available"), this.ensureContainers(), this.isActive = !0;
} catch (t) {
console.warn("CONNECTOR_DEBUG: not enabled:", t);
}
}
disable() {
if (this.isActive)
try {
this.node.id, this.disconnectAll(), this.isActive = !1, this.node.id;
} catch (t) {
console.warn("CONNECTOR_DEBUG: not disabled:", t);
}
}
destroy() {
this.disable(), this.connections.clear();
}
ensureContainers() {
this.options.lineContainer || (this.slate.linesContainer || (this.slate.linesContainer = this.slate.canvas.group()), this.options.lineContainer = this.slate.linesContainer), this.options.markerContainer || (this.slate.markersContainer || (this.slate.markersContainer = this.slate.canvas.group()), this.options.markerContainer = this.slate.markersContainer);
}
connectTo(t, e = {}) {
if (!this.isActive)
return console.warn(
"CONNECTOR_DEBUG: Connector not enabled for node",
this.node.id
), null;
try {
this.node.id, t.id;
const i = e.connectionId || `${this.node.id}->${t.id}`;
if (this.connections.has(i))
return console.warn(
"CONNECTOR_DEBUG: Connection already exists:",
i
), this.connections.get(i);
if (!this.node.svgGroup.connectable)
return console.error(
"CONNECTOR_DEBUG: svg.connectable.js not properly loaded"
), null;
const s = e, o = {
orthogonal: "orthogonal",
straight: "straight",
linear: "straight"
}, r = s.lineType ? o[s.lineType] || "curved" : this.options.type, a = (f) => f && f !== "null" ? f : "arrow", l = s.showParentArrow != null ? s.showParentArrow ? a(this.options.markerSource) : "null" : this.options.markerSource, c = s.showChildArrow != null ? s.showChildArrow ? a(this.options.markerTarget) : "null" : this.options.markerTarget, h = this.node.svgGroup.connectable(
{
container: this.options.lineContainer,
markers: this.options.markerContainer,
type: r,
color: s.lineColor || this.options.color,
strokeWidth: s.lineWidth || this.options.strokeWidth,
sourceAttach: this.options.sourceAttach,
targetAttach: this.options.targetAttach,
markerSource: l,
markerTarget: c,
showHandles: this.options.showHandles,
curveRadius: this.options.curveRadius,
lineCurviness: s.lineCurviness,
lineCurveType: s.lineCurveType,
sourceAnchor: e.sourceAnchor,
targetAnchor: e.targetAnchor,
obstacles: () => this.otherNoteBoxes(t)
},
t.svgGroup
);
if (!h)
return console.error("CONNECTOR_DEBUG: Failed to create connectable object"), null;
h.connector?.attr?.({
rel: `association-${this.node.id}-${t.id}`,
"data-connection-id": i,
"data-source-node-id": this.node.id,
"data-target-node-id": t.id
});
const d = (f) => this.slate.governanceOf?.(f)?.capabilities?.canConnect === !1;
d(this.node) && d(t) && (h.connector?.attr?.({ "pointer-events": "none", "data-governed": "line" }), h.hitArea?.attr?.({ "pointer-events": "none" }), h.hitArea?.node?.style && (h.hitArea.node.style.cursor = ""), h.setHandleVisibility?.(!1));
const u = {
id: i,
source: this.node,
target: t,
connectable: h,
lineColor: e.lineColor || this.options.defaultLineColor,
lineWidth: e.lineWidth || this.options.defaultLineWidth,
...e
};
u.lineColor && h.setLineColor && h.setLineColor(u.lineColor), this.applyLineAppearance(h, u), h.labelAt = u.labelPosition, h.labelFontSize = u.labelFontSize, u.label && h.setLabel && h.setLabel(u.label), this.connections.set(i, u), this.slate.isLoading?.() || this.slate.keepLinesUnderNotes?.();
try {
const f = this.slate.markersContainer;
f?.node?.nextElementSibling !== null && f?.front?.();
} catch {
}
if (h.onEndpointChange = (f) => this.handleEndpointChange(u, f), t.connector) {
const f = `${t.id}<-${i}`;
t.connector.connections.set(f, u);
}
return h.onLineClick = () => this.node.slate?.isReadOnly?.() ? !1 : (this.showLineCog(u, h, t.id), !0), this.wireHandleReveal(h), this.options.onConnect?.(u), u;
} catch (i) {
return console.error("CONNECTOR_DEBUG: Failed to create connection:", i), null;
}
}
connectToPoint(t, e, i = {}) {
this.isActive || this.enable();
const s = this.options.lineContainer || this.slate.canvas;
if (!s) return null;
const o = s.rect(1, 1).move(t.x - 0.5, t.y - 0.5).fill("none").opacity(0);
o._isPhantomRect = !0;
const r = { id: e, svgGroup: o, _isFloating: !0 }, a = this.connectTo(r, i);
return a && (a._phantom = o), a;
}
disconnectFrom(t) {
const e = `${this.node.id}->${t.id}`, i = [...this.connections.entries()].filter(([, o]) => o.source === this.node && o.target?.id === t.id).map(([o]) => o);
if (i.length === 0) return this.disconnectById(e);
let s = !1;
for (const o of i) s = this.disconnectById(o) || s;
return s;
}
disconnectById(t) {
try {
const e = this.connections.get(t);
if (!e)
return console.warn("CONNECTOR_DEBUG: Connection not found:", t), !1;
try {
e.connectable?.remove ? e.connectable.remove() : (e.connectable?.connector?.remove?.(), e.connectable?.hitArea?.remove?.()), e._phantom?.remove?.();
} catch {
}
if (this.connections.delete(t), e.target?.connector) {
const i = `${e.target.id}<-${t}`;
e.target.connector.connections.delete(i);
}
return this.options.onDisconnect?.(e), !0;
} catch (e) {
return console.error("CONNECTOR_DEBUG: not disconnected:", e), !1;
}
}
disconnectAll() {
this.node.id;
const t = Array.from(this.connections.keys());
for (const e of t)
this.disconnectById(e);
}
getConnections() {
return Array.from(this.connections.values());
}
getConnection(t) {
const e = `${this.node.id}->${t}`;
return this.connections.get(e) || [...this.connections.values()].find((i) => i.source === this.node && i.target?.id === t) || null;
}
updateConnection(t, e) {
try {
const i = this.connections.get(t);
if (!i)
return console.warn(
"CONNECTOR_DEBUG: Connection not found for update:",
t
), !1;
Object.assign(i, e);
const s = i.connectable;
if (s) {
if (e.lineColor != null && s.setConnectorColor && s.setConnectorColor(e.lineColor), e.lineWidth != null && s.setStrokeWidth && s.setStrokeWidth(e.lineWidth), this.applyLineAppearance(s, i), e.label != null && s.setLabel && s.setLabel(e.label), "labelPosition" in e && (s.labelAt = e.labelPosition, s.positionLabel && s.positionLabel()), "labelFontSize" in e && s.setLabelFontSize?.(e.labelFontSize), e.lineType != null && s.setType) {
const o = {
bezier: "curved",
curved: "curved",
orthogonal: "orthogonal",
straight: "straight",
linear: "straight"
};
s.setType(o[e.lineType] || "curved");
}
if (e.lineCurviness != null && (s.lineCurviness = e.lineCurviness), e.lineCurveType != null && (s.lineCurveType = e.lineCurveType, s.update?.()), e.showParentArrow != null || e.showChildArrow != null) {
const o = e.showParentArrow ?? i.showParentArrow ? "arrow" : "null", r = e.showChildArrow ?? i.showChildArrow ?? !0 ? "arrow" : "null";
s.setMarker?.(o, r);
}
s.update?.();
}
return !0;
} catch (i) {
return console.error("CONNECTOR_DEBUG: Failed to update connection:", i), !1;
}
}
otherNoteBoxes(t) {
const e = this.slate?.nodes?.allNodes ?? [], i = /* @__PURE__ */ new Set();
for (const o of e)
for (const r of o?.relationships?.getAssociations?.() ?? [])
r?.parentId && i.add(r.parentId), r?.childId && i.add(r.childId);
const s = [];
for (const o of e) {
if (!o || o === this.node || o === t) continue;
const r = o.options || {};
if (r.isComment || r.hidden) continue;
const a = Number(r.width), l = Number(r.height);
if (!(a > 0) || !(l > 0)) continue;
const c = r.textYAlign === "top" && r.text ? { text: r.text, fontSize: r.fontSize, lineHeight: r.lineHeight, textXAlign: r.textXAlign, textYAlign: "top" } : null;
s.push({ x: Number(r.x) || 0, y: Number(r.y) || 0, width: a, height: l, ...r.groupId && { group: String(r.groupId) }, ...r.groupId && i.has(r.id) && { linked: !0 }, ...c });
}
return s;
}
applyLineAppearance(t, e) {
const i = t?.connector;
if (i?.attr && (i.attr(
"stroke-dasharray",
Ch(e.lineDash, e.lineWidth || this.options.strokeWidth || 3)
), i.attr("stroke-linecap", e.lineDash === "dotted" ? "round" : null), e.lineOpacity != null && i.attr("stroke-opacity", e.lineOpacity), e.lineEffect !== void 0)) {
const s = {
dropShadow: "drop-shadow(3px 3px 4px rgba(0,0,0,0.3))",
postItNote: "drop-shadow(0 4px 2px rgba(0,0,0,0.5))",
blur: "blur(2px)"
};
i.attr("filter", s[e.lineEffect] || null), e.lineEffect === "pencil" && this.node?.filters?.applyTo?.("pencil", i);
}
}
setConnectionAnchor(t, e, i) {
const s = this.getConnection(t);
return s ? (e === "source" ? s.sourceAnchor = i : s.targetAnchor = i, s.connectable?.setAttachmentAnchor?.(e, i), !0) : !1;
}
endState(t, e) {
const i = this.connections.get(t), s = i?.connectable;
return s ? (e === "source" ? s.source : s.target)?._isPhantomRect || e === "target" && i._phantom ? "free" : (e === "source" ? s.sourceAnchor : s.targetAnchor) ? "pinned" : "follow" : null;
}
currentAnchor(t, e) {
const i = this.connections.get(t);
if (!i || this.endState(t, e) === "free") return null;
const o = (e === "source" ? i.source : i.target)?.options || {}, r = e === "source" ? i.connectable?.sourceAnchor : i.connectable?.targetAnchor;
if (r) return { x: r.x, y: r.y };
try {
const a = i.connectable?.connector?.node, l = ye(a, () => a.getPointAtLength(e === "source" ? 0 : a.getTotalLength())), c = rn(
{ x: o.x || 0, y: o.y || 0, width: o.width || 1, height: o.height || 1, rotation: o.rotate?.rotationAngle || 0 },
{ x: l.x, y: l.y }
);
return Ne(c);
} catch {
return i.connectable?.getCurrentAnchor?.(e) ?? null;
}
}
setEnd(t, e, i) {
const s = this.connections.get(t), o = s?.source;
if (!s || o !== this.node || this.endState(t, e) === "free") return !1;
const r = i === "follow" ? null : i === "pinned" ? this.currentAnchor(t, e) : Ne(i), a = e === "source" ? "sourceAnchor" : "targetAnchor";
return o.relationships?.applyLineProperty(s.id, a, r), this.slate.broadcast?.("onLinePropertiesChanged", { id: o.id, associationId: s.id, prop: a, val: r }), this.describeHandles(s), this.slate.scheduleSelectionFrame?.(), !0;
}
handleEndpointChange(t, e) {
const { which: i, targetNodeId: s, isPhantom: o, point: r } = e;
setTimeout(() => {
try {
this.applyEndDrop(t, i, o ? null : s, r);
} catch (a) {
console.warn("CONNECTOR_DEBUG: Failed to update model:", a);
}
}, 0);
}
applyEndDrop(t, e, i, s) {
const o = this.slate, r = t.source, a = r?.relationships, l = a?.getAssociations?.().find((w) => w.id === t.id);
if (!a || !l) return;
const c = l.id, h = i ? o.nodes?.one?.(i) : null, d = () => {
a.redraw?.(c), this.reselect(r.id, c);
}, u = (w) => {
if (!s) return null;
const v = w.options || {}, x = rn(
{ x: v.x || 0, y: v.y || 0, width: v.width || 1, height: v.height || 1, rotation: v.rotate?.rotationAngle || 0 },
s
);
return ir(x.x, x.y);
};
if (h && (o.capabilitiesOf?.(h)?.canConnect === !1 || !h.relationships)) return d();
const f = !!l.targetPoint, { parent: p, child: m, ...g } = l;
if (e === "target") {
if (!h)
return s ? (a.removeAssociation(c), a.addFloatingAssociation(
{ x: Math.round(s.x * 100) / 100, y: Math.round(s.y * 100) / 100 },
{ ...g, childId: f ? l.childId : void 0, targetAnchor: null }
), this.reselect(r.id, c)) : d();
if (h.id === r.id) return d();
const w = u(h);
if (!f && h.id === l.childId)
return a.applyLineProperty(c, "targetAnchor", w), o.broadcast?.("onLinePropertiesChanged", { id: r.id, associationId: c, prop: "targetAnchor", val: w }), d();
const { targetPoint: v, ...x } = g;
return a.removeAssociation(c), a.addAssociation(h, { ...x, childId: h.id, targetAnchor: w }), this.reselect(r.id, c);
}
if (!h) {
if (!s || f) return d();
const w = o.nodes?.one?.(l.childId);
return w?.relationships ? (a.removeAssociation(c), w.relationships.addFloatingAssociation(
{ x: Math.round(s.x * 100) / 100, y: Math.round(s.y * 100) / 100 },
{ ...Ah(g), parentId: w.id, childId: void 0 }
), this.reselect(w.id, c)) : d();
}
if (!f && h.id === l.childId) return d();
const b = u(h);
if (h.id === r.id)
return a.applyLineProperty(c, "sourceAnchor", b), o.broadcast?.("onLinePropertiesChanged", { id: r.id, associationId: c, prop: "sourceAnchor", val: b }), d();
a.removeAssociation(c);
const y = { ...g, parentId: h.id, sourceAnchor: b };
if (f) h.relationships.addFloatingAssociation(l.targetPoint, y);
else {
const w = o.nodes?.one?.(l.childId);
if (!w) return;
h.relationships.addAssociation(w, y);
}
this.reselect(h.id, c);
}
reselect(t, e) {
setTimeout(() => this.slate.selectLine?.(t, e), 0);
}
selectConnection(t) {
const e = this.connections.get(t);
return !e || e.source !== this.node ? !1 : (this.showLineCog(e, e.connectable, e.target?.id), !0);
}
describeHandles(t, e = !0) {
const i = t.connectable, s = (o) => {
const r = String(o?.options?.text ?? "").replace(/\s+/g, " ").trim();
return r ? `“${r.length > 40 ? r.slice(0, 39) + "…" : r}”` : "its note";
};
for (const o of ["source", "target"]) {
const a = (o === "source" ? i?.sourceHandle : i?.targetHandle)?.element?.node;
if (!a) continue;
const l = this.endState(t.id, o), c = o === "source" ? "Start of the line" : "End of the line", h = s(o === "source" ? t.source : t.target), d = l === "free" ? `${c}: free, on no note` : l === "pinned" ? `${c}: pinned to a spot on ${h}` : `${c}: follows ${h}`, u = l === "free" ? "Drag it onto a note to attach it there." : l === "pinned" ? "Arrow keys move it along the edge; Enter lets it follow the note again. Drag it onto a note's middle to follow, onto empty canvas to leave it free." : "Enter pins it where it is; the arrow keys pin it and move it along the edge. Drag it onto a note's edge to pin it there, or onto empty canvas to leave it free.";
a.setAttribute("role", "button"), a.setAttribute("tabindex", e ? "0" : "-1"), a.setAttribute("aria-label", d);
let f = a.querySelector("title");
f || (f = document.createElementNS("http://www.w3.org/2000/svg", "title"), a.appendChild(f)), f.textContent = `${d}. ${u}`, !a._sbEndKeys && (a._sbEndKeys = !0, a.addEventListener("keydown", (p) => {
const m = o, g = this.connections.get(t.id);
if (!g) return;
const b = p.key, y = this.endState(g.id, m);
if (b === "Enter" || b === " ") {
if (y === "free") return;
this.setEnd(g.id, m, y === "pinned" ? "follow" : "pinned");
} else if (b.startsWith("Arrow")) {
if (y === "free") return;
const w = this.currentAnchor(g.id, m);
if (!w) return;
this.setEnd(g.id, m, Sh(w, b, p.shiftKey ? hi / 5 : hi));
} else if (b === "Delete" || b === "Backspace")
this.slate.removeSelectedLine?.();
else if (b === "Escape")
this.slate.clearLineCog?.(), a.blur?.();
else
return;
p.preventDefault(), p.stopPropagation();
}));
}
}
wireHandleReveal(t) {
const e = () => [t.sourceHandle?.element, t.targetHandle?.element].filter(
(r) => r?.node
), i = () => [t.sourceHandle?.glyph, t.targetHandle?.glyph].filter((r) => r?.node), s = (r) => {
[...e(), ...i()].forEach((a) => {
r ? a.node.classList.add("connector-handle--revealed") : !t._handlesPinned && !t._handlesDragging && a.node.classList.remove("connector-handle--revealed");
});
};
t._revealHandles = s;
const o = () => e().forEach((r) => {
r._revealArmed || (r._revealArmed = !0, r.on?.("mouseenter", () => s(!0)), r.on?.("mouseleave", () => s(!1)), r.on?.("dragstart", () => {
t._handlesDragging = !0, s(!0);
}), r.on?.("dragend", () => {
t._handlesDragging = !1, t._handlesPinned || s(!1);
}));
});
[t.hitArea, t.connector].forEach((r) => {
r?.on?.("mouseenter", () => {
s(!0), o();
}), r?.on?.("mouseleave", () => s(!1));
});
}
showLineCog(t, e, i) {
const s = this.slate;
s.clearLineCog?.();
const o = e?.connector;
let r, a;
try {
const w = o.bbox();
r = w.cx, a = w.cy;
} catch {
return;
}
const l = s.markersContainer || s.canvas;
if (!l) return;
if (s.hostDrawsToolbar?.()) {
this.selectLineConnectable(e), s.setSelectedLine?.(this.node, t.id, i, e), this.describeHandles(t);
return;
}
const c = 15, h = 6, d = "#5b6472", u = [
{
key: "delete",
color: "#e5484d",
onClick: () => {
this.node.relationships?.removeAssociation?.(i), s.clearLineCog?.();
}
}
];
typeof s.options?.events?.onLineMenuRequested == "function" && u.push({
key: "cog",
color: d,
onClick: () => this.openLinePane(t, e, i)
});
const f = u.length, p = c * 2 + h, m = f * (c * 2) + (f - 1) * h, g = r - m / 2 + c, b = l.group().addClass("line-cog").addClass("line-toolbar");
b.rect(m + 14, c * 2 + 10).radius((c * 2 + 10) / 2).center(r, a).fill("#ffffff").stroke({ color: "#e3e5ea", width: 1 });
const y = this.node.constructor;
u.forEach((w, v) => {
const x = g + v * p, S = b.group().addClass(`line-tool-${w.key}`);
S.circle(c * 2).center(x, a).fill("#ffffff").attr("fill-opacity", 1e-3), y.drawToolIcon?.(S, w.key, x, a, w.color), S.attr("pointer-events", "all");
try {
S.node.style.cursor = "pointer";
} catch {
}
S.on("mousedown", (E) => E.stopPropagation?.()), S.on("click", (E) => {
E.stopPropagation?.(), w.onClick();
});
}), b.attr("pointer-events", "all"), s._activeLineCog = b, this.selectLineConnectable(e), s.setSelectedLine?.(this.node, t.id, i, e), this.describeHandles(t);
}
selectLineConnectable(t) {
const e = this.slate;
try {
t.selectConnector?.(), e._activeLineConnectable = t, t._handlesPinned = !0, t._revealHandles?.(!0);
} catch {
}
try {
e.markersContainer?.front?.();
} catch {
}
}
openLinePane(t, e, i) {
const s = this.node.slate?.options?.events;
if (!s?.onLineMenuRequested) return;
const o = this.node.relationships, r = o?.associations?.find((a) => a.childId === i) ?? o?.getAssociation?.(i) ?? t;
s.onLineMenuRequested(this.node, r, (a = {}) => {
if (r?.id && this.node.relationships)
for (const [l, c] of Object.entries(a))
this.node.relationships.applyLineProperty(
r.id,
l,
c
);
});
}
isEnabled() {
return this.isActive;
}
updateOptions(t) {
this.options = { ...this.options, ...t }, this.node.id;
}
}
function ys(n, t, e) {
return {
id: `${n}->${t}`,
parentId: n,
childId: t,
lineColor: "#666666",
lineOpacity: 1,
lineEffect: "",
lineType: "bezier",
lineCurveType: "cubic",
lineCurviness: 0.1,
lineWidth: 3,
isStraightLine: !1,
showParentArrow: !1,
showChildArrow: !0,
...e
};
}
class Eh {
constructor(t, e = {}) {
this.assocMap = /* @__PURE__ */ new Map(), this.isActive = !1, this.node = t, this.slate = t.slate, this.isActive = e.enabled ?? !0;
}
get associations() {
const t = this.node?.slate;
return Array.from(this.assocMap.values()).map((e) => ({
...e,
parent: t?.nodes?.one?.(e.parentId) ?? (e.parentId === this.node.id ? this.node : void 0),
child: t?.nodes?.one?.(e.childId) ?? (e.childId === this.node.id ? this.node : void 0)
}));
}
addAssociation(t, e) {
const i = ys(this.node.id, t.id, e), s = this.node.slate;
return !e?.id && (s?.capabilitiesOf?.(this.node).canConnect === !1 || s?.capabilitiesOf?.(t).canConnect === !1) || (e?.id || (i.id = this.unusedId(i.id)), this.assocMap.set(i.id, i), this.renderAssociation(i, t), this.node.slate?.broadcast?.("addRelationship", { ...i })), i;
}
removeAssociation(t) {
const e = this.assocMap.get(t), i = e ? [e] : Array.from(this.assocMap.values()).filter(
(s) => s.childId === t
);
if (i.length === 0)
return console.warn(
"RELATIONSHIP_DEBUG: not found:",
t
), !1;
for (const s of i)
this.node.connector && this.node.connector.disconnectById(s.id), this.assocMap.delete(s.id), s.id, this.node.slate?.broadcast?.("removeRelationship", {
parentId: this.node.id,
childId: s.childId,
id: s.id
});
return !0;
}
removeAll() {
const t = Array.from(this.assocMap.keys());
for (const e of t)
this.removeAssociation(e);
}
applyLineProperty(t, e, i) {
let s = this.assocMap.get(t);
if (!s) {
for (const r of this.assocMap.values())
if (r.id === t) {
s = r;
break;
}
}
if (!s) return !1;
const o = s.id;
if (s[e] = i, e === "sourceAnchor" || e === "targetAnchor") {
const r = e === "sourceAnchor" ? "source" : "target";
this.node.connector?.getConnections?.().find((l) => l.id === o)?.connectable?.setAttachmentAnchor?.(r, i);
} else
this.node.connector?.updateConnection(o, { [e]: i });
return !0;
}
updateAssociationsWith(t) {
for (const [e, i] of this.assocMap)
Object.assign(i, t), this.node.connector && this.node.connector.updateConnection(i.id, {
lineColor: i.lineColor,
lineWidth: i.lineWidth,
lineOpacity: i.lineOpacity,
lineEffect: i.lineEffect,
lineDash: i.lineDash
});
}
refresh() {
this.node.id;
}
refreshOwnRelationships() {
for (const [t, e] of this.assocMap)
if (this.slate.nodes.one(e.childId) && this.node.connector) {
const s = `${this.node.id}->${e.childId}`;
this.node.connector.updateConnection(s, {
lineColor: e.lineColor,
lineWidth: e.lineWidth,
lineOpacity: e.lineOpacity,
lineEffect: e.lineEffect,
lineDash: e.lineDash
});
}
}
getAssociations() {
return Array.from(this.assocMap.values());
}
getAssociation(t) {
return this.assocMap.get(`${this.node.id}->${t}`);
}
hasAssociationId(t) {
return this.assocMap.has(t);
}
hasAssociations() {
return this.assocMap.size > 0;
}
count() {
return this.assocMap.size;
}
serialize() {
return {
associations: Array.from(this.assocMap.values())
};
}
enable() {
this.isActive = !0;
}
disable() {
this.isActive = !1;
}
isEnabled() {
return this.isActive;
}
destroy() {
this.removeAll(), this.disable(), this.assocMap.clear(), this.node = null, this.slate = null;
}
unusedId(t) {
const e = this.slate?.nodes?.allNodes || [], i = (o) => this.assocMap.has(o) || e.some((r) => r && r !== this.node && r.relationships !== this && r.relationships?.hasAssociationId?.(o));
if (!i(t)) return t;
let s = 2;
for (; i(`${t}~${s}`); ) s++;
return `${t}~${s}`;
}
renderAssociation(t, e) {
if (!this.node.connector) return;
this.node.connector.isEnabled() || this.node.connector.enable();
const i = {
connectionId: t.id,
lineColor: t.lineColor,
lineWidth: t.lineWidth,
lineOpacity: t.lineOpacity,
lineEffect: t.lineEffect,
lineDash: t.lineDash,
lineType: t.lineType,
lineCurviness: t.lineCurviness,
lineCurveType: t.lineCurveType,
showParentArrow: t.showParentArrow,
showChildArrow: t.showChildArrow,
sourceAnchor: t.sourceAnchor,
targetAnchor: t.targetAnchor,
label: t.label,
labelPosition: t.labelPosition,
labelFontSize: t.labelFontSize
};
if (t.targetPoint) {
this.node.connector.connectToPoint(
t.targetPoint,
t.childId,
i
);
return;
}
e && this.node.connector.connectTo(e, i);
}
redraw(t) {
const e = this.assocMap.get(t);
return !e || !this.node.connector ? !1 : (this.node.connector.disconnectById(e.id), this.renderAssociation(e, e.targetPoint ? null : this.slate.nodes.one(e.childId)), !0);
}
addFloatingAssociation(t, e) {
const i = e?.childId || `__free_${Math.random().toString(36).slice(2, 10)}`, s = ys(this.node.id, i, {
...e,
parentId: this.node.id,
childId: i,
targetPoint: t,
targetAnchor: null
});
return e?.id || (s.id = this.unusedId(s.id)), this.assocMap.set(s.id, s), this.renderAssociation(s, null), this.node.slate?.broadcast?.("addRelationship", { ...s }), s;
}
}
const bs = 64;
function Nn(...n) {
const [t, e] = n.map((s) => s > 0 && s < 1 / 0 ? s : 1), i = Math.max(t, e);
return [t / i * bs, e / i * bs];
}
class Th {
constructor(t) {
this.patternElement = null, this.imageUrl = "", this.origWidth = 0, this.origHeight = 0, this.preserveAspectRatio = !0, this.node = t;
}
set(t, e, i, s = !0) {
if (typeof t != "string") return;
const o = this.node.options;
this.imageUrl = o.image = t, this.origWidth = o.imageOrigWidth = e || o.width || 100, this.origHeight = o.imageOrigHeight = i || o.height || 60, this.preserveAspectRatio = o.imageFit !== "cover" && s, this.render();
}
clear() {
this.patternElement?.remove(), this.patternElement = null, this.imageUrl = "", this.node.options.image = void 0, (this.node.contentPath ?? this.node.backgroundRect)?.fill(this.node.options.backgroundColor || "#f0f0f0");
}
destroy() {
this.clear(), this.node = null;
}
update() {
this.render();
}
fit() {
if (!this.patternElement) return;
const t = this.node.options, i = String(t.vectorPath || t.shape).toLowerCase() === "circle" ? Nn(1, 1) : Nn(t.width || 100, t.height || 60), [s, o] = Nn(this.origWidth, this.origHeight), r = (this.preserveAspectRatio ? Math.min : Math.max)(i[0] / s, i[1] / o), a = s * r, l = o * r;
this.patternElement.attr("viewBox", [0, 0, ...i].join(" ")).findOne("image")?.attr({ x: (i[0] - a) / 2, y: (i[1] - l) / 2, width: a, height: l });
}
hasImage() {
return !!this.imageUrl;
}
render() {
const t = this.node.contentPath ?? this.node.backgroundRect;
if (!(!this.imageUrl || !t))
try {
const e = this.node.svgGroup.root()?.defs();
if (!e) return;
this.patternElement?.remove(), this.patternElement = e.pattern(1, 1, (i) => {
i.image(this.imageUrl).attr("preserveAspectRatio", this.preserveAspectRatio ? "xMidYMid meet" : "xMidYMid slice");
}).attr({ patternUnits: "objectBoundingBox", preserveAspectRatio: "none", width: "100%", height: "100%" }), this.fit(), t.fill(this.patternElement);
} catch (e) {
console.warn("NODE_DEBUG: not drawn:", e);
}
}
}
const F = {}, kh = () => F.lineTool ?? null, Nh = async () => F.lineTool ?? (F.lineTool = await import("./canvas-LineTool-sUCXoPGM.mjs")), Rh = () => F.birdsEye ?? null, Oh = async () => F.birdsEye ?? (F.birdsEye = await import("./canvas-BirdsEye-DunhhsCv.mjs")), Ph = () => F.undoRedo ?? null, Ih = async () => F.undoRedo ?? (F.undoRedo = await import("./canvas-UndoRedo-DfROTg6o.mjs")), Lh = () => F.mediaInput ?? null, Dh = async () => F.mediaInput ?? (F.mediaInput = await import("./canvas-MediaInput-XqHcry3E.mjs")), Gh = () => F.contextMenu ?? null, zh = async () => F.contextMenu ?? (F.contextMenu = await import("./canvas-ContextMenu-CbZKxm6q.mjs")), Bh = () => F.keyboard ?? null, Fh = async () => F.keyboard ?? (F.keyboard = await import("./canvas-Keyboard-CRVbkaJH.mjs")), Hh = () => F.presentation ?? null, $h = async () => F.presentation ?? (F.presentation = await import("./canvas-Presentation-8MAY4MlS.mjs")), Uh = () => F.mediaNote ?? null, Yh = async () => F.mediaNote ?? (F.mediaNote = await import("./canvas-MediaNote-hXE7umJz.mjs")), Kf = () => F.artworkDraw ?? null, Qf = async () => F.artworkDraw ?? (F.artworkDraw = await import("./canvas-ArtworkDraw-CZqkXeqd.mjs")), jh = () => F.exportModes ?? null, Wh = async () => F.exportModes ?? (F.exportModes = await import("./canvas-exportModes-Dklg3bIz.mjs")), tt = (n, t) => console.warn(`DRAG_POLICY: ${n} threw:`, t), Rn = Object.freeze({
canMove: !0,
canResize: !0,
canRotate: !0,
canDelete: !0,
canDuplicate: !0,
canConnect: !0,
canEditText: !0,
canSelect: !0,
persist: !0,
exportable: !0
}), ws = Object.freeze({
canMove: !0,
canResize: !1,
canRotate: !1,
canDelete: !1,
canDuplicate: !1,
canConnect: !1,
canEditText: !1,
canSelect: !0,
persist: !1,
exportable: !0
});
function On() {
try {
return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
} catch {
return !1;
}
}
function Xh(n, t) {
for (const e of n) {
let i;
try {
i = e.governs(t);
} catch (s) {
tt("governs", s), i = !0;
}
if (i)
return {
policy: e,
capabilities: i === !0 ? ws : { ...ws, ...i }
};
}
return null;
}
function qh(n, t, e = 0) {
let i = null;
for (const s of t) {
const o = s?.options;
if (!o) continue;
const r = o.width || 0, a = o.height || 0, l = (o.x || 0) + r / 2, c = (o.y || 0) + a / 2;
let h = n.x - l, d = n.y - c;
const u = o.rotate?.rotationAngle || 0;
if (u) {
const f = -u * Math.PI / 180, p = h * Math.cos(f) - d * Math.sin(f), m = h * Math.sin(f) + d * Math.cos(f);
h = p, d = m;
}
Math.abs(h) > r / 2 + e || Math.abs(d) > a / 2 + e || (!i || Vh(s, i)) && (i = s);
}
return i;
}
function Vh(n, t) {
const e = n.svgGroup?.node, i = t.svgGroup?.node;
return !e || !i || typeof i.compareDocumentPosition != "function" ? !0 : (i.compareDocumentPosition(e) & 4) !== 0;
}
const je = /* @__PURE__ */ new Set(), te = /* @__PURE__ */ new Map(), Zh = /* @__PURE__ */ new Set([
"arial",
"arial, sans-serif",
"helvetica",
"helvetica, sans-serif",
"times new roman",
"times",
"courier",
"courier new",
"georgia",
"verdana",
"tahoma",
"trebuchet ms",
"sans-serif",
"serif",
"monospace",
"cursive",
"fantasy"
]);
function Kh(n) {
const t = typeof document < "u" ? document.fonts : null;
if (!t || typeof t.forEach != "function" || typeof t.load != "function") return !1;
const e = n.toLowerCase();
let i = !1;
try {
t.forEach((s) => {
String(s?.family ?? "").replace(/['"]/g, "").trim().toLowerCase() === e && (i = !0);
});
} catch {
return !1;
}
return i;
}
function or(n) {
const t = n.trim(), e = t.toLowerCase();
if (Zh.has(e) || je.has(e))
return Promise.resolve();
if (te.has(e))
return te.get(e);
const i = new Promise((s, o) => {
if (typeof document > "u") {
s();
return;
}
const r = t.split(",")[0].trim().replace(/['"]/g, "");
try {
if (document.fonts?.check?.(`12px "${r}"`)) {
je.add(e), s();
return;
}
} catch {
}
if (Kh(r)) {
Promise.resolve(document.fonts.load(`12px "${r}"`)).catch(() => {
}).then(() => {
je.add(e), te.delete(e), s();
});
return;
}
const a = document.createElement("link");
a.rel = "stylesheet", a.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
r
)}:wght@300;400;500;600;700&display=swap`, a.onload = () => {
je.add(e), te.delete(e), s();
}, a.onerror = () => {
te.delete(e), console.warn("FONT_DEBUG: not loaded:", r), s();
}, document.head.appendChild(a);
});
return te.set(e, i), i;
}
async function Qh(n) {
const t = /* @__PURE__ */ new Set(), e = n.nodes?.allNodes || [];
for (const s of e)
s.options?.fontFamily && t.add(s.options.fontFamily);
const i = Array.from(t).map((s) => or(s));
await Promise.all(i), Array.from(t);
}
function Jh(n) {
const t = n.textXAlign === "left" ? "left" : n.textXAlign === "right" ? "right" : "center", e = n.textYAlign === "top" ? "flex-start" : n.textYAlign === "bottom" ? "flex-end" : "center";
return [
"display:flex",
`justify-content:${t === "left" ? "flex-start" : t === "right" ? "flex-end" : "center"}`,
`align-items:${e}`,
`text-align:${t}`
];
}
function td(n) {
try {
const e = n.slate?.governanceOf?.(n)?.policy?.placeholderOf?.(n);
return typeof e != "string" || !e ? null : (n.options.text || "") === e ? e : null;
} catch {
return null;
}
}
class ed {
constructor(t) {
this._inlineEditing = !1, this._inlineFO = null, this._inlineDiv = null, this._returnFocus = !1, this.node = t;
}
destroy() {
this._inlineEditing && this.cancelInline(), this.node = null;
}
isInlineEditing() {
return this._inlineEditing;
}
draft() {
const t = this._inlineDiv;
if (!this._inlineEditing || !t) return null;
let e = null;
try {
const i = window.getSelection();
if (i && i.rangeCount && t.contains(i.anchorNode)) {
const s = i.getRangeAt(0), o = s.cloneRange();
o.selectNodeContents(t), o.setEnd(s.startContainer, s.startOffset);
const r = o.toString().length;
e = { start: r, end: r + s.toString().length };
}
} catch {
}
return { text: (t.innerText || t.textContent || "").replace(/\n+$/, ""), selection: e, returnFocus: this._returnFocus };
}
startInline(t = {}) {
const e = this.node;
if (this._inlineEditing || !e || e.nestedSvg || e.options.ink || e.slate?.capabilitiesOf?.(e).canEditText === !1) return !1;
const i = e.svgGroup?.node;
if (!i) return !1;
const s = t.returnFocus ?? document.activeElement === i, o = e.options.width || 100, r = e.options.height || 60, l = document.createElementNS(
"http://www.w3.org/2000/svg",
"foreignObject"
);
l.setAttribute("x", "0"), l.setAttribute("y", "0"), l.setAttribute("width", String(o)), l.setAttribute("height", String(r)), l.style.overflow = "visible";
const c = t.text === void 0 ? td(e) : null, h = document.createElement("div");
if (h.setAttribute("contenteditable", "true"), h.className = "sb-inline-editor", h.textContent = t.text ?? (c ? "" : e.options.text || "") + (t.insert ?? ""), c && h.setAttribute("aria-placeholder", c), h.style.cssText = [
`width:${o}px`,
`height:${r}px`,
"box-sizing:border-box",
...Jh(e.options),
"outline:none",
"padding:4px",
"cursor:text",
"word-break:break-word",
"overflow:hidden",
"white-space:pre-wrap",
`font-family:${e.options.fontFamily || "Arial, sans-serif"}`,
`font-size:${e.options.fontSize || 14}px`,
`font-weight:${e.options.fontWeight === "bold" ? "bold" : "normal"}`,
`color:${e.options.fontColor || "#000000"}`
].map((p) => p.split(";")[0]).join(";"), c) {
const p = document.createElement("div");
p.style.cssText = `position:relative;width:${o}px;height:${r}px`;
const m = document.createElement("div");
m.className = "sb-inline-placeholder", m.setAttribute("aria-hidden", "true"), m.textContent = c, m.style.cssText = h.style.cssText + ";position:absolute;left:0;top:0;pointer-events:none;opacity:0.62", h.style.position = "relative";
const g = () => {
m.style.display = (h.textContent || "") === "" ? "" : "none";
};
h.addEventListener("input", g), h.addEventListener("compositionstart", () => {
m.style.display = "none";
}), h.addEventListener("compositionend", g), g(), p.appendChild(m), p.appendChild(h), l.appendChild(p);
} else
l.appendChild(h);
i.appendChild(l), this._inlineFO = l, this._inlineDiv = h, this._returnFocus = s, this._inlineEditing = !0, e.textElement?.hide?.();
const d = (p, m = !1) => {
if (!this._inlineEditing) return;
this._inlineEditing = !1;
const g = (h.innerText || "").replace(/\n+$/, ""), b = m && s && document.activeElement === h;
try {
l.remove();
} catch {
}
if (this._inlineFO = null, this._inlineDiv = null, e.textElement?.show?.(), b)
try {
i.focus({ preventScroll: !0 });
} catch {
}
const y = e.slate?.governanceOf?.(e);
if (y) {
const w = e.options.text || "";
if (!p || g === w) return;
let v;
try {
v = y.policy.onTextCommit?.(e, g, w);
} catch (S) {
tt("onTextCommit", S), v = !1;
}
if (v === !1) return;
const x = typeof v == "string" ? v : g;
(e.options.text || "") !== x && e.setText?.(x);
return;
}
if (p && g !== (e.options.text || "")) {
const w = {
type: "onNodeTextChanged",
data: { id: e.id, text: g }
}, v = e.slate, x = v?.collab;
x?.invoke ? (x.invoke(w), typeof v.broadcast == "function" ? v.broadcast("onNodeTextChanged", w.data) : x.send?.(w)) : e.setText?.(g), v?.offerFreeTextCommit?.(e);
}
}, u = new Set(t.heldKey ? [t.heldKey] : []);
h.addEventListener("keydown", (p) => {
if (p.stopPropagation(), p.repeat && !u.has(p.key)) {
p.preventDefault();
return;
}
u.add(p.key), p.key === "Enter" && !p.shiftKey ? (p.preventDefault(), d(!0, !0)) : p.key === "Escape" && (p.preventDefault(), d(!1, !0));
}), h.addEventListener("keyup", (p) => u.delete(p.key)), h.addEventListener("blur", () => d(!0));
for (const p of ["pointerdown", "mousedown", "touchstart"])
h.addEventListener(p, (m) => m.stopPropagation());
const f = () => {
try {
if (!h.isConnected) return;
h.focus(t.preventScroll ? { preventScroll: !0 } : void 0);
const p = document.createRange();
p.selectNodeContents(h);
const m = h.firstChild;
if (t.selection && m && m.nodeType === 3) {
const b = (m.textContent || "").length;
p.setStart(m, Math.min(t.selection.start, b)), p.setEnd(m, Math.min(Math.max(t.selection.end, t.selection.start), b));
} else (t.selection || t.caret === "end") && p.collapse(!1);
const g = window.getSelection();
g?.removeAllRanges(), g?.addRange(p);
} catch {
}
};
return f(), setTimeout(() => {
this._inlineEditing && this._inlineFO === l && document.activeElement !== h && f();
}, 0), !0;
}
cancelInline() {
if (this._inlineEditing) {
this._inlineEditing = !1;
try {
this._inlineFO?.remove();
} catch {
}
this._inlineFO = null, this._inlineDiv = null, this.node?.textElement?.show?.();
}
}
async set(t, e, i, s, o, r, a) {
t !== void 0 && (this.node.options.text = t), e !== void 0 && (this.node.options.fontSize = e), s !== void 0 && (this.node.options.fontColor = s), o !== void 0 && (this.node.options.textOpacity = o), r !== void 0 && (this.node.options.textXAlign = r), a !== void 0 && (this.node.options.textYAlign = a), i !== void 0 && i !== this.node.options.fontFamily && (this.node.options.fontFamily = i, await or(i)), this.applyText();
}
get() {
return {
text: this.node.options.text || "",
fontSize: this.node.options.fontSize || 14,
fontFamily: this.node.options.fontFamily || "Arial, sans-serif",
fontColor: this.node.options.fontColor || "#000000",
textOpacity: this.node.options.textOpacity ?? 1,
textXAlign: this.node.options.textXAlign || "center",
textYAlign: this.node.options.textYAlign || "middle"
};
}
calculateAutoOffset() {
if (!this.node.textElement)
return { x: 0, y: 0 };
try {
const t = this.node.textElement.bbox(), e = this.node.options.width || 100, i = this.node.options.height || 60;
return {
x: (e - t.width) / 2,
y: (i - t.height) / 2
};
} catch {
return { x: 0, y: 0 };
}
}
applyText() {
if (!this.node.textElement) return;
const { text: t, fontSize: e, fontFamily: i, fontColor: s, textOpacity: o } = this.node.options;
this.node.textElement.text(t || ""), this.node.textElement.font({
family: i || "Arial, sans-serif",
size: e || 14,
fill: s || "#000000",
opacity: o ?? 1
}), this.node.textElement.attr?.("font-weight", this.node.options.fontWeight === "bold" ? "bold" : null), typeof this.node.centerText == "function" && this.node.centerText(), this.node.slate?.options?.autoResizeNodesBasedOnText && this.autoResize();
}
autoResize() {
if (this.node.textElement)
try {
const t = this.node.textElement.bbox(), e = 20, i = t.width + e * 2, s = t.height + e * 2, o = this.node.options.width || 100, r = this.node.options.height || 60;
if (i > o || s > r) {
const a = Math.max(o, i), l = Math.max(r, s);
this.node.setSize(a, l);
}
} catch {
}
}
}
const nd = /* @__PURE__ */ new Set(["http:", "https:", "mailto:", "tel:"]);
function id(n) {
try {
const t = new URL(n.trim(), window.location?.href || void 0);
return nd.has(t.protocol) ? t.href : null;
} catch {
return null;
}
}
class sd {
constructor(t) {
this.linkData = null, this.node = t, t.options.link?.show && (this.linkData = { ...t.options.link });
}
set(t, e = !0) {
this.linkData = {
show: !0,
...t
}, this.node.options.link = { ...this.linkData }, this.node.updateLinkIndicator?.(), this.node.id, this.linkData, e && this.node.slate?.collab?.isCollabConnected() && this.node.slate.collab.send({
type: "onNodeLinkAdded",
data: {
id: this.node.id,
link: this.linkData
}
});
}
unset(t = !0) {
this.linkData = null, this.node.options.link = void 0, this.node.updateLinkIndicator?.(), this.node.id, t && this.node.slate?.collab?.isCollabConnected() && this.node.slate.collab.send({
type: "onNodeLinkRemoved",
data: { id: this.node.id }
});
}
get() {
return this.linkData;
}
hasLink() {
return this.linkData?.show === !0;
}
getType() {
return this.linkData?.type;
}
navigate(t) {
if (!this.linkData) return;
const e = this.node.slate?.options?.events?.onFollowLink;
if (typeof e == "function")
try {
if (e({ ...this.linkData }, t, this.node) === !0) return;
} catch (i) {
console.warn("LINKS: not followed", i);
}
switch (this.linkData.type) {
case "url":
if (this.linkData.data && typeof window < "u") {
const i = id(this.linkData.data);
i && window.open(i, "_blank", "noopener");
}
break;
case "currentSlate":
case "externalSlate":
this.linkData.data;
break;
}
}
destroy() {
this.linkData && this.unset(!1), this.linkData = null, this.node = null;
}
}
function od(n = 10) {
const t = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
let e = "";
for (let i = 0; i < n; i++)
e += t.charAt(Math.floor(Math.random() * t.length));
return e;
}
function rr(n) {
function t(a) {
return parseInt(a, 16) || 0;
}
function e(a) {
const l = t(a) / 255;
return l <= 0.03928 ? l / 12.92 : Math.pow((l + 0.055) / 1.055, 2.4);
}
function i(a) {
return 0.2126 * e(a.substr(1, 2)) + 0.7152 * e(a.substr(3, 2)) + 0.0722 * e(a.substr(-2));
}
function s(a, l) {
const c = i(a), h = i(l);
return (Math.max(c, h) + 0.05) / (Math.min(c, h) + 0.05);
}
const o = s(n || "#fff", "#ffffff"), r = s(n || "#fff", "#000000");
return o > r ? "#ffffff" : "#000000";
}
function rd(n, t) {
const e = (o) => {
const r = (o || "").replace("#", "");
if (r.length < 6) return 0;
const a = (d) => {
const u = d / 255;
return u <= 0.03928 ? u / 12.92 : Math.pow((u + 0.055) / 1.055, 2.4);
}, l = a(parseInt(r.substr(0, 2), 16) || 0), c = a(parseInt(r.substr(2, 2), 16) || 0), h = a(parseInt(r.substr(4, 2), 16) || 0);
return 0.2126 * l + 0.7152 * c + 0.0722 * h;
}, i = e(n), s = e(t);
return (Math.max(i, s) + 0.05) / (Math.min(i, s) + 0.05);
}
const Yt = "0.6s cubic-bezier(0.4, 0, 0.2, 1) both", yn = {
mystery: {
id: "sb-mystery",
types: ["text", "vect"],
display: "Mystery",
description: "Gentle fade in with a subtle zoom",
css: `.sb-animation-mystery{animation:sb-mystery ${Yt}}@keyframes sb-mystery{0%{opacity:0;transform:scale(1.2)}50%{opacity:.5;transform:scale(1.1)}100%{opacity:1;transform:scale(1)}}`
},
fadeSlideUp: {
id: "sb-fade-slide-up",
types: ["text", "vect"],
display: "Fade up",
description: "Smooth upward entrance",
css: `.sb-animation-fadeSlideUp{animation:sb-fade-slide-up ${Yt}}@keyframes sb-fade-slide-up{0%{opacity:0;transform:translateY(100%) rotateX(40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
},
fadeSlideDown: {
id: "sb-fade-slide-down",
types: ["text", "vect"],
display: "Fade down",
description: "Smooth downward entrance",
css: `.sb-animation-fadeSlideDown{animation:sb-fade-slide-down ${Yt}}@keyframes sb-fade-slide-down{0%{opacity:0;transform:translateY(-100%) rotateX(-40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
},
bumpUpIn: {
id: "sb-bump-up-in",
types: ["text", "vect"],
display: "Bump up",
description: "Playful bounce from below",
css: `.sb-animation-bumpUpIn{animation:sb-bump-up-in ${Yt}}@keyframes sb-bump-up-in{0%{opacity:0;transform:scale(.8) rotate(-3deg) translateY(100%)}55%{opacity:.8;transform:scale(1.1) rotate(2deg) translateY(-20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
},
bumpDownIn: {
id: "sb-bump-down-in",
types: ["text", "vect"],
display: "Bump down",
description: "Playful bounce from above",
css: `.sb-animation-bumpDownIn{animation:sb-bump-down-in ${Yt}}@keyframes sb-bump-down-in{0%{opacity:0;transform:scale(.8) rotate(3deg) translateY(-100%)}55%{opacity:.8;transform:scale(1.1) rotate(-2deg) translateY(20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
},
impactSlide: {
id: "sb-impact-slide",
types: ["text", "vect"],
display: "Impact slide",
description: "Fast slide with a firm landing",
css: ".sb-animation-impactSlide{animation:sb-impact-slide .6s cubic-bezier(.18,.89,.32,1.28) both}@keyframes sb-impact-slide{0%{opacity:0;transform:translateX(-200%) scale(2) skew(-25deg)}45%{opacity:1;transform:translateX(8%) scale(1.15) skew(8deg)}100%{opacity:1;transform:translateX(0) scale(1) skew(0)}}"
},
powerSmash: {
id: "sb-power-smash",
types: ["text", "vect"],
display: "Power smash",
description: "Dramatic drop with a spring finish",
css: ".sb-animation-powerSmash{animation:sb-power-smash .6s cubic-bezier(.68,-.6,.32,1.6) both}@keyframes sb-power-smash{0%{opacity:0;transform:translateY(-150%) scale(.2)}25%{opacity:1;transform:translateY(0) scale(1.5)}55%{transform:scale(.8) rotate(-3deg)}100%{opacity:1;transform:scale(1) rotate(0)}}"
},
torqueWarp: {
id: "sb-torque-warp",
types: ["text", "vect"],
display: "Torque warp",
description: "Elastic horizontal twist",
css: ".sb-animation-torqueWarp{animation:sb-torque-warp .6s cubic-bezier(.7,-.3,.1,1.3) both}@keyframes sb-torque-warp{0%{opacity:0;transform:translateX(-100%) scaleX(.1) skew(45deg)}45%{opacity:1;transform:translateX(10%) scaleX(1.3) skew(-12deg)}100%{opacity:1;transform:translateX(0) scaleX(1) skew(0)}}"
},
unroll: {
id: "sb-unroll",
types: ["text", "vect"],
display: "Unroll",
description: "Unfurls from the top",
css: ".sb-animation-unroll{transform-origin:top;animation:sb-unroll .6s cubic-bezier(.33,1,.68,1) both}@keyframes sb-unroll{0%{opacity:0;transform:rotateX(-180deg) scaleY(.1)}60%{opacity:.8;transform:rotateX(-35deg) scaleY(.8)}100%{opacity:1;transform:rotateX(0) scaleY(1)}}"
},
smoke: {
id: "sb-smoke",
types: ["text", "vect"],
display: "Smoke",
description: "Soft blurred emergence",
css: `.sb-animation-smoke{animation:sb-smoke ${Yt}}@keyframes sb-smoke{0%{opacity:0;transform:scale(1.5) rotate(5deg);filter:blur(10px)}55%{opacity:.75;transform:scale(1.1) rotate(-2deg);filter:blur(3px)}100%{opacity:1;transform:scale(1);filter:blur(0)}}`
},
fractured: {
id: "sb-fractured",
types: ["text", "vect"],
display: "Fractured",
description: "Sharp geometric reveal",
css: `.sb-animation-fractured{animation:sb-fractured ${Yt}}@keyframes sb-fractured{0%{opacity:0;clip-path:polygon(50% 50%,50% 50%,50% 50%);transform:rotate(45deg) scale(.3)}55%{opacity:.7;clip-path:polygon(10% 0,90% 0,100% 100%,0 100%);transform:rotate(-8deg) scale(1.1)}100%{opacity:1;clip-path:polygon(0 0,100% 0,100% 100%,0 100%);transform:rotate(0) scale(1)}}`
},
flux: {
id: "sb-flux",
types: ["text", "vect"],
display: "Flux",
description: "Spinning elastic entrance",
css: ".sb-animation-flux{animation:sb-flux .6s cubic-bezier(.68,-.6,.32,1.6) both}@keyframes sb-flux{0%{opacity:0;transform:scale(.1) rotate(180deg)}55%{opacity:.7;transform:scale(1.3) rotate(-25deg)}100%{opacity:1;transform:scale(1) rotate(0)}}"
},
springy: {
id: "sb-springy",
types: ["text", "vect"],
display: "Springy",
description: "Bouncy diagonal entrance",
css: ".sb-animation-springy{animation:sb-springy .7s cubic-bezier(.37,0,.63,1) both}@keyframes sb-springy{0%{opacity:0;transform:scale(1.8) translate(80px,-80px)}35%{opacity:.5;transform:scale(.8) translate(-20px,20px)}70%{opacity:.8;transform:scale(1.1) translate(6px,-6px)}100%{opacity:1;transform:scale(1) translate(0,0)}}"
},
breathe: {
id: "sb-breathe-slow",
types: ["vect"],
display: "Breathe",
description: "Subtle continuous breathing",
isInfinite: !0,
css: ".sb-animation-breathe{animation:sb-breathe 4s ease-in-out infinite}@keyframes sb-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}"
},
pulse: {
id: "sb-pulse",
types: ["vect"],
display: "Pulse",
description: "Strong continuous pulse",
isInfinite: !0,
css: ".sb-animation-pulse{animation:sb-pulse .7s ease-in-out infinite}@keyframes sb-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.09)}}"
},
rotate: {
id: "sb-rotate",
types: ["vect"],
display: "Rotate",
description: "Smooth continuous rotation",
isInfinite: !0,
css: ".sb-animation-rotate{animation:sb-rotate 8s linear infinite}@keyframes sb-rotate{to{transform:rotate(360deg)}}"
}
}, ad = ".sb-node-animation{transform-box:fill-box;transform-origin:center}", Ui = "data-sb-animation-host", ld = "http://www.w3.org/2000/svg";
function cd(n, t) {
return t.css + `svg.${ji(n)}{animation:none}`;
}
function ar(n) {
return !!n && n.tagName?.toLowerCase() === "svg" && !!n.ownerSVGElement;
}
function Yi(n) {
const e = (n?.node ?? n)?.parentNode;
return e && e.nodeType === 1 && e.hasAttribute?.(Ui) ? e : null;
}
function hd(n) {
const t = Yi(n);
if (t) return t;
const e = n.ownerDocument.createElementNS(ld, "g");
return e.setAttribute(Ui, "1"), n.parentNode.insertBefore(e, n), e.appendChild(n), e;
}
function dd(n) {
const t = Yi(n);
!t || !t.parentNode || (t.parentNode.insertBefore(n, t), t.remove());
}
function ud(n) {
const t = Yi(n);
n?.remove?.(), t?.remove();
}
function fd(n) {
if (!n || typeof n.getScreenCTM != "function") return null;
const t = n.getScreenCTM();
if (!t) return null;
try {
let e = n;
for (; e && e.nodeType === 1; ) {
if (e.hasAttribute?.(Ui)) {
const i = e, s = i.getScreenCTM(), o = i.parentNode?.getScreenCTM?.();
return !s || !o ? t : o.multiply(s.inverse()).multiply(t);
}
if (e.tagName?.toLowerCase() === "svg" && !e.ownerSVGElement) break;
e = e.parentNode;
}
if (n.classList?.contains("sb-node-animation") && !ar(n)) {
const i = n.parentNode?.getScreenCTM?.();
if (!i) return t;
const s = n.transform?.baseVal?.consolidate?.()?.matrix;
return s ? i.multiply(DOMMatrix.fromMatrix(s)) : i;
}
} catch {
}
return t;
}
function pd() {
return { ...yn };
}
function ji(n) {
return `sb-animation-${n}`;
}
function md(n) {
const e = n?.root?.()?.defs?.();
if (!e || e.findOne?.("#sb-node-animation-styles")) return;
const i = e.element("style").id("sb-node-animation-styles");
i.attr("type", "text/css"), i.node.textContent = ad + Object.entries(yn).map(([s, o]) => cd(s, o)).join("");
}
function gd(n, t) {
if (!n || !yn[t]) return !1;
md(n), lr(n);
const e = n.node;
if (e) {
const i = ["sb-node-animation", ji(t)];
if (ar(e) && e.parentNode) {
const s = hd(e);
s.getBBox?.(), s.classList.add(...i);
} else
e.getBBox?.();
e.classList.add(...i);
}
return !0;
}
function lr(n) {
const t = n?.node;
if (t) {
for (const e of Object.keys(yn)) t.classList.remove(ji(e));
t.classList.remove("sb-node-animation"), dd(t);
}
}
let j = null, Pn = null;
function yd() {
return Pn ?? (Pn = import("./canvas-Paint-DEnpMLsO.mjs").then(
(n) => j = n,
(n) => {
throw Pn = null, console.warn("SLATE: the paint could not load", n), n;
}
)), Pn;
}
const Tt = (n) => void yd().then(n, () => {
}), cr = (n) => !!(n && (n.fillGradient || n.glow || n.elevation && n.elevation !== "e0"));
function bd(n) {
return j ? j.contrastColorOf(n) : (n?.fillGradient && Tt(() => {
}), n?.backgroundColor);
}
function wd(n) {
if (j) return j.refreshNotePaint(n);
cr(n?.options) && Tt((t) => t.refreshNotePaint(n));
}
function vs(n) {
j?.removeNotePaint(n);
}
function vd(n) {
if (j) return j.resizeNotePaint(n);
cr(n?.options) && Tt((t) => t.resizeNotePaint(n));
}
function xd(n, t) {
return j ? j.paintGradientFill(n, t) : (n?.options?.fillGradient && Tt((e) => e.refreshNotePaint(n)), !1);
}
function In(n) {
if (j) return j.paintShapeFilter(n);
Tt((t) => t.paintShapeFilter(n));
}
function _d(n, t) {
if (j) return j.applyPaintPackage(n, t);
Tt((e) => e.applyPaintPackage(n, t));
}
function Sd(n, t) {
if (j) return j.paintBackdrop(n, t);
Array.isArray(t) && t.length && Tt((e) => e.paintBackdrop(n, t));
}
function Ad(n, t) {
if (j) return j.effectFilterId(n, t);
const e = n?.attr?.("filter");
return Tt((i) => {
if (n?.attr?.("filter") !== e) return;
const s = i.effectFilterId(n, t);
s && n.attr("filter", `url(#${s})`);
}), null;
}
function Cd(n, t, e) {
return j ? j.withBackgroundGrain(n, t) : (Number(t?.opacity) > 0 && e && Tt(() => e()), n);
}
const Ln = (n) => !!(n?.options?.glow || n?.options?.elevation && n.options.elevation !== "e0"), mt = /* @__PURE__ */ new Map(), hr = (n) => {
try {
n.attr("filter", null);
} catch {
}
}, Md = (n, t) => ({
name: n,
types: ["text", "vect", "image", "line"],
apply: (e) => {
try {
e.attr("filter", t);
} catch {
}
},
remove: hr
}), Wi = (n, t, e) => ({
name: n,
types: t,
apply: (i) => {
try {
i.attr("filter", e);
const s = Ad(i, n);
s && i.attr("filter", `url(#${s})`);
} catch {
}
},
remove: hr
}), dr = ["text", "vect", "image", "line"];
mt.set("dropShadow", Wi("dropShadow", dr, "drop-shadow(3px 3px 4px rgba(0,0,0,0.3))"));
mt.set("blur", Md("blur", "blur(2px)"));
mt.set("outline", {
name: "outline",
types: ["text", "vect"],
apply: (n) => {
try {
const t = n.attr("stroke"), e = n.attr("stroke-width");
n.data("original-stroke", t || "#333"), n.data("original-stroke-width", e || 2);
const i = n.attr("fill"), s = typeof i == "string" && /^#[0-9a-fA-F]{3,6}$/.test(i) ? rr(i) : "#ffffff";
n.stroke({ color: s, width: 3 }), n.type === "text" && n.attr("paint-order", "stroke");
} catch {
}
},
remove: (n) => {
try {
n.stroke({
color: n.data("original-stroke") || "#333",
width: n.data("original-stroke-width") || 2
}), n.attr("paint-order", null);
} catch {
}
}
});
mt.set("postItNote", Wi("postItNote", dr, "drop-shadow(0 4px 2px rgba(0,0,0,0.5))"));
mt.set("pencil", Wi("pencil", ["text", "vect", "image"], null));
class Ed {
constructor(t) {
this.activeFilters = /* @__PURE__ */ new Set(), this.hidden = !1, this.node = t;
}
apply(t, e = "both") {
const i = mt.get(t);
if (!i) {
console.warn("NODE_DEBUG: Unknown type:", t);
return;
}
(e === "vect" || e === "both") && this.node.backgroundRect && (i.apply(this.node.backgroundRect), Ln(this.node) && In(this.node)), (e === "text" || e === "both") && this.node.textElement && i.apply(this.node.textElement), this.activeFilters.add(t), this.node.options.filters || (this.node.options.filters = {}), (e === "vect" || e === "both") && (this.node.options.filters.vect = t), (e === "text" || e === "both") && (this.node.options.filters.text = t), this.node.id;
}
remove(t) {
const e = mt.get(t);
e && (this.node.backgroundRect && (e.remove(this.node.backgroundRect), Ln(this.node) && In(this.node)), this.node.textElement && e.remove(this.node.textElement), this.activeFilters.delete(t));
}
removeAll() {
for (const t of this.activeFilters)
this.remove(t);
this.activeFilters.clear();
}
applyAnimation(t, e) {
const i = e === "text" ? this.node.textElement : this.node.backgroundRect;
return gd(i, t) ? (this.node.options.animations || (this.node.options.animations = {}), this.node.options.animations[e] = t, !0) : !1;
}
removeAnimation(t) {
const e = t === "text" ? this.node.textElement : this.node.backgroundRect;
lr(e), this.node.options.animations && (this.node.options.animations[t] = void 0);
}
toggleVisibility(t) {
if (this.hidden = t, t)
for (const e of this.activeFilters) {
const i = mt.get(e);
i && (this.node.backgroundRect && i.remove(this.node.backgroundRect), this.node.textElement && i.remove(this.node.textElement));
}
else
for (const e of this.activeFilters) {
const i = mt.get(e);
i && (this.node.backgroundRect && i.apply(this.node.backgroundRect), this.node.textElement && i.apply(this.node.textElement));
}
this.node.backgroundRect && Ln(this.node) && In(this.node);
}
getActive() {
return Array.from(this.activeFilters);
}
isActive(t) {
return this.activeFilters.has(t);
}
applyTo(t, e) {
mt.get(t)?.apply(e);
}
destroy() {
this.removeAll(), this.activeFilters.clear(), this.hidden = !1, this.node = null;
}
}
function Td() {
const n = {};
for (const [t, e] of mt)
n[t] = { types: e.types || ["text", "vect"] };
return n;
}
class kd {
constructor(t, e = {}) {
this.isOpen = !1, this.node = t, this.slate = t.slate, this.options = {
enabled: !0,
...e
};
}
open() {
if (!this.options.enabled || this.node.options.allowMenu === !1) return;
const t = this.getVisibleTabs();
this.slate.options.events?.onMenuRequested ? (this.isOpen = !0, this.slate.options.events.onMenuRequested(this.node, (e) => {
this.isOpen = !1, this.node.id;
})) : this.isOpen = !1, this.node.id;
}
close() {
this.isOpen = !1;
}
isMenuOpen() {
return this.isOpen;
}
getVisibleTabs() {
const t = [], e = this.node.options;
return e.showColorTab !== !1 && t.push("color"), e.showTextTab !== !1 && t.push("text"), e.showShapeTab !== !1 && t.push("shape"), e.showImageTab !== !1 && t.push("image"), e.showEffectTab !== !1 && t.push("effect"), e.showAITab !== !1 && t.push("ai"), t;
}
enable() {
this.options.enabled = !0;
}
disable() {
this.options.enabled = !1, this.close();
}
isEnabled() {
return this.options.enabled;
}
destroy() {
this.close(), this.options.enabled = !1, this.node = null, this.slate = null;
}
}
const Nd = /* @__PURE__ */ new Map(), Rd = 10, _t = (n) => String(Math.round(n * 1e3) / 1e3);
function xs(n, t, e = Rd) {
const i = Math.max(0, Number(n) || 0), s = Math.max(0, Number(t) || 0), o = Math.max(0, Math.min(Number(e) || 0, i / 2, s / 2));
if (!o) return `M 0 0 H ${_t(i)} V ${_t(s)} H 0 Z`;
const r = _t(o), a = (l, c) => `A ${r} ${r} 0 0 1 ${_t(l)} ${_t(c)}`;
return [
`M ${r} 0`,
`H ${_t(i - o)}`,
a(i, o),
`V ${_t(s - o)}`,
a(i - o, s),
`H ${r}`,
a(0, s - o),
`V ${r}`,
a(o, 0),
"Z"
].join(" ");
}
function _s(n, t, e) {
if (!n?.pathAt) return null;
const i = Number(t), s = Number(e);
return !(i > 0) || !(s > 0) ? null : { path: n.pathAt(i, s), viewBox: `0 0 ${_t(i)} ${_t(s)}` };
}
const Z = Nd;
Z.set("rectangle", {
path: "M 0 0 H 100 V 60 H 0 Z",
defaultWidth: 100,
defaultHeight: 60,
viewBox: "0 0 100 60"
});
const Od = 3 / 16, We = /* @__PURE__ */ new Map();
function Ss(n) {
const t = String(n || "").trim();
if (!t) return !1;
const e = We.get(t);
if (e !== void 0) return e;
let i = !1;
try {
i = Pd(t, Od);
} catch {
i = !1;
}
return We.size > 500 && We.clear(), We.set(t, i), i;
}
function Pd(n, t) {
const { subpaths: e, points: i } = Qo(n);
if (e !== 1 || i.length < 16) return !1;
let s = 1 / 0, o = 1 / 0, r = -1 / 0, a = -1 / 0;
for (const m of i) {
if (![m.x, m.y].every(Number.isFinite)) return !1;
s = Math.min(s, m.x), r = Math.max(r, m.x), o = Math.min(o, m.y), a = Math.max(a, m.y);
}
const l = r - s, c = a - o;
if (!(l > 0) || !(c > 0)) return !1;
const h = 0.012, d = t, u = i.map((m) => ({ u: (m.x - s) / l, v: (m.y - o) / c }));
for (const { u: m, v: g } of u) {
const b = m < d || m > 1 - d, y = g < d || g > 1 - d;
let w;
if (b && y) {
const v = Math.min(Math.max(m, d), 1 - d), x = Math.min(Math.max(g, d), 1 - d);
w = Math.abs(Math.hypot(m - v, g - x) - d);
} else
w = Math.min(Math.abs(m), Math.abs(1 - m), Math.abs(g), Math.abs(1 - g));
if (w > h) return !1;
}
const f = d * (1 - Math.SQRT1_2);
return [
[0.5, 0],
[1, 0.5],
[0.5, 1],
[0, 0.5],
[f, f],
[1 - f, f],
[1 - f, 1 - f],
[f, 1 - f]
].every(([m, g]) => u.some(({ u: b, v: y }) => Math.hypot(b - m, y - g) < 0.03));
}
Z.set("roundedrectangle", {
path: xs(100, 60),
defaultWidth: 100,
defaultHeight: 60,
hasRounding: !0,
viewBox: "0 0 100 60",
pathAt: (n, t) => xs(n, t)
});
Z.set("ellipse", {
path: "M 50 0 A 50 30 0 1 1 50 60 A 50 30 0 1 1 50 0 Z",
defaultWidth: 100,
defaultHeight: 60,
viewBox: "0 0 100 60"
});
Z.set("circle", {
path: "M 50 0 A 50 50 0 1 1 50 100 A 50 50 0 1 1 50 0 Z",
defaultWidth: 100,
defaultHeight: 100,
viewBox: "0 0 100 100"
});
Z.set("star", {
path: "M 50 0 L 61.8 38.2 L 100 38.2 L 69.1 61.8 L 80.9 100 L 50 76.4 L 19.1 100 L 30.9 61.8 L 0 38.2 L 38.2 38.2 Z",
defaultWidth: 100,
defaultHeight: 100,
viewBox: "0 0 100 100"
});
Z.set("triangle", {
path: "M 50 0 L 100 87 L 0 87 Z",
defaultWidth: 100,
defaultHeight: 87,
viewBox: "0 0 100 87"
});
Z.set("pentagon", {
path: "M 50 0 L 97.6 34.5 L 79.4 90.5 L 20.6 90.5 L 2.4 34.5 Z",
defaultWidth: 100,
defaultHeight: 95,
viewBox: "0 0 100 95"
});
Z.set("hexagon", {
path: "M 25 0 L 75 0 L 100 43.3 L 75 86.6 L 25 86.6 L 0 43.3 Z",
defaultWidth: 100,
defaultHeight: 87,
viewBox: "0 0 100 87"
});
Z.set("octagon", {
path: "M 29.3 0 L 70.7 0 L 100 29.3 L 100 70.7 L 70.7 100 L 29.3 100 L 0 70.7 L 0 29.3 Z",
defaultWidth: 100,
defaultHeight: 100,
viewBox: "0 0 100 100"
});
Z.set("trapezium", {
path: "M 20 0 L 80 0 L 100 60 L 0 60 Z",
defaultWidth: 100,
defaultHeight: 60,
viewBox: "0 0 100 60"
});
Z.set("parallelogram", {
path: "M 20 0 L 100 0 L 80 60 L 0 60 Z",
defaultWidth: 100,
defaultHeight: 60,
viewBox: "0 0 100 60"
});
Z.set("rarrow", {
path: "M 0 15 L 70 15 L 70 0 L 100 30 L 70 60 L 70 45 L 0 45 Z",
defaultWidth: 100,
defaultHeight: 60,
viewBox: "0 0 100 60"
});
Z.set("larrow", {
path: "M 100 15 L 30 15 L 30 0 L 0 30 L 30 60 L 30 45 L 100 45 Z",
defaultWidth: 100,
defaultHeight: 60,
viewBox: "0 0 100 60"
});
Z.set("diamond", {
path: "M 50 0 L 100 50 L 50 100 L 0 50 Z",
defaultWidth: 100,
defaultHeight: 100,
viewBox: "0 0 100 100"
});
Z.set("stickynote", {
path: "M1 1l18 0.1l-0.1 17.8s-15.5 0.4-17.6-1c-0.4-2.1-0.3-16.9-0.3-16.9z",
defaultWidth: 108,
defaultHeight: 108,
viewBox: "1 1 18 18"
});
function As(n) {
return Z.get(n.toLowerCase());
}
function Cs(n, t) {
if (t) {
const e = As(t);
if (e) return e;
if (t.trim().startsWith("M") || t.trim().startsWith("m"))
return Ss(t) ? Z.get("roundedrectangle") : {
path: t,
defaultWidth: 100,
defaultHeight: 60,
viewBox: "0 0 100 60"
};
}
if (n) {
const e = As(n);
if (e) return e;
if (n.trim().startsWith("M") || n.trim().startsWith("m"))
return Ss(n) ? Z.get("roundedrectangle") : {
path: n,
defaultWidth: 100,
defaultHeight: 60,
viewBox: "0 0 100 60"
};
}
}
const Id = (n) => typeof n == "string" && /^\s*[Mm]/.test(n);
function di(n) {
if (!Id(n)) return !1;
try {
const t = Ko(n);
if (![t.x, t.y, t.width, t.height].every(Number.isFinite)) return !1;
const e = Math.max(t.width, t.height, 1);
return Math.abs(t.x) > e || Math.abs(t.y) > e;
} catch {
return !1;
}
}
function Ms(n) {
if (!di(n)) return n;
try {
const t = Ko(n);
return th(n, `T${-t.x},${-t.y}`) || n;
} catch {
return n;
}
}
function Es(n) {
return n && (di(n.vectorPath) && (n.vectorPath = Ms(n.vectorPath)), di(n.shape) && (n.shape = Ms(n.shape)), n);
}
const it = Object.freeze({
maxInput: 8e3,
maxNormalized: 6e3,
maxSegments: 300,
maxParts: 24,
maxMagnitude: 1e4,
closeTolerance: 0.02,
minSideRatio: 0.05,
minFill: 0.08,
textBoxCap: 0.92,
minTextBox: 0.15,
maxName: 60,
maxPoints: 2400
}), Ld = {
empty: "The shape has no path.",
bad_character: "The shape path may hold only path commands and plain numbers.",
bad_syntax: "The shape path could not be read.",
too_long: `The shape path is too long (at most ${it.maxInput} characters).`,
too_many_segments: `The shape has too many segments (at most ${it.maxSegments}).`,
too_many_parts: `The shape has too many parts (at most ${it.maxParts}).`,
bad_number: `The shape path has a number out of range (at most ${it.maxMagnitude} either way).`,
not_closed: "Every part of the shape must be closed.",
degenerate: "The shape is too flat to hold a note.",
too_thin: "The shape is too thin to hold a note.",
bad_fill_rule: "The fill rule must be nonzero or evenodd.",
bad_name: `The shape needs a name of 1 to ${it.maxName} characters.`
};
class Q extends Error {
constructor(t) {
super(Ld[t]), this.code = t;
}
}
const Dd = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+-]*$/, Gd = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
function zd(n) {
const t = [], e = /([MmLlHhVvCcSsQqTtAaZz])|([+-]?(?:\d+\.?\d*|\.\d+))|([\s,]+)/y;
let i = 0;
for (; i < n.length; ) {
e.lastIndex = i;
const s = e.exec(n);
if (!s || s[0].length === 0) throw new Q("bad_syntax");
s[1] ? t.push(s[1]) : s[2] && t.push(s[2]), i = e.lastIndex;
}
return t;
}
function Bd(n) {
if (typeof n != "string" || !n.trim()) throw new Q("empty");
if (n.length > it.maxInput) throw new Q("too_long");
if (!Dd.test(n)) throw new Q("bad_character");
const t = zd(n), e = [];
let i = null, s = 0, o = 0, r = 0, a = 0, l = null, c = null, h = 0, d = "", u = 0;
const f = (b) => typeof b == "string" && /^[A-Za-z]$/.test(b), p = () => {
const b = t[h];
if (b === void 0 || f(b)) throw new Q("bad_syntax");
h++;
const y = Number(b);
if (!Number.isFinite(y)) throw new Q("bad_syntax");
if (Math.abs(y) > it.maxMagnitude) throw new Q("bad_number");
return y;
}, m = () => {
const b = t[h];
if (typeof b != "string" || f(b)) throw new Q("bad_syntax");
const y = b.replace(/^\+/, "")[0];
if (y !== "0" && y !== "1") throw new Q("bad_syntax");
const w = b.replace(/^\+/, "").slice(1);
return w ? t[h] = w : h++, y === "1" ? 1 : 0;
}, g = (b) => {
if (!i) throw new Q("bad_syntax");
if (i.push(b), ++u > it.maxSegments) throw new Q("too_many_segments");
};
for (; h < t.length; ) {
const b = t[h];
if (f(b))
d = b, h++;
else if (!d)
throw new Q("bad_syntax");
const y = d === d.toLowerCase(), w = d.toUpperCase(), v = Gd[w];
if (w === "Z") {
g({ c: "Z" }), s = r, o = a, l = c = null, d = "";
continue;
}
if (h >= t.length || f(t[h])) throw new Q("bad_syntax");
let x = !0;
for (; h < t.length && !f(t[h]); ) {
const S = y ? s : 0, E = y ? o : 0;
switch (w) {
case "M": {
const _ = p() + S, A = p() + E;
if (x) {
if (e.length >= it.maxParts) throw new Q("too_many_parts");
i = [], e.push(i), g({ c: "M", x: _, y: A }), r = _, a = A;
} else
g({ c: "L", x: _, y: A });
s = _, o = A, l = c = null;
break;
}
case "L": {
const _ = p() + S, A = p() + E;
g({ c: "L", x: _, y: A }), s = _, o = A, l = c = null;
break;
}
case "H": {
const _ = p() + S;
g({ c: "L", x: _, y: o }), s = _, l = c = null;
break;
}
case "V": {
const _ = p() + E;
g({ c: "L", x: s, y: _ }), o = _, l = c = null;
break;
}
case "C": {
const _ = p() + S, A = p() + E, C = p() + S, M = p() + E, N = p() + S, R = p() + E;
g({ c: "C", x1: _, y1: A, x2: C, y2: M, x: N, y: R }), l = { x: C, y: M }, c = null, s = N, o = R;
break;
}
case "S": {
const _ = l ? 2 * s - l.x : s, A = l ? 2 * o - l.y : o, C = p() + S, M = p() + E, N = p() + S, R = p() + E;
g({ c: "C", x1: _, y1: A, x2: C, y2: M, x: N, y: R }), l = { x: C, y: M }, c = null, s = N, o = R;
break;
}
case "Q": {
const _ = p() + S, A = p() + E, C = p() + S, M = p() + E;
g({ c: "Q", x1: _, y1: A, x: C, y: M }), c = { x: _, y: A }, l = null, s = C, o = M;
break;
}
case "T": {
const _ = c ? 2 * s - c.x : s, A = c ? 2 * o - c.y : o, C = p() + S, M = p() + E;
g({ c: "Q", x1: _, y1: A, x: C, y: M }), c = { x: _, y: A }, l = null, s = C, o = M;
break;
}
case "A": {
const _ = Math.abs(p()), A = Math.abs(p()), C = p(), M = m(), N = m(), R = p() + S, B = p() + E;
g({ c: "A", rx: _, ry: A, rot: C, large: M, sweep: N, x: R, y: B }), s = R, o = B, l = c = null;
break;
}
default:
throw new Q("bad_syntax");
}
if (x = !1, v === 0) break;
}
}
if (!e.length) throw new Q("bad_syntax");
return e;
}
function Fd(n, t, e, i = 12) {
let { rx: s, ry: o } = e;
const { x: r, y: a } = e;
if (s === 0 || o === 0 || n === r && t === a) return [[r, a]];
const l = e.rot * Math.PI / 180, c = Math.cos(l), h = Math.sin(l), d = (n - r) / 2, u = (t - a) / 2, f = c * d + h * u, p = -h * d + c * u, m = f * f / (s * s) + p * p / (o * o);
if (m > 1) {
const N = Math.sqrt(m);
s *= N, o *= N;
}
const g = s * s * o * o - s * s * p * p - o * o * f * f, b = s * s * p * p + o * o * f * f;
let y = Math.sqrt(Math.max(0, g / b));
e.large === e.sweep && (y = -y);
const w = y * s * p / o, v = -y * o * f / s, x = c * w - h * v + (n + r) / 2, S = h * w + c * v + (t + a) / 2, E = (N, R, B, k) => Math.atan2(N * k - R * B, N * B + R * k), _ = E(1, 0, (f - w) / s, (p - v) / o);
let A = E((f - w) / s, (p - v) / o, (-f - w) / s, (-p - v) / o);
!e.sweep && A > 0 && (A -= 2 * Math.PI), e.sweep && A < 0 && (A += 2 * Math.PI);
const C = Math.max(2, Math.ceil(Math.abs(A) / (Math.PI / 2) * i)), M = [];
for (let N = 1; N <= C; N++) {
const R = _ + A * N / C, B = s * Math.cos(R), k = o * Math.sin(R);
M.push([c * B - h * k + x, h * B + c * k + S]);
}
return M[M.length - 1] = [r, a], M;
}
function Hd(n) {
let t = 0, e = 0, i = 0;
for (const h of n) for (const d of h)
d.c === "C" || d.c === "Q" ? t++ : d.c === "A" ? e++ : d.c !== "Z" && i++;
const s = i + t * 16 + e * 48, o = s > it.maxPoints ? Math.max(0, it.maxPoints - i) / Math.max(1, s - i) : 1, r = Math.max(2, Math.floor(16 * o)), a = Math.max(2, Math.floor(12 * o)), l = Math.max(0.5, 12 * o), c = [];
for (const h of n) {
const d = [];
let u = 0, f = 0;
for (const p of h) {
switch (p.c) {
case "M":
case "L":
d.push([p.x, p.y]);
break;
case "C":
for (let m = 1; m <= r; m++) {
const g = m / r, b = 1 - g;
d.push([
b * b * b * u + 3 * b * b * g * p.x1 + 3 * b * g * g * p.x2 + g * g * g * p.x,
b * b * b * f + 3 * b * b * g * p.y1 + 3 * b * g * g * p.y2 + g * g * g * p.y
]);
}
break;
case "Q":
for (let m = 1; m <= a; m++) {
const g = m / a, b = 1 - g;
d.push([b * b * u + 2 * b * g * p.x1 + g * g * p.x, b * b * f + 2 * b * g * p.y1 + g * g * p.y]);
}
break;
case "A":
d.push(...Fd(u, f, p, l));
break;
}
p.c !== "Z" ? (u = p.x, f = p.y) : d.length && ([u, f] = d[0]);
}
d.length && c.push(d);
}
return c;
}
function $d(n) {
let t = 1 / 0, e = 1 / 0, i = -1 / 0, s = -1 / 0;
for (const o of n)
for (const [r, a] of o)
r < t && (t = r), a < e && (e = a), r > i && (i = r), a > s && (s = a);
return { x: t, y: e, w: i - t, h: s - e };
}
const q = 48;
function Ts(n, t, e, i) {
const s = [];
for (const c of n)
for (let h = 0, d = c.length; h < d; h++) {
const [u, f] = c[h], [p, m] = c[(h + 1) % d];
let g = 0;
f <= t ? m > t && (g = 1) : m <= t && (g = -1), g && s.push([u + (t - f) * (p - u) / (m - f), g]);
}
s.sort((c, h) => c[0] - h[0]);
const o = new Array(e.length);
let r = 0, a = 0, l = s.length - 1;
for (let c = e.length - 1; c >= 0; c--) {
for (; l >= 0 && s[l][0] > e[c]; )
r += s[l][1], a++, l--;
o[c] = i === "evenodd" ? a % 2 === 1 : r !== 0;
}
return o;
}
function Ud(n, t) {
const e = $d(n), i = (l) => Math.min(l, 0.99999) || 1e-5, s = Array.from({ length: q + 1 }, (l, c) => e.x + i(c / q) * e.w), o = Array.from({ length: q }, (l, c) => e.x + (c + 0.5) / q * e.w), r = [];
for (let l = 0; l <= q; l++) r[l] = Ts(n, e.y + i(l / q) * e.h, s, t);
const a = [];
for (let l = 0; l < q; l++) {
const c = Ts(n, e.y + (l + 0.5) / q * e.h, o, t);
a[l] = [];
for (let h = 0; h < q; h++)
a[l][h] = r[l][h] && r[l][h + 1] && r[l + 1][h] && r[l + 1][h + 1] && c[h];
}
return a;
}
function Yd(n, t = "nonzero") {
let e;
try {
e = Hd(Bd(n));
} catch {
return null;
}
const s = Ud(e, t === "evenodd" ? "evenodd" : "nonzero"), o = new Array(q).fill(0);
let r = null;
for (let f = 0; f < q; f++) {
for (let p = 0; p < q; p++) o[p] = s[f][p] ? o[p] + 1 : 0;
for (let p = 0; p < q; p++) {
let m = 1 / 0;
for (let g = p; g < q && o[g] > 0; g++) {
m = Math.min(m, o[g]);
const b = (g - p + 1) / q, y = m / q, w = b * y * Math.min(1, b / y);
(!r || w > r.score) && (r = { score: w, x: p / q, y: (f - m + 1) / q, w: b, h: y });
}
}
}
if (!r || r.w < it.minTextBox || r.h < it.minTextBox) return null;
const a = it.textBoxCap;
let { x: l, y: c, w: h, h: d } = r;
h > a && (l += (h - a) / 2, h = a), d > a && (c += (d - a) / 2, d = a);
const u = (f) => Math.round(f * 1e3) / 1e3;
return { x: u(l), y: u(c), w: u(h), h: u(d) };
}
function jd(n, t = NaN) {
const e = (i, s) => {
const o = Number(i ?? s ?? NaN);
return Number.isFinite(o) ? o : t;
};
return { x: e(n?.x, n?.xPos), y: e(n?.y, n?.yPos) };
}
function Xi(n) {
const t = { ...n };
for (const [e, i] of Object.entries({ xPos: "x", yPos: "y", foregroundColor: "fontColor", shapeHint: "shape", svgString: "svgContent" }))
n[e] !== void 0 && t[i] === void 0 && (t[i] = i === "shape" ? Vd(n[e]) : n[e], delete t[e]);
return n.blnStraight !== void 0 && (t.isStraightLine = n.blnStraight, delete t.blnStraight), ur(t), t;
}
function Wd(n) {
if (!n || typeof n != "object") return !1;
const t = n;
return t.width !== void 0 || t.height !== void 0;
}
function ur(n) {
return n && Wd(n.textOffset) && (n.textOffset = { x: 0, y: 0 }), n;
}
function pt(n) {
const t = { ...n };
return t.xPos = n.x, t.yPos = n.y, t.foregroundColor = n.fontColor, n.shape && (t.shapeHint = n.shape), n.svgContent && (t.svgString = n.svgContent), t;
}
function Xd(n) {
return {
id: n.id || `${n.parentId}->${n.childId}`,
childId: n.childId,
parentId: n.parentId,
isStraightLine: n.isStraightLine ?? n.blnStraight ?? !1,
lineColor: n.lineColor || "#666666",
lineEffect: n.lineEffect || "",
lineDash: n.lineDash === "dashed" || n.lineDash === "dotted" ? n.lineDash : "solid",
lineOpacity: n.lineOpacity ?? 1,
lineType: n.lineType || "bezier",
lineCurveType: n.lineCurveType || "cubic",
lineCurviness: n.lineCurviness ?? 0.1,
lineWidth: n.lineWidth ?? 3,
showParentArrow: n.showParentArrow ?? !1,
showChildArrow: n.showChildArrow ?? !0,
sourcePoint: n.sourcePoint ?? null,
targetPoint: n.targetPoint ?? null,
sourceAnchor: n.sourceAnchor ?? null,
targetAnchor: n.targetAnchor ?? null,
label: n.label ?? "",
...typeof n.labelPosition == "number" && { labelPosition: n.labelPosition },
...typeof n.labelFontSize == "number" && { labelFontSize: n.labelFontSize }
};
}
function qd(n) {
return {
id: n.id,
childId: n.childId,
parentId: n.parentId,
isStraightLine: n.isStraightLine,
lineColor: n.lineColor,
lineEffect: n.lineEffect,
lineDash: n.lineDash ?? "solid",
lineOpacity: n.lineOpacity,
lineType: n.lineType,
lineCurveType: n.lineCurveType,
lineCurviness: n.lineCurviness,
lineWidth: n.lineWidth,
showParentArrow: n.showParentArrow,
showChildArrow: n.showChildArrow,
sourcePoint: n.sourcePoint ?? null,
targetPoint: n.targetPoint ?? null,
sourceAnchor: n.sourceAnchor ?? null,
targetAnchor: n.targetAnchor ?? null,
label: n.label ?? "",
...typeof n.labelPosition == "number" && { labelPosition: n.labelPosition },
...typeof n.labelFontSize == "number" && { labelFontSize: n.labelFontSize }
};
}
function Vd(n) {
return {
rect: "rectangle",
rectangle: "rectangle",
roundedrectangle: "roundedrectangle",
ellipse: "ellipse",
circle: "circle",
star: "star",
trapezium: "trapezium",
triangle: "triangle",
pentagon: "pentagon",
parallelogram: "parallelogram",
octagon: "octagon",
hexagon: "hexagon",
rarrow: "rarrow",
larrow: "larrow"
}[n.toLowerCase()] || n;
}
const ee = Object.freeze({
fontSize: 14,
fontFamily: "Arial, sans-serif",
fontColor: "#000000",
borderColor: "#cccccc",
borderWidth: 1,
backgroundColor: "#f0f0f0"
}), ks = 0.3, Zd = 0.5, Kd = /(?<=[/.\-_?&=#])(?=.)/u;
function Ns(n, t, e) {
if (!n) return { text: n, lines: [], scale: 1 };
const i = Math.max(1, t), s = i / ks, o = (d) => {
const u = [];
let f = "";
for (const p of d)
f && e(f + p) > i ? (u.push(f), f = p) : f += p;
return f && u.push(f), u;
}, r = String(n).split(`
`).map((d) => {
const u = [];
for (const f of d.split(/\s+/).filter(Boolean)) {
if (e(f) <= i / Zd) {
u.push({ text: f, joined: !1 });
continue;
}
const m = f.split(Kd).filter(Boolean);
(m.length > 1 ? m : [f]).forEach((b, y) => {
(e(b) <= s ? [b] : o(b)).forEach(
(v, x) => u.push({ text: v, joined: y > 0 || x > 0 })
);
});
}
return u;
}), a = Math.max(
0,
...r.flat().map((d) => e(d.text))
), l = Math.min(Math.max(i, a), s), c = Math.max(ks, Math.min(1, i / l)), h = [];
for (const d of r) {
if (!d.length) {
h.push("");
continue;
}
let u = "";
for (const f of d) {
const p = u ? f.joined ? u + f.text : `${u} ${f.text}` : f.text;
u && e(p) > l ? (h.push(u), u = f.text) : u = p;
}
u && h.push(u);
}
return { text: h.join(`
`), lines: h, scale: c };
}
const Qd = [100, 200, 300, 400, 500, 600, 700, 800, 900], an = Object.freeze({
letterSpacingMin: -0.1,
letterSpacingMax: 1,
lineHeightMin: 0.8,
lineHeightMax: 3
}), Jd = ["canvas", "portable", "designTools"], fr = 1.3, pr = (n, t, e) => typeof n == "number" && Number.isFinite(n) && n >= t && n <= e;
function qi(n) {
if (n === "bold") return "bold";
const t = typeof n == "number" ? n : typeof n == "string" && /^\d{3}$/.test(n.trim()) ? Number(n) : NaN;
return !Qd.includes(t) || t === 400 ? null : String(t);
}
function mr(n) {
return pr(n.lineHeight, an.lineHeightMin, an.lineHeightMax) ? n.lineHeight : fr;
}
function ui(n) {
return pr(n.letterSpacing, an.letterSpacingMin, an.letterSpacingMax) ? n.letterSpacing : 0;
}
function Rs(n, t) {
if (!n) return n;
switch (t) {
case "uppercase":
return n.toUpperCase();
case "lowercase":
return n.toLowerCase();
case "capitalize":
return n.replace(/(^|[\s\-‐-―([{"'“‘/])(\p{Ll})/gu, (e, i, s) => i + s.toUpperCase());
default:
return n;
}
}
function tu(n, t, e) {
const i = qi(n.fontWeight);
return `${n.fontStyle === "italic" ? "italic " : ""}${i ? `${i} ` : ""}${t}px ${e}`;
}
function Os(n, t) {
if (!n) return;
const e = ui(t);
n.attr({
"font-weight": qi(t.fontWeight),
"font-style": t.fontStyle || null,
"letter-spacing": e ? `${Math.round(e * 1e3) / 1e3}em` : null
});
const i = n.node, s = t.numeric === "tabular" ? "tabular-nums" : "";
i?.style && (s || i.style.fontVariantNumeric) && (i.style.fontVariantNumeric = s, !s && typeof i.getAttribute == "function" && !i.getAttribute("style") && i.removeAttribute("style"));
const o = mr(t), r = Number(n.dom?.leading ?? fr);
typeof n.leading == "function" && Math.abs(r - o) > 1e-9 && n.leading(o);
}
const eu = /\burl\(\s*["']?(#[^\s"'()\\]+)["']?\s*\)|\b(?:(?:rgb|hsl)a?|(?:ok)?l(?:ab|ch)|hwb|color(?:-mix)?|light-dark|(?:matrix|translate|scale|rotate|skew)[XY]?\s*|blur|brightness|contrast|drop-shadow|grayscale|hue-rotate|invert|opacity|saturate|sepia|circle|ellipse|inset|polygon|var|calc)\(/gi, gr = (n) => 444 in n.split(/[([{]/) || 9 in n.split(/mix\(|\\/i), nu = (n) => gr(n) ? "(" : n.replace(eu, "$1"), ln = (n) => !/[\\(]/.test(nu(`${n}`)), fi = "http://www.w3.org/2000/svg", iu = /^(svg|g|defs|title|desc|symbol|use|switch|a|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|textPath|image|linearGradient|radialGradient|stop|pattern|clipPath|mask|marker|filter|fe(?!Image)[A-Z][A-Za-z]+)$/, su = /^(d|in|orient|order|radius|stdDeviation|baseFrequency|xml:space)$/, yr = "style​", ou = 3e5, ru = /^\s*(fill|stroke|stop|flood|lighting|color|font|text|letter|word|white|writing|direction|unicode|dominant|alignment|baseline|paint|opacity|display|visibility|marker|clip|mask|filter|transform|vector|shape|image|mix|isolation)\b/i;
function au(n, t) {
const e = [], i = /* @__PURE__ */ new Map(), s = n.querySelectorAll("*");
for (const l of s) {
l.css = "";
for (const c of [l.localName, "#" + l.id, ...Array.from(l.classList, (h) => "." + h)])
i.set(c, (i.get(c) ?? /* @__PURE__ */ new Set()).add(l));
}
for (const l of n.querySelectorAll("style")) {
let c = 0, h = "", d = "";
if (!/print/.test(l.media)) {
for (const u of (l.textContent.replace(/\/\*[^]*?(\*\/|$)/g, "") + "}").split(/([{}])/))
if (u === "{")
c++ || (d = h.split(";").pop()), h += ";";
else if (u !== "}")
c < 2 && (h += u);
else if (c && !--c) {
const f = h.split(";").filter((p) => ru.test(p)).join(";") + ";";
h = "";
for (const p of d.split(/[([]/.test(d) ? "{" : ",")) {
const m = p.trim().split(/\s+/);
m.length < 5 && /^[-\w.#\s\x80-\uffff]{0,1000}$/.test(p) && e.push([m.length + p.split(".").length * 1e4 + p.split("#").length * 1e8, m.map((g) => g.split(/(?=[.#])/)), f]);
}
}
}
}
let o = ou, r = Math.min(t * 3 + 1e4, 2e6);
const a = (l, c) => c.every((h) => (o--, i.get(h)?.has(l)));
for (const [, l, c] of e.sort((h, d) => h[0] - d[0])) {
const h = l.pop();
for (const d of i.get(h[0]) ?? []) {
let u = a(d, h) ? l.length : -1;
for (let f = d.parentElement; u > 0 && f && o > 0; f = f.parentElement) a(f, l[u - 1]) && u--;
if (u || (r -= c.length, d.css += c), r < 0 || o < 0) return s.forEach((f) => f.css = "");
}
}
}
function br(n) {
if (n.nodeType === 3) return n.nodeValue;
if (n.nodeType !== 1) return "";
let { localName: t, attributes: e, style: i, css: s = "" } = n;
if (/^(?!svg:)\w+:|^(metadata|style)$/.test(t)) return "";
if (n.namespaceURI !== fi || !iu.test(t)) throw t;
const o = document.createElementNS(fi, t);
for (const { name: r, value: a, namespaceURI: l } of e) {
const c = /^(xlink:)?href$/.test(r);
if (/^on/.test(r) || c && !/^(\s*((https?|mailto):|data:image\/)|[^:]*$)/i.test(a)) throw r;
r === yr && (s += a), (c ? t === "image" || t !== "a" && /^\s*#/.test(a) : (su.test(r) || r in n || r in i) && ln(a)) && o.setAttributeNS(l, r, a);
}
i.cssText = gr(s) ? "" : s;
for (const r of Array.from(i)) {
const a = i.getPropertyValue(r);
ln(a) && !/^--.*mix/is.test(r + a) && o.style.setProperty(r, a);
}
return o.append(...Array.from(n.childNodes, br)), o;
}
function wr(n) {
try {
const e = document.implementation.createHTMLDocument("").createElementNS(fi, "g");
return e.innerHTML = n.replace(/(?<![-\w])style(?=\s*=)/gi, yr), au(e, n.length), br(e);
} catch {
return null;
}
}
const lu = (n) => wr(n)?.innerHTML ?? null;
let rt = null, Dn = null;
function vr() {
return Dn ?? (Dn = import("./canvas-noteExtras-wT_oYqJR.mjs").then(
(n) => rt = n,
(n) => {
throw Dn = null, console.warn("SLATE: the extras could not load", n), n;
}
)), Dn;
}
const $e = (n) => void vr().then(n, () => {
}), cu = (n) => !!(n && (n.sbRole != null || n.sbPart != null || n.cite != null || n.sbAccent != null));
function hu(n) {
if (rt) return rt.applyRoleAttributes(n);
cu(n?.options) && $e((t) => n?.isRemoved || t.applyRoleAttributes(n));
}
function du(n) {
if (rt) return rt.drawArtwork(n);
$e((t) => t.drawArtwork(n));
}
function Jf(n) {
if (rt) return rt.previewMarkup(n);
const t = n?.options || {}, e = t.svgContent;
return typeof e != "string" || !e ? null : t.artwork ? (vr().catch(() => {
}), null) : lu(e);
}
function uu(n, t) {
if (rt) return rt.applyTypePackage(n, t);
$e((e) => e.applyTypePackage(n, t));
}
function fu(n, t) {
if (rt) return rt.applyArtworkPackage(n, t);
$e((e) => e.applyArtworkPackage(n, t));
}
function pu(n, t) {
if (rt) return rt.applyNoteRoleOptions(n, t);
t && ("sbRole" in t || "sbPart" in t || "cite" in t) && $e((e) => n?.isRemoved || e.applyNoteRoleOptions(n, t));
}
const Gn = /* @__PURE__ */ new Map(), mu = 4, gu = 56, yu = 900;
let pi = null, bu = null;
const Ps = () => bu ?? (bu = import("./canvas-plugPreview-B8Dc3wz9.mjs").then((n) => pi = n)), pe = ["top", "right", "bottom", "left"], wu = {
top: "Add connected note above",
right: "Add connected note to the right",
bottom: "Add connected note below",
left: "Add connected note to the left"
};
let ne;
function Is(n) {
return qi(n);
}
function vu(n, t = 1.3) {
const e = String(n ?? "").trim().toLowerCase();
let i = typeof n == "number" ? n : parseFloat(e);
return typeof n != "number" && e.endsWith("pt") && (i = i * 4 / 3), (Number.isFinite(i) && i > 0 ? i : 14) * t;
}
const xu = /* @__PURE__ */ new Set(["rectangle", "rect", "square", "roundedrectangle", "stickynote"]);
function xr(n) {
return xu.has(n) || /^m\s*[\d.]+[\s,]+0\s*h\s*[\d.]+/.test(n.trim());
}
function _u(n, t, e, i = !1, s = 12, o = null) {
const r = String(n || "rectangle").toLowerCase();
return !i && o && o.w >= 2 * s && o.h >= 2 * s ? { cx: o.x + o.w - s - 2, cy: o.y + s + 2 } : !i && (xr(r) || !r) ? { cx: t - s - 4, cy: s + 4 } : !i && (r === "circle" || r === "ellipse") ? { cx: t * 0.85, cy: e * 0.15 } : { cx: t * 0.72, cy: e * 0.28 };
}
const ae = class ae {
constructor(t, e) {
this.connectionHandles = {}, this.connectionHandlesVisible = !1, this._connHandleHideTimer = null, this._connHandlesPinned = !1, this.isDragging = !1, this.wasSelectedBeforeDrag = !1, this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, this._handlesHiddenForDrag = !1, this._groupDragSiblings = [], this._governed = null, this._governanceApplied = !1, this._glide = null, this._lastClickTime = 0, this._initFailed = !1, this._destroyed = !1, this._removed = !1, this.announcedByCreator = !1, this._svgViewboxTimeoutId = null, this._dragEndTimeoutId = null, this._previewViewboxTimeoutId = null, this._wrappedLinkRoom = 0, this._noteOpacity = 1, this._lineParas = null, this._textExtraHeight = null, this.id = t.id || this.generateId(), this.slate = e, this.options = {
x: 50,
y: 50,
width: 100,
height: 60,
text: "Node",
fontSize: ee.fontSize,
fontFamily: ee.fontFamily,
fontColor: ee.fontColor,
textOpacity: 1,
textXAlign: "center",
textYAlign: "middle",
backgroundColor: ee.backgroundColor,
borderColor: ee.borderColor,
borderWidth: ee.borderWidth,
allowDrag: !0,
isLocked: !1,
shape: "rectangle",
isCategory: !1,
showMenu: !0,
showColorTab: !0,
showTextTab: !0,
showAITab: !0,
showShapeTab: !0,
showImageTab: !0,
showEffectTab: !0,
allowMenu: !0,
allowContext: !0,
rotate: {
rotationAngle: 0
},
textOffset: {
x: 0,
y: 0
},
resizeRotate: {
resizeEnabled: !0,
rotateEnabled: !0,
preserveAspectRatio: !1,
aroundCenter: !1,
grid: 0,
degree: 0
},
...t
}, Es(this.options), this.ready = new Promise((i, s) => {
this._resolveReady = i, this._rejectReady = s;
}), this.createAsync();
}
get isRemoved() {
return this._removed;
}
generateId() {
return "node_" + Math.random().toString(36).substr(2, 9);
}
async createAsync() {
try {
const t = await this.slate.getViewportAsync();
if (this._removed) {
this._resolveReady();
return;
}
this.svgGroup = t.group(), this.svgGroup.noteBox = () => {
const { width: e, height: i } = this.options, s = this.resizeTarget ?? this.backgroundRect;
return e > 0 && i > 0 ? { x: s?.x() || 0, y: s?.y() || 0, width: e, height: i } : null;
}, this.svgGroup.attr("data-node-id", this.id), this.svgGroup.node.setAttribute("tabindex", "0"), this.svgGroup.node.setAttribute("role", "button"), this.svgGroup.node.style && (this.svgGroup.node.style.cursor = "move"), this.wireConnectionHandleHover(), this.finishCreate();
} catch (t) {
console.error("NODE_DEBUG: createAsync:", this.id, t), this._initFailed = !0, this._rejectReady(t);
}
}
finishCreate() {
hu(this);
const t = !!this.options.svgContent;
if (t && (this.options.backgroundColor = "none", this.options.borderWidth = 0), this.createBackground(), t || this.createText(), this.position(this.options.x, this.options.y), this.options.svgContent && this.options.artwork)
du(this);
else if (this.options.svgContent) {
const s = this.options.width, o = this.options.height, r = this.backgroundRect.x?.() ?? 0, a = this.backgroundRect.y?.() ?? 0;
this.nestedSvg = this.svgGroup.nested().size(s, o).move(r, a);
const l = wr(this.options.svgContent);
l && this.nestedSvg.node.append(...l.childNodes), this._svgViewboxTimeoutId = setTimeout(() => {
if (this._destroyed || !this.nestedSvg) return;
const c = this.nestedSvg.children()[0];
if (c) {
let h = ye(this.svgGroup?.node, () => c.bbox());
(h.width <= 0 || h.height <= 0) && (h = this.calculatePathBounds(this.options.svgContent, s, o)), h.width > 0 && h.height > 0 ? (this.nestedSvg.viewbox(h.x, h.y, h.width, h.height), this.nestedSvg.node.setAttribute("preserveAspectRatio", "none")) : (this.nestedSvg.viewbox(0, 0, 24, 24), this.nestedSvg.node.setAttribute("preserveAspectRatio", "none"));
}
}, 10);
}
const e = { ...this.options.resizeRotate };
this.options.shape === "circle" && (e.preserveAspectRatio = !0), this.resizeRotate = new xh(this, e), this.connector = new Mh(this, this.options.connector), this.relationships = new Eh(this), this.images = new Th(this);
const i = Uh();
i && (this.media = new i.MediaNote(this)), this.editor = new ed(this), this.links = new sd(this), this.filters = new Ed(this), this.menu = new kd(this), this.options.image && this.images.set(
this.options.image,
this.options.imageOrigWidth,
this.options.imageOrigHeight
), this.options.filters?.vect && this.filters.apply(this.options.filters.vect, "vect"), this.options.filters?.text && this.filters.apply(this.options.filters.text, "text"), this.options.animations?.vect && this.filters.applyAnimation(this.options.animations.vect, "vect"), this.options.animations?.text && this.filters.applyAnimation(this.options.animations.text, "text"), this.options.allowDrag && !this.options.isLocked && this.makeDraggable(), this.setupSelectionBehavior(), typeof this.options.customRender == "function" && this.options.customRender(this.svgGroup, this.options), t || this.centerText(), this.options.rotate?.rotationAngle && this.applyPositionAndRotation(), this.svgGroup.node.setAttribute("aria-label", this.options.text || "Unnamed node");
try {
this.slate.markersContainer?.front?.();
} catch {
}
this.updateLinkIndicator(), this.options.media && (this.media ? this.media.render() : Yh().then((s) => {
this._destroyed || this.media || (this.media = new s.MediaNote(this), this.options.media && this.media.render());
}).catch((s) => console.warn("SLATE: the video could not load", s))), this.applyGovernance(), this.slate.isLoading?.() || this.slate.keepLinesUnderNotes?.(), this._resolveReady();
}
updateLinkIndicator() {
try {
this._linkBadge && (this._linkBadge.remove(), this._linkBadge = void 0);
const t = this.options.link;
if (!t?.show || !t.data) return;
const e = this.options.width || 0, i = this.options.height || 0, s = 12, { cx: o, cy: r } = _u(
String(
this.options.shape && this.options.shape !== "custom" ? this.options.shape : this.options.vectorPath || "rectangle"
),
e,
i,
!!this.nestedSvg,
s,
typeof this.isCustomShape == "function" && this.isCustomShape() ? this.textArea() : null
), a = this.slate?.options?.events ?? {}, l = (p) => {
try {
const m = typeof p == "function" ? p({ ...t }) : null;
return typeof m == "string" ? m.trim() : "";
} catch {
return "";
}
};
let c = 0;
try {
const p = a.linkStack?.({ ...t }, this);
c = Math.max(0, Math.min(3, Math.round(Number(typeof p == "number" ? p : p?.depth) || 0)));
} catch {
c = 0;
}
let h = !1;
try {
h = !c && a.linkBadgeLook?.({ ...t }) === "outline";
} catch {
h = !1;
}
const d = this.svgGroup.group();
if (d.node.setAttribute("class", "node-link-badge"), d.node.setAttribute("style", "cursor:pointer"), d.node.setAttribute("role", "link"), d.node.setAttribute("tabindex", "0"), d.node.setAttribute("aria-label", l(a.linkLabel) || "Open link"), c)
import("./canvas-drillNav-PIZW9D7J.mjs").then((p) => {
this._linkBadge === d && p.drawLinkStack(d, this.options, c);
}).catch(() => {
});
else {
const p = h ? 9 : s;
let m = s;
try {
m = Math.max(s, Number(a.linkHitRadius?.()) || s);
} catch {
m = s;
}
m > p && d.circle(m * 2).move(o - m, r - m).fill("transparent").attr({ "pointer-events": "all", class: "node-link-badge-hit" }), d.circle(p * 2).move(o - p, r - p).fill(h ? "#fff" : "#2d6cdf").stroke({ color: h ? "#2d6cdf" : "#fff", width: 1.5 });
const b = document.createElementNS("http://www.w3.org/2000/svg", "text");
b.setAttribute("x", String(o)), b.setAttribute("y", String(r)), b.setAttribute("text-anchor", "middle"), b.setAttribute("dominant-baseline", "central"), b.setAttribute("font-family", "sans-serif"), b.setAttribute("font-size", h ? "11" : "15"), b.setAttribute("font-weight", "bold"), b.setAttribute("fill", h ? "#2d6cdf" : "#fff"), b.setAttribute("pointer-events", "none"), b.textContent = l(a.linkGlyph).slice(0, 2) || "↗", d.node.appendChild(b), h && d.node.setAttribute("data-link-look", "outline");
}
let u = 0;
const f = (p) => {
p.stopPropagation(), p.preventDefault?.();
const m = typeof performance < "u" ? performance.now() : Date.now();
m - u < 350 || (u = m, this.links?.navigate(p));
};
d.on("pointerdown", (p) => {
p.stopPropagation();
}), d.on("pointerup", f), d.on("click", f), d.on("keydown", (p) => {
(p.key === "Enter" || p.key === " ") && f(p);
}), this._linkBadge = d;
} catch {
}
try {
const t = this.linkBadgeRoom();
t !== this._wrappedLinkRoom && this.textElement && this.options.text && (this._wrappedLinkRoom = t, this.renderWrappedText(this.options.text), this.centerText()), this._wrappedLinkRoom = t;
} catch {
}
}
createBackground() {
const {
width: t,
height: e,
backgroundColor: i,
borderColor: s,
borderWidth: o,
borderStyle: r,
borderOpacity: a,
shape: l,
vectorPath: c,
opacity: h
} = this.options, d = { color: s, width: o }, u = this.borderDashArray();
u !== "none" && (d.dasharray = u), a !== void 0 && (d.opacity = a);
const f = Cs(l, c);
if (f) {
const p = this.svgGroup.nested().size(t, e);
String(c || l || "").toLowerCase() !== "circle" && p.node.setAttribute("preserveAspectRatio", "none");
const g = _s(f, t, e), b = p.path(g ? g.path : f.path).fill(i).stroke(d);
if (g)
try {
p.node.setAttribute("overflow", "visible");
} catch {
}
if (this.isCustomShape())
try {
b.node.setAttribute("fill-rule", this.options.fillRule === "evenodd" ? "evenodd" : "nonzero"), b.node.setAttribute("vector-effect", "non-scaling-stroke"), p.node.setAttribute("overflow", "visible");
} catch {
}
if (p.viewbox((g || f).viewBox), !g)
try {
const y = ye(this.svgGroup?.node, () => b.bbox());
y.width > 0 && y.height > 0 && p.viewbox(y.x, y.y, y.width, y.height);
} catch {
}
h !== void 0 && b.opacity(h), this.backgroundRect = p, wh(p, b), this.contentPath = b;
try {
b.node.setAttribute("data-node-background-path", "1"), this.options.svgContent || b.node.setAttribute("data-shape-path", "1");
} catch {
}
try {
this.resizeTarget = this.svgGroup.rect(t, e).fill({ color: "#000", opacity: 0 }).stroke({ width: 0 }).move(0, 0), this.resizeTarget.node.setAttribute("data-resize-proxy", "1"), this.resizeTarget.node.style.pointerEvents = "none";
} catch {
}
} else {
switch (this.contentPath = void 0, l) {
case "circle": {
const p = Math.min(t, e) / 2;
this.backgroundRect = this.svgGroup.circle(p * 2).fill(i).stroke(d);
break;
}
case "ellipse":
this.backgroundRect = this.svgGroup.ellipse(t, e).fill(i).stroke(d);
break;
default:
this.backgroundRect = this.svgGroup.rect(t, e).fill(i).stroke(d).radius(4);
break;
}
h !== void 0 && this.backgroundRect.opacity(h);
}
i && String(i).includes("-") && this.applyShapeFill(this.contentPath ?? this.backgroundRect, i), wd(this);
}
setShape(t, e) {
if (!this.svgGroup || this.nestedSvg) return;
const i = !!this.resizeRotate && this.resizeRotate.isEnabled();
try {
i && this.resizeRotate.disable();
} catch {
}
try {
ud(this.backgroundRect);
} catch {
}
this.backgroundRect = void 0, this.contentPath = void 0;
try {
this.resizeTarget?.remove?.();
} catch {
}
this.resizeTarget = void 0, this.options.shape = t, this.options.vectorPath = e ?? t, Es(this.options), t !== "custom" && (delete this.options.fillRule, delete this.options.textBox, delete this.options.shapeRef), this.createBackground(), this.images?.update();
try {
this.options.filters?.vect && this.filters?.apply(this.options.filters.vect, "vect");
} catch {
}
try {
this.backgroundRect?.back?.();
} catch {
}
try {
this.centerText();
} catch {
}
this.applyPositionAndRotation();
try {
i && this.slate?.updateSelectionResizeRotate?.();
} catch {
}
}
createText() {
const { text: t, fontSize: e, fontFamily: i, fontColor: s, fontStyle: o, textOpacity: r } = this.options;
this.textElement = this.svgGroup.text(this.wrapTextToWidth(t)).font({
family: i,
size: e,
fill: s,
opacity: r
}), this.textElement.attr({
"text-anchor": "middle",
"dominant-baseline": "central",
"font-style": o || null,
"font-weight": Is(this.options.fontWeight)
}), Os(this.textElement, this.options), this.textElement.on("rebuild", () => this.applyLineStyles()), this.applyLineStyles(), this.centerText();
const a = this.options.height;
this.fitHeightToText(), import("./canvas-noteSettle-CO2pHvkn.mjs").then((l) => l.noteDrawn(this, a), () => {
});
}
applyOpacity() {
const t = this.contentPath ?? this.backgroundRect;
if (!t?.opacity) return;
this.options.opacity !== void 0 ? t.opacity(this.options.opacity) : t.node?.removeAttribute?.("opacity");
const e = this.backgroundRect;
e?.attr?.("filter", e.attr("filter"));
}
setNoteOpacity(t, e = {}) {
const i = Math.min(1, Math.max(0, Number.isFinite(t) ? t : 1)), s = this._noteOpacity;
this._noteOpacity = i;
const o = this.svgGroup?.node;
if (!o) return;
const r = i === 0;
if (o.toggleAttribute?.("aria-hidden", r), r ? o.setAttribute("pointer-events", "none") : o.removeAttribute("pointer-events"), r && !o.hasAttribute("data-hidden-tabindex"))
o.setAttribute("data-hidden-tabindex", o.getAttribute("tabindex") ?? ""), o.setAttribute("tabindex", "-1");
else if (!r && o.hasAttribute("data-hidden-tabindex")) {
const c = o.getAttribute("data-hidden-tabindex");
o.removeAttribute("data-hidden-tabindex"), c ? o.setAttribute("tabindex", c) : o.removeAttribute("tabindex");
}
const a = () => {
i === 1 ? o.removeAttribute("opacity") : o.setAttribute("opacity", String(i));
}, l = Math.max(0, Number(e.duration) || 0);
l && s !== i && typeof o.animate == "function" && o.animate([{ opacity: s }, { opacity: i }], { duration: l, easing: "ease-out" }), a();
}
get noteOpacity() {
return this._noteOpacity;
}
applyTextStyle() {
if (!this.textElement) return;
const { fontSize: t, fontFamily: e, fontColor: i, fontStyle: s, textOpacity: o } = this.options;
this.textElement.font({
family: e,
size: t,
fill: i,
opacity: o
}), this.textElement.attr("font-style", s || null), this.textElement.attr("font-weight", Is(this.options.fontWeight)), Os(this.textElement, this.options), this.options.text && this.renderWrappedText(this.options.text), this.centerText();
}
placeFromDragDelta(t, e, i) {
const s = this.preDragPosition ?? { x: this.options.x ?? 0, y: this.options.y ?? 0 };
if (Math.abs(t) <= ae.CLICK_SLOP && Math.abs(e) <= ae.CLICK_SLOP)
return this.options.x = s.x, this.options.y = s.y, ne?.hide?.(this), { dx: 0, dy: 0 };
const o = s.x + t, r = s.y + e, a = ne?.place?.(this, o, r, i) ?? this.slate.grid?.snapPoint?.(o, r) ?? { x: o, y: r };
return this.options.x = a.x, this.options.y = a.y, { dx: a.x - s.x, dy: a.y - s.y };
}
isCustomShape() {
const t = this.options;
return t.shape !== "custom" || !/^[Mm]/.test(String(t.vectorPath || "").trim()) ? !1 : t.fillRule === "evenodd" || t.fillRule === "nonzero" || t.textBox !== void 0 || !!t.shapeRef;
}
textArea() {
const t = this.options.width || 100, e = this.options.height || 60;
if (this.isCustomShape()) {
let o = this.options.textBox;
if (o === void 0) {
const a = String(this.options.vectorPath || this.options.shape || "");
Gn.has(a) || Gn.set(a, Yd(a, this.options.fillRule || "nonzero")), o = Gn.get(a);
}
const r = o && [o.x, o.y, o.w, o.h].every((a) => typeof a == "number" && Number.isFinite(a)) ? o : { x: 0.25, y: 0.25, w: 0.5, h: 0.5 };
return this.insetArea({ x: r.x * t, y: r.y * e, w: r.w * t, h: r.h * e, custom: !0 });
}
const i = this.shapeTextInset(), s = this.linkBadgeRoom();
return this.insetArea({ x: t * (1 - i) / 2 + s, y: e * (1 - i) / 2, w: t * i - 2 * s, h: e * i, custom: !1 });
}
linkBadgeRoom() {
const t = this.options.link;
if (!t?.show || !t.data || this.nestedSvg || this._linkBadge?.node?.hasAttribute?.("data-link-stack")) return 0;
const e = String(this.options.shape && this.options.shape !== "custom" ? this.options.shape : this.options.vectorPath || "rectangle").toLowerCase();
return xr(e) && (this.options.width || 0) >= 140 ? 28 : 0;
}
placeArea() {
const t = this.textArea();
return t.custom ? t : this.insetArea({ x: 0, y: 0, w: this.options.width || 100, h: this.options.height || 60, custom: !1 });
}
insetArea(t) {
const e = this.textInsetSides(), i = 1 - e.left - e.right, s = 1 - e.top - e.bottom;
return { ...t, x: t.x + t.w * e.left, y: t.y + t.h * e.top, w: t.w * i, h: t.h * s };
}
textInsetSides() {
const t = this.options.textInset || {}, e = (i) => {
const s = Number(i);
return Number.isFinite(s) ? Math.min(0.45, Math.max(0, s)) : 0;
};
return { left: e(t.left), right: e(t.right), top: e(t.top), bottom: e(t.bottom) };
}
shapeTextInset() {
const t = String(this.options.shape || "rectangle").toLowerCase();
return t.includes("diamond") ? 0.6 : t.includes("triangle") ? 0.55 : t.includes("star") ? 0.5 : t.includes("ellipse") || t.includes("circle") ? 0.82 : 1;
}
lineStylesOf() {
const t = this.options.textLines;
return Array.isArray(t) && t.some((e) => e && typeof e == "object") ? t : null;
}
renderWrappedText(t) {
this.textElement && (this.textElement.text(this.wrapTextToWidth(t)), this.applyLineStyles());
}
applyLineStyles() {
this._textExtraHeight = null;
const t = this.lineStylesOf(), e = this._lineParas;
if (!this.textElement || !t || !e) return;
const i = Array.from(this.textElement.node.querySelectorAll?.("tspan") ?? []);
if (i.length !== e.length) return;
const s = Number(this.options.fontSize) || 14, o = e.map((c) => Number(t[c]?.fontSize) || s), r = this.options.textYAlign, a = (c, h) => r === "top" ? 1.2 * c + 0.1 * h : r === "bottom" ? 0.35 * c + 0.95 * h : 0.65 * c + 0.65 * h;
let l = 0;
i.forEach((c, h) => {
const d = t[e[h]];
if (d?.fontSize && c.setAttribute("font-size", String(d.fontSize)), d?.color && ln(d.color) && c.setAttribute("fill", d.color), d?.weight && c.setAttribute("font-weight", d.weight), h > 0) {
const u = a(o[h - 1], o[h]);
c.setAttribute("dy", String(Math.round(u * 100) / 100)), l += u;
}
}), this._textExtraHeight = l;
}
wrapTextToWidth(t) {
if (this._textFitScale = 1, !t) return t;
const e = Math.max(24, this.textArea().w - 14), i = this.options.fontSize || 14, s = this.options.fontFamily || "sans-serif";
let o = null;
try {
o = (this._measureCanvas || (this._measureCanvas = document.createElement("canvas"))).getContext("2d"), o && (o.font = tu(this.options, i, s));
} catch {
o = null;
}
const r = ui(this.options) * i, a = this.lineStylesOf();
if (a) {
const h = [], d = [];
let u = 1;
return String(Rs(t, this.options.textTransform)).split(`
`).forEach((f, p) => {
const m = a[p], g = Number(m?.fontSize) || Number(i) || 14, b = (m?.weight ?? this.options.fontWeight) === "bold";
o && (o.font = `${b ? "bold " : ""}${g}px ${s}`);
const y = ui(this.options) * g, w = (x) => (o ? o.measureText(x).width : x.length * g * 0.55) + y * Array.from(x).length, v = f.trim() ? Ns(f, e, w) : { lines: [""], scale: 1 };
u = Math.min(u, v.scale);
for (const x of v.lines)
h.push(x), d.push(p);
}), this._textFitScale = u, this._lineParas = d, h.join(`
`);
}
this._lineParas = null;
const l = (h) => (o ? o.measureText(h).width : h.length * i * 0.55) + r * Array.from(h).length;
t = Rs(t, this.options.textTransform);
const c = Ns(t, e, l);
return this._textFitScale = c.scale, c.text;
}
fitHeightToText() {
if (!this.textElement || this.nestedSvg || this.isCustomShape()) return;
const t = this.svgGroup?.node;
if (t?.hasAttribute?.(on)) return ye(t, () => this.fitHeightToText());
let e = 0;
try {
e = this.textElement.node.getBBox?.()?.height || 0;
} catch {
return;
}
if (!e) return;
const i = Math.min(1, Math.max(0.3, Number(this._textFitScale) || 1)), s = Math.ceil(e * i) + 14;
s > (this.options.height || 0) + 1 && this.setSize(this.options.width || 100, s);
}
centerText() {
if (!this.textElement) return;
ur(this.options);
const { width: t, height: e, textXAlign: i, textYAlign: s, textOffset: o } = this.options, r = this.backgroundRect.x?.() ?? 0, a = this.backgroundRect.y?.() ?? 0, l = this.placeArea(), c = r + l.x, h = a + l.y, d = l.w, u = l.h;
let f = c + d / 2 + (o?.x || 0), p = h + u / 2 + (o?.y || 0);
switch (i) {
case "left":
f = c + 5 + (o?.x || 0), this.textElement.attr("text-anchor", "start");
break;
case "right":
f = c + d - 5 + (o?.x || 0), this.textElement.attr("text-anchor", "end");
break;
default:
this.textElement.attr("text-anchor", "middle");
break;
}
switch (s) {
case "top":
p = h + 5 + (o?.y || 0), this.textElement.attr("dominant-baseline", "hanging");
break;
case "bottom":
p = h + u - 5 + (o?.y || 0), this.textElement.attr("dominant-baseline", "auto");
break;
default:
this.textElement.attr("dominant-baseline", "central");
break;
}
const m = this.textElement.node.querySelectorAll?.("tspan")?.length || 1;
if (m > 1 && s !== "top") {
const g = this._textExtraHeight ?? (m - 1) * vu(this.options.fontSize, mr(this.options));
p -= s === "bottom" ? g : g / 2;
}
this.textElement.attr({ x: f, y: p }), this.fitTextToNode();
}
fitTextToNode() {
if (!this.textElement || this.nestedSvg) return;
const t = this.svgGroup?.node;
if (t?.hasAttribute?.(on)) return ye(t, () => this.fitTextToNode());
const e = this.textElement;
try {
e.attr("transform", null);
} catch {
return;
}
let i;
try {
i = e.node.getBBox();
} catch {
return;
}
if (!i || i.width <= 0 || i.height <= 0) return;
const s = this.textArea(), o = s.w - 12, r = s.h - 10;
if (o <= 0 || r <= 0) return;
let a = Math.min(o / i.width, r / i.height);
if (a >= 0.999) return;
a = Math.max(a, 0.3);
const { textXAlign: l, textYAlign: c } = this.options, h = l === "left" ? i.x : l === "right" ? i.x + i.width : i.x + i.width / 2, d = c === "top" ? i.y : c === "bottom" ? i.y + i.height : i.y + i.height / 2;
try {
e.attr(
"transform",
`translate(${h} ${d}) scale(${a.toFixed(
4
)}) translate(${-h} ${-d})`
);
} catch {
}
}
makeDraggable() {
this.svgGroup.draggable(), this.svgGroup.on("beforedrag.node", (t) => {
const e = Se(t.detail?.event), i = this.slate, s = !!i.movesWhileViewOnly?.(this), o = !!i.isReadOnly?.() && !s, r = o ? null : this.slate.governanceOf?.(this);
if (!(!e && !o && !r && i.capabilitiesOf?.(this)?.canMove !== !1) && (e || o || !r?.capabilities.canMove || i.options?.enabled === !1 || i.isCommentOnly?.() && !s)) {
t.preventDefault?.();
const a = t.detail?.event;
a?.type === "mousedown" && !this.editor?.isInlineEditing?.() && a.preventDefault?.();
}
}), this.svgGroup.on("dragstart.node", (t) => {
this.id, this.toFront(!1);
const e = this.slate.getSelectedNodes().includes(this), i = t.detail?.event || t, s = i?.ctrlKey || i?.metaKey || i?.shiftKey;
e || this.slate.selectNodes([this], s), this.isDragging = !0, this.wasSelectedBeforeDrag = !0, this._handlesHiddenForDrag = !1;
const o = this.svgGroup.transform();
this.preDragTransform = {
translateX: o.translateX || 0,
translateY: o.translateY || 0
}, this.preDragPosition = {
x: this.options.x ?? 0,
y: this.options.y ?? 0
}, this._dragStartPointer = this.pointerFromDragEvent(t), this._groupDragSiblings = [];
const r = this.slate.governanceOf?.(this);
if (r) this.beginGovernedDrag(r.policy, t);
else try {
(ne || (ne = import("./canvas-alignGuides-B471wnCU.mjs").then((l) => ne = l, () => ne = 0))).end?.(this);
const a = this.slate.getSelectedNodes?.() || [];
if (a.length > 1 && a.includes(this))
for (const l of a)
l !== this && this.slate.mayMove?.(l) !== !1 && this._groupDragSiblings.push({
node: l,
x: l.options.x ?? 0,
y: l.options.y ?? 0
});
} catch {
}
this.preDragTransform, this.preDragPosition, this.hideNodeCog();
}), this.svgGroup.on("dragend.node", (t) => {
if (this.id, this._governed) {
const d = this._governed, u = this.pointerFromDragEvent(t), f = u ? this.slate.clientToWorld(u) : d.last?.point ?? d.startWorld, p = {
clientX: u?.x ?? d.last?.gesture.clientX ?? d.startClient.x,
clientY: u?.y ?? d.last?.gesture.clientY ?? d.startClient.y,
pointerType: d.pointerType
};
this.finishGovernedDrag(d, { point: f, gesture: p });
return;
}
const e = this.pointerFromDragEvent(t);
if (e && this._dragStartPointer && this.preDragPosition) {
const d = this.slate.getZoom?.() || 1, u = (e.x - this._dragStartPointer.x) / d, f = (e.y - this._dragStartPointer.y) / d, { dx: p, dy: m } = this.placeFromDragDelta(u, f, t);
for (const g of this._groupDragSiblings)
g.node.options.x = g.x + p, g.node.options.y = g.y + m, g.node.applyPositionAndRotation();
}
ne?.end?.(this);
const i = this._groupDragSiblings;
if (this._groupDragSiblings = [], !i.length && this.preDragPosition && e) {
const d = { ...this.preDragPosition }, f = Math.abs((this.options.x ?? 0) - d.x) > 0.5 || Math.abs((this.options.y ?? 0) - d.y) > 0.5 ? this.slate.offerFreeDrop?.(this, this.slate.clientToWorld(e), d) : null;
if (f) {
this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, f === "refused" && this.position(d.x, d.y, () => this.reframeAfterGlide(), void 0, On() ? 0 : 180), this.isOnSlate() ? this.settleAfterDrag() : this.isDragging = !1;
return;
}
}
if (i.length && this.preDragPosition && e) {
const d = { ...this.preDragPosition }, u = Math.abs((this.options.x ?? 0) - d.x) > 0.5 || Math.abs((this.options.y ?? 0) - d.y) > 0.5, f = [d, ...i.map((m) => ({ x: m.x, y: m.y }))], p = u ? this.slate.offerFreeGroupDrop?.([this, ...i.map((m) => m.node)], this.slate.clientToWorld(e), f) : null;
if (p) {
if (this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, p === "refused") {
const m = On() ? 0 : 180;
this.position(d.x, d.y, () => this.reframeAfterGlide(), void 0, m);
for (const g of i) g.node.isOnSlate() && g.node.position(g.x, g.y, void 0, void 0, m);
}
this.isOnSlate() ? this.settleAfterDrag() : this.isDragging = !1;
return;
}
}
const s = this.preDragPosition, o = 0.5, r = this.options.x ?? 0, a = this.options.y ?? 0, l = !s || Math.abs(r - s.x) > o || Math.abs(a - s.y) > o, c = i.some(
(d) => Math.abs((d.node.options.x ?? 0) - d.x) > o || Math.abs((d.node.options.y ?? 0) - d.y) > o
), h = l || c;
this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, this.applyPositionAndRotation(), h && (this.slate.broadcast?.("onNodesMove", {
nodeOptions: [
pt(this.options),
...i.map((d) => pt(d.node.options))
]
}), this.slate.keepFramesBehind?.({ persist: !0 })), this.settleAfterDrag();
}), this.svgGroup.on("dragmove.node", (t) => {
if (this.isDragging = !0, this.hideHandlesForDrag(), this._governed) {
t.preventDefault?.();
return;
}
const e = this.pointerFromDragEvent(t);
if (e && this._dragStartPointer && this.preDragPosition) {
t.preventDefault?.();
const i = this.slate.getZoom?.() || 1, s = (e.x - this._dragStartPointer.x) / i, o = (e.y - this._dragStartPointer.y) / i, { dx: r, dy: a } = this.placeFromDragDelta(s, o, t);
this.applyPositionAndRotation(), this._groupDragSiblings.length || this.slate.offerFreeMove?.(this, this.slate.clientToWorld(e));
for (const l of this._groupDragSiblings)
l.node.options.x = l.x + r, l.node.options.y = l.y + a, l.node.applyPositionAndRotation();
try {
this.slate.markersContainer?.front?.();
} catch {
}
}
});
}
reframeAfterGlide() {
this._destroyed || !this.isOnSlate() || this.slate.getSelectedNodes().includes(this) && (this.slate.updateSelectionResizeRotate?.(), this._connHandlesPinned && this.showConnectionHandles());
}
settleAfterDrag(t = !1) {
{
const e = this.slate.getSelectedNodes().slice();
this._dragEndTimeoutId = setTimeout(() => {
if (this.slate?.frameGestureEnd?.("drag"), this._destroyed || t && !this.isOnSlate()) return;
this.isDragging = !1;
const i = this.slate.getSelectedNodes();
if ((i.length !== e.length || i.some((r, a) => r !== e[a])) && !i.includes(this)) {
this.slate.notifyNodeChanged(this);
return;
}
this.slate.getSelectedNodes().includes(this) ? this.slate.updateSelectionResizeRotate() : this.slate.selectNodes([this], !1), this.slate.notifyNodeChanged(this), this._connHandlesPinned && this.showConnectionHandles();
}, 10);
}
}
isOnSlate() {
return this.slate?.nodes?.one?.(this.id) === this;
}
applyGovernance() {
const t = this.svgGroup?.node;
if (!t?.setAttribute) return;
const e = this.slate?.governanceOf?.(this) ?? null;
if (!e) {
if (!this._governanceApplied) return;
this._governanceApplied = !1, t.removeAttribute("data-governed"), t.removeAttribute("data-no-connect"), t.removeAttribute("aria-hidden"), t.setAttribute("tabindex", "0"), t.setAttribute("role", "button"), t.style && (t.style.cursor = "move", t.style.pointerEvents = "");
return;
}
this._governanceApplied = !0;
const i = e.capabilities;
t.setAttribute(
"data-governed",
i.canSelect ? i.canMove ? "movable" : "fixed" : "decoration"
), i.canConnect ? t.removeAttribute("data-no-connect") : t.setAttribute("data-no-connect", "1"), i.canSelect ? (t.removeAttribute("aria-hidden"), t.setAttribute("tabindex", "0"), t.setAttribute("role", "button")) : (t.setAttribute("aria-hidden", "true"), t.removeAttribute("tabindex"), t.removeAttribute("role")), t.style && (t.style.cursor = i.canSelect ? i.canMove ? i.cursor ?? "grab" : "default" : "", t.style.pointerEvents = i.canSelect ? "" : "none"), i.canConnect || this.hideConnectionHandles();
}
beginGovernedDrag(t, e) {
const i = e?.detail?.event ?? e, s = this.pointerFromDragEvent(e) ?? { x: 0, y: 0 }, o = typeof i?.type == "string" && i.type.indexOf("touch") === 0 ? "touch" : "mouse", r = (w) => this.cancelGovernedDrag(w), a = (w) => {
w.key === "Escape" && this._governed?.started && (w.preventDefault(), w.stopPropagation(), r("escape"));
}, l = () => r("pointercancel"), c = () => r("touchcancel"), h = () => r("blur"), d = (w) => {
this._governed && this.moveGovernedDrag(this._governed, w);
}, u = o === "touch" ? "touchmove" : "mousemove";
window.addEventListener(u, d, !0), window.addEventListener("keydown", a, !0), window.addEventListener("blur", h), o === "touch" ? window.addEventListener("touchcancel", c, !0) : window.addEventListener("pointercancel", l, !0);
const f = o === "touch" && typeof i?.target?.addEventListener == "function" ? i.target : null, p = e?.detail?.handler, m = (w) => (v) => {
v.currentTarget?.isConnected || w(v);
}, g = m(d), b = m((w) => typeof p?.endDrag == "function" ? p.endDrag(w) : r("touchcancel")), y = m(c);
f?.addEventListener("touchmove", g), f?.addEventListener("touchend", b), f?.addEventListener("touchcancel", y), this._governed = {
policy: t,
origin: { x: this.options.x ?? 0, y: this.options.y ?? 0 },
grabbed: { x: this.options.x ?? 0, y: this.options.y ?? 0 },
startClient: s,
startWorld: this.slate.clientToWorld(s),
pointerType: o,
started: !1,
refused: !1,
frame: 0,
pan: 0,
last: null,
stopListening: () => {
window.removeEventListener(u, d, !0), window.removeEventListener("keydown", a, !0), window.removeEventListener("blur", h), window.removeEventListener("touchcancel", c, !0), window.removeEventListener("pointercancel", l, !0), f?.removeEventListener("touchmove", g), f?.removeEventListener("touchend", b), f?.removeEventListener("touchcancel", y);
}
}, this.slate._governedDragNode = this;
}
moveGovernedDrag(t, e) {
const i = this.pointerFromDragEvent(e);
if (!i || t.refused) return;
const s = { clientX: i.x, clientY: i.y, pointerType: t.pointerType };
if (!t.started) {
if (Math.hypot(i.x - t.startClient.x, i.y - t.startClient.y) < mu) return;
let r = !0;
try {
r = t.policy.onStart?.(this, t.startWorld, s) !== !1;
} catch (l) {
tt("onStart", l), r = !1;
}
if (!r) {
t.refused = !0;
return;
}
t.started = !0;
const a = this._glide;
t.grabbed = { x: this.options.x ?? 0, y: this.options.y ?? 0 }, a ? (a.cancelled = !0, this._glide = null, t.origin = { x: a.x, y: a.y }) : t.origin = { ...t.grabbed }, this.svgGroup.node.style && (this.svgGroup.node.style.cursor = "grabbing");
}
this.followGovernedPointer(t, s), this.panWhileHeldNearEdge(t);
}
followGovernedPointer(t, e) {
const i = this.slate.clientToWorld({ x: e.clientX, y: e.clientY });
this.options.x = t.grabbed.x + (i.x - t.startWorld.x), this.options.y = t.grabbed.y + (i.y - t.startWorld.y), this.applyPositionAndRotation();
try {
this.slate.markersContainer?.front?.();
} catch {
}
t.last = { point: i, gesture: e }, !t.frame && typeof t.policy.onMove == "function" && (t.frame = requestAnimationFrame(() => {
if (t.frame = 0, !(this._governed !== t || !t.last))
try {
t.policy.onMove(this, t.last.point, t.last.gesture);
} catch (s) {
tt("onMove", s);
}
}));
}
edgePanVelocity(t, e) {
const i = this.slate.element?.getBoundingClientRect?.();
if (!i || typeof window > "u") return { x: 0, y: 0 };
const s = Math.max(i.left, 0), o = Math.max(i.top, 0), r = Math.min(i.right, window.innerWidth || i.right), a = Math.min(i.bottom, window.innerHeight || i.bottom), l = Math.min(gu, (r - s) / 4, (a - o) / 4);
if (!(l > 0)) return { x: 0, y: 0 };
const c = (u) => {
if (u >= l) return 0;
const f = Math.min(1, (l - u) / l);
return f * f * yu;
}, h = e.clientX - t.startClient.x, d = e.clientY - t.startClient.y;
return {
x: (h > 0 ? c(r - e.clientX) : 0) - (h < 0 ? c(e.clientX - s) : 0),
y: (d > 0 ? c(a - e.clientY) : 0) - (d < 0 ? c(e.clientY - o) : 0)
};
}
panWhileHeldNearEdge(t) {
if (t.pan || !t.started || !t.last || typeof requestAnimationFrame > "u" || this.slate?.capabilitiesOf?.(this)?.edgePan === !1) return;
const e = this.edgePanVelocity(t, t.last.gesture);
if (!e.x && !e.y) return;
let i = performance.now();
const s = () => {
if (t.pan = 0, this._governed !== t || !t.started || !t.last || this._destroyed) return;
const o = performance.now(), r = Math.min(64, o - i) / 1e3;
i = o;
const a = this.edgePanVelocity(t, t.last.gesture);
if (!a.x && !a.y) return;
const l = this.slate.getZoom?.() || 1;
this.slate.panBy({ x: a.x * r / l, y: a.y * r / l }), this.followGovernedPointer(t, t.last.gesture), t.pan = requestAnimationFrame(s);
};
t.pan = requestAnimationFrame(s);
}
finishGovernedDrag(t, e, i = "host") {
this._governed = null, this.slate._governedDragNode === this && (this.slate._governedDragNode = null), t.stopListening(), t.frame && typeof cancelAnimationFrame < "u" && cancelAnimationFrame(t.frame), t.frame = 0, t.pan && typeof cancelAnimationFrame < "u" && cancelAnimationFrame(t.pan), t.pan = 0, this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null;
let s = !1;
const o = () => {
s || this._destroyed || (s = !0, this.isOnSlate() && (this.svgGroup?.node?.style && this._governanceApplied && (this.svgGroup.node.style.cursor = this.slate?.governanceOf?.(this)?.capabilities.cursor ?? "grab"), this.settleAfterDrag(!0)));
}, r = On();
if (t.started) {
let a = { accept: !1 };
if (e)
try {
a = t.policy.onEnd(this, e.point, e.gesture) ?? { accept: !1 };
} catch (l) {
tt("onEnd", l);
}
else
try {
t.policy.onCancel?.(this, i);
} catch (l) {
tt("onCancel", l);
}
!this._destroyed && this.slate.nodes?.one?.(this.id) === this && (a.accept ? a.settle ? this.position(a.settle.x, a.settle.y, o, void 0, r ? 0 : 160) : o() : this.position(t.origin.x, t.origin.y, o, void 0, r ? 0 : 180), setTimeout(o, 400));
} else
o();
}
cancelGovernedDrag(t = "host") {
const e = this._governed;
if (!e) return !1;
try {
V(window, "mousemove.drag"), V(window, "touchmove.drag"), V(window, "mouseup.drag"), V(window, "touchend.drag"), this.svgGroup.remember?.("_draggable")?.init(!0);
} catch {
}
return this.finishGovernedDrag(e, null, t), !0;
}
pointerFromDragEvent(t) {
const e = t?.detail?.event ?? t;
if (!e) return null;
const i = e.touches?.[0] ?? e.changedTouches?.[0] ?? e;
return typeof i.clientX == "number" && typeof i.clientY == "number" ? { x: i.clientX, y: i.clientY } : null;
}
position(t, e, i, s, o) {
this.id;
const r = this.options.x ?? t, a = this.options.y ?? e;
if (this.options.x = t, this.options.y = e, !!o && o > 0 && typeof requestAnimationFrame < "u" && typeof performance < "u" && (r !== t || a !== e)) {
const c = { x: t, y: e, cancelled: !1 };
this._glide = c;
const h = performance.now(), d = () => {
if (this._destroyed || !this.svgGroup || c.cancelled) return;
const u = Math.min(1, (performance.now() - h) / o), f = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
this.options.x = r + (t - r) * f, this.options.y = a + (e - a) * f, this.applyPositionAndRotation(), u < 1 ? (this.isSelected() && this.resizeRotate?.syncOverlay?.(), requestAnimationFrame(d)) : (this.options.x = t, this.options.y = e, this.applyPositionAndRotation(), this._glide === c && (this._glide = null), i && i(), this.refreshSelectionDecorations());
};
requestAnimationFrame(d);
} else
this.applyPositionAndRotation(), i && i(), this.refreshSelectionDecorations();
}
isSelected() {
return !!this.slate?.selectedNodes?.includes?.(this);
}
toFront(t = !0) {
const e = this.slate;
if (!t) {
e.holdsNotes?.(this) || this.svgGroup.front();
return;
}
this.svgGroup.front(), this.slate.nodes?.reorder?.(this.id, "front"), e.keepFramesBehind?.(), this.slate.broadcast?.("onNodeToFront", { id: this.id });
}
toBack(t = !0) {
this.svgGroup.back();
const e = this.slate;
t && this.slate.nodes?.reorder?.(this.id, "back"), e.keepFramesBehind?.({ list: t }), e.keepLinesUnderNotes?.(), t && this.slate.broadcast?.("onNodeToBack", { id: this.id });
}
setCommentBadge(t, e = "unresolved") {
if (this.clearCommentBadge(), !t || t < 0 || !this.svgGroup) return;
const i = this.options.width || 100, s = this.options.height || 100, o = 11;
let r = i - 2, a = 2;
const l = String(
this.options.vectorPath || this.options.shape || "rectangle"
).toLowerCase();
this.nestedSvg ? (r = i * 0.72, a = s * 0.28) : l === "circle" || l === "ellipse" ? (r = i * 0.85, a = s * 0.15) : this.contentPath && l !== "rectangle" && l !== "roundedrectangle" && (r = i * 0.72, a = s * 0.28);
const c = e === "resolved" ? "#2e7d32" : e === "empty" ? "#6b7280" : "#e5484d", h = this.svgGroup.group().addClass("comment-badge");
h.circle(o * 2).center(r, a).fill(c).stroke({
color: "#ffffff",
width: 1.5
});
const d = t > 99 ? "99+" : String(t);
h.text(d).font({
size: 12,
anchor: "middle",
family: "sans-serif",
weight: "bold"
}).fill("#ffffff").center(r, a).attr("dy", "0.05em"), h.attr("pointer-events", "none"), this._commentBadge = h, this._commentBadgeState = { count: t, kind: e };
}
clearCommentBadge() {
const t = this._commentBadge;
if (t) {
try {
t.remove();
} catch {
}
this._commentBadge = void 0;
}
this._commentBadgeState = void 0;
}
remove() {
try {
this.slate?._lineTool?.nodeId === this.id && this.slate.cancelLineTool?.();
} catch {
}
this.connectionHandles.container && (this.connectionHandles.container.remove(), this.connectionHandles.container = void 0), this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview.container = void 0), this.hideNodeCog(), this._removed = !0, this.slate?._connHoverOwner === this && (this.slate._connHoverOwner = null), this.svgGroup?.remove(), vs(this);
}
destroy() {
this._destroyed = !0, this.slate?._connHoverOwner === this && (this.slate._connHoverOwner = null), this._svgViewboxTimeoutId !== null && (clearTimeout(this._svgViewboxTimeoutId), this._svgViewboxTimeoutId = null), this._dragEndTimeoutId !== null && (clearTimeout(this._dragEndTimeoutId), this._dragEndTimeoutId = null), this._previewViewboxTimeoutId !== null && (clearTimeout(this._previewViewboxTimeoutId), this._previewViewboxTimeoutId = null), this.resizeRotate?.isEnabled() && this.resizeRotate.disable(), this.connector && this.connector.isActive && this.connector.disable(), this.relationships && (this.relationships.disable(), this.relationships.removeAll()), this.connectionHandles.container && (this.connectionHandles.container.remove(), this.connectionHandles.container = void 0), this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview.container = void 0), this.media?.destroy(), this.svgGroup.remove(), vs(this), this.isDragging = !1;
}
hide() {
this.svgGroup.hide();
}
show() {
this.svgGroup.show();
}
setText(t) {
if (!this.svgGroup && !this._removed) {
const i = this.options.text !== t;
this.options.text = t, i && this.slate.broadcast?.("onNodeTextChanged", { id: this.id, text: t });
return;
}
if (!this.textElement) return;
const e = this.options.text !== t;
this.options.text = t, this.renderWrappedText(t), this.centerText(), this.fitHeightToText(), this.svgGroup.node.setAttribute("aria-label", t || "Unnamed node"), e && this.slate.broadcast?.("onNodeTextChanged", { id: this.id, text: t });
}
redrawSizedOutline(t, e) {
const i = this.contentPath;
if (!i || this.nestedSvg) return;
const s = _s(
Cs(this.options.shape, this.options.vectorPath),
t,
e
);
if (s)
try {
i.plot(s.path), this.backgroundRect?.viewbox?.(s.viewBox), delete i.node.__outlineSamples, delete i.node.__outlineLen;
} catch {
}
}
setSize(t, e) {
if (this.queueGeometryNotice(), this.options.shape === "circle") {
const s = Math.min(t, e);
t = s, e = s;
}
if (this.options.width = t, this.options.height = e, this.backgroundRect instanceof He)
this.backgroundRect.size(t, e);
else if (this.backgroundRect instanceof mn) {
const s = this.options.width = this.options.height = Math.min(t, e);
this.backgroundRect.size(s, s);
} else if (this.backgroundRect instanceof Ge)
this.backgroundRect.size(t, e);
else {
try {
this.backgroundRect.size?.(t, e);
} catch (s) {
console.warn("NODE_DEBUG: not resized:", s);
}
this.redrawSizedOutline(t, e);
}
if (this.nestedSvg) {
const s = this.backgroundRect.x?.() ?? 0, o = this.backgroundRect.y?.() ?? 0;
this.nestedSvg.size(t, e).move(s, o);
}
if (vd(this), this.images?.fit(), this.resizeTarget)
try {
this.resizeTarget.size(t, e);
} catch {
}
this.textElement && this.options.text && this.renderWrappedText(this.options.text), this.centerText(), this._linkBadge && this.updateLinkIndicator(), this.media?.update();
const i = this._commentBadgeState;
i && this.setCommentBadge(i.count, i.kind);
}
applyShapeFill(t, e) {
if (this.images?.hasImage() && t === (this.contentPath ?? this.backgroundRect)) {
this.images.update();
return;
}
if (this.options.fillGradient && xd(this, t) || !t?.fill || !e) return;
const i = String(e).split("-").filter(Boolean);
if (i.length >= 2)
try {
const s = this.svgGroup.gradient("linear", (o) => {
o.stop(0, i[0]), o.stop(1, i[i.length - 1]);
});
t.fill(s);
return;
} catch {
}
t.fill(i[0] || e);
}
setColors(t, e) {
const i = this.contentPath ?? this.backgroundRect;
if (t) {
this.options.backgroundColor = t, this.applyShapeFill(i, t);
const s = String(this.options.fontColor || "").toLowerCase(), o = [
"",
"#fff",
"#ffffff",
"#000",
"#000000",
"white",
"black"
].includes(s), r = this.options.fontColor || "#000000", a = String(bd(this.options) ?? t);
if (o && this.textElement && a.startsWith("#") && rd(r, a) < 3) {
const l = rr(a);
this.options.fontColor = l;
try {
this.textElement.font({ fill: l });
} catch {
}
}
}
e && (this.options.borderColor = e, i.stroke({ color: e })), (t || e) && (this._linkBadge?.node?.hasAttribute?.("data-link-stack") && this.updateLinkIndicator(), this.slate.broadcast?.("onNodeColorChanged", {
id: this.id,
color: this.options.backgroundColor,
borderColor: this.options.borderColor
}));
}
applyBorder() {
const t = this.contentPath ?? this.backgroundRect;
if (!t || typeof t.stroke != "function") return;
const { borderColor: e, borderWidth: i, borderOpacity: s } = this.options, o = { dasharray: this.borderDashArray() };
e && (o.color = e), i !== void 0 && (o.width = i), s !== void 0 && (o.opacity = s), t.stroke(o);
}
borderDashArray() {
const { borderStyle: t, borderWidth: e } = this.options, i = e || 1, s = {
"-": [3, 1],
dashed: [3, 1],
".": [1, 1],
dotted: [1, 1],
"--.": [8, 3, 1, 3],
combo: [8, 3, 1, 3]
};
return t && s[t] ? s[t].map((o) => o * i).join(",") : "none";
}
lock() {
this.options.isLocked = !0, this.options.allowDrag = !1, this.svgGroup.draggable && this.svgGroup.draggable(!1), this.disableResizeRotate();
}
unlock() {
this.options.isLocked = !1, this.options.allowDrag = !0, this.makeDraggable(), this.enableResizeRotate();
}
enableResizeRotate() {
this.id, this.slate.enableNodeResizeRotate(this);
}
disableResizeRotate() {
this.id, this.slate.disableNodeResizeRotate(this);
}
enableResize() {
this.resizeRotate.updateOptions({ resizeEnabled: !0 });
}
disableResize() {
this.resizeRotate.updateOptions({ resizeEnabled: !1 });
}
enableRotate() {
this.resizeRotate.updateOptions({ rotateEnabled: !0 });
}
disableRotate() {
this.resizeRotate.updateOptions({ rotateEnabled: !1 });
}
isResizeRotateEnabled() {
return this.resizeRotate.isEnabled();
}
setRotation(t, e) {
this.options.rotate || (this.options.rotate = { rotationAngle: 0 });
const i = this.options.rotate.rotationAngle || 0;
if (!!e && e > 0 && typeof requestAnimationFrame < "u" && typeof performance < "u" && i !== t) {
const o = t - i, r = performance.now(), a = () => {
if (this._destroyed || !this.svgGroup || !this.options.rotate) return;
const l = Math.min(1, (performance.now() - r) / e), c = l < 0.5 ? 2 * l * l : 1 - Math.pow(-2 * l + 2, 2) / 2;
this.options.rotate.rotationAngle = i + o * c, this.applyPositionAndRotation(), l < 1 ? requestAnimationFrame(a) : (this.options.rotate.rotationAngle = t, this.applyPositionAndRotation(), this.refreshSelectionDecorations());
};
requestAnimationFrame(a);
} else
this.options.rotate.rotationAngle = t, this.applyPositionAndRotation(), this.refreshSelectionDecorations();
}
refreshSelectionDecorations() {
const t = this.slate;
!t || this._destroyed || t.selectedNodes?.includes?.(this) && t.queueSelectionDecorationRefresh?.();
}
queueGeometryNotice() {
try {
this.slate?.nodeGeometryChanged?.(this);
} catch {
}
}
applyPositionAndRotation(t = !0) {
if (this.queueGeometryNotice(), !this.svgGroup) return;
const e = this.options.x || 0, i = this.options.y || 0, s = this.options.width || 0, o = this.options.height || 0, r = this.options.rotate?.rotationAngle || 0;
if (t && typeof this.svgGroup.node?.removeAttribute == "function" && typeof this.svgGroup.bbox == "function")
try {
this.svgGroup.node.removeAttribute("transform");
const l = this.resizeTarget ?? this.backgroundRect, c = l ? { x: l.x(), y: l.y() } : this.svgGroup.bbox();
c && (Math.abs(c.x) > 0.01 || Math.abs(c.y) > 0.01) && this.svgGroup.children().forEach((h) => {
typeof h?.dmove == "function" && h.dmove(-c.x, -c.y);
});
} catch (l) {
console.warn("NODE_DEBUG: not placed:", l);
}
try {
const l = (c) => {
const h = Math.abs(c?.transform?.()?.rotate) > 0.01;
return h && c.node.removeAttribute("transform"), h;
};
l(this.nestedSvg), l(this.textElement) && this.centerText();
} catch {
}
const a = r ? `translate(${e} ${i}) rotate(${r} ${s / 2} ${o / 2})` : `translate(${e} ${i})`;
this.svgGroup.node.setAttribute("transform", a);
try {
this.svgGroup.fire?.("transform");
} catch {
}
try {
this.slate._activeLineCog && this.slate.clearLineCog?.();
} catch {
}
}
applyInteractionRotation(t) {
this.options.rotate = { ...this.options.rotate, rotationAngle: t }, this.applyPositionAndRotation(!1);
}
finalizeInteraction() {
this.applyPositionAndRotation(), this.textElement && this.centerText(), this.slate?.getSelectedNodes().includes(this) && (this.resizeRotate?.syncOverlay(), this.updateConnectionHandlePositions(), this.showNodeCog());
}
getRotation() {
if (this.options.rotate?.rotationAngle !== void 0 && this.options.rotate.rotationAngle !== 0)
return this.options.rotate.rotationAngle;
for (const t of [this.svgGroup, this.backgroundRect])
try {
const e = t?.transform(), i = e?.rotation || e?.rotate;
if (i) return i;
} catch (e) {
console.warn("NODE_DEBUG: not placed:", e);
}
return 0;
}
enableConnector() {
this.connector.enable();
}
enableConnectorWithInteractive(t) {
if (this.connector.enable(), !t) return;
const e = this.svgGroup;
try {
const i = e?.connectable?.({}, e);
if (!i?.makeInteractive) return;
this.enableConnectionHandles(), i.makeInteractive(), i.connector?.remove?.();
} catch (i) {
console.warn("NODE_DEBUG: makeInteractive:", i);
}
}
disableConnector() {
this.connector.disable();
}
connectTo(t, e) {
return this.connector.connectTo(t, e);
}
disconnectFrom(t) {
return this.connector.disconnectFrom(t);
}
disconnectAll() {
this.connector.disconnectAll();
}
getConnections() {
return this.connector.getConnections();
}
getConnection(t) {
return this.connector.getConnection(t);
}
isConnectorEnabled() {
return this.connector.isEnabled();
}
calculatePathBounds(t, e, i) {
const s = t.match(/viewBox=["']([^"']+)["']/);
if (s) {
const a = s[1].split(/\s+/).map(Number);
if (a.length === 4)
return {
x: a[0],
y: a[1],
width: a[2],
height: a[3]
};
}
const o = t.match(/width=["']([^"']+)["']/), r = t.match(/height=["']([^"']+)["']/);
if (o && r) {
const a = parseInt(o[1]), l = parseInt(r[1]);
if (!isNaN(a) && !isNaN(l))
return { x: 0, y: 0, width: a, height: l };
}
return { x: 0, y: 0, width: 24, height: 24 };
}
setupSelectionBehavior() {
this.svgGroup.on("dblclick", (s) => {
this.isResizeRotateHandle(s.target) || this.handleDoubleClickEdit();
});
let t = null;
const e = 5;
this.svgGroup.on("pointerdown", (s) => {
if (this.isResizeRotateHandle(s.target) || Se(s))
return void (t = null);
const o = this.options.groupId, r = this.slate.getSelectedNodes();
if (t = {
x: s.clientX || s.detail?.x || 0,
y: s.clientY || s.detail?.y || 0,
g: !!o && r.length > 1 && r.includes(this) && this.slate.getEnteredGroupId() !== o && r.every((a) => a.options.groupId === o)
}, (s.pointerType === "touch" || s.pointerType === "pen") && typeof window < "u") {
const a = s.pointerId, l = (c) => {
if (c.pointerId !== a) return;
window.removeEventListener("pointerup", l, !0), window.removeEventListener("pointercancel", l, !0);
const h = c.target;
c.type === "pointerup" && !(h && this.svgGroup?.node?.contains?.(h)) && i(c);
};
window.addEventListener("pointerup", l, !0), window.addEventListener("pointercancel", l, !0);
}
}), this.svgGroup.on("pointerup", (s) => i(s));
const i = (s) => {
if (this.isResizeRotateHandle(s.target)) {
t = null;
return;
}
if (t) {
if (Math.hypot(
(s.clientX || s.detail?.x || 0) - t.x,
(s.clientY || s.detail?.y || 0) - t.y
) <= e)
if (this.media?.hasMedia() && this.slate.isReadOnly?.())
this.media.play();
else if (this.slate.isReadOnly?.() && this.slate.editsWhileViewOnly?.(this))
this.editor?.startInline?.();
else if (this.links?.hasLink?.() && (this.slate.isReadOnly?.() || this.followsLinkOnClick(s)))
this.links.navigate(s);
else {
const r = s.ctrlKey || s.metaKey || s.shiftKey, a = s.pointerType === "touch" || s.pointerType === "pen", l = Date.now(), c = l - this._lastClickTime < (a ? 500 : 400);
!c && !r && t.g ? this.slate.enterGroup(this.options.groupId, this) : this.slate.selectNodes([this], r), c ? (this._lastClickTime = 0, this.handleDoubleClickEdit()) : this._lastClickTime = l;
}
t = null;
}
};
}
followsLinkOnClick(t) {
if (t?.shiftKey || t?.metaKey || t?.ctrlKey || t?.altKey || this.editor?.isInlineEditing?.()) return !1;
const e = this.slate?.options?.events?.followLinkOnClick, i = this.options.link;
if (typeof e != "function" || !i?.show || !i.data) return !1;
try {
return e(this, { ...i }) === !0;
} catch {
return !1;
}
}
requestTextPane() {
const t = this.slate.options.events;
t?.onTextPaneRequested && (this.slate.isReadOnly?.() || this.slate.isCommentOnly?.() || this.options.isLocked || this.slate.governanceOf?.(this) || this.slate.capabilitiesOf?.(this)?.canEditText !== !1 && t.onTextPaneRequested(this, (e = {}) => {
this.editor?.set(
e.text ?? this.options.text ?? "",
e.fontSize,
e.fontFamily,
e.fontColor ?? e.foregroundColor,
e.textOpacity ?? e.opacity,
e.textXAlign,
e.textYAlign
);
}));
}
handleDoubleClickEdit() {
if (this.media?.hasMedia()) {
this.media.play();
return;
}
const t = this.slate, e = this.options.groupId;
e && typeof t?.enterGroup == "function" && t.getEnteredGroupId?.() !== e && (t.enterGroup(e, this), !String(this.options.text ?? "").trim() || !this.canEditTextInline()) || t?.capabilitiesOf?.(this).canEditText !== !1 && (!this.options.isComment && !this.nestedSvg && !this.options.isLocked && (!this.slate.isReadOnly?.() || t?.editsWhileViewOnly?.(this)) && !this.slate.isCommentOnly?.() && typeof this.editor?.startInline == "function" ? this.editor.startInline() : this.requestTextPane());
}
canEditTextInline() {
const t = this.slate;
return !this._destroyed && !!this.svgGroup && !this.options.isComment && !this.media?.hasMedia() && !this.options.ink && !this.nestedSvg && !this.options.isLocked && t?.options?.enabled !== !1 && (!t?.isReadOnly?.() || !!t?.editsWhileViewOnly?.(this)) && !t?.isCommentOnly?.() && t?.capabilitiesOf?.(this).canEditText !== !1 && typeof this.editor?.startInline == "function";
}
beginNamingCreatedNode(t, e) {
const i = this.slate, s = () => i.announce?.(`Node added: ${t.options.text || "(unnamed)"}`), o = t.canEditTextInline();
if (!o && e === "plug") return s();
if (e !== "drop") {
const c = i.canvas.viewbox(), h = t.resizeTarget;
let d;
if (h?.rbox)
d = h.rbox(i.canvas);
else {
const { x: m = 0, y: g = 0, width: b = 0, height: y = 0 } = t.options;
d = t.getRotation() ? t.svgGroup.rbox(i.canvas) : { x: m, y: g, x2: m + b, y2: g + y };
}
const u = (m, g, b, y) => {
const w = Math.min(24, Math.max(0, (y - (g - m)) / 2));
return g - m > y ? (m + g) / 2 - y / 2 : m - w < b ? m - w : g + w > b + y ? g + w - y : b;
}, f = u(d.x, d.x2, c.x, c.width), p = u(d.y, d.y2, c.y, c.height);
(f !== c.x || p !== c.y) && i.pan({ x: f, y: p });
}
const r = () => i.selectNodes([t]);
typeof i.withoutAnnouncements == "function" ? i.withoutAnnouncements(r) : r();
const a = i.getSelectedNodes?.() ?? [], l = a.length === 1 && a[0] === t;
if (o && l && t.editor.startInline({
caret: "end",
preventScroll: !0,
returnFocus: e === "keyboard"
})) {
i.announce?.("Connected note added. Type its name, then press Enter.");
return;
}
e === "keyboard" && t.svgGroup.node.focus({ preventScroll: !0 }), s();
}
isResizeRotateHandle(t) {
if (!t || !t.classList) return !1;
const e = [
"svg-select-point",
"svg-resize-handle",
"svg_select_handle",
"svg_select_handle_rot",
"svg_select_handle_lt",
"svg_select_handle_rt",
"svg_select_handle_rb",
"svg_select_handle_lb",
"svg_select_handle_t",
"svg_select_handle_r",
"svg_select_handle_b",
"svg_select_handle_l",
"svg_select_handle_point"
];
for (const i of e)
if (t.classList.contains(i))
return !0;
return !!(t.getAttribute && (t.getAttribute("data-handle") || t.getAttribute("data-resize") || t.getAttribute("data-rotate")));
}
onSelected() {
}
showNodeCog() {
if (this.options.allowMenu === !1) return;
this.hideNodeCog();
const t = this.slate;
if (t.hostDrawsToolbar?.()) return;
const e = t.markersContainer || t.canvas;
if (!e || !this.svgGroup) return;
let i, s;
try {
const b = this.svgGroup.rbox(t.canvas);
i = b.x + b.width / 2, s = b.y;
} catch {
i = (this.options.x || 0) + (this.options.width || 0) / 2, s = this.options.y || 0;
}
const o = 15, r = 6, a = "#5b6472", l = t.capabilitiesOf?.(this), c = !!t.governanceOf?.(this);
if (c && l?.canDelete === !1) return;
const h = [];
if (l?.canDelete !== !1 && t.mayDelete?.(this) !== !1 && h.push({ key: "delete", color: "#e5484d", onClick: () => this.slate.removeNode(this.id) }), l?.canConnect !== !1 && h.push({ key: "plug", color: a, onPress: (b) => this.startConnectDrag(b) }), !c && typeof t.options?.events?.onMenuRequested == "function" && h.push({ key: "cog", color: a, onClick: () => this.menu?.open?.() }), !h.length) return;
const d = h.length, u = o * 2 + r, f = d * (o * 2) + (d - 1) * r, p = i - f / 2 + o, m = s - (o + 28 + 36), g = e.group().addClass("node-cog").addClass("node-toolbar");
g.rect(f + 14, o * 2 + 10).radius((o * 2 + 10) / 2).center(i, m).fill("#ffffff").stroke({ color: "#e3e5ea", width: 1 }), h.forEach((b, y) => {
const w = p + y * u, v = g.group().addClass(`node-tool-${b.key}`);
v.circle(o * 2).center(w, m).fill("#ffffff").attr("fill-opacity", 1e-3), ae.drawToolIcon(v, b.key, w, m, b.color), v.attr("pointer-events", "all");
try {
v.node.style.cursor = "pointer";
} catch {
}
v.on("mousedown", (x) => {
x.stopPropagation?.(), b.onPress && b.onPress(x);
}), v.on("click", (x) => {
x.stopPropagation?.(), b.onClick?.();
});
}), g.attr("pointer-events", "all"), this._nodeCog = g;
try {
t.markersContainer?.front?.();
} catch {
}
}
static drawToolIcon(t, e, i, s, o) {
const r = { color: o, width: 1.6, linecap: "round", linejoin: "round" };
e === "delete" ? (t.line(i - 6, s - 5, i + 6, s - 5).stroke(r), t.line(i - 2.5, s - 5, i - 2, s - 7.5).stroke(r), t.line(i + 2.5, s - 5, i + 2, s - 7.5).stroke(r), t.line(i - 2, s - 7.5, i + 2, s - 7.5).stroke(r), t.path(`M ${i - 4.5} ${s - 4} L ${i - 3.8} ${s + 6.5} L ${i + 3.8} ${s + 6.5} L ${i + 4.5} ${s - 4}`).fill("none").stroke(r), t.line(i - 1.3, s - 2, i - 1.3, s + 4).stroke({ color: o, width: 1.1, linecap: "round" }), t.line(i + 1.3, s - 2, i + 1.3, s + 4).stroke({ color: o, width: 1.1, linecap: "round" })) : e === "plug" ? (t.line(i - 4, s + 4, i + 4, s - 4).stroke(r), t.circle(4.4).center(i - 4.5, s + 4.5).fill(o), t.circle(4.4).center(i + 4.5, s - 4.5).fill("#ffffff").stroke(r)) : t.text("⚙").font({ size: 17, anchor: "middle", family: "sans-serif" }).fill(o).center(i, s).attr("dy", "0.05em");
}
hideNodeCog() {
if (this._nodeCog) {
try {
this._nodeCog.remove();
} catch {
}
this._nodeCog = void 0;
}
}
startConnectDrag(t) {
const e = this.slate, i = e.canvas;
if (!i || e.capabilitiesOf?.(this).canConnect === !1 || this._connectDragging) return;
this._connectDragging = !0;
const s = e.markersContainer || i;
let o, r;
try {
const y = this.svgGroup.rbox(i);
o = y.cx, r = y.cy;
} catch {
o = (this.options.x || 0) + (this.options.width || 0) / 2, r = (this.options.y || 0) + (this.options.height || 0) / 2;
}
const a = s.path(`M ${o} ${r} L ${o} ${r}`).fill("none").stroke({ color: "#007cff", width: 2, dasharray: "6,4", linecap: "round" }).addClass("connect-drag-line");
a.attr("pointer-events", "none");
let l = null;
try {
l = s.marker(7, 7, (y) => {
y.path("M0,0 L7,3.5 L0,7 z").fill("#007cff").attr("pointer-events", "none");
}), l.ref(6, 3.5), l.attr("pointer-events", "none"), a.marker("end", l);
} catch {
}
try {
e.markersContainer?.front?.();
} catch {
}
const c = (y, w, v, x) => {
const S = Math.hypot(y, w);
if (S > 1e-4) return [y / S, w / S];
const E = Math.hypot(v, x) || 1;
return [v / E, x / E];
}, h = (y, w, v) => {
const x = (y.x || 0) + (y.width || 0) / 2, S = (y.y || 0) + (y.height || 0) / 2, E = w - x, _ = v - S;
if (Math.abs(E) < 1e-3 && Math.abs(_) < 1e-3) return { x, y: S };
const A = E !== 0 ? (y.width || 0) / 2 / Math.abs(E) : 1 / 0, C = _ !== 0 ? (y.height || 0) / 2 / Math.abs(_) : 1 / 0, M = Math.min(A, C);
return { x: x + E * M, y: S + _ * M };
};
let d = null;
const u = () => {
if (d) {
try {
d._preHiStroke !== void 0 && d.node.backgroundRect?.attr?.("stroke", d._preHiStroke), d.node.backgroundRect?.attr?.({
"stroke-dasharray": null,
"stroke-opacity": null
});
} catch {
}
d = null;
}
}, f = (y, w) => {
try {
return i.point(y, w);
} catch {
return { x: o, y: r };
}
}, p = (y, w) => {
let v;
try {
v = a.node.style.display, a.node.style.display = "none";
} catch {
}
const x = document.elementFromPoint(y, w);
try {
v !== void 0 && (a.node.style.display = v);
} catch {
}
const E = x?.closest?.("[data-node-id]")?.getAttribute?.("data-node-id");
if (E && E !== this.id) return e.nodes?.one?.(E) || null;
try {
const _ = e.nodes?.allNodes || [];
for (const A of _) {
if (!A || A.id === this.id) continue;
const C = document.querySelector(`#slateCanvas [data-node-id="${A.id}"]`)?.getBoundingClientRect?.(), M = 14;
if (C && y >= C.left - M && y <= C.right + M && w >= C.top - M && w <= C.bottom + M)
return A;
}
} catch {
}
return null;
}, m = (y) => !!y && e.capabilitiesOf?.(y).canConnect === !1, g = (y) => {
if (t.pointerId != null && y.pointerId !== t.pointerId) return;
const w = f(y.clientX, y.clientY), v = p(y.clientX, y.clientY), x = m(v) ? null : v;
if (x && x.options) {
const S = x.options, E = (S.x || 0) + (S.width || 0) / 2, _ = (S.y || 0) + (S.height || 0) / 2, A = (Nt, Rt, lt, $t) => {
try {
const Kt = Nt?.svgGroup;
if (Kt) {
const xt = re(Kt, [lt, $t]);
if (xt && isFinite(xt[0]) && isFinite(xt[1]))
return { x: xt[0], y: xt[1] };
}
} catch {
}
return h(Rt, lt, $t);
}, C = A(x, S, o, r), M = A(this, this.options, E, _), N = C.x - M.x, R = C.y - M.y, B = Math.hypot(N, R) || 1, k = c(M.x - o, M.y - r, N, R), U = c(C.x - E, C.y - _, -N, -R), K = Math.max(30, Math.min(B * 0.45, 90)), ut = M.x + k[0] * K, vt = M.y + k[1] * K, Ht = C.x + U[0] * K, kt = C.y + U[1] * K;
a.plot(
`M ${M.x} ${M.y} C ${ut} ${vt} ${Ht} ${kt} ${C.x} ${C.y}`
);
} else
a.plot(`M ${o} ${r} L ${w.x} ${w.y}`);
if (x !== (d?.node || null) && (u(), x && x.backgroundRect)) {
const S = x.backgroundRect;
d = { node: x, _preHiStroke: S.attr("stroke") };
try {
S.attr({ stroke: "#007cff", "stroke-dasharray": "8,4", "stroke-opacity": 0.9 });
} catch {
}
}
}, b = (y) => {
if (t.pointerId != null && y.pointerId !== t.pointerId) return;
window.removeEventListener("pointercancel", b, !0), window.removeEventListener("pointermove", g, !0), window.removeEventListener("pointerup", b, !0), this._connectDragging = !1;
try {
a.remove(), l?.remove?.(), i.node.querySelectorAll(
".connect-drag-line"
).forEach((x) => x.remove());
} catch {
}
if (u(), y.type === "pointercancel") return;
const w = p(y.clientX, y.clientY);
if (!m(w)) {
if (w && w.id !== this.id)
try {
let v;
try {
const x = f(y.clientX, y.clientY), S = w.options || {}, E = rn(
{ x: S.x || 0, y: S.y || 0, width: S.width || 1, height: S.height || 1, rotation: S.rotate?.rotationAngle || 0 },
x
), _ = ir(E.x, E.y);
_ && (v = { targetAnchor: _ });
} catch {
}
this.relationships.addAssociation(w, v);
} catch {
}
else if (!w)
try {
const v = f(y.clientX, y.clientY), x = this.options, S = 16, E = v.x >= (x.x || 0) - S && v.x <= (x.x || 0) + (x.width || 0) + S && v.y >= (x.y || 0) - S && v.y <= (x.y || 0) + (x.height || 0) + S;
if (!e.isReadOnly?.() && !E) {
const C = e.addNode({
x: Math.round(v.x - 60),
y: Math.round(v.y - 35),
width: 120,
height: 70,
text: ""
});
if (C) {
C.announcedByCreator = !0;
const M = () => {
try {
this.relationships.addAssociation(C);
} catch {
}
try {
e.nodes?.one?.(C.id) === C && this.beginNamingCreatedNode(C, "drop");
} catch {
}
};
C.ready?.then ? C.ready.then(M) : M();
}
}
} catch {
}
}
};
window.addEventListener("pointermove", g, !0), window.addEventListener("pointerup", b, !0), window.addEventListener("pointercancel", b, !0);
}
onDeselected() {
}
canUseConnectionHandles() {
const t = this.options.groupId;
return (!t || this.slate.getEnteredGroupId() === t || this.slate.getGroupMembers(t).length < 2) && this.slate.options.enabled !== !1 && !this.slate.isReadOnly() && !this.slate.isCommentOnly() && !this.options.isLocked && this.slate.capabilitiesOf?.(this).canConnect !== !1;
}
focusFirstConnectionHandle() {
return !this._connHandlesPinned || !this.connectionHandlesVisible || !this.canUseConnectionHandles() ? !1 : (this.connectionHandles.top?.node.focus(), !0);
}
createConnectionHandles() {
if (this.connectionHandles.container) {
this.id;
return;
}
this.id, this.connectionHandles.container = this.slate.canvas.group(), this.connectionHandles.container.on(
"mouseenter",
() => this.revealConnHandlesOnHover(!0)
), this.connectionHandles.container.on(
"mouseleave",
() => this.scheduleConnHandlesHide()
);
const t = this.connectionHandles.container.attr("tabindex", -1);
t.on("focusin", () => {
for (const e of pe) this.connectionHandles[e]?.attr("tabindex", 0);
}), t.on("focusout", (e) => {
if (!t.node.contains(e.relatedTarget))
for (const i of pe) this.connectionHandles[i]?.attr("tabindex", -1);
}), Ps().catch(() => {
}), pe.forEach((e) => {
const i = this.connectionHandles.container;
if (!i) return;
const s = i.circle(0).attr({ "fill-opacity": 0 }).addClass("connection-handle-hit"), o = i.circle(0).fill("#007cff").stroke("#ffffff").attr({ role: "button", tabindex: -1, "aria-label": wu[e] }).addClass(`connection-handle connection-handle-${e}`);
this.connectionHandles[e] = o, o.on("keydown", (r) => {
if (r.key === "Tab" && r.shiftKey && e === "top") {
r.preventDefault(), this.svgGroup.node.focus();
return;
}
if (r.key === "Tab" && !r.shiftKey && e === "left") {
if (this.resizeRotate?.focusKnob()) {
r.preventDefault();
return;
}
this.svgGroup.node.focus();
return;
}
if (r.key === "Escape") {
this.svgGroup.node.focus();
return;
}
r.key !== "Enter" && r.key !== " " || (r.preventDefault(), r.stopPropagation(), !(r.repeat || !this._connHandlesPinned || !this.canUseConnectionHandles()) && this.createConnectedNode(e, !0));
});
for (const r of [s, o])
r.node.style.cursor = "pointer", r.on("mouseenter", () => this.showConnectionPreview(e)), r.on("mouseleave", (a) => {
a.relatedTarget !== s.node && a.relatedTarget !== o.node && this.hideConnectionPreview();
}), r.on("click", (a) => {
a.stopPropagation(), !(this.draggedPlug === o || !this.canUseConnectionHandles()) && this.createConnectedNode(e, a.detail === 0 && this._connHandlesPinned);
}), r.node.style.touchAction = "none", r.on("pointerdown", (a) => {
this.beginPlugGesture(a, o, a.pointerType === "touch" ? () => this.createConnectedNode(e) : void 0);
});
}), this.connectionHandles.container && this.connectionHandles.container.hide(), this.updateConnectionHandlePositions();
}
beginNearbyTouchConnection(t) {
if (!this.connectionHandlesVisible || !this.canUseConnectionHandles()) return !1;
let e, i = 14;
for (const r of pe) {
const a = this.connectionHandles[r];
if (!a) continue;
const l = a.node.getBoundingClientRect(), c = Math.hypot(t.clientX - l.left - l.width / 2, t.clientY - l.top - l.height / 2);
l.width && c <= i && (e = { direction: r, handle: a }, i = c);
}
if (!e) return !1;
const { direction: s, handle: o } = e;
return this.beginPlugGesture(t, o, () => this.createConnectedNode(s)), !0;
}
beginPlugGesture(t, e, i) {
if (this.slate.isReadOnly() || Se(t)) return;
t.stopPropagation(), this.draggedPlug = void 0;
const s = this.slate.canvas.node, o = (h) => h.preventDefault();
i && s.addEventListener("touchstart", o, { capture: !0, passive: !1, once: !0 });
const r = () => {
s.removeEventListener("touchstart", o, !0), window.removeEventListener("pointermove", c, !0), window.removeEventListener("pointerup", l, !0), window.removeEventListener("pointercancel", a, !0);
}, a = (h) => {
h.pointerId === t.pointerId && r();
}, l = (h) => {
h.pointerId === t.pointerId && (r(), i?.());
}, c = (h) => {
h.pointerId !== t.pointerId || Math.hypot(h.clientX - t.clientX, h.clientY - t.clientY) <= 5 || (r(), this.draggedPlug = e, this.startConnectDrag(t));
};
window.addEventListener("pointermove", c, !0), window.addEventListener("pointerup", l, !0), window.addEventListener("pointercancel", a, !0);
}
updateConnectionHandlePositions() {
const t = this.connectionHandles.container;
if (!t || !this.connectionHandlesVisible) return;
const e = this.resizeTarget ?? this.backgroundRect;
if (!e?.root?.()) return;
const { x: i, y: s, width: o, height: r } = e.bbox(), { matrix: a, cx: l, cy: c } = this.restingGeometry(e), h = 1 / (t.node.getScreenCTM?.()?.a || 1), d = (globalThis.matchMedia?.("(pointer: coarse)")?.matches ? 4.5 : 9) * h, u = { top: [i + o / 2, s], right: [i + o, s + r / 2], bottom: [i + o / 2, s + r], left: [i, s + r / 2] };
for (const f of pe) {
const p = this.connectionHandles[f];
if (!p) continue;
const [m, g] = u[f], b = m * a.a + g * a.c + a.e, y = m * a.b + g * a.d + a.f, w = 12 * h / (Math.hypot(b - l, y - c) || 1), v = b + (b - l) * w, x = y + (y - c) * w;
p.radius(4.5 * h).center(v, x).attr("stroke-width", 1.5 * h), p.prev()?.radius(d).center(v, x);
}
}
wireConnectionHandleHover() {
this.svgGroup && (this.svgGroup.on("mouseenter", () => {
this.slate._hoverNode = this, this.revealConnHandlesOnHover();
}), this.svgGroup.on("mouseleave", () => this.scheduleConnHandlesHide()));
}
revealConnHandlesOnHover(t = !1) {
if (!this.canUseConnectionHandles()) return;
const e = this.slate, i = e?._connHoverOwner;
t && i !== this || this.isDragging || (i && i !== this && i.releaseConnHover(), e && (e._connHoverOwner = this), this._connHandleHideTimer && (clearTimeout(this._connHandleHideTimer), this._connHandleHideTimer = null), this.connectionHandlesVisible || this.showConnectionHandles());
}
releaseConnHover() {
const t = this.slate;
t?._connHoverOwner === this && (t._connHoverOwner = null), this._connHandleHideTimer && (clearTimeout(this._connHandleHideTimer), this._connHandleHideTimer = null), !(this._connHandlesPinned || this._connectDragging) && this.connectionHandlesVisible && this.hideConnectionHandles();
}
scheduleConnHandlesHide() {
this._connHandlesPinned || (this._connHandleHideTimer && clearTimeout(this._connHandleHideTimer), this._connHandleHideTimer = setTimeout(() => {
if (this._connHandleHideTimer = null, this._connHandlesPinned || this._connectDragging) return;
const t = this.slate;
t?._connHoverOwner === this && (t._connHoverOwner = null), this.hideConnectionHandles();
}, 220));
}
hideHandlesForDrag() {
this._handlesHiddenForDrag || (this._handlesHiddenForDrag = !0, this.slate.frameGestureStart?.("drag"), this.slate.disableNodeResizeRotate(this), this.hideConnectionHandles(), this.slate.getSelectedNodes?.().forEach((t) => {
t !== this && t.hideConnectionHandles?.();
}));
}
showConnectionHandles() {
this._removed || (this.connectionHandles.container || this.createConnectionHandles(), this.id, this.connectionHandlesVisible = !0, this.connectionHandles.container?.attr("aria-hidden", !this._connHandlesPinned), this.connectionHandles.container && this.connectionHandles.container.show(), this.updateConnectionHandlePositions());
}
hideConnectionHandles() {
this.connectionHandles.container && (this.id, this.connectionHandlesVisible = !1, this.connectionHandles.container && this.connectionHandles.container.hide(), this.hideConnectionPreview());
}
restingGeometry(t) {
const e = t.bbox(), i = t.root().screenCTM();
let s;
const o = fd(t.node);
if (o) {
const l = new O(o);
s = i.inverseO().multiplyO(l);
} else
s = i.inverseO().multiplyO(t.screenCTM());
const r = e.x + e.width / 2, a = e.y + e.height / 2;
return { matrix: s, cx: r * s.a + a * s.c + s.e, cy: r * s.b + a * s.d + s.f };
}
showConnectionPreview(t) {
if (this._previewWanted = t, pi) return pi.showPlugPreview(this, t);
Ps().then((e) => this._previewWanted === t && e.showPlugPreview(this, t), () => {
});
}
hideConnectionPreview() {
this._previewWanted = void 0, this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview = void 0);
}
enableConnectionHandles() {
this.canUseConnectionHandles() && (this.id, this._connHandlesPinned = !0, this._connHandleHideTimer && (clearTimeout(this._connHandleHideTimer), this._connHandleHideTimer = null), !(this.isDragging && this._handlesHiddenForDrag) && this.showConnectionHandles());
}
disableConnectionHandles() {
this.id, this._connHandlesPinned = !1, this.hideConnectionHandles();
}
isConnectionHandlesEnabled() {
return this.connectionHandlesVisible;
}
createConnectedNode(t, e = !1) {
this.id;
try {
const i = this.options.width, s = this.options.height, o = 75, r = this.getRotation(), a = r * Math.PI / 180;
let l = 0, c = 0;
switch (t) {
case "top":
l = 0, c = -1;
break;
case "right":
l = 1, c = 0;
break;
case "bottom":
l = 0, c = 1;
break;
case "left":
l = -1, c = 0;
break;
}
const h = l * Math.cos(a) - c * Math.sin(a), d = l * Math.sin(a) + c * Math.cos(a), u = this.resizeTarget ?? this.backgroundRect, { matrix: f, cx: p, cy: m } = this.restingGeometry(u), g = u.bbox(), b = g.x + g.width / 2, y = g.y + g.height / 2;
let w, v;
switch (t) {
case "top":
w = b, v = g.y;
break;
case "right":
w = g.x + g.width, v = y;
break;
case "bottom":
w = b, v = g.y + g.height;
break;
case "left":
w = g.x, v = y;
break;
}
const x = ([K, ut], { a: vt, b: Ht, c: kt, d: Nt, e: Rt, f: lt }) => [K * vt + ut * kt + Rt, K * Ht + ut * Nt + lt], [S, E] = x([w, v], f), _ = Math.sqrt(
Math.pow(S - p, 2) + Math.pow(E - m, 2)
), A = _, C = _ + o + A, M = p + h * C, N = m + d * C, R = M - i / 2, B = N - s / 2, k = this.cloneNodeOptions(R, B, r), U = this.slate.addNode(k);
if (!U) {
console.error("NODE: not connected:");
return;
}
U.id, this.hideConnectionPreview(), U.announcedByCreator = !0, U.ready.then(() => {
this._destroyed || this.slate.getNode(this.id) !== this || this.slate.getNode(U.id) !== U || (this.connectToNode(U), this.canUseConnectionHandles() ? this.beginNamingCreatedNode(U, e ? "keyboard" : "plug") : this.slate.announce(`Node added: ${U.options.text || "(unnamed)"}`));
}).catch((K) => console.error("NODE: not connected:", K));
} catch (i) {
console.error(
"NODE: not connected:",
i
);
}
}
cloneNodeOptions(t, e, i) {
const s = "node_" + Math.random().toString(36).substr(2, 9);
return {
...this.options,
id: s,
x: t,
y: e,
text: "",
rotate: {
rotationAngle: (i !== void 0 ? i : this.options.rotate?.rotationAngle) || 0
}
};
}
connectToNode(t) {
if (this.relationships) {
if (this.relationships.getAssociation?.(t.id))
return;
this.relationships.addAssociation(t);
return;
}
if (!this.connector) {
console.warn(
"NODE_DEBUG: No connector for",
this.id
);
return;
}
this.connector.isEnabled() || this.connector.enable(), this.connector.connectTo(t);
}
};
ae.CLICK_SLOP = 0.5;
let mi = ae;
function Su(n, t) {
if (!n) return !1;
const e = (i) => i ? `${i.x},${i.y}` : "";
return n.childId === t.childId && e(n.targetPoint) === e(t.targetPoint);
}
class Au {
constructor(t) {
this.nodes = /* @__PURE__ */ new Map(), this.unbuilt = /* @__PURE__ */ new Set(), this.slate = t;
}
add(t = {}) {
if (t.id || (t.id = this.generateId()), this.nodes.has(t.id))
return console.warn(`Node with id "${t.id}" already exists`), this.nodes.get(t.id);
const e = new mi(t, this.slate);
this.nodes.set(e.id, e);
const i = e.ready, s = () => {
this.nodes.get(e.id) === e && this.slate.nodeAdded?.(e);
};
if (i && typeof i.then == "function") {
this.unbuilt.add(i);
const o = () => {
this.unbuilt.delete(i);
};
i.then(o, o), i.then(s, () => {
});
} else
s();
return e;
}
building() {
return Array.from(this.unbuilt);
}
stopWaitingFor(t) {
t.forEach((e) => this.unbuilt.delete(e));
}
remove(t) {
const e = this.nodes.get(t);
if (e) {
try {
e.relationships?.removeAll?.();
} catch {
}
this.allNodes.forEach((s) => {
if (s.id !== t)
try {
const o = s.relationships;
((o?.getAssociations?.() || []).some((a) => a.childId === t) || o?.getAssociation?.(t)) && o.removeAssociation(t);
} catch {
}
});
const i = this.slate;
return i?.getSelectedNodes?.()?.includes?.(e) && i.deselectNode?.(e), e.remove(), this.nodes.delete(t), !0;
}
return !1;
}
one(t) {
return this.nodes.get(t);
}
get allNodes() {
return Array.from(this.nodes.values());
}
reorder(t, e) {
const i = this.nodes.get(t);
if (i) {
if (this.nodes.delete(t), e === "front") {
this.nodes.set(t, i);
return;
}
this.nodes = new Map([[t, i], ...this.nodes]);
}
}
setOrder(t) {
const e = t.filter((s, o) => this.nodes.has(s) && t.indexOf(s) === o), i = Array.from(this.nodes.keys()).filter((s) => !e.includes(s));
this.nodes = new Map([...e, ...i].map((s) => [s, this.nodes.get(s)]));
}
applyOrder(t) {
const e = Array.from(this.nodes.keys()), i = t.filter((a, l) => this.nodes.has(a) && t.indexOf(a) === l), s = new Set(i);
let o = 0;
const r = e.map((a) => s.has(a) ? i[o++] : a);
this.nodes = new Map(r.map((a) => [a, this.nodes.get(a)])), this.nodes.forEach((a) => a.svgGroup?.front?.()), this.slate?.keepFramesBehind?.(), this.slate?.keepLinesUnderNotes?.();
}
clear() {
const t = this.slate, e = this.allNodes;
e.length && t?.clearLineCog?.(), e.forEach((i) => {
try {
t?.getSelectedNodes?.()?.includes?.(i) && t.putAwaySelectionUi?.(i);
} catch {
}
try {
i.connector?.disconnectAll?.();
} catch {
}
i.remove();
}), this.nodes.clear();
}
destroy() {
this.clear(), this.slate = null;
}
moveNodes(t, e = {}) {
const i = t?.data ?? t ?? {}, s = e.animate === !1 || i.dur === 0 ? 0 : i.dur ?? 400, o = [];
Array.isArray(i.nodes) && i.nodes.forEach(
(r) => o.push({
id: r.id,
x: r.x,
y: r.y,
groupId: r.groupId,
hasGroupId: Object.prototype.hasOwnProperty.call(r, "groupId"),
isLocked: r.isLocked
})
), Array.isArray(i.nodeOptions) && i.nodeOptions.forEach(
(r) => o.push({
id: r.id,
...jd(r),
groupId: r.groupId,
hasGroupId: Object.prototype.hasOwnProperty.call(r, "groupId"),
isLocked: r.isLocked
})
), o.forEach((r) => {
const a = this.one(r.id);
a && (Number.isFinite(r.x) && Number.isFinite(r.y) && a.position(r.x, r.y, void 0, void 0, s), r.hasGroupId && (a.options.groupId = r.groupId || void 0), r.isLocked === !0 && !a.options.isLocked ? a.lock() : r.isLocked === !1 && a.options.isLocked && a.unlock());
});
}
addRelationship(t, e = !1) {
const { parentId: i, childId: s, targetPoint: o } = t || {}, r = i ? this.one(i) : void 0;
if (!r) {
console.warn("NODESMANAGER_DEBUG: no parent", i);
return;
}
const a = [r].filter((h) => !h.relationships && h.ready);
if (a.length && !e) {
Promise.all(a.map((h) => h.ready)).then(() => this.addRelationship(t, !0)).catch((h) => console.warn("NODESMANAGER_DEBUG: not connected", h));
return;
}
const l = t.id;
if (l) {
const h = this.allNodes.find((d) => d.relationships?.hasAssociationId?.(l));
if (h) {
const d = h.relationships.getAssociations?.().find((u) => u.id === l);
if (h === r && Su(d, t)) return;
h.relationships.removeAssociation(l);
}
} else if (r.relationships?.getAssociation?.(s))
return;
if (o) {
r.relationships?.addFloatingAssociation(
o,
t
);
return;
}
const c = s ? this.one(s) : void 0;
if (!c) {
console.warn(
"NODESMANAGER_DEBUG: no child",
i,
s
);
return;
}
r.relationships?.addAssociation(c, t);
}
removeRelationship(t) {
const { parentId: e, childId: i, id: s } = t || {}, o = e ? this.one(e) : void 0;
!o || !i && !s || o.relationships?.removeAssociation(s || i);
}
generateId() {
return "node_" + Math.random().toString(36).substr(2, 9) + "_" + Date.now();
}
count() {
return this.nodes.size;
}
forEach(t) {
this.nodes.forEach(t);
}
filter(t) {
return this.allNodes.filter(t);
}
find(t) {
return this.allNodes.find(t);
}
}
function _r(n, t, e) {
const i = t || n.nodes.allNodes, o = (typeof n.isDerivedNode == "function" ? i.filter((r) => !n.isDerivedNode(r)) : i).map(
(r) => Mu(r)
);
return e && o.forEach((r, a) => {
r.options._presentationIndex = a;
}), {
options: Tu(n.options),
nodes: o,
shareId: n.options.shareId || ""
};
}
async function Sr(n, t, e = !1, i = !1, s = {}) {
const o = typeof n == "string" ? JSON.parse(n) : n, r = e ? null : t.takeInlineDraft?.() ?? null;
t.beginRemoteApply?.();
let a = !1;
try {
const l = Cu(o, t, e, i, s);
await (t.holdUntilLoaded?.(l) ?? l), a = !0;
} finally {
if (t.endRemoteApply?.(), !a && !e)
try {
t.notifyNotesReplaced?.();
} catch {
}
}
e || t.notifyNotesReplaced?.(), r && t.resumeInlineDraft?.(r);
}
async function Cu(n, t, e, i, { settle: s = !0, linesOnly: o = !1 } = {}) {
if (n.options) {
const a = n.options;
Object.assign(t.options, a), !e && !("style" in n.options) && delete t.options.style, !e && !("styleOriginal" in n.options) && delete t.options.styleOriginal, !e && !("infographic" in n.options) && delete t.options.infographic, n.shareId && (t.options.shareId = n.shareId), t.applyContainerStyle?.();
}
if (!e) {
t.nodes.clear();
try {
t.linesContainer?.clear?.();
} catch {
}
}
const r = /* @__PURE__ */ new Map();
if (Array.isArray(n.nodes)) {
for (const l of n.nodes) {
const c = Eu(l.options), h = t.nodes.one(c.id);
if (h && o)
r.set(c.id, h);
else if (h)
Object.assign(h.options, c), c.x !== void 0 && c.y !== void 0 && h.position(c.x, c.y), r.set(c.id, h);
else {
const d = t.addNode(c);
d && r.set(d.id, d);
}
}
const a = [];
for (const l of r.values())
l.ready && a.push(l.ready);
a.length > 0 && await Promise.all(a);
for (const l of n.nodes) {
const c = l.options.id || l.options.xPos !== void 0 ? Xi(l.options).id : l.options.id;
if (!c) continue;
const h = r.get(c) || t.nodes.one(c);
if (!h) continue;
const d = l.relationships?.associations;
if (!(!Array.isArray(d) || d.length === 0))
for (const u of d) {
const f = Xd(u);
if (f.targetPoint && h?.relationships) {
h.relationships.addFloatingAssociation(
f.targetPoint,
f
);
continue;
}
const p = r.get(f.childId) || t.nodes.one(f.childId);
if (p && h)
if (h.relationships)
h.relationships.addAssociation(p, f);
else
try {
h.connector.isEnabled() || h.connector.enable(), h.connector.connectTo(p, {
lineColor: f.lineColor,
lineWidth: f.lineWidth
});
} catch (m) {
console.warn(
"SERIALIZATION_DEBUG: No connection:",
f.parentId,
"->",
f.childId,
m
);
}
}
}
}
if (s && (t.keepFramesBehind?.(), t.keepLinesUnderNotes?.()), !i && t.panZoom) {
const a = () => {
const c = t.nodes?.allNodes ?? [];
if (!c.length) return null;
let h = 1 / 0, d = -1 / 0;
for (const u of c) {
const f = u.options.x ?? 0, p = u.options.width ?? 100;
h = Math.min(h, f), d = Math.max(d, f + p);
}
return (h + d) / 2;
}, l = (c) => {
if (t._destroyed) return;
const h = t.element?.getBoundingClientRect?.(), d = !!h && h.width > 1 && h.height > 1, u = a();
if (d && u !== null) {
try {
t.fitToContent();
} catch {
}
const f = t.canvas?.viewbox?.();
if (f && Math.abs(f.x + f.width / 2 - u) < f.width / 2) {
typeof requestAnimationFrame < "u" && requestAnimationFrame(() => {
try {
t.fitToContent();
} catch {
}
});
return;
}
}
c < 60 && setTimeout(() => l(c + 1), 50);
};
l(0);
}
}
function Mu(n) {
const t = pt(n.options);
if (n.svgGroup)
try {
const i = n.svgGroup.bbox();
t.xPos = n.options.x ?? i.x, t.yPos = n.options.y ?? i.y;
} catch {
t.xPos = n.options.x ?? 0, t.yPos = n.options.y ?? 0;
}
if (n.getRotation) {
const i = n.getRotation();
i !== 0 && (t.rotate = { rotationAngle: i });
}
const e = [];
if (n.relationships && typeof n.relationships.serialize == "function") {
const i = n.relationships.serialize();
if (i?.associations) {
const s = n.slate, o = (r) => typeof r == "string" && typeof s?.isDerivedNode == "function" && s.isDerivedNode(s.nodes?.one?.(r));
e.push(
...i.associations.filter((r) => !o(r.childId)).map((r) => qd(r))
);
}
} else if (n.connector) {
const i = n.connector.getConnections();
for (const s of i)
(s.source === n || s.source?.id === n.id) && e.push({
childId: s.target?.id || s.target,
parentId: n.id,
isStraightLine: !1,
lineColor: s.lineColor || "#666666",
lineEffect: "",
lineOpacity: 1,
lineType: "bezier",
lineCurviness: 0.1,
lineCurveType: "cubic",
lineWidth: s.lineWidth || 3
});
}
return {
options: t,
relationships: {
associations: e
}
};
}
function Eu(n) {
return Xi(n);
}
function Tu(n) {
const t = {}, e = [
"id",
"name",
"description",
"container",
"instance",
"shareId",
"enabled",
"allowDrag",
"followMe",
"mindMapMode",
"autoResizeNodesBasedOnText",
"useLayoutQuadrants",
"autoEnableDefaultFilters",
"showbirdsEye",
"sizeOfbirdsEye",
"showMultiSelect",
"showZoom",
"showUndoRedo",
"showStatus",
"showLocks",
"isPublic",
"isUnlisted",
"isPrivate",
"isTemplate",
"basedOnTemplate",
"allowCollaboration",
"defaultLineColor",
"style",
"infographic",
"styleOriginal",
"layoutType",
"disableAutoLayoutOfManuallyPositionedNodes",
"nodeOrder",
"huddleType",
"huddleEnabled",
"tags",
"templateMarkdown",
"templatePrompt",
"ai",
"collabBaseline"
];
for (const i of e)
n[i] !== void 0 && (t[i] = n[i]);
return n.viewPort && (t.viewPort = { ...n.viewPort }), n.containerStyle && (t.containerStyle = { ...n.containerStyle }), t;
}
function ku(n) {
return _r(n);
}
const Nu = Object.freeze({
color: "showColorTab",
text: "showTextTab",
shape: "showShapeTab",
picture: "showImageTab",
effects: "showEffectTab",
ask: "showAITab"
}), Ls = (n) => typeof n == "boolean", Ru = {
isCategory: Ls,
categoryName: (n) => typeof n == "string" && n.trim().length > 0 && n.length <= 200,
...Object.fromEntries(Object.values(Nu).map((n) => [n, Ls]))
};
class Ou {
constructor(t) {
this.slate = t;
}
destroy() {
this.slate = null;
}
onZoom(t) {
if (this.slate.options.followMe) {
const e = t.data.zoomLevel;
typeof e == "number" && e > 0 && this.slate.panZoom?.zoom(e);
}
}
onNodePositioned(t) {
const e = this.slate.nodes.one(t.data.id);
e && e.position(
t.data.location.x,
t.data.location.y,
() => {
},
t.data.easing,
t.data.duration || 500
);
}
onNodeLinkRemoved(t) {
const e = this.slate.nodes.one(t.data.id);
e?.links && e.links.unset(!1);
}
onNodeLinkAdded(t) {
const e = this.slate.nodes.one(t.data.id), i = t.data?.link;
e?.links && i && e.links.set(i, !1);
}
onNodeUnlocked(t) {
const e = this.slate.nodes.one(t.data.id);
e && e.unlock();
}
onNodeLocked(t) {
const e = this.slate.nodes.one(t.data.id);
e && e.lock();
}
onNodeOptionsChanged(t) {
const e = this.slate.nodes.one(t.data.id);
if (e) {
for (const [i, s] of Object.entries(t.data.options || {})) {
const o = Ru[i];
o && (s == null ? delete e.options[i] : o(s) && (e.options[i] = s));
}
pu(e, t.data.options || {});
}
}
onNodeToBack(t) {
this.reorder(t, "back");
}
onNodeToFront(t) {
this.reorder(t, "front");
}
reorder(t, e) {
if (Array.isArray(t.data?.order)) {
this.slate.nodes.applyOrder?.(t.data.order);
return;
}
const i = this.slate.nodes.one(t.data.id);
i && (e === "front" ? i.toFront() : i.toBack());
}
onNodeShapeChanged(t) {
const e = this.slate.nodes.one(t.data.id);
if (!e) return;
const i = { ...t.data };
delete i.svgContent, delete i.svgString;
for (const o of ["shape", "vectorPath"]) {
const r = i[o];
if (r != null && !Iu(r)) {
console.warn("SLATE: path not read");
return;
}
}
i.fillRule !== void 0 && i.fillRule !== "evenodd" && i.fillRule !== "nonzero" && delete i.fillRule;
const s = i.shape ?? i.vectorPath;
Object.assign(e.options, i), s && e.setShape(s, i.vectorPath);
}
onNodeAdded(t) {
if (t.data?.multiSelectCopy)
t.data;
else if (t.data.id && t.data.options && !t.data.nodeOptions)
this.slate.nodes.one(t.data.id) && this.slate.nodes.add({
...t.data.options,
x: t.data.targetXPos || 100,
y: t.data.targetYPos || 100
});
else {
let e = t.data.nodeOptions;
Array.isArray(e) || (e = [e]), e.filter(Boolean).forEach((i) => {
this.slate.nodes.one(i.id) || this.slate.nodes.add(Xi(i));
});
}
}
onNodeImageChanged(t) {
const e = this.slate.nodes.one(t.data.id);
if (!e?.images) return;
const i = t.data.img ?? t.data.image;
i ? e.images.set(i, t.data.w, t.data.h) : e.images.clear();
}
onNodeDeleted(t) {
this.slate.nodes.remove(t.data.id);
}
onNodeResized(t) {
const e = this.slate.nodes.one(t.data.id);
e && (Object.assign(e.options, t.data), e.setSize(t.data.width, t.data.height), Number.isFinite(t.data.x) && Number.isFinite(t.data.y) && e.position(t.data.x, t.data.y));
}
onNodeRotated(t) {
const e = this.slate.nodes.one(t.data.id);
if (e) {
t.data.textOffset !== void 0 && (e.options.textOffset = t.data.textOffset);
const i = t.data.rotate?.rotationAngle ?? t.data.rotationAngle;
typeof i == "number" && e.setRotation(i, 400), t.data.width && t.data.height && e.setSize(t.data.width, t.data.height);
}
}
onNodeColorChanged(t) {
const e = this.slate.nodes.one(t.data.id);
e && (e.setColors(
t.data.color ?? t.data.backgroundColor,
t.data.borderColor
), t.data.opacity !== void 0 && (e.options.opacity = t.data.opacity, e.applyOpacity()));
}
onNodeTextChanged(t) {
const e = this.slate.nodes.one(t.data.id);
if (e) {
if (t.data.fontSize !== void 0 && (e.options.fontSize = t.data.fontSize), t.data.fontFamily !== void 0 && (e.options.fontFamily = t.data.fontFamily), t.data.fontWeight !== void 0 && (e.options.fontWeight = t.data.fontWeight), t.data.fontColor !== void 0 && (e.options.fontColor = t.data.fontColor), t.data.textOpacity !== void 0 && (e.options.textOpacity = t.data.textOpacity), t.data.textXAlign !== void 0 && (e.options.textXAlign = t.data.textXAlign), t.data.textYAlign !== void 0 && (e.options.textYAlign = t.data.textYAlign), t.data.textOffset !== void 0) {
const i = t.data.textOffset;
i && (i.x || i.y) ? e.options.textOffset = { x: Number(i.x) || 0, y: Number(i.y) || 0 } : delete e.options.textOffset;
}
t.data.textLines !== void 0 && (Array.isArray(t.data.textLines) && t.data.textLines.length ? e.options.textLines = t.data.textLines : delete e.options.textLines), t.data.text !== void 0 && e.setText(t.data.text), e.applyTextStyle();
}
}
onNodeAITextChanged(t) {
const e = this.slate.nodes.one(t.data.id);
e && (e.options.ai = { ...e.options.ai, ...t.data.ai });
}
addRelationship(t) {
this.slate.nodes.addRelationship(t.data);
}
removeRelationship(t) {
this.slate.nodes.removeRelationship(t.data);
}
onNodesMove(t) {
this.slate.nodes.moveNodes(t);
}
onNodeEffectChanged(t) {
const e = this.slate.nodes.one(t.data.id);
if (!e?.filters) return;
const i = t.data.filter;
if (!i) return;
const s = i.apply === "text" ? "text" : "vect", o = s === "text" ? "text" : "vect";
if (i.isAnimation) {
e.filters.removeAnimation(s), i.id && i.id !== "None" && i.id !== "none" && e.filters.applyAnimation(i.id, s);
return;
}
const r = e.options.filters?.[o];
r && e.filters.remove(r), i.id ? e.filters.apply(i.id, s) : e.options.filters && (e.options.filters[o] = void 0);
}
onNodeBorderPropertiesChanged(t) {
const e = this.slate.nodes.one(t.data.id);
if (!e) return;
const { prop: i, val: s } = t.data;
i !== void 0 ? e.options[i] = s : (t.data.borderColor !== void 0 && (e.options.borderColor = t.data.borderColor), t.data.borderWidth !== void 0 && (e.options.borderWidth = t.data.borderWidth)), e.applyBorder();
}
onLinePropertiesChanged(t) {
(Array.isArray(t.data) ? t.data : [t.data]).forEach((i) => {
const s = this.slate.nodes.one(i.id);
s && (i.associationId && i.prop !== void 0 && s.relationships ? s.relationships.applyLineProperty(i.associationId, i.prop, i.val) : i.options && Object.assign(s.options, i.options));
});
}
onFollowMeChanged(t) {
this.slate.options.followMe = t.data?.followMe;
}
onCanvasMove(t) {
if (this.slate.options.followMe) {
const { left: e, top: i } = t.data || {};
typeof e == "number" && typeof i == "number" && this.slate.pan({ x: e, y: i });
}
}
onSlateLayoutTypeChanged(t) {
t.data.layoutType != null && (this.slate.options.layoutType = t.data.layoutType), t.data.disableAutoLayoutOfManuallyPositionedNodes != null && (this.slate.options.disableAutoLayoutOfManuallyPositionedNodes = t.data.disableAutoLayoutOfManuallyPositionedNodes);
}
onSlateBackgroundEffectChanged(t) {
this.slate.options.containerStyle.backgroundEffect = t.data.effect, t.data.effect;
}
onSlateBackgroundImageChanged(t) {
if (t.data.bg)
this.slate.options.containerStyle.backgroundImage = t.data.bg.url, this.slate.options.containerStyle.backgroundSize = t.data.bg.size, this.slate.options.containerStyle.backgroundColorAsGradient = !1;
else {
const e = this.slate.options.containerStyle?.prevBackgroundColor || "#fff";
this.slate.options.containerStyle.backgroundColor = e, this.slate.options.containerStyle.backgroundImage = void 0, this.slate.options.containerStyle.backgroundEffect = void 0;
}
this.slate.applyContainerStyle();
}
onSlateBackgroundColorChanged(t) {
const e = this.slate.options.containerStyle;
e.backgroundColor = t.data.color, e.backgroundColorAsGradient = t.data.asGradient, e.backgroundGradientType = t.data.gradientType, e.backgroundGradientColors = t.data.gradientColors, e.backgroundGradientStrategy = t.data.gradientStrategy, e.backgroundGradientAngle = typeof t.data.gradientAngle == "number" ? t.data.gradientAngle : void 0, e.backgroundImage = typeof t.data.image == "string" && t.data.image ? t.data.image : void 0, e.backgroundSize = e.backgroundImage ? t.data.size : e.backgroundSize, e.backgroundDim = e.backgroundImage && typeof t.data.dim == "number" ? t.data.dim : void 0, e.backgroundEffect = void 0;
const i = (o) => o && typeof o == "object" ? JSON.parse(JSON.stringify(o)) : void 0;
e.backgroundGradientStops = Array.isArray(t.data.gradientStops) ? i(t.data.gradientStops) : void 0, e.backgroundGrain = t.data.grain && typeof t.data.grain == "object" ? i(t.data.grain) : void 0, e.backgroundGlows = Array.isArray(t.data.glows) && t.data.glows.length ? i(t.data.glows) : void 0;
const s = t.data.style;
s && typeof s == "object" && typeof s.id == "string" && (this.slate.options.style = JSON.parse(JSON.stringify(s))), this.slate.applyContainerStyle();
}
onLineColorChanged(t) {
this.slate.options.defaultLineColor = t.data.color, (this.slate.freeNodes?.() ?? this.slate.nodes.allNodes).forEach((e) => {
e.options.lineColor = t.data.color, e.relationships?.updateAssociationsWith?.({ lineColor: t.data.color });
});
}
onSlateAISet(t) {
this.slate.options.ai = {
...this.slate.options.ai || {},
...t.data
};
}
onSlateNameChanged(t) {
this.slate.options.name = t.data.name;
}
onSlateDescriptionChanged(t) {
this.slate.options.description = t.data.description;
}
async onSlateReplaced(t) {
const e = t.data?.snapshot;
e && await Sr(e, this.slate, !1, !0);
}
onSlateShowGridChanged(t) {
this.slate.options.viewPort.showGrid = t.data.showGrid, t.data.showGrid ? this.slate.grid?.show() : this.slate.grid?.hide();
}
onSlateMindMapModeChanged(t) {
this.slate.options.mindMapMode = t.data.mindMapMode;
}
onSlateAutoResizeNodesBasedOnTextChanged(t) {
this.slate.options.autoResizeNodesBasedOnText = t.data.autoResizeNodesBasedOnText;
}
onSlateTagsAndTemplateMarkdownChanged(t) {
this.slate.options.tags = t.data.tags, this.slate.options.templateMarkdown = t.data.templateMarkdown, this.slate.options.templatePrompt = t.data.templatePrompt;
}
onSlateTemplateChanged(t) {
this.slate.options.isTemplate = t.data.isTemplate;
}
onSlateSnapToObjectsChanged(t) {
this.slate.options.viewPort.snapToObjects = t.data.snapToObjects;
}
onSlateSnapToGridChanged(t) {
this.slate.options.viewPort.snapToGrid = t.data.snapToGrid, this.slate.grid?.updateOptions({ snapToGrid: !!t.data.snapToGrid });
}
onSlateFollowMeChanged(t) {
this.slate.options.followMe = t.data.followMe;
}
onNodePaintChanged(t) {
_d(this.slate, t);
}
onNodeTypeChanged(t) {
uu(this.slate, t);
}
onNodeArtworkChanged(t) {
fu(this.slate, t);
}
onSlateInfographicChanged(t) {
const e = t.data?.infographic;
e && typeof e == "object" && !Array.isArray(e) ? this.slate.options.infographic = e : delete this.slate.options.infographic;
}
onSlateHuddleChanged(t) {
t.data.huddleType != null && (this.slate.options.huddleType = t.data.huddleType), t.data.huddleEnabled != null && (this.slate.options.huddleEnabled = t.data.huddleEnabled);
}
}
const Pu = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+eE-]*$/;
function Iu(n) {
if (typeof n != "string" || n.length > 2e5) return !1;
const t = n.trim();
return /^[Mm]/.test(t) ? Pu.test(t) : /^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(t);
}
const Lu = 40, Xe = "data-sb-moving";
class Du {
constructor(t, e = {}) {
this._shadowsBack = null, this.isEnabled = !1, this.controlsContainer = null, this._moved = null, this._wheelHandler = null, this._touchPan = null, this._viewOnlyMouse = null, this.slate = t, this.canvas = t.canvas, this.options = {
enabled: !0,
panning: !0,
pinchZoom: !0,
wheelZoom: !0,
panButton: 1,
oneFingerPan: !1,
margins: !1,
zoomFactor: 0.3,
zoomMin: 0.1,
zoomMax: 10,
wheelZoomDeltaModeLinePixels: 17,
wheelZoomDeltaModeScreenPixels: 53,
momentum: !0,
momentumSlowdown: 0.8,
showControls: !1,
controlsPosition: "bottom-right",
...e
}, this.options.enabled && this.init();
}
init() {
try {
this.canvas.panZoom({ ...this.getAllOptions(), wheelZoom: !1 }), this.attachWheelHandler(), this.attachTouchPan(), this._moved = () => this.viewMoving();
for (const t of ["panning", "zoom"]) this.canvas.node?.addEventListener?.(t, this._moved);
this.isEnabled = !0, this.options.onPanStart && this.canvas.on("panStart", this.options.onPanStart), this.options.onPan && this.canvas.on("panning", this.options.onPan), this.options.onPanEnd && this.canvas.on("panEnd", this.options.onPanEnd), this.options.onZoom && this.canvas.on("zoom", this.options.onZoom), this.options.showControls && this.createZoomControls();
} catch (t) {
console.warn("Failed to initialize pan/zoom:", t);
}
}
viewMoving() {
const t = this.canvas?.node;
!t?.setAttribute || !t.hasAttribute(Xe) && t.querySelectorAll('[filter*="drop-shadow"], [filter^="url(#sb-elev-"], [filter^="url(#sb-glow-"]').length < Lu || (t.setAttribute(Xe, ""), clearTimeout(this._shadowsBack), this._shadowsBack = setTimeout(() => t.removeAttribute(Xe), 180));
}
pansByTouch() {
return this.isEnabled && this.options.panning !== !1;
}
attachTouchPan() {
const t = this.canvas.node;
if (!t || typeof t.addEventListener != "function" || this._touchPan) return;
let e = null, i = !1, s = null, o = null;
const r = () => {
s && (s.removeEventListener("touchmove", h), s.removeEventListener("touchend", d), s.removeEventListener("touchcancel", d), s = null);
}, a = (u) => {
r(), e && (e = null, i && (i = !1, this.canvas.dispatch("panEnd", { event: u })));
}, l = (u) => {
const f = u.target === t || !!this.slate?.isReadOnly?.() && !this.slate?.viewOnlyMoverAt?.(u.target) && !this.slate?.viewOnlyEditorAt?.(u.target) || !!this.slate?.fingerPansAt?.(u.target);
if (!this.pansByTouch() || u.touches.length !== 1 || !f || u.defaultPrevented) {
a(u);
return;
}
const p = u.touches[0];
e = { id: p.identifier, x: p.clientX, y: p.clientY }, i = !1, r(), u.target && u.target !== document && (s = u.target, s.addEventListener("touchmove", h, { passive: !1 }), s.addEventListener("touchend", d), s.addEventListener("touchcancel", d));
}, c = (u) => {
if (!e) return;
const f = u.touches.length === 1 && u.touches[0].identifier === e.id ? u.touches[0] : null;
if (!f) {
a(u);
return;
}
const p = f.clientX - e.x, m = f.clientY - e.y;
!i && Math.hypot(p, m) < 6 || (u.cancelable && u.preventDefault(), i || (i = !0, this.canvas.dispatch("panStart", { event: u })), e.x = f.clientX, e.y = f.clientY, this.panByScreen(t, p, m, u));
}, h = (u) => {
u !== o && (o = u, c(u));
}, d = (u) => {
u !== o && (o = u, a(u));
};
t.addEventListener("touchstart", l, { passive: !0 }), document.addEventListener("touchmove", h, { passive: !1 }), document.addEventListener("touchend", d), document.addEventListener("touchcancel", d), this._touchPan = { start: l, move: h, end: d, unfollow: r }, this.attachViewOnlyMousePan(t);
}
attachViewOnlyMousePan(t) {
this._viewOnlyMouse || (this._viewOnlyMouse = (e) => {
if (e.button !== 0 || !this.pansByTouch() || !this.slate?.isReadOnly?.() || this.slate?.viewOnlyMoverAt?.(e.target) || this.slate?.viewOnlyEditorAt?.(e.target)) return;
let i = { x: e.clientX, y: e.clientY }, s = !1;
const o = (a) => {
const l = a.clientX - i.x, c = a.clientY - i.y;
!s && Math.hypot(l, c) < 4 || (a.preventDefault(), s || (s = !0, this.canvas.dispatch("panStart", { event: a })), i = { x: a.clientX, y: a.clientY }, this.panByScreen(t, l, c, a));
}, r = (a) => {
document.removeEventListener("mousemove", o), document.removeEventListener("mouseup", r), s && this.canvas.dispatch("panEnd", { event: a });
};
document.addEventListener("mousemove", o), document.addEventListener("mouseup", r);
}, t.addEventListener("mousedown", this._viewOnlyMouse));
}
panByScreen(t, e, i, s) {
const o = this.canvas.viewbox(), r = t.getBoundingClientRect(), a = o.width / (r.width || o.width), l = { x: o.x - e * a, y: o.y - i * a, width: o.width, height: o.height };
this.canvas.dispatch("panning", { box: l, event: s }).defaultPrevented || this.canvas.viewbox(l.x, l.y, l.width, l.height);
}
detachTouchPan() {
this._viewOnlyMouse && (this.canvas.node?.removeEventListener?.("mousedown", this._viewOnlyMouse), this._viewOnlyMouse = null), this._touchPan && (this._touchPan.unfollow(), this.canvas.node?.removeEventListener?.("touchstart", this._touchPan.start), document.removeEventListener("touchmove", this._touchPan.move), document.removeEventListener("touchend", this._touchPan.end), document.removeEventListener("touchcancel", this._touchPan.end), this._touchPan = null);
}
attachWheelHandler() {
const t = this.canvas.node;
!t || typeof t.addEventListener != "function" || (this._wheelHandler = (e) => {
if (!this.isEnabled) return;
e.preventDefault(), this.viewMoving();
const i = this.canvas.viewbox(), s = t.getBoundingClientRect(), o = s.width || i.width, r = i.width / o;
if (e.ctrlKey || e.metaKey) {
const a = Math.exp(-e.deltaY * 25e-4), l = this.options.zoomMin ?? 0.1, c = this.options.zoomMax ?? 10;
let d = o / i.width * a;
d = Math.max(l, Math.min(c, d));
const u = o / d, f = i.height / i.width * u, p = e.clientX - s.left, m = e.clientY - s.top, g = i.x + p * r, b = i.y + m * (i.height / s.height || r), y = g - p / o * u, w = b - m / (s.height || o) * f;
this.canvas.viewbox(y, w, u, f);
} else
this.canvas.viewbox(
i.x + e.deltaX * r,
i.y + e.deltaY * r,
i.width,
i.height
);
this.options.onPan?.(e), this.options.onZoom?.(e);
}, t.addEventListener("wheel", this._wheelHandler, { passive: !1 }));
}
createZoomControls() {
this.controlsContainer = document.createElement("div"), this.controlsContainer.className = "svg-pan-zoom-controls";
const t = this.options.controlsPosition || "top-left";
switch (this.controlsContainer.style.position = "absolute", this.controlsContainer.style.zIndex = "100", t) {
case "top-left":
this.controlsContainer.style.top = "10px", this.controlsContainer.style.left = "10px";
break;
case "top-right":
this.controlsContainer.style.top = "10px", this.controlsContainer.style.right = "10px";
break;
case "bottom-left":
this.controlsContainer.style.bottom = "10px", this.controlsContainer.style.left = "10px";
break;
case "bottom-right":
this.controlsContainer.style.bottom = "10px", this.controlsContainer.style.right = "10px";
break;
}
const e = document.createElement("button");
e.textContent = "+", e.title = "Zoom In", e.addEventListener("click", () => this.zoomIn()), this.controlsContainer.appendChild(e);
const i = document.createElement("button");
i.textContent = "−", i.title = "Zoom Out", i.addEventListener("click", () => this.zoomOut()), this.controlsContainer.appendChild(i);
const s = document.createElement("button");
s.textContent = "⟲", s.title = "Reset View", s.addEventListener("click", () => this.reset()), this.controlsContainer.appendChild(s), this.slate.element.appendChild(this.controlsContainer);
}
removeZoomControls() {
this.controlsContainer && this.controlsContainer.parentNode && (this.controlsContainer.parentNode.removeChild(this.controlsContainer), this.controlsContainer = null);
}
enable() {
this.isEnabled || this.init(), this.options.enabled = !0;
}
disable() {
this.isEnabled && (this.canvas.panZoom(!1), this.isEnabled = !1), this.options.enabled = !1;
}
enablePan() {
this.options.panning = !0, this.isEnabled && this.canvas.panZoom({ ...this.getAllOptions(), panning: !0 });
}
disablePan() {
this.options.panning = !1, this.isEnabled && this.canvas.panZoom({ ...this.getAllOptions(), panning: !1 });
}
enableZoom() {
this.options.wheelZoom = !0, this.options.pinchZoom = !0, this.isEnabled && this.canvas.panZoom({ ...this.getAllOptions(), wheelZoom: !0, pinchZoom: !0 });
}
disableZoom() {
this.options.wheelZoom = !1, this.options.pinchZoom = !1, this.isEnabled && this.canvas.panZoom({ ...this.getAllOptions(), wheelZoom: !1, pinchZoom: !1 });
}
pan(t) {
if (this.isEnabled) {
const e = this.canvas.viewbox();
this.canvas.viewbox(t.x, t.y, e.width, e.height);
}
}
panBy(t) {
if (this.isEnabled) {
const e = this.canvas.viewbox();
this.canvas.viewbox(e.x + t.x, e.y + t.y, e.width, e.height);
}
}
zoom(t, e) {
this.isEnabled && (e ? this.canvas.zoom(t, e) : this.canvas.zoom(t));
}
zoomBy(t) {
if (this.isEnabled) {
const e = this.getZoom();
this.canvas.zoom(e * t);
}
}
zoomIn() {
if (this.isEnabled) {
const t = this.getZoom();
this.canvas.zoom(t * 1.25);
}
}
zoomOut() {
if (this.isEnabled) {
const t = this.getZoom();
this.canvas.zoom(t * 0.8);
}
}
zoomAtPoint(t, e) {
this.isEnabled && this.canvas.zoom(t, e);
}
reset() {
if (!this.isEnabled) return;
const t = this.getViewportSize(), e = this.canvas.viewbox() || { x: 0, y: 0, width: t.w, height: t.h }, i = (e.x || 0) + (e.width || t.w) / 2, s = (e.y || 0) + (e.height || t.h) / 2;
this.canvas.viewbox(i - t.w / 2, s - t.h / 2, t.w, t.h), this.fit();
}
getViewportSize() {
const e = this.slate?.element?.getBoundingClientRect?.();
return {
w: Math.max(1, Math.round(e?.width || this.canvas.node.clientWidth || 800)),
h: Math.max(1, Math.round(e?.height || this.canvas.node.clientHeight || 600))
};
}
resetZoom() {
this.isEnabled && this.canvas.zoom(1);
}
resetPan() {
if (this.isEnabled) {
const t = this.canvas.viewbox();
this.canvas.viewbox(0, 0, t.width, t.height);
}
}
fit() {
if (!this.isEnabled) return;
const t = this.slate?.nodes?.allNodes;
if (!t || t.length === 0) return;
let e = 1 / 0, i = 1 / 0, s = -1 / 0, o = -1 / 0;
for (const x of t) {
const S = x.options.x ?? 0, E = x.options.y ?? 0, _ = x.options.width ?? 100, A = x.options.height ?? 60;
e = Math.min(e, S), i = Math.min(i, E), s = Math.max(s, S + _), o = Math.max(o, E + A);
}
if (!isFinite(e)) return;
const r = 50, a = this.getViewportSize(), l = a.w / a.h, c = this.slate?.boardChromes instanceof Set ? [...this.slate.boardChromes] : [];
let h = e, d = i, u = s, f = o, p = 0, m = 0, g = 0, b = 0, y = 1;
for (let x = 0; x < (c.length ? 4 : 1); x++) {
h = e, d = i, u = s, f = o;
for (const C of c) {
let M = null;
try {
M = C.box(y);
} catch {
M = null;
}
!M || ![M.x, M.y, M.width, M.height].every(Number.isFinite) || (h = Math.min(h, M.x), d = Math.min(d, M.y), u = Math.max(u, M.x + M.width), f = Math.max(f, M.y + M.height));
}
g = u - h, b = f - d;
const S = g + r * 2, E = b + r * 2, _ = S / E;
p = S, m = E, _ > l ? m = p / l : p = m * l, p < a.w && (p = a.w, m = a.h);
const A = a.w / p;
if (Math.abs(A - y) < 5e-3) break;
y = A;
}
const w = h + g / 2, v = d + b / 2;
this.canvas.viewbox(
w - p / 2,
v - m / 2,
p,
m
);
}
fitWidth(t, e = 16, i = 1) {
if (!this.isEnabled) return;
const s = this.getViewportSize(), o = Math.min(i > 0 ? i : 1, this.options.zoomMax ?? 10), r = Math.max(s.w / o, t.width + e * 2), a = s.h / s.w * r, l = t.x + t.width / 2 - r / 2, c = t.height + e * 2 <= a ? t.y + t.height / 2 - a / 2 : t.y - e;
this.canvas.viewbox(l, c, r, a);
}
center() {
if (!this.isEnabled) return;
const t = this.slate?.nodes?.allNodes, e = this.canvas.viewbox();
if (!t || t.length === 0) return;
let i = 1 / 0, s = 1 / 0, o = -1 / 0, r = -1 / 0;
for (const c of t) {
const h = c.options.x ?? 0, d = c.options.y ?? 0, u = c.options.width ?? 100, f = c.options.height ?? 60;
i = Math.min(i, h), s = Math.min(s, d), o = Math.max(o, h + u), r = Math.max(r, d + f);
}
if (!isFinite(i)) return;
const a = (i + o) / 2, l = (s + r) / 2;
this.canvas.viewbox(a - e.width / 2, l - e.height / 2, e.width, e.height);
}
getZoom() {
if (!this.isEnabled) return 1;
try {
return this.canvas.zoom() || 1;
} catch {
return 1;
}
}
getPan() {
if (!this.isEnabled) return { x: 0, y: 0 };
try {
const t = this.canvas.viewbox();
return { x: t.x, y: t.y };
} catch {
return { x: 0, y: 0 };
}
}
resize() {
}
destroy() {
if (this._wheelHandler && this.canvas.node?.removeEventListener && (this.canvas.node.removeEventListener("wheel", this._wheelHandler), this._wheelHandler = null), this.detachTouchPan(), this.isEnabled) {
this.canvas.panZoom(!1), this.canvas.off("panStart"), this.canvas.off("panning"), this.canvas.off("panEnd"), this.canvas.off("zoom");
for (const t of ["panning", "zoom"]) this.canvas.node?.removeEventListener?.(t, this._moved);
clearTimeout(this._shadowsBack), this.canvas.node?.removeAttribute?.(Xe), this.removeZoomControls(), this.isEnabled = !1;
}
}
isInitialized() {
return this.isEnabled;
}
getAllOptions() {
return {
panning: this.options.panning,
pinchZoom: this.options.pinchZoom,
wheelZoom: this.options.wheelZoom,
panButton: this.options.panButton,
oneFingerPan: this.options.oneFingerPan,
margins: this.options.margins,
zoomFactor: this.options.zoomFactor,
zoomMin: this.options.zoomMin,
zoomMax: this.options.zoomMax,
wheelZoomDeltaModeLinePixels: this.options.wheelZoomDeltaModeLinePixels,
wheelZoomDeltaModeScreenPixels: this.options.wheelZoomDeltaModeScreenPixels,
momentum: this.options.momentum,
momentumSlowdown: this.options.momentumSlowdown
};
}
}
class Gu {
constructor(t, e = {}) {
this.selectionRect = null, this.startPoint = null, this.isSelecting = !1, this._winMove = null, this._winUp = null, this.slate = t, this.options = {
enabled: !0,
selectionColor: "#4a90e2",
selectionOpacity: 0.15,
...e
}, this.options.enabled && this.bindEvents();
}
enable() {
this.options.enabled = !0, this.bindEvents();
}
disable() {
this.options.enabled = !1, this.unbindEvents(), this.cancelSelection();
}
isEnabled() {
return this.options.enabled;
}
bindEvents() {
const t = this.slate.canvas;
t && t.on("pointerdown.multiselect", (e) => {
if (!this.options.enabled || this.slate.isReadOnly?.() || Se(e)) return;
const i = e.target;
if (!(i === t.node || i?.tagName === "svg") || e.pointerType === "touch" && this.slate.panZoom?.pansByTouch?.()) return;
const o = this.getSvgPoint(e);
o && (this.startPoint = o, this.isSelecting = !0, this.selectionRect = t.rect(0, 0).move(o.x, o.y).fill({
color: this.options.selectionColor,
opacity: this.options.selectionOpacity
}).stroke({
color: this.options.selectionColor,
width: 1,
dasharray: "4,4"
}).attr("pointer-events", "none"), this._winMove = (r) => this.onSelectMove(r), this._winUp = (r) => this.onSelectUp(r), window.addEventListener("pointermove", this._winMove, !0), window.addEventListener("pointerup", this._winUp, !0));
});
}
onSelectMove(t) {
if (!this.isSelecting || !this.startPoint || !this.selectionRect) return;
const e = this.getSvgPoint(t);
if (!e) return;
const i = Math.min(this.startPoint.x, e.x), s = Math.min(this.startPoint.y, e.y), o = Math.abs(e.x - this.startPoint.x), r = Math.abs(e.y - this.startPoint.y);
this.selectionRect.move(i, s).size(o, r);
}
onSelectUp(t) {
if (this.detachWindowHandlers(), !this.isSelecting || !this.startPoint) {
this.cancelSelection();
return;
}
const e = this.getSvgPoint(t);
if (e) {
const i = Math.min(this.startPoint.x, e.x), s = Math.min(this.startPoint.y, e.y), o = Math.abs(e.x - this.startPoint.x), r = Math.abs(e.y - this.startPoint.y);
o > 5 && r > 5 && this.selectNodesInRect(i, s, o, r, t.shiftKey);
}
this.cancelSelection();
}
detachWindowHandlers() {
this._winMove && (window.removeEventListener("pointermove", this._winMove, !0), this._winMove = null), this._winUp && (window.removeEventListener("pointerup", this._winUp, !0), this._winUp = null);
}
unbindEvents() {
const t = this.slate.canvas;
t && (t.off("pointerdown.multiselect"), this.detachWindowHandlers());
}
cancelSelection() {
this.isSelecting = !1, this.startPoint = null, this.selectionRect && (this.selectionRect.remove(), this.selectionRect = null);
}
selectNodesInRect(t, e, i, s, o) {
const r = [], a = this.slate.nodes.allNodes;
for (const l of a)
try {
const c = l.options, h = c.x ?? 0, d = c.y ?? 0, u = c.width ?? 0, f = c.height ?? 0;
h < t + i && h + u > t && d < e + s && d + f > e && r.push(l);
} catch {
}
r.length > 0 && (this.slate.selectNodes(r, o), this.slate._rubberBandSelectedAt = Date.now(), r.length);
}
getSvgPoint(t) {
try {
const i = this.slate.canvas.node, s = i.createSVGPoint();
s.x = t.clientX, s.y = t.clientY;
const o = s.matrixTransform(i.getScreenCTM().inverse());
return { x: o.x, y: o.y };
} catch {
return null;
}
}
deleteSelected() {
const t = this.slate.getSelectedNodes();
for (const e of t)
this.slate.mayDelete?.(e) !== !1 && this.slate.removeNode(e.id);
this.slate.clearSelection();
}
moveSelected(t, e) {
const i = this.slate.getSelectedNodes().filter(
(s) => !this.slate.governanceOf?.(s)
);
for (const s of i) {
const o = (s.options.x || 0) + t, r = (s.options.y || 0) + e;
s.position(o, r);
}
}
}
class zu {
constructor(t, e = {}) {
this.gridGroup = null, this.isVisible = !1, this.slate = t, this.options = {
enabled: !1,
gridSize: 20,
gridColor: "#e0e0e0",
gridOpacity: 0.5,
snapToGrid: !1,
snapToObjects: !1,
...e
};
}
show() {
this.isVisible || (this.isVisible = !0, this.render());
}
hide() {
this.isVisible = !1, this.gridGroup && (this.gridGroup.remove(), this.gridGroup = null);
}
destroy() {
this.hide();
}
toggle() {
this.isVisible ? this.hide() : this.show();
}
isShown() {
return this.isVisible;
}
snapPoint(t, e) {
if (!this.options.snapToGrid) return { x: t, y: e };
const i = this.options.gridSize;
return {
x: Math.round(t / i) * i,
y: Math.round(e / i) * i
};
}
updateOptions(t) {
Object.assign(this.options, t), this.isVisible && (this.hide(), this.show());
}
render() {
if (!this.slate.canvas) return;
this.gridGroup && this.gridGroup.remove();
const t = this.slate.canvas, e = t.viewbox(), i = this.options.gridSize, s = this.options.gridColor, o = this.options.gridOpacity, r = Math.floor(e.x / i) * i - i * 5, a = Math.floor(e.y / i) * i - i * 5, l = e.x + e.width + i * 5, c = e.y + e.height + i * 5;
this.gridGroup = t.group().attr("pointer-events", "none");
for (let h = r; h <= l; h += i)
this.gridGroup.line(h, a, h, c).stroke({ color: s, width: 0.5, opacity: o });
for (let h = a; h <= c; h += i)
this.gridGroup.line(r, h, l, h).stroke({ color: s, width: 0.5, opacity: o });
this.gridGroup.back();
}
}
const Bu = (n) => Ar(n) !== "canvas" || !!n.a11y || !!n.embedFonts?.length;
function Ar(n) {
return Jd.includes(n.mode) ? n.mode : "canvas";
}
const It = "http://www.w3.org/2000/svg", gi = /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%]+\))$/i;
function Fu(n, t) {
const e = (n.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
if (e.length !== 4 || !e.every(Number.isFinite)) return;
n.querySelector("rect[data-background-grain]")?.remove();
const i = n.ownerDocument, s = String(t?.backgroundColor || "").trim();
let o = null;
if (gi.test(s) && !/^(#fff(fff)?|white|transparent)$/i.test(s) && !t?.backgroundImage) {
n.querySelector("rect[data-background]")?.remove();
const l = Ds(i, e);
l.setAttribute("data-background", ""), l.setAttribute("fill", s);
let c = null;
const h = $u(t);
if (t?.backgroundColorAsGradient && h.length > 1) {
const d = t.backgroundGradientType === "radial", u = i.createElementNS(It, d ? "radialGradient" : "linearGradient");
u.setAttribute("id", "sb-export-background");
const f = Number(t.backgroundGradientAngle);
if (!d && t.backgroundGradientAngle != null && Number.isFinite(f)) {
const p = f * Math.PI / 180, [m, g] = [Math.sin(p) / 2, -Math.cos(p) / 2], b = (y) => String(Math.round(y * 1e3) / 1e3);
u.setAttribute("x1", b(0.5 - m)), u.setAttribute("y1", b(0.5 - g)), u.setAttribute("x2", b(0.5 + m)), u.setAttribute("y2", b(0.5 + g));
} else if (!d) {
const p = t.backgroundGradientStrategy;
u.setAttribute("x2", p === "vertical" ? "0" : "1"), u.setAttribute("y2", p === "horizontal" ? "0" : "1");
}
for (const { offset: p, color: m, opacity: g } of h) {
const b = i.createElementNS(It, "stop");
b.setAttribute("offset", String(p)), b.setAttribute("stop-color", m), g !== void 0 && g < 1 && b.setAttribute("stop-opacity", String(g)), u.appendChild(b);
}
c = i.createElementNS(It, "defs"), c.appendChild(u), n.insertBefore(c, n.firstChild), l.setAttribute("fill", "url(#sb-export-background)");
}
n.insertBefore(l, c ? c.nextSibling : n.firstChild), o = l;
}
const r = t?.backgroundGrain, a = Number(r?.opacity);
if (r && Number.isFinite(a) && a > 0) {
const l = (m, g, b, y) => typeof m == "number" && Number.isFinite(m) ? Math.min(Math.max(m, g), b) : y, c = i.createElementNS(It, "filter");
c.setAttribute("id", "sb-export-grain"), c.setAttribute("filterUnits", "userSpaceOnUse"), ["x", "y", "width", "height"].forEach((m, g) => c.setAttribute(m, String(e[g])));
const h = i.createElementNS(It, "feTurbulence");
h.setAttribute("type", "fractalNoise"), h.setAttribute("baseFrequency", String(l(r.frequency, 0.2, 2, 0.9))), h.setAttribute("numOctaves", "2"), h.setAttribute("seed", String(Math.round(l(r.seed, 0, 9999, 1)))), h.setAttribute("stitchTiles", "stitch");
const d = i.createElementNS(It, "feColorMatrix");
d.setAttribute("type", "saturate"), d.setAttribute("values", "0"), c.append(h, d);
const u = i.createElementNS(It, "defs");
u.appendChild(c);
const f = Ds(i, e);
f.setAttribute("data-background-grain", ""), f.setAttribute("filter", "url(#sb-export-grain)"), f.setAttribute("opacity", String(Math.min(a, 0.3))), f.setAttribute("pointer-events", "none");
const p = o ? o.nextSibling : n.firstChild;
n.insertBefore(u, p), n.insertBefore(f, u.nextSibling);
}
}
function Hu(n) {
n.querySelectorAll("g[data-sb-backdrop]").forEach((t) => t.remove());
}
function Ds(n, t) {
const e = n.createElementNS(It, "rect");
return e.setAttribute("x", String(t[0])), e.setAttribute("y", String(t[1])), e.setAttribute("width", String(t[2])), e.setAttribute("height", String(t[3])), e;
}
function $u(n) {
const t = Array.isArray(n?.backgroundGradientStops) ? n.backgroundGradientStops.filter((i) => i && gi.test(String(i.color).trim()) && Number.isFinite(i.offset)).map((i) => ({ offset: Math.min(Math.max(i.offset, 0), 1), color: String(i.color).trim(), ...Number.isFinite(i.opacity) ? { opacity: Math.min(Math.max(i.opacity, 0), 1) } : {} })) : [];
if (t.length > 1) return t;
const e = Array.isArray(n?.backgroundGradientColors) ? n.backgroundGradientColors.filter((i) => gi.test(String(i))) : [];
return e.map((i, s) => ({ offset: s / (e.length - 1), color: i }));
}
const zn = "data-export-omit", Uu = "data-export-never";
function Yu(n) {
const t = n.nodes?.allNodes ?? [];
if (typeof n.governanceOf != "function" || t.length === 0) return [];
const e = /* @__PURE__ */ new Set();
for (const o of t)
n.governanceOf(o)?.capabilities?.exportable === !1 && e.add(o.id);
if (e.size === 0) return [];
const i = [], s = (o) => {
o && typeof o.setAttribute == "function" && i.push(o);
};
for (const o of t) {
e.has(o.id) && s(o.svgGroup?.node);
for (const r of o.connector?.getConnections?.() ?? []) {
if (!e.has(o.id) && !e.has(r?.target?.id)) continue;
const a = r.connectable;
s(a?.connector?.node), s(a?.hitArea?.node), s(a?.label?.node), s(a?.labelBg?.node);
}
}
return i;
}
function ju(n, t, e) {
const i = Array.from(t.querySelectorAll("g[data-board-chrome]"));
if (!i.length) return [];
const s = n?.boardChromes instanceof Set ? Array.from(n.boardChromes) : [], o = [];
for (const r of i) {
if (r.hasAttribute("data-board-badges")) continue;
const a = r.getAttribute("data-board-scope") ?? "main", l = i.find((h) => h.hasAttribute("data-board-badges") && (h.getAttribute("data-board-scope") ?? "main") === a) ?? null, c = s.find((h) => h.scope === a && !h.draft);
if (e || !c || r.hasAttribute("data-workshop-draft")) {
r.remove(), l?.remove();
continue;
}
try {
c.paintPlain(r, l);
const h = c.plainBox();
h && [h.x, h.y, h.width, h.height].every(Number.isFinite) && o.push(h);
} catch {
r.remove(), l?.remove();
}
}
return o;
}
function Cr(n, t = {}, e) {
return Wu(n, t, [], e);
}
function Wu(n, t, e, i, s) {
const o = n.canvas;
if (!o) {
const a = "";
return i?.(a), a;
}
const r = Yu(n);
try {
for (const m of r) m.setAttribute(zn, "");
let a;
try {
a = o.node.cloneNode(!0);
} finally {
for (const m of r) m.removeAttribute(zn);
}
const l = [
'[class*="svg_select"]',
".connection-handle",
".connection-handle-hit",
".sb-entered-group",
".connector-handle",
".connector-handle-glyph",
"[data-sb-effect]",
".line-tool-preview",
".line-tool-tip",
".comment-badge",
".node-link-badge",
".media-note-player",
".media-note-close",
".media-note-open",
".node-cog",
".node-toolbar",
".line-cog",
".line-toolbar",
"#slate-coordinates",
'[connectortype="hitarea"]',
`[${Uu}]`,
`[${zn}]`
];
for (const m of Array.from(a.querySelectorAll(`[${on}]`))) m.removeAttribute(on);
for (const m of l)
a.querySelectorAll(m).forEach((b) => b.remove());
const c = ju(n, a, !!(t.backgroundOnly || t.nodes));
if (t.noBackground) {
const m = a.querySelector("rect[data-background]");
m && m.remove();
}
if (t.backgroundOnly)
a.querySelectorAll("[data-node-id]").forEach((g) => g.remove());
else if (t.nodes) {
const m = new Set(
t.nodes.map((b) => typeof b == "string" ? b : b.id)
);
a.querySelectorAll("[data-node-id]").forEach((b) => {
const y = b.getAttribute("data-node-id");
y && !m.has(y) && b.remove();
});
}
const h = t.frame, d = !!(h && [h.x, h.y, h.width, h.height].every(Number.isFinite) && h.width > 0 && h.height > 0);
if (d) {
a.setAttribute("viewBox", `${h.x} ${h.y} ${h.width} ${h.height}`);
const m = t.size && /^\d+(?:\.\d+)?(?:in|cm|mm|pt|px)?$/.test(t.size.width) && /^\d+(?:\.\d+)?(?:in|cm|mm|pt|px)?$/.test(t.size.height) ? t.size : null;
a.setAttribute("width", m ? m.width : String(h.width)), a.setAttribute("height", m ? m.height : String(h.height)), a.setAttribute("preserveAspectRatio", "xMidYMid meet");
}
if (!d) try {
const m = a.querySelectorAll("[data-node-id]");
if (m.length > 0) {
let b = 1 / 0, y = 1 / 0, w = -1 / 0, v = -1 / 0;
for (const x of Array.from(m)) {
const S = x.getAttribute("data-node-id"), _ = n.nodes?.one?.(S)?.options;
if (!_) continue;
const A = _.x || 0, C = _.y || 0, M = _.width || 0, N = _.height || 0, R = Number(
typeof _.rotate == "object" ? _.rotate?.rotationAngle : _.rotate
) || 0;
if (R) {
const B = A + M / 2, k = C + N / 2, U = R * Math.PI / 180, K = Math.cos(U), ut = Math.sin(U);
for (const [vt, Ht] of [
[A, C],
[A + M, C],
[A + M, C + N],
[A, C + N]
]) {
const kt = vt - B, Nt = Ht - k, Rt = B + kt * K - Nt * ut, lt = k + kt * ut + Nt * K;
b = Math.min(b, Rt), y = Math.min(y, lt), w = Math.max(w, Rt), v = Math.max(v, lt);
}
} else
b = Math.min(b, A), y = Math.min(y, C), w = Math.max(w, A + M), v = Math.max(v, C + N);
}
for (const x of c)
b = Math.min(b, x.x), y = Math.min(y, x.y), w = Math.max(w, x.x + x.width), v = Math.max(v, x.y + x.height);
if (isFinite(b) && w > b) {
const x = w - b + 80, S = v - y + 40 * 2;
a.setAttribute(
"viewBox",
`${b - 40} ${y - 40} ${x} ${S}`
), a.setAttribute("width", String(Math.round(x))), a.setAttribute("height", String(Math.round(S))), a.setAttribute("preserveAspectRatio", "xMidYMid meet");
}
}
} catch {
}
t.noBackground ? Hu(a) : Fu(a, n.options?.containerStyle);
const u = Ar(t);
if (u === "designTools" && vh(a), u !== "canvas" || t.a11y) {
const m = jh();
m ? m.finishForMode(n, a, { mode: u, embedFonts: t.embedFonts, a11y: t.a11y, keepRoles: t.keepRoles }, e) : e.push(`The ${u} export is not loaded yet, so this is the canvas as drawn: call loadExportModes() first, or use exportSVGFile.`);
}
s?.(a);
let p = new XMLSerializer().serializeToString(a);
return p = `<?xml version="1.0" encoding="UTF-8"?>
` + p, i?.(p), p;
} catch (a) {
console.error("EXPORT_DEBUG: SVG export failed:", a);
const l = "";
return i?.(l), l;
}
}
typeof TextEncoder < "u" && new TextEncoder();
const Bn = Object.freeze({ pictures: 40, bytes: 8 * 1024 * 1024, timeoutMs: 5e3 });
function Xu(n) {
return /<image\b[^>]*?\s(?:xlink:)?href="(?!data:)[^"]+"/.test(n);
}
async function qu(n, t = globalThis.fetch) {
if (!t || typeof FileReader > "u") return n;
const e = /(<image\b[^>]*?\s(?:xlink:)?href=")([^"]+)(")/g, i = /* @__PURE__ */ new Set();
for (const a of n.matchAll(e)) {
const l = a[2].replace(/&amp;/g, "&");
!/^data:/i.test(l) && i.size < Bn.pictures && i.add(l);
}
if (!i.size) return n;
const s = typeof document < "u" ? document.baseURI : void 0, o = async (a) => {
let l;
try {
l = new URL(a, s);
} catch {
return null;
}
if (l.protocol !== "https:" && l.protocol !== "http:") return null;
const c = typeof AbortController < "u" ? new AbortController() : null, h = setTimeout(() => c?.abort(), Bn.timeoutMs);
try {
const d = await t(l.href, { mode: "cors", credentials: "omit", signal: c?.signal });
if (!d.ok) return null;
const u = await d.blob();
return !u.size || u.size > Bn.bytes || !/^image\//.test(u.type) ? null : await new Promise((f) => {
const p = new FileReader();
p.onload = () => f(typeof p.result == "string" ? p.result : null), p.onerror = () => f(null), p.readAsDataURL(u);
});
} catch {
return null;
} finally {
clearTimeout(h);
}
}, r = /* @__PURE__ */ new Map();
return await Promise.all([...i].map(async (a) => {
const l = await o(a);
l && r.set(a, l);
})), r.size ? n.replace(e, (a, l, c, h) => {
const d = r.get(c.replace(/&amp;/g, "&"));
return d ? `${l}${d}${h}` : a;
}) : n;
}
async function Vu(n, t = {}, e) {
const i = t.mode ?? (t.embedFonts?.length ? "portable" : void 0);
Bu({ ...t, mode: i }) && await Wh();
const s = Cr(n, { ...t, mode: i, size: void 0 }), o = s && Xu(s) ? await qu(s) : s;
if (!o) {
const a = t.asBinary ? new Blob() : "";
return e?.(a), a;
}
const r = t.scale || 2;
try {
const a = n.canvas;
let l, c;
const h = o.match(
/viewBox="[\d.\-]+\s+[\d.\-]+\s+([\d.\-]+)\s+([\d.\-]+)"/
);
if (h)
l = parseFloat(h[1]), c = parseFloat(h[2]);
else {
const y = a.viewbox();
l = y.width, c = y.height;
}
const d = l * r, u = c * r, f = document.createElement("canvas");
f.width = d, f.height = u;
const p = f.getContext("2d");
t.alpha || (p.fillStyle = n.options.containerStyle?.backgroundColor || "#ffffff", p.fillRect(0, 0, d, u));
const m = new Image(), g = new Blob([o], {
type: "image/svg+xml;charset=utf-8"
}), b = URL.createObjectURL(g);
return new Promise((y, w) => {
m.onload = () => {
if (p.drawImage(m, 0, 0, d, u), URL.revokeObjectURL(b), t.asBinary)
f.toBlob(
(v) => {
const x = v || new Blob();
e?.(x), y(x);
},
"image/png"
);
else {
const v = f.toDataURL("image/png"), x = t.base64 ? v.split(",")[1] : v;
e?.(x), y(x);
}
}, m.onerror = (v) => {
URL.revokeObjectURL(b), console.error("EXPORT_DEBUG: PNG rendering failed:", v);
const x = t.asBinary ? new Blob() : "";
e?.(x), y(x);
}, m.src = b;
});
} catch (a) {
console.error("EXPORT_DEBUG: PNG export failed:", a);
const l = t.asBinary ? new Blob() : "";
return e?.(l), l;
}
}
let Fn = null, Gs = !1;
function Zu(n) {
return Gs ? null : (Fn ?? (Fn = import("./canvas-collabRoom-Dmgn284-.mjs").then(
({ installRoom: t, roomMethods: e }) => {
t(n, e), Gs = !0;
},
(t) => {
throw Fn = null, t;
}
)), Fn);
}
const tp = /* @__PURE__ */ new Set([4401, 4403]);
function Ku(n) {
try {
let t = n.replace(/-/g, "+").replace(/_/g, "/");
for (; t.length % 4; ) t += "=";
const e = globalThis.atob, i = e ? e(t) : globalThis.Buffer?.from(t, "base64").toString("binary");
if (typeof i != "string") return null;
const s = Uint8Array.from(i, (o) => o.charCodeAt(0));
return new TextDecoder().decode(s);
} catch {
return null;
}
}
function Qu(n) {
if (typeof n != "string" || !n) return null;
const t = n.indexOf(".");
if (t <= 0) return null;
const e = Ku(n.slice(0, t));
if (!e) return null;
try {
const i = JSON.parse(e);
return !i || typeof i != "object" || i.v !== 2 ? null : {
v: 2,
room: typeof i.room == "string" ? i.room : void 0,
role: i.role === "write" ? "write" : "read",
exp: typeof i.exp == "number" && Number.isFinite(i.exp) ? i.exp : void 0
};
} catch {
return null;
}
}
function Ju(n) {
const t = n && typeof n == "object" ? n : {};
if (typeof t.token == "string" && t.token) {
const i = Qu(t.token), s = typeof t.exp == "number" && Number.isFinite(t.exp) ? t.exp : i?.exp ?? null;
return {
params: { token: t.token },
role: i?.role ?? "read",
exp: s,
kind: "token"
};
}
const e = {};
for (const [i, s] of Object.entries(t))
i === "token" || i === "exp" || s != null && (e[i] = String(s));
return {
params: e,
role: "write",
exp: null,
kind: Object.keys(e).length ? "legacy" : "none"
};
}
function ep(n) {
if (!n || typeof n != "object") return null;
const t = n, e = t.websocketParams && typeof t.websocketParams == "object" ? t.websocketParams : t;
return typeof e.token == "string" && e.token || typeof e.bearer == "string" && e.bearer ? e : null;
}
function tf(n, t) {
if (n.t !== t.t) return n.t - t.t;
if (n.c !== t.c) return n.c - t.c;
const e = n.k ?? "", i = t.k ?? "";
return e < i ? -1 : e > i ? 1 : 0;
}
const Mr = "onSlateReplaced", ef = /* @__PURE__ */ new Set([
"onZoom",
"onCanvasMove",
"onFollowMeChanged",
"onSlateFollowMeChanged",
"onSlateHuddleChanged",
"onCursorMoved",
"onPresenceChanged",
"onMouseMoved"
]), we = "onNoteTraded";
function Hn(n, t) {
if (!n || n.type === Mr || n.type === we) return n;
const e = n.data;
if (!e || typeof e != "object") return n;
if (Array.isArray(e)) {
const r = e.filter((a) => a?.id !== t);
return r.length === e.length ? n : r.length ? { ...n, data: r } : null;
}
const i = n.type === "onNodeAdded" && e.options && !e.nodeOptions;
if (e.id === t && !i) return null;
let s = e;
for (const r of ["nodeOptions", "nodes"]) {
const a = s[r];
if (Array.isArray(a)) {
const l = a.filter((c) => c?.id !== t);
l.length !== a.length && (s = { ...s, [r]: l });
} else a && typeof a == "object" && a.id === t && (s = { ...s, [r]: [] });
}
return s === e ? n : ["nodeOptions", "nodes"].every((r) => !Array.isArray(s[r]) || s[r].length === 0) && !i ? null : { ...n, data: s };
}
function ip(n) {
const t = globalThis.WebSocket;
return typeof t != "function" ? null : class extends t {
set onmessage(i) {
super.onmessage = i ? (s) => typeof s.data == "string" ? n(s.data) : i.call(this, s) : null;
}
get onmessage() {
return super.onmessage;
}
};
}
const nf = /* @__PURE__ */ new Set(["onNodeToFront", "onNodeToBack"]), $n = (n) => "trade:" + n, sf = 500;
function zs(n) {
return `${n.type}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
}
class Vi {
constructor(t, e = {}) {
this.doc = null, this.provider = null, this.collabMap = null, this.awareness = null, this.isConnected = !1, this.clientID = 0, this.cursorElements = /* @__PURE__ */ new Map(), this._cursorMoveHandler = null, this._cursorTrackingNode = null, this._cursorSweepTimer = null, this._cursorLastSeen = /* @__PURE__ */ new Map(), this.clock = 0, this.baseline = null, this.applying = null, this.synced = !1, this.trades = /* @__PURE__ */ new Map(), this.tradeTruth = /* @__PURE__ */ new Map(), this.tradesThrough = 0, this.tradeLines = /* @__PURE__ */ new Map(), this.tradeFixTimer = null, this.ownTrades = /* @__PURE__ */ new Map(), this.fromRecord = /* @__PURE__ */ new Set(), this.lineStamps = /* @__PURE__ */ new Map(), this.hostChangeAt = 0, this.credentials = Ju(void 0), this.role = "write", this.renewTimer = null, this.renewing = null, this.renewAsk = 0, this.authFailures = 0, this.relayGaveUp = !1, this.renewedInPlace = !1, this.heldForRoom = [], this._relayRefusedSaid = !1, this.slate = t, this.options = {
wsUrl: "ws://localhost:1234",
roomName: "default-slate",
userName: "",
userColor: "#" + Math.floor(Math.random() * 16777215).toString(16),
...e
};
}
async init(t) {
t && Object.assign(this.options, t), this.relayGaveUp = !1, this.renewedInPlace = !1, this.authFailures = 0;
const e = Zu(Vi);
if (e)
try {
await e;
} catch (i) {
console.error("COLLAB_DEBUG: not started:", i);
return;
}
return this.joinRoom();
}
invoke(t) {
const e = Array.isArray(t) ? t : [t];
for (const i of e)
this.slate.screenGovernedPackage?.(i.type, i.data) !== null && (this.exe(i), this.slate.recordUndoFor?.(i.type));
}
send(t) {
const e = (Array.isArray(t) ? t : [t]).flatMap((i) => {
const s = this.slate.screenGovernedPackage?.(i.type, i.data);
if (s === null) return [];
const o = s === void 0 || s === i.data ? i : { ...i, data: s };
if (nf.has(o.type) && !Array.isArray(o.data?.order)) {
const r = (this.slate.nodes?.allNodes || []).map((a) => a.id ?? a.options?.id);
return [{ ...o, data: { ...o.data, order: r } }];
}
return [o];
});
if (this.collabMap && this.canWriteRoom())
for (const i of e) this.writeToRoom(i, zs(i));
else if (this.collabMap && this.role === "read")
for (const i of e) {
if (this.heldForRoom.length >= sf) break;
this.heldForRoom.push({ key: zs(i), pkg: i });
}
for (const i of e)
this.slate.emitSlateChange?.(i.type, i.data);
}
run(t) {
const e = () => {
try {
return t();
} catch (o) {
console.warn("COLLAB_DEBUG: not applied:", o);
}
}, i = this.applying ? this.applying.then(e) : e();
if (!i) return;
const s = i.catch((o) => console.warn("COLLAB_DEBUG: not applied:", o)).then(() => {
this.applying === s && (this.applying = null);
});
this.applying = s;
}
whenApplied() {
return this.applying ?? Promise.resolve();
}
beforeRemote() {
try {
return this.slate?.undoRedo?.beforeRemote?.() ?? null;
} catch {
return null;
}
}
afterRemote(t) {
try {
this.slate?.undoRedo?.absorbRemote?.(t);
} catch (e) {
console.warn("COLLAB_DEBUG: not updated:", e);
}
}
settleTrades(t, e) {
this.absorbLoadedTrades(), this.learnTrades(t, e, !1);
}
tradesSettledThrough() {
return this.absorbLoadedTrades(), this.tradesThrough;
}
keepTrade(t) {
this.tradeTruth.has(t) && this.run(async () => {
await this.enforceTrade(t);
});
}
tellRoomOfTrade(t) {
return this.absorbLoadedTrades(), this.trades.has(t) ? (this.staleTrade(t) && this.writeTrades([t]), !0) : !1;
}
holdTrade(t, e) {
this.ownTrades.set(t, (this.ownTrades.get(t) ?? 0) + 1);
const i = () => {
const s = (this.ownTrades.get(t) ?? 1) - 1;
s > 0 ? this.ownTrades.set(t, s) : this.ownTrades.delete(t), this.scheduleTradeFix();
};
e.then(i, i);
}
noteHostChange(t) {
ef.has(t) || (this.hostChangeAt = Date.now());
}
absorbLoadedTrades(t = !1) {
const e = this.slate?.options, i = e?.collabTrades;
!i || typeof i != "object" || !t && this.slate.isLoading?.() || (delete e.collabTrades, this.learnTrades(i.trades, i.through, !0));
}
learnTrades(t, e, i) {
if (typeof e == "number" && e > this.tradesThrough && (this.tradesThrough = e), !t || typeof t != "object") return;
const s = [];
for (const [o, r] of Object.entries(t)) {
if (!r || typeof r.r != "number" || r.as !== "card" && r.as !== "note") continue;
const a = typeof r.id == "string" && r.id ? r.id : o, l = this.trades.get(a);
if (!(l && l.r >= r.r))
if (this.trades.set(a, r), this.tradeLines.set(a, r.as === "note" && Array.isArray(r.lines) ? r.lines.filter((c) => c && typeof c.id == "string") : []), i) {
const c = this.slate?.nodes?.one?.(a);
this.tradeTruth.set(a, c ? pt(c.options) : null), c && this.fromRecord.add(a);
} else {
const c = r.as === "note" ? r.note?.options : null;
this.tradeTruth.set(a, c ? { ...c, id: a } : null), s.push(a);
}
}
s.length && this.run(() => {
const o = this.beforeRemote();
return Promise.all(s.map((r) => this.enforceTrade(r))).then(() => this.afterRemote(o));
}), this.scheduleTradeFix();
}
staleTrade(t) {
const e = this.trades.get(t);
if (!e || !this.collabMap) return !1;
const i = this.collabMap.get($n(t));
return (i?.type === we && typeof i.data?.r == "number" ? i.data.r : 0) < e.r;
}
staleTradesIn(t) {
if (this.absorbLoadedTrades(), !this.trades.size || t?.type === we || t?.type === Mr) return [];
const e = [];
for (const i of this.trades.keys())
Hn(t, i) !== t && this.staleTrade(i) && e.push(i);
return e;
}
screenTraded(t) {
if (this.absorbLoadedTrades(), !this.trades.size || !t) return t;
let e = t;
for (const i of this.trades.keys()) {
if (!e) break;
const s = Hn(e, i);
s !== e && this.staleTrade(i) && (e = s);
}
return e;
}
applyRoomPackage(t) {
const e = t.data;
if (t.type === "onNodeAdded" && typeof e?.traded == "number" && typeof e.id == "string") {
const i = e.id, s = this.fromRecord.has(i) && !this.ownTrades.has(i) && !!this.slate?.nodes?.one?.(i);
if (this.fromRecord.delete(i), s) {
const o = this.handleRemotePackage({ type: "onNodeDeleted", data: { id: i, isComment: !1 } });
if (o && typeof o.then == "function")
return o.then(() => this.handleRemotePackage(t));
}
} else t.type === "onNodeDeleted" && typeof e?.traded == "number" && typeof e.id == "string" && this.fromRecord.delete(e.id);
return this.handleRemotePackage(t);
}
async dropRoomCards(t) {
if (!this.collabMap || !this.slate) return;
const e = [];
this.collabMap.forEach((i) => {
if (i?.type !== we) return;
const { trade: s, r: o } = i.data ?? {};
if (typeof s != "string" || typeof o != "number" || t.has(s) || this.ownTrades.has(s)) return;
const r = this.trades.get(s);
if (r && r.r > o) return;
(i.data.as ?? (r?.r === o ? r.as : void 0)) === "card" && this.slate.nodes?.one?.(s) && e.push(s);
});
for (const i of e)
try {
await this.handleRemotePackage({ type: "onNodeDeleted", data: { id: i, isComment: !1 } });
} catch (s) {
console.warn("COLLAB_DEBUG: not removed:", s);
}
}
enforceTrade(t) {
if (!this.slate || !this.tradeTruth.has(t) || this.ownTrades.has(t)) return;
const e = this.tradeTruth.get(t), i = this.slate.nodes?.one?.(t);
try {
if (e === null && i) return this.handleRemotePackage({ type: "onNodeDeleted", data: { id: t, isComment: !1 } });
if (e && !i) {
this.fromRecord.add(t);
const s = this.handleRemotePackage({ type: "onNodeAdded", data: { id: t, nodeOptions: [{ ...e, id: t }] } }), o = () => this.joinTradeLines(t);
return s && typeof s.then == "function" ? s.then(o) : o();
}
} catch (s) {
console.warn("COLLAB_DEBUG: not drawn:", s);
}
}
joinTradeLines(t) {
const e = [];
for (const i of this.tradeLines.get(t) ?? [])
try {
const s = this.handleRemotePackage({ type: "addRelationship", data: { ...i } });
s && typeof s.then == "function" && e.push(s);
} catch (s) {
console.warn("COLLAB_DEBUG: not drawn:", s);
}
if (e.length) return Promise.all(e);
}
async enforceStaleTrades() {
for (const t of this.trades.keys())
this.staleTrade(t) && await this.enforceTrade(t);
}
scheduleTradeFix() {
this.tradeFixTimer || !this.synced || !this.collabMap || !this.trades.size || [...this.trades.keys()].some((t) => this.staleTrade(t) && !this.ownTrades.has(t)) && (this.tradeFixTimer = setTimeout(() => {
this.tradeFixTimer = null, !(!this.synced || !this.collabMap) && this.run(async () => {
await this.enforceStaleTrades();
const t = [...this.trades.keys()].filter((e) => this.staleTrade(e) && !this.ownTrades.has(e));
t.length && this.writeTrades(t);
});
}, 1e3 + Math.floor(Math.random() * 1e3)));
}
writeTrades(t) {
if (!this.collabMap || !this.synced || !t.length) return;
const e = () => {
for (const i of t) {
const s = this.trades.get(i);
if (!s) continue;
const o = [];
this.collabMap.forEach((d, u) => {
if (u === $n(i)) return;
const f = Hn(d, i);
f !== d && o.push([u, f]);
});
for (const [d, u] of o)
u ? this.collabMap.set(d, u) : this.collabMap.delete(d);
const r = s.as === "card" ? null : this.slate?.nodes?.one?.(i), a = s.as === "card" ? null : this.tradeTruth.get(i), l = r ? pt(r.options) : a, c = l ? { type: "onNodeAdded", data: { id: i, nodeOptions: { ...l, id: i }, traded: s.r } } : { type: "onNodeDeleted", data: { id: i, isComment: !1, traded: s.r } };
this.fromRecord.delete(i);
const h = `${c.type}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
if (this.collabMap.set(h, { ...c, clientID: this.clientID, timestamp: this.tick() }), l)
for (const d of this.tradeLines.get(i) ?? []) {
const u = `addRelationship_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
this.collabMap.set(u, { type: "addRelationship", data: { ...d }, clientID: this.clientID, timestamp: this.tick() });
}
this.collabMap.set($n(i), {
type: we,
data: { trade: i, r: s.r, as: s.as },
clientID: this.clientID,
timestamp: this.tick()
});
}
};
try {
this.doc ? this.doc.transact(e) : e();
} catch (i) {
console.warn("COLLAB_DEBUG: not sent:", i);
}
}
tick() {
return this.knownBaseline(), this.clock = Math.max(Date.now(), this.clock + 1), this.clock;
}
sawTime(t) {
typeof t == "number" && t > this.clock && (this.clock = t);
}
knownBaseline() {
const t = this.slate?.options?.collabBaseline, e = t && typeof t.t == "number" && t.id === this.slate.options.id ? { t: t.t, c: typeof t.c == "number" ? t.c : 0, k: t.k } : null;
return e && this.sawTime(e.t), this.baseline ? e ? tf(e, this.baseline) > 0 ? e : this.baseline : this.baseline : e;
}
documentLoaded() {
this.baseline && this.knownBaseline() === this.baseline && this.adoptBaseline(this.baseline), this.absorbLoadedTrades(!0);
}
adoptBaseline(t) {
this.baseline = t, this.sawTime(t.t);
const e = this.slate?.options;
e && (e.collabBaseline = { id: e.id, t: t.t, c: t.c, k: t.k });
}
exe(t) {
const e = this.slate.invoker;
if (!e) {
console.warn("COLLAB_DEBUG: no invoker");
return;
}
let i;
const s = t.type, o = this.slate.screenGovernedPackage?.(t.type, t.data);
if (o !== null) {
if (o !== void 0 && o !== t.data && (t = { ...t, data: o }), typeof e[s] == "function") {
this.slate.beginRemoteApply?.();
try {
const r = e[s](t);
r && typeof r.then == "function" && (i = r.catch(
(a) => console.warn("COLLAB_DEBUG: failed:", s, a)
));
} finally {
this.slate.endRemoteApply?.();
}
} else
console.warn("COLLAB_DEBUG: Unknown type:", s);
return this.slate.options.events?.onCollaboration?.(t), i;
}
}
updateUserData(t) {
if (!this.awareness) return;
const e = this.awareness.getLocalState()?.user || {};
this.awareness.setLocalStateField("user", { ...e, ...t });
}
updateCursor(t, e) {
this.awareness && this.awareness.setLocalStateField("cursor", {
x: t,
y: e,
zoom: this.slate.getZoom?.() || 1
});
}
renderCursor(t) {
if (!t.cursor || !this.slate.canvas) return;
let e = this.cursorElements.get(t.clientID);
if (!e?.node?.parentNode) {
e = this.slate.canvas.group(), e.polygon("0,0 0,17 4.5,13 7.5,19.5 10.5,18 7.5,11.5 13,11.5").fill(t.color).stroke({ color: "#fff", width: 1.2 }).attr("stroke-linejoin", "round");
const i = t.userName === "Anonymous" ? "" : t.userName;
if (i) {
const s = e.group(), o = s.text(i).font({ size: 12, family: "Roboto, Helvetica, Arial, sans-serif" }).fill(t.color);
let [r, a] = [60, 16];
try {
const d = o.bbox();
d?.width && ([r, a] = [d.width, d.height]);
} catch {
}
const l = 8, c = 4;
s.rect(r + l * 2, a + c * 2).radius(6).fill("#fff").stroke({ color: t.color, width: 1 }).back(), o.move(l, c), s.transform({ translateX: 16, translateY: 6 });
}
e.attr("pointer-events", "none"), this.cursorElements.set(t.clientID, e);
}
e.transform({ translateX: t.cursor.x, translateY: t.cursor.y });
}
getCollabUsers() {
if (!this.awareness) return [];
const t = [], e = (i) => typeof i == "string" ? i : "";
return this.awareness.getStates().forEach(({ user: i, cursor: s }, o) => {
o !== this.clientID && t.push({
clientID: o,
userName: e(i?.name),
color: /^#?\w+$/.exec(e(i?.color))?.[0] ?? "#999",
key: e(i?.key) || void 0,
cursor: Number.isFinite(s?.x) && Number.isFinite(s?.y) ? s : void 0
});
}), t;
}
disconnect() {
if (this._cursorMoveHandler && this._cursorTrackingNode)
try {
this._cursorTrackingNode.removeEventListener(
"pointermove",
this._cursorMoveHandler
);
} catch {
}
this._cursorMoveHandler = null, this._cursorTrackingNode = null, this._cursorSweepTimer && (clearInterval(this._cursorSweepTimer), this._cursorSweepTimer = null);
for (const [, t] of this.cursorElements)
t.remove();
if (this.cursorElements.clear(), this.clearRenewTimer(), this.renewing = null, this.provider) {
const t = this.provider;
this.provider = null, t.disconnect();
}
this.doc && (this.doc.destroy(), this.doc = null), this.collabMap = null, this.heldForRoom = [], this.awareness = null, this.isConnected = !1, this.synced = !1, this.tradeFixTimer && clearTimeout(this.tradeFixTimer), this.tradeFixTimer = null, this.applying = null;
}
isCollabConnected() {
return this.isConnected;
}
destroy() {
this.disconnect(), this.slate = null, this.options = {};
}
getClientID() {
return this.clientID;
}
getRole() {
return this.role;
}
isReadOnlyRole() {
return this.role === "read";
}
canWriteRoom() {
return this.role === "write";
}
clearRenewTimer() {
this.renewTimer && clearTimeout(this.renewTimer), this.renewTimer = null;
}
async accessChanged() {
const t = this.renewing;
if (t && await t.catch(() => {
}), !!this.provider)
return this.renewInPlace("access-changed");
}
handleRemotePackage(t) {
t.type;
const e = this.exe(t);
return this.options.onReceive?.(t), e;
}
}
const of = 28, rf = 44, Er = 20, sp = 24, op = 48, rp = 20, ap = 32, lp = 15;
function af(n) {
n?.querySelectorAll?.("[data-rotate-knob]").forEach((t) => {
try {
t.__relayout?.();
} catch {
}
});
}
let yi = null, Un = null;
function lf() {
return Un ?? (Un = import("./canvas-groupRotate-Qr3wCfhI.mjs").then(
(n) => yi = n,
(n) => {
throw Un = null, console.warn("SLATE: rotate could not load", n), n;
}
)), Un;
}
function cf(n, t, e) {
if (yi) return yi.addGroupRotateHandle(n, t, e);
lf().then((i) => {
n.groupResizeRotate === t && i.addGroupRotateHandle(n, t, e);
}, () => {
});
}
function Tr(n) {
const { x: t, y: e, width: i, height: s } = n, o = n.rotationAngle || 0;
if (!o) return { minX: t, minY: e, maxX: t + i, maxY: e + s };
const r = t + i / 2, a = e + s / 2, l = o * Math.PI / 180, c = Math.cos(l), h = Math.sin(l);
let d = 1 / 0, u = 1 / 0, f = -1 / 0, p = -1 / 0;
for (const [g, b] of [[t, e], [t + i, e], [t + i, e + s], [t, e + s]]) {
const y = g - r, w = b - a, v = r + y * c - w * h, x = a + y * h + w * c;
d = Math.min(d, v), u = Math.min(u, x), f = Math.max(f, v), p = Math.max(p, x);
}
const m = (g) => Math.round(g * 1e6) / 1e6;
return { minX: m(d), minY: m(u), maxX: m(f), maxY: m(p) };
}
function hf(n, t) {
if (t.length < 2) return [];
const e = t.map(Tr), i = Math.min(...e.map((c) => c.minX)), s = Math.max(...e.map((c) => c.maxX)), o = Math.min(...e.map((c) => c.minY)), r = Math.max(...e.map((c) => c.maxY)), a = (i + s) / 2, l = (o + r) / 2;
return t.map((c, h) => {
const d = e[h];
let { x: u, y: f } = c;
return n === "left" ? u += i - d.minX : n === "right" ? u += s - d.maxX : n === "centerH" ? u += a - (d.minX + d.maxX) / 2 : n === "top" ? f += o - d.minY : n === "bottom" ? f += r - d.maxY : n === "middle" && (f += l - (d.minY + d.maxY) / 2), { id: c.id, x: u, y: f };
});
}
function df(n, t) {
if (t.length < 3) return [];
const e = t.map((u, f) => ({ box: u, index: f, b: Tr(u) })), i = n === "horizontal", s = (u) => i ? u.b.minX : u.b.minY, o = (u) => i ? u.b.maxX - u.b.minX : u.b.maxY - u.b.minY, r = [...e].sort((u, f) => s(u) - s(f) || u.index - f.index), a = s(r[0]), c = (r.reduce((u, f) => Math.max(u, s(f) + o(f)), -1 / 0) - a - r.reduce((u, f) => u + o(f), 0)) / (r.length - 1), h = /* @__PURE__ */ new Map();
let d = a;
for (const u of r) {
const f = d - s(u);
h.set(u.index, {
id: u.box.id,
x: i ? u.box.x + f : u.box.x,
y: i ? u.box.y : u.box.y + f
}), d += o(u) + c;
}
return e.map((u) => h.get(u.index));
}
function bi(n, t, e) {
const i = Math.min(n.x + n.width + e - t.x, t.x + t.width + e - n.x), s = Math.min(n.y + n.height + e - t.y, t.y + t.height + e - n.y);
return i > 0 && s > 0 ? { x: i, y: s } : null;
}
const uf = 4e6;
function ff(n, t, { gap: e = 20 } = {}) {
const i = n.map((h) => ({ ...h })), s = t.map((h) => ({ ...h })), o = (h, d, u, f, p) => {
const m = h.x + h.width / 2 - (d.x + d.width / 2), g = h.y + h.height / 2 - (d.y + d.height / 2);
u.y <= u.x ? h.y += (g > 0 || g === 0 && p > 0 ? 1 : -1) * u.y * f : h.x += (m > 0 || m === 0 && p > 0 ? 1 : -1) * u.x * f;
}, r = Math.max(1, i.length * (s.length + i.length / 2)), a = Math.max(1, Math.min(1e3, Math.floor(uf / r)));
let l = !1;
for (let h = 0; h < a; h += 1) {
let d = !1;
for (let u = 0; u < i.length; u += 1) {
for (const f of s) {
const p = bi(i[u], f, e);
p && (o(i[u], f, p, 1, 1), d = !0);
}
for (let f = u + 1; f < i.length; f += 1) {
const p = bi(i[u], i[f], e);
p && (o(i[u], i[f], p, 0.5, -1), o(i[f], i[u], p, 0.5, 1), d = !0);
}
}
if (!d) {
l = !0;
break;
}
}
const c = (h) => Math.round(h * 100) / 100;
for (const h of i)
h.x = c(h.x), h.y = c(h.y);
return l || pf(i, s, e), i.map(({ id: h, x: d, y: u }) => ({ id: h, x: d, y: u }));
}
function pf(n, t, e) {
const i = [...t], s = [];
for (const f of n)
i.some((p) => bi(f, p, e)) ? s.push(f) : i.push(f);
if (!s.length) return;
const o = Math.min(...n.map((f) => f.x)), r = i.length ? Math.max(...i.map((f) => f.y + f.height)) + e : Math.min(...n.map((f) => f.y)), a = i.length ? Math.max(...i.map((f) => f.x + f.width)) : o, l = s.reduce((f, p) => f + (p.width + e) * (p.height + e), 0), c = Math.max(a - o, Math.sqrt(l) * 1.5, ...s.map((f) => f.width));
let h = o, d = r, u = 0;
for (const f of s)
h > o && h + f.width > o + c && (h = o, d += u + e, u = 0), f.x = h, f.y = d, h += f.width + e, u = Math.max(u, f.height);
}
function mf(n, t = 20) {
const e = n.nodes.allNodes, s = (n.freeNodes?.() ?? e).filter((c) => !c.options.isLocked && n.capabilitiesOf?.(c)?.canMove !== !1);
if (s.length < 1 || e.length < 2) return;
const o = (c) => ({
id: c.id ?? c.options.id,
x: c.options.x || 0,
y: c.options.y || 0,
width: c.options.width || 100,
height: c.options.height || 60
}), r = new Set(s), l = ff(s.map(o), e.filter((c) => !r.has(c)).map(o), { gap: t }).filter((c, h) => {
const d = s[h];
return c.x !== (d.options.x || 0) || c.y !== (d.options.y || 0);
});
l.length && (l.forEach((c) => {
s.find((d) => (d.id ?? d.options.id) === c.id).position(c.x, c.y);
}), n.broadcast?.("onNodesMove", { nodes: l }));
}
function gf(n, t, e, i = !1) {
const s = i ? 0 : 500;
let o = 0;
for (const r of t) {
const a = n.nodes.one(r.id);
a && !n.governanceOf?.(a) ? a.position(r.x, r.y, () => {
o++, o >= t.length && e && e();
}, void 0, s) : o++;
}
t.length === 0 && e && e();
}
function yf(n) {
return (n.freeNodes?.() ?? n.nodes.allNodes).map((t) => ({
id: t.id,
x: t.options.x || 0,
y: t.options.y || 0
}));
}
class bf {
constructor(t, e = {}) {
this.control = null, this.gone = !1, this.shown = null, import("./canvas-ZoomSlider-D_iUW459.mjs").then(({ ZoomSlider: i }) => {
this.gone || (this.control = new i(t, e), this.shown !== null && (this.shown ? this.control.show() : this.control.hide()));
}).catch((i) => console.warn("SLATE: zoom could not load", i));
}
show() {
this.control ? this.control.show() : this.shown = !0;
}
hide() {
this.control ? this.control.hide() : this.shown = !1;
}
update() {
this.control?.update();
}
destroy() {
this.gone = !0, this.control?.destroy(), this.control = null;
}
}
const kr = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i, Nr = /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%]+\))(\s+\d{1,3}(\.\d+)?%)?$/i, wf = 0.8;
function vf(n) {
return `url("${n.replace(/[\\"\n\r\f]/g, (t) => `\\${t.charCodeAt(0).toString(16)} `)}")`;
}
function Rr(n, t) {
const e = typeof n == "string" && kr.test(n.trim()) ? n.trim().slice(1) : "000000", i = e.length === 3 ? e.split("").map((a) => a + a).join("") : e, [s, o, r] = [0, 2, 4].map((a) => parseInt(i.slice(a, a + 2), 16));
return `rgba(${s}, ${o}, ${r}, ${Math.round(t * 100) / 100})`;
}
function xf(n) {
if (!Array.isArray(n)) return [];
const t = [];
for (const e of n) {
if (!e || typeof e != "object" || typeof e.color != "string" || !Number.isFinite(e.offset)) continue;
const i = e.color.trim(), s = Number.isFinite(e.opacity) ? Math.min(Math.max(e.opacity, 0), 1) : 1, r = `${s < 1 && kr.test(i) ? Rr(i, s) : i} ${Math.round(Math.min(Math.max(e.offset, 0), 1) * 1e4) / 100}%`;
Nr.test(r) && t.push(r);
}
return t;
}
function _f(n) {
const t = { image: "", size: "", repeat: "", position: "" };
if (!n) return t;
const e = Array.isArray(n.backgroundGradientColors) ? n.backgroundGradientColors.filter((s) => typeof s == "string" && Nr.test(s.trim())).map((s) => s.trim()) : [], i = xf(n.backgroundGradientStops);
if (n.backgroundColorAsGradient && (i.length > 1 || e.length > 1)) {
const s = (i.length > 1 ? i : e).join(", ");
if (n.backgroundGradientType === "radial") return { ...t, image: `radial-gradient(circle, ${s})` };
const o = Number(n.backgroundGradientAngle), r = Number.isFinite(o) && n.backgroundGradientAngle !== null && n.backgroundGradientAngle !== void 0 ? `linear-gradient(${Math.round((o % 360 + 360) % 360)}deg, ${s})` : `linear-gradient(${s})`;
return { ...t, image: r };
}
if (typeof n.backgroundImage == "string" && n.backgroundImage && n.backgroundImage !== "none") {
const s = n.backgroundSize === "contain" || n.backgroundSize === "repeat" ? n.backgroundSize : "cover", o = Math.min(Math.max(Number(n.backgroundDim) || 0, 0), wf), r = {
image: vf(n.backgroundImage),
size: s === "repeat" ? "auto" : s,
repeat: s === "repeat" ? "repeat" : "no-repeat",
position: "center"
};
if (!o) return r;
const a = Rr(n.backgroundColor, o);
return {
image: `linear-gradient(${a}, ${a}), ${r.image}`,
size: `100% 100%, ${r.size}`,
repeat: `no-repeat, ${r.repeat}`,
position: `center, ${r.position}`
};
}
return t;
}
const Sf = (n, t) => !!n.groupId && t.groupId === n.groupId && !t.linked, Af = (n, t) => n !== t && !Sf(n, t) && n.width * n.height > t.width * t.height && n.x <= t.x && n.y <= t.y && n.x + n.width >= t.x + t.width && n.y + n.height >= t.y + t.height;
function Cf(n) {
for (let t = 0; t < n.length; t++) {
let e = !1;
for (let i = t + 1; i < n.length && !e; i++) e = Af(n[t], n[i]);
if (!e) return n[t];
}
return null;
}
function Mf(n, t, e) {
if (t.parentNode !== n) return !1;
const i = /* @__PURE__ */ new Map();
for (const u of e) u.element.parentNode === n && i.set(u.element, u);
const s = [];
for (const u of Array.from(n.children)) {
const f = i.get(u);
f && s.push(f);
}
const o = Cf(s), r = o ? s.slice(0, s.indexOf(o)) : s, a = r[r.length - 1] ?? null, l = (u) => Array.prototype.indexOf.call(n.children, u), c = l(t), h = !a || l(a.element) < c, d = !o || c < l(o.element);
return h && d ? !1 : (o ? n.insertBefore(t, o.element) : n.insertBefore(t, a ? a.element.nextSibling : n.firstChild), !0);
}
const Or = (n, t) => n !== t && n.width * n.height > t.width * t.height && n.x <= t.x && n.y <= t.y && n.x + n.width >= t.x + t.width && n.y + n.height >= t.y + t.height;
function Pr(n) {
const t = [];
let e = !1;
for (const i of n) {
let s = t.length;
for (let o = 0; o < t.length; o++)
if (Or(i, t[o])) {
s = o;
break;
}
s < t.length && (e = !0), t.splice(s, 0, i);
}
return e ? t : n;
}
function Ef(n, t) {
const e = /* @__PURE__ */ new Map();
for (const r of t) r.element.parentNode === n && e.set(r.element, r);
const i = [];
for (const r of Array.from(n.children)) {
const a = e.get(r);
a && i.push(a);
}
const s = Pr(i);
if (s === i) return !1;
const o = i.slice();
for (let r = 0; r < s.length; r++)
o[r] !== s[r] && (n.insertBefore(s[r].element, o[r].element), o.splice(o.indexOf(s[r]), 1), o.splice(r, 0, s[r]));
return !0;
}
const Tf = (n) => n < 0.5 ? 4 * n * n * n : 1 - Math.pow(-2 * n + 2, 3) / 2, Ir = (n) => Math.min(1, Math.max(0, n));
function kf(n, t, e = {}) {
const i = Math.max(1, n.width), s = Math.max(1, n.height), o = e.top ?? 0, r = e.bottom ?? 0, a = e.fill ?? 0.9, l = Math.max(1, t.h - o - r), c = Math.abs(e.roll ?? 0) * Math.PI / 180, h = Math.abs(Math.cos(c)), d = Math.abs(Math.sin(c)), u = e.cover ? i : i * h + s * d, f = e.cover ? s : i * d + s * h;
let p = e.cover ? Math.max(t.w / i, t.h / s) : Math.min(t.w * a / u, l * a / f);
return e.maxScale && p > e.maxScale && (p = e.maxScale), {
cx: n.x + n.width / 2,
cy: n.y + n.height / 2,
scale: p,
roll: e.roll ?? 0,
dy: e.cover ? 0 : (o - r) / 2
};
}
function Nf(n, t, e, i, s = "prezi", o = Tf) {
if (e >= 1 || s === "cut") return { ...t };
if (e <= 0) return { ...n };
const r = o(e), a = Math.log(n.scale), l = Math.log(t.scale);
let c = a + (l - a) * r, h = r;
if (s === "prezi") {
const d = Math.hypot(t.cx - n.cx, t.cy - n.cy) * Math.min(n.scale, t.scale) / Math.max(1, Math.min(i.w, i.h)), u = Math.min(2.2, 0.9 * Math.log(1 + d + Math.abs(l - a) * 0.4));
c -= u * Math.sin(Math.PI * r), h = o(Ir((e - 0.12) / 0.76));
}
return {
cx: n.cx + (t.cx - n.cx) * h,
cy: n.cy + (t.cy - n.cy) * h,
scale: Math.exp(c),
roll: n.roll + (t.roll - n.roll) * r,
dy: n.dy + (t.dy - n.dy) * r
};
}
function Bs(n, t, e) {
const i = -n.roll * Math.PI / 180, s = -Math.sin(i) * n.dy, o = Math.cos(i) * n.dy, r = (e ?? t.w) / n.scale, a = (e ?? t.h) / n.scale, l = n.cx - s / n.scale, c = n.cy - o / n.scale;
return { x: l - r / 2, y: c - a / 2, width: r, height: a };
}
function Rf(n, t, e, i) {
const s = Math.max(1, e.w), o = Math.max(1, e.h), r = i ?? s, a = i ?? o, l = Math.max(1e-9, n.width), c = Math.max(1e-9, n.height), h = Math.min(r / l, a / c);
let d = s / h, u = o / h;
const f = Math.max(t.width, t.height * s / o), p = d > f ? f / d : 1;
d *= p, u *= p;
const m = (y, w, v, x) => w >= x ? v + x / 2 : Math.min(v + x - w / 2, Math.max(v + w / 2, y)), g = m(n.x + l / 2, d, t.x, t.width), b = m(n.y + c / 2, u, t.y, t.height);
return { x: g - l * p / 2, y: b - c * p / 2, width: l * p, height: c * p };
}
function Fs(n) {
let t = n;
if (n.length === 1) {
const i = n[0];
typeof i == "string" ? t = i.trim().split(/[\s,]+/) : Array.isArray(i) ? t = i : i && typeof i == "object" && (t = [i.x, i.y, i.width, i.height]);
}
if (!t || t.length < 4) return null;
const e = [0, 1, 2, 3].map((i) => Number(t[i]));
return e.every(Number.isFinite) && e[2] > 0 && e[3] > 0 ? { x: e[0], y: e[1], width: e[2], height: e[3] } : null;
}
function Of(n, t, e) {
const i = Math.hypot(t.cx - n.cx, t.cy - n.cy) * Math.min(n.scale, t.scale) / Math.max(1, Math.min(e.w, e.h)), s = Math.abs(Math.log(t.scale / n.scale));
return Math.round(Math.min(2e3, 900 + i * 260 + s * 180));
}
const qe = () => {
const n = new Error("The camera flight was aborted.");
return n.name = "AbortError", n;
};
class Pf {
constructor(t) {
this.state = null, this.rollHost = null, this.viewportFn = null, this.raf = null, this.cancelCurrent = null, this.limits = null, this.unhold = null, this.writing = !1, this.slate = t;
}
configure(t) {
t.viewport && (this.viewportFn = t.viewport), t.rollHost !== void 0 && (this.rollHost = t.rollHost), t.hostSide !== void 0 && (this.hostSide = t.hostSide);
}
setRollHost(t, e) {
this.configure({ rollHost: t, hostSide: e });
}
viewport() {
if (this.viewportFn) return this.viewportFn();
const t = this.slate?.panZoom?.getViewportSize?.();
return t ? { w: t.w, h: t.h } : { w: 800, h: 600 };
}
current() {
const t = this.slate?.canvas?.viewbox?.(), e = this.viewport();
if (this.state) {
const i = Bs(this.state, e, this.hostSide), s = Math.max(1e-6, Math.abs(i.width) * 1e-3);
if (!t?.width || Math.abs(t.x - i.x) <= s && Math.abs(t.y - i.y) <= s && Math.abs(t.width - i.width) <= s) return { ...this.state };
}
return t?.width ? { cx: t.x + t.width / 2, cy: t.y + t.height / 2, scale: (this.hostSide ?? e.w) / t.width, roll: 0, dy: 0 } : null;
}
boxOf(t) {
let e = 1 / 0, i = 1 / 0, s = -1 / 0, o = -1 / 0;
for (const r of t) {
const l = this.slate?.nodes?.one?.(r)?.options;
l && (e = Math.min(e, l.x ?? 0), i = Math.min(i, l.y ?? 0), s = Math.max(s, (l.x ?? 0) + (l.width ?? 0)), o = Math.max(o, (l.y ?? 0) + (l.height ?? 0)));
}
return Number.isFinite(e) ? { x: e, y: i, width: s - e, height: o - i } : null;
}
resolve(t, e = !1) {
const i = e ? 0 : t.roll ?? 0;
if (t.state)
return { cx: 0, cy: 0, scale: 1, dy: 0, ...this.current(), ...t.state, roll: e ? 0 : t.state.roll ?? i };
const s = t.bbox ?? (t.nodeIds ? this.boxOf(t.nodeIds) : null);
return s ? kf(s, this.viewport(), { ...t, roll: i }) : null;
}
apply(t) {
const e = Bs(t, this.viewport(), this.hostSide);
this.writing = !0;
try {
this.slate.canvas.viewbox(e.x, e.y, e.width, e.height);
} catch {
} finally {
this.writing = !1;
}
this.rollHost && (this.rollHost.style.transform = `rotate(${Math.round(t.roll * 100) / 100}deg)`), this.state = { ...t };
}
stop() {
this.cancelCurrent?.();
}
flyTo(t, e = {}) {
this.stop();
const i = !!e.reduced, s = this.resolve(t, i);
if (!s) return Promise.resolve(this.current());
const o = this.current(), r = i || !o ? "cut" : e.arc ?? "prezi", a = this.viewport(), l = e.duration ?? (o ? Of(o, s, a) : 0);
if (r === "cut" || l <= 0 || typeof requestAnimationFrame > "u")
return e.signal?.aborted ? Promise.reject(qe()) : (this.apply(s), e.onFrame?.(s, 1), Promise.resolve({ ...s }));
const c = new Promise((h, d) => {
let u = null, f = !1;
const p = (b) => {
if (!f) {
if (f = !0, this.raf != null)
try {
cancelAnimationFrame(this.raf);
} catch {
}
this.raf = null, this.cancelCurrent = null, e.signal?.removeEventListener?.("abort", m), b ? d(b) : h({ ...s });
}
}, m = () => p(qe());
if (e.signal?.aborted) {
p(qe());
return;
}
e.signal?.addEventListener?.("abort", m), this.cancelCurrent = m;
const g = (b) => {
if (f) return;
u === null && (u = b);
const y = Ir((b - u) / l), w = Nf(o, s, y, a, r, e.ease);
this.apply(w), e.onFrame?.(w, y), y < 1 ? this.raf = requestAnimationFrame(g) : p();
};
this.raf = requestAnimationFrame(g);
});
return c.catch(() => {
}), c;
}
async drill(t, e = {}) {
const { drillPlan: i } = await import("./canvas-drillNav-PIZW9D7J.mjs"), s = i({ ...t, view: this.viewport() });
if (!this.slate) return s.to;
if (this.stop(), e.signal?.aborted) throw qe();
return this.apply(s.from), this.flyTo({ state: s.to }, { arc: s.arc, duration: s.duration, reduced: s.arc === "cut", signal: e.signal, onFrame: e.onFrame });
}
bounds(t) {
if (t === void 0) return this.limits ? { ...this.limits } : null;
if (t === null)
return this.limits = null, this.unhold?.(), this.unhold = null, null;
const e = Fs([t]);
if (!e) throw new RangeError("camera.bounds takes a box with a finite x and y and a width and height above 0, or null.");
this.limits = e;
const i = this.slate?.canvas;
if (!i || typeof i.viewbox != "function") return { ...e };
if (!this.unhold) {
const s = Object.prototype.hasOwnProperty.call(i, "viewbox"), o = i.viewbox, r = this, a = function(...l) {
if (!l.length || l[0] == null || r.writing || !r.limits) return o.apply(this, l);
const c = Fs(l);
if (!c) return o.apply(this, l);
const h = Rf(c, r.limits, r.viewport(), r.hostSide);
return o.call(this, h.x, h.y, h.width, h.height);
};
i.viewbox = a, this.unhold = () => {
i.viewbox === a && (s ? i.viewbox = o : delete i.viewbox);
};
}
try {
const s = i.viewbox();
s?.width > 0 && s?.height > 0 && i.viewbox(s.x, s.y, s.width, s.height);
} catch {
}
return { ...e };
}
destroy() {
this.bounds(null), this.stop(), this.rollHost = null, this.slate = null;
}
}
const If = /^(fill|stroke|filter|mask|clip|marker|cursor|style)/i;
let Hs = !1;
function Lf() {
if (Hs) return;
let n;
try {
n = Dt?.prototype;
} catch {
return;
}
if (typeof n?.id != "function" || typeof Je != "function" || (Hs = !0, n.__sbScopedIds)) return;
const { id: t, attr: e } = n;
I(Dt, {
attr(i, ...s) {
return /^on/i.test(i) || If.test(i) && (!ln(s[0]) || /\.(jpe?g|png|gif|svg)/i.test(s[0])) ? this : e.call(this, i, ...s);
},
id(i) {
if (i === void 0 && this.node && !this.node.id) {
const s = Jo(this.node);
s && (this.node.id = Je(this.type).replace(/(\d+)$/, `-${s}-$1`));
}
return t.call(this, i);
}
}), n.__sbScopedIds = !0;
}
function Df(n) {
import("./canvas-coordinateReadout-DGaV10gM.mjs").then(
(t) => {
n._destroyed || t.showCoordinates(n);
},
(t) => console.warn("SLATE: the readout could not load", t)
);
}
let wi = null, Gf = null;
const $s = () => Gf ?? (Gf = import("./canvas-effects-B_inN3cu.mjs").then((n) => wi = n));
let vi = null, zf = null;
const Us = () => zf ?? (zf = import("./canvas-pathEffects-B63-VNWJ.mjs").then((n) => vi = n)), Ys = Er + rf / 2 + 4, Bf = (n) => {
const t = n?.options, e = t?.sbPart;
return t?.sbRole === "backdrop" || e?.section === "page" && (e.slot === "backdrop" || e.slot === "glow");
}, Ff = ["canMove", "canResize", "canRotate", "canDuplicate", "canConnect", "canEditText"];
function Hf(n) {
return { left: n.left, top: n.top, right: n.right, bottom: n.bottom, width: n.right - n.left, height: n.bottom - n.top };
}
const cn = class cn {
constructor(t, e = {}) {
if (this._undoListenersWaiting = /* @__PURE__ */ new Map(), this._lineTool = null, this.selectedNodes = [], this.groupResizeRotate = null, this._entered = null, this._coordinateIntervalId = null, this._lastPointerDown = null, this._windowPointerDownHandler = null, this._othersChange = 0, this._undoPointers = /* @__PURE__ */ new Set(), this._undoGestureHandlers = [], this._destroyed = !1, this._applyingRemote = 0, this._onlyHere = 0, this._held = /* @__PURE__ */ new Set(), this._loadsInFlight = /* @__PURE__ */ new Set(), this._hadGroupSelection = !1, this._emitDeferred = !1, this._emitQueue = [], this._birdsEyeTimeoutId = null, this._coordDisplayTimeoutId = null, this._nodeNotifyTimeoutId = null, this._liveRegion = null, this._announcementsHeld = 0, this._resizeObserver = null, this._dragPolicies = [], this._selectionListeners = [], this._selectionNoticeQueued = !1, this._selectedLine = null, this._frameGestures = /* @__PURE__ */ new Set(), this._frameMovingSent = !1, this._frameQueued = !1, this._frameLastKey = "", this._frameViewTimer = null, this._frameSettleTimer = null, this._frameRecheck = null, this._policyAuthority = 0, this._governedDragNode = null, this._arrowKeys = null, this._coordReadout = null, this._viewSizeW = 0, this._viewSizeH = 0, this._decoRefreshQueued = !1, typeof t == "string") {
const i = document.querySelector(t);
if (!i)
throw new Error(`Element with selector "${t}" not found`);
this.element = i;
} else
this.element = t;
if (typeof window < "u") {
const i = window;
i.__slateboxInstances = i.__slateboxInstances || [], i.__slateboxInstances.push(this);
}
this.options = {
name: "Untitled Slate",
description: "",
followMe: !0,
mindMapMode: !1,
autoResizeNodesBasedOnText: !0,
viewPort: {
originalWidth: 800,
originalHeight: 600,
showGrid: !1,
snapToObjects: !1,
showCoordinates: !0
},
containerStyle: {
backgroundColor: "#ffffff",
backgroundColorAsGradient: !1,
backgroundGradientType: "linear",
backgroundGradientColors: [],
backgroundGradientStrategy: "horizontal",
backgroundImage: void 0,
backgroundSize: "contain",
backgroundEffect: void 0,
prevBackgroundColor: "#ffffff"
},
defaultLineColor: "#000000",
layoutType: "manual",
disableAutoLayoutOfManuallyPositionedNodes: !1,
huddleType: "none",
huddleEnabled: !1,
tags: [],
templateMarkdown: "",
templatePrompt: "",
isTemplate: !1,
ai: {},
panZoom: {
enabled: !0,
panning: !0,
pinchZoom: !0,
wheelZoom: !1,
zoomFactor: 0.3,
zoomMin: 0.1,
zoomMax: 10
},
...e
}, this.init();
}
get enteredGroupId() {
return this._entered;
}
set enteredGroupId(t) {
t !== this._entered && (this._entered = t, this._connHoverOwner?.releaseConnHover(), this.scheduleSelectionFrame(), this.options.events?.onGroupEntered?.(t));
}
get filters() {
return {
availableFilters: Td(),
availableAnimations: pd()
};
}
init() {
this.canvas = Uo().addTo(this.element), this.canvas.node.setAttribute(ci, ah()), Lf(), this.canvas.node.setAttribute("role", this.options.enabled === !1 ? "img" : "group"), this.canvas.node.setAttribute("aria-label", this.options.name || "Diagram canvas"), this.canvas.node.setAttribute("tabindex", "0"), this._liveRegion = document.createElement("div"), this._liveRegion.setAttribute("aria-live", "polite"), this._liveRegion.setAttribute("aria-atomic", "true"), this._liveRegion.style.cssText = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;", this.element.appendChild(this._liveRegion), this.element.style.overflow = this.element.style.overflow || "hidden", getComputedStyle(this.element).position === "static" && (this.element.style.position = "relative");
const t = this.canvas.node;
t?.style && (t.style.width = "100%", t.style.height = "100%", t.style.display = "block"), t?.removeAttribute?.("width"), t?.removeAttribute?.("height"), t?.setAttribute?.("preserveAspectRatio", "xMidYMid slice");
const e = this.element.getBoundingClientRect();
this.options.viewPort = this.options.viewPort || {};
const i = this.options.viewPort.originalWidth || Math.round(e.width) || 800, s = this.options.viewPort.originalHeight || Math.round(e.height) || 600;
this.options.viewPort.originalWidth = i, this.options.viewPort.originalHeight = s;
const o = this.options.viewPort.left ?? 0, r = this.options.viewPort.top ?? 0;
this.canvas.viewbox(o, r, i, s), this._setupResizeObserver(), this.nodes = new Au(this), this.invoker = new Ou(this), this.applyContainerStyle(), this.setupSelectionHandling(), this.options.viewPort?.showCoordinates && this.setupCoordinateCallbacks(), this.setupFrameCallbacks(), this.panZoom = new Du(this, this.options.panZoom);
const a = Rh();
if (a && (this.birdsEye = new a.BirdsEye(this, this.options.birdsEye)), this.options.birdsEye?.enabled) {
const y = () => {
this._birdsEyeTimeoutId = setTimeout(() => {
this._destroyed || this.birdsEye.enable();
}, 200);
};
this.birdsEye ? y() : Oh().then((w) => {
this._destroyed || (this.birdsEye = new w.BirdsEye(this, this.options.birdsEye), y());
}).catch((w) => console.warn("SLATE: bird's-eye could not load", w));
}
const l = (y) => {
this.undoRedo = new y.UndoRedo(this, {
enabled: this.options.showUndoRedo !== !1
});
for (const [w, v] of this._undoListenersWaiting) v(this.undoRedo.subscribe?.(w) ?? (() => {
}));
this._undoListenersWaiting.clear(), this.options.showUndoRedo !== !1 && this.undoRedo.snap?.(!0);
}, c = Ph();
c ? l(c) : Ih().then((y) => {
this._destroyed || l(y);
}).catch((y) => console.warn("SLATE: the undo could not load", y)), this.setupUndoGestures(), this.multiSelection = new Gu(this, {
enabled: this.options.showMultiSelect !== !1
}), this.grid = new zu(this, {
enabled: this.options.viewPort?.showGrid || !1,
gridSize: this.options.viewPort?.gridSize || 20,
snapToGrid: this.options.viewPort?.snapToGrid || !1
}), this.options.viewPort?.showGrid && this.grid.show();
const h = (y) => {
this.keyboard = new y.Keyboard(this), this.options.enabled !== !1 && this.keyboard.bindGlobal();
}, d = Bh();
d ? h(d) : Fh().then((y) => {
!this._destroyed && !this.keyboard && h(y);
}).catch((y) => console.warn("SLATE: the keyboard could not load", y));
const u = (y) => {
this.mediaInput = new y.MediaInput(this), this.options.enabled !== !1 && this.mediaInput.enable();
}, f = Lh();
f ? u(f) : this.options.enabled !== !1 && Dh().then((y) => {
!this._destroyed && !this.mediaInput && u(y);
}).catch((y) => console.warn("SLATE: the paste could not load", y));
const p = (y) => {
this.contextMenu = new y.ContextMenu(this), this.options.enabled !== !1 && this.contextMenu.enable();
}, m = Gh();
m ? p(m) : this.options.enabled !== !1 && zh().then((y) => {
!this._destroyed && !this.contextMenu && p(y);
}).catch((y) => console.warn("SLATE: the menu could not load", y)), this.collab = new Vi(this), this.zoomSlider = new bf(this, {
enabled: this.options.showZoom || !1
});
const g = (y) => {
this.presentation = new y.Presentation(this);
}, b = Hh();
b ? g(b) : $h().then((y) => {
!this._destroyed && !this.presentation && g(y);
}).catch((y) => console.warn("SLATE: Present could not load", y)), this.camera = new Pf(this), this.viewCull = uh(this), this.makeResponsive(), this.options.viewPort?.showCoordinates && (this._coordDisplayTimeoutId = setTimeout(() => {
this._destroyed || this.addCoordinateDisplay();
}, 150));
}
destroy() {
try {
this._lineTool?.cancel();
} catch {
}
if (this._destroyed = !0, this._dragPolicies = [], this._governedDragNode = null, this._frameViewTimer && clearTimeout(this._frameViewTimer), this._frameSettleTimer && clearTimeout(this._frameSettleTimer), this._frameRecheck !== null && typeof cancelAnimationFrame < "u" && cancelAnimationFrame(this._frameRecheck), this._selectedLine = null, this._resizeObserver && (this._resizeObserver.disconnect(), this._resizeObserver = null), typeof window < "u") {
const e = window;
Array.isArray(e.__slateboxInstances) && (e.__slateboxInstances = e.__slateboxInstances.filter(
(i) => i !== this
));
}
this._birdsEyeTimeoutId !== null && (clearTimeout(this._birdsEyeTimeoutId), this._birdsEyeTimeoutId = null), this._coordDisplayTimeoutId !== null && (clearTimeout(this._coordDisplayTimeoutId), this._coordDisplayTimeoutId = null), this._nodeNotifyTimeoutId !== null && (clearTimeout(this._nodeNotifyTimeoutId), this._nodeNotifyTimeoutId = null), this._coordinateIntervalId !== null && (clearInterval(this._coordinateIntervalId), this._coordinateIntervalId = null);
const t = this.element.querySelector("#slate-coordinates");
t && t.remove(), this.canvas.off("click"), this._windowPointerDownHandler && (window.removeEventListener("pointerdown", this._windowPointerDownHandler, !0), this._windowPointerDownHandler = null), this._lastPointerDown = null, this.panZoom && this.panZoom.destroy(), this.birdsEye && this.birdsEye.disable(), this.zoomSlider && this.zoomSlider.destroy(), this.keyboard && this.keyboard.unbindGlobal(), this.mediaInput && this.mediaInput.destroy(), this.contextMenu && this.contextMenu.disable(), this.multiSelection && this.multiSelection.disable();
for (const [e, i, s] of this._undoGestureHandlers) s.removeEventListener(e, i, !0);
this._undoGestureHandlers = [], this._undoPointers.clear(), this.undoRedo && this.undoRedo.clear(), this.collab && this.collab.disconnect(), this.camera?.destroy(), this.viewCull?.destroy(), this.presentation && this.presentation.stop(), this.grid && this.grid.hide(), this.nodes && this.nodes.clear(), this.selectedNodes = [], this._hadGroupSelection = !1, this.canvas && this.canvas.remove(), this._liveRegion && (this._liveRegion.remove(), this._liveRegion = null);
}
claimArrowKeys(t) {
this._arrowKeys = typeof t == "function" ? t : null;
}
arrowKeysClaim() {
return this._arrowKeys;
}
announce(t) {
this._announcementsHeld > 0 || this._liveRegion && (this._liveRegion.textContent = "", setTimeout(() => {
this._liveRegion && (this._liveRegion.textContent = t);
}, 50));
}
withoutAnnouncements(t) {
this._announcementsHeld++;
try {
return t();
} finally {
this._announcementsHeld--;
}
}
emitSlateChange(t, e = {}) {
if (this._applyingRemote > 0 || this._onlyHere > 0 || this._destroyed) return;
const i = this.options.events?.onSlateChanged;
if (!i) return;
const s = { type: t, data: e };
if (this.options.instance && (s.instanceId = this.options.instance), this._emitDeferred) {
this._emitQueue.push(s);
return;
}
this.collab?.noteHostChange?.(t);
let o = [];
try {
o = this.collab?.getCollabUsers?.() ?? [];
} catch {
}
try {
i(s, o)?.catch?.(
(a) => console.warn("SLATE_EVENTS_DEBUG: onSlateChanged threw", a)
);
} catch (r) {
console.warn("SLATE_EVENTS_DEBUG: onSlateChanged threw", r);
}
}
broadcast(t, e = {}) {
if (!(this._applyingRemote > 0 || this._onlyHere > 0 || this._destroyed)) {
if (this._dragPolicies.length) {
if (this._policyAuthority > 0) return;
this.offerGovernedLine(t, e);
const i = this.screenGovernedPackage(t, e);
if (i === null) return;
i !== void 0 && (e = i);
}
typeof this.collab?.send == "function" ? this.collab.send({ type: t, data: e }) : this.emitSlateChange(t, e), this.recordUndoFor(t);
}
}
onlyHere(t) {
this._onlyHere++;
try {
return t();
} finally {
this._onlyHere--;
}
}
sendHeld(t) {
if (this._destroyed || !t.length) return;
const e = t.filter((s) => {
const o = s.data?.id;
return (s.type === "onNodeAdded" || s.type === "onNodeDeleted") && typeof o == "string" && this.collab?.tellRoomOfTrade?.(o) === !0;
});
for (const s of e) this.emitSlateChange(s.type, s.data);
const i = t.filter((s) => !e.includes(s));
if (i.length)
if (typeof this.collab?.send == "function")
this.collab.send(i);
else
for (const s of i) this.emitSlateChange(s.type, s.data);
}
settleTrades(t, e) {
this._destroyed || this.collab?.settleTrades?.(t, e);
}
tradesThrough() {
return this.collab?.tradesSettledThrough?.() ?? 0;
}
holdTrade(t, e) {
this._destroyed || !e || typeof e.then != "function" || this.collab?.holdTrade?.(t, e);
}
keepTrade(t) {
this._destroyed || this.collab?.keepTrade?.(t);
}
holdUntil(t) {
const e = t.then(
() => {
},
() => {
}
);
this._held.add(e), e.then(() => this._held.delete(e));
}
hasHeldChanges() {
return this._held.size > 0;
}
async whenHeldSettled() {
for (; this._held.size; ) await Promise.all([...this._held]);
}
recordUndoFor(t) {
this._othersChange > 0 || this.undoRedo && !cn.NON_UNDOABLE.has(t) && (t === "onNodeDeleted" && typeof this.undoRedo.snapAfterGesture == "function" ? this.undoRedo.snapAfterGesture() : t === "onNodeTextChanged" && this.undoRedo.inGesture?.() ? this.undoRedo.forceSnapshot?.() : this.undoRedo.snap?.());
}
setupUndoGestures() {
if (typeof window > "u" || !this.element) return;
const t = (a) => {
if (a !== void 0) {
if (!this._undoPointers.delete(a) || this._undoPointers.size) return;
} else {
if (!this._undoPointers.size) return;
this._undoPointers.clear();
}
this.undoRedo?.endGesture?.();
}, e = (a) => {
const l = a.target;
!l || !this.element?.contains(l) || this._undoPointers.has(a.pointerId) || (this._undoPointers.size || this.undoRedo?.beginGesture?.(), this._undoPointers.add(a.pointerId));
}, i = (a) => t(a.pointerId), r = [
["pointerdown", e, window],
["pointerup", i, window],
["pointercancel", i, window],
["blur", () => t(), window],
["visibilitychange", () => {
document.visibilityState === "hidden" && t();
}, document]
];
for (const [a, l, c] of r) c.addEventListener(a, l, !0);
this._undoGestureHandlers = r;
}
undo() {
return this._destroyed || this.isReadOnly?.() ? !1 : this.undoRedo?.undo?.() ?? !1;
}
redo() {
return this._destroyed || this.isReadOnly?.() ? !1 : this.undoRedo?.redo?.() ?? !1;
}
canUndo() {
return !!this.undoRedo?.canUndo?.();
}
canRedo() {
return !!this.undoRedo?.canRedo?.();
}
undoRedoState() {
return this.undoRedo?.state?.() ?? { canUndo: !1, canRedo: !1, undoLabel: null, redoLabel: null };
}
onUndoRedo(t) {
if (!this.undoRedo) {
let e = null;
const i = (s) => {
e = s;
};
return this._undoListenersWaiting.set(t, i), () => {
this._undoListenersWaiting.delete(t), e?.();
};
}
return this.undoRedo.subscribe?.(t) ?? (() => {
});
}
recordHostStep(t) {
this._destroyed || this.undoRedo?.recordHostStep?.(t);
}
async othersChange(t) {
const e = this.undoRedo?.beforeRemote?.() ?? null;
this._othersChange++;
let i;
try {
i = await t();
} finally {
this._othersChange--, this.undoRedo?.absorbRemote?.(e);
}
return i;
}
async ownStep(t) {
this.undoRedo?.flushPending?.(), this._othersChange++;
let e;
try {
e = await t();
} finally {
this._othersChange--, this.undoRedo?.snap?.();
}
return e;
}
drawingOthersChange() {
return this._othersChange > 0;
}
deferEmits() {
this._emitDeferred = !0;
}
flushEmits() {
this._emitDeferred = !1;
const t = this._emitQueue.splice(0);
for (const e of t)
this.emitSlateChange(e.type, e.data);
}
applyContainerStyle() {
const t = this.options.containerStyle;
if (!t || !this.element) return;
const e = Cd(_f(t), t.backgroundGrain, () => this.applyContainerStyle()), i = this.element;
i.style.backgroundImage = e.image, i.style.backgroundSize = e.size, i.style.backgroundRepeat = e.repeat, i.style.backgroundPosition = e.position, t.backgroundColor && (i.style.backgroundColor = t.backgroundColor), Sd(this.canvas, t.backgroundGlows);
}
isReadOnly() {
return !!this.options.events?.isReadOnly?.() || this.collab?.isReadOnlyRole?.() === !0;
}
isCommentOnly() {
return !!this.options.events?.isCommentOnly?.();
}
canRemoveComments() {
return !!this.options.events?.canRemoveComments?.();
}
beginRemoteApply() {
this._applyingRemote++;
}
endRemoteApply() {
this._applyingRemote > 0 && this._applyingRemote--;
}
isLoading() {
return this._loadsInFlight.size > 0;
}
holdUntilLoaded(t) {
const e = t.then(
() => {
},
() => {
}
);
return this._loadsInFlight.add(e), e.then(() => this._loadsInFlight.delete(e)), t;
}
whenBuilt() {
const t = [
...this._loadsInFlight,
...this.nodes?.building?.() ?? []
];
if (t.length === 0) return null;
let e;
const i = new Promise((o) => {
e = setTimeout(() => {
t.forEach((r) => this._loadsInFlight.delete(r)), this.nodes?.stopWaitingFor?.(t), o();
}, 5e3);
}), s = Promise.allSettled(t).then(() => clearTimeout(e));
return Promise.race([s, i]);
}
setupFrameCallbacks() {
this.options.panZoom || (this.options.panZoom = {});
const t = this.options.panZoom, e = t.onPan, i = t.onZoom;
t.onPan = (s) => {
this.frameViewChanged(), e?.(s);
}, t.onZoom = (s) => {
this.frameViewChanged(), i?.(s);
};
}
setupCoordinateCallbacks() {
const t = this.options.panZoom?.onPan, e = this.options.panZoom?.onZoom;
this.options.panZoom || (this.options.panZoom = {}), this.options.panZoom.onPan = (s) => {
this.updateCoordinateDisplay(), t && t(s);
}, this.options.panZoom.onZoom = (s) => {
this.updateCoordinateDisplay(), e && e(s);
};
const i = this.options.panZoom.onPanEnd;
this.options.panZoom.onPanEnd = (s) => {
i && i(s);
try {
const o = this.getPan();
this.broadcast("onCanvasMove", {
left: o.x,
top: o.y,
relative: { x: o.x, y: o.y },
orient: this.getOrientation()
});
} catch {
}
};
}
addCoordinateDisplay() {
this.options.showCoordinates && Df(this);
}
updateCoordinateDisplay() {
this._coordReadout?.();
}
makeResponsive() {
}
addNode(t = {}) {
const e = this.nodes.add(t);
return this._nodeNotifyTimeoutId = setTimeout(() => {
this._destroyed || this.notifyNodeChanged(), e.announcedByCreator || this.announce(`Node added: ${e.options.text || "(unnamed)"}`);
}, 100), this.broadcast("onNodeAdded", {
id: e.id,
nodeOptions: pt(e.options)
}), e;
}
removeNode(t) {
const e = this.nodes.one(t);
if (e && !this.capabilitiesOf(e).canDelete) return !1;
const i = e?.options?.text || "(unnamed)", s = !!e?.options?.isComment;
if (e && this.selectedNodes.some((r) => r.id === t)) {
try {
e.resizeRotate?.disable();
} catch {
}
this.selectedNodes = this.selectedNodes.filter((r) => r.id !== t), this.selectionChanged();
}
const o = this.nodes.remove(t);
return this.notifyNodeChanged(), this.announce(`Node removed: ${i}`), o && this.broadcast("onNodeDeleted", { id: t, isComment: s }), o;
}
notifyNodeChanged(t) {
this.birdsEye?.isEnabled() && this.birdsEye.scheduleRefresh();
}
getNode(t) {
return this.nodes.one(t);
}
getAllNodes() {
return this.nodes.allNodes;
}
keepLinesUnderNotes() {
const t = this.canvas?.node, e = this.linesContainer?.node;
if (!t || !e || this._destroyed) return;
const i = this.nodes?.allNodes ?? [], s = /* @__PURE__ */ new Set();
for (const r of i)
for (const a of r.relationships?.getAssociations?.() ?? [])
a?.parentId && s.add(a.parentId), a?.childId && s.add(a.childId);
const o = [];
for (const r of i) {
const a = r.svgGroup?.node;
if (!a) continue;
const l = r.options;
o.push({
element: a,
x: l.x ?? 0,
y: l.y ?? 0,
width: l.width ?? 0,
height: l.height ?? 0,
groupId: l.groupId || void 0,
linked: s.has(l.id)
});
}
try {
Mf(t, e, o);
} catch {
}
}
holdsNotes(t) {
const e = t?.options;
if (!e) return !1;
const i = { x: e.x ?? 0, y: e.y ?? 0, width: e.width ?? 0, height: e.height ?? 0 };
for (const s of this.nodes?.allNodes ?? []) {
if (s === t) continue;
const o = s.options;
if (Or(i, { x: o.x ?? 0, y: o.y ?? 0, width: o.width ?? 0, height: o.height ?? 0 })) return !0;
}
return !1;
}
keepFramesBehind({ persist: t = !1, list: e = !0 } = {}) {
if (this._destroyed) return !1;
const i = this.nodes?.allNodes ?? [];
if (i.length < 2) return !1;
const s = (r) => {
const a = r.options;
return { node: r, x: a.x ?? 0, y: a.y ?? 0, width: a.width ?? 0, height: a.height ?? 0 };
};
let o = !1;
try {
if (e) {
const a = i.map(s), l = Pr(a);
if (l !== a) {
const c = l.map((d) => d.node.options.id);
this.nodes.setOrder?.(c), o = !0;
const h = l.find((d, u) => d !== a[u]);
t && h && this.broadcast("onNodeToBack", { id: h.node.options.id, order: c });
}
}
const r = this.canvas?.node;
if (r) {
const a = [];
for (const l of i) {
const c = l.svgGroup?.node;
c && a.push({ element: c, ...s(l) });
}
Ef(r, a) && (o = !0);
}
} catch {
return o;
}
return o && this.keepLinesUnderNotes(), o;
}
getViewport() {
return this.canvas;
}
getViewportAsync() {
return Promise.resolve(this.canvas);
}
enablePanZoom() {
this.panZoom.enable();
}
disablePanZoom() {
this.panZoom.disable();
}
enablePan() {
this.panZoom.enablePan();
}
disablePan() {
this.panZoom.disablePan();
}
enableZoom() {
this.panZoom.enableZoom();
}
disableZoom() {
this.panZoom.disableZoom();
}
pan(t) {
this.panZoom.pan(t), this.frameViewChanged();
}
panBy(t) {
this.panZoom.panBy(t), this.frameViewChanged();
}
zoom(t) {
this.panZoom.zoom(t), this.frameViewChanged(), this.announce(`Zoom: ${Math.round(t * 100)}%`), this.broadcast("onZoom", { zoomLevel: t });
}
zoomBy(t) {
this.panZoom.zoomBy(t), this.frameViewChanged();
}
zoomIn() {
this.panZoom.zoomIn();
}
zoomOut() {
this.panZoom.zoomOut();
}
zoomAtPoint(t, e) {
this.panZoom.zoomAtPoint(t, e);
}
resetPanZoom() {
this.panZoom.reset();
}
resetZoom() {
this.panZoom.resetZoom();
}
resetPan() {
this.panZoom.resetPan();
}
fitToContent() {
this.panZoom.fit();
}
fitToWidth(t, e = 16, i = 1) {
this.panZoom.fitWidth(t, e, i);
}
centerContent() {
this.panZoom.center();
}
getZoom() {
return this.panZoom.getZoom();
}
getPan() {
return this.panZoom.getPan();
}
resizePanZoom() {
this.panZoom.resize(), this._syncViewBoxToElement();
}
_setupResizeObserver() {
typeof ResizeObserver > "u" || (this._resizeObserver = new ResizeObserver(() => this._syncViewBoxToElement()), this._resizeObserver.observe(this.element));
}
_syncViewBoxToElement() {
if (this._destroyed || !this.element?.getBoundingClientRect) return;
const t = this.element.getBoundingClientRect(), e = Math.max(1, Math.round(t.width)), i = Math.max(1, Math.round(t.height));
if (e === this._viewSizeW && i === this._viewSizeH) return;
const s = this.canvas.viewbox();
if (!s || ![s.x, s.y, s.width, s.height].every(Number.isFinite)) return;
const o = s.width / (this._viewSizeW || e);
this._viewSizeW = e, this._viewSizeH = i;
const r = s.x + s.width / 2, a = s.y + s.height / 2, l = e * o, c = i * o;
this.canvas.viewbox(r - l / 2, a - c / 2, l, c), this.options.viewPort = this.options.viewPort || {}, this.options.viewPort.originalWidth = e, this.options.viewPort.originalHeight = i, this.frameViewChanged();
}
getOrientation() {
const t = this.nodes?.allNodes ?? [], e = this.options.viewPort || {};
let i = e.width ?? e.originalWidth ?? 800, s = e.height ?? e.originalHeight ?? 600, o = 0, r = 0, a = "landscape";
if (t.length > 0) {
let c = 1 / 0, h = 1 / 0, d = -1 / 0, u = -1 / 0;
t.forEach((p) => {
const m = p.options.x ?? 0, g = p.options.y ?? 0, b = p.options.width ?? 0, y = p.options.height ?? 0;
c = Math.min(c, m - 10), h = Math.min(h, g - 10), d = Math.max(d, m + b + 10), u = Math.max(u, g + y + 10);
});
const f = this.boardChromes instanceof Set ? Array.from(this.boardChromes) : [];
for (const p of f) {
if (p.draft) continue;
let m = null;
try {
m = p.plainBox();
} catch {
m = null;
}
!m || ![m.x, m.y, m.width, m.height].every(Number.isFinite) || (c = Math.min(c, m.x - 10), h = Math.min(h, m.y - 10), d = Math.max(d, m.x + m.width + 10), u = Math.max(u, m.y + m.height + 10));
}
o = Math.abs(c), r = Math.abs(h), i = d - c, s = u - h, s > i && (a = "portrait");
}
return { orientation: a, width: i, height: s, left: o, top: r };
}
setupSelectionHandling() {
const t = (e) => {
const i = e.target, s = document.activeElement;
if (i && this.element?.contains(i) && s && s !== document.body && !this.element.contains(s)) s.blur?.();
else if (i && s && s instanceof SVGElement && s !== this.canvas?.node && this.element?.contains(s)) {
const o = i.closest?.("[data-node-id]");
o && !o.contains(s) && s.blur?.();
}
e.pointerType === "touch" && e.isPrimary && i === this.canvas.node && this.selectedNodes.length === 1 && this.selectedNodes[0].beginNearbyTouchConnection(e) || (this._lastPointerDown = {
x: e.clientX,
y: e.clientY,
onCanvas: !!i && (i === this.canvas.node || i.tagName?.toLowerCase() === "svg"),
time: Date.now()
});
};
window.addEventListener("pointerdown", t, !0), this._windowPointerDownHandler = t, this.canvas.on("click", (e) => {
const i = e.target === this.canvas.node || e.target && e.target.tagName === "svg";
if (Date.now() - (this._rubberBandSelectedAt || 0) < 400) {
this._rubberBandSelectedAt = 0;
return;
}
const o = this._lastPointerDown, r = !!o && (!o.onCanvas || Math.hypot(
(e.clientX ?? 0) - o.x,
(e.clientY ?? 0) - o.y
) > 6);
i && r || i && (this.enteredGroupId = null, this.clearSelection(), this.clearLineCog(), this.options.events?.onCanvasClicked?.(e));
}), this.canvas.on("dblclick", (e) => {
if ((e.target === this.canvas.node || e.target && e.target.tagName === "svg") && !this.isReadOnly?.())
try {
const s = this.canvas.point(e.clientX, e.clientY), o = 120, r = 70, a = this.addNode({
x: Math.round(s.x - o / 2),
y: Math.round(s.y - r / 2),
width: o,
height: r,
text: ""
});
this.selectNodes?.([a]);
} catch {
}
});
}
selectNodes(t, e = !1) {
if (this.clearLineCog(), t.some((s) => s?.isRemoved) && (t = t.filter((s) => !s.isRemoved), t.length === 0 && e))
return;
if (this._dragPolicies.length) {
const s = this.screenSelection(t, e);
t = s.nodes, e = s.addToSelection;
}
if (t.length === 1) {
const s = this.getGroupIdOf(t[0]);
if (this.enteredGroupId && s !== this.enteredGroupId && (this.enteredGroupId = null), s && s !== this.enteredGroupId) {
const o = this.getGroupMembers(s);
o.length > 1 && (t = o);
}
}
e || this.clearSelection(), t.forEach((s) => {
this.selectedNodes.includes(s) || (this.selectedNodes.push(s), s.onSelected());
}), this.updateSelectionResizeRotate(), this.selectionChanged();
const i = this.selectedNodes.length;
i === 0 ? this.announce("No nodes selected") : i === 1 ? this.announce(`Node selected: ${this.selectedNodes[0].options.text || "(unnamed)"}`) : this.announce(`${i} nodes selected`), i > 1 && (this._hadGroupSelection = !0, this.options.events?.onGroupSelection?.(this.selectedNodes.slice()));
}
queueSelectionDecorationRefresh() {
if (this._decoRefreshQueued) return;
this._decoRefreshQueued = !0;
const t = () => {
this._decoRefreshQueued = !1, this.updateSelectionResizeRotate();
};
typeof requestAnimationFrame < "u" ? requestAnimationFrame(t) : t();
}
updateSelectionResizeRotate() {
if (this.nodes.allNodes.forEach((t) => {
t.resizeRotate?.isEnabled?.() && t.resizeRotate.disable(), t.isConnectionHandlesEnabled?.() && t.disableConnectionHandles(), t.hideNodeCog?.();
}), this.disableGroupResizeRotate(), this.selectedNodes.length !== 0 && !this.isReadOnly())
if (this.selectedNodes.length === 1) {
const t = this.selectedNodes[0];
t.resizeRotate?.enable?.(), t.enableConnectionHandles?.(), t.showNodeCog?.();
} else
this.createGroupResizeRotate();
}
enableNodeResizeRotate(t) {
this.selectedNodes.includes(t) || this.selectNodes([t], !1);
}
disableNodeResizeRotate(t) {
t.resizeRotate?.isEnabled?.() && t.resizeRotate?.disable?.(), t.isConnectionHandlesEnabled() && t.disableConnectionHandles();
}
disableGroupResizeRotate() {
this.selectedNodes.forEach((t) => {
t.disableResizeRotate();
}), this.groupResizeRotate && (this.groupResizeRotate.remove(), this.groupResizeRotate = null);
}
createGroupResizeRotate() {
this.groupResizeRotate && this.groupResizeRotate.remove();
const t = this.calculateGroupBoundingBox();
if (![t.x, t.y, t.width, t.height].every(
Number.isFinite
) || t.width <= 0 || t.height <= 0)
return;
this.groupResizeRotate = this.canvas.group(), this.groupResizeRotate.rect(t.width, t.height).move(t.x, t.y).fill("transparent").stroke({ color: "#4a90e2", width: 2, dasharray: "5,5" }).attr("pointer-events", "none"), this.selectedNodes.some((i) => !this.mayMove(i) || this.capabilitiesOf(i).canRotate === !1) || cf(this, this.groupResizeRotate, t);
}
calculateGroupBoundingBox() {
if (this.selectedNodes.length === 0)
return { x: 0, y: 0, width: 100, height: 100 };
let t = 1 / 0, e = 1 / 0, i = -1 / 0, s = -1 / 0;
return this.selectedNodes.forEach((o) => {
const r = this.rotatedBounds(o);
t = Math.min(t, r.minX), e = Math.min(e, r.minY), i = Math.max(i, r.maxX), s = Math.max(s, r.maxY);
}), {
x: t,
y: e,
width: i - t,
height: s - e
};
}
selectNode(t) {
this.selectNodes([t], !1);
}
onSelectionChange(t) {
return this._selectionListeners.push(t), () => {
this._selectionListeners = this._selectionListeners.filter((e) => e !== t);
};
}
selectionChanged() {
this.scheduleSelectionFrame(), !(this._selectionNoticeQueued || this._selectionListeners.length === 0) && (this._selectionNoticeQueued = !0, queueMicrotask(() => {
if (this._selectionNoticeQueued = !1, this._destroyed) return;
const t = this.selectedNodes.slice();
for (const e of this._selectionListeners.slice())
try {
e(t);
} catch (i) {
console.warn("SELECTION: listener threw", i);
}
}));
}
deleteSelection() {
const t = this.getSelectedNodes().slice();
if (!(!t.length || this.isReadOnly() || this.isCommentOnly())) {
for (const e of t)
this.mayDelete(e) && (e.options?.isComment && !this.canRemoveComments() || this.removeNode(e.id));
this.clearSelection();
}
}
duplicateSelection() {
const t = this.getSelectedNodes().filter((e) => this.capabilitiesOf(e).canDuplicate !== !1);
!t.length || this.isReadOnly() || this.isCommentOnly() || this.contextMenu?.duplicate?.(t);
}
hostDrawsToolbar() {
return this.options.contextToolbar === "host";
}
getSelectionFrame() {
const t = this._frameGestures.size > 0 || this._frameViewTimer !== null, e = this.selectedNodes.filter((s) => !s.isRemoved);
if (e.length) {
const s = this.screenRectOfNodes(e);
return {
kind: e.length === 1 ? "node" : "nodes",
ids: e.map((o) => o.id),
rect: s,
topClearance: s ? this.measureTopClearance(e, s) : 0,
moving: t
};
}
const i = this._selectedLine;
if (i) {
let s = null;
try {
const o = i.connectable?.connector?.node;
o?.isConnected && (s = Hf(o.getBoundingClientRect()));
} catch {
s = null;
}
if (s)
return {
kind: "line",
avoid: [i.node, this.getNode?.(i.childId)].filter(Boolean).map((a) => this.screenRectOfNodes([a])).filter((a) => !!a),
ids: [i.associationId],
rect: s,
topClearance: 10,
moving: t,
line: { nodeId: i.node.id, associationId: i.associationId, childId: i.childId }
};
}
return { kind: "none", ids: [], rect: null, topClearance: 0, moving: !1 };
}
getSelectedLine() {
const t = this._selectedLine;
if (!t) return null;
const e = t.node.relationships, i = e?.associations?.find((s) => s.id === t.associationId) ?? e?.getAssociation?.(t.childId) ?? null;
return !i || t.node.isRemoved ? null : { node: t.node, association: i };
}
removeSelectedLine() {
const t = this._selectedLine;
if (!t || this.isReadOnly()) return !1;
const i = t.node.relationships?.removeAssociation?.(t.associationId);
return this.clearLineCog(), i !== !1;
}
selectLine(t, e) {
return !!this.nodes.one(t)?.connector?.selectConnection?.(e);
}
lineEndAnchor(t, e, i) {
return this.nodes.one(t)?.connector?.currentAnchor?.(e, i) ?? null;
}
lineEndState(t, e, i) {
return this.nodes.one(t)?.connector?.endState?.(e, i) ?? null;
}
setLineEnd(t, e, i, s) {
return this.isReadOnly() || this.isCommentOnly() ? !1 : !!this.nodes.one(t)?.connector?.setEnd?.(e, i, s);
}
startLineFrom(t) {
const e = typeof t == "string" ? this.nodes.one(t) : t, i = kh();
return i ? i.startLineTool(this, e) : Nh().then((s) => s.startLineTool(this, e));
}
cancelLineTool() {
this._lineTool?.cancel();
}
isDrawingLine() {
return !!this._lineTool;
}
setSelectedLine(t, e, i, s) {
this.selectedNodes.length && this.clearSelection(), this._selectedLine = { node: t, associationId: e, childId: i, connectable: s }, this.scheduleSelectionFrame();
}
frameGestureStart(t) {
this._frameGestures.has(t) || (this._frameGestures.add(t), this._frameSettleTimer && (clearTimeout(this._frameSettleTimer), this._frameSettleTimer = null), this.sendMovingFrame());
}
frameGestureEnd(t) {
this._frameGestures.delete(t) && (this.keepLinesUnderNotes(), this.settleFrameSoon());
}
frameViewChanged() {
if (!this._destroyed) {
af(this.element);
for (const t of [...this.selectedNodes, this._connHoverOwner]) t?.updateConnectionHandlePositions();
this._frameViewTimer && clearTimeout(this._frameViewTimer), this._frameViewTimer = setTimeout(() => {
this._frameViewTimer = null, this.settleFrameSoon();
}, 180), this.sendMovingFrame();
}
}
nodeGeometryChanged(t) {
if (this._frameGestures.size || this._frameViewTimer) return;
this.isLoading() || this.keepLinesUnderNotes();
const e = this._selectedLine;
(this.selectedNodes.includes(t) || e && (e.node === t || e.childId === t.id)) && this.scheduleSelectionFrame();
}
sendMovingFrame() {
if (this._frameMovingSent || this._destroyed) return;
const t = this.getSelectionFrame();
t.kind !== "none" && (this._frameMovingSent = !0, this.emitSelectionFrame({ ...t, moving: !0 }));
}
settleFrameSoon() {
this._frameSettleTimer && clearTimeout(this._frameSettleTimer), this._frameSettleTimer = setTimeout(() => {
this._frameSettleTimer = null, !(this._destroyed || this._frameGestures.size || this._frameViewTimer) && (this._frameMovingSent && (this._frameLastKey = ""), this._frameMovingSent = !1, this.emitSelectionFrame(this.getSelectionFrame()));
}, 60);
}
scheduleSelectionFrame() {
this._frameQueued || this._destroyed || (this._frameQueued = !0, queueMicrotask(() => {
if (this._frameQueued = !1, this._destroyed) return;
const t = this._frameGestures.size || this._frameViewTimer || this._frameSettleTimer;
this.outlineEnteredGroup(!!t), !t && (this.emitSelectionFrame(this.getSelectionFrame()), typeof requestAnimationFrame < "u" && this._frameRecheck === null && (this._frameRecheck = requestAnimationFrame(() => {
this._frameRecheck = null, !(this._destroyed || this._frameGestures.size || this._frameViewTimer) && this.emitSelectionFrame(this.getSelectionFrame());
})));
}));
}
outlineEnteredGroup(t) {
this._groupOutline?.remove(), this._groupOutline = void 0;
const e = t ? [] : this.getGroupMembers(this._entered);
if (!e.length) return;
let i = 1 / 0, s = 1 / 0, o = -1 / 0, r = -1 / 0;
for (const a of e) {
const l = this.rotatedBounds(a);
i = Math.min(i, l.minX), s = Math.min(s, l.minY), o = Math.max(o, l.maxX), r = Math.max(r, l.maxY);
}
this._groupOutline = (this.markersContainer || this.canvas).rect(o - i + 12, r - s + 12).move(i - 6, s - 6).fill("none").stroke({ color: "#2d6cdf", width: 1.5, dasharray: "6 4" }).attr({ "vector-effect": "non-scaling-stroke", "pointer-events": "none", class: "sb-entered-group" });
}
emitSelectionFrame(t) {
const e = t.rect, i = [
t.kind,
t.ids.join(","),
t.moving,
e ? [e.left, e.top, e.width, e.height].map((s) => Math.round(s)).join(",") : "-",
Math.round(t.topClearance)
].join("|");
if (i !== this._frameLastKey) {
this._frameLastKey = i;
try {
this.options.events?.onSelectionFrame?.(t);
} catch (s) {
console.warn("SELECTION: listener threw", s);
}
}
}
screenRectOfNodes(t) {
let e = 1 / 0, i = 1 / 0, s = -1 / 0, o = -1 / 0;
for (const r of t) {
const a = this.rotatedBounds(r);
for (const [l, c] of [
[a.minX, a.minY],
[a.maxX, a.minY],
[a.maxX, a.maxY],
[a.minX, a.maxY]
]) {
const h = this.worldToClient({ x: l, y: c });
e = Math.min(e, h.x), i = Math.min(i, h.y), s = Math.max(s, h.x), o = Math.max(o, h.y);
}
}
return [e, i, s, o].every(Number.isFinite) ? { left: e, top: i, right: s, bottom: o, width: s - e, height: o - i } : null;
}
measureTopClearance(t, e) {
const i = this.getZoom?.() || 1;
let s = 1 / 0;
const o = (r) => {
if (!r || !r.isConnected) return;
const a = r.getBoundingClientRect();
a.width > 0 && a.height > 0 && (a.right < e.left - Ys || a.left > e.right + Ys || a.top < e.top - 120 * Math.max(1, i) || a.top > e.bottom || (s = Math.min(s, a.top)));
};
if (t.length === 1) {
const r = t[0];
o(r.connectionHandles?.top?.node), this.element?.querySelectorAll?.(".svg_select_handle_rot").forEach((a) => o(a));
} else if (this.groupResizeRotate)
try {
this.groupResizeRotate.node.querySelectorAll("circle").forEach((r) => o(r));
} catch {
}
return Number.isFinite(s) && s < e.top ? Math.ceil(e.top - s) : t.length === 1 ? Math.ceil(35 * i + 9) : Er + of / 2 + 4;
}
deselectNode(t) {
this.selectedNodes.includes(t) && (this.selectedNodes = this.selectedNodes.filter((e) => e !== t), t.onDeselected(), this.putAwaySelectionUi(t), this.selectionChanged(), this.selectedNodes.length === 0 ? this.disableGroupResizeRotate() : this.updateSelectionResizeRotate());
}
putAwaySelectionUi(t) {
try {
t.resizeRotate?.isEnabled?.() && t.resizeRotate.disable(), t.isConnectionHandlesEnabled?.() && t.disableConnectionHandles(), t.hideNodeCog?.();
} catch {
}
}
clearLineCog() {
if (this._activeLineCog) {
try {
this._activeLineCog.remove();
} catch {
}
this._activeLineCog = void 0;
}
if (this._activeLineConnectable) {
try {
this._activeLineConnectable._handlesPinned = !1, this._activeLineConnectable._revealHandles?.(!1), this._activeLineConnectable.deselectConnector?.();
} catch {
}
this._activeLineConnectable = void 0;
}
this._selectedLine && (this._selectedLine = null, this.scheduleSelectionFrame());
}
clearSelection() {
this.selectedNodes.forEach((t) => {
t.onDeselected();
}), this.selectedNodes.length && this.selectionChanged(), this.selectedNodes = [], this.updateSelectionResizeRotate(), this._hadGroupSelection && (this._hadGroupSelection = !1, this.options.events?.onGroupSelection?.([]));
}
getSelectedNodes() {
return this.selectedNodes;
}
getSelectedNode() {
return this.selectedNodes.length > 0 ? this.selectedNodes[0] : null;
}
rotatedBounds(t) {
const e = t.options, i = e.x || 0, s = e.y || 0, o = e.width || 0, r = e.height || 0, a = e.rotate?.rotationAngle || 0;
if (!a) return { minX: i, minY: s, maxX: i + o, maxY: s + r };
const l = i + o / 2, c = s + r / 2, h = a * Math.PI / 180, d = Math.cos(h), u = Math.sin(h);
let f = 1 / 0, p = 1 / 0, m = -1 / 0, g = -1 / 0;
const b = [
[i, s],
[i + o, s],
[i + o, s + r],
[i, s + r]
];
for (const [y, w] of b) {
const v = y - l, x = w - c, S = l + v * d - x * u, E = c + v * u + x * d;
f = Math.min(f, S), p = Math.min(p, E), m = Math.max(m, S), g = Math.max(g, E);
}
return { minX: f, minY: p, maxX: m, maxY: g };
}
alignNodes(t, e) {
const i = this.freeNodes(e || this.getSelectedNodes()).filter((s) => this.mayMove(s));
!i || i.length < 2 || ["left", "right", "centerH", "top", "bottom", "middle"].includes(t) && this.moveToPositions(i, hf(t, i.map((s) => this.layoutBoxOf(s))));
}
distributeNodes(t, e) {
const i = this.freeNodes(e || this.getSelectedNodes()).filter((s) => this.mayMove(s));
!i || i.length < 3 || t !== "horizontal" && t !== "vertical" || this.moveToPositions(i, df(t, i.map((s) => this.layoutBoxOf(s))));
}
layoutBoxOf(t) {
const e = t.options;
return { id: t.id, x: e.x || 0, y: e.y || 0, width: e.width || 0, height: e.height || 0, rotationAngle: e.rotate?.rotationAngle || 0 };
}
moveToPositions(t, e) {
e.forEach((i, s) => t[s].position(i.x, i.y)), this.broadcast("onNodesMove", {
nodeOptions: t.map((i) => pt(i.options))
}), this.updateSelectionResizeRotate();
}
getGroupMembers(t) {
return t ? this.nodes.allNodes.filter(
(e) => e.options.groupId === t
) : [];
}
getGroupIdOf(t) {
return t?.options?.groupId || null;
}
isGrouped(t) {
return !!this.getGroupIdOf(t);
}
getEnteredGroupId() {
return this.enteredGroupId;
}
expandToGroups(t) {
const e = /* @__PURE__ */ new Map();
return t.forEach((i) => {
e.set(i.id, i);
const s = this.getGroupIdOf(i);
s && this.getGroupMembers(s).forEach((o) => e.set(o.id, o));
}), [...e.values()];
}
groupNodes(t) {
const e = this.freeNodes(t || this.getSelectedNodes()).slice();
if (e.length < 2) return null;
const i = "grp-" + od(8);
return e.forEach((s) => {
s.options.groupId = i;
}), this.enteredGroupId = null, this.broadcast("onNodesMove", {
nodeOptions: e.map((s) => pt(s.options))
}), this.selectNodes(e), i;
}
ungroupNodes(t) {
const e = this.freeNodes(t || this.getSelectedNodes()), i = /* @__PURE__ */ new Set();
if (e.forEach((o) => {
const r = this.getGroupIdOf(o);
r && i.add(r);
}), !i.size) return;
const s = [];
i.forEach((o) => {
this.getGroupMembers(o).forEach((r) => {
r.options.groupId = void 0, s.push(r);
});
}), this.enteredGroupId = null, this.broadcast("onNodesMove", {
nodeOptions: s.map((o) => ({
...pt(o.options),
groupId: null
}))
}), this.selectNodes(s);
}
lockNodes(t) {
const e = this.freeNodes(this.expandToGroups(t || this.getSelectedNodes()));
e.length && (e.forEach((i) => i.lock()), this.broadcast("onNodesMove", {
nodeOptions: e.map((i) => pt(i.options))
}), this.updateSelectionResizeRotate());
}
unlockNodes(t) {
const e = this.freeNodes(this.expandToGroups(t || this.getSelectedNodes()));
e.length && (e.forEach((i) => i.unlock()), this.broadcast("onNodesMove", {
nodeOptions: e.map((i) => pt(i.options))
}), this.updateSelectionResizeRotate());
}
isSelectionLocked(t) {
const e = t || this.getSelectedNodes();
return e.length > 0 && e.every((i) => !!i.options.isLocked);
}
enterGroup(t, e) {
const i = this.getGroupMembers(t);
i.length < 2 || this.isReadOnly() || (this.enteredGroupId = t, this.selectNodes([e && i.includes(e) ? e : i[0]]));
}
exitGroup() {
const t = this.enteredGroupId;
if (this.enteredGroupId = null, !t) return;
const e = this.getGroupMembers(t);
e.length && this.selectNodes(e);
}
setDragPolicy(t) {
if (!t || typeof t.governs != "function" || typeof t.onEnd != "function")
throw new Error("A drag policy needs governs() and onEnd().");
this._dragPolicies.includes(t) || this._dragPolicies.push(t), this.refreshGovernance();
let e = !1;
return () => {
e || (e = !0, this._governedDragNode && this.governanceOf(this._governedDragNode)?.policy === t && this.cancelGovernedDrag("host"), this._dragPolicies = this._dragPolicies.filter((i) => i !== t), this.refreshGovernance());
};
}
movesWhileViewOnly(t) {
if (!t || this._dragPolicies.length === 0 || this.options?.enabled === !1) return !1;
const e = this.governanceOf(t)?.capabilities;
return !!(e?.canMove && e.viewOnlyMove);
}
effect(t, e, i = {}) {
if (/^(flow|travel|sweep)$/.test(e))
return typeof t != "string" ? !1 : vi ? vi.playPathEffect(this, t, e, i) : e !== "flow" && ![t, ...i.path ?? []].some((o) => this.nodes?.one?.(o)?.svgGroup?.node) ? !1 : (Us().then((o) => o.playPathEffect(this, t, e, i)).catch(() => {
}), !0);
const s = typeof t == "string" ? this.nodes?.one?.(t) : null;
return wi ? wi.playNodeEffect(s, e, i) : !s?.svgGroup?.node || !(s.options?.width > 0 && s.options.height > 0) || !/^(ripple|pulse|glow|shake)$/.test(e) ? !1 : ($s().then((o) => o.playNodeEffect(s, e, i)).catch(() => {
}), !0);
}
preloadEffects() {
return Promise.all([$s(), Us()]).then(() => {
});
}
editsWhileViewOnly(t) {
if (!t || this._dragPolicies.length === 0 || this.options?.enabled === !1) return !1;
const e = this.governanceOf(t)?.capabilities;
return !!(e?.canEditText && e.viewOnlyEdit);
}
viewOnlyEditorAt(t) {
const i = t?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
return !!i && this.editsWhileViewOnly(this.nodes.one(i));
}
fingerPansAt(t) {
const e = t;
if (!e?.closest || e.closest("foreignObject,a,[data-governed='movable'],.connection-handle,.connector-handle,[class*='svg_select'],[class*='svg-select'],[class*='svg-resize']")) return !1;
const i = e.closest("[data-node-id]")?.getAttribute("data-node-id"), s = i ? this.nodes.one(i) : null;
return !s || !(s.options.isLocked || s.options.allowDrag === !1) ? !1 : !this.movesWhileViewOnly(s) && !this.editsWhileViewOnly(s);
}
viewOnlyMoverAt(t) {
const i = t?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
return !!i && this.movesWhileViewOnly(this.nodes.one(i));
}
governanceOf(t) {
return !t || this._dragPolicies.length === 0 ? null : Xh(this._dragPolicies, t);
}
capabilitiesOf(t) {
if (this._policyAuthority > 0) return Rn;
const e = this._dragPolicies.length === 0 ? Rn : this.governanceOf(t)?.capabilities ?? Rn, i = this.hostCapabilities(t), s = Bf(t) ? { canConnect: !1, ...!(this.selectedNodes || []).includes(t) && { canMove: !1 } } : null;
return i || s ? Object.freeze({ ...e, ...s, ...i }) : e;
}
mayDelete(t) {
if (!t || t.options?.isLocked || this.capabilitiesOf(t).canDelete === !1) return !1;
if (this._policyAuthority > 0) return !0;
const e = this.options?.events?.nodeCapabilities;
if (typeof e != "function") return !0;
try {
return e(t)?.canDelete !== !1;
} catch {
return !0;
}
}
mayMove(t) {
return t ? !t.options?.isLocked && this.capabilitiesOf(t).canMove !== !1 : !1;
}
isHostNarrowed(t) {
return this._policyAuthority === 0 && this.hostCapabilities(t) !== null;
}
hostCapabilities(t) {
const e = this.options?.events?.nodeCapabilities;
if (!t || typeof e != "function") return null;
let i;
try {
i = e(t);
} catch {
return null;
}
if (!i || typeof i != "object") return null;
const s = {};
for (const o of Ff) i[o] === !1 && (s[o] = !1);
return Object.keys(s).length ? s : null;
}
isDerivedNode(t) {
const e = this.governanceOf(t);
return !!e && !e.capabilities.persist;
}
freeNodes(t) {
const e = t ?? this.nodes.allNodes;
return this._dragPolicies.length === 0 ? e : e.filter((i) => !this.governanceOf(i));
}
withPolicyAuthority(t) {
this._policyAuthority++;
try {
return t();
} finally {
this._policyAuthority--;
}
}
cancelGovernedDrag(t = "host") {
const e = this._governedDragNode;
return !e || typeof e.cancelGovernedDrag != "function" ? !1 : e.cancelGovernedDrag(t);
}
refreshGovernance() {
this.nodes?.allNodes.forEach((e) => e.applyGovernance?.());
const t = this.selectedNodes.filter((e) => this.capabilitiesOf(e).canSelect);
t.length !== this.selectedNodes.length && this.selectionChanged(), this.selectedNodes = t, this.selectedNodes.length && this.updateSelectionResizeRotate();
}
takeInlineDraft() {
for (const t of this.nodes?.allNodes ?? []) {
const e = t.editor?.draft?.();
if (e) return { id: t.id, draft: e };
}
return null;
}
resumeInlineDraft(t) {
if (!t || this._destroyed) return !1;
const e = this.nodes?.one?.(t.id);
if (!e?.editor || e.editor.isInlineEditing?.() || this.nodes.allNodes.some((r) => r.editor?.isInlineEditing?.())) return !1;
const { text: i, selection: s, returnFocus: o } = t.draft;
return e.editor.startInline({ text: i, selection: s ?? { start: i.length, end: i.length }, returnFocus: o, preventScroll: !0 }) === !0;
}
offerFreeMove(t, e) {
if (!(!this._dragPolicies.length || this.governanceOf(t)))
for (const i of this._dragPolicies.slice())
try {
i.onFreeMove?.(t, e);
} catch (s) {
tt("onFreeMove", s);
}
}
offerFreeDrop(t, e, i) {
if (!this._dragPolicies.length || this.governanceOf(t)) return null;
for (const s of this._dragPolicies.slice()) {
let o;
try {
o = s.onFreeDrop?.(t, e, i);
} catch (r) {
tt("onFreeDrop", r);
}
if (o === "taken" || o === "refused") return o;
}
return null;
}
offerFreeGroupDrop(t, e, i) {
if (!this._dragPolicies.length || t.some((s) => this.governanceOf(s))) return null;
for (const s of this._dragPolicies.slice()) {
let o;
try {
o = s.onFreeGroupDrop?.(t, e, i);
} catch (r) {
tt("onFreeGroupDrop", r);
}
if (o === "taken" || o === "refused") return o;
}
return null;
}
offerFreeTextCommit(t) {
if (!(!this._dragPolicies.length || this.governanceOf(t)))
for (const e of this._dragPolicies.slice())
try {
e.onFreeTextCommit?.(t);
} catch (i) {
tt("onFreeTextCommit", i);
}
}
undoHostState() {
const t = /* @__PURE__ */ new Map();
for (const e of this._dragPolicies)
if (typeof e.undoState == "function")
try {
t.set(e, e.undoState());
} catch (i) {
tt("undoState", i);
}
return t.size ? t : null;
}
restoreUndoHostState(t, e) {
const i = t instanceof Map ? t : null;
for (const s of this._dragPolicies.slice())
if (typeof s.onUndoRestore == "function")
try {
s.onUndoRestore(i?.get(s), e);
} catch (o) {
tt("onUndoRestore", o);
}
}
beginHostStep() {
this.undoRedo?.flushPending?.(), this.undoRedo?.refreshHostState?.();
}
endHostStep() {
this.undoRedo?.snapAfterGesture?.();
}
notifyNotesReplaced() {
if (this._dragPolicies.length === 0) {
this.dropReplacedFromSelection();
return;
}
const t = this.selectedNodes.filter(
(e) => this.nodes.one(e.id) !== e && !!this.governanceOf(e)
);
for (const e of this._dragPolicies.slice())
try {
e.onNotesReplaced?.();
} catch (i) {
tt("onNotesReplaced", i);
}
if (t.length && this.selectedNodes.some((e) => t.includes(e))) {
this.selectedNodes = this.selectedNodes.filter((e) => !t.includes(e)), this.selectionChanged();
for (const e of t) {
try {
e.onDeselected();
} catch {
}
this.putAwaySelectionUi(e);
}
try {
this.updateSelectionResizeRotate();
} catch {
}
}
this.dropReplacedFromSelection();
}
dropReplacedFromSelection() {
const t = this.selectedNodes.filter((e) => this.nodes.one(e.id) === e);
if (t.length !== this.selectedNodes.length) {
for (const e of this.selectedNodes) t.includes(e) || this.putAwaySelectionUi(e);
this.selectedNodes = t, this.selectionChanged();
try {
this.updateSelectionResizeRotate();
} catch {
}
this._hadGroupSelection && t.length < 2 && (this._hadGroupSelection = !1, this.options.events?.onGroupSelection?.([]));
}
}
screenGovernedPackage(t, e) {
if (!e) return;
if (this._dragPolicies.length === 0) return e;
const i = (o) => typeof o == "string" && !!this.governanceOf(this.nodes.one(o));
if (Array.isArray(e)) {
const o = e.filter((r) => !i(r?.id));
return o.length ? o.length === e.length ? e : o : null;
}
if (t === "addRelationship" || t === "removeRelationship")
return i(e.parentId) || i(e.childId) ? null : e;
let s = e;
for (const o of ["nodeOptions", "nodes"]) {
const r = s[o];
if (Array.isArray(r)) {
const a = r.filter((l) => !i(l?.id));
if (a.length === r.length) continue;
if (!a.length) return null;
s = { ...s, [o]: a };
} else if (r && typeof r == "object" && i(r.id))
return null;
}
return /^onNode|^onLine/.test(t) && i(s.id) ? null : s;
}
nodeAdded(t) {
if (!this._destroyed) {
for (const e of this._dragPolicies.slice())
if (typeof e.onNodeAdded == "function")
try {
e.onNodeAdded(t);
} catch (i) {
tt("onNodeAdded", i);
}
}
}
offerGovernedLine(t, e) {
if (t !== "addRelationship" && t !== "removeRelationship" && t !== "onLinePropertiesChanged") return;
const i = t === "onLinePropertiesChanged" ? (Array.isArray(e) ? e : [e]).map((o) => o?.id) : [e?.parentId, e?.childId], s = /* @__PURE__ */ new Set();
for (const o of i) {
const r = typeof o == "string" ? this.governanceOf(this.nodes.one(o)) : null;
if (!(!r || s.has(r.policy))) {
s.add(r.policy);
try {
r.policy.onLine?.(t, e);
} catch (a) {
tt("onLine", a);
}
}
}
}
screenSelection(t, e) {
if (t = t.filter((s) => this.capabilitiesOf(s).canSelect), this._policyAuthority > 0) return { nodes: t, addToSelection: e };
const i = (s) => !!this.governanceOf(s);
return t.length > 1 ? t = t.filter((s) => !i(s)) : t.length === 1 && i(t[0]) && (e = !1), e && this.selectedNodes.some(i) && (e = !1), { nodes: t, addToSelection: e };
}
clientToWorld(t) {
const e = this.canvas.point(t.x, t.y);
return { x: e.x, y: e.y };
}
worldToClient(t) {
let e = null;
try {
e = this.canvas.screenCTM?.() ?? null;
} catch {
e = null;
}
return e || (e = this.canvas.node.getScreenCTM?.() ?? null), e ? {
x: e.a * t.x + e.c * t.y + e.e,
y: e.b * t.x + e.d * t.y + e.f
} : { x: t.x, y: t.y };
}
hitTestNodes(t, e, i = {}) {
const s = (e ?? this.nodes.allNodes).filter((o) => o && o !== i.exclude);
return qh(t, s, i.padding ?? 0);
}
exportJSON(t, e) {
const i = _r(this, t, e);
return JSON.stringify(i);
}
async loadJSON(t, e = !1, i = !1, s, o = {}) {
await Sr(t, this, e, i, { settle: !o.partial, linesOnly: o.linesOnly }), o.partial || this.loaded(o.history);
}
settleLoad({ history: t } = {}) {
this._destroyed || (this.keepFramesBehind(), this.keepLinesUnderNotes(), this.loaded(t));
}
loaded(t) {
this.viewCull?.refresh(), this.collab?.documentLoaded?.(), t !== !1 && (this.undoRedo?.clear?.(), this.undoRedo?.snap?.(!0));
}
snapshot() {
return ku(this);
}
svg(t, e) {
return Cr(this, t, e);
}
async png(t, e) {
return Vu(this, t, e);
}
pngSync(t) {
return this.png(t);
}
removeLayoutOverlaps(t) {
mf(this, t);
}
applyLayout(t, e, i) {
gf(this, t, e, i);
}
packageLayout() {
return yf(this);
}
displayLocks() {
this.nodes.allNodes.forEach((t) => {
t.options.isLocked && t.id;
});
}
hideLocks() {
}
async loadAllFonts() {
await Qh(this);
}
};
cn.NON_UNDOABLE = /* @__PURE__ */ new Set([
"onZoom",
"onCanvasMove",
"onFollowMeChanged",
"onSlateFollowMeChanged",
"onSlateHuddleChanged",
"onCursorMoved",
"onPresenceChanged",
"onSlateChanged",
"onSlateReplaced"
]);
let js = cn;
const cp = Object.freeze(["#6d28d9", "#0f766e", "#a16207", "#be185d", "#1d4ed8", "#4d7c0f"]), $f = 6e3, Uf = 600, Yf = 6, jf = { todo: "○", doing: "◌", done: "✓", skipped: "–", stopped: "■" };
function se(n) {
if (n == null) return null;
const t = n instanceof Date ? n.getTime() : typeof n == "number" ? n : Date.parse(n);
return Number.isFinite(t) ? t : null;
}
const Ke = (n) => String(n ?? "").replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, "").replace(/\s+/g, " ").trim(), Wf = (n) => (n.targets ?? []).some((t) => typeof t == "string" && t.startsWith("ghost-")), Ws = "Suggesting…", Xf = "Waiting for you";
function hp(n, { landing: t = !1 } = {}) {
const e = n.plan?.steps ?? [], i = e.findIndex((o) => o.status === "stopped");
if (i >= 0) return "Stopped: " + Ke(e[i].text);
if (t) return Ws;
if (n.waiting) return Xf;
if (n.status === "live" && se(n.endedAt ?? null) === null && Wf(n)) return Ws;
if (e.length) {
const o = e.findIndex((a) => a.status === "doing");
if (e.every((a) => a.status === "done" || a.status === "skipped")) return "Done";
const r = o >= 0 ? o : Math.min(Math.max(n.plan.current ?? 0, 0), e.length - 1);
return Ke(e[r].text);
}
return Ke(n.message ?? "") || null;
}
function dp(n) {
return (n.plan?.steps ?? []).map((t) => jf[t.status] + " " + (t.status === "stopped" ? "Stopped: " : "") + Ke(t.text));
}
function up(n, t, { holdMs: e = $f, fadeMs: i = Uf, max: s = Yf } = {}) {
const o = [];
for (const r of n) {
if (!r || typeof r.agentKey != "string") continue;
const a = se(r.expiresAt), l = se(r.endedAt);
if (r.status === "live" && l === null) {
if (a === null || t >= a) continue;
o.push({ record: r, opacity: 1, until: a });
continue;
}
const h = (l ?? se(r.updatedAt) ?? t) + e;
t >= h + i || o.push({ record: r, opacity: t <= h ? 1 : 1 - (t - h) / i, until: h + i });
}
return o.sort((r, a) => (se(a.record.updatedAt) ?? 0) - (se(r.record.updatedAt) ?? 0)), o.slice(0, s);
}
export {
Y as $,
Kf as A,
pr as B,
on as C,
ep as D,
Ju as E,
Qd as F,
we as G,
Mr as H,
tf as I,
Hn as J,
ip as K,
I as L,
ht as M,
Fe as N,
Ye as O,
Be as P,
Me as Q,
tp as R,
Uo as S,
an as T,
gn as U,
ef as V,
La as W,
At as X,
J as Y,
nf as Z,
O as _,
ir as a,
V as a0,
rf as a1,
of as a2,
Er as a3,
sp as a4,
op as a5,
lp as a6,
ap as a7,
rp as a8,
cp as a9,
js as aa,
dp as ab,
hp as ac,
up as ad,
Mn as b,
rh as c,
Yo as d,
Vf as e,
Zf as f,
_s as g,
Ko as h,
Se as i,
_r as j,
Sr as k,
od as l,
Jo as m,
rn as n,
rd as o,
On as p,
rr as q,
Cs as r,
$i as s,
th as t,
kf as u,
pt as v,
nu as w,
Jf as x,
lu as y,
Qf as z
};
