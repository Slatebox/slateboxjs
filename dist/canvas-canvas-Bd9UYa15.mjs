var Lr = Object.create, Qe = Object.defineProperty, Dr = Object.getOwnPropertyDescriptor, Gr = Object.getOwnPropertyNames, zr = Object.getPrototypeOf, Br = Object.prototype.hasOwnProperty, E = (n, t) => () => (t || (n((t = { exports: {} }).exports, t), n = null), t.exports), he = (n, t) => {
let e = {};
for (var i in n)
Qe(e, i, {
get: n[i],
enumerable: !0
});
return Qe(e, Symbol.toStringTag, { value: "Module" }), e;
}, Fr = (n, t, e, i) => {
if (t && typeof t == "object" || typeof t == "function")
for (var s = Gr(t), o = 0, r = s.length, a; o < r; o++)
a = s[o], !Br.call(n, a) && a !== e && Qe(n, a, {
get: ((l) => t[l]).bind(null, a),
enumerable: !(i = Dr(t, a)) || i.enumerable
});
return n;
}, Hr = (n, t, e) => (e = n != null ? Lr(zr(n)) : {}, Fr(Qe(e, "default", {
value: n,
enumerable: !0
}), n));
const jn = {}, Vs = [];
function P(n, t) {
if (Array.isArray(n)) {
for (const e of n) P(e, t);
return;
}
if (typeof n == "object") {
for (const e in n) P(e, n[e]);
return;
}
Zs(Object.getOwnPropertyNames(t)), jn[n] = Object.assign(jn[n] || {}, t);
}
function st(n) {
return jn[n] || {};
}
function $r() {
return [...new Set(Vs)];
}
function Zs(n) {
Vs.push(...n);
}
var Bt = /* @__PURE__ */ E((n, t) => {
t.exports = function(e) {
try {
return !!e();
} catch {
return !0;
}
};
}), cn = /* @__PURE__ */ E((n, t) => {
var e = Bt();
t.exports = !e(function() {
var i = function() {
}.bind();
return typeof i != "function" || i.hasOwnProperty("prototype");
});
}), Vt = /* @__PURE__ */ E((n, t) => {
var e = cn(), i = Function.prototype, s = i.call, o = e && i.bind.bind(s, s);
t.exports = e ? o : function(r) {
return function() {
return s.apply(r, arguments);
};
};
}), Ks = /* @__PURE__ */ E((n, t) => {
var e = Vt();
t.exports = e({}.isPrototypeOf);
}), wt = /* @__PURE__ */ E((n, t) => {
var e = function(i) {
return i && i.Math === Math && i;
};
t.exports = e(typeof globalThis == "object" && globalThis) || e(typeof window == "object" && window) || e(typeof self == "object" && self) || e(typeof global == "object" && global) || e(typeof n == "object" && n) || /* @__PURE__ */ function() {
return this;
}() || Function("return this")();
}), jr = /* @__PURE__ */ E((n, t) => {
var e = cn(), i = Function.prototype, s = i.apply, o = i.call;
t.exports = typeof Reflect == "object" && Reflect.apply || (e ? o.bind(s) : function() {
return o.apply(s, arguments);
});
}), hn = /* @__PURE__ */ E((n, t) => {
var e = Vt(), i = e({}.toString), s = e("".slice);
t.exports = function(o) {
return s(i(o), 8, -1);
};
}), Qs = /* @__PURE__ */ E((n, t) => {
var e = hn(), i = Vt();
t.exports = function(s) {
if (e(s) === "Function") return i(s);
};
}), Ft = /* @__PURE__ */ E((n, t) => {
var e = typeof document == "object" && document.all;
t.exports = typeof e > "u" && e !== void 0 ? function(i) {
return typeof i == "function" || i === e;
} : function(i) {
return typeof i == "function";
};
}), Ne = /* @__PURE__ */ E((n, t) => {
var e = Bt();
t.exports = !e(function() {
return Object.defineProperty({}, 1, { get: function() {
return 7;
} })[1] !== 7;
});
}), vi = /* @__PURE__ */ E((n, t) => {
var e = cn(), i = Function.prototype.call;
t.exports = e ? i.bind(i) : function() {
return i.apply(i, arguments);
};
}), Yr = /* @__PURE__ */ E((n) => {
var t = {}.propertyIsEnumerable, e = Object.getOwnPropertyDescriptor, i = e && !t.call({ 1: 2 }, 1);
n.f = i ? function(o) {
var r = e(this, o);
return !!r && r.enumerable;
} : t;
}), Js = /* @__PURE__ */ E((n, t) => {
t.exports = function(e, i) {
return {
enumerable: !(e & 1),
configurable: !(e & 2),
writable: !(e & 4),
value: i
};
};
}), Ur = /* @__PURE__ */ E((n, t) => {
var e = Vt(), i = Bt(), s = hn(), o = Object, r = e("".split);
t.exports = i(function() {
return !o("z").propertyIsEnumerable(0);
}) ? function(a) {
return s(a) === "String" ? r(a, "") : o(a);
} : o;
}), to = /* @__PURE__ */ E((n, t) => {
t.exports = function(e) {
return e == null;
};
}), xi = /* @__PURE__ */ E((n, t) => {
var e = to(), i = TypeError;
t.exports = function(s) {
if (e(s)) throw new i("Can't call method on " + s);
return s;
};
}), eo = /* @__PURE__ */ E((n, t) => {
var e = Ur(), i = xi();
t.exports = function(s) {
return e(i(s));
};
}), Oe = /* @__PURE__ */ E((n, t) => {
var e = Ft();
t.exports = function(i) {
return typeof i == "object" ? i !== null : e(i);
};
}), _i = /* @__PURE__ */ E((n, t) => {
t.exports = {};
}), Wr = /* @__PURE__ */ E((n, t) => {
var e = _i(), i = wt(), s = Ft(), o = function(r) {
return s(r) ? r : void 0;
};
t.exports = function(r, a) {
return arguments.length < 2 ? o(e[r]) || o(i[r]) : e[r] && e[r][a] || i[r] && i[r][a];
};
}), Xr = /* @__PURE__ */ E((n, t) => {
var e = wt().navigator, i = e && e.userAgent;
t.exports = i ? String(i) : "";
}), qr = /* @__PURE__ */ E((n, t) => {
var e = wt(), i = Xr(), s = e.process, o = e.Deno, r = s && s.versions || o && o.version, a = r && r.v8, l, c;
a && (l = a.split("."), c = l[0] > 0 && l[0] < 4 ? 1 : +(l[0] + l[1])), !c && i && (l = i.match(/Edge\/(\d+)/), (!l || l[1] >= 74) && (l = i.match(/Chrome\/(\d+)/), l && (c = +l[1]))), t.exports = c;
}), no = /* @__PURE__ */ E((n, t) => {
var e = qr(), i = Bt(), s = wt().String;
t.exports = !!Object.getOwnPropertySymbols && !i(function() {
var o = Symbol("symbol detection");
return !s(o) || !(Object(o) instanceof Symbol) || !Symbol.sham && e && e < 41;
});
}), io = /* @__PURE__ */ E((n, t) => {
var e = no();
t.exports = e && !Symbol.sham && typeof Symbol.iterator == "symbol";
}), so = /* @__PURE__ */ E((n, t) => {
var e = Wr(), i = Ft(), s = Ks(), o = io(), r = Object;
t.exports = o ? function(a) {
return typeof a == "symbol";
} : function(a) {
var l = e("Symbol");
return i(l) && s(l.prototype, r(a));
};
}), Vr = /* @__PURE__ */ E((n, t) => {
var e = String;
t.exports = function(i) {
try {
return e(i);
} catch {
return "Object";
}
};
}), oo = /* @__PURE__ */ E((n, t) => {
var e = Ft(), i = Vr(), s = TypeError;
t.exports = function(o) {
if (e(o)) return o;
throw new s(i(o) + " is not a function");
};
}), Zr = /* @__PURE__ */ E((n, t) => {
var e = oo(), i = to();
t.exports = function(s, o) {
var r = s[o];
return i(r) ? void 0 : e(r);
};
}), Kr = /* @__PURE__ */ E((n, t) => {
var e = vi(), i = Ft(), s = Oe(), o = TypeError;
t.exports = function(r, a) {
var l, c;
if (a === "string" && i(l = r.toString) && !s(c = e(l, r)) || i(l = r.valueOf) && !s(c = e(l, r)) || a !== "string" && i(l = r.toString) && !s(c = e(l, r))) return c;
throw new o("Can't convert object to primitive value");
};
}), Qr = /* @__PURE__ */ E((n, t) => {
t.exports = !0;
}), Jr = /* @__PURE__ */ E((n, t) => {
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
}), ro = /* @__PURE__ */ E((n, t) => {
var e = Qr(), i = wt(), s = Jr(), o = "__core-js_shared__", r = t.exports = i[o] || s(o, {});
(r.versions || (r.versions = [])).push({
version: "3.49.0",
mode: e ? "pure" : "global",
copyright: "© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.",
license: "https://github.com/zloirock/core-js/blob/v3.49.0/LICENSE",
source: "https://github.com/zloirock/core-js"
});
}), ta = /* @__PURE__ */ E((n, t) => {
var e = ro();
t.exports = function(i, s) {
return e[i] || (e[i] = s || {});
};
}), ea = /* @__PURE__ */ E((n, t) => {
var e = xi(), i = Object;
t.exports = function(s) {
return i(e(s));
};
}), Si = /* @__PURE__ */ E((n, t) => {
var e = Vt(), i = ea(), s = e({}.hasOwnProperty);
t.exports = Object.hasOwn || function(r, a) {
return s(i(r), a);
};
}), na = /* @__PURE__ */ E((n, t) => {
var e = Vt(), i = 0, s = Math.random(), o = e(1.1.toString);
t.exports = function(r) {
return "Symbol(" + (r === void 0 ? "" : r) + ")_" + o(++i + s, 36);
};
}), Pe = /* @__PURE__ */ E((n, t) => {
var e = wt(), i = ta(), s = Si(), o = na(), r = no(), a = io(), l = e.Symbol, c = i("wks"), h = a ? l.for || l : l && l.withoutSetter || o;
t.exports = function(d) {
return s(c, d) || (c[d] = r && s(l, d) ? l[d] : h("Symbol." + d)), c[d];
};
}), ia = /* @__PURE__ */ E((n, t) => {
var e = vi(), i = Oe(), s = so(), o = Zr(), r = Kr(), a = Pe(), l = TypeError, c = a("toPrimitive");
t.exports = function(h, d) {
if (!i(h) || s(h)) return h;
var u = o(h, c), f;
if (u) {
if (d === void 0 && (d = "default"), f = e(u, h, d), !i(f) || s(f)) return f;
throw new l("Can't convert object to primitive value");
}
return d === void 0 && (d = "number"), r(h, d);
};
}), ao = /* @__PURE__ */ E((n, t) => {
var e = ia(), i = so();
t.exports = function(s) {
var o = e(s, "string");
return i(o) ? o : o + "";
};
}), sa = /* @__PURE__ */ E((n, t) => {
var e = wt(), i = Oe(), s = e.document, o = i(s) && i(s.createElement);
t.exports = function(r) {
return o ? s.createElement(r) : {};
};
}), lo = /* @__PURE__ */ E((n, t) => {
var e = Ne(), i = Bt(), s = sa();
t.exports = !e && !i(function() {
return Object.defineProperty(s("div"), "a", { get: function() {
return 7;
} }).a !== 7;
});
}), oa = /* @__PURE__ */ E((n) => {
var t = Ne(), e = vi(), i = Yr(), s = Js(), o = eo(), r = ao(), a = Si(), l = lo(), c = Object.getOwnPropertyDescriptor;
n.f = t ? c : function(d, u) {
if (d = o(d), u = r(u), l) try {
return c(d, u);
} catch {
}
if (a(d, u)) return s(!e(i.f, d, u), d[u]);
};
}), ra = /* @__PURE__ */ E((n, t) => {
var e = Bt(), i = Ft(), s = /#|\.prototype\./, o = function(h, d) {
var u = a[r(h)];
return u === c ? !0 : u === l ? !1 : i(d) ? e(d) : !!d;
}, r = o.normalize = function(h) {
return String(h).replace(s, ".").toLowerCase();
}, a = o.data = {}, l = o.NATIVE = "N", c = o.POLYFILL = "P";
t.exports = o;
}), aa = /* @__PURE__ */ E((n, t) => {
var e = Qs(), i = oo(), s = cn(), o = e(e.bind);
t.exports = function(r, a) {
return i(r), a === void 0 ? r : s ? o(r, a) : function() {
return r.apply(a, arguments);
};
};
}), la = /* @__PURE__ */ E((n, t) => {
var e = Ne(), i = Bt();
t.exports = e && i(function() {
return Object.defineProperty(function() {
}, "prototype", {
value: 42,
writable: !1
}).prototype !== 42;
});
}), ca = /* @__PURE__ */ E((n, t) => {
var e = Oe(), i = String, s = TypeError;
t.exports = function(o) {
if (e(o)) return o;
throw new s(i(o) + " is not an object");
};
}), ha = /* @__PURE__ */ E((n) => {
var t = Ne(), e = lo(), i = la(), s = ca(), o = ao(), r = TypeError, a = Object.defineProperty, l = Object.getOwnPropertyDescriptor, c = "enumerable", h = "configurable", d = "writable";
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
}), da = /* @__PURE__ */ E((n, t) => {
var e = Ne(), i = ha(), s = Js();
t.exports = e ? function(o, r, a) {
return i.f(o, r, s(1, a));
} : function(o, r, a) {
return o[r] = a, o;
};
}), co = /* @__PURE__ */ E((n, t) => {
var e = wt(), i = jr(), s = Qs(), o = Ft(), r = oa().f, a = ra(), l = _i(), c = aa(), h = da(), d = Si();
ro();
var u = function(f) {
var p = function(m, g, y) {
if (this instanceof p) {
switch (arguments.length) {
case 0:
return new f();
case 1:
return new f(m);
case 2:
return new f(m, g);
}
return new f(m, g, y);
}
return i(f, this, arguments);
};
return p.prototype = f.prototype, p;
};
t.exports = function(f, p) {
var m = f.target, g = f.global, y = f.stat, b = f.proto, w = g ? e : y ? e[m] : e[m] && e[m].prototype, v = g ? l : l[m] || h(l, m, {})[m], x = v.prototype, S, T, _, A, C, M, R, N, B;
for (A in p)
S = a(g ? A : m + (y ? "." : "#") + A, f.forced), T = !S && w && d(w, A), M = v[A], T && (f.dontCallGetSet ? (B = r(w, A), R = B && B.value) : R = w[A]), C = T && R ? R : p[A], !(!S && !b && typeof M == typeof C) && (f.bind && T ? N = c(C, e) : f.wrap && T ? N = u(C) : b && o(C) ? N = s(C) : N = C, (f.sham || C && C.sham || M && M.sham) && h(N, "sham", !0), h(v, A, N), b && (_ = m + "Prototype", d(l, _) || h(l, _, {}), h(l[_], A, C), f.real && x && (S || !x[A]) && h(x, A, C)));
};
}), ua = /* @__PURE__ */ E((n, t) => {
var e = Math.ceil, i = Math.floor;
t.exports = Math.trunc || function(o) {
var r = +o;
return (r > 0 ? i : e)(r);
};
}), ho = /* @__PURE__ */ E((n, t) => {
var e = ua();
t.exports = function(i) {
var s = +i;
return s !== s || s === 0 ? 0 : e(s);
};
}), fa = /* @__PURE__ */ E((n, t) => {
var e = ho(), i = Math.max, s = Math.min;
t.exports = function(o, r) {
var a = e(o);
return a < 0 ? i(a + r, 0) : s(a, r);
};
}), pa = /* @__PURE__ */ E((n, t) => {
var e = ho(), i = Math.min;
t.exports = function(s) {
var o = e(s);
return o > 0 ? i(o, 9007199254740991) : 0;
};
}), ma = /* @__PURE__ */ E((n, t) => {
var e = pa();
t.exports = function(i) {
return e(i.length);
};
}), ga = /* @__PURE__ */ E((n, t) => {
var e = eo(), i = fa(), s = ma(), o = function(r) {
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
}), ya = /* @__PURE__ */ E((n, t) => {
t.exports = function() {
};
}), ba = /* @__PURE__ */ E(() => {
var n = co(), t = ga().includes, e = Bt(), i = ya(), s = e(function() {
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
}), uo = /* @__PURE__ */ E((n, t) => {
var e = wt(), i = _i();
t.exports = function(s, o) {
var r = i[s + "Prototype"], a = r && r[o];
if (a) return a;
var l = e[s], c = l && l.prototype;
return c && c[o];
};
}), wa = /* @__PURE__ */ E((n, t) => {
ba();
var e = uo();
t.exports = e("Array", "includes");
}), va = /* @__PURE__ */ E((n, t) => {
var e = Oe(), i = hn(), s = Pe()("match");
t.exports = function(o) {
var r;
return e(o) && ((r = o[s]) !== void 0 ? !!r : i(o) === "RegExp");
};
}), xa = /* @__PURE__ */ E((n, t) => {
var e = va(), i = TypeError;
t.exports = function(s) {
if (e(s)) throw new i("The method doesn't accept regular expressions");
return s;
};
}), _a = /* @__PURE__ */ E((n, t) => {
var e = Pe()("toStringTag"), i = {};
i[e] = "z", t.exports = String(i) === "[object z]";
}), Sa = /* @__PURE__ */ E((n, t) => {
var e = _a(), i = Ft(), s = hn(), o = Pe()("toStringTag"), r = Object, a = s(/* @__PURE__ */ function() {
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
}), Aa = /* @__PURE__ */ E((n, t) => {
var e = Sa(), i = String;
t.exports = function(s) {
if (e(s) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
return i(s);
};
}), Ca = /* @__PURE__ */ E((n, t) => {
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
}), Ma = /* @__PURE__ */ E(() => {
var n = co(), t = Vt(), e = xa(), i = xi(), s = Aa(), o = Ca(), r = t("".indexOf);
n({
target: "String",
proto: !0,
forced: !o("includes")
}, { includes: function(l) {
return !!~r(s(i(this)), s(e(l)), arguments.length > 1 ? arguments[1] : void 0);
} });
}), Ta = /* @__PURE__ */ E((n, t) => {
Ma();
var e = uo();
t.exports = e("String", "includes");
}), Ea = /* @__PURE__ */ E((n, t) => {
var e = Ks(), i = wa(), s = Ta(), o = Array.prototype, r = String.prototype;
t.exports = function(a) {
var l = a.includes;
return a === o || e(o, a) && l === o.includes ? i : typeof a == "string" || a === r || e(r, a) && l === r.includes ? s : l;
};
}), ka = /* @__PURE__ */ E((n, t) => {
var e = Ea();
t.exports = e;
}), Wt = /* @__PURE__ */ Hr(ka());
function Ai(n, t) {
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
function yn(n) {
return n % 360 * Math.PI / 180;
}
function fo(n) {
return n.replace(/([A-Z])/g, function(t, e) {
return "-" + e.toLowerCase();
});
}
function po(n) {
return n.charAt(0).toUpperCase() + n.slice(1);
}
function Zt(n, t, e, i) {
return (t == null || e == null) && (i = i || n.bbox(), t == null ? t = i.width / i.height * e : e == null && (e = i.height / i.width * t)), {
width: t,
height: e
};
}
function Yn(n, t) {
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
const Na = /* @__PURE__ */ new Set([
"desc",
"metadata",
"title"
]), Un = (n) => Na.has(n.nodeName), Oa = (n, t, e = {}) => {
const i = { ...t };
for (const s in i) i[s].valueOf() === e[s] && delete i[s];
Object.keys(i).length ? n.node.setAttribute("data-svgjs", JSON.stringify(i)) : (n.node.removeAttribute("data-svgjs"), n.node.removeAttribute("svgjs:data"));
}, Ci = "http://www.w3.org/2000/svg", Pa = "http://www.w3.org/1999/xhtml", bn = "http://www.w3.org/2000/xmlns/", Ie = "http://www.w3.org/1999/xlink", L = {
window: typeof window > "u" ? null : window,
document: typeof document > "u" ? null : document
};
function Ia() {
return L.window;
}
var Mi = class {
};
const Xt = {}, Ti = "___SYMBOL___ROOT___";
function Ae(n, t = Ci) {
return L.document.createElementNS(t, n);
}
function tt(n, t = !1) {
if (n instanceof Mi) return n;
if (typeof n == "object") return wn(n);
if (n == null) return new Xt[Ti]();
if (typeof n == "string" && n.trim().charAt(0) !== "<") return wn(L.document.querySelector(n));
const e = t ? L.document.createElement("div") : Ae("svg");
return e.innerHTML = n.trim(), n = wn(e.firstElementChild), e.removeChild(e.firstElementChild), n;
}
function $(n, t) {
return t && (t instanceof L.window.Node || t.ownerDocument && t instanceof t.ownerDocument.defaultView.Node) ? t : Ae(n);
}
function et(n) {
if (!n) return null;
if (n.instance instanceof Mi) return n.instance;
if (n.nodeName === "#document-fragment") return new Xt.Fragment(n);
let t = po(n.nodeName || "Dom");
return t === "LinearGradient" || t === "RadialGradient" ? t = "Gradient" : Xt[t] || (t = "Dom"), new Xt[t](n);
}
let wn = et;
function D(n, t = n.name, e = !1) {
return Xt[t] = n, e && (Xt[Ti] = n), Zs(Object.getOwnPropertyNames(n.prototype)), n;
}
function La(n) {
return Xt[n];
}
let Da = 1e3;
function Je(n) {
return "Svgjs" + po(n) + Da++;
}
function mo(n) {
for (let t = n.children.length - 1; t >= 0; t--) mo(n.children[t]);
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
function Ga() {
return this.parent().children();
}
function za() {
return this.parent().index(this);
}
function Ba() {
return this.siblings()[this.position() + 1];
}
function Fa() {
return this.siblings()[this.position() - 1];
}
function Ha() {
const n = this.position();
return this.parent().add(this.remove(), n + 1), this;
}
function $a() {
const n = this.position();
return this.parent().add(this.remove(), n ? n - 1 : 0), this;
}
function ja() {
return this.parent().add(this.remove()), this;
}
function Ya() {
return this.parent().add(this.remove(), 0), this;
}
function Ua(n) {
n = tt(n), n.remove();
const t = this.position();
return this.parent().add(n, t), this;
}
function Wa(n) {
n = tt(n), n.remove();
const t = this.position();
return this.parent().add(n, t + 1), this;
}
function Xa(n) {
return n = tt(n), n.before(this), this;
}
function qa(n) {
return n = tt(n), n.after(this), this;
}
P("Dom", {
siblings: Ga,
position: za,
next: Ba,
prev: Fa,
forward: Ha,
backward: $a,
front: ja,
back: Ya,
before: Ua,
after: Wa,
insertBefore: Xa,
insertAfter: qa
});
const go = /^([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)([a-z%]*)$/i, Va = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i, Za = /rgb\((\d+),(\d+),(\d+)\)/, Ka = /^(#[^\s]+)$/, Qa = /\)\s*,?\s*/, Ja = /\s/g, Qi = /^#[a-f0-9]{3}$|^#[a-f0-9]{6}$/i, Ji = /^rgb\(/, ts = /^(\s+)?$/, es = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, tl = /\.(jpg|jpeg|png|gif|svg)(\?[^=]+.*)?/i, Et = /[\s,]+/, Ei = /[MLHVCSQTAZ]/i;
function el() {
const n = this.attr("class");
return n == null ? [] : n.trim().split(Et);
}
function nl(n) {
return this.classes().indexOf(n) !== -1;
}
function il(n) {
if (!this.hasClass(n)) {
const t = this.classes();
t.push(n), this.attr("class", t.join(" "));
}
return this;
}
function sl(n) {
return this.hasClass(n) && this.attr("class", this.classes().filter(function(t) {
return t !== n;
}).join(" ")), this;
}
function ol(n) {
return this.hasClass(n) ? this.removeClass(n) : this.addClass(n);
}
P("Dom", {
classes: el,
hasClass: nl,
addClass: il,
removeClass: sl,
toggleClass: ol
});
const je = (n) => n.startsWith("--") ? n : fo(n);
function rl(n, t) {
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
const s = je(i);
e[i] = this.node.style.getPropertyValue(s);
}
return e;
}
if (typeof n == "string") return this.node.style.getPropertyValue(je(n));
if (typeof n == "object") for (const i in n) this.node.style.setProperty(je(i), n[i] == null || ts.test(n[i]) ? "" : n[i]);
}
return arguments.length === 2 && this.node.style.setProperty(je(n), t == null || ts.test(t) ? "" : t), this;
}
function al() {
return this.css("display", "");
}
function ll() {
return this.css("display", "none");
}
function cl() {
return this.css("display") !== "none";
}
P("Dom", {
css: rl,
show: al,
hide: ll,
visible: cl
});
function hl(n, t, e) {
if (n == null) return this.data(Ai(Ra(this.node.attributes, (i) => i.nodeName.indexOf("data-") === 0), (i) => i.nodeName.slice(5)));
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
P("Dom", { data: hl });
function dl(n, t) {
if (typeof arguments[0] == "object") for (const e in n) this.remember(e, n[e]);
else {
if (arguments.length === 1) return this.memory()[n];
this.memory()[n] = t;
}
return this;
}
function ul() {
if (arguments.length === 0) this._memory = {};
else for (let n = arguments.length - 1; n >= 0; n--) delete this.memory()[arguments[n]];
return this;
}
function fl() {
return this._memory = this._memory || {};
}
P("Dom", {
remember: dl,
forget: ul,
memory: fl
});
function pl(n) {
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
function ml(n) {
const t = Math.max(0, Math.min(255, Math.round(n))).toString(16);
return t.length === 1 ? "0" + t : t;
}
function Qt(n, t) {
for (let e = t.length; e--; ) if (n[t[e]] == null) return !1;
return !0;
}
function gl(n, t) {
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
function yl(n) {
return n === "lab" || n === "xyz" || n === "lch";
}
function vn(n, t, e) {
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
const d = gl(t, e);
Object.assign(this, d);
} else if (typeof t == "string") if (Ji.test(t)) {
const d = t.replace(Ja, ""), [u, f, p] = Za.exec(d).slice(1, 4).map((m) => parseInt(m));
Object.assign(this, {
_a: u,
_b: f,
_c: p,
_d: 0,
space: "rgb"
});
} else if (Qi.test(t)) {
const d = (m) => parseInt(m, 16), [, u, f, p] = Va.exec(pl(t)).map(d);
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
if (yl(this.space)) {
let { x: t, y: e, z: i } = this;
if (this.space === "lab" || this.space === "lch") {
let { l: u, a: f, b: p } = this;
if (this.space === "lch") {
const { c: x, h: S } = this, T = Math.PI / 180;
f = x * Math.cos(T * S), p = x * Math.sin(T * S);
}
const m = (u + 16) / 116, g = f / 500 + m, y = m - p / 200, b = 16 / 116, w = 8856e-6, v = 7.787;
t = 0.95047 * (g ** 3 > w ? g ** 3 : (g - b) / v), e = 1 * (m ** 3 > w ? m ** 3 : (m - b) / v), i = 1.08883 * (y ** 3 > w ? y ** 3 : (y - b) / v);
}
const s = t * 3.2406 + e * -1.5372 + i * -0.4986, o = t * -0.9689 + e * 1.8758 + i * 0.0415, r = t * 0.0557 + e * -0.204 + i * 1.057, a = Math.pow, l = 31308e-7, c = s > l ? 1.055 * a(s, 1 / 2.4) - 0.055 : 12.92 * s, h = o > l ? 1.055 * a(o, 1 / 2.4) - 0.055 : 12.92 * o, d = r > l ? 1.055 * a(r, 1 / 2.4) - 0.055 : 12.92 * r;
return new W(255 * c, 255 * h, 255 * d);
} else if (this.space === "hsl") {
let { h: t, s: e, l: i } = this;
if (t /= 360, e /= 100, i /= 100, e === 0)
return i *= 255, new W(i, i, i);
const s = i < 0.5 ? i * (1 + e) : i + e - i * e, o = 2 * i - s, r = 255 * vn(o, s, t + 1 / 3), a = 255 * vn(o, s, t), l = 255 * vn(o, s, t - 1 / 3);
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
const [t, e, i] = this._clamped().map(ml);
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
}, Y = class yo {
constructor(...t) {
this.init(...t);
}
clone() {
return new yo(this);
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
function bl(n, t) {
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
const e = t.flip === "both" || t.flip === !0, i = t.flip && (e || t.flip === "x") ? -1 : 1, s = t.flip && (e || t.flip === "y") ? -1 : 1, o = t.skew && t.skew.length ? t.skew[0] : isFinite(t.skew) ? t.skew : isFinite(t.skewX) ? t.skewX : 0, r = t.skew && t.skew.length ? t.skew[1] : isFinite(t.skew) ? t.skew : isFinite(t.skewY) ? t.skewY : 0, a = t.scale && t.scale.length ? t.scale[0] * i : isFinite(t.scale) ? t.scale * i : isFinite(t.scaleX) ? t.scaleX * i : i, l = t.scale && t.scale.length ? t.scale[1] * s : isFinite(t.scale) ? t.scale * s : isFinite(t.scaleY) ? t.scaleY * s : s, c = t.shear || 0, h = t.rotate || t.theta || 0, d = new Y(t.origin || t.around || t.ox || t.originX, t.oy || t.originY), u = d.x, f = d.y, p = new Y(t.position ?? t.px ?? t.positionX ?? NaN, t.py ?? t.positionY ?? NaN), m = p.x, g = p.y, y = new Y(t.translate || t.tx || t.translateX, t.ty || t.translateY), b = y.x, w = y.y, v = new Y(t.relative || t.rx || t.relativeX, t.ry || t.relativeY);
return {
scaleX: a,
scaleY: l,
skewX: o,
skewY: r,
shear: c,
theta: h,
rx: v.x,
ry: v.y,
tx: b,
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
t = yn(t);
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
arguments.length === 3 && (s = i, i = e, e = t), t = yn(t), e = yn(e);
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
function wl() {
return new O(this.node.getCTM());
}
function vl() {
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
function At() {
if (!At.nodes || At.nodes.svg.node.ownerDocument !== L.document) {
const n = tt().size(2, 0);
n.node.style.cssText = [
"opacity: 0",
"position: absolute",
"left: -100%",
"top: -100%",
"overflow: hidden"
].join(";"), n.attr("focusable", "false"), n.attr("aria-hidden", "true"), At.nodes = {
svg: n,
path: n.path().node
};
}
return At.nodes.svg.node.parentNode || At.nodes.svg.addTo(L.document.body || L.document.documentElement), At.nodes;
}
function bo(n) {
return !n.width && !n.height && !n.x && !n.y;
}
function xl(n) {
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
return bo(this);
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
function wo(n, t, e) {
let i;
try {
if (i = t(n.node), bo(i) && !xl(n.node)) throw new Error("Element not in the dom");
} catch {
i = e(n);
}
return i;
}
function _l() {
const e = wo(this, (i) => i.getBBox(), (i) => {
try {
const s = i.clone().addTo(At().svg).show(), o = s.node.getBBox();
return s.remove(), o;
} catch (s) {
throw new Error(`Getting bbox of element "${i.node.nodeName}" is not possible: ${s.toString()}`);
}
});
return new J(e);
}
function Sl(n) {
const i = wo(this, (o) => o.getBoundingClientRect(), (o) => {
throw new Error(`Getting rbox of element "${o.node.nodeName}" is not possible`);
}), s = new J(i);
return n ? s.transform(n.screenCTM().inverseO()) : s.addOffset();
}
function Al(n, t) {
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
var Mt = class extends Array {
constructor(n = [], ...t) {
if (super(n, ...t), typeof n == "number") return this;
this.length = 0, this.push(...n);
}
};
I([Mt], {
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
Mt.extend = function(n) {
n = n.reduce((t, e) => ((0, Wt.default)(ns).call(ns, e) || e[0] === "_" || (e in Array.prototype && (t["$" + e] = Array.prototype[e]), t[e] = function(...i) {
return this.each(e, ...i);
}), t), {}), I([Mt], n);
};
function Wn(n) {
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
const i = t.match(Ka);
return i ? i[1].slice(1) : null;
}
function vo(n, t) {
const e = `#${L.window.CSS.escape(t)}`;
return n.nodeType === 1 && n.matches(e) ? n : n.querySelector(e);
}
function Cl(n, t) {
const e = Wn(t);
return e ? vo(n.getRootNode(), e) : null;
}
function Le(n, t, e = `[${t}]`) {
const i = n.getAttribute("id"), s = n.getRootNode();
if (!i || vo(s, i) !== n) return new Mt();
const o = [];
s.nodeType === 1 && s.matches(e) && Wn(s.getAttribute(t)) === i && o.push(et(s));
for (const r of s.querySelectorAll(e)) Wn(r.getAttribute(t)) === i && o.push(et(r));
return new Mt(o);
}
function Ml(n, t) {
return new Mt(Ai((t || L.document).querySelectorAll(n), function(e) {
return et(e);
}));
}
function Tl(n) {
return Ml(n, this.node);
}
function El(n) {
return et(this.node.querySelector(n));
}
let kl = 0;
const Xn = /* @__PURE__ */ new WeakMap(), qn = /* @__PURE__ */ new WeakMap(), Vn = () => /* @__PURE__ */ Object.create(null);
function ki(n) {
const t = n.getEventHolder();
let e = Xn.get(t);
return e || (e = Vn(), Xn.set(t, e)), e;
}
function Ri(n) {
return n.getEventTarget();
}
function Rl(n) {
Xn.delete(n.getEventHolder());
}
function Ct(n, t, e, i, s) {
const o = e.bind(i || n), r = s || !1, a = tt(n), l = ki(a), c = Ri(a);
t = Array.isArray(t) ? t : t.split(Et);
let h = qn.get(e);
h || (h = ++kl, qn.set(e, h)), t.forEach(function(d) {
const u = d.split(".")[0], f = d.split(".")[1] || "*";
l[u] = l[u] || Vn(), l[u][f] = l[u][f] || Vn(), l[u][f][h] = l[u][f][h] || [], l[u][f][h].push({
listener: o,
options: r
}), c.addEventListener(u, o, r);
});
}
function V(n, t, e, i) {
const s = tt(n), o = ki(s), r = Ri(s);
typeof e == "function" && (e = qn.get(e), !e) || (t = Array.isArray(t) ? t : (t || "").split(Et), t.forEach(function(a) {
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
function Nl(n, t, e, i) {
const s = Ri(n);
return t instanceof L.window.Event || (t = new L.window.CustomEvent(t, {
detail: e,
cancelable: !0,
...i
})), s.dispatchEvent(t), t;
}
var De = class extends Mi {
addEventListener() {
}
dispatch(n, t, e) {
return Nl(this, n, t, e);
}
dispatchEvent(n) {
const t = ki(this)[n.type];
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
return Ct(this, n, t, e, i), this;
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
}, Ol = {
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
return e = Array.isArray(t) ? t[1] : e, t = Array.isArray(t) ? t[0] : t, this.value = 0, this.unit = e || "", typeof t == "number" ? this.value = isNaN(t) ? 0 : isFinite(t) ? t : t < 0 ? -34e37 : 34e37 : typeof t == "string" ? (e = t.match(go), e && (this.value = parseFloat(e[1]), e[5] === "%" ? this.value /= 100 : e[5] === "s" && (this.value *= 1e3), this.unit = e[5])) : t instanceof ft && (this.value = t.valueOf(), this.unit = t.unit), this;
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
const Pl = /* @__PURE__ */ new Set([
"fill",
"stroke",
"color",
"bgcolor",
"stop-color",
"flood-color",
"lighting-color"
]), xo = [];
function Il(n) {
xo.push(n);
}
function Ll(n, t, e) {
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
return t = this.node.getAttribute(n), t == null ? Ol[n] : es.test(t) ? parseFloat(t) : t;
t = xo.reduce((i, s) => s(n, i, this), t), typeof t == "number" ? t = new G(t) : Pl.has(n) && bt.isColor(t) ? t = new bt(t) : t.constructor === Array && (t = new le(t)), n === "leading" ? this.leading && this.leading(t) : typeof e == "string" ? this.node.setAttributeNS(e, n, t.toString()) : this.node.setAttribute(n, t.toString()), this.rebuild && (n === "font-size" || n === "x") && this.rebuild();
}
}
return this;
}
var Dt = class _o extends De {
constructor(t, e) {
super(), this.node = t, this.type = t.nodeName, e && t !== e && this.attr(e);
}
add(t, e) {
return t = tt(t), t.removeNamespace && this.node instanceof L.window.SVGElement && t.removeNamespace(), e == null ? this.node.appendChild(t.node) : t.node !== this.node.childNodes[e] && this.node.insertBefore(t.node, this.node.childNodes[e]), this;
}
addTo(t, e) {
return tt(t).put(this, e);
}
children() {
return new Mt(Ai(this.node.children, function(t) {
return et(t);
}));
}
clear() {
for (; this.node.hasChildNodes(); ) this.node.removeChild(this.node.lastChild);
return this;
}
clone(t = !0, e = !0) {
this.writeDataToDom();
let i = this.node.cloneNode(t);
return e && (i = mo(i)), new this.constructor(i);
}
each(t, e) {
const i = this.children();
let s, o;
for (s = 0, o = i.length; s < o; s++)
t.apply(i[s], [s, i]), e && i[s].each(t, e);
return this;
}
element(t, e) {
return this.put(new _o(Ae(t), e));
}
first() {
return et(this.node.firstChild);
}
get(t) {
return et(this.node.childNodes[t]);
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
return this.xml(t, e, Pa);
}
id(t) {
return typeof t > "u" && !this.node.id && (this.node.id = Je(this.type)), this.attr("id", t);
}
index(t) {
return [].slice.call(this.node.childNodes).indexOf(t.node);
}
last() {
return et(this.node.lastChild);
}
matches(t) {
const e = this.node, i = e.matches || e.matchesSelector || e.msMatchesSelector || e.mozMatchesSelector || e.webkitMatchesSelector || e.oMatchesSelector || null;
return i && i.call(e, t);
}
parent(t) {
let e = this;
if (!e.node.parentNode) return null;
if (e = et(e.node.parentNode), !t) return e;
do
if (typeof t == "string" ? e.matches(t) : e instanceof t) return e;
while (e = et(e.node.parentNode));
return e;
}
put(t, e) {
return t = tt(t), this.add(t, e), t;
}
putIn(t, e) {
return tt(t).add(this, e);
}
remove() {
return this.parent() && this.parent().removeElement(this), this;
}
removeElement(t) {
return this.node.removeChild(t.node), this;
}
replace(t) {
return t = tt(t), this.node.parentNode && this.node.parentNode.replaceChild(t.node, this.node), t;
}
round(t = 2, e = null) {
const i = 10 ** t, s = this.attr(e);
for (const o in s) typeof s[o] == "number" && (s[o] = Math.round(s[o] * i) / i);
return this.attr(s), this;
}
svg(t, e) {
return this.xml(t, e, Ci);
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
if (a = et(a.node.cloneNode(!0)), e) {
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
attr: Ll,
find: Tl,
findOne: El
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
t || (n = n && tt(n).node);
const s = new Mt();
let o = this;
for (; (o = o.parent()) && o.node !== L.document && o.node.nodeName !== "#document-fragment" && (s.push(o), !(!t && o.node === n || t && o.matches(n))); )
if (i && o.node === i) return null;
return s;
}
reference(n) {
if (n = this.attr(n), !n) return null;
const t = Cl(this.node, n);
return t ? tt(t) : null;
}
root() {
const n = this.parent(La(Ti));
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
return Oa(this, this.dom, n), super.writeDataToDom();
}
x(n) {
return this.attr("x", n);
}
y(n) {
return this.attr("y", n);
}
};
I(ht, {
bbox: _l,
rbox: Sl,
inside: Al,
point: bl,
ctm: wl,
screenCTM: vl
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
function Dl() {
return this.attr("transform", null);
}
function Gl() {
return (this.attr("transform") || "").split(Qa).slice(0, -1).map(function(n) {
const t = n.trim().split("(");
return [t[0].trim(), t[1].split(Et).map(function(e) {
return parseFloat(e);
})];
}).reverse().reduce(function(n, t) {
return t[0] === "matrix" ? n.lmultiply(O.fromArray(t[1])) : n[t[0]].apply(n, t[1]);
}, new O());
}
function zl(n, t) {
if (this === n) return this;
if (Un(this.node)) return this.addTo(n, t);
const e = this.screenCTM(), i = n.screenCTM().inverse();
return this.addTo(n, t).untransform().transform(i.multiply(e)), this;
}
function Bl(n) {
return this.toParent(this.root(), n);
}
function Fl(n, t) {
if (n == null || typeof n == "string") {
const i = new O(this).decompose();
return n == null ? i : i[n];
}
O.isMatrixLike(n) || (n = {
...n,
origin: Yn(n, this)
});
const e = new O(t === !0 ? this : t || !1).transform(n);
return this.attr("transform", e);
}
P("Element", {
untransform: Dl,
matrixify: Gl,
toParent: zl,
toRoot: Bl,
transform: Fl
});
var dt = class So extends ht {
flatten() {
return this.each(function() {
if (this instanceof So) return this.flatten().ungroup();
}), this;
}
ungroup(t = this.parent(), e = t.index(this)) {
return e = e === -1 ? t.children().length : e, this.each(function(i, s) {
return s[s.length - i - 1].toParent(t, e);
}), this.remove();
}
};
D(dt, "Container");
var Ni = class extends dt {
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
D(Ni, "Defs");
var rt = class extends ht {
};
D(rt, "Shape");
var Hl = /* @__PURE__ */ he({
cx: () => Mo,
cy: () => To,
height: () => ko,
rx: () => Oi,
ry: () => Pi,
width: () => Eo,
x: () => Ao,
y: () => Co
});
function Oi(n) {
return this.attr("rx", n);
}
function Pi(n) {
return this.attr("ry", n);
}
function Ao(n) {
return n == null ? this.cx() - this.rx() : this.cx(n + this.rx());
}
function Co(n) {
return n == null ? this.cy() - this.ry() : this.cy(n + this.ry());
}
function Mo(n) {
return this.attr("cx", n);
}
function To(n) {
return this.attr("cy", n);
}
function Eo(n) {
return n == null ? this.rx() * 2 : this.rx(new G(n).divide(2));
}
function ko(n) {
return n == null ? this.ry() * 2 : this.ry(new G(n).divide(2));
}
var Ge = class extends rt {
constructor(n, t = n) {
super($("ellipse", n), t);
}
size(n, t) {
const e = Zt(this, n, t);
return this.rx(new G(e.width).divide(2)).ry(new G(e.height).divide(2));
}
};
I(Ge, Hl);
P("Container", { ellipse: H(function(n = 0, t = n) {
return this.put(new Ge()).size(n, t).move(0, 0);
}) });
D(Ge, "Ellipse");
var Ro = class extends Dt {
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
D(Ro, "Fragment");
var $l = /* @__PURE__ */ he({
from: () => No,
to: () => Oo
});
function No(n, t) {
return (this._element || this).type === "radialGradient" ? this.attr({
fx: new G(n),
fy: new G(t)
}) : this.attr({
x1: new G(n),
y1: new G(t)
});
}
function Oo(n, t) {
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
I(ze, $l);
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
var dn = class extends rt {
constructor(t, e = t) {
super($("image", t), e);
}
load(t, e) {
if (!t) return this;
const i = new L.window.Image();
return Ct(i, "load", function(s) {
const o = this.parent(Ce);
this.width() === 0 && this.height() === 0 && this.size(i.width, i.height), o instanceof Ce && o.width() === 0 && o.height() === 0 && o.size(this.width(), this.height()), typeof e == "function" && e.call(this, s);
}, this), Ct(i, "load error", function() {
V(i);
}), this.attr("href", i.src = t, Ie);
}
};
Il(function(n, t, e) {
return (n === "fill" || n === "stroke") && tl.test(t) && (t = e.root().defs().image(t)), t instanceof dn && (t = e.root().defs().pattern(0, 0, (i) => {
i.add(t);
})), t;
});
P({ Container: { image: H(function(n, t) {
return this.put(new dn()).size(0, 0).load(n, t);
}) } });
D(dn, "Image");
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
}, Ii = /* @__PURE__ */ he({
MorphArray: () => jl,
height: () => Xl,
width: () => Wl,
x: () => Yl,
y: () => Ul
});
const jl = Gt;
function Yl(n) {
return n == null ? this.bbox().x : this.move(n, this.bbox().y);
}
function Ul(n) {
return n == null ? this.bbox().y : this.move(this.bbox().x, n);
}
function Wl(n) {
const t = this.bbox();
return n == null ? t.width : this.size(n, t.height);
}
function Xl(n) {
const t = this.bbox();
return n == null ? t.height : this.size(t.width, n);
}
var Me = class extends rt {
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
I(Me, Ii);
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
const ql = {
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
var Li = class {
done() {
return !1;
}
}, Zn = class extends Li {
constructor(n = me.ease) {
super(), this.ease = ql[n] || n;
}
step(n, t, e) {
return typeof n != "number" ? e < 1 ? n : t : n + (t - n) * this.ease(e);
}
}, en = class extends Li {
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
var Vl = class extends en {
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
I(Vl, {
duration: oe("_duration", ss),
overshoot: oe("_overshoot", ss)
});
var Zl = class extends en {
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
I(Zl, {
windup: oe("_windup"),
p: oe("P"),
i: oe("I"),
d: oe("D")
});
const Kl = {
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
}, Kn = {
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
}, xn = "mlhvqtcsaz".split("");
for (let n = 0, t = xn.length; n < t; ++n) Kn[xn[n]] = /* @__PURE__ */ function(e) {
return function(i, s, o) {
if (e === "H") i[0] = i[0] + s.x;
else if (e === "V") i[0] = i[0] + s.y;
else if (e === "A")
i[5] = i[5] + s.x, i[6] = i[6] + s.y;
else for (let r = 0, a = i.length; r < a; ++r) i[r] = i[r] + (r % 2 ? s.y : s.x);
return Kn[e](i, s, o);
};
}(xn[n].toUpperCase());
function Ql(n) {
return Kn[n.segment[0]](n.segment.slice(1), n.p, n.p0);
}
function Qn(n) {
return n.segment.length && n.segment.length - 1 === Kl[n.segment[0].toUpperCase()];
}
function Jl(n, t) {
n.inNumber && Ut(n, !1);
const e = Ei.test(t);
if (e) n.segment = [t];
else {
const i = n.lastCommand, s = i.toLowerCase();
n.segment = [s === "m" ? i === s ? "l" : "L" : i];
}
return n.inSegment = !0, n.lastCommand = n.segment[0], e;
}
function Ut(n, t) {
if (!n.inNumber) throw new Error("Parser Error");
n.number && n.segment.push(parseFloat(n.number)), n.inNumber = t, n.number = "", n.pointSeen = !1, n.hasExponent = !1, Qn(n) && Jn(n);
}
function Jn(n) {
n.inSegment = !1, n.absolute && (n.segment = Ql(n)), n.segments.push(n.segment);
}
function tc(n) {
if (!n.segment.length) return !1;
const t = n.segment[0].toUpperCase() === "A", e = n.segment.length;
return t && (e === 4 || e === 5);
}
function ec(n) {
return n.lastToken.toUpperCase() === "E";
}
const nc = /* @__PURE__ */ new Set([
" ",
",",
"	",
`
`,
"\r",
"\f"
]);
function ic(n, t = !0) {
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
if (!(!s.inSegment && Jl(s, i))) {
if (i === ".") {
if (s.pointSeen || s.hasExponent) {
Ut(s, !1), --e;
continue;
}
s.inNumber = !0, s.pointSeen = !0, s.number += i;
continue;
}
if (!isNaN(parseInt(i))) {
if (s.number === "0" || tc(s)) {
s.inNumber = !0, s.number = i, Ut(s, !0);
continue;
}
s.inNumber = !0, s.number += i;
continue;
}
if (nc.has(i)) {
s.inNumber && Ut(s, !1);
continue;
}
if (i === "-" || i === "+") {
if (s.inNumber && !ec(s)) {
Ut(s, !1), --e;
continue;
}
s.number += i, s.inNumber = !0;
continue;
}
if (i.toUpperCase() === "E") {
s.number += i, s.hasExponent = !0;
continue;
}
if (Ei.test(i)) {
if (s.inNumber) Ut(s, !1);
else if (Qn(s)) Jn(s);
else throw new Error("parser Error");
--e;
}
}
return s.inNumber && Ut(s, !1), s.inSegment && Qn(s) && Jn(s), s.segments;
}
function sc(n) {
let t = "";
for (let e = 0, i = n.length; e < i; e++)
t += n[e][0], n[e][1] != null && (t += n[e][1], n[e][2] != null && (t += " ", t += n[e][2], n[e][3] != null && (t += " ", t += n[e][3], t += " ", t += n[e][4], n[e][5] != null && (t += " ", t += n[e][5], t += " ", t += n[e][6], n[e][7] != null && (t += " ", t += n[e][7])))));
return t + " ";
}
var zt = class extends le {
bbox() {
return At().path.setAttribute("d", this.toString()), new J(At.nodes.path.getBBox());
}
move(n, t) {
const e = this.bbox();
if (n -= e.x, t -= e.y, !isNaN(n) && !isNaN(t)) for (let i, s = this.length - 1; s >= 0; s--)
i = this[s][0], i === "M" || i === "L" || i === "T" ? (this[s][1] += n, this[s][2] += t) : i === "H" ? this[s][1] += n : i === "V" ? this[s][1] += t : i === "C" || i === "S" || i === "Q" ? (this[s][1] += n, this[s][2] += t, this[s][3] += n, this[s][4] += t, i === "C" && (this[s][5] += n, this[s][6] += t)) : i === "A" && (this[s][6] += n, this[s][7] += t);
return this;
}
parse(n = "M0 0") {
return Array.isArray(n) && (n = Array.prototype.concat.apply([], n).toString()), ic(n);
}
size(n, t) {
const e = this.bbox();
let i, s;
for (e.width = e.width === 0 ? 1 : e.width, e.height = e.height === 0 ? 1 : e.height, i = this.length - 1; i >= 0; i--)
s = this[i][0], s === "M" || s === "L" || s === "T" ? (this[i][1] = (this[i][1] - e.x) * n / e.width + e.x, this[i][2] = (this[i][2] - e.y) * t / e.height + e.y) : s === "H" ? this[i][1] = (this[i][1] - e.x) * n / e.width + e.x : s === "V" ? this[i][1] = (this[i][1] - e.y) * t / e.height + e.y : s === "C" || s === "S" || s === "Q" ? (this[i][1] = (this[i][1] - e.x) * n / e.width + e.x, this[i][2] = (this[i][2] - e.y) * t / e.height + e.y, this[i][3] = (this[i][3] - e.x) * n / e.width + e.x, this[i][4] = (this[i][4] - e.y) * t / e.height + e.y, s === "C" && (this[i][5] = (this[i][5] - e.x) * n / e.width + e.x, this[i][6] = (this[i][6] - e.y) * t / e.height + e.y)) : s === "A" && (this[i][1] = this[i][1] * n / e.width, this[i][2] = this[i][2] * t / e.height, this[i][6] = (this[i][6] - e.x) * n / e.width + e.x, this[i][7] = (this[i][7] - e.y) * t / e.height + e.y);
return this;
}
toString() {
return sc(this);
}
};
const Po = (n) => {
const t = typeof n;
return t === "number" ? G : t === "string" ? bt.isColor(n) ? bt : Et.test(n) ? Ei.test(n) ? zt : le : go.test(n) ? G : ti : Di.indexOf(n.constructor) > -1 ? n.constructor : Array.isArray(n) ? le : t === "object" ? Te : ti;
};
var Pt = class {
constructor(n) {
this._stepper = n || new Zn("-"), this._from = null, this._to = null, this._type = null, this._context = null, this._morphObj = null;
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
this._type || this.type(Po(n));
let t = new this._type(n);
return this._type === bt && (t = this._to ? t[this._to[4]]() : this._from ? t[this._from[4]]() : t), this._type === Te && (t = this._to ? t.align(this._to) : this._from ? t.align(this._from) : t), t = t.toConsumable(), this._morphObj = this._morphObj || new this._type(), this._context = this._context || Array.apply(null, Array(t.length)).map(Object).map(function(e) {
return e.done = !0, e;
}), t;
}
}, ti = class {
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
}, ve = class Io {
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
}), Object.assign(this, Io.defaults, t), this;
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
const oc = (n, t) => n[0] < t[0] ? -1 : n[0] > t[0] ? 1 : 0;
var Te = class {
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
const i = Po(n[e]), s = new i(n[e]).toArray();
t.push([
e,
i,
s.length,
...s
]);
}
return t.sort(oc), this.values = t.reduce((e, i) => e.concat(i), []), this;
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
const Di = [
ti,
ve,
Te
];
function rc(n = []) {
Di.push(...[].concat(n));
}
function ac() {
I(Di, {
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
var de = class extends rt {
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
var Lo = /* @__PURE__ */ he({
array: () => lc,
clear: () => cc,
move: () => hc,
plot: () => dc,
size: () => uc
});
function lc() {
return this._array || (this._array = new Gt(this.attr("points")));
}
function cc() {
return delete this._array, this;
}
function hc(n, t) {
return this.attr("points", this.array().move(n, t));
}
function dc(n) {
return n == null ? this.array() : this.clear().attr("points", typeof n == "string" ? n : this._array = new Gt(n));
}
function uc(n, t) {
const e = Zt(this, n, t);
return this.attr("points", this.array().size(e.width, e.height));
}
var Be = class extends rt {
constructor(n, t = n) {
super($("polygon", n), t);
}
};
P({ Container: { polygon: H(function(n) {
return this.put(new Be()).plot(n || new Gt());
}) } });
I(Be, Ii);
I(Be, Lo);
D(Be, "Polygon");
var Fe = class extends rt {
constructor(n, t = n) {
super($("polyline", n), t);
}
};
P({ Container: { polyline: H(function(n) {
return this.put(new Fe()).plot(n || new Gt());
}) } });
I(Fe, Ii);
I(Fe, Lo);
D(Fe, "Polyline");
var He = class extends rt {
constructor(n, t = n) {
super($("rect", n), t);
}
};
I(He, {
rx: Oi,
ry: Pi
});
P({ Container: { rect: H(function(n, t) {
return this.put(new He()).size(n, t);
}) } });
D(He, "Rect");
var _n = class {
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
frames: new _n(),
timeouts: new _n(),
immediates: new _n(),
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
}, fc = function(n) {
const t = n.start, e = n.runner.duration();
return {
start: t,
duration: e,
end: t + e,
runner: n.runner
};
}, pc = function() {
const n = L.window;
return (n.performance || n.Date).now();
};
var Do = class extends De {
constructor(n = pc) {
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
if (n == null) return this._runners.map(fc);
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
return n == null ? (this._timeline = this._timeline || new Do(), this._timeline) : (this._timeline = n, this);
} } });
var Tt = class Ze extends De {
constructor(t) {
super(), this.id = Ze.id++, t = t ?? me.duration, t = typeof t == "function" ? new en(t) : t, this._element = null, this._timeline = null, this._runnerInfo = null, this.done = !1, this._queue = [], this._duration = typeof t == "number" && t, this._isDeclarative = t instanceof en, this._stepper = this._isDeclarative ? t : new Zn(), this._history = {}, this.enabled = !0, this._time = 0, this._lastTime = 0, this._reseted = !0, this.transforms = new O(), this._isAbsoluteTransform = !1, this._hasTransform = !1, this._transformInitialised = !1, this._transformActive = !1, this._retired = !1, this._reverse = !1, this._swing = !1, this._wait = 0, this._times = 1, this._persist = this._isDeclarative ? !0 : null;
}
static sanitise(t, e, i) {
let s = 1, o = !1, r = 0;
return t = t ?? me.duration, e = e ?? me.delay, i = i || "last", typeof t == "object" && !(t instanceof Li) && (e = t.delay ?? e, i = t.when ?? i, o = t.swing || o, s = t.times ?? s, r = t.wait ?? r, t = t.duration ?? me.duration), {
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
return this._stepper = new Zn(t), this;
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
if (t instanceof Do || (i = e, e = t, t = this.timeline()), !t) throw Error("Runner cannot be scheduled without timeline");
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
Tt.id = 0;
var ei = class {
constructor(n = new O(), t = -1, e = !0, i = !1) {
this.transforms = n, this.id = t, this.done = e, this._isAbsoluteTransform = i, this._transformActive = !0, this._retired = !0;
}
};
I([Tt, ei], { mergeWith(n) {
return new ei(this._isAbsoluteTransform ? this.transforms : n.transforms.lmultiply(this.transforms), n.id, !0, n._isAbsoluteTransform || this._isAbsoluteTransform);
} });
const Go = (n, t) => n.lmultiplyO(t), zo = (n) => n.transforms, mc = (n) => n._transformActive;
function Bo(n) {
const t = n.filter(mc);
let e = 0;
for (let i = 0; i < t.length; ++i) t[i]._isAbsoluteTransform && (e = i);
return t.slice(e);
}
function gc() {
const n = Bo(this._transformationRunners.runners).map(zo).reduce(Go, new O());
this.transform(n), this._transformationRunners.merge(), this._transformationRunners.length() === 1 && (this._frameId = null);
}
var yc = class {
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
const i = Tt.sanitise(n, t, e), s = this.timeline();
return new Tt(i.duration).loop(i).element(this).timeline(s.play()).schedule(i.delay, i.when);
},
delay(n, t) {
return this.animate(0, n, t);
},
_currentTransform(n) {
const t = this._transformationRunners.runners, e = t.indexOf(n);
return Bo(t.slice(0, e + 1)).map(zo).reduce(Go, new O());
},
_addRunner(n) {
this._transformationRunners.length() === 1 && this._transformationRunners.runners[0].id === -1 && (this._transformationRunners.runners[0].transforms = new O(this)), this._transformationRunners.add(n), z.cancelImmediate(this._frameId), this._frameId = z.immediate(gc.bind(this));
},
_prepareRunner() {
this._frameId == null && (this._transformationRunners = new yc().add(new ei(new O(this))));
}
} });
const bc = (n, t) => n.filter((e) => !(0, Wt.default)(t).call(t, e));
I(Tt, {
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
const l = bc(Object.keys(a), r);
if (l.length && o.from() != null) {
const h = this.element()[n](l), d = new Te(o.from()).valueOf();
Object.assign(d, h), o.from(d);
}
const c = new Te(o.to()).valueOf();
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
a = a || this.element(), r = r || Yn(n, a), h = new O(t ? void 0 : a), a._addRunner(this);
}
function u(p) {
t || this.clearTransform();
const { x: m, y: g } = new Y(r).transform(a._currentTransform(this)), y = {
...n,
origin: [m, g]
};
y.relative === !0 && delete y.relative;
let b = new O(y), w = this._isDeclarative && l ? l : h, v = s;
if (e) {
const S = b.decompose(m, g), T = w.decompose(m, g);
if (!new ve(S).toArray().concat(new ve(T).toArray()).every(Number.isFinite)) v = o;
else {
b = S, w = T;
const _ = b.rotate, A = w.rotate, C = [
_ - 360,
_,
_ + 360
], M = C.map((B) => Math.abs(B - A)), R = Math.min(...M), N = M.indexOf(R);
b.rotate = C[N];
}
}
t && v === s && (i || (b.rotate = n.rotate || 0), this._isDeclarative && c && (w.rotate = c)), v.from(w), v.to(b);
const x = v.at(p);
return c = x.rotate, l = new O(x), this.addTransform(l), a._addRunner(this), v.done();
}
function f(p) {
r = Yn(p, a), n = { ...p };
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
I(Tt, {
rx: Oi,
ry: Pi,
from: No,
to: Oo
});
D(Tt, "Runner");
var un = class extends dt {
constructor(n, t = n) {
super($("svg", n), t), this.namespace();
}
defs() {
return this.isRoot() ? et(this.node.querySelector("defs")) || this.put(new Ni()) : this.root().defs();
}
isRoot() {
return !this.node.parentNode || !(this.node.parentNode instanceof L.window.SVGElement) && this.node.parentNode.nodeName !== "#document-fragment";
}
namespace() {
return this.isRoot() ? this.attr({
xmlns: Ci,
version: "1.1"
}).attr("xmlns:xlink", Ie, bn) : this.root().namespace();
}
removeNamespace() {
return this.attr({
xmlns: null,
version: null
}).attr("xmlns:xlink", null, bn).attr("xmlns:svgjs", null, bn);
}
root() {
return this.isRoot() ? this : super.root();
}
};
P({ Container: { nested: H(function() {
return this.put(new un());
}) } });
D(un, "Svg", !0);
var Gi = class extends dt {
constructor(n, t = n) {
super($("symbol", n), t);
}
};
P({ Container: { symbol: H(function() {
return this.put(new Gi());
}) } });
D(Gi, "Symbol");
var Fo = /* @__PURE__ */ he({
amove: () => kc,
ax: () => Tc,
ay: () => Ec,
build: () => Rc,
center: () => Mc,
cx: () => Ac,
cy: () => Cc,
length: () => vc,
move: () => Sc,
plain: () => wc,
x: () => xc,
y: () => _c
});
function wc(n) {
return this._build === !1 && this.clear(), this.node.appendChild(L.document.createTextNode(n)), this;
}
function vc() {
return this.node.getComputedTextLength();
}
function xc(n, t = this.bbox()) {
return n == null ? t.x : this.attr("x", this.attr("x") + n - t.x);
}
function _c(n, t = this.bbox()) {
return n == null ? t.y : this.attr("y", this.attr("y") + n - t.y);
}
function Sc(n, t, e = this.bbox()) {
return this.x(n, e).y(t, e);
}
function Ac(n, t = this.bbox()) {
return n == null ? t.cx : this.attr("x", this.attr("x") + n - t.cx);
}
function Cc(n, t = this.bbox()) {
return n == null ? t.cy : this.attr("y", this.attr("y") + n - t.cy);
}
function Mc(n, t, e = this.bbox()) {
return this.cx(n, e).cy(t, e);
}
function Tc(n) {
return this.attr("x", n);
}
function Ec(n) {
return this.attr("y", n);
}
function kc(n, t) {
return this.ax(n).ay(t);
}
function Rc(n) {
return this._build = !!n, this;
}
var gt = class extends rt {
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
if (Un(this.node)) return;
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
if (t[i].nodeName === "textPath" || Un(t[i])) {
i === 0 && (e = i + 1);
continue;
}
i !== e && t[i].nodeType !== 3 && et(t[i]).dom.newLined === !0 && (n += `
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
I(gt, Fo);
P({ Container: {
text: H(function(n = "") {
return this.put(new gt()).text(n);
}),
plain: H(function(n = "") {
return this.put(new gt()).plain(n);
})
} });
D(gt, "Text");
var fn = class extends rt {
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
I(fn, Fo);
P({
Tspan: { tspan: H(function(n = "") {
const t = new fn();
return this._build || this.clear(), this.put(t).text(n);
}) },
Text: { newLine: function(n = "") {
return this.tspan(n).newLine();
} }
});
D(fn, "Tspan");
var pn = class extends rt {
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
I(pn, {
x: Ao,
y: Co,
cx: Mo,
cy: To,
width: Eo,
height: ko
});
P({ Container: { circle: H(function(n = 0) {
return this.put(new pn()).size(n).move(0, 0);
}) } });
D(pn, "Circle");
var ni = class extends dt {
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
return this.defs().put(new ni());
}) },
Element: {
clipper() {
return this.reference("clip-path");
},
clipWith(n) {
const t = n instanceof ni ? n : this.parent().clip().add(n);
return this.attr("clip-path", "url(#" + t.id() + ")");
},
unclip() {
return this.attr("clip-path", null);
}
}
});
D(ni, "ClipPath");
var Ho = class extends ht {
constructor(n, t = n) {
super($("foreignObject", n), t);
}
};
P({ Container: { foreignObject: H(function(n, t) {
return this.put(new Ho()).size(n, t);
}) } });
D(Ho, "ForeignObject");
var $o = /* @__PURE__ */ he({
dmove: () => Nc,
dx: () => Oc,
dy: () => Pc,
height: () => Ic,
move: () => Lc,
size: () => Dc,
width: () => Gc,
x: () => zc,
y: () => Bc
});
function Nc(n, t) {
return this.children().forEach((e) => {
let i;
try {
i = e.node instanceof Ia().SVGSVGElement ? new J(e.attr([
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
function Oc(n) {
return this.dmove(n, 0);
}
function Pc(n) {
return this.dmove(0, n);
}
function Ic(n, t = this.bbox()) {
return n == null ? t.height : this.size(t.width, n, t);
}
function Lc(n = 0, t = 0, e = this.bbox()) {
const i = n - e.x, s = t - e.y;
return this.dmove(i, s);
}
function Dc(n, t, e = this.bbox()) {
const i = Zt(this, n, t, e), s = i.width / e.width, o = i.height / e.height;
return this.children().forEach((r) => {
const a = new Y(e).transform(new O(r).inverse());
r.scale(s, o, a.x, a.y);
}), this;
}
function Gc(n, t = this.bbox()) {
return n == null ? t.width : this.size(n, t.height, t);
}
function zc(n, t = this.bbox()) {
return n == null ? t.x : this.move(n, t.y, t);
}
function Bc(n, t = this.bbox()) {
return n == null ? t.y : this.move(t.x, n, t);
}
var mn = class extends dt {
constructor(n, t = n) {
super($("g", n), t);
}
};
I(mn, $o);
P({ Container: { group: H(function() {
return this.put(new mn());
}) } });
D(mn, "G");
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
I(nn, $o);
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
var ii = class extends dt {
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
return this.defs().put(new ii());
}) },
Element: {
masker() {
return this.reference("mask");
},
maskWith(n) {
const t = n instanceof ii ? n : this.parent().mask().add(n);
return this.attr("mask", "url(#" + t.id() + ")");
},
unmask() {
return this.attr("mask", null);
}
}
});
D(ii, "Mask");
var jo = class extends ht {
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
return this.put(new jo()).update(n, t, e);
} } });
D(jo, "Stop");
function Fc(n, t) {
if (!n) return "";
if (!t) return n;
let e = n + "{";
for (const i in t) e += fo(i) + ":" + t[i] + ";";
return e += "}", e;
}
var si = class extends ht {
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
return this.addText(Fc(n, t));
}
};
P("Dom", {
style(n, t) {
return this.put(new si()).rule(n, t);
},
fontface(n, t, e) {
return this.put(new si()).font(n, t, e);
}
});
D(si, "Style");
var zi = class extends gt {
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
const e = new zi();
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
zi.prototype.MorphArray = zt;
D(zi, "TextPath");
var Yo = class extends rt {
constructor(n, t = n) {
super($("use", n), t);
}
use(n, t) {
return this.attr("href", (t || "") + "#" + n, Ie);
}
};
P({ Container: { use: H(function(n, t) {
return this.put(new Yo()).use(n, t);
}) } });
D(Yo, "Use");
const Bi = tt;
I([
un,
Gi,
dn,
Ce,
tn
], st("viewbox"));
I([
Me,
Fe,
Be,
de
], st("marker"));
I(gt, st("Text"));
I(de, st("Path"));
I(Ni, st("Defs"));
I([gt, fn], st("Tspan"));
I([
He,
Ge,
ze,
Tt
], st("radius"));
I(De, st("EventTarget"));
I(Dt, st("Dom"));
I(ht, st("Element"));
I(rt, st("Shape"));
I([dt, Ro], st("Container"));
I(ze, st("Gradient"));
I(Tt, st("Runner"));
Mt.extend($r());
rc([
G,
bt,
J,
O,
le,
Gt,
zt,
Y
]);
ac();
var os = (n) => (n.changedTouches && (n = n.changedTouches[0]), {
x: n.clientX,
y: n.clientY
}), Hc = class {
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
Ct(window, e, this.drag, this, { passive: !1 }), Ct(window, i, this.endDrag, this, { passive: !1 }), this.el.fire("dragstart", {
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
this.el.type === "svg" ? mn.prototype.move.call(this.el, n, t) : this.el.move(n, t);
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
return (this.remember("_draggable") || new Hc(this)).init(n), this;
} });
var fe = (n) => n.touches || [{
clientX: n.clientX,
clientY: n.clientY
}];
I(un, { panZoom(n) {
if (this.off(".panZoom"), n === !1) return this;
n = n ?? {};
const t = n.zoomFactor ?? 2, e = n.zoomMin ?? Number.MIN_VALUE, i = n.zoomMax ?? Number.MAX_VALUE, s = n.wheelZoom ?? !0, o = n.pinchZoom ?? !0, r = n.panning ?? !0, a = n.panButton ?? 0, l = n.oneFingerPan ?? !1, c = n.margins ?? !1, h = n.wheelZoomDeltaModeLinePixels ?? 17, d = n.wheelZoomDeltaModeScreenPixels ?? 53;
let u, f, p = !1;
const m = this.viewbox(), g = (_) => {
if (!c) return _;
const { top: A, left: C, bottom: M, right: R } = c, { width: N, height: B } = this.attr(["width", "height"]), k = this.node.preserveAspectRatio.baseVal;
let j = 0, K = 0, ut = 0, vt = 0;
if (k.align !== k.SVG_PRESERVEASPECTRATIO_NONE) {
const at = N / B, $t = m.width / m.height;
if ($t !== at) {
const Kt = k.meetOrSlice !== k.SVG_MEETORSLICE_SLICE, _t = at > $t ? "width" : "height", Zi = _t === "width", Ki = Kt && Zi || !Kt && !Zi, Ir = Ki ? at / $t : $t / at, Ot = _[_t] - _[_t] * Ir;
Ki ? k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMIN || k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMID || k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMAX ? (j = Ot / 2, K = -Ot / 2) : k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMIN || k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMID || k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMAX ? K = -Ot : (k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMIN || k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMID || k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMAX) && (j = Ot) : k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMID || k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMID || k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMID ? (ut = Ot / 2, vt = -Ot / 2) : k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMIN || k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMIN || k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMIN ? vt = -Ot : (k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMAX || k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMAX || k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMAX) && (ut = Ot);
}
}
const Ht = m.width + m.x - C - j, Rt = m.x + R - _.width - K, xt = m.height + m.y - A - ut, Nt = m.y + M - _.height - vt;
return _.x = Math.min(Ht, Math.max(Rt, _.x)), _.y = Math.min(xt, Math.max(Nt, _.y)), _;
}, y = function(_) {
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
const R = g(this.viewbox());
this.viewbox(R);
}
this.dispatch("afterZoom", {
box: this.viewbox(),
focus: M
});
}, b = function(_) {
if (f = fe(_), f.length < 2) {
r && l && x.call(this, _);
return;
}
r && l && S.call(this, _), _.preventDefault(), !this.dispatch("pinchZoomStart", { event: _ }).defaultPrevented && (this.off("touchstart.panZoom", b), p = !0, Ct(document, "touchmove.panZoom", v, this, { passive: !1 }), Ct(document, "touchend.panZoom", w, this, { passive: !1 }));
}, w = function(_) {
_.preventDefault();
const A = fe(_);
A.length > 1 || (p = !1, this.dispatch("pinchZoomEnd", { event: _ }), V(document, "touchmove.panZoom", v), V(document, "touchend.panZoom", w), this.on("touchstart.panZoom", b), A.length && r && l && x.call(this, _));
}, v = function(_) {
_.preventDefault();
const A = fe(_), C = this.zoom();
let M = Math.sqrt(Math.pow(f[0].clientX - f[1].clientX, 2) + Math.pow(f[0].clientY - f[1].clientY, 2)) / Math.sqrt(Math.pow(A[0].clientX - A[1].clientX, 2) + Math.pow(A[0].clientY - A[1].clientY, 2));
(C < e && M > 1 || C > i && M < 1) && (M = 1);
const R = {
x: A[0].clientX + 0.5 * (A[1].clientX - A[0].clientX),
y: A[0].clientY + 0.5 * (A[1].clientY - A[0].clientY)
}, N = {
x: f[0].clientX + 0.5 * (f[1].clientX - f[0].clientX),
y: f[0].clientY + 0.5 * (f[1].clientY - f[0].clientY)
}, B = this.point(R.x, R.y), k = this.point(2 * R.x - N.x, 2 * R.y - N.y), j = new J(this.viewbox()).transform(new O().translate(-k.x, -k.y).scale(M, 0, 0).translate(B.x, B.y));
g(j), this.viewbox(j), f = A, this.dispatch("zoom", {
box: j,
focus: k
}), this.dispatch("afterZoom", {
box: this.viewbox(),
focus: k
});
}, x = function(_) {
_.type.indexOf("mouse") > -1 && _.button !== a && _.which !== a + 1 || (f = fe(_), !p && (this.dispatch("panStart", { event: _ }).defaultPrevented || (_.preventDefault(), this.off("mousedown.panZoom", x), u = {
x: f[0].clientX,
y: f[0].clientY
}, Ct(document, "touchmove.panZoom mousemove.panZoom", T, this, { passive: !1 }), Ct(document, "touchend.panZoom mouseup.panZoom", S, this, { passive: !1 }))));
}, S = function(_) {
_.preventDefault(), V(document, "touchmove.panZoom mousemove.panZoom", T), V(document, "touchend.panZoom mouseup.panZoom", S), this.on("mousedown.panZoom", x), this.dispatch("panEnd", { event: _ });
}, T = function(_) {
_.preventDefault();
const A = fe(_), C = {
x: A[0].clientX,
y: A[0].clientY
}, M = this.point(C.x, C.y), R = this.point(u.x, u.y), N = [R.x - M.x, R.y - M.y];
if (!N[0] && !N[1]) return;
const B = new J(this.viewbox()).transform(new O().translate(N[0], N[1]));
u = C, g(B), !this.dispatch("panning", {
box: B,
event: _
}).defaultPrevented && this.viewbox(B);
};
return s && this.on("wheel.panZoom", y, this, { passive: !1 }), o && this.on("touchstart.panZoom", b, this, { passive: !1 }), r && this.on("mousedown.panZoom", x, this, { passive: !1 }), this;
} });
const Ye = Object.freeze({ snap: 32, margin: 20, bend: 48, maxObstacles: 48 });
function Uo(n, t, e, i, s = 20) {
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
const $c = 12;
function jc() {
const n = globalThis.scheduler;
return typeof n?.yield == "function" ? n.yield() : typeof globalThis.MessageChannel == "function" ? new Promise((t) => {
const e = new globalThis.MessageChannel();
e.port1.onmessage = () => {
e.port1.close(), t();
}, e.port2.postMessage(null);
}) : new Promise((t) => setTimeout(t, 0));
}
const Yc = () => typeof globalThis.performance?.now == "function" ? globalThis.performance.now() : Date.now();
async function Wo(n, { pause: t = jc, now: e = Yc, budget: i = $c } = {}) {
let s = e(), o = 1;
for (const r of n) {
e() - s >= i && (await t(), s = e(), o += 1);
try {
r();
} catch (a) {
console.warn("[slatebox] a line could not draw again after a part of it arrived", a);
}
}
return o;
}
let oi = null, Sn = null;
const ri = /* @__PURE__ */ new Set();
function Xo() {
return Sn || (Sn = import("./canvas-handles-k0sKIotu.mjs").then((n) => oi = n)), Sn;
}
function Uc() {
const n = [...ri];
if (ri.clear(), !!n.length)
return Wo(n.map((t) => () => {
t.showHandles && t.connector?.node?.isConnected && t.update();
}));
}
function rs(n, t) {
if (oi) return oi.updateHandles(n, t);
n.showHandles && (ri.add(n), Xo().then(Uc, (e) => console.warn("[slatebox] a line's end handles could not load", e)));
}
function qo(n, t, { idleTimeout: e = 3e3, fallbackDelay: i = 200 } = {}) {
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
let Ee = null, An = null;
const ai = /* @__PURE__ */ new Set();
function Vo() {
return An || (An = import("./canvas-orthoRoute-DC8t4sr-.mjs").then(async ({ orthogonalPoints: n }) => {
Ee = { orthogonalPoints: n };
const t = [...ai];
return ai.clear(), await Wo(t), Ee;
})), An;
}
function Wc(n) {
Ee || ai.add(n);
}
function Xc(n) {
return Ee ? Ee.orthogonalPoints(n) : (Vo(), { points: Uo(n.start, n.end, n.c1, n.c2, n.curveRadius), routed: null });
}
qo(globalThis, () => {
Vo().catch(() => {
}), Xo().catch(() => {
});
});
const ie = (n) => {
if (typeof n == "number") return Math.round(n * 4194304) / 4194304;
if (!n || n.map) return n && n.map(ie);
const t = ie(n.x), e = ie(n.y);
return { ...n, x: t, y: e, width: ie(n.x + n.width) - t, height: ie(n.y + n.height) - e };
};
function qc(n) {
const t = n.p1, e = n.p2, i = n.c1, s = n.c2;
let o;
const r = e[0] - t[0], a = e[1] - t[1], l = Math.sqrt(r * r + a * a);
if (n.type === "curved" && l >= 1) {
const u = (w, v, x, S) => {
const T = Math.sqrt(w * w + v * v);
return T > 1e-4 ? [w / T, v / T] : u(x, S);
}, f = n.sourceAnchored && n.sourceNormal && n.sourceNormal() || u(t[0] - i[0], t[1] - i[1], r, a), p = n.targetAnchored && n.targetNormal && n.targetNormal() || u(e[0] - s[0], e[1] - s[1], -r, -a), m = typeof n.lineCurviness == "number" ? n.lineCurviness : 0.3, g = Math.max(20, l * (0.12 + m * 0.55)), y = [t[0] + f[0] * g, t[1] + f[1] * g], b = [e[0] + p[0] * g, e[1] + p[1] * g];
o = [
["M", t[0], t[1]],
n.lineCurveType === "quadratic" ? ["Q", (y[0] + b[0]) / 2, (y[1] + b[1]) / 2, e[0], e[1]] : ["C", y[0], y[1], b[0], b[1], e[0], e[1]]
];
} else if (n.type === "orthogonal") {
const [u, f, p, m, g, y, b] = ie([t, e, i, s, n.sourceBox, n.targetBox, n.obstacles]), w = b && g && y ? Xc({ source: g, target: y, start: u, end: f, c1: p, c2: m, curveRadius: n.curveRadius, boxes: b, startPinned: n.startPinned, endPinned: n.endPinned }) : { points: Uo(u, f, p, m, n.curveRadius) }, v = w.points.slice(), x = w.routed;
if (x && n.settle && v.length > 1) {
const S = (T, _, A, C) => {
const M = n.settle(A, C);
M && isFinite(M[0]) && isFinite(M[1]) && (v[T] = C === "left" || C === "right" ? [M[0], v[_][1]] : [v[_][0], M[1]]);
};
x.startMoved && S(0, 1, "source", x.startSide), x.endMoved && S(v.length - 1, v.length - 2, "target", x.endSide);
}
o = v.map((S, T) => [T === 0 ? "M" : "L", S[0], S[1]]);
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
function it(n, t) {
return { x: n, y: t };
}
function yt(n, t, e) {
return it(n.x + (t.x - n.x) * e, n.y + (t.y - n.y) * e);
}
function _e(n, t, e, i) {
return { kind: "cubic", start: n, first: t, second: e, end: i };
}
function ge(n, t) {
return _e(n, n, t, t);
}
function Vc(n, t, e, i, s, o, r) {
if (e = Math.abs(e), i = Math.abs(i), !e || !i || n.x === t.x && n.y === t.y) return ge(n, t);
const a = s * Math.PI / 180, l = Math.cos(a), c = Math.sin(a), h = (n.x - t.x) / 2, d = (n.y - t.y) / 2;
let u = (l * h + c * d) / e, f = (-c * h + l * d) / i;
const p = Math.max(1, Math.hypot(u, f));
e *= p, i *= p, u /= p, f /= p;
const m = u * u + f * f, g = (o === r ? -1 : 1) * Math.sqrt(Math.max(0, (1 - m) / m)), y = g * f, b = -g * u, w = it(e * l, e * c), v = it(-i * c, i * l), x = it(
(n.x + t.x) / 2 + y * w.x + b * v.x,
(n.y + t.y) / 2 + y * w.y + b * v.y
), S = Math.atan2(f - b, u - y);
let T = Math.atan2(-f - b, -u - y) - S;
return r && T < 0 && (T += xe), !r && T > 0 && (T -= xe), { kind: "arc", start: n, end: t, center: x, axisX: w, axisY: v, angle: S, sweep: T };
}
function Fi(n) {
const t = [];
let e = it(0, 0), i = e, s, o;
for (const r of new zt(n)) {
const a = r[0], l = r.slice(1), c = (u) => it(l[u], l[u + 1]);
let h, d;
switch (a) {
case "M":
i = c(0), h = { kind: "move", end: i };
break;
case "H":
h = ge(e, it(l[0], e.y));
break;
case "V":
h = ge(e, it(e.x, l[0]));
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
h = Vc(e, c(5), l[0], l[1], l[2], l[3], l[4]);
break;
default:
continue;
}
t.push(h), s = a === "C" || a === "S" ? h.second : void 0, o = d, e = h.end;
}
return t;
}
function Hi(n, t) {
return it(
n.center.x + n.axisX.x * Math.cos(t) + n.axisY.x * Math.sin(t),
n.center.y + n.axisX.y * Math.cos(t) + n.axisY.y * Math.sin(t)
);
}
function ls(n, t) {
return it(
-n.axisX.x * Math.sin(t) + n.axisY.x * Math.cos(t),
-n.axisX.y * Math.sin(t) + n.axisY.y * Math.cos(t)
);
}
function Zc(n, t, e, i) {
const s = -n + 3 * t - 3 * e + i, o = 2 * (n - 2 * t + e), r = t - n;
if (Math.abs(s) < Number.EPSILON * Math.max(1, Math.abs(o), Math.abs(r))) return o ? [-r / o] : [];
const a = o * o - 4 * s * r;
if (a < 0) return [];
const l = Math.sqrt(a);
return [(-o - l) / (2 * s), (-o + l) / (2 * s)];
}
function Zo(n, t) {
const e = yt(n.start, n.first, t), i = yt(n.first, n.second, t), s = yt(n.second, n.end, t);
return yt(yt(e, i, t), yt(i, s, t), t);
}
function Ko(n) {
let t = 1 / 0, e = 1 / 0, i = -1 / 0, s = -1 / 0;
function o(r) {
t = Math.min(t, r.x), i = Math.max(i, r.x), e = Math.min(e, r.y), s = Math.max(s, r.y);
}
n.length || o(it(0, 0));
for (const r of n)
if (o(r.end), r.kind !== "move") {
o(r.start);
for (const a of ["x", "y"])
if (r.kind === "cubic")
for (const l of Zc(r.start[a], r.first[a], r.second[a], r.end[a]))
l > 0 && l < 1 && o(Zo(r, l));
else {
const l = Math.atan2(r.axisY[a], r.axisX[a]);
for (const c of [l, l + Math.PI])
(Math.sign(r.sweep) * (c - r.angle) % xe + xe) % xe <= Math.abs(r.sweep) && o(Hi(r, c));
}
}
return { x: t, y: e, x2: i, y2: s, width: i - t, height: s - e, cx: (t + i) / 2, cy: (e + s) / 2 };
}
function Qo(n) {
return Ko(Fi(n));
}
function Kc(n, t) {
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
function Qc(n) {
const t = Math.max(1, Math.ceil(Math.abs(n.sweep) / (Math.PI / 4))), e = n.sweep / t, i = 4 / 3 * Math.tan(e / 4);
let s = n.start;
return Array.from({ length: t }, (o, r) => {
const a = n.angle + r * e, l = a + e, c = r === t - 1 ? n.end : Hi(n, l), h = ls(n, a), d = ls(n, l), u = _e(
s,
it(s.x + i * h.x, s.y + i * h.y),
it(c.x - i * d.x, c.y - i * d.y),
c
);
return s = c, u;
});
}
function Jc(n, t) {
const e = Fi(n), i = Ko(e), s = Kc(t, it(i.cx, i.cy)), o = (r) => new Y(r.x, r.y).transform(s).toArray().join(",");
return e.map((r) => r.kind === "move" ? "M" + o(r.end) : (r.kind === "arc" ? Qc(r) : [r]).map((l) => "C" + [l.first, l.second, l.end].map(o).join(",")).join("")).join("");
}
function Jo(n, t = 8) {
const e = [];
let i = 0;
for (const s of Fi(n)) {
if (s.kind === "move") {
i++;
continue;
}
for (let o = 0; o <= t; o++) {
const r = o / t;
e.push(s.kind === "cubic" ? Zo(s, r) : Hi(s, s.angle + s.sweep * r));
}
}
return { subpaths: i, points: e };
}
const th = 48, eh = 2048;
function nh(n) {
if (!n) return [];
let t = Jo(n, th).points;
const e = Math.ceil(t.length / eh);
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
function ih(n) {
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
function sh(n, t) {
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
const o = ih(i), r = s && s.getScreenCTM && s.getScreenCTM();
if (!s || !o || !r) return null;
const a = r.inverse().multiply(o), [l, c] = ke(n), h = t[0] - l, d = t[1] - c, u = Math.sqrt(h * h + d * d) || 1, f = h / u, p = d / u;
let m = null, g = -1 / 0;
const y = i.getAttribute("d");
let b = i.__outlineSamples;
(!b || i.__outlineLen !== y) && (b = nh(y), i.__outlineSamples = b, i.__outlineLen = y);
for (const { x: w, y: v } of b) {
const x = a.a * w + a.c * v + a.e, S = a.b * w + a.d * v + a.f;
if (!isFinite(x) || !isFinite(S)) continue;
const T = x - l, _ = S - c, A = T * f + _ * p, C = Math.abs(T * p - _ * f), M = A - C * 1.5;
M > g && (g = M, m = [x, S]);
}
return m;
} catch {
return null;
}
}
function re(n, t) {
const e = sh(n, t);
if (e && isFinite(e[0]) && isFinite(e[1])) {
const g = qt(n), [y, b] = ct(n, g.cx, g.cy), w = Math.max(g.width, g.height, 1) * 3;
if (Math.hypot(e[0] - y, e[1] - b) <= w)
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
const g = parseFloat(n.attr("rx")) || 0, y = parseFloat(n.attr("ry")) || 0, b = Math.atan2(u, d);
f = [
r + g * Math.cos(b),
a + y * Math.sin(b)
];
} else {
const g = i.x, y = i.x + i.width, b = i.y, w = i.y + i.height, v = [];
if (d !== 0) {
const x = (g - r) / d, S = a + x * u;
S >= b && S <= w && x > 0 && v.push([g, S, x]);
}
if (d !== 0) {
const x = (y - r) / d, S = a + x * u;
S >= b && S <= w && x > 0 && v.push([y, S, x]);
}
if (u !== 0) {
const x = (b - a) / u, S = r + x * d;
S >= g && S <= y && x > 0 && v.push([S, b, x]);
}
if (u !== 0) {
const x = (w - a) / u, S = r + x * d;
S >= g && S <= y && x > 0 && v.push([S, w, x]);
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
const p = ct(n, e.cx, e.cy), m = ct(n, e.cx + u, e.cy + f), g = m[0] - p[0], y = m[1] - p[1], b = Math.hypot(g, y);
return b > 1e-4 ? [g / b, y / b] : null;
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
function oh(n) {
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
return qc({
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
const li = "data-sb-ids", rh = () => "s" + Math.random().toString(36).slice(2, 8), tr = (n) => (n?.node ?? n)?.closest?.(`[${li}]`)?.getAttribute(li) ?? "", us = /* @__PURE__ */ new WeakMap();
function ah(n) {
const e = (typeof n?.root == "function" ? n.root() : null)?.node, i = e ? us.get(e) : null;
if (i?.node?.parentNode && e.contains(i.node)) return i;
const s = n.defs();
return e && s?.node && us.set(e, s), s;
}
function fs(n, t, e, i, s, o) {
if (!n || n === "null") return null;
const a = Math.max(12, i * 3 + 6), l = a, c = a * 0.8, h = tr(s), d = (e ? "source-" : "target-") + "triangle-" + (h ? h + "-" : "") + Math.random().toString(16).slice(2, 10), u = ah(s).marker(l, c);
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
return i && (n.markers = i), n.markerSourceType = t || "null", n.markerTargetType = e || "null", n.markerSource && (n.markerSource.element.remove(), n.connector.attr("marker-start", null)), n.markerTarget && (n.markerTarget.element.remove(), n.connector.attr("marker-end", null)), t && t !== "null" ? (n.markerSource = fs(
t,
0,
!0,
n.strokeWidth,
n.markers || i,
n.color
), n.connector.attr("marker-start", "url(#" + n.markerSource.id + ")")) : n.markerSource = null, e && e !== "null" ? (n.markerTarget = fs(
e,
0,
!1,
n.strokeWidth,
n.markers || i,
n.color
), n.connector.attr("marker-end", "url(#" + n.markerTarget.id + ")")) : n.markerTarget = null, n;
}
function lh(n, t, e) {
return n.markerSourceType = t || "null", n.markerTargetType = e || "null", sn(n, n.markerSourceType, n.markerTargetType), n;
}
function ch(n, t) {
return n.strokeWidth = t || 2, n.connector.attr("stroke-width", n.strokeWidth), sn(n, n.markerSourceType, n.markerTargetType), n;
}
function ps(n, t) {
n.color = t, n.connector.stroke(t).attr("stroke-width", n.strokeWidth), n.markerSource && n.markerSource.element.children().forEach(function(e) {
e.type === "path" && e.fill(t);
}), n.markerTarget && n.markerTarget.element.children().forEach(function(e) {
e.type === "path" && e.fill(t);
});
}
const on = "data-sb-culled", Cn = { active: 0 }, er = (n, t) => Cn.active && Cn.all ? Cn.all(n, t) : t(), ye = (n, t) => er([n], t);
function hh(n) {
let t = null, e = null, i = !1, s = !1, o = null;
const r = () => e || (e = import("./canvas-viewCull-DF_5rT4O.mjs").then(
(a) => s ? null : t = new a.ViewCull(n),
(a) => (e = null, console.warn("SLATE: the view cull could not load", a), null)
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
function lt(n, t) {
return n && typeof n[t] == "function";
}
function dh(n, t) {
t.current && t.current !== n && nr(t.current), t.current = n, n.isSelected = !0, n.showHandles = !0, n.update();
}
function nr(n) {
n.isSelected = !1, n.showHandles = !1, n.update();
}
function uh(n, t) {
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
const l = a.clientX - e.x, c = a.clientY - e.y;
Math.sqrt(l * l + c * c) < i && typeof n.onLineClick == "function" && n.onLineClick(a), e = null;
}
function r(a) {
n.onLineClick?.(a) === !0 && a.preventDefault();
}
n.hitArea.on("mousedown", s), n.hitArea.on("mouseup", o), n.hitArea.on("contextmenu", r), n.connector.on("mousedown", s), n.connector.on("mouseup", o), n.connector.on("contextmenu", r);
}
function fh(n, t) {
return n.showHandles = t, n.update(), n;
}
function ph(n, t) {
["straight", "curved", "orthogonal"].indexOf(t) != -1 && n.type != t && (n.type = t, n.update());
}
function mh(n, t) {
return t = t || {}, lt(n.source, "select") ? n.source.select(t) : console.warn(
"svg.select.js plugin not available. Install @svgdotjs/svg.select.js to use selection features."
), lt(n.target, "select") ? n.target.select(t) : console.warn(
"svg.select.js plugin not available. Install @svgdotjs/svg.select.js to use selection features."
), n;
}
function gh(n, t) {
return lt(n.source, "draggable") ? n.source.draggable() : console.warn(
"svg.draggable.js plugin not available. Install @svgdotjs/svg.draggable.js to use dragging features."
), lt(n.target, "draggable") ? n.target.draggable() : console.warn(
"svg.draggable.js plugin not available. Install @svgdotjs/svg.draggable.js to use dragging features."
), n;
}
function yh(n, t) {
return t = t || {}, lt(n.source, "resize") ? n.source.resize(t) : console.warn(
"svg.resize.js plugin not available. Install @svgdotjs/svg.resize.js to use resize features."
), lt(n.target, "resize") ? n.target.resize(t) : console.warn(
"svg.resize.js plugin not available. Install @svgdotjs/svg.resize.js to use resize features."
), n;
}
function bh(n, t, e, i, s) {
return t = t || {}, i = i || {}, lt(n.source, "draggable") && lt(n.target, "draggable"), lt(n.source, "select") && lt(n.target, "select"), lt(n.source, "resize") && lt(n.target, "resize"), gh(n), mh(n, t), yh(n, i), n;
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
let jt = null, Mn = null;
const Tn = { current: null }, ms = (n) => typeof n == "number" && isFinite(n) ? Math.min(72, Math.max(8, n)) : 13;
function wh(n, t) {
const e = {};
t === void 0 && (t = n, n = {}), jt = n.container || this.parent() || jt;
const i = this;
if (Mn = n.markers || this.parent() || Mn, e.container = jt, e.source = i, e.target = t, e.type = n.type || "straight", e.strokeWidth = n.strokeWidth || 2, e.color = n.color || "#000000", e.clickAreaWidth = n.clickAreaWidth || Math.max(12, e.strokeWidth * 3), e.debugMode = n.debugMode || !1, n.connector) {
const d = Bi.find(
"#" + n.connector.node.getAttribute("href").slice(1)
)[0];
if (d && d.type == "path") {
e.connector = n.connector;
const u = d.array();
if (!(u[1] && u[1][0] == "M") || !(u[2] && u[2][0] == "M")) {
const f = d.bbox();
u.splice(
0,
0,
["M", f.x + f.width / 2, f.y],
["M", f.x + f.width / 2, f.y + f.height]
), d.plot(u);
}
e.connector.target = d;
}
}
e.connector || (e.connector = jt.path().attr("connectortype", "default").fill("none").stroke(e.color).attr("stroke-width", e.strokeWidth)), e.hitArea = jt.path().attr({
connectortype: "hitarea",
fill: "none",
stroke: e.debugMode ? "#ff0000" : "#000000",
"stroke-width": e.clickAreaWidth,
"stroke-opacity": e.debugMode ? 0.5 : 0.01,
"pointer-events": "stroke"
});
try {
e.connector.node.style.cursor = "pointer", e.hitArea.node.style.cursor = "pointer";
} catch {
e.connector.node.setAttribute("style", "cursor: pointer"), e.hitArea.node.setAttribute("style", "cursor: pointer");
}
e.hitArea.back(), e.sourceAttach = n.sourceAttach || "perifery", e.targetAttach = n.targetAttach || "perifery", e.sourceAnchor = n.sourceAnchor || null, e.targetAnchor = n.targetAnchor || null, e.curveRadius = n.curveRadius || 20, e.obstacles = typeof n.obstacles == "function" ? n.obstacles : null, e.lineCurviness = typeof n.lineCurviness == "number" ? n.lineCurviness : 0.3, e.lineCurveType = n.lineCurveType || "cubic", e.markerSourceType = n.markerSource || "null", e.markerTargetType = n.markerTarget || n.marker || "default", e.showHandles = n.showHandles || !1, e.handleRadius = n.handleRadius || 6, e.handleHitRadius = n.handleHitRadius || 14, e.handleContainer = n.handleContainer || n.markers || null, e.handleStrokeWidth = n.handleStrokeWidth || 2, e.handleStroke = n.handleStroke || "#1f6feb", e.handleFill = n.handleFill || "none", e.isSelected = !1, e.computeConnectorCoordinates = function(d) {
return oh(d || e);
}, i.cons = i.cons || [], i.cons.push(e), t.targetCons = t.targetCons || [], t.targetCons.push(e);
const s = (d) => er([e.source?.node, e.target?.node, e.connector?.node], d);
e.update = () => s(o);
function o() {
if (e.connector.attr("connectortype") == "default") {
const d = e.computeConnectorCoordinates(e);
let u = !0;
for (let f = 0; f < d.length; f++)
for (let p = 1; p < d[f].length; p++)
(isNaN(d[f][p]) || !isFinite(d[f][p])) && (console.error(
"Invalid coordinate in path data:",
d[f][p],
"at",
[f, p]
), u = !1);
u ? (e.connector.plot(d), e.hitArea.plot(d), rs(e, d), e.positionLabel && e.positionLabel()) : console.error("Skipping plot due to invalid path data");
}
}
sn(e, e.markerSourceType, e.markerTargetType, Mn), e.sourceHandle = null, e.targetHandle = null, e.setMarker = function(d, u, f) {
return sn(e, d, u, f);
}, e.setMarkerSettings = function(d, u) {
return lh(e, d, u);
}, e.positionLabel = function() {
!e.label || !e.connector || !e.connector.node || s(r);
};
function r() {
try {
const d = e.connector.node.getTotalLength();
if (!d || !isFinite(d)) return;
const u = typeof e.labelAt == "number" && isFinite(e.labelAt) ? Math.min(0.95, Math.max(0.05, e.labelAt)) : 0.5, f = e.connector.node.getPointAtLength(d * u);
if (e.label.center(f.x, f.y), e.labelBg) {
const p = e.label.bbox();
e.labelBg.size(p.width + 10, p.height + 4).center(f.x, f.y);
}
} catch {
}
}
e.setLabel = function(d) {
if (e.labelText = d == null ? "" : String(d), !e.labelText) {
e.label && (e.label.remove(), e.label = null), e.labelBg && (e.labelBg.remove(), e.labelBg = null);
return;
}
e.label ? e.label.text(e.labelText) : (e.labelBg = jt.rect(0, 0).attr({ fill: "#ffffff", "fill-opacity": 0.85, "pointer-events": "none" }).radius(3), e.label = jt.text(e.labelText).attr({
"font-size": ms(e.labelFontSize),
"font-family": "Arial, sans-serif",
fill: "#333333",
"text-anchor": "middle",
"pointer-events": "none"
})), e.positionLabel();
}, e.setLabelFontSize = function(d) {
e.labelFontSize = d, e.label && (e.label.attr("font-size", ms(d)), e.positionLabel());
}, e.setStrokeWidth = function(d) {
return ch(e, d);
}, e.setConnectorColor = function(d) {
return ps(e, d), e;
}, e.remove = function() {
const d = (u) => {
try {
u && u.remove && u.remove();
} catch {
}
};
return d(e.connector), d(e.hitArea), d(e.sourceHandle && e.sourceHandle.element), d(e.sourceHandle && e.sourceHandle.glyph), d(e.targetHandle && e.targetHandle.element), d(e.targetHandle && e.targetHandle.glyph), d(e.markerSource && e.markerSource.element), d(e.markerTarget && e.markerTarget.element), e.markerSource = null, e.markerTarget = null, d(e._sourcePhantomRect), d(e._targetPhantomRect), d(e.label), d(e.labelBg), e;
}, e.getCurrentAnchor = (d) => s(() => a(d));
function a(d) {
const u = d === "source" ? e.source : e.target, f = d === "source" ? e.target : e.source;
if (!u || !u.bbox || !f) return { x: 0.5, y: 0.5 };
try {
const p = ke(f), m = re(u, p), g = $i(u, m[0], m[1]), y = qt(u);
return !y.width || !y.height ? { x: 0.5, y: 0.5 } : {
x: (g[0] - y.x) / y.width,
y: (g[1] - y.y) / y.height
};
} catch {
return { x: 0.5, y: 0.5 };
}
}
e.setAttachmentAnchor = function(d, u) {
return d === "source" ? e.sourceAnchor = u || null : d === "target" && (e.targetAnchor = u || null), e.update(), e;
}, e.updateHandles = function(d) {
rs(e, d);
}, e.selectConnector = function() {
dh(e, Tn);
}, e.deselectConnector = function() {
nr(e), Tn.current === e && (Tn.current = null);
}, e.setHandleVisibility = function(d) {
return fh(e, d);
}, e.setType = function(d) {
ph(e, d);
}, e.makeInteractive = function(d, u, f) {
return bh(e, d, u, f);
}, uh(e), e.update(), e.obstacles && Wc(() => {
e.connector?.node?.isConnected && e.update();
});
function l(d) {
e.update();
}
function c(d) {
e.update();
}
function h(d) {
e.update();
}
return e._sourceUpdateFunction = c, e._targetUpdateFunction = h, i.on("dragmove", c), t.on("dragmove", h), i.on("beforedrag", c), i.on("dragstart", c), i.on("dragend", c), t.on("beforedrag", h), t.on("dragstart", h), t.on("dragend", h), i.on("resize", c), t.on("resize", h), i.on("rotate", c), t.on("rotate", h), i.on("transform", c), t.on("transform", h), e.updateConnector = l, ps(e, e.color), e;
}
I(ht, {
connectable: wh,
makeConnectableAndInteractive: function(n, t, e, i) {
const s = this.connectable(n, t);
return s.makeInteractive(e, i), s;
}
});
const ir = "data-sb-filtered";
function vh(n, t) {
const e = n.attr;
let i, s;
n.attr = function(o, r) {
if (o !== "filter") return e.apply(n, arguments);
if (r === void 0) return i?.attr("filter");
if (!i) {
if (!r) return n;
if (i = n.group().attr(ir, ""), e.call(n, "overflow") !== "visible") {
const a = String(e.call(n, "viewBox")), [l, c, h, d] = a.split(/[\s,]+/);
s = i.nested().attr({ x: l, y: c, width: h, height: d, viewBox: a });
}
(s ?? i).add(t);
}
return i.attr("filter", r), s && (e.call(n, "overflow", r ? "visible" : null), s.attr("overflow", r && !(t.opacity() < 1) ? "visible" : null)), n;
};
}
function xh(n) {
for (const t of Array.from(n.querySelectorAll(`[${ir}]`))) {
const e = t.parentElement, i = t.getAttribute("filter"), s = t.querySelector("path");
s?.parentElement !== t && e.removeAttribute("overflow"), i && e.setAttribute("filter", i), s && t.replaceWith(s);
}
}
let be = null, En = null, gs = !1;
function ys() {
return En ?? (En = import("./canvas-ResizeRotate-BjQyWlBh.mjs").then(
(n) => be = n,
(n) => {
throw En = null, console.warn("[slatebox] a note's resize and rotate handles could not load", n), n;
}
)), En;
}
class _h {
constructor(t, e = {}) {
this.real = null, this.wanted = !1, this.node = t, this.options = { ...e }, be ? this.real = new be.ResizeRotate(t, e) : gs || (gs = !0, qo(globalThis, () => void ys().catch(() => {
})));
}
here() {
return !this.real && be && this.node && (this.real = new be.ResizeRotate(this.node, this.options)), this.real;
}
whenHere(t) {
const e = this.here();
if (e) return t(e);
ys().then(() => {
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
const Sh = 0.25, ci = 0.05, Lt = (n) => Math.round(n * 1e4) / 1e4, ce = (n) => Math.max(0, Math.min(1, n));
function sr(n, t) {
if (!Number.isFinite(n) || !Number.isFinite(t)) return null;
const e = ce(n), i = ce(t);
return !(n < 0 || n > 1 || t < 0 || t > 1) && Math.min(e, 1 - e, i, 1 - i) >= Sh ? null : Re({ x: e, y: i });
}
function Re(n) {
const t = ce(n.x), e = ce(n.y), i = [t, 1 - t, e, 1 - e], s = Math.min(...i);
return s === i[0] ? { x: 0, y: Lt(e) } : s === i[1] ? { x: 1, y: Lt(e) } : s === i[2] ? { x: Lt(t), y: 0 } : { x: Lt(t), y: 1 };
}
function Ah(n, t, e = ci) {
const i = {
ArrowLeft: [-e, 0],
ArrowRight: [e, 0],
ArrowUp: [0, -e],
ArrowDown: [0, e]
}, [s, o] = i[t] || [0, 0], r = Re(n), a = { x: ce(Lt(r.x + s)), y: ce(Lt(r.y + o)) };
return a.x === 0 || a.x === 1 || a.y === 0 || a.y === 1 ? a : r;
}
function or(n, t, e) {
if (!e) return { ...n };
const i = e * Math.PI / 180, s = n.x - t.x, o = n.y - t.y;
return { x: t.x + s * Math.cos(i) - o * Math.sin(i), y: t.y + s * Math.sin(i) + o * Math.cos(i) };
}
function rn(n, t) {
const e = { x: n.x + n.width / 2, y: n.y + n.height / 2 }, i = or(t, e, -(n.rotation || 0));
return { x: (i.x - n.x) / (n.width || 1), y: (i.y - n.y) / (n.height || 1) };
}
function Uf(n, t) {
const e = { x: n.x + n.width / 2, y: n.y + n.height / 2 }, i = or({ x: n.x + t.x * n.width, y: n.y + t.y * n.height }, e, n.rotation || 0);
return { x: Lt(i.x), y: Lt(i.y) };
}
function Wf(n, t) {
const e = rn(n, t), i = (e.x - 0.5) * n.width, s = (e.y - 0.5) * n.height;
if (Math.abs(i) < 1e-9 && Math.abs(s) < 1e-9) return { x: 0.5, y: 0 };
const o = i !== 0 ? n.width / 2 / Math.abs(i) : 1 / 0, r = s !== 0 ? n.height / 2 / Math.abs(s) : 1 / 0, a = Math.min(o, r);
return Re({ x: 0.5 + i * a / n.width, y: 0.5 + s * a / n.height });
}
function Ch(n) {
const t = { ...n };
return t.showParentArrow = n.showChildArrow !== !1, t.showChildArrow = !!n.showParentArrow, t.sourceAnchor = n.targetAnchor ?? null, t.targetAnchor = null, t;
}
typeof window < "u" && (window.SVG = Bi);
function Mh(n, t) {
const e = Math.max(1, Number(t) || 1);
return n === "dashed" ? `${e * 4} ${e * 3}` : n === "dotted" ? `0.1 ${e * 2.5}` : null;
}
class Th {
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
console.warn("CONNECTOR_DEBUG: Failed to enable connector:", t);
}
}
disable() {
if (this.isActive)
try {
this.node.id, this.disconnectAll(), this.isActive = !1, this.node.id;
} catch (t) {
console.warn("CONNECTOR_DEBUG: Failed to disable connector:", t);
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
bezier: "curved",
curved: "curved",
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
if (this.connections.delete(t), e.target && e.target.connector) {
const i = `${e.target.id}<-${t}`;
e.target.connector.connections.delete(i);
}
return this.options.onDisconnect?.(e), !0;
} catch (e) {
return console.error("CONNECTOR_DEBUG: Failed to disconnect:", e), !1;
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
Mh(e.lineDash, e.lineWidth || this.options.strokeWidth || 3)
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
return Re(c);
} catch {
return i.connectable?.getCurrentAnchor?.(e) ?? null;
}
}
setEnd(t, e, i) {
const s = this.connections.get(t), o = s?.source;
if (!s || o !== this.node || this.endState(t, e) === "free") return !1;
const r = i === "follow" ? null : i === "pinned" ? this.currentAnchor(t, e) : Re(i), a = e === "source" ? "sourceAnchor" : "targetAnchor";
return o.relationships?.applyLineProperty(s.id, a, r), this.slate.broadcast?.("onLinePropertiesChanged", { id: o.id, associationId: s.id, prop: a, val: r }), this.describeHandles(s), this.slate.scheduleSelectionFrame?.(), !0;
}
handleEndpointChange(t, e) {
const { which: i, targetNodeId: s, isPhantom: o, point: r } = e;
setTimeout(() => {
try {
this.applyEndDrop(t, i, o ? null : s, r);
} catch (a) {
console.warn("CONNECTOR_DEBUG: endpoint change → model failed:", a);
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
return sr(x.x, x.y);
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
{ ...Ch(g), parentId: w.id, childId: void 0 }
), this.reselect(w.id, c)) : d();
}
if (!f && h.id === l.childId) return d();
const y = u(h);
if (h.id === r.id)
return a.applyLineProperty(c, "sourceAnchor", y), o.broadcast?.("onLinePropertiesChanged", { id: r.id, associationId: c, prop: "sourceAnchor", val: y }), d();
a.removeAssociation(c);
const b = { ...g, parentId: h.id, sourceAnchor: y };
if (f) h.relationships.addFloatingAssociation(l.targetPoint, b);
else {
const w = o.nodes?.one?.(l.childId);
if (!w) return;
h.relationships.addAssociation(w, b);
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
const y = p.key, b = this.endState(g.id, m);
if (y === "Enter" || y === " ") {
if (b === "free") return;
this.setEnd(g.id, m, b === "pinned" ? "follow" : "pinned");
} else if (y.startsWith("Arrow")) {
if (b === "free") return;
const w = this.currentAnchor(g.id, m);
if (!w) return;
this.setEnd(g.id, m, Ah(w, y, p.shiftKey ? ci / 5 : ci));
} else if (y === "Delete" || y === "Backspace")
this.slate.removeSelectedLine?.();
else if (y === "Escape")
this.slate.clearLineCog?.(), a.blur?.();
else
return;
p.preventDefault(), p.stopPropagation();
}));
}
}
wireHandleReveal(t) {
const e = () => [t.sourceHandle?.element, t.targetHandle?.element].filter(
(r) => r && r.node
), i = () => [t.sourceHandle?.glyph, t.targetHandle?.glyph].filter((r) => r && r.node), s = (r) => {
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
const f = u.length, p = c * 2 + h, m = f * (c * 2) + (f - 1) * h, g = r - m / 2 + c, y = l.group().addClass("line-cog").addClass("line-toolbar");
y.rect(m + 14, c * 2 + 10).radius((c * 2 + 10) / 2).center(r, a).fill("#ffffff").stroke({ color: "#e3e5ea", width: 1 });
const b = this.node.constructor;
u.forEach((w, v) => {
const x = g + v * p, S = y.group().addClass(`line-tool-${w.key}`);
S.circle(c * 2).center(x, a).fill("#ffffff").attr("fill-opacity", 1e-3), b.drawToolIcon?.(S, w.key, x, a, w.color), S.attr("pointer-events", "all");
try {
S.node.style.cursor = "pointer";
} catch {
}
S.on("mousedown", (T) => T.stopPropagation?.()), S.on("click", (T) => {
T.stopPropagation?.(), w.onClick();
});
}), y.attr("pointer-events", "all"), s._activeLineCog = y, this.selectLineConnectable(e), s.setSelectedLine?.(this.node, t.id, i, e), this.describeHandles(t);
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
function bs(n, t, e) {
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
const i = bs(this.node.id, t.id, e), s = this.node.slate;
return !e?.id && (s?.capabilitiesOf?.(this.node).canConnect === !1 || s?.capabilitiesOf?.(t).canConnect === !1) || (e?.id || (i.id = this.unusedId(i.id)), this.assocMap.set(i.id, i), this.renderAssociation(i, t), this.node.slate?.broadcast?.("addRelationship", { ...i })), i;
}
removeAssociation(t) {
const e = this.assocMap.get(t), i = e ? [e] : Array.from(this.assocMap.values()).filter(
(s) => s.childId === t
);
if (i.length === 0)
return console.warn(
"RELATIONSHIP_DEBUG: Association not found:",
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
const i = e?.childId || `__free_${Math.random().toString(36).slice(2, 10)}`, s = bs(this.node.id, i, {
...e,
parentId: this.node.id,
childId: i,
targetPoint: t,
targetAnchor: null
});
return e?.id || (s.id = this.unusedId(s.id)), this.assocMap.set(s.id, s), this.renderAssociation(s, null), this.node.slate?.broadcast?.("addRelationship", { ...s }), s;
}
}
const ws = 64;
function kn(...n) {
const [t, e] = n.map((s) => s > 0 && s < 1 / 0 ? s : 1), i = Math.max(t, e);
return [t / i * ws, e / i * ws];
}
class kh {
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
const t = this.node.options, i = String(t.vectorPath || t.shape).toLowerCase() === "circle" ? kn(1, 1) : kn(t.width || 100, t.height || 60), [s, o] = kn(this.origWidth, this.origHeight), r = (this.preserveAspectRatio ? Math.min : Math.max)(i[0] / s, i[1] / o), a = s * r, l = o * r;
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
console.warn("NODE_DEBUG: Picture not drawn:", e);
}
}
}
const F = {}, Rh = () => F.lineTool ?? null, Nh = async () => F.lineTool ?? (F.lineTool = await import("./canvas-LineTool-CzG9Rm39.mjs")), Oh = () => F.birdsEye ?? null, Ph = async () => F.birdsEye ?? (F.birdsEye = await import("./canvas-BirdsEye-CFZ4fssy.mjs")), Ih = () => F.undoRedo ?? null, Lh = async () => F.undoRedo ?? (F.undoRedo = await import("./canvas-UndoRedo-YN7D-h5o.mjs")), Dh = () => F.mediaInput ?? null, Gh = async () => F.mediaInput ?? (F.mediaInput = await import("./canvas-MediaInput-CoyBMYKh.mjs")), zh = () => F.contextMenu ?? null, Bh = async () => F.contextMenu ?? (F.contextMenu = await import("./canvas-ContextMenu-00n4d16t.mjs")), Fh = () => F.keyboard ?? null, Hh = async () => F.keyboard ?? (F.keyboard = await import("./canvas-Keyboard-BZfIjRrS.mjs")), $h = () => F.presentation ?? null, jh = async () => F.presentation ?? (F.presentation = await import("./canvas-Presentation-8MAY4MlS.mjs")), Yh = () => F.mediaNote ?? null, Uh = async () => F.mediaNote ?? (F.mediaNote = await import("./canvas-MediaNote-hXE7umJz.mjs")), Xf = () => F.artworkDraw ?? null, qf = async () => F.artworkDraw ?? (F.artworkDraw = await import("./canvas-ArtworkDraw-BCC6X76A.mjs")), Wh = () => F.exportModes ?? null, Xh = async () => F.exportModes ?? (F.exportModes = await import("./canvas-exportModes-BmnqFOvG.mjs")), Ue = /* @__PURE__ */ new Set(), te = /* @__PURE__ */ new Map(), qh = /* @__PURE__ */ new Set([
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
function Vh(n) {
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
function rr(n) {
const t = n.trim(), e = t.toLowerCase();
if (qh.has(e) || Ue.has(e))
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
Ue.add(e), s();
return;
}
} catch {
}
if (Vh(r)) {
Promise.resolve(document.fonts.load(`12px "${r}"`)).catch(() => {
}).then(() => {
Ue.add(e), te.delete(e), s();
});
return;
}
const a = document.createElement("link");
a.rel = "stylesheet", a.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
r
)}:wght@300;400;500;600;700&display=swap`, a.onload = () => {
Ue.add(e), te.delete(e), s();
}, a.onerror = () => {
te.delete(e), console.warn("FONT_DEBUG: Failed to load font:", r), s();
}, document.head.appendChild(a);
});
return te.set(e, i), i;
}
async function Zh(n) {
const t = /* @__PURE__ */ new Set(), e = n.nodes?.allNodes || [];
for (const s of e)
s.options?.fontFamily && t.add(s.options.fontFamily);
const i = Array.from(t).map((s) => rr(s));
await Promise.all(i), Array.from(t);
}
function Kh(n) {
const t = n.textXAlign === "left" ? "left" : n.textXAlign === "right" ? "right" : "center", e = n.textYAlign === "top" ? "flex-start" : n.textYAlign === "bottom" ? "flex-end" : "center";
return [
"display:flex",
`justify-content:${t === "left" ? "flex-start" : t === "right" ? "flex-end" : "center"}`,
`align-items:${e}`,
`text-align:${t}`
];
}
function Qh(n) {
try {
const e = n.slate?.governanceOf?.(n)?.policy?.placeholderOf?.(n);
return typeof e != "string" || !e ? null : (n.options.text || "") === e ? e : null;
} catch {
return null;
}
}
class Jh {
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
const c = t.text === void 0 ? Qh(e) : null, h = document.createElement("div");
if (h.setAttribute("contenteditable", "true"), h.className = "sb-inline-editor", h.textContent = t.text ?? (c ? "" : e.options.text || "") + (t.insert ?? ""), c && h.setAttribute("aria-placeholder", c), h.style.cssText = [
`width:${o}px`,
`height:${r}px`,
"box-sizing:border-box",
...Kh(e.options),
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
].join(";"), c) {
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
const g = (h.innerText || "").replace(/\n+$/, ""), y = m && s && document.activeElement === h;
try {
l.remove();
} catch {
}
if (this._inlineFO = null, this._inlineDiv = null, e.textElement?.show?.(), y)
try {
i.focus({ preventScroll: !0 });
} catch {
}
const b = e.slate?.governanceOf?.(e);
if (b) {
const w = e.options.text || "";
if (!p || g === w) return;
let v;
try {
v = b.policy.onTextCommit?.(e, g, w);
} catch (S) {
console.warn("DRAG_POLICY: onTextCommit threw; keeping the old text", S), v = !1;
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
const y = (m.textContent || "").length;
p.setStart(m, Math.min(t.selection.start, y)), p.setEnd(m, Math.min(Math.max(t.selection.end, t.selection.start), y));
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
t !== void 0 && (this.node.options.text = t), e !== void 0 && (this.node.options.fontSize = e), s !== void 0 && (this.node.options.fontColor = s), o !== void 0 && (this.node.options.textOpacity = o), r !== void 0 && (this.node.options.textXAlign = r), a !== void 0 && (this.node.options.textYAlign = a), i !== void 0 && i !== this.node.options.fontFamily && (this.node.options.fontFamily = i, await rr(i)), this.applyText();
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
const td = /* @__PURE__ */ new Set(["http:", "https:", "mailto:", "tel:"]);
function ed(n) {
try {
const t = new URL(n.trim(), window.location?.href || void 0);
return td.has(t.protocol) ? t.href : null;
} catch {
return null;
}
}
class nd {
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
console.warn("LINKS: the host could not follow the link", i);
}
switch (this.linkData.type) {
case "url":
if (this.linkData.data && typeof window < "u") {
const i = ed(this.linkData.data);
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
function id(n = 10) {
const t = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
let e = "";
for (let i = 0; i < n; i++)
e += t.charAt(Math.floor(Math.random() * t.length));
return e;
}
function ar(n) {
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
function sd(n, t) {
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
const Yt = "0.6s cubic-bezier(0.4, 0, 0.2, 1) both", gn = {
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
}, od = ".sb-node-animation{transform-box:fill-box;transform-origin:center}", ji = "data-sb-animation-host", rd = "http://www.w3.org/2000/svg";
function ad(n, t) {
return t.css + `svg.${Ui(n)}{animation:none}`;
}
function lr(n) {
return !!n && n.tagName?.toLowerCase() === "svg" && !!n.ownerSVGElement;
}
function Yi(n) {
const e = (n?.node ?? n)?.parentNode;
return e && e.nodeType === 1 && e.hasAttribute?.(ji) ? e : null;
}
function ld(n) {
const t = Yi(n);
if (t) return t;
const e = n.ownerDocument.createElementNS(rd, "g");
return e.setAttribute(ji, "1"), n.parentNode.insertBefore(e, n), e.appendChild(n), e;
}
function cd(n) {
const t = Yi(n);
!t || !t.parentNode || (t.parentNode.insertBefore(n, t), t.remove());
}
function hd(n) {
const t = Yi(n);
n?.remove?.(), t?.remove();
}
function dd(n) {
if (!n || typeof n.getScreenCTM != "function") return null;
const t = n.getScreenCTM();
if (!t) return null;
try {
let e = n;
for (; e && e.nodeType === 1; ) {
if (e.hasAttribute?.(ji)) {
const i = e, s = i.getScreenCTM(), o = i.parentNode?.getScreenCTM?.();
return !s || !o ? t : o.multiply(s.inverse()).multiply(t);
}
if (e.tagName?.toLowerCase() === "svg" && !e.ownerSVGElement) break;
e = e.parentNode;
}
if (n.classList?.contains("sb-node-animation") && !lr(n)) {
const i = n.parentNode?.getScreenCTM?.();
if (!i) return t;
const s = n.transform?.baseVal?.consolidate?.()?.matrix;
return s ? i.multiply(DOMMatrix.fromMatrix(s)) : i;
}
} catch {
}
return t;
}
function ud() {
return { ...gn };
}
function Ui(n) {
return `sb-animation-${n}`;
}
function fd(n) {
const e = n?.root?.()?.defs?.();
if (!e || e.findOne?.("#sb-node-animation-styles")) return;
const i = e.element("style").id("sb-node-animation-styles");
i.attr("type", "text/css"), i.node.textContent = od + Object.entries(gn).map(([s, o]) => ad(s, o)).join("");
}
function pd(n, t) {
if (!n || !gn[t]) return !1;
fd(n), cr(n);
const e = n.node;
if (e) {
const i = ["sb-node-animation", Ui(t)];
if (lr(e) && e.parentNode) {
const s = ld(e);
s.getBBox?.(), s.classList.add(...i);
} else
e.getBBox?.();
e.classList.add(...i);
}
return !0;
}
function cr(n) {
const t = n?.node;
if (t) {
for (const e of Object.keys(gn)) t.classList.remove(Ui(e));
t.classList.remove("sb-node-animation"), cd(t);
}
}
let U = null, Rn = null;
function md() {
return Rn ?? (Rn = import("./canvas-Paint-oCjb1QR0.mjs").then(
(n) => U = n,
(n) => {
throw Rn = null, console.warn("SLATE: the note paint could not load", n), n;
}
)), Rn;
}
const kt = (n) => void md().then(n, () => {
}), hr = (n) => !!(n && (n.fillGradient || n.glow || n.elevation && n.elevation !== "e0"));
function gd(n) {
return U ? U.contrastColorOf(n) : (n?.fillGradient && kt(() => {
}), n?.backgroundColor);
}
function yd(n) {
if (U) return U.refreshNotePaint(n);
hr(n?.options) && kt((t) => t.refreshNotePaint(n));
}
function vs(n) {
U?.removeNotePaint(n);
}
function bd(n) {
if (U) return U.resizeNotePaint(n);
hr(n?.options) && kt((t) => t.resizeNotePaint(n));
}
function wd(n, t) {
return U ? U.paintGradientFill(n, t) : (n?.options?.fillGradient && kt((e) => e.refreshNotePaint(n)), !1);
}
function Nn(n) {
if (U) return U.paintShapeFilter(n);
kt((t) => t.paintShapeFilter(n));
}
function vd(n, t) {
if (U) return U.applyPaintPackage(n, t);
kt((e) => e.applyPaintPackage(n, t));
}
function xd(n, t) {
if (U) return U.paintBackdrop(n, t);
Array.isArray(t) && t.length && kt((e) => e.paintBackdrop(n, t));
}
function _d(n, t) {
if (U) return U.effectFilterId(n, t);
const e = n?.attr?.("filter");
return kt((i) => {
if (n?.attr?.("filter") !== e) return;
const s = i.effectFilterId(n, t);
s && n.attr("filter", `url(#${s})`);
}), null;
}
function Sd(n, t, e) {
return U ? U.withBackgroundGrain(n, t) : (Number(t?.opacity) > 0 && e && kt(() => e()), n);
}
const On = (n) => !!(n?.options?.glow || n?.options?.elevation && n.options.elevation !== "e0"), mt = /* @__PURE__ */ new Map(), dr = (n) => {
try {
n.attr("filter", null);
} catch {
}
}, Ad = (n, t) => ({
name: n,
types: ["text", "vect", "image", "line"],
apply: (e) => {
try {
e.attr("filter", t);
} catch {
}
},
remove: dr
}), Wi = (n, t, e) => ({
name: n,
types: t,
apply: (i) => {
try {
i.attr("filter", e);
const s = _d(i, n);
s && i.attr("filter", `url(#${s})`);
} catch {
}
},
remove: dr
}), ur = ["text", "vect", "image", "line"];
mt.set("dropShadow", Wi("dropShadow", ur, "drop-shadow(3px 3px 4px rgba(0,0,0,0.3))"));
mt.set("blur", Ad("blur", "blur(2px)"));
mt.set("outline", {
name: "outline",
types: ["text", "vect"],
apply: (n) => {
try {
const t = n.attr("stroke"), e = n.attr("stroke-width");
n.data("original-stroke", t || "#333"), n.data("original-stroke-width", e || 2);
const i = n.attr("fill"), s = typeof i == "string" && /^#[0-9a-fA-F]{3,6}$/.test(i) ? ar(i) : "#ffffff";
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
mt.set("postItNote", Wi("postItNote", ur, "drop-shadow(0 4px 2px rgba(0,0,0,0.5))"));
mt.set("pencil", Wi("pencil", ["text", "vect", "image"], null));
class Cd {
constructor(t) {
this.activeFilters = /* @__PURE__ */ new Set(), this.hidden = !1, this.node = t;
}
apply(t, e = "both") {
const i = mt.get(t);
if (!i) {
console.warn("FILTERS_DEBUG: Unknown filter:", t);
return;
}
(e === "vect" || e === "both") && this.node.backgroundRect && (i.apply(this.node.backgroundRect), On(this.node) && Nn(this.node)), (e === "text" || e === "both") && this.node.textElement && i.apply(this.node.textElement), this.activeFilters.add(t), this.node.options.filters || (this.node.options.filters = {}), (e === "vect" || e === "both") && (this.node.options.filters.vect = t), (e === "text" || e === "both") && (this.node.options.filters.text = t), this.node.id;
}
remove(t) {
const e = mt.get(t);
e && (this.node.backgroundRect && (e.remove(this.node.backgroundRect), On(this.node) && Nn(this.node)), this.node.textElement && e.remove(this.node.textElement), this.activeFilters.delete(t));
}
removeAll() {
for (const t of this.activeFilters)
this.remove(t);
this.activeFilters.clear();
}
applyAnimation(t, e) {
const i = e === "text" ? this.node.textElement : this.node.backgroundRect;
return pd(i, t) ? (this.node.options.animations || (this.node.options.animations = {}), this.node.options.animations[e] = t, !0) : !1;
}
removeAnimation(t) {
const e = t === "text" ? this.node.textElement : this.node.backgroundRect;
cr(e), this.node.options.animations && (this.node.options.animations[t] = void 0);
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
this.node.backgroundRect && On(this.node) && Nn(this.node);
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
function Md() {
const n = {};
for (const [t, e] of mt)
n[t] = { types: e.types || ["text", "vect"] };
return n;
}
class Td {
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
const Ed = /* @__PURE__ */ new Map(), kd = 10, St = (n) => String(Math.round(n * 1e3) / 1e3);
function xs(n, t, e = kd) {
const i = Math.max(0, Number(n) || 0), s = Math.max(0, Number(t) || 0), o = Math.max(0, Math.min(Number(e) || 0, i / 2, s / 2));
if (!o) return `M 0 0 H ${St(i)} V ${St(s)} H 0 Z`;
const r = St(o), a = (l, c) => `A ${r} ${r} 0 0 1 ${St(l)} ${St(c)}`;
return [
`M ${r} 0`,
`H ${St(i - o)}`,
a(i, o),
`V ${St(s - o)}`,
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
return !(i > 0) || !(s > 0) ? null : { path: n.pathAt(i, s), viewBox: `0 0 ${St(i)} ${St(s)}` };
}
const Z = Ed;
Z.set("rectangle", {
path: "M 0 0 H 100 V 60 H 0 Z",
defaultWidth: 100,
defaultHeight: 60,
viewBox: "0 0 100 60"
});
const Rd = 3 / 16, We = /* @__PURE__ */ new Map();
function Ss(n) {
const t = String(n || "").trim();
if (!t) return !1;
const e = We.get(t);
if (e !== void 0) return e;
let i = !1;
try {
i = Nd(t, Rd);
} catch {
i = !1;
}
return We.size > 500 && We.clear(), We.set(t, i), i;
}
function Nd(n, t) {
const { subpaths: e, points: i } = Jo(n);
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
const y = m < d || m > 1 - d, b = g < d || g > 1 - d;
let w;
if (y && b) {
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
].every(([m, g]) => u.some(({ u: y, v: b }) => Math.hypot(y - m, b - g) < 0.03));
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
const Od = (n) => typeof n == "string" && /^\s*[Mm]/.test(n);
function hi(n) {
if (!Od(n)) return !1;
try {
const t = Qo(n);
if (![t.x, t.y, t.width, t.height].every(Number.isFinite)) return !1;
const e = Math.max(t.width, t.height, 1);
return Math.abs(t.x) > e || Math.abs(t.y) > e;
} catch {
return !1;
}
}
function Ms(n) {
if (!hi(n)) return n;
try {
const t = Qo(n);
return Jc(n, `T${-t.x},${-t.y}`) || n;
} catch {
return n;
}
}
function Ts(n) {
return n && (hi(n.vectorPath) && (n.vectorPath = Ms(n.vectorPath)), hi(n.shape) && (n.shape = Ms(n.shape)), n);
}
const nt = Object.freeze({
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
}), Pd = {
empty: "The shape has no path.",
bad_character: "The shape path may hold only path commands and plain numbers.",
bad_syntax: "The shape path could not be read.",
too_long: `The shape path is too long (at most ${nt.maxInput} characters).`,
too_many_segments: `The shape has too many segments (at most ${nt.maxSegments}).`,
too_many_parts: `The shape has too many parts (at most ${nt.maxParts}).`,
bad_number: `The shape path has a number out of range (at most ${nt.maxMagnitude} either way).`,
not_closed: "Every part of the shape must be closed.",
degenerate: "The shape is too flat to hold a note.",
too_thin: "The shape is too thin to hold a note.",
bad_fill_rule: "The fill rule must be nonzero or evenodd.",
bad_name: `The shape needs a name of 1 to ${nt.maxName} characters.`
};
class Q extends Error {
constructor(t) {
super(Pd[t]), this.code = t;
}
}
const Id = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+-]*$/, Ld = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
function Dd(n) {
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
function Gd(n) {
if (typeof n != "string" || !n.trim()) throw new Q("empty");
if (n.length > nt.maxInput) throw new Q("too_long");
if (!Id.test(n)) throw new Q("bad_character");
const t = Dd(n), e = [];
let i = null, s = 0, o = 0, r = 0, a = 0, l = null, c = null, h = 0, d = "", u = 0;
const f = (y) => typeof y == "string" && /^[A-Za-z]$/.test(y), p = () => {
const y = t[h];
if (y === void 0 || f(y)) throw new Q("bad_syntax");
h++;
const b = Number(y);
if (!Number.isFinite(b)) throw new Q("bad_syntax");
if (Math.abs(b) > nt.maxMagnitude) throw new Q("bad_number");
return b;
}, m = () => {
const y = t[h];
if (typeof y != "string" || f(y)) throw new Q("bad_syntax");
const b = y.replace(/^\+/, "")[0];
if (b !== "0" && b !== "1") throw new Q("bad_syntax");
const w = y.replace(/^\+/, "").slice(1);
return w ? t[h] = w : h++, b === "1" ? 1 : 0;
}, g = (y) => {
if (!i) throw new Q("bad_syntax");
if (i.push(y), ++u > nt.maxSegments) throw new Q("too_many_segments");
};
for (; h < t.length; ) {
const y = t[h];
if (f(y))
d = y, h++;
else if (!d)
throw new Q("bad_syntax");
const b = d === d.toLowerCase(), w = d.toUpperCase(), v = Ld[w];
if (w === "Z") {
g({ c: "Z" }), s = r, o = a, l = c = null, d = "";
continue;
}
if (h >= t.length || f(t[h])) throw new Q("bad_syntax");
let x = !0;
for (; h < t.length && !f(t[h]); ) {
const S = b ? s : 0, T = b ? o : 0;
switch (w) {
case "M": {
const _ = p() + S, A = p() + T;
if (x) {
if (e.length >= nt.maxParts) throw new Q("too_many_parts");
i = [], e.push(i), g({ c: "M", x: _, y: A }), r = _, a = A;
} else
g({ c: "L", x: _, y: A });
s = _, o = A, l = c = null;
break;
}
case "L": {
const _ = p() + S, A = p() + T;
g({ c: "L", x: _, y: A }), s = _, o = A, l = c = null;
break;
}
case "H": {
const _ = p() + S;
g({ c: "L", x: _, y: o }), s = _, l = c = null;
break;
}
case "V": {
const _ = p() + T;
g({ c: "L", x: s, y: _ }), o = _, l = c = null;
break;
}
case "C": {
const _ = p() + S, A = p() + T, C = p() + S, M = p() + T, R = p() + S, N = p() + T;
g({ c: "C", x1: _, y1: A, x2: C, y2: M, x: R, y: N }), l = { x: C, y: M }, c = null, s = R, o = N;
break;
}
case "S": {
const _ = l ? 2 * s - l.x : s, A = l ? 2 * o - l.y : o, C = p() + S, M = p() + T, R = p() + S, N = p() + T;
g({ c: "C", x1: _, y1: A, x2: C, y2: M, x: R, y: N }), l = { x: C, y: M }, c = null, s = R, o = N;
break;
}
case "Q": {
const _ = p() + S, A = p() + T, C = p() + S, M = p() + T;
g({ c: "Q", x1: _, y1: A, x: C, y: M }), c = { x: _, y: A }, l = null, s = C, o = M;
break;
}
case "T": {
const _ = c ? 2 * s - c.x : s, A = c ? 2 * o - c.y : o, C = p() + S, M = p() + T;
g({ c: "Q", x1: _, y1: A, x: C, y: M }), c = { x: _, y: A }, l = null, s = C, o = M;
break;
}
case "A": {
const _ = Math.abs(p()), A = Math.abs(p()), C = p(), M = m(), R = m(), N = p() + S, B = p() + T;
g({ c: "A", rx: _, ry: A, rot: C, large: M, sweep: R, x: N, y: B }), s = N, o = B, l = c = null;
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
function zd(n, t, e, i = 12) {
let { rx: s, ry: o } = e;
const { x: r, y: a } = e;
if (s === 0 || o === 0 || n === r && t === a) return [[r, a]];
const l = e.rot * Math.PI / 180, c = Math.cos(l), h = Math.sin(l), d = (n - r) / 2, u = (t - a) / 2, f = c * d + h * u, p = -h * d + c * u, m = f * f / (s * s) + p * p / (o * o);
if (m > 1) {
const R = Math.sqrt(m);
s *= R, o *= R;
}
const g = s * s * o * o - s * s * p * p - o * o * f * f, y = s * s * p * p + o * o * f * f;
let b = Math.sqrt(Math.max(0, g / y));
e.large === e.sweep && (b = -b);
const w = b * s * p / o, v = -b * o * f / s, x = c * w - h * v + (n + r) / 2, S = h * w + c * v + (t + a) / 2, T = (R, N, B, k) => Math.atan2(R * k - N * B, R * B + N * k), _ = T(1, 0, (f - w) / s, (p - v) / o);
let A = T((f - w) / s, (p - v) / o, (-f - w) / s, (-p - v) / o);
!e.sweep && A > 0 && (A -= 2 * Math.PI), e.sweep && A < 0 && (A += 2 * Math.PI);
const C = Math.max(2, Math.ceil(Math.abs(A) / (Math.PI / 2) * i)), M = [];
for (let R = 1; R <= C; R++) {
const N = _ + A * R / C, B = s * Math.cos(N), k = o * Math.sin(N);
M.push([c * B - h * k + x, h * B + c * k + S]);
}
return M[M.length - 1] = [r, a], M;
}
function Bd(n) {
let t = 0, e = 0, i = 0;
for (const h of n) for (const d of h)
d.c === "C" || d.c === "Q" ? t++ : d.c === "A" ? e++ : d.c !== "Z" && i++;
const s = i + t * 16 + e * 48, o = s > nt.maxPoints ? Math.max(0, nt.maxPoints - i) / Math.max(1, s - i) : 1, r = Math.max(2, Math.floor(16 * o)), a = Math.max(2, Math.floor(12 * o)), l = Math.max(0.5, 12 * o), c = [];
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
const g = m / r, y = 1 - g;
d.push([
y * y * y * u + 3 * y * y * g * p.x1 + 3 * y * g * g * p.x2 + g * g * g * p.x,
y * y * y * f + 3 * y * y * g * p.y1 + 3 * y * g * g * p.y2 + g * g * g * p.y
]);
}
break;
case "Q":
for (let m = 1; m <= a; m++) {
const g = m / a, y = 1 - g;
d.push([y * y * u + 2 * y * g * p.x1 + g * g * p.x, y * y * f + 2 * y * g * p.y1 + g * g * p.y]);
}
break;
case "A":
d.push(...zd(u, f, p, l));
break;
}
p.c !== "Z" ? (u = p.x, f = p.y) : d.length && ([u, f] = d[0]);
}
d.length && c.push(d);
}
return c;
}
function Fd(n) {
let t = 1 / 0, e = 1 / 0, i = -1 / 0, s = -1 / 0;
for (const o of n)
for (const [r, a] of o)
r < t && (t = r), a < e && (e = a), r > i && (i = r), a > s && (s = a);
return { x: t, y: e, w: i - t, h: s - e };
}
const q = 48;
function Es(n, t, e, i) {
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
function Hd(n, t) {
const e = Fd(n), i = (l) => Math.min(l, 0.99999) || 1e-5, s = Array.from({ length: q + 1 }, (l, c) => e.x + i(c / q) * e.w), o = Array.from({ length: q }, (l, c) => e.x + (c + 0.5) / q * e.w), r = [];
for (let l = 0; l <= q; l++) r[l] = Es(n, e.y + i(l / q) * e.h, s, t);
const a = [];
for (let l = 0; l < q; l++) {
const c = Es(n, e.y + (l + 0.5) / q * e.h, o, t);
a[l] = [];
for (let h = 0; h < q; h++)
a[l][h] = r[l][h] && r[l][h + 1] && r[l + 1][h] && r[l + 1][h + 1] && c[h];
}
return a;
}
function $d(n, t = "nonzero") {
let e;
try {
e = Bd(Gd(n));
} catch {
return null;
}
const s = Hd(e, t === "evenodd" ? "evenodd" : "nonzero"), o = new Array(q).fill(0);
let r = null;
for (let f = 0; f < q; f++) {
for (let p = 0; p < q; p++) o[p] = s[f][p] ? o[p] + 1 : 0;
for (let p = 0; p < q; p++) {
let m = 1 / 0;
for (let g = p; g < q && o[g] > 0; g++) {
m = Math.min(m, o[g]);
const y = (g - p + 1) / q, b = m / q, w = y * b * Math.min(1, y / b);
(!r || w > r.score) && (r = { score: w, x: p / q, y: (f - m + 1) / q, w: y, h: b });
}
}
}
if (!r || r.w < nt.minTextBox || r.h < nt.minTextBox) return null;
const a = nt.textBoxCap;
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
n[e] !== void 0 && t[i] === void 0 && (t[i] = i === "shape" ? Xd(n[e]) : n[e], delete t[e]);
return n.blnStraight !== void 0 && (t.isStraightLine = n.blnStraight, delete t.blnStraight), fr(t), t;
}
function Yd(n) {
if (!n || typeof n != "object") return !1;
const t = n;
return t.width !== void 0 || t.height !== void 0;
}
function fr(n) {
return n && Yd(n.textOffset) && (n.textOffset = { x: 0, y: 0 }), n;
}
function pt(n) {
const t = { ...n };
return t.xPos = n.x, t.yPos = n.y, t.foregroundColor = n.fontColor, n.shape && (t.shapeHint = n.shape), n.svgContent && (t.svgString = n.svgContent), t;
}
function Ud(n) {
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
function Wd(n) {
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
function Xd(n) {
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
const Pn = Object.freeze({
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
}), ks = Object.freeze({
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
function In() {
try {
return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
} catch {
return !1;
}
}
function qd(n, t) {
for (const e of n) {
let i;
try {
i = e.governs(t);
} catch (s) {
console.warn("DRAG_POLICY: governs() threw; treating the note as governed", s), i = !0;
}
if (i)
return {
policy: e,
capabilities: i === !0 ? ks : { ...ks, ...i }
};
}
return null;
}
function Vd(n, t, e = 0) {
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
Math.abs(h) > r / 2 + e || Math.abs(d) > a / 2 + e || (!i || Zd(s, i)) && (i = s);
}
return i;
}
function Zd(n, t) {
const e = n.svgGroup?.node, i = t.svgGroup?.node;
return !e || !i || typeof i.compareDocumentPosition != "function" ? !0 : (i.compareDocumentPosition(e) & 4) !== 0;
}
const ee = Object.freeze({
fontSize: 14,
fontFamily: "Arial, sans-serif",
fontColor: "#000000",
borderColor: "#cccccc",
borderWidth: 1,
backgroundColor: "#f0f0f0"
}), Rs = 0.3, Kd = 0.5, Qd = /(?<=[/.\-_?&=#])(?=.)/u;
function Ns(n, t, e) {
if (!n) return { text: n, lines: [], scale: 1 };
const i = Math.max(1, t), s = i / Rs, o = (d) => {
const u = [];
let f = "";
for (const p of d)
f && e(f + p) > i ? (u.push(f), f = p) : f += p;
return f && u.push(f), u;
}, r = String(n).split(`
`).map((d) => {
const u = [];
for (const f of d.split(/\s+/).filter(Boolean)) {
if (e(f) <= i / Kd) {
u.push({ text: f, joined: !1 });
continue;
}
const m = f.split(Qd).filter(Boolean);
(m.length > 1 ? m : [f]).forEach((y, b) => {
(e(y) <= s ? [y] : o(y)).forEach(
(v, x) => u.push({ text: v, joined: b > 0 || x > 0 })
);
});
}
return u;
}), a = Math.max(
0,
...r.flat().map((d) => e(d.text))
), l = Math.min(Math.max(i, a), s), c = Math.max(Rs, Math.min(1, i / l)), h = [];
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
const Jd = [100, 200, 300, 400, 500, 600, 700, 800, 900], an = Object.freeze({
letterSpacingMin: -0.1,
letterSpacingMax: 1,
lineHeightMin: 0.8,
lineHeightMax: 3
}), tu = ["canvas", "portable", "designTools"], pr = 1.3, mr = (n, t, e) => typeof n == "number" && Number.isFinite(n) && n >= t && n <= e;
function qi(n) {
if (n === "bold") return "bold";
const t = typeof n == "number" ? n : typeof n == "string" && /^\d{3}$/.test(n.trim()) ? Number(n) : NaN;
return !Jd.includes(t) || t === 400 ? null : String(t);
}
function gr(n) {
return mr(n.lineHeight, an.lineHeightMin, an.lineHeightMax) ? n.lineHeight : pr;
}
function di(n) {
return mr(n.letterSpacing, an.letterSpacingMin, an.letterSpacingMax) ? n.letterSpacing : 0;
}
function Os(n, t) {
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
function eu(n, t, e) {
const i = qi(n.fontWeight);
return `${n.fontStyle === "italic" ? "italic " : ""}${i ? `${i} ` : ""}${t}px ${e}`;
}
function Ps(n, t) {
if (!n) return;
const e = di(t);
n.attr({
"font-weight": qi(t.fontWeight),
"font-style": t.fontStyle || null,
"letter-spacing": e ? `${Math.round(e * 1e3) / 1e3}em` : null
});
const i = n.node, s = t.numeric === "tabular" ? "tabular-nums" : "";
i?.style && (s || i.style.fontVariantNumeric) && (i.style.fontVariantNumeric = s, !s && typeof i.getAttribute == "function" && !i.getAttribute("style") && i.removeAttribute("style"));
const o = gr(t), r = Number(n.dom?.leading ?? pr);
typeof n.leading == "function" && Math.abs(r - o) > 1e-9 && n.leading(o);
}
const ui = "http://www.w3.org/2000/svg", nu = /^(?:svg|g|defs|title|desc|metadata|symbol|use|switch|a|style|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|textPath|image|linearGradient|radialGradient|stop|pattern|clipPath|mask|marker|filter|fe(?!Image)[A-Z][A-Za-z]+)$/, iu = /^(?:d|in|orient|order|radius|stdDeviation|baseFrequency|xml:space)$/, Is = /\\|(?:url|src|image(?:-set)?|cross-fade)\((?!["'\s]*#)/i;
function su(n, t) {
const e = [];
for (const i of t.querySelectorAll("style")) {
n.head.append(i);
for (const { selectorText: s, style: o } of i.sheet?.cssRules ?? [])
for (const r of s?.split(",") ?? []) {
const a = (l) => r.split(l).length;
e.unshift([a("#") * 999 + a(/[.[:]/) * 99 + a(/\b[ >+~]/), r, o.cssText]);
}
}
for (const [, i, s] of e.sort((o, r) => r[0] - o[0]))
for (const { style: o } of t.querySelectorAll(i)) o.cssText = s + o.cssText;
}
function yr(n) {
if (n.nodeType === 3) return n.nodeValue;
if (n.nodeType !== 1) return "";
const { localName: t, attributes: e, style: i } = n;
if (/^(?!svg:)\w+:/.test(t)) return "";
if (n.namespaceURI !== ui || !nu.test(t)) throw t;
const s = document.createElementNS(ui, t);
for (const { name: o, value: r, namespaceURI: a } of e) {
const l = /^(?:xlink:)?href$/.test(o);
if (/^on/.test(o) || l && !/^\s*(?:(?:https?|mailto):|data:image\/|[^:]*$)/i.test(r)) throw o;
(l ? t === "image" || t !== "a" && /^\s*#/.test(r) : o !== "style" && (iu.test(o) || o in n || o in i) && !Is.test(r)) && s.setAttributeNS(a, o, r);
}
for (const o of Array.from(i)) {
const r = i.getPropertyValue(o);
Is.test(r) || s.style.setProperty(o, r);
}
return s.append(...Array.from(n.childNodes, yr)), /^(?:metadata|style)$/.test(t) ? "" : s;
}
function br(n) {
try {
const t = document.implementation.createHTMLDocument(""), e = t.createElementNS(ui, "g");
return e.innerHTML = n, su(t, e), yr(e);
} catch {
return null;
}
}
const ou = (n) => br(n)?.innerHTML ?? null;
let ot = null, Ln = null;
function wr() {
return Ln ?? (Ln = import("./canvas-noteExtras-I7IA7I5e.mjs").then(
(n) => ot = n,
(n) => {
throw Ln = null, console.warn("SLATE: the note extras could not load", n), n;
}
)), Ln;
}
const $e = (n) => void wr().then(n, () => {
}), ru = (n) => !!(n && (n.sbRole != null || n.sbPart != null || n.cite != null || n.sbAccent != null));
function au(n) {
if (ot) return ot.applyRoleAttributes(n);
ru(n?.options) && $e((t) => n?.isRemoved || t.applyRoleAttributes(n));
}
function lu(n) {
if (ot) return ot.drawArtwork(n);
$e((t) => t.drawArtwork(n));
}
function Vf(n) {
if (ot) return ot.previewMarkup(n);
const t = n?.options || {}, e = t.svgContent;
return typeof e != "string" || !e ? null : t.artwork ? (wr().catch(() => {
}), null) : ou(e);
}
function cu(n, t) {
if (ot) return ot.applyTypePackage(n, t);
$e((e) => e.applyTypePackage(n, t));
}
function hu(n, t) {
if (ot) return ot.applyArtworkPackage(n, t);
$e((e) => e.applyArtworkPackage(n, t));
}
function du(n, t) {
if (ot) return ot.applyNoteRoleOptions(n, t);
t && ("sbRole" in t || "sbPart" in t || "cite" in t) && $e((e) => n?.isRemoved || e.applyNoteRoleOptions(n, t));
}
const Dn = /* @__PURE__ */ new Map(), uu = 4, fu = 56, pu = 900;
let fi = null, mu = null;
const Ls = () => mu ?? (mu = import("./canvas-plugPreview-CWXUOj2T.mjs").then((n) => fi = n)), pe = ["top", "right", "bottom", "left"], gu = {
top: "Add connected note above",
right: "Add connected note to the right",
bottom: "Add connected note below",
left: "Add connected note to the left"
};
let ne;
function Ds(n) {
return qi(n);
}
function yu(n, t = 1.3) {
const e = String(n ?? "").trim().toLowerCase();
let i = typeof n == "number" ? n : parseFloat(e);
return typeof n != "number" && e.endsWith("pt") && (i = i * 4 / 3), (Number.isFinite(i) && i > 0 ? i : 14) * t;
}
const bu = /* @__PURE__ */ new Set(["rectangle", "rect", "square", "roundedrectangle", "stickynote"]);
function vr(n) {
return bu.has(n) || /^m\s*[\d.]+[\s,]+0\s*h\s*[\d.]+/.test(n.trim());
}
function wu(n, t, e, i = !1, s = 12, o = null) {
const r = String(n || "rectangle").toLowerCase();
return !i && o && o.w >= 2 * s && o.h >= 2 * s ? { cx: o.x + o.w - s - 2, cy: o.y + s + 2 } : !i && (vr(r) || !r) ? { cx: t - s - 4, cy: s + 4 } : !i && (r === "circle" || r === "ellipse") ? { cx: t * 0.85, cy: e * 0.15 } : { cx: t * 0.72, cy: e * 0.28 };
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
}, Ts(this.options), this.ready = new Promise((i, s) => {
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
console.error("NODE_DEBUG: Error in createAsync for", this.id, t), this._initFailed = !0, this._rejectReady(t);
}
}
finishCreate() {
au(this);
const t = !!this.options.svgContent;
if (t && (this.options.backgroundColor = "none", this.options.borderWidth = 0), this.createBackground(), t || this.createText(), this.position(this.options.x, this.options.y), this.options.svgContent && this.options.artwork)
lu(this);
else if (this.options.svgContent) {
const s = this.options.width, o = this.options.height, r = this.backgroundRect.x?.() ?? 0, a = this.backgroundRect.y?.() ?? 0;
this.nestedSvg = this.svgGroup.nested().size(s, o).move(r, a);
const l = br(this.options.svgContent);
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
this.options.shape === "circle" && (e.preserveAspectRatio = !0), this.resizeRotate = new _h(this, e), this.connector = new Th(this, this.options.connector), this.relationships = new Eh(this), this.images = new kh(this);
const i = Yh();
i && (this.media = new i.MediaNote(this)), this.editor = new Jh(this), this.links = new nd(this), this.filters = new Cd(this), this.menu = new Td(this), this.options.image && this.images.set(
this.options.image,
this.options.imageOrigWidth,
this.options.imageOrigHeight
), this.options.filters?.vect && this.filters.apply(this.options.filters.vect, "vect"), this.options.filters?.text && this.filters.apply(this.options.filters.text, "text"), this.options.animations?.vect && this.filters.applyAnimation(this.options.animations.vect, "vect"), this.options.animations?.text && this.filters.applyAnimation(this.options.animations.text, "text"), this.options.allowDrag && !this.options.isLocked && this.makeDraggable(), this.setupSelectionBehavior(), typeof this.options.customRender == "function" && this.options.customRender(this.svgGroup, this.options), t || this.centerText(), this.options.rotate?.rotationAngle && this.applyPositionAndRotation(), this.svgGroup.node.setAttribute("aria-label", this.options.text || "Unnamed node");
try {
this.slate.markersContainer?.front?.();
} catch {
}
this.updateLinkIndicator(), this.options.media && (this.media ? this.media.render() : Uh().then((s) => {
this._destroyed || this.media || (this.media = new s.MediaNote(this), this.options.media && this.media.render());
}).catch((s) => console.warn("NODE: the video note could not load", s))), this.applyGovernance(), this.slate.isLoading?.() || this.slate.keepLinesUnderNotes?.(), this._resolveReady();
}
updateLinkIndicator() {
try {
this._linkBadge && (this._linkBadge.remove(), this._linkBadge = void 0);
const t = this.options.link;
if (!t?.show || !t.data) return;
const e = this.options.width || 0, i = this.options.height || 0, s = 12, { cx: o, cy: r } = wu(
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
import("./canvas-drillNav-BMdLRVET.mjs").then((p) => {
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
const y = document.createElementNS("http://www.w3.org/2000/svg", "text");
y.setAttribute("x", String(o)), y.setAttribute("y", String(r)), y.setAttribute("text-anchor", "middle"), y.setAttribute("dominant-baseline", "central"), y.setAttribute("font-family", "sans-serif"), y.setAttribute("font-size", h ? "11" : "15"), y.setAttribute("font-weight", "bold"), y.setAttribute("fill", h ? "#2d6cdf" : "#fff"), y.setAttribute("pointer-events", "none"), y.textContent = l(a.linkGlyph).slice(0, 2) || "↗", d.node.appendChild(y), h && d.node.setAttribute("data-link-look", "outline");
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
const g = _s(f, t, e), y = p.path(g ? g.path : f.path).fill(i).stroke(d);
if (g)
try {
p.node.setAttribute("overflow", "visible");
} catch {
}
if (this.isCustomShape())
try {
y.node.setAttribute("fill-rule", this.options.fillRule === "evenodd" ? "evenodd" : "nonzero"), y.node.setAttribute("vector-effect", "non-scaling-stroke"), p.node.setAttribute("overflow", "visible");
} catch {
}
if (p.viewbox((g || f).viewBox), !g)
try {
const b = ye(this.svgGroup?.node, () => y.bbox());
b.width > 0 && b.height > 0 && p.viewbox(b.x, b.y, b.width, b.height);
} catch {
}
h !== void 0 && y.opacity(h), this.backgroundRect = p, vh(p, y), this.contentPath = y;
try {
y.node.setAttribute("data-node-background-path", "1"), this.options.svgContent || y.node.setAttribute("data-shape-path", "1");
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
i && String(i).includes("-") && this.applyShapeFill(this.contentPath ?? this.backgroundRect, i), yd(this);
}
setShape(t, e) {
if (!this.svgGroup || this.nestedSvg) return;
const i = !!this.resizeRotate && this.resizeRotate.isEnabled();
try {
i && this.resizeRotate.disable();
} catch {
}
try {
hd(this.backgroundRect);
} catch {
}
this.backgroundRect = void 0, this.contentPath = void 0;
try {
this.resizeTarget?.remove?.();
} catch {
}
this.resizeTarget = void 0, this.options.shape = t, this.options.vectorPath = e ?? t, Ts(this.options), t !== "custom" && (delete this.options.fillRule, delete this.options.textBox, delete this.options.shapeRef), this.createBackground(), this.images?.update();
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
"font-weight": Ds(this.options.fontWeight)
}), Ps(this.textElement, this.options), this.textElement.on("rebuild", () => this.applyLineStyles()), this.applyLineStyles(), this.centerText();
const a = this.options.height;
this.fitHeightToText(), import("./canvas-noteSettle-CRZw6OxT.mjs").then((l) => l.noteDrawn(this, a), () => {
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
}), this.textElement.attr("font-style", s || null), this.textElement.attr("font-weight", Ds(this.options.fontWeight)), Ps(this.textElement, this.options), this.options.text && this.renderWrappedText(this.options.text), this.centerText();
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
Dn.has(a) || Dn.set(a, $d(a, this.options.fillRule || "nonzero")), o = Dn.get(a);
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
return vr(e) && (this.options.width || 0) >= 140 ? 28 : 0;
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
if (d?.fontSize && c.setAttribute("font-size", String(d.fontSize)), d?.color && c.setAttribute("fill", d.color), d?.weight && c.setAttribute("font-weight", d.weight), h > 0) {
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
o = (this._measureCanvas || (this._measureCanvas = document.createElement("canvas"))).getContext("2d"), o && (o.font = eu(this.options, i, s));
} catch {
o = null;
}
const r = di(this.options) * i, a = this.lineStylesOf();
if (a) {
const h = [], d = [];
let u = 1;
return String(Os(t, this.options.textTransform)).split(`
`).forEach((f, p) => {
const m = a[p], g = Number(m?.fontSize) || Number(i) || 14, y = (m?.weight ?? this.options.fontWeight) === "bold";
o && (o.font = `${y ? "bold " : ""}${g}px ${s}`);
const b = di(this.options) * g, w = (x) => (o ? o.measureText(x).width : x.length * g * 0.55) + b * Array.from(x).length, v = f.trim() ? Ns(f, e, w) : { lines: [""], scale: 1 };
u = Math.min(u, v.scale);
for (const x of v.lines)
h.push(x), d.push(p);
}), this._textFitScale = u, this._lineParas = d, h.join(`
`);
}
this._lineParas = null;
const l = (h) => (o ? o.measureText(h).width : h.length * i * 0.55) + r * Array.from(h).length;
t = Os(t, this.options.textTransform);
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
fr(this.options);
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
const g = this._textExtraHeight ?? (m - 1) * yu(this.options.fontSize, gr(this.options));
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
(ne || (ne = import("./canvas-alignGuides-Bcsn_e7n.mjs").then((l) => ne = l, () => ne = 0))).end?.(this);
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
this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, f === "refused" && this.position(d.x, d.y, () => this.reframeAfterGlide(), void 0, In() ? 0 : 180), this.isOnSlate() ? this.settleAfterDrag() : this.isDragging = !1;
return;
}
}
if (i.length && this.preDragPosition && e) {
const d = { ...this.preDragPosition }, u = Math.abs((this.options.x ?? 0) - d.x) > 0.5 || Math.abs((this.options.y ?? 0) - d.y) > 0.5, f = [d, ...i.map((m) => ({ x: m.x, y: m.y }))], p = u ? this.slate.offerFreeGroupDrop?.([this, ...i.map((m) => m.node)], this.slate.clientToWorld(e), f) : null;
if (p) {
if (this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, p === "refused") {
const m = In() ? 0 : 180;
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
}, g = m(d), y = m((w) => typeof p?.endDrag == "function" ? p.endDrag(w) : r("touchcancel")), b = m(c);
f?.addEventListener("touchmove", g), f?.addEventListener("touchend", y), f?.addEventListener("touchcancel", b), this._governed = {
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
window.removeEventListener(u, d, !0), window.removeEventListener("keydown", a, !0), window.removeEventListener("blur", h), window.removeEventListener("touchcancel", c, !0), window.removeEventListener("pointercancel", l, !0), f?.removeEventListener("touchmove", g), f?.removeEventListener("touchend", y), f?.removeEventListener("touchcancel", b);
}
}, this.slate._governedDragNode = this;
}
moveGovernedDrag(t, e) {
const i = this.pointerFromDragEvent(e);
if (!i || t.refused) return;
const s = { clientX: i.x, clientY: i.y, pointerType: t.pointerType };
if (!t.started) {
if (Math.hypot(i.x - t.startClient.x, i.y - t.startClient.y) < uu) return;
let r = !0;
try {
r = t.policy.onStart?.(this, t.startWorld, s) !== !1;
} catch (l) {
console.warn("DRAG_POLICY: onStart threw; refusing the drag", l), r = !1;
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
console.warn("DRAG_POLICY: onMove threw", s);
}
}));
}
edgePanVelocity(t, e) {
const i = this.slate.element?.getBoundingClientRect?.();
if (!i || typeof window > "u") return { x: 0, y: 0 };
const s = Math.max(i.left, 0), o = Math.max(i.top, 0), r = Math.min(i.right, window.innerWidth || i.right), a = Math.min(i.bottom, window.innerHeight || i.bottom), l = Math.min(fu, (r - s) / 4, (a - o) / 4);
if (!(l > 0)) return { x: 0, y: 0 };
const c = (u) => {
if (u >= l) return 0;
const f = Math.min(1, (l - u) / l);
return f * f * pu;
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
}, r = In();
if (t.started) {
let a = { accept: !1 };
if (e)
try {
a = t.policy.onEnd(this, e.point, e.gesture) ?? { accept: !1 };
} catch (l) {
console.warn("DRAG_POLICY: onEnd threw; refusing the drop", l);
}
else
try {
t.policy.onCancel?.(this, i);
} catch (l) {
console.warn("DRAG_POLICY: onCancel threw", l);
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
this._destroyed = !0, this.slate?._connHoverOwner === this && (this.slate._connHoverOwner = null), this._svgViewboxTimeoutId !== null && (clearTimeout(this._svgViewboxTimeoutId), this._svgViewboxTimeoutId = null), this._dragEndTimeoutId !== null && (clearTimeout(this._dragEndTimeoutId), this._dragEndTimeoutId = null), this._previewViewboxTimeoutId !== null && (clearTimeout(this._previewViewboxTimeoutId), this._previewViewboxTimeoutId = null), this.resizeRotate && this.resizeRotate.isEnabled() && this.resizeRotate.disable(), this.connector && this.connector.isActive && this.connector.disable(), this.relationships && (this.relationships.disable(), this.relationships.removeAll()), this.connectionHandles.container && (this.connectionHandles.container.remove(), this.connectionHandles.container = void 0), this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview.container = void 0), this.media?.destroy(), this.svgGroup.remove(), vs(this), this.isDragging = !1;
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
else if (this.backgroundRect instanceof pn) {
const s = this.options.width = this.options.height = Math.min(t, e);
this.backgroundRect.size(s, s);
} else if (this.backgroundRect instanceof Ge)
this.backgroundRect.size(t, e);
else {
try {
this.backgroundRect.size?.(t, e);
} catch (s) {
console.warn("NODE_DEBUG: Shape not resized:", s);
}
this.redrawSizedOutline(t, e);
}
if (this.nestedSvg) {
const s = this.backgroundRect.x?.() ?? 0, o = this.backgroundRect.y?.() ?? 0;
this.nestedSvg.size(t, e).move(s, o);
}
if (bd(this), this.images?.fit(), this.resizeTarget)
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
if (this.options.fillGradient && wd(this, t) || !t?.fill || !e) return;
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
].includes(s), r = this.options.fontColor || "#000000", a = String(gd(this.options) ?? t);
if (o && this.textElement && a.startsWith("#") && sd(r, a) < 3) {
const l = ar(a);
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
console.warn("NODE_DEBUG: children not placed:", l);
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
console.warn("NODE_DEBUG: No transform:", e);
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
const { x: m = 0, y: g = 0, width: y = 0, height: b = 0 } = t.options;
d = t.getRotation() ? t.svgGroup.rbox(i.canvas) : { x: m, y: g, x2: m + y, y2: g + b };
}
const u = (m, g, y, b) => {
const w = Math.min(24, Math.max(0, (b - (g - m)) / 2));
return g - m > b ? (m + g) / 2 - b / 2 : m - w < y ? m - w : g + w > y + b ? g + w - b : y;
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
const y = this.svgGroup.rbox(t.canvas);
i = y.x + y.width / 2, s = y.y;
} catch {
i = (this.options.x || 0) + (this.options.width || 0) / 2, s = this.options.y || 0;
}
const o = 15, r = 6, a = "#5b6472", l = t.capabilitiesOf?.(this), c = !!t.governanceOf?.(this);
if (c && l?.canDelete === !1) return;
const h = [];
if (l?.canDelete !== !1 && t.mayDelete?.(this) !== !1 && h.push({ key: "delete", color: "#e5484d", onClick: () => this.slate.removeNode(this.id) }), l?.canConnect !== !1 && h.push({ key: "plug", color: a, onPress: (y) => this.startConnectDrag(y) }), !c && typeof t.options?.events?.onMenuRequested == "function" && h.push({ key: "cog", color: a, onClick: () => this.menu?.open?.() }), !h.length) return;
const d = h.length, u = o * 2 + r, f = d * (o * 2) + (d - 1) * r, p = i - f / 2 + o, m = s - (o + 28 + 36), g = e.group().addClass("node-cog").addClass("node-toolbar");
g.rect(f + 14, o * 2 + 10).radius((o * 2 + 10) / 2).center(i, m).fill("#ffffff").stroke({ color: "#e3e5ea", width: 1 }), h.forEach((y, b) => {
const w = p + b * u, v = g.group().addClass(`node-tool-${y.key}`);
v.circle(o * 2).center(w, m).fill("#ffffff").attr("fill-opacity", 1e-3), ae.drawToolIcon(v, y.key, w, m, y.color), v.attr("pointer-events", "all");
try {
v.node.style.cursor = "pointer";
} catch {
}
v.on("mousedown", (x) => {
x.stopPropagation?.(), y.onPress && y.onPress(x);
}), v.on("click", (x) => {
x.stopPropagation?.(), y.onClick?.();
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
const b = this.svgGroup.rbox(i);
o = b.cx, r = b.cy;
} catch {
o = (this.options.x || 0) + (this.options.width || 0) / 2, r = (this.options.y || 0) + (this.options.height || 0) / 2;
}
const a = s.path(`M ${o} ${r} L ${o} ${r}`).fill("none").stroke({ color: "#007cff", width: 2, dasharray: "6,4", linecap: "round" }).addClass("connect-drag-line");
a.attr("pointer-events", "none");
let l = null;
try {
l = s.marker(7, 7, (b) => {
b.path("M0,0 L7,3.5 L0,7 z").fill("#007cff").attr("pointer-events", "none");
}), l.ref(6, 3.5), l.attr("pointer-events", "none"), a.marker("end", l);
} catch {
}
try {
e.markersContainer?.front?.();
} catch {
}
const c = (b, w, v, x) => {
const S = Math.hypot(b, w);
if (S > 1e-4) return [b / S, w / S];
const T = Math.hypot(v, x) || 1;
return [v / T, x / T];
}, h = (b, w, v) => {
const x = (b.x || 0) + (b.width || 0) / 2, S = (b.y || 0) + (b.height || 0) / 2, T = w - x, _ = v - S;
if (Math.abs(T) < 1e-3 && Math.abs(_) < 1e-3) return { x, y: S };
const A = T !== 0 ? (b.width || 0) / 2 / Math.abs(T) : 1 / 0, C = _ !== 0 ? (b.height || 0) / 2 / Math.abs(_) : 1 / 0, M = Math.min(A, C);
return { x: x + T * M, y: S + _ * M };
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
}, f = (b, w) => {
try {
return i.point(b, w);
} catch {
return { x: o, y: r };
}
}, p = (b, w) => {
let v;
try {
v = a.node.style.display, a.node.style.display = "none";
} catch {
}
const x = document.elementFromPoint(b, w);
try {
v !== void 0 && (a.node.style.display = v);
} catch {
}
const T = x?.closest?.("[data-node-id]")?.getAttribute?.("data-node-id");
if (T && T !== this.id) return e.nodes?.one?.(T) || null;
try {
const _ = e.nodes?.allNodes || [];
for (const A of _) {
if (!A || A.id === this.id) continue;
const C = document.querySelector(`#slateCanvas [data-node-id="${A.id}"]`)?.getBoundingClientRect?.(), M = 14;
if (C && b >= C.left - M && b <= C.right + M && w >= C.top - M && w <= C.bottom + M)
return A;
}
} catch {
}
return null;
}, m = (b) => !!b && e.capabilitiesOf?.(b).canConnect === !1, g = (b) => {
if (t.pointerId != null && b.pointerId !== t.pointerId) return;
const w = f(b.clientX, b.clientY), v = p(b.clientX, b.clientY), x = m(v) ? null : v;
if (x && x.options) {
const S = x.options, T = (S.x || 0) + (S.width || 0) / 2, _ = (S.y || 0) + (S.height || 0) / 2, A = (xt, Nt, at, $t) => {
try {
const Kt = xt && xt.svgGroup;
if (Kt) {
const _t = re(Kt, [at, $t]);
if (_t && isFinite(_t[0]) && isFinite(_t[1]))
return { x: _t[0], y: _t[1] };
}
} catch {
}
return h(Nt, at, $t);
}, C = A(x, S, o, r), M = A(this, this.options, T, _), R = C.x - M.x, N = C.y - M.y, B = Math.hypot(R, N) || 1, k = c(M.x - o, M.y - r, R, N), j = c(C.x - T, C.y - _, -R, -N), K = Math.max(30, Math.min(B * 0.45, 90)), ut = M.x + k[0] * K, vt = M.y + k[1] * K, Ht = C.x + j[0] * K, Rt = C.y + j[1] * K;
a.plot(
`M ${M.x} ${M.y} C ${ut} ${vt} ${Ht} ${Rt} ${C.x} ${C.y}`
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
}, y = (b) => {
if (t.pointerId != null && b.pointerId !== t.pointerId) return;
window.removeEventListener("pointercancel", y, !0), window.removeEventListener("pointermove", g, !0), window.removeEventListener("pointerup", y, !0), this._connectDragging = !1;
try {
a.remove(), l?.remove?.(), i.node.querySelectorAll(
".connect-drag-line"
).forEach((x) => x.remove());
} catch {
}
if (u(), b.type === "pointercancel") return;
const w = p(b.clientX, b.clientY);
if (!m(w)) {
if (w && w.id !== this.id)
try {
let v;
try {
const x = f(b.clientX, b.clientY), S = w.options || {}, T = rn(
{ x: S.x || 0, y: S.y || 0, width: S.width || 1, height: S.height || 1, rotation: S.rotate?.rotationAngle || 0 },
x
), _ = sr(T.x, T.y);
_ && (v = { targetAnchor: _ });
} catch {
}
this.relationships.addAssociation(w, v);
} catch {
}
else if (!w)
try {
const v = f(b.clientX, b.clientY), x = this.options, S = 16, T = v.x >= (x.x || 0) - S && v.x <= (x.x || 0) + (x.width || 0) + S && v.y >= (x.y || 0) - S && v.y <= (x.y || 0) + (x.height || 0) + S;
if (!e.isReadOnly?.() && !T) {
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
window.addEventListener("pointermove", g, !0), window.addEventListener("pointerup", y, !0), window.addEventListener("pointercancel", y, !0);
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
}), Ls().catch(() => {
}), pe.forEach((e) => {
const i = this.connectionHandles.container;
if (!i) return;
const s = i.circle(0).attr({ "fill-opacity": 0 }).addClass("connection-handle-hit"), o = i.circle(0).fill("#007cff").stroke("#ffffff").attr({ role: "button", tabindex: -1, "aria-label": gu[e] }).addClass(`connection-handle connection-handle-${e}`);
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
const [m, g] = u[f], y = m * a.a + g * a.c + a.e, b = m * a.b + g * a.d + a.f, w = 12 * h / (Math.hypot(y - l, b - c) || 1), v = y + (y - l) * w, x = b + (b - c) * w;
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
const o = dd(t.node);
if (o) {
const l = new O(o);
s = i.inverseO().multiplyO(l);
} else
s = i.inverseO().multiplyO(t.screenCTM());
const r = e.x + e.width / 2, a = e.y + e.height / 2;
return { matrix: s, cx: r * s.a + a * s.c + s.e, cy: r * s.b + a * s.d + s.f };
}
showConnectionPreview(t) {
if (this._previewWanted = t, fi) return fi.showPlugPreview(this, t);
Ls().then((e) => this._previewWanted === t && e.showPlugPreview(this, t), () => {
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
const h = l * Math.cos(a) - c * Math.sin(a), d = l * Math.sin(a) + c * Math.cos(a), u = this.resizeTarget ?? this.backgroundRect, { matrix: f, cx: p, cy: m } = this.restingGeometry(u), g = u.bbox(), y = g.x + g.width / 2, b = g.y + g.height / 2;
let w, v;
switch (t) {
case "top":
w = y, v = g.y;
break;
case "right":
w = g.x + g.width, v = b;
break;
case "bottom":
w = y, v = g.y + g.height;
break;
case "left":
w = g.x, v = b;
break;
}
const x = ([K, ut], { a: vt, b: Ht, c: Rt, d: xt, e: Nt, f: at }) => [K * vt + ut * Rt + Nt, K * Ht + ut * xt + at], [S, T] = x([w, v], f), _ = Math.sqrt(
Math.pow(S - p, 2) + Math.pow(T - m, 2)
), A = _, C = _ + o + A, M = p + h * C, R = m + d * C, N = M - i / 2, B = R - s / 2, k = this.cloneNodeOptions(N, B, r), j = this.slate.addNode(k);
if (!j) {
console.error("Could not connect the new note");
return;
}
j.id, this.hideConnectionPreview(), j.announcedByCreator = !0, j.ready.then(() => {
this._destroyed || this.slate.getNode(this.id) !== this || this.slate.getNode(j.id) !== j || (this.connectToNode(j), this.canUseConnectionHandles() ? this.beginNamingCreatedNode(j, e ? "keyboard" : "plug") : this.slate.announce(`Node added: ${j.options.text || "(unnamed)"}`));
}).catch((K) => console.error("Could not connect the new note", K));
} catch (i) {
console.error(
"Could not connect the new note",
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
"CONNECTION_HANDLES_DEBUG: No connector for",
this.id
);
return;
}
this.connector.isEnabled() || this.connector.enable(), this.connector.connectTo(t);
}
};
ae.CLICK_SLOP = 0.5;
let pi = ae;
function vu(n, t) {
if (!n) return !1;
const e = (i) => i ? `${i.x},${i.y}` : "";
return n.childId === t.childId && e(n.targetPoint) === e(t.targetPoint);
}
class xu {
constructor(t) {
this.nodes = /* @__PURE__ */ new Map(), this.unbuilt = /* @__PURE__ */ new Set(), this.slate = t;
}
add(t = {}) {
if (t.id || (t.id = this.generateId()), this.nodes.has(t.id))
return console.warn(`Node with id "${t.id}" already exists`), this.nodes.get(t.id);
const e = new pi(t, this.slate);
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
console.warn("NODESMANAGER_DEBUG: addRelationship missing parent", i);
return;
}
const a = [r].filter((h) => !h.relationships && h.ready);
if (a.length && !e) {
Promise.all(a.map((h) => h.ready)).then(() => this.addRelationship(t, !0)).catch((h) => console.warn("NODESMANAGER_DEBUG: addRelationship failed", h));
return;
}
const l = t.id;
if (l) {
const h = this.allNodes.find((d) => d.relationships?.hasAssociationId?.(l));
if (h) {
const d = h.relationships.getAssociations?.().find((u) => u.id === l);
if (h === r && vu(d, t)) return;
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
"NODESMANAGER_DEBUG: addRelationship missing child",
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
function xr(n, t, e) {
const i = t || n.nodes.allNodes, o = (typeof n.isDerivedNode == "function" ? i.filter((r) => !n.isDerivedNode(r)) : i).map(
(r) => Su(r)
);
return e && o.forEach((r, a) => {
r.options._presentationIndex = a;
}), {
options: Cu(n.options),
nodes: o,
shareId: n.options.shareId || ""
};
}
async function _r(n, t, e = !1, i = !1, s = {}) {
const o = typeof n == "string" ? JSON.parse(n) : n, r = e ? null : t.takeInlineDraft?.() ?? null;
t.beginRemoteApply?.();
let a = !1;
try {
const l = _u(o, t, e, i, s);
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
async function _u(n, t, e, i, { settle: s = !0, linesOnly: o = !1 } = {}) {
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
const c = Au(l.options), h = t.nodes.one(c.id);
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
const f = Ud(u);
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
"SERIALIZATION_DEBUG: Failed to create connection",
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
function Su(n) {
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
...i.associations.filter((r) => !o(r.childId)).map((r) => Wd(r))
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
function Au(n) {
return Xi(n);
}
function Cu(n) {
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
function Mu(n) {
return xr(n);
}
const Tu = Object.freeze({
color: "showColorTab",
text: "showTextTab",
shape: "showShapeTab",
picture: "showImageTab",
effects: "showEffectTab",
ask: "showAITab"
}), Gs = (n) => typeof n == "boolean", Eu = {
isCategory: Gs,
categoryName: (n) => typeof n == "string" && n.trim().length > 0 && n.length <= 200,
...Object.fromEntries(Object.values(Tu).map((n) => [n, Gs]))
};
class ku {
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
const o = Eu[i];
o && (s == null ? delete e.options[i] : o(s) && (e.options[i] = s));
}
du(e, t.data.options || {});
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
if (r != null && !Nu(r)) {
console.warn("[slatebox] ignored a shape change with an unreadable path");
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
e && await _r(e, this.slate, !1, !0);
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
vd(this.slate, t);
}
onNodeTypeChanged(t) {
cu(this.slate, t);
}
onNodeArtworkChanged(t) {
hu(this.slate, t);
}
onSlateInfographicChanged(t) {
const e = t.data?.infographic;
e && typeof e == "object" && !Array.isArray(e) ? this.slate.options.infographic = e : delete this.slate.options.infographic;
}
onSlateHuddleChanged(t) {
t.data.huddleType != null && (this.slate.options.huddleType = t.data.huddleType), t.data.huddleEnabled != null && (this.slate.options.huddleEnabled = t.data.huddleEnabled);
}
}
const Ru = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+eE-]*$/;
function Nu(n) {
if (typeof n != "string" || n.length > 2e5) return !1;
const t = n.trim();
return /^[Mm]/.test(t) ? Ru.test(t) : /^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(t);
}
const Ou = 40, Xe = "data-sb-moving";
class Pu {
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
!t?.setAttribute || !t.hasAttribute(Xe) && t.querySelectorAll('[filter*="drop-shadow"], [filter^="url(#sb-elev-"], [filter^="url(#sb-glow-"]').length < Ou || (t.setAttribute(Xe, ""), clearTimeout(this._shadowsBack), this._shadowsBack = setTimeout(() => t.removeAttribute(Xe), 180));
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
const u = o / d, f = i.height / i.width * u, p = e.clientX - s.left, m = e.clientY - s.top, g = i.x + p * r, y = i.y + m * (i.height / s.height || r), b = g - p / o * u, w = y - m / (s.height || o) * f;
this.canvas.viewbox(b, w, u, f);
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
const S = x.options.x ?? 0, T = x.options.y ?? 0, _ = x.options.width ?? 100, A = x.options.height ?? 60;
e = Math.min(e, S), i = Math.min(i, T), s = Math.max(s, S + _), o = Math.max(o, T + A);
}
if (!isFinite(e)) return;
const r = 50, a = this.getViewportSize(), l = a.w / a.h, c = this.slate?.boardChromes instanceof Set ? [...this.slate.boardChromes] : [];
let h = e, d = i, u = s, f = o, p = 0, m = 0, g = 0, y = 0, b = 1;
for (let x = 0; x < (c.length ? 4 : 1); x++) {
h = e, d = i, u = s, f = o;
for (const C of c) {
let M = null;
try {
M = C.box(b);
} catch {
M = null;
}
!M || ![M.x, M.y, M.width, M.height].every(Number.isFinite) || (h = Math.min(h, M.x), d = Math.min(d, M.y), u = Math.max(u, M.x + M.width), f = Math.max(f, M.y + M.height));
}
g = u - h, y = f - d;
const S = g + r * 2, T = y + r * 2, _ = S / T;
p = S, m = T, _ > l ? m = p / l : p = m * l, p < a.w && (p = a.w, m = a.h);
const A = a.w / p;
if (Math.abs(A - b) < 5e-3) break;
b = A;
}
const w = h + g / 2, v = d + y / 2;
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
class Iu {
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
class Lu {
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
const Du = (n) => Sr(n) !== "canvas" || !!n.a11y || !!n.embedFonts?.length;
function Sr(n) {
return tu.includes(n.mode) ? n.mode : "canvas";
}
const It = "http://www.w3.org/2000/svg", mi = /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%]+\))$/i;
function Gu(n, t) {
const e = (n.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
if (e.length !== 4 || !e.every(Number.isFinite)) return;
n.querySelector("rect[data-background-grain]")?.remove();
const i = n.ownerDocument, s = String(t?.backgroundColor || "").trim();
let o = null;
if (mi.test(s) && !/^(#fff(fff)?|white|transparent)$/i.test(s) && !t?.backgroundImage) {
n.querySelector("rect[data-background]")?.remove();
const l = zs(i, e);
l.setAttribute("data-background", ""), l.setAttribute("fill", s);
let c = null;
const h = Bu(t);
if (t?.backgroundColorAsGradient && h.length > 1) {
const d = t.backgroundGradientType === "radial", u = i.createElementNS(It, d ? "radialGradient" : "linearGradient");
u.setAttribute("id", "sb-export-background");
const f = Number(t.backgroundGradientAngle);
if (!d && t.backgroundGradientAngle != null && Number.isFinite(f)) {
const p = f * Math.PI / 180, [m, g] = [Math.sin(p) / 2, -Math.cos(p) / 2], y = (b) => String(Math.round(b * 1e3) / 1e3);
u.setAttribute("x1", y(0.5 - m)), u.setAttribute("y1", y(0.5 - g)), u.setAttribute("x2", y(0.5 + m)), u.setAttribute("y2", y(0.5 + g));
} else if (!d) {
const p = t.backgroundGradientStrategy;
u.setAttribute("x2", p === "vertical" ? "0" : "1"), u.setAttribute("y2", p === "horizontal" ? "0" : "1");
}
for (const { offset: p, color: m, opacity: g } of h) {
const y = i.createElementNS(It, "stop");
y.setAttribute("offset", String(p)), y.setAttribute("stop-color", m), g !== void 0 && g < 1 && y.setAttribute("stop-opacity", String(g)), u.appendChild(y);
}
c = i.createElementNS(It, "defs"), c.appendChild(u), n.insertBefore(c, n.firstChild), l.setAttribute("fill", "url(#sb-export-background)");
}
n.insertBefore(l, c ? c.nextSibling : n.firstChild), o = l;
}
const r = t?.backgroundGrain, a = Number(r?.opacity);
if (r && Number.isFinite(a) && a > 0) {
const l = (m, g, y, b) => typeof m == "number" && Number.isFinite(m) ? Math.min(Math.max(m, g), y) : b, c = i.createElementNS(It, "filter");
c.setAttribute("id", "sb-export-grain"), c.setAttribute("filterUnits", "userSpaceOnUse"), ["x", "y", "width", "height"].forEach((m, g) => c.setAttribute(m, String(e[g])));
const h = i.createElementNS(It, "feTurbulence");
h.setAttribute("type", "fractalNoise"), h.setAttribute("baseFrequency", String(l(r.frequency, 0.2, 2, 0.9))), h.setAttribute("numOctaves", "2"), h.setAttribute("seed", String(Math.round(l(r.seed, 0, 9999, 1)))), h.setAttribute("stitchTiles", "stitch");
const d = i.createElementNS(It, "feColorMatrix");
d.setAttribute("type", "saturate"), d.setAttribute("values", "0"), c.append(h, d);
const u = i.createElementNS(It, "defs");
u.appendChild(c);
const f = zs(i, e);
f.setAttribute("data-background-grain", ""), f.setAttribute("filter", "url(#sb-export-grain)"), f.setAttribute("opacity", String(Math.min(a, 0.3))), f.setAttribute("pointer-events", "none");
const p = o ? o.nextSibling : n.firstChild;
n.insertBefore(u, p), n.insertBefore(f, u.nextSibling);
}
}
function zu(n) {
n.querySelectorAll("g[data-sb-backdrop]").forEach((t) => t.remove());
}
function zs(n, t) {
const e = n.createElementNS(It, "rect");
return e.setAttribute("x", String(t[0])), e.setAttribute("y", String(t[1])), e.setAttribute("width", String(t[2])), e.setAttribute("height", String(t[3])), e;
}
function Bu(n) {
const t = Array.isArray(n?.backgroundGradientStops) ? n.backgroundGradientStops.filter((i) => i && mi.test(String(i.color).trim()) && Number.isFinite(i.offset)).map((i) => ({ offset: Math.min(Math.max(i.offset, 0), 1), color: String(i.color).trim(), ...Number.isFinite(i.opacity) ? { opacity: Math.min(Math.max(i.opacity, 0), 1) } : {} })) : [];
if (t.length > 1) return t;
const e = Array.isArray(n?.backgroundGradientColors) ? n.backgroundGradientColors.filter((i) => mi.test(String(i))) : [];
return e.map((i, s) => ({ offset: s / (e.length - 1), color: i }));
}
const Gn = "data-export-omit", Fu = "data-export-never";
function Hu(n) {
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
function $u(n, t, e) {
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
function Ar(n, t = {}, e) {
return ju(n, t, [], e);
}
function ju(n, t, e, i, s) {
const o = n.canvas;
if (!o) {
const a = "";
return i?.(a), a;
}
const r = Hu(n);
try {
for (const m of r) m.setAttribute(Gn, "");
let a;
try {
a = o.node.cloneNode(!0);
} finally {
for (const m of r) m.removeAttribute(Gn);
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
`[${Fu}]`,
`[${Gn}]`
];
for (const m of Array.from(a.querySelectorAll(`[${on}]`))) m.removeAttribute(on);
for (const m of l)
a.querySelectorAll(m).forEach((y) => y.remove());
const c = $u(n, a, !!(t.backgroundOnly || t.nodes));
if (t.noBackground) {
const m = a.querySelector("rect[data-background]");
m && m.remove();
}
if (t.backgroundOnly)
a.querySelectorAll("[data-node-id]").forEach((g) => g.remove());
else if (t.nodes) {
const m = new Set(
t.nodes.map((y) => typeof y == "string" ? y : y.id)
);
a.querySelectorAll("[data-node-id]").forEach((y) => {
const b = y.getAttribute("data-node-id");
b && !m.has(b) && y.remove();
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
let y = 1 / 0, b = 1 / 0, w = -1 / 0, v = -1 / 0;
for (const x of Array.from(m)) {
const S = x.getAttribute("data-node-id"), _ = n.nodes?.one?.(S)?.options;
if (!_) continue;
const A = _.x || 0, C = _.y || 0, M = _.width || 0, R = _.height || 0, N = Number(
typeof _.rotate == "object" ? _.rotate?.rotationAngle : _.rotate
) || 0;
if (N) {
const B = A + M / 2, k = C + R / 2, j = N * Math.PI / 180, K = Math.cos(j), ut = Math.sin(j);
for (const [vt, Ht] of [
[A, C],
[A + M, C],
[A + M, C + R],
[A, C + R]
]) {
const Rt = vt - B, xt = Ht - k, Nt = B + Rt * K - xt * ut, at = k + Rt * ut + xt * K;
y = Math.min(y, Nt), b = Math.min(b, at), w = Math.max(w, Nt), v = Math.max(v, at);
}
} else
y = Math.min(y, A), b = Math.min(b, C), w = Math.max(w, A + M), v = Math.max(v, C + R);
}
for (const x of c)
y = Math.min(y, x.x), b = Math.min(b, x.y), w = Math.max(w, x.x + x.width), v = Math.max(v, x.y + x.height);
if (isFinite(y) && w > y) {
const x = w - y + 80, S = v - b + 40 * 2;
a.setAttribute(
"viewBox",
`${y - 40} ${b - 40} ${x} ${S}`
), a.setAttribute("width", String(Math.round(x))), a.setAttribute("height", String(Math.round(S))), a.setAttribute("preserveAspectRatio", "xMidYMid meet");
}
}
} catch {
}
t.noBackground ? zu(a) : Gu(a, n.options?.containerStyle);
const u = Sr(t);
if (u === "designTools" && xh(a), u !== "canvas" || t.a11y) {
const m = Wh();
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
const zn = Object.freeze({ pictures: 40, bytes: 8 * 1024 * 1024, timeoutMs: 5e3 });
function Yu(n) {
return /<image\b[^>]*?\s(?:xlink:)?href="(?!data:)[^"]+"/.test(n);
}
async function Uu(n, t = globalThis.fetch) {
if (!t || typeof FileReader > "u") return n;
const e = /(<image\b[^>]*?\s(?:xlink:)?href=")([^"]+)(")/g, i = /* @__PURE__ */ new Set();
for (const a of n.matchAll(e)) {
const l = a[2].replace(/&amp;/g, "&");
!/^data:/i.test(l) && i.size < zn.pictures && i.add(l);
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
const c = typeof AbortController < "u" ? new AbortController() : null, h = setTimeout(() => c?.abort(), zn.timeoutMs);
try {
const d = await t(l.href, { mode: "cors", credentials: "omit", signal: c?.signal });
if (!d.ok) return null;
const u = await d.blob();
return !u.size || u.size > zn.bytes || !/^image\//.test(u.type) ? null : await new Promise((f) => {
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
async function Wu(n, t = {}, e) {
const i = t.mode ?? (t.embedFonts?.length ? "portable" : void 0);
Du({ ...t, mode: i }) && await Xh();
const s = Ar(n, { ...t, mode: i, size: void 0 }), o = s && Yu(s) ? await Uu(s) : s;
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
const b = a.viewbox();
l = b.width, c = b.height;
}
const d = l * r, u = c * r, f = document.createElement("canvas");
f.width = d, f.height = u;
const p = f.getContext("2d");
t.alpha || (p.fillStyle = n.options.containerStyle?.backgroundColor || "#ffffff", p.fillRect(0, 0, d, u));
const m = new Image(), g = new Blob([o], {
type: "image/svg+xml;charset=utf-8"
}), y = URL.createObjectURL(g);
return new Promise((b, w) => {
m.onload = () => {
if (p.drawImage(m, 0, 0, d, u), URL.revokeObjectURL(y), t.asBinary)
f.toBlob(
(v) => {
const x = v || new Blob();
e?.(x), b(x);
},
"image/png"
);
else {
const v = f.toDataURL("image/png"), x = t.base64 ? v.split(",")[1] : v;
e?.(x), b(x);
}
}, m.onerror = (v) => {
URL.revokeObjectURL(y), console.error("EXPORT_DEBUG: PNG rendering failed:", v);
const x = t.asBinary ? new Blob() : "";
e?.(x), b(x);
}, m.src = y;
});
} catch (a) {
console.error("EXPORT_DEBUG: PNG export failed:", a);
const l = t.asBinary ? new Blob() : "";
return e?.(l), l;
}
}
let Bn = null, Bs = !1;
function Xu(n) {
return Bs ? null : (Bn ?? (Bn = import("./canvas-collabRoom-B5v0m1h9.mjs").then(
({ installRoom: t, roomMethods: e }) => {
t(n, e), Bs = !0;
},
(t) => {
throw Bn = null, t;
}
)), Bn);
}
const Zf = /* @__PURE__ */ new Set([4401, 4403]);
function qu(n) {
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
function Vu(n) {
if (typeof n != "string" || !n) return null;
const t = n.indexOf(".");
if (t <= 0) return null;
const e = qu(n.slice(0, t));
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
function Zu(n) {
const t = n && typeof n == "object" ? n : {};
if (typeof t.token == "string" && t.token) {
const i = Vu(t.token), s = typeof t.exp == "number" && Number.isFinite(t.exp) ? t.exp : i?.exp ?? null;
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
function Kf(n) {
if (!n || typeof n != "object") return null;
const t = n, e = t.websocketParams && typeof t.websocketParams == "object" ? t.websocketParams : t;
return typeof e.token == "string" && e.token || typeof e.bearer == "string" && e.bearer ? e : null;
}
function Ku(n, t) {
if (n.t !== t.t) return n.t - t.t;
if (n.c !== t.c) return n.c - t.c;
const e = n.k ?? "", i = t.k ?? "";
return e < i ? -1 : e > i ? 1 : 0;
}
const Cr = "onSlateReplaced", Qu = /* @__PURE__ */ new Set([
"onZoom",
"onCanvasMove",
"onFollowMeChanged",
"onSlateFollowMeChanged",
"onSlateHuddleChanged",
"onCursorMoved",
"onPresenceChanged",
"onMouseMoved"
]), we = "onNoteTraded";
function Fn(n, t) {
if (!n || n.type === Cr || n.type === we) return n;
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
function Jf(n) {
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
const Ju = /* @__PURE__ */ new Set(["onNodeToFront", "onNodeToBack"]), Hn = (n) => "trade:" + n, tf = 500;
function Fs(n) {
return `${n.type}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
}
class Vi {
constructor(t, e = {}) {
this.doc = null, this.provider = null, this.collabMap = null, this.awareness = null, this.isConnected = !1, this.clientID = 0, this.cursorElements = /* @__PURE__ */ new Map(), this._cursorMoveHandler = null, this._cursorTrackingNode = null, this._cursorSweepTimer = null, this._cursorLastSeen = /* @__PURE__ */ new Map(), this.clock = 0, this.baseline = null, this.applying = null, this.synced = !1, this.trades = /* @__PURE__ */ new Map(), this.tradeTruth = /* @__PURE__ */ new Map(), this.tradesThrough = 0, this.tradeLines = /* @__PURE__ */ new Map(), this.tradeFixTimer = null, this.ownTrades = /* @__PURE__ */ new Map(), this.fromRecord = /* @__PURE__ */ new Set(), this.lineStamps = /* @__PURE__ */ new Map(), this.hostChangeAt = 0, this.credentials = Zu(void 0), this.role = "write", this.renewTimer = null, this.renewing = null, this.renewAsk = 0, this.authFailures = 0, this.relayGaveUp = !1, this.renewedInPlace = !1, this.heldForRoom = [], this._relayRefusedSaid = !1, this.slate = t, this.options = {
wsUrl: "ws://localhost:1234",
roomName: "default-slate",
userName: "",
userColor: "#" + Math.floor(Math.random() * 16777215).toString(16),
...e
};
}
async init(t) {
t && Object.assign(this.options, t), this.relayGaveUp = !1, this.renewedInPlace = !1, this.authFailures = 0;
const e = Xu(Vi);
if (e)
try {
await e;
} catch (i) {
console.error("COLLAB_DEBUG: Failed to initialize collaboration:", i);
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
if (Ju.has(o.type) && !Array.isArray(o.data?.order)) {
const r = (this.slate.nodes?.allNodes || []).map((a) => a.id ?? a.options?.id);
return [{ ...o, data: { ...o.data, order: r } }];
}
return [o];
});
if (this.collabMap && this.canWriteRoom())
for (const i of e) this.writeToRoom(i, Fs(i));
else if (this.collabMap && this.role === "read")
for (const i of e) {
if (this.heldForRoom.length >= tf) break;
this.heldForRoom.push({ key: Fs(i), pkg: i });
}
for (const i of e)
this.slate.emitSlateChange?.(i.type, i.data);
}
run(t) {
const e = () => {
try {
return t();
} catch (o) {
console.warn("COLLAB_DEBUG: Room packages not applied:", o);
}
}, i = this.applying ? this.applying.then(e) : e();
if (!i) return;
const s = i.catch((o) => console.warn("COLLAB_DEBUG: Room packages not applied:", o)).then(() => {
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
console.warn("COLLAB_DEBUG: Undo history not updated:", e);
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
Qu.has(t) || (this.hostChangeAt = Date.now());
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
const i = this.collabMap.get(Hn(t));
return (i?.type === we && typeof i.data?.r == "number" ? i.data.r : 0) < e.r;
}
staleTradesIn(t) {
if (this.absorbLoadedTrades(), !this.trades.size || t?.type === we || t?.type === Cr) return [];
const e = [];
for (const i of this.trades.keys())
Fn(t, i) !== t && this.staleTrade(i) && e.push(i);
return e;
}
screenTraded(t) {
if (this.absorbLoadedTrades(), !this.trades.size || !t) return t;
let e = t;
for (const i of this.trades.keys()) {
if (!e) break;
const s = Fn(e, i);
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
(i.data.as ?? (r && r.r === o ? r.as : void 0)) === "card" && this.slate.nodes?.one?.(s) && e.push(s);
});
for (const i of e)
try {
await this.handleRemotePackage({ type: "onNodeDeleted", data: { id: i, isComment: !1 } });
} catch (s) {
console.warn("COLLAB_DEBUG: A traded note was not taken off:", s);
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
console.warn("COLLAB_DEBUG: A traded note was not drawn:", s);
}
}
joinTradeLines(t) {
const e = [];
for (const i of this.tradeLines.get(t) ?? [])
try {
const s = this.handleRemotePackage({ type: "addRelationship", data: { ...i } });
s && typeof s.then == "function" && e.push(s);
} catch (s) {
console.warn("COLLAB_DEBUG: A traded line was not drawn:", s);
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
if (u === Hn(i)) return;
const f = Fn(d, i);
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
this.collabMap.set(Hn(i), {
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
console.warn("COLLAB_DEBUG: Trade not sent:", i);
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
return e && this.sawTime(e.t), this.baseline ? e ? Ku(e, this.baseline) > 0 ? e : this.baseline : this.baseline : e;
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
console.warn("COLLAB_DEBUG: No invoker available");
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
(a) => console.warn("COLLAB_DEBUG: Async invoker failed:", s, a)
));
} finally {
this.slate.endRemoteApply?.();
}
} else
console.warn("COLLAB_DEBUG: Unknown collab type:", s);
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
if (!e || !e.node || !e.node.parentNode) {
e = this.slate.canvas.group(), e.polygon("0,0 0,17 4.5,13 7.5,19.5 10.5,18 7.5,11.5 13,11.5").fill(t.color).stroke({ color: "#fff", width: 1.2 }).attr("stroke-linejoin", "round");
const i = t.userName && t.userName !== "Anonymous" ? t.userName : "";
if (i) {
const s = e.group(), o = s.text(i).font({ size: 12, family: "Roboto, Helvetica, Arial, sans-serif" }).fill(t.color);
let r = 60, a = 16;
try {
const d = o.bbox();
d && d.width && (r = d.width, a = d.height);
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
const t = [];
return this.awareness.getStates().forEach((i, s) => {
s !== this.clientID && t.push({
clientID: s,
userName: i.user?.name || "",
color: i.user?.color || "#999",
key: typeof i.user?.key == "string" ? i.user.key : void 0,
cursor: i.cursor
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
const ef = 28, nf = 44, Mr = 20, tp = 24, ep = 48, np = 20, ip = 32, sp = 15;
function sf(n) {
n?.querySelectorAll?.("[data-rotate-knob]").forEach((t) => {
try {
t.__relayout?.();
} catch {
}
});
}
let gi = null, $n = null;
function of() {
return $n ?? ($n = import("./canvas-groupRotate-VB27Ccbe.mjs").then(
(n) => gi = n,
(n) => {
throw $n = null, console.warn("[slatebox] a group selection's rotate knob could not load", n), n;
}
)), $n;
}
function rf(n, t, e) {
if (gi) return gi.addGroupRotateHandle(n, t, e);
of().then((i) => {
n.groupResizeRotate === t && i.addGroupRotateHandle(n, t, e);
}, () => {
});
}
function Tr(n) {
const { x: t, y: e, width: i, height: s } = n, o = n.rotationAngle || 0;
if (!o) return { minX: t, minY: e, maxX: t + i, maxY: e + s };
const r = t + i / 2, a = e + s / 2, l = o * Math.PI / 180, c = Math.cos(l), h = Math.sin(l);
let d = 1 / 0, u = 1 / 0, f = -1 / 0, p = -1 / 0;
for (const [g, y] of [[t, e], [t + i, e], [t + i, e + s], [t, e + s]]) {
const b = g - r, w = y - a, v = r + b * c - w * h, x = a + b * h + w * c;
d = Math.min(d, v), u = Math.min(u, x), f = Math.max(f, v), p = Math.max(p, x);
}
const m = (g) => Math.round(g * 1e6) / 1e6;
return { minX: m(d), minY: m(u), maxX: m(f), maxY: m(p) };
}
function af(n, t) {
if (t.length < 2) return [];
const e = t.map(Tr), i = Math.min(...e.map((c) => c.minX)), s = Math.max(...e.map((c) => c.maxX)), o = Math.min(...e.map((c) => c.minY)), r = Math.max(...e.map((c) => c.maxY)), a = (i + s) / 2, l = (o + r) / 2;
return t.map((c, h) => {
const d = e[h];
let { x: u, y: f } = c;
return n === "left" ? u += i - d.minX : n === "right" ? u += s - d.maxX : n === "centerH" ? u += a - (d.minX + d.maxX) / 2 : n === "top" ? f += o - d.minY : n === "bottom" ? f += r - d.maxY : n === "middle" && (f += l - (d.minY + d.maxY) / 2), { id: c.id, x: u, y: f };
});
}
function lf(n, t) {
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
function yi(n, t, e) {
const i = Math.min(n.x + n.width + e - t.x, t.x + t.width + e - n.x), s = Math.min(n.y + n.height + e - t.y, t.y + t.height + e - n.y);
return i > 0 && s > 0 ? { x: i, y: s } : null;
}
const cf = 4e6;
function hf(n, t, { gap: e = 20 } = {}) {
const i = n.map((h) => ({ ...h })), s = t.map((h) => ({ ...h })), o = (h, d, u, f, p) => {
const m = h.x + h.width / 2 - (d.x + d.width / 2), g = h.y + h.height / 2 - (d.y + d.height / 2);
u.y <= u.x ? h.y += (g > 0 || g === 0 && p > 0 ? 1 : -1) * u.y * f : h.x += (m > 0 || m === 0 && p > 0 ? 1 : -1) * u.x * f;
}, r = Math.max(1, i.length * (s.length + i.length / 2)), a = Math.max(1, Math.min(1e3, Math.floor(cf / r)));
let l = !1;
for (let h = 0; h < a; h += 1) {
let d = !1;
for (let u = 0; u < i.length; u += 1) {
for (const f of s) {
const p = yi(i[u], f, e);
p && (o(i[u], f, p, 1, 1), d = !0);
}
for (let f = u + 1; f < i.length; f += 1) {
const p = yi(i[u], i[f], e);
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
return l || df(i, s, e), i.map(({ id: h, x: d, y: u }) => ({ id: h, x: d, y: u }));
}
function df(n, t, e) {
const i = [...t], s = [];
for (const f of n)
i.some((p) => yi(f, p, e)) ? s.push(f) : i.push(f);
if (!s.length) return;
const o = Math.min(...n.map((f) => f.x)), r = i.length ? Math.max(...i.map((f) => f.y + f.height)) + e : Math.min(...n.map((f) => f.y)), a = i.length ? Math.max(...i.map((f) => f.x + f.width)) : o, l = s.reduce((f, p) => f + (p.width + e) * (p.height + e), 0), c = Math.max(a - o, Math.sqrt(l) * 1.5, ...s.map((f) => f.width));
let h = o, d = r, u = 0;
for (const f of s)
h > o && h + f.width > o + c && (h = o, d += u + e, u = 0), f.x = h, f.y = d, h += f.width + e, u = Math.max(u, f.height);
}
function uf(n, t = 20) {
const e = n.nodes.allNodes, s = (n.freeNodes?.() ?? e).filter((c) => !c.options.isLocked && n.capabilitiesOf?.(c)?.canMove !== !1);
if (s.length < 1 || e.length < 2) return;
const o = (c) => ({
id: c.id ?? c.options.id,
x: c.options.x || 0,
y: c.options.y || 0,
width: c.options.width || 100,
height: c.options.height || 60
}), r = new Set(s), l = hf(s.map(o), e.filter((c) => !r.has(c)).map(o), { gap: t }).filter((c, h) => {
const d = s[h];
return c.x !== (d.options.x || 0) || c.y !== (d.options.y || 0);
});
l.length && (l.forEach((c) => {
s.find((d) => (d.id ?? d.options.id) === c.id).position(c.x, c.y);
}), n.broadcast?.("onNodesMove", { nodes: l }));
}
function ff(n, t, e, i = !1) {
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
function pf(n) {
return (n.freeNodes?.() ?? n.nodes.allNodes).map((t) => ({
id: t.id,
x: t.options.x || 0,
y: t.options.y || 0
}));
}
class mf {
constructor(t, e = {}) {
this.control = null, this.gone = !1, this.shown = null, import("./canvas-ZoomSlider-D_iUW459.mjs").then(({ ZoomSlider: i }) => {
this.gone || (this.control = new i(t, e), this.shown !== null && (this.shown ? this.control.show() : this.control.hide()));
}).catch((i) => console.warn("SLATE: the zoom control could not load", i));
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
const Er = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i, kr = /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%]+\))(\s+\d{1,3}(\.\d+)?%)?$/i, gf = 0.8;
function yf(n) {
return `url("${n.replace(/[\\"\n\r\f]/g, (t) => `\\${t.charCodeAt(0).toString(16)} `)}")`;
}
function Rr(n, t) {
const e = typeof n == "string" && Er.test(n.trim()) ? n.trim().slice(1) : "000000", i = e.length === 3 ? e.split("").map((a) => a + a).join("") : e, [s, o, r] = [0, 2, 4].map((a) => parseInt(i.slice(a, a + 2), 16));
return `rgba(${s}, ${o}, ${r}, ${Math.round(t * 100) / 100})`;
}
function bf(n) {
if (!Array.isArray(n)) return [];
const t = [];
for (const e of n) {
if (!e || typeof e != "object" || typeof e.color != "string" || !Number.isFinite(e.offset)) continue;
const i = e.color.trim(), s = Number.isFinite(e.opacity) ? Math.min(Math.max(e.opacity, 0), 1) : 1, r = `${s < 1 && Er.test(i) ? Rr(i, s) : i} ${Math.round(Math.min(Math.max(e.offset, 0), 1) * 1e4) / 100}%`;
kr.test(r) && t.push(r);
}
return t;
}
function wf(n) {
const t = { image: "", size: "", repeat: "", position: "" };
if (!n) return t;
const e = Array.isArray(n.backgroundGradientColors) ? n.backgroundGradientColors.filter((s) => typeof s == "string" && kr.test(s.trim())).map((s) => s.trim()) : [], i = bf(n.backgroundGradientStops);
if (n.backgroundColorAsGradient && (i.length > 1 || e.length > 1)) {
const s = (i.length > 1 ? i : e).join(", ");
if (n.backgroundGradientType === "radial") return { ...t, image: `radial-gradient(circle, ${s})` };
const o = Number(n.backgroundGradientAngle), r = Number.isFinite(o) && n.backgroundGradientAngle !== null && n.backgroundGradientAngle !== void 0 ? `linear-gradient(${Math.round((o % 360 + 360) % 360)}deg, ${s})` : `linear-gradient(${s})`;
return { ...t, image: r };
}
if (typeof n.backgroundImage == "string" && n.backgroundImage && n.backgroundImage !== "none") {
const s = n.backgroundSize === "contain" || n.backgroundSize === "repeat" ? n.backgroundSize : "cover", o = Math.min(Math.max(Number(n.backgroundDim) || 0, 0), gf), r = {
image: yf(n.backgroundImage),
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
const vf = (n, t) => !!n.groupId && t.groupId === n.groupId && !t.linked, xf = (n, t) => n !== t && !vf(n, t) && n.width * n.height > t.width * t.height && n.x <= t.x && n.y <= t.y && n.x + n.width >= t.x + t.width && n.y + n.height >= t.y + t.height;
function _f(n) {
for (let t = 0; t < n.length; t++) {
let e = !1;
for (let i = t + 1; i < n.length && !e; i++) e = xf(n[t], n[i]);
if (!e) return n[t];
}
return null;
}
function Sf(n, t, e) {
if (t.parentNode !== n) return !1;
const i = /* @__PURE__ */ new Map();
for (const u of e) u.element.parentNode === n && i.set(u.element, u);
const s = [];
for (const u of Array.from(n.children)) {
const f = i.get(u);
f && s.push(f);
}
const o = _f(s), r = o ? s.slice(0, s.indexOf(o)) : s, a = r[r.length - 1] ?? null, l = (u) => Array.prototype.indexOf.call(n.children, u), c = l(t), h = !a || l(a.element) < c, d = !o || c < l(o.element);
return h && d ? !1 : (o ? n.insertBefore(t, o.element) : n.insertBefore(t, a ? a.element.nextSibling : n.firstChild), !0);
}
const Nr = (n, t) => n !== t && n.width * n.height > t.width * t.height && n.x <= t.x && n.y <= t.y && n.x + n.width >= t.x + t.width && n.y + n.height >= t.y + t.height;
function Or(n) {
const t = [];
let e = !1;
for (const i of n) {
let s = t.length;
for (let o = 0; o < t.length; o++)
if (Nr(i, t[o])) {
s = o;
break;
}
s < t.length && (e = !0), t.splice(s, 0, i);
}
return e ? t : n;
}
function Af(n, t) {
const e = /* @__PURE__ */ new Map();
for (const r of t) r.element.parentNode === n && e.set(r.element, r);
const i = [];
for (const r of Array.from(n.children)) {
const a = e.get(r);
a && i.push(a);
}
const s = Or(i);
if (s === i) return !1;
const o = i.slice();
for (let r = 0; r < s.length; r++)
o[r] !== s[r] && (n.insertBefore(s[r].element, o[r].element), o.splice(o.indexOf(s[r]), 1), o.splice(r, 0, s[r]));
return !0;
}
const Cf = (n) => n < 0.5 ? 4 * n * n * n : 1 - Math.pow(-2 * n + 2, 3) / 2, Pr = (n) => Math.min(1, Math.max(0, n));
function Mf(n, t, e = {}) {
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
function Tf(n, t, e, i, s = "prezi", o = Cf) {
if (e >= 1 || s === "cut") return { ...t };
if (e <= 0) return { ...n };
const r = o(e), a = Math.log(n.scale), l = Math.log(t.scale);
let c = a + (l - a) * r, h = r;
if (s === "prezi") {
const d = Math.hypot(t.cx - n.cx, t.cy - n.cy) * Math.min(n.scale, t.scale) / Math.max(1, Math.min(i.w, i.h)), u = Math.min(2.2, 0.9 * Math.log(1 + d + Math.abs(l - a) * 0.4));
c -= u * Math.sin(Math.PI * r), h = o(Pr((e - 0.12) / 0.76));
}
return {
cx: n.cx + (t.cx - n.cx) * h,
cy: n.cy + (t.cy - n.cy) * h,
scale: Math.exp(c),
roll: n.roll + (t.roll - n.roll) * r,
dy: n.dy + (t.dy - n.dy) * r
};
}
function Hs(n, t, e) {
const i = -n.roll * Math.PI / 180, s = -Math.sin(i) * n.dy, o = Math.cos(i) * n.dy, r = (e ?? t.w) / n.scale, a = (e ?? t.h) / n.scale, l = n.cx - s / n.scale, c = n.cy - o / n.scale;
return { x: l - r / 2, y: c - a / 2, width: r, height: a };
}
function Ef(n, t, e, i) {
const s = Math.max(1, e.w), o = Math.max(1, e.h), r = i ?? s, a = i ?? o, l = Math.max(1e-9, n.width), c = Math.max(1e-9, n.height), h = Math.min(r / l, a / c);
let d = s / h, u = o / h;
const f = Math.max(t.width, t.height * s / o), p = d > f ? f / d : 1;
d *= p, u *= p;
const m = (b, w, v, x) => w >= x ? v + x / 2 : Math.min(v + x - w / 2, Math.max(v + w / 2, b)), g = m(n.x + l / 2, d, t.x, t.width), y = m(n.y + c / 2, u, t.y, t.height);
return { x: g - l * p / 2, y: y - c * p / 2, width: l * p, height: c * p };
}
function $s(n) {
let t = n;
if (n.length === 1) {
const i = n[0];
typeof i == "string" ? t = i.trim().split(/[\s,]+/) : Array.isArray(i) ? t = i : i && typeof i == "object" && (t = [i.x, i.y, i.width, i.height]);
}
if (!t || t.length < 4) return null;
const e = [0, 1, 2, 3].map((i) => Number(t[i]));
return e.every(Number.isFinite) && e[2] > 0 && e[3] > 0 ? { x: e[0], y: e[1], width: e[2], height: e[3] } : null;
}
function kf(n, t, e) {
const i = Math.hypot(t.cx - n.cx, t.cy - n.cy) * Math.min(n.scale, t.scale) / Math.max(1, Math.min(e.w, e.h)), s = Math.abs(Math.log(t.scale / n.scale));
return Math.round(Math.min(2e3, 900 + i * 260 + s * 180));
}
const qe = () => {
const n = new Error("The camera flight was aborted.");
return n.name = "AbortError", n;
};
class Rf {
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
const i = Hs(this.state, e, this.hostSide), s = Math.max(1e-6, Math.abs(i.width) * 1e-3);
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
return s ? Mf(s, this.viewport(), { ...t, roll: i }) : null;
}
apply(t) {
const e = Hs(t, this.viewport(), this.hostSide);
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
const o = this.current(), r = i || !o ? "cut" : e.arc ?? "prezi", a = this.viewport(), l = e.duration ?? (o ? kf(o, s, a) : 0);
if (r === "cut" || l <= 0 || typeof requestAnimationFrame > "u")
return e.signal?.aborted ? Promise.reject(qe()) : (this.apply(s), e.onFrame?.(s, 1), Promise.resolve({ ...s }));
const c = new Promise((h, d) => {
let u = null, f = !1;
const p = (y) => {
if (!f) {
if (f = !0, this.raf != null)
try {
cancelAnimationFrame(this.raf);
} catch {
}
this.raf = null, this.cancelCurrent = null, e.signal?.removeEventListener?.("abort", m), y ? d(y) : h({ ...s });
}
}, m = () => p(qe());
if (e.signal?.aborted) {
p(qe());
return;
}
e.signal?.addEventListener?.("abort", m), this.cancelCurrent = m;
const g = (y) => {
if (f) return;
u === null && (u = y);
const b = Pr((y - u) / l), w = Tf(o, s, b, a, r, e.ease);
this.apply(w), e.onFrame?.(w, b), b < 1 ? this.raf = requestAnimationFrame(g) : p();
};
this.raf = requestAnimationFrame(g);
});
return c.catch(() => {
}), c;
}
async drill(t, e = {}) {
const { drillPlan: i } = await import("./canvas-drillNav-BMdLRVET.mjs"), s = i({ ...t, view: this.viewport() });
if (!this.slate) return s.to;
if (this.stop(), e.signal?.aborted) throw qe();
return this.apply(s.from), this.flyTo({ state: s.to }, { arc: s.arc, duration: s.duration, reduced: s.arc === "cut", signal: e.signal, onFrame: e.onFrame });
}
bounds(t) {
if (t === void 0) return this.limits ? { ...this.limits } : null;
if (t === null)
return this.limits = null, this.unhold?.(), this.unhold = null, null;
const e = $s([t]);
if (!e) throw new RangeError("camera.bounds takes a box with a finite x and y and a width and height above 0, or null.");
this.limits = e;
const i = this.slate?.canvas;
if (!i || typeof i.viewbox != "function") return { ...e };
if (!this.unhold) {
const s = Object.prototype.hasOwnProperty.call(i, "viewbox"), o = i.viewbox, r = this, a = function(...l) {
if (!l.length || l[0] == null || r.writing || !r.limits) return o.apply(this, l);
const c = $s(l);
if (!c) return o.apply(this, l);
const h = Ef(c, r.limits, r.viewport(), r.hostSide);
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
let js = !1;
function Nf() {
if (js) return;
let n;
try {
n = Dt?.prototype;
} catch {
return;
}
if (typeof n?.id != "function" || typeof Je != "function" || (js = !0, n.__sbScopedIds)) return;
const { id: t, attr: e } = n;
I(Dt, {
attr(i, ...s) {
return /^on/i.test(i) ? this : e.call(this, i, ...s);
},
id(i) {
if (i === void 0 && this.node && !this.node.id) {
const s = tr(this.node);
s && (this.node.id = Je(this.type).replace(/(\d+)$/, `-${s}-$1`));
}
return t.call(this, i);
}
}), n.__sbScopedIds = !0;
}
function Of(n) {
import("./canvas-coordinateReadout-DGaV10gM.mjs").then(
(t) => {
n._destroyed || t.showCoordinates(n);
},
(t) => console.warn("SLATE: the coordinate readout could not load", t)
);
}
let bi = null, Pf = null;
const Ys = () => Pf ?? (Pf = import("./canvas-effects-CYHcjk6n.mjs").then((n) => bi = n));
let wi = null, If = null;
const Us = () => If ?? (If = import("./canvas-pathEffects-D3O-7IUq.mjs").then((n) => wi = n)), Ws = Mr + nf / 2 + 4, Lf = (n) => {
const t = n?.options, e = t?.sbPart;
return t?.sbRole === "backdrop" || e?.section === "page" && (e.slot === "backdrop" || e.slot === "glow");
}, Df = ["canMove", "canResize", "canRotate", "canDuplicate", "canConnect", "canEditText"];
function Gf(n) {
return { left: n.left, top: n.top, right: n.right, bottom: n.bottom, width: n.right - n.left, height: n.bottom - n.top };
}
const ln = class ln {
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
availableFilters: Md(),
availableAnimations: ud()
};
}
init() {
this.canvas = Bi().addTo(this.element), this.canvas.node.setAttribute(li, rh()), Nf(), this.canvas.node.setAttribute("role", this.options.enabled === !1 ? "img" : "group"), this.canvas.node.setAttribute("aria-label", this.options.name || "Diagram canvas"), this.canvas.node.setAttribute("tabindex", "0"), this._liveRegion = document.createElement("div"), this._liveRegion.setAttribute("aria-live", "polite"), this._liveRegion.setAttribute("aria-atomic", "true"), this._liveRegion.style.cssText = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;", this.element.appendChild(this._liveRegion), this.element.style.overflow = this.element.style.overflow || "hidden", getComputedStyle(this.element).position === "static" && (this.element.style.position = "relative");
const t = this.canvas.node;
t?.style && (t.style.width = "100%", t.style.height = "100%", t.style.display = "block"), t?.removeAttribute?.("width"), t?.removeAttribute?.("height"), t?.setAttribute?.("preserveAspectRatio", "xMidYMid slice");
const e = this.element.getBoundingClientRect();
this.options.viewPort = this.options.viewPort || {};
const i = this.options.viewPort.originalWidth || Math.round(e.width) || 800, s = this.options.viewPort.originalHeight || Math.round(e.height) || 600;
this.options.viewPort.originalWidth = i, this.options.viewPort.originalHeight = s;
const o = this.options.viewPort.left ?? 0, r = this.options.viewPort.top ?? 0;
this.canvas.viewbox(o, r, i, s), this._setupResizeObserver(), this.nodes = new xu(this), this.invoker = new ku(this), this.applyContainerStyle(), this.setupSelectionHandling(), this.options.viewPort?.showCoordinates && this.setupCoordinateCallbacks(), this.setupFrameCallbacks(), this.panZoom = new Pu(this, this.options.panZoom);
const a = Oh();
if (a && (this.birdsEye = new a.BirdsEye(this, this.options.birdsEye)), this.options.birdsEye?.enabled) {
const b = () => {
this._birdsEyeTimeoutId = setTimeout(() => {
this._destroyed || this.birdsEye.enable();
}, 200);
};
this.birdsEye ? b() : Ph().then((w) => {
this._destroyed || (this.birdsEye = new w.BirdsEye(this, this.options.birdsEye), b());
}).catch((w) => console.warn("SLATE: the bird's-eye view could not load", w));
}
const l = (b) => {
this.undoRedo = new b.UndoRedo(this, {
enabled: this.options.showUndoRedo !== !1
});
for (const [w, v] of this._undoListenersWaiting) v(this.undoRedo.subscribe?.(w) ?? (() => {
}));
this._undoListenersWaiting.clear(), this.options.showUndoRedo !== !1 && this.undoRedo.snap?.(!0);
}, c = Ih();
c ? l(c) : Lh().then((b) => {
this._destroyed || l(b);
}).catch((b) => console.warn("SLATE: the undo history could not load", b)), this.setupUndoGestures(), this.multiSelection = new Iu(this, {
enabled: this.options.showMultiSelect !== !1
}), this.grid = new Lu(this, {
enabled: this.options.viewPort?.showGrid || !1,
gridSize: this.options.viewPort?.gridSize || 20,
snapToGrid: this.options.viewPort?.snapToGrid || !1
}), this.options.viewPort?.showGrid && this.grid.show();
const h = (b) => {
this.keyboard = new b.Keyboard(this), this.options.enabled !== !1 && this.keyboard.bindGlobal();
}, d = Fh();
d ? h(d) : Hh().then((b) => {
!this._destroyed && !this.keyboard && h(b);
}).catch((b) => console.warn("SLATE: the keyboard could not load", b));
const u = (b) => {
this.mediaInput = new b.MediaInput(this), this.options.enabled !== !1 && this.mediaInput.enable();
}, f = Dh();
f ? u(f) : this.options.enabled !== !1 && Gh().then((b) => {
!this._destroyed && !this.mediaInput && u(b);
}).catch((b) => console.warn("SLATE: the video-address paste could not load", b));
const p = (b) => {
this.contextMenu = new b.ContextMenu(this), this.options.enabled !== !1 && this.contextMenu.enable();
}, m = zh();
m ? p(m) : this.options.enabled !== !1 && Bh().then((b) => {
!this._destroyed && !this.contextMenu && p(b);
}).catch((b) => console.warn("SLATE: the right-click menu could not load", b)), this.collab = new Vi(this), this.zoomSlider = new mf(this, {
enabled: this.options.showZoom || !1
});
const g = (b) => {
this.presentation = new b.Presentation(this);
}, y = $h();
y ? g(y) : jh().then((b) => {
!this._destroyed && !this.presentation && g(b);
}).catch((b) => console.warn("SLATE: the presentation mode could not load", b)), this.camera = new Rf(this), this.viewCull = hh(this), this.makeResponsive(), this.options.viewPort?.showCoordinates && (this._coordDisplayTimeoutId = setTimeout(() => {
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
(a) => console.warn("SLATE_EVENTS_DEBUG: onSlateChanged handler rejected", a)
);
} catch (r) {
console.warn("SLATE_EVENTS_DEBUG: onSlateChanged handler threw", r);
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
this._othersChange > 0 || this.undoRedo && !ln.NON_UNDOABLE.has(t) && (t === "onNodeDeleted" && typeof this.undoRedo.snapAfterGesture == "function" ? this.undoRedo.snapAfterGesture() : t === "onNodeTextChanged" && this.undoRedo.inGesture?.() ? this.undoRedo.forceSnapshot?.() : this.undoRedo.snap?.());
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
const e = Sd(wf(t), t.backgroundGrain, () => this.applyContainerStyle()), i = this.element;
i.style.backgroundImage = e.image, i.style.backgroundSize = e.size, i.style.backgroundRepeat = e.repeat, i.style.backgroundPosition = e.position, t.backgroundColor && (i.style.backgroundColor = t.backgroundColor), xd(this.canvas, t.backgroundGlows);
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
this.options.showCoordinates && Of(this);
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
Sf(t, e, o);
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
if (Nr(i, { x: o.x ?? 0, y: o.y ?? 0, width: o.width ?? 0, height: o.height ?? 0 })) return !0;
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
const a = i.map(s), l = Or(a);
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
Af(r, a) && (o = !0);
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
const m = p.options.x ?? 0, g = p.options.y ?? 0, y = p.options.width ?? 0, b = p.options.height ?? 0;
c = Math.min(c, m - 10), h = Math.min(h, g - 10), d = Math.max(d, m + y + 10), u = Math.max(u, g + b + 10);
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
this.groupResizeRotate = this.canvas.group(), this.groupResizeRotate.rect(t.width, t.height).move(t.x, t.y).fill("transparent").stroke({ color: "#4a90e2", width: 2, dasharray: "5,5" }).attr("pointer-events", "none"), this.selectedNodes.some((i) => !this.mayMove(i) || this.capabilitiesOf(i).canRotate === !1) || rf(this, this.groupResizeRotate, t);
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
console.warn("SELECTION: a selection listener threw", i);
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
o?.isConnected && (s = Gf(o.getBoundingClientRect()));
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
const e = typeof t == "string" ? this.nodes.one(t) : t, i = Rh();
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
sf(this.element);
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
console.warn("SELECTION: onSelectionFrame threw", s);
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
a.width > 0 && a.height > 0 && (a.right < e.left - Ws || a.left > e.right + Ws || a.top < e.top - 120 * Math.max(1, i) || a.top > e.bottom || (s = Math.min(s, a.top)));
};
if (t.length === 1) {
const r = t[0];
o(r.connectionHandles?.top?.node), this.element?.querySelectorAll?.(".svg_select_handle_rot").forEach((a) => o(a));
} else if (this.groupResizeRotate)
try {
this.groupResizeRotate.node.querySelectorAll("circle").forEach((r) => o(r));
} catch {
}
return Number.isFinite(s) && s < e.top ? Math.ceil(e.top - s) : t.length === 1 ? Math.ceil(35 * i + 9) : Mr + ef / 2 + 4;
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
const y = [
[i, s],
[i + o, s],
[i + o, s + r],
[i, s + r]
];
for (const [b, w] of y) {
const v = b - l, x = w - c, S = l + v * d - x * u, T = c + v * u + x * d;
f = Math.min(f, S), p = Math.min(p, T), m = Math.max(m, S), g = Math.max(g, T);
}
return { minX: f, minY: p, maxX: m, maxY: g };
}
alignNodes(t, e) {
const i = this.freeNodes(e || this.getSelectedNodes()).filter((s) => this.mayMove(s));
!i || i.length < 2 || ["left", "right", "centerH", "top", "bottom", "middle"].includes(t) && this.moveToPositions(i, af(t, i.map((s) => this.layoutBoxOf(s))));
}
distributeNodes(t, e) {
const i = this.freeNodes(e || this.getSelectedNodes()).filter((s) => this.mayMove(s));
!i || i.length < 3 || t !== "horizontal" && t !== "vertical" || this.moveToPositions(i, lf(t, i.map((s) => this.layoutBoxOf(s))));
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
const i = "grp-" + id(8);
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
if (e === "flow" || e === "travel" || e === "sweep")
return typeof t != "string" ? !1 : wi ? wi.playPathEffect(this, t, e, i) : e !== "flow" && ![t, ...i.path ?? []].some((l) => this.nodes?.one?.(l)?.svgGroup?.node) ? !1 : (Us().then((l) => l.playPathEffect(this, t, e, i)).catch(() => {
}), !0);
const s = typeof t == "string" ? this.nodes?.one?.(t) : null;
if (bi) return bi.playNodeEffect(s, e, i);
const o = Number(s?.options?.width), r = Number(s?.options?.height);
return !!s?.svgGroup?.node && o > 0 && r > 0 && ["ripple", "pulse", "glow", "shake"].includes(e) ? (Ys().then((l) => l.playNodeEffect(s, e, i)).catch(() => {
}), !0) : !1;
}
preloadEffects() {
return Promise.all([Ys(), Us()]).then(() => {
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
return !t || this._dragPolicies.length === 0 ? null : qd(this._dragPolicies, t);
}
capabilitiesOf(t) {
if (this._policyAuthority > 0) return Pn;
const e = this._dragPolicies.length === 0 ? Pn : this.governanceOf(t)?.capabilities ?? Pn, i = this.hostCapabilities(t), s = Lf(t) ? { canConnect: !1, ...!(this.selectedNodes || []).includes(t) && { canMove: !1 } } : null;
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
for (const o of Df) i[o] === !1 && (s[o] = !1);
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
console.warn("DRAG_POLICY: onFreeMove threw", s);
}
}
offerFreeDrop(t, e, i) {
if (!this._dragPolicies.length || this.governanceOf(t)) return null;
for (const s of this._dragPolicies.slice()) {
let o;
try {
o = s.onFreeDrop?.(t, e, i);
} catch (r) {
console.warn("DRAG_POLICY: onFreeDrop threw; the drop stays an ordinary move", r);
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
console.warn("DRAG_POLICY: onFreeGroupDrop threw; the drop stays an ordinary move", r);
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
console.warn("DRAG_POLICY: onFreeTextCommit threw", i);
}
}
undoHostState() {
const t = /* @__PURE__ */ new Map();
for (const e of this._dragPolicies)
if (typeof e.undoState == "function")
try {
t.set(e, e.undoState());
} catch (i) {
console.warn("DRAG_POLICY: undoState threw", i);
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
console.warn("DRAG_POLICY: onUndoRestore threw", o);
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
console.warn("DRAG_POLICY: onNotesReplaced threw", i);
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
console.warn("DRAG_POLICY: onNodeAdded threw", i);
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
console.warn("DRAG_POLICY: onLine threw", a);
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
return Vd(t, s, i.padding ?? 0);
}
exportJSON(t, e) {
const i = xr(this, t, e);
return JSON.stringify(i);
}
async loadJSON(t, e = !1, i = !1, s, o = {}) {
await _r(t, this, e, i, { settle: !o.partial, linesOnly: o.linesOnly }), o.partial || this.loaded(o.history);
}
settleLoad({ history: t } = {}) {
this._destroyed || (this.keepFramesBehind(), this.keepLinesUnderNotes(), this.loaded(t));
}
loaded(t) {
this.viewCull?.refresh(), this.collab?.documentLoaded?.(), t !== !1 && (this.undoRedo?.clear?.(), this.undoRedo?.snap?.(!0));
}
snapshot() {
return Mu(this);
}
svg(t, e) {
return Ar(this, t, e);
}
async png(t, e) {
return Wu(this, t, e);
}
pngSync(t) {
return this.png(t);
}
removeLayoutOverlaps(t) {
uf(this, t);
}
applyLayout(t, e, i) {
ff(this, t, e, i);
}
packageLayout() {
return pf(this);
}
displayLocks() {
this.nodes.allNodes.forEach((t) => {
t.options.isLocked && t.id;
});
}
hideLocks() {
}
async loadAllFonts() {
await Zh(this);
}
};
ln.NON_UNDOABLE = /* @__PURE__ */ new Set([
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
let Xs = ln;
const op = Object.freeze(["#6d28d9", "#0f766e", "#a16207", "#be185d", "#1d4ed8", "#4d7c0f"]), zf = 6e3, Bf = 600, Ff = 6, Hf = { todo: "○", doing: "◌", done: "✓", skipped: "–", stopped: "■" };
function se(n) {
if (n == null) return null;
const t = n instanceof Date ? n.getTime() : typeof n == "number" ? n : Date.parse(n);
return Number.isFinite(t) ? t : null;
}
const Ke = (n) => String(n ?? "").replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, "").replace(/\s+/g, " ").trim(), $f = (n) => (n.targets ?? []).some((t) => typeof t == "string" && t.startsWith("ghost-")), qs = "Suggesting…", jf = "Waiting for you";
function rp(n, { landing: t = !1 } = {}) {
const e = n.plan?.steps ?? [], i = e.findIndex((o) => o.status === "stopped");
if (i >= 0) return "Stopped: " + Ke(e[i].text);
if (t) return qs;
if (n.waiting) return jf;
if (n.status === "live" && se(n.endedAt ?? null) === null && $f(n)) return qs;
if (e.length) {
const o = e.findIndex((a) => a.status === "doing");
if (e.every((a) => a.status === "done" || a.status === "skipped")) return "Done";
const r = o >= 0 ? o : Math.min(Math.max(n.plan.current ?? 0, 0), e.length - 1);
return Ke(e[r].text);
}
return Ke(n.message ?? "") || null;
}
function ap(n) {
return (n.plan?.steps ?? []).map((t) => Hf[t.status] + " " + (t.status === "stopped" ? "Stopped: " : "") + Ke(t.text));
}
function lp(n, t, { holdMs: e = zf, fadeMs: i = Bf, max: s = Ff } = {}) {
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
V as $,
mr as A,
Kf as B,
on as C,
Zu as D,
we as E,
Jd as F,
Cr as G,
Ku as H,
Fn as I,
Jf as J,
I as K,
ht as L,
Fe as M,
Me as N,
Ye as O,
Be as P,
mn as Q,
Zf as R,
Bi as S,
an as T,
Ia as U,
Qu as V,
Ct as W,
J as X,
O as Y,
Ju as Z,
Y as _,
sr as a,
nf as a0,
ef as a1,
Mr as a2,
tp as a3,
ep as a4,
sp as a5,
ip as a6,
np as a7,
op as a8,
Xs as a9,
ap as aa,
rp as ab,
lp as ac,
Cn as b,
oh as c,
Uo as d,
Uf as e,
Wf as f,
_s as g,
Qo as h,
Se as i,
xr as j,
_r as k,
id as l,
tr as m,
rn as n,
sd as o,
In as p,
Mf as q,
Cs as r,
$i as s,
Jc as t,
Vf as u,
pt as v,
ar as w,
ou as x,
qf as y,
Xf as z
};
