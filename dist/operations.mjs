import { prepareShape as gr, SHAPE_LIMITS as An, storeCustomShape as go } from "./shapes.mjs";
import { N as yo } from "./NoteDefaults-BjVBa8YH.mjs";
var bo = Object.create, on = Object.defineProperty, wo = Object.getOwnPropertyDescriptor, xo = Object.getOwnPropertyNames, _o = Object.getPrototypeOf, vo = Object.prototype.hasOwnProperty, $ = (t, e) => () => (e || (t((e = { exports: {} }).exports, e), t = null), e.exports), we = (t, e) => {
  let n = {};
  for (var r in t)
    on(n, r, {
      get: t[r],
      enumerable: !0
    });
  return on(n, Symbol.toStringTag, { value: "Module" }), n;
}, ko = (t, e, n, r) => {
  if (e && typeof e == "object" || typeof e == "function")
    for (var s = xo(e), i = 0, o = s.length, a; i < o; i++)
      a = s[i], !vo.call(t, a) && a !== n && on(t, a, {
        get: ((u) => e[u]).bind(null, a),
        enumerable: !(r = wo(e, a)) || r.enumerable
      });
  return t;
}, $o = (t, e, n) => (n = t != null ? bo(_o(t)) : {}, ko(on(n, "default", {
  value: t,
  enumerable: !0
}), t));
const Bn = {}, Ts = [];
function N(t, e) {
  if (Array.isArray(t)) {
    for (const n of t) N(n, e);
    return;
  }
  if (typeof t == "object") {
    for (const n in t) N(n, t[n]);
    return;
  }
  Ms(Object.getOwnPropertyNames(e)), Bn[t] = Object.assign(Bn[t] || {}, e);
}
function ut(t) {
  return Bn[t] || {};
}
function So() {
  return [...new Set(Ts)];
}
function Ms(t) {
  Ts.push(...t);
}
var Wt = /* @__PURE__ */ $((t, e) => {
  e.exports = function(n) {
    try {
      return !!n();
    } catch {
      return !0;
    }
  };
}), mn = /* @__PURE__ */ $((t, e) => {
  var n = Wt();
  e.exports = !n(function() {
    var r = function() {
    }.bind();
    return typeof r != "function" || r.hasOwnProperty("prototype");
  });
}), re = /* @__PURE__ */ $((t, e) => {
  var n = mn(), r = Function.prototype, s = r.call, i = n && r.bind.bind(s, s);
  e.exports = n ? i : function(o) {
    return function() {
      return s.apply(o, arguments);
    };
  };
}), Is = /* @__PURE__ */ $((t, e) => {
  var n = re();
  e.exports = n({}.isPrototypeOf);
}), Et = /* @__PURE__ */ $((t, e) => {
  var n = function(r) {
    return r && r.Math === Math && r;
  };
  e.exports = n(typeof globalThis == "object" && globalThis) || n(typeof window == "object" && window) || n(typeof self == "object" && self) || n(typeof global == "object" && global) || n(typeof t == "object" && t) || /* @__PURE__ */ function() {
    return this;
  }() || Function("return this")();
}), Oo = /* @__PURE__ */ $((t, e) => {
  var n = mn(), r = Function.prototype, s = r.apply, i = r.call;
  e.exports = typeof Reflect == "object" && Reflect.apply || (n ? i.bind(s) : function() {
    return i.apply(s, arguments);
  });
}), gn = /* @__PURE__ */ $((t, e) => {
  var n = re(), r = n({}.toString), s = n("".slice);
  e.exports = function(i) {
    return s(r(i), 8, -1);
  };
}), Es = /* @__PURE__ */ $((t, e) => {
  var n = gn(), r = re();
  e.exports = function(s) {
    if (n(s) === "Function") return r(s);
  };
}), Xt = /* @__PURE__ */ $((t, e) => {
  var n = typeof document == "object" && document.all;
  e.exports = typeof n > "u" && n !== void 0 ? function(r) {
    return typeof r == "function" || r === n;
  } : function(r) {
    return typeof r == "function";
  };
}), De = /* @__PURE__ */ $((t, e) => {
  var n = Wt();
  e.exports = !n(function() {
    return Object.defineProperty({}, 1, { get: function() {
      return 7;
    } })[1] !== 7;
  });
}), yr = /* @__PURE__ */ $((t, e) => {
  var n = mn(), r = Function.prototype.call;
  e.exports = n ? r.bind(r) : function() {
    return r.apply(r, arguments);
  };
}), Ao = /* @__PURE__ */ $((t) => {
  var e = {}.propertyIsEnumerable, n = Object.getOwnPropertyDescriptor, r = n && !e.call({ 1: 2 }, 1);
  t.f = r ? function(i) {
    var o = n(this, i);
    return !!o && o.enumerable;
  } : e;
}), Ns = /* @__PURE__ */ $((t, e) => {
  e.exports = function(n, r) {
    return {
      enumerable: !(n & 1),
      configurable: !(n & 2),
      writable: !(n & 4),
      value: r
    };
  };
}), To = /* @__PURE__ */ $((t, e) => {
  var n = re(), r = Wt(), s = gn(), i = Object, o = n("".split);
  e.exports = r(function() {
    return !i("z").propertyIsEnumerable(0);
  }) ? function(a) {
    return s(a) === "String" ? o(a, "") : i(a);
  } : i;
}), Ps = /* @__PURE__ */ $((t, e) => {
  e.exports = function(n) {
    return n == null;
  };
}), br = /* @__PURE__ */ $((t, e) => {
  var n = Ps(), r = TypeError;
  e.exports = function(s) {
    if (n(s)) throw new r("Can't call method on " + s);
    return s;
  };
}), Cs = /* @__PURE__ */ $((t, e) => {
  var n = To(), r = br();
  e.exports = function(s) {
    return n(r(s));
  };
}), qe = /* @__PURE__ */ $((t, e) => {
  var n = Xt();
  e.exports = function(r) {
    return typeof r == "object" ? r !== null : n(r);
  };
}), wr = /* @__PURE__ */ $((t, e) => {
  e.exports = {};
}), Mo = /* @__PURE__ */ $((t, e) => {
  var n = wr(), r = Et(), s = Xt(), i = function(o) {
    return s(o) ? o : void 0;
  };
  e.exports = function(o, a) {
    return arguments.length < 2 ? i(n[o]) || i(r[o]) : n[o] && n[o][a] || r[o] && r[o][a];
  };
}), Io = /* @__PURE__ */ $((t, e) => {
  var n = Et().navigator, r = n && n.userAgent;
  e.exports = r ? String(r) : "";
}), Eo = /* @__PURE__ */ $((t, e) => {
  var n = Et(), r = Io(), s = n.process, i = n.Deno, o = s && s.versions || i && i.version, a = o && o.v8, u, d;
  a && (u = a.split("."), d = u[0] > 0 && u[0] < 4 ? 1 : +(u[0] + u[1])), !d && r && (u = r.match(/Edge\/(\d+)/), (!u || u[1] >= 74) && (u = r.match(/Chrome\/(\d+)/), u && (d = +u[1]))), e.exports = d;
}), js = /* @__PURE__ */ $((t, e) => {
  var n = Eo(), r = Wt(), s = Et().String;
  e.exports = !!Object.getOwnPropertySymbols && !r(function() {
    var i = Symbol("symbol detection");
    return !s(i) || !(Object(i) instanceof Symbol) || !Symbol.sham && n && n < 41;
  });
}), Ls = /* @__PURE__ */ $((t, e) => {
  var n = js();
  e.exports = n && !Symbol.sham && typeof Symbol.iterator == "symbol";
}), Rs = /* @__PURE__ */ $((t, e) => {
  var n = Mo(), r = Xt(), s = Is(), i = Ls(), o = Object;
  e.exports = i ? function(a) {
    return typeof a == "symbol";
  } : function(a) {
    var u = n("Symbol");
    return r(u) && s(u.prototype, o(a));
  };
}), No = /* @__PURE__ */ $((t, e) => {
  var n = String;
  e.exports = function(r) {
    try {
      return n(r);
    } catch {
      return "Object";
    }
  };
}), zs = /* @__PURE__ */ $((t, e) => {
  var n = Xt(), r = No(), s = TypeError;
  e.exports = function(i) {
    if (n(i)) return i;
    throw new s(r(i) + " is not a function");
  };
}), Po = /* @__PURE__ */ $((t, e) => {
  var n = zs(), r = Ps();
  e.exports = function(s, i) {
    var o = s[i];
    return r(o) ? void 0 : n(o);
  };
}), Co = /* @__PURE__ */ $((t, e) => {
  var n = yr(), r = Xt(), s = qe(), i = TypeError;
  e.exports = function(o, a) {
    var u, d;
    if (a === "string" && r(u = o.toString) && !s(d = n(u, o)) || r(u = o.valueOf) && !s(d = n(u, o)) || a !== "string" && r(u = o.toString) && !s(d = n(u, o))) return d;
    throw new i("Can't convert object to primitive value");
  };
}), jo = /* @__PURE__ */ $((t, e) => {
  e.exports = !0;
}), Lo = /* @__PURE__ */ $((t, e) => {
  var n = Et(), r = Object.defineProperty;
  e.exports = function(s, i) {
    try {
      r(n, s, {
        value: i,
        configurable: !0,
        writable: !0
      });
    } catch {
      n[s] = i;
    }
    return i;
  };
}), Ds = /* @__PURE__ */ $((t, e) => {
  var n = jo(), r = Et(), s = Lo(), i = "__core-js_shared__", o = e.exports = r[i] || s(i, {});
  (o.versions || (o.versions = [])).push({
    version: "3.49.0",
    mode: n ? "pure" : "global",
    copyright: "© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.",
    license: "https://github.com/zloirock/core-js/blob/v3.49.0/LICENSE",
    source: "https://github.com/zloirock/core-js"
  });
}), Ro = /* @__PURE__ */ $((t, e) => {
  var n = Ds();
  e.exports = function(r, s) {
    return n[r] || (n[r] = s || {});
  };
}), zo = /* @__PURE__ */ $((t, e) => {
  var n = br(), r = Object;
  e.exports = function(s) {
    return r(n(s));
  };
}), xr = /* @__PURE__ */ $((t, e) => {
  var n = re(), r = zo(), s = n({}.hasOwnProperty);
  e.exports = Object.hasOwn || function(o, a) {
    return s(r(o), a);
  };
}), Do = /* @__PURE__ */ $((t, e) => {
  var n = re(), r = 0, s = Math.random(), i = n(1.1.toString);
  e.exports = function(o) {
    return "Symbol(" + (o === void 0 ? "" : o) + ")_" + i(++r + s, 36);
  };
}), Be = /* @__PURE__ */ $((t, e) => {
  var n = Et(), r = Ro(), s = xr(), i = Do(), o = js(), a = Ls(), u = n.Symbol, d = r("wks"), f = a ? u.for || u : u && u.withoutSetter || i;
  e.exports = function(c) {
    return s(d, c) || (d[c] = o && s(u, c) ? u[c] : f("Symbol." + c)), d[c];
  };
}), qo = /* @__PURE__ */ $((t, e) => {
  var n = yr(), r = qe(), s = Rs(), i = Po(), o = Co(), a = Be(), u = TypeError, d = a("toPrimitive");
  e.exports = function(f, c) {
    if (!r(f) || s(f)) return f;
    var h = i(f, d), l;
    if (h) {
      if (c === void 0 && (c = "default"), l = n(h, f, c), !r(l) || s(l)) return l;
      throw new u("Can't convert object to primitive value");
    }
    return c === void 0 && (c = "number"), o(f, c);
  };
}), qs = /* @__PURE__ */ $((t, e) => {
  var n = qo(), r = Rs();
  e.exports = function(s) {
    var i = n(s, "string");
    return r(i) ? i : i + "";
  };
}), Bo = /* @__PURE__ */ $((t, e) => {
  var n = Et(), r = qe(), s = n.document, i = r(s) && r(s.createElement);
  e.exports = function(o) {
    return i ? s.createElement(o) : {};
  };
}), Bs = /* @__PURE__ */ $((t, e) => {
  var n = De(), r = Wt(), s = Bo();
  e.exports = !n && !r(function() {
    return Object.defineProperty(s("div"), "a", { get: function() {
      return 7;
    } }).a !== 7;
  });
}), Fo = /* @__PURE__ */ $((t) => {
  var e = De(), n = yr(), r = Ao(), s = Ns(), i = Cs(), o = qs(), a = xr(), u = Bs(), d = Object.getOwnPropertyDescriptor;
  t.f = e ? d : function(c, h) {
    if (c = i(c), h = o(h), u) try {
      return d(c, h);
    } catch {
    }
    if (a(c, h)) return s(!n(r.f, c, h), c[h]);
  };
}), Yo = /* @__PURE__ */ $((t, e) => {
  var n = Wt(), r = Xt(), s = /#|\.prototype\./, i = function(f, c) {
    var h = a[o(f)];
    return h === d ? !0 : h === u ? !1 : r(c) ? n(c) : !!c;
  }, o = i.normalize = function(f) {
    return String(f).replace(s, ".").toLowerCase();
  }, a = i.data = {}, u = i.NATIVE = "N", d = i.POLYFILL = "P";
  e.exports = i;
}), Go = /* @__PURE__ */ $((t, e) => {
  var n = Es(), r = zs(), s = mn(), i = n(n.bind);
  e.exports = function(o, a) {
    return r(o), a === void 0 ? o : s ? i(o, a) : function() {
      return o.apply(a, arguments);
    };
  };
}), Ho = /* @__PURE__ */ $((t, e) => {
  var n = De(), r = Wt();
  e.exports = n && r(function() {
    return Object.defineProperty(function() {
    }, "prototype", {
      value: 42,
      writable: !1
    }).prototype !== 42;
  });
}), Uo = /* @__PURE__ */ $((t, e) => {
  var n = qe(), r = String, s = TypeError;
  e.exports = function(i) {
    if (n(i)) return i;
    throw new s(r(i) + " is not an object");
  };
}), Wo = /* @__PURE__ */ $((t) => {
  var e = De(), n = Bs(), r = Ho(), s = Uo(), i = qs(), o = TypeError, a = Object.defineProperty, u = Object.getOwnPropertyDescriptor, d = "enumerable", f = "configurable", c = "writable";
  t.f = e ? r ? function(l, b, m) {
    if (s(l), b = i(b), s(m), typeof l == "function" && b === "prototype" && "value" in m && c in m && !m[c]) {
      var y = u(l, b);
      y && y[c] && (l[b] = m.value, m = {
        configurable: f in m ? m[f] : y[f],
        enumerable: d in m ? m[d] : y[d],
        writable: !1
      });
    }
    return a(l, b, m);
  } : a : function(l, b, m) {
    if (s(l), b = i(b), s(m), n) try {
      return a(l, b, m);
    } catch {
    }
    if ("get" in m || "set" in m) throw new o("Accessors not supported");
    return "value" in m && (l[b] = m.value), l;
  };
}), Xo = /* @__PURE__ */ $((t, e) => {
  var n = De(), r = Wo(), s = Ns();
  e.exports = n ? function(i, o, a) {
    return r.f(i, o, s(1, a));
  } : function(i, o, a) {
    return i[o] = a, i;
  };
}), Fs = /* @__PURE__ */ $((t, e) => {
  var n = Et(), r = Oo(), s = Es(), i = Xt(), o = Fo().f, a = Yo(), u = wr(), d = Go(), f = Xo(), c = xr();
  Ds();
  var h = function(l) {
    var b = function(m, y, x) {
      if (this instanceof b) {
        switch (arguments.length) {
          case 0:
            return new l();
          case 1:
            return new l(m);
          case 2:
            return new l(m, y);
        }
        return new l(m, y, x);
      }
      return r(l, this, arguments);
    };
    return b.prototype = l.prototype, b;
  };
  e.exports = function(l, b) {
    var m = l.target, y = l.global, x = l.stat, v = l.proto, S = y ? n : x ? n[m] : n[m] && n[m].prototype, O = y ? u : u[m] || f(u, m, {})[m], p = O.prototype, g, w, _, k, T, I, E, q, P;
    for (k in b)
      g = a(y ? k : m + (x ? "." : "#") + k, l.forced), w = !g && S && c(S, k), I = O[k], w && (l.dontCallGetSet ? (P = o(S, k), E = P && P.value) : E = S[k]), T = w && E ? E : b[k], !(!g && !v && typeof I == typeof T) && (l.bind && w ? q = d(T, n) : l.wrap && w ? q = h(T) : v && i(T) ? q = s(T) : q = T, (l.sham || T && T.sham || I && I.sham) && f(q, "sham", !0), f(O, k, q), v && (_ = m + "Prototype", c(u, _) || f(u, _, {}), f(u[_], k, T), l.real && p && (g || !p[k]) && f(p, k, T)));
  };
}), Vo = /* @__PURE__ */ $((t, e) => {
  var n = Math.ceil, r = Math.floor;
  e.exports = Math.trunc || function(i) {
    var o = +i;
    return (o > 0 ? r : n)(o);
  };
}), Ys = /* @__PURE__ */ $((t, e) => {
  var n = Vo();
  e.exports = function(r) {
    var s = +r;
    return s !== s || s === 0 ? 0 : n(s);
  };
}), Ko = /* @__PURE__ */ $((t, e) => {
  var n = Ys(), r = Math.max, s = Math.min;
  e.exports = function(i, o) {
    var a = n(i);
    return a < 0 ? r(a + o, 0) : s(a, o);
  };
}), Zo = /* @__PURE__ */ $((t, e) => {
  var n = Ys(), r = Math.min;
  e.exports = function(s) {
    var i = n(s);
    return i > 0 ? r(i, 9007199254740991) : 0;
  };
}), Jo = /* @__PURE__ */ $((t, e) => {
  var n = Zo();
  e.exports = function(r) {
    return n(r.length);
  };
}), Qo = /* @__PURE__ */ $((t, e) => {
  var n = Cs(), r = Ko(), s = Jo(), i = function(o) {
    return function(a, u, d) {
      var f = n(a), c = s(f);
      if (c === 0) return !o && -1;
      var h = r(d, c), l;
      if (o && u !== u) {
        for (; c > h; )
          if (l = f[h++], l !== l) return !0;
      } else for (; c > h; h++) if ((o || h in f) && f[h] === u) return o || h || 0;
      return !o && -1;
    };
  };
  e.exports = {
    includes: i(!0),
    indexOf: i(!1)
  };
}), ta = /* @__PURE__ */ $((t, e) => {
  e.exports = function() {
  };
}), ea = /* @__PURE__ */ $(() => {
  var t = Fs(), e = Qo().includes, n = Wt(), r = ta(), s = n(function() {
    return !Array(1).includes();
  }), i = n(function() {
    return [, 1].includes(void 0, 1);
  });
  t({
    target: "Array",
    proto: !0,
    forced: s || i
  }, { includes: function(a) {
    return e(this, a, arguments.length > 1 ? arguments[1] : void 0);
  } }), r("includes");
}), Gs = /* @__PURE__ */ $((t, e) => {
  var n = Et(), r = wr();
  e.exports = function(s, i) {
    var o = r[s + "Prototype"], a = o && o[i];
    if (a) return a;
    var u = n[s], d = u && u.prototype;
    return d && d[i];
  };
}), na = /* @__PURE__ */ $((t, e) => {
  ea();
  var n = Gs();
  e.exports = n("Array", "includes");
}), ra = /* @__PURE__ */ $((t, e) => {
  var n = qe(), r = gn(), s = Be()("match");
  e.exports = function(i) {
    var o;
    return n(i) && ((o = i[s]) !== void 0 ? !!o : r(i) === "RegExp");
  };
}), sa = /* @__PURE__ */ $((t, e) => {
  var n = ra(), r = TypeError;
  e.exports = function(s) {
    if (n(s)) throw new r("The method doesn't accept regular expressions");
    return s;
  };
}), ia = /* @__PURE__ */ $((t, e) => {
  var n = Be()("toStringTag"), r = {};
  r[n] = "z", e.exports = String(r) === "[object z]";
}), oa = /* @__PURE__ */ $((t, e) => {
  var n = ia(), r = Xt(), s = gn(), i = Be()("toStringTag"), o = Object, a = s(/* @__PURE__ */ function() {
    return arguments;
  }()) === "Arguments", u = function(d, f) {
    try {
      return d[f];
    } catch {
    }
  };
  e.exports = n ? s : function(d) {
    var f, c, h;
    return d === void 0 ? "Undefined" : d === null ? "Null" : typeof (c = u(f = o(d), i)) == "string" ? c : a ? s(f) : (h = s(f)) === "Object" && r(f.callee) ? "Arguments" : h;
  };
}), aa = /* @__PURE__ */ $((t, e) => {
  var n = oa(), r = String;
  e.exports = function(s) {
    if (n(s) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
    return r(s);
  };
}), ca = /* @__PURE__ */ $((t, e) => {
  var n = Be()("match");
  e.exports = function(r) {
    var s = /./;
    try {
      "/./"[r](s);
    } catch {
      try {
        return s[n] = !1, "/./"[r](s);
      } catch {
      }
    }
    return !1;
  };
}), ua = /* @__PURE__ */ $(() => {
  var t = Fs(), e = re(), n = sa(), r = br(), s = aa(), i = ca(), o = e("".indexOf);
  t({
    target: "String",
    proto: !0,
    forced: !i("includes")
  }, { includes: function(u) {
    return !!~o(s(r(this)), s(n(u)), arguments.length > 1 ? arguments[1] : void 0);
  } });
}), ha = /* @__PURE__ */ $((t, e) => {
  ua();
  var n = Gs();
  e.exports = n("String", "includes");
}), la = /* @__PURE__ */ $((t, e) => {
  var n = Is(), r = na(), s = ha(), i = Array.prototype, o = String.prototype;
  e.exports = function(a) {
    var u = a.includes;
    return a === i || n(i, a) && u === i.includes ? r : typeof a == "string" || a === o || n(o, a) && u === o.includes ? s : u;
  };
}), da = /* @__PURE__ */ $((t, e) => {
  var n = la();
  e.exports = n;
}), te = /* @__PURE__ */ $o(da());
function _r(t, e) {
  let n;
  const r = t.length, s = [];
  for (n = 0; n < r; n++) s.push(e(t[n]));
  return s;
}
function fa(t, e) {
  let n;
  const r = t.length, s = [];
  for (n = 0; n < r; n++) e(t[n]) && s.push(t[n]);
  return s;
}
function Tn(t) {
  return t % 360 * Math.PI / 180;
}
function Hs(t) {
  return t.replace(/([A-Z])/g, function(e, n) {
    return "-" + n.toLowerCase();
  });
}
function Us(t) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function se(t, e, n, r) {
  return (e == null || n == null) && (r = r || t.bbox(), e == null ? e = r.width / r.height * n : n == null && (n = r.height / r.width * e)), {
    width: e,
    height: n
  };
}
function Fn(t, e) {
  const n = t.origin;
  let r = t.ox != null ? t.ox : t.originX != null ? t.originX : "center", s = t.oy != null ? t.oy : t.originY != null ? t.originY : "center";
  n != null && ([r, s] = Array.isArray(n) ? n : typeof n == "object" ? [n.x, n.y] : [n, n]);
  const i = typeof r == "string", o = typeof s == "string";
  if (i || o) {
    const { height: a, width: u, x: d, y: f } = e.bbox();
    i && (r = (0, te.default)(r).call(r, "left") ? d : (0, te.default)(r).call(r, "right") ? d + u : d + u / 2), o && (s = (0, te.default)(s).call(s, "top") ? f : (0, te.default)(s).call(s, "bottom") ? f + a : f + a / 2);
  }
  return [r, s];
}
const pa = /* @__PURE__ */ new Set([
  "desc",
  "metadata",
  "title"
]), Yn = (t) => pa.has(t.nodeName), ma = (t, e, n = {}) => {
  const r = { ...e };
  for (const s in r) r[s].valueOf() === n[s] && delete r[s];
  Object.keys(r).length ? t.node.setAttribute("data-svgjs", JSON.stringify(r)) : (t.node.removeAttribute("data-svgjs"), t.node.removeAttribute("svgjs:data"));
}, vr = "http://www.w3.org/2000/svg", ga = "http://www.w3.org/1999/xhtml", Mn = "http://www.w3.org/2000/xmlns/", Fe = "http://www.w3.org/1999/xlink", B = {
  window: typeof window > "u" ? null : window,
  document: typeof document > "u" ? null : document
};
function ya() {
  return B.window;
}
var kr = class {
};
const ee = {}, $r = "___SYMBOL___ROOT___";
function Pe(t, e = vr) {
  return B.document.createElementNS(e, t);
}
function at(t, e = !1) {
  if (t instanceof kr) return t;
  if (typeof t == "object") return In(t);
  if (t == null) return new ee[$r]();
  if (typeof t == "string" && t.trim().charAt(0) !== "<") return In(B.document.querySelector(t));
  const n = e ? B.document.createElement("div") : Pe("svg");
  return n.innerHTML = t.trim(), t = In(n.firstElementChild), n.removeChild(n.firstElementChild), t;
}
function V(t, e) {
  return e && (e instanceof B.window.Node || e.ownerDocument && e instanceof e.ownerDocument.defaultView.Node) ? e : Pe(t);
}
function ot(t) {
  if (!t) return null;
  if (t.instance instanceof kr) return t.instance;
  if (t.nodeName === "#document-fragment") return new ee.Fragment(t);
  let e = Us(t.nodeName || "Dom");
  return e === "LinearGradient" || e === "RadialGradient" ? e = "Gradient" : ee[e] || (e = "Dom"), new ee[e](t);
}
let In = ot;
function F(t, e = t.name, n = !1) {
  return ee[e] = t, n && (ee[$r] = t), Ms(Object.getOwnPropertyNames(t.prototype)), t;
}
function ba(t) {
  return ee[t];
}
let wa = 1e3;
function Ws(t) {
  return "Svgjs" + Us(t) + wa++;
}
function Xs(t) {
  for (let e = t.children.length - 1; e >= 0; e--) Xs(t.children[e]);
  return t.id && (t.id = Ws(t.nodeName)), t;
}
function R(t, e) {
  let n, r;
  for (t = Array.isArray(t) ? t : [t], r = t.length - 1; r >= 0; r--) for (n in e) t[r].prototype[n] = e[n];
}
function X(t) {
  return function(...e) {
    const n = e[e.length - 1];
    return n && n.constructor === Object && !(n instanceof Array) ? t.apply(this, e.slice(0, -1)).attr(n) : t.apply(this, e);
  };
}
function xa() {
  return this.parent().children();
}
function _a() {
  return this.parent().index(this);
}
function va() {
  return this.siblings()[this.position() + 1];
}
function ka() {
  return this.siblings()[this.position() - 1];
}
function $a() {
  const t = this.position();
  return this.parent().add(this.remove(), t + 1), this;
}
function Sa() {
  const t = this.position();
  return this.parent().add(this.remove(), t ? t - 1 : 0), this;
}
function Oa() {
  return this.parent().add(this.remove()), this;
}
function Aa() {
  return this.parent().add(this.remove(), 0), this;
}
function Ta(t) {
  t = at(t), t.remove();
  const e = this.position();
  return this.parent().add(t, e), this;
}
function Ma(t) {
  t = at(t), t.remove();
  const e = this.position();
  return this.parent().add(t, e + 1), this;
}
function Ia(t) {
  return t = at(t), t.before(this), this;
}
function Ea(t) {
  return t = at(t), t.after(this), this;
}
N("Dom", {
  siblings: xa,
  position: _a,
  next: va,
  prev: ka,
  forward: $a,
  backward: Sa,
  front: Oa,
  back: Aa,
  before: Ta,
  after: Ma,
  insertBefore: Ia,
  insertAfter: Ea
});
const Vs = /^([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)([a-z%]*)$/i, Na = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i, Pa = /rgb\((\d+),(\d+),(\d+)\)/, Ca = /^(#[^\s]+)$/, ja = /\)\s*,?\s*/, La = /\s/g, Vr = /^#[a-f0-9]{3}$|^#[a-f0-9]{6}$/i, Kr = /^rgb\(/, Zr = /^(\s+)?$/, Jr = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, Ra = /\.(jpg|jpeg|png|gif|svg)(\?[^=]+.*)?/i, Dt = /[\s,]+/, Sr = /[MLHVCSQTAZ]/i;
function za() {
  const t = this.attr("class");
  return t == null ? [] : t.trim().split(Dt);
}
function Da(t) {
  return this.classes().indexOf(t) !== -1;
}
function qa(t) {
  if (!this.hasClass(t)) {
    const e = this.classes();
    e.push(t), this.attr("class", e.join(" "));
  }
  return this;
}
function Ba(t) {
  return this.hasClass(t) && this.attr("class", this.classes().filter(function(e) {
    return e !== t;
  }).join(" ")), this;
}
function Fa(t) {
  return this.hasClass(t) ? this.removeClass(t) : this.addClass(t);
}
N("Dom", {
  classes: za,
  hasClass: Da,
  addClass: qa,
  removeClass: Ba,
  toggleClass: Fa
});
const Ke = (t) => t.startsWith("--") ? t : Hs(t);
function Ya(t, e) {
  const n = {};
  if (arguments.length === 0) {
    const r = this.node.style;
    for (let s = 0; s < r.length; s++) {
      const i = r.item(s), o = r.getPropertyValue(i), a = r.getPropertyPriority(i);
      n[i] = a ? `${o} !${a}` : o;
    }
    return n;
  }
  if (arguments.length < 2) {
    if (Array.isArray(t)) {
      for (const r of t) {
        const s = Ke(r);
        n[r] = this.node.style.getPropertyValue(s);
      }
      return n;
    }
    if (typeof t == "string") return this.node.style.getPropertyValue(Ke(t));
    if (typeof t == "object") for (const r in t) this.node.style.setProperty(Ke(r), t[r] == null || Zr.test(t[r]) ? "" : t[r]);
  }
  return arguments.length === 2 && this.node.style.setProperty(Ke(t), e == null || Zr.test(e) ? "" : e), this;
}
function Ga() {
  return this.css("display", "");
}
function Ha() {
  return this.css("display", "none");
}
function Ua() {
  return this.css("display") !== "none";
}
N("Dom", {
  css: Ya,
  show: Ga,
  hide: Ha,
  visible: Ua
});
function Wa(t, e, n) {
  if (t == null) return this.data(_r(fa(this.node.attributes, (r) => r.nodeName.indexOf("data-") === 0), (r) => r.nodeName.slice(5)));
  if (t instanceof Array) {
    const r = {};
    for (const s of t) r[s] = this.data(s);
    return r;
  } else if (typeof t == "object") for (e in t) this.data(e, t[e]);
  else if (arguments.length < 2) try {
    return JSON.parse(this.attr("data-" + t));
  } catch {
    return this.attr("data-" + t);
  }
  else this.attr("data-" + t, e === null ? null : n === !0 || typeof e == "string" || typeof e == "number" ? e : JSON.stringify(e));
  return this;
}
N("Dom", { data: Wa });
function Xa(t, e) {
  if (typeof arguments[0] == "object") for (const n in t) this.remember(n, t[n]);
  else {
    if (arguments.length === 1) return this.memory()[t];
    this.memory()[t] = e;
  }
  return this;
}
function Va() {
  if (arguments.length === 0) this._memory = {};
  else for (let t = arguments.length - 1; t >= 0; t--) delete this.memory()[arguments[t]];
  return this;
}
function Ka() {
  return this._memory = this._memory || {};
}
N("Dom", {
  remember: Xa,
  forget: Va,
  memory: Ka
});
function Za(t) {
  return t.length === 4 ? [
    "#",
    t.substring(1, 2),
    t.substring(1, 2),
    t.substring(2, 3),
    t.substring(2, 3),
    t.substring(3, 4),
    t.substring(3, 4)
  ].join("") : t;
}
function Ja(t) {
  const e = Math.max(0, Math.min(255, Math.round(t))).toString(16);
  return e.length === 1 ? "0" + e : e;
}
function oe(t, e) {
  for (let n = e.length; n--; ) if (t[e[n]] == null) return !1;
  return !0;
}
function Qa(t, e) {
  const n = oe(t, "rgb") ? {
    _a: t.r,
    _b: t.g,
    _c: t.b,
    _d: 0,
    space: "rgb"
  } : oe(t, "xyz") ? {
    _a: t.x,
    _b: t.y,
    _c: t.z,
    _d: 0,
    space: "xyz"
  } : oe(t, "hsl") ? {
    _a: t.h,
    _b: t.s,
    _c: t.l,
    _d: 0,
    space: "hsl"
  } : oe(t, "lab") ? {
    _a: t.l,
    _b: t.a,
    _c: t.b,
    _d: 0,
    space: "lab"
  } : oe(t, "lch") ? {
    _a: t.l,
    _b: t.c,
    _c: t.h,
    _d: 0,
    space: "lch"
  } : oe(t, "cmyk") ? {
    _a: t.c,
    _b: t.m,
    _c: t.y,
    _d: t.k,
    space: "cmyk"
  } : {
    _a: 0,
    _b: 0,
    _c: 0,
    space: "rgb"
  };
  return n.space = e || n.space, n;
}
function tc(t) {
  return t === "lab" || t === "xyz" || t === "lch";
}
function En(t, e, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? t + (e - t) * 6 * n : n < 1 / 2 ? e : n < 2 / 3 ? t + (e - t) * (2 / 3 - n) * 6 : t;
}
var It = class Z {
  constructor(...e) {
    this.init(...e);
  }
  static isColor(e) {
    return e && (e instanceof Z || this.isRgb(e) || this.test(e));
  }
  static isRgb(e) {
    return e && typeof e.r == "number" && typeof e.g == "number" && typeof e.b == "number";
  }
  static random(e = "vibrant", n) {
    const { random: r, round: s, sin: i, PI: o } = Math;
    if (e === "vibrant") {
      const a = 24 * r() + 57, u = 38 * r() + 45, d = 360 * r();
      return new Z(a, u, d, "lch");
    } else if (e === "sine") {
      n = n ?? r();
      const a = s(80 * i(2 * o * n / 0.5 + 0.01) + 150), u = s(50 * i(2 * o * n / 0.5 + 4.6) + 200), d = s(100 * i(2 * o * n / 0.5 + 2.3) + 150);
      return new Z(a, u, d);
    } else if (e === "pastel") {
      const a = 8 * r() + 86, u = 17 * r() + 9, d = 360 * r();
      return new Z(a, u, d, "lch");
    } else if (e === "dark") {
      const a = 10 + 10 * r(), u = 50 * r() + 86, d = 360 * r();
      return new Z(a, u, d, "lch");
    } else if (e === "rgb") {
      const a = 255 * r(), u = 255 * r(), d = 255 * r();
      return new Z(a, u, d);
    } else if (e === "lab") {
      const a = 100 * r(), u = 256 * r() - 128, d = 256 * r() - 128;
      return new Z(a, u, d, "lab");
    } else if (e === "grey") {
      const a = 255 * r();
      return new Z(a, a, a);
    } else throw new Error("Unsupported random color mode");
  }
  static test(e) {
    return typeof e == "string" && (Vr.test(e) || Kr.test(e));
  }
  cmyk() {
    const { _a: e, _b: n, _c: r } = this.rgb(), [s, i, o] = [
      e,
      n,
      r
    ].map((c) => c / 255), a = Math.min(1 - s, 1 - i, 1 - o);
    if (a === 1) return new Z(0, 0, 0, 1, "cmyk");
    const u = (1 - s - a) / (1 - a), d = (1 - i - a) / (1 - a), f = (1 - o - a) / (1 - a);
    return new Z(u, d, f, a, "cmyk");
  }
  hsl() {
    const { _a: e, _b: n, _c: r } = this.rgb(), [s, i, o] = [
      e,
      n,
      r
    ].map((b) => b / 255), a = Math.max(s, i, o), u = Math.min(s, i, o), d = (a + u) / 2, f = a === u, c = a - u, h = f ? 0 : d > 0.5 ? c / (2 - a - u) : c / (a + u), l = f ? 0 : a === s ? ((i - o) / c + (i < o ? 6 : 0)) / 6 : a === i ? ((o - s) / c + 2) / 6 : a === o ? ((s - i) / c + 4) / 6 : 0;
    return new Z(360 * l, 100 * h, 100 * d, "hsl");
  }
  init(e = 0, n = 0, r = 0, s = 0, i = "rgb") {
    if (e = e || 0, this.space) for (const c in this.space) delete this[this.space[c]];
    if (typeof e == "number")
      i = typeof s == "string" ? s : i, s = typeof s == "string" ? 0 : s, Object.assign(this, {
        _a: e,
        _b: n,
        _c: r,
        _d: s,
        space: i
      });
    else if (e instanceof Array)
      this.space = n || (typeof e[3] == "string" ? e[3] : e[4]) || "rgb", Object.assign(this, {
        _a: e[0],
        _b: e[1],
        _c: e[2],
        _d: e[3] || 0
      });
    else if (e instanceof Object) {
      const c = Qa(e, n);
      Object.assign(this, c);
    } else if (typeof e == "string") if (Kr.test(e)) {
      const c = e.replace(La, ""), [h, l, b] = Pa.exec(c).slice(1, 4).map((m) => parseInt(m));
      Object.assign(this, {
        _a: h,
        _b: l,
        _c: b,
        _d: 0,
        space: "rgb"
      });
    } else if (Vr.test(e)) {
      const c = (m) => parseInt(m, 16), [, h, l, b] = Na.exec(Za(e)).map(c);
      Object.assign(this, {
        _a: h,
        _b: l,
        _c: b,
        _d: 0,
        space: "rgb"
      });
    } else throw Error("Unsupported string format, can't construct Color");
    const { _a: o, _b: a, _c: u, _d: d } = this, f = this.space === "rgb" ? {
      r: o,
      g: a,
      b: u
    } : this.space === "xyz" ? {
      x: o,
      y: a,
      z: u
    } : this.space === "hsl" ? {
      h: o,
      s: a,
      l: u
    } : this.space === "lab" ? {
      l: o,
      a,
      b: u
    } : this.space === "lch" ? {
      l: o,
      c: a,
      h: u
    } : this.space === "cmyk" ? {
      c: o,
      m: a,
      y: u,
      k: d
    } : {};
    Object.assign(this, f);
  }
  lab() {
    const { x: e, y: n, z: r } = this.xyz(), s = 116 * n - 16, i = 500 * (e - n), o = 200 * (n - r);
    return new Z(s, i, o, "lab");
  }
  lch() {
    const { l: e, a: n, b: r } = this.lab(), s = Math.sqrt(n ** 2 + r ** 2);
    let i = 180 * Math.atan2(r, n) / Math.PI;
    return i < 0 && (i *= -1, i = 360 - i), new Z(e, s, i, "lch");
  }
  rgb() {
    if (this.space === "rgb") return this;
    if (tc(this.space)) {
      let { x: e, y: n, z: r } = this;
      if (this.space === "lab" || this.space === "lch") {
        let { l: h, a: l, b } = this;
        if (this.space === "lch") {
          const { c: p, h: g } = this, w = Math.PI / 180;
          l = p * Math.cos(w * g), b = p * Math.sin(w * g);
        }
        const m = (h + 16) / 116, y = l / 500 + m, x = m - b / 200, v = 16 / 116, S = 8856e-6, O = 7.787;
        e = 0.95047 * (y ** 3 > S ? y ** 3 : (y - v) / O), n = 1 * (m ** 3 > S ? m ** 3 : (m - v) / O), r = 1.08883 * (x ** 3 > S ? x ** 3 : (x - v) / O);
      }
      const s = e * 3.2406 + n * -1.5372 + r * -0.4986, i = e * -0.9689 + n * 1.8758 + r * 0.0415, o = e * 0.0557 + n * -0.204 + r * 1.057, a = Math.pow, u = 31308e-7, d = s > u ? 1.055 * a(s, 1 / 2.4) - 0.055 : 12.92 * s, f = i > u ? 1.055 * a(i, 1 / 2.4) - 0.055 : 12.92 * i, c = o > u ? 1.055 * a(o, 1 / 2.4) - 0.055 : 12.92 * o;
      return new Z(255 * d, 255 * f, 255 * c);
    } else if (this.space === "hsl") {
      let { h: e, s: n, l: r } = this;
      if (e /= 360, n /= 100, r /= 100, n === 0)
        return r *= 255, new Z(r, r, r);
      const s = r < 0.5 ? r * (1 + n) : r + n - r * n, i = 2 * r - s, o = 255 * En(i, s, e + 1 / 3), a = 255 * En(i, s, e), u = 255 * En(i, s, e - 1 / 3);
      return new Z(o, a, u);
    } else if (this.space === "cmyk") {
      const { c: e, m: n, y: r, k: s } = this, i = 255 * (1 - Math.min(1, e * (1 - s) + s)), o = 255 * (1 - Math.min(1, n * (1 - s) + s)), a = 255 * (1 - Math.min(1, r * (1 - s) + s));
      return new Z(i, o, a);
    } else return this;
  }
  toArray() {
    const { _a: e, _b: n, _c: r, _d: s, space: i } = this;
    return [
      e,
      n,
      r,
      s,
      i
    ];
  }
  toHex() {
    const [e, n, r] = this._clamped().map(Ja);
    return `#${e}${n}${r}`;
  }
  toRgb() {
    const [e, n, r] = this._clamped();
    return `rgb(${e},${n},${r})`;
  }
  toString() {
    return this.toHex();
  }
  xyz() {
    const { _a: e, _b: n, _c: r } = this.rgb(), [s, i, o] = [
      e,
      n,
      r
    ].map((y) => y / 255), a = s > 0.04045 ? Math.pow((s + 0.055) / 1.055, 2.4) : s / 12.92, u = i > 0.04045 ? Math.pow((i + 0.055) / 1.055, 2.4) : i / 12.92, d = o > 0.04045 ? Math.pow((o + 0.055) / 1.055, 2.4) : o / 12.92, f = (a * 0.4124 + u * 0.3576 + d * 0.1805) / 0.95047, c = (a * 0.2126 + u * 0.7152 + d * 0.0722) / 1, h = (a * 0.0193 + u * 0.1192 + d * 0.9505) / 1.08883, l = f > 8856e-6 ? Math.pow(f, 1 / 3) : 7.787 * f + 16 / 116, b = c > 8856e-6 ? Math.pow(c, 1 / 3) : 7.787 * c + 16 / 116, m = h > 8856e-6 ? Math.pow(h, 1 / 3) : 7.787 * h + 16 / 116;
    return new Z(l, b, m, "xyz");
  }
  _clamped() {
    const { _a: e, _b: n, _c: r } = this.rgb(), { max: s, min: i, round: o } = Math, a = (u) => s(0, i(o(u), 255));
    return [
      e,
      n,
      r
    ].map(a);
  }
}, Q = class Ks {
  constructor(...e) {
    this.init(...e);
  }
  clone() {
    return new Ks(this);
  }
  init(e, n) {
    const r = {
      x: 0,
      y: 0
    }, s = Array.isArray(e) ? {
      x: e[0],
      y: e[1]
    } : typeof e == "object" ? {
      x: e.x,
      y: e.y
    } : {
      x: e,
      y: n
    };
    return this.x = s.x == null ? r.x : s.x, this.y = s.y == null ? r.y : s.y, this;
  }
  toArray() {
    return [this.x, this.y];
  }
  transform(e) {
    return this.clone().transformO(e);
  }
  transformO(e) {
    z.isMatrixLike(e) || (e = new z(e));
    const { x: n, y: r } = this;
    return this.x = e.a * n + e.c * r + e.e, this.y = e.b * n + e.d * r + e.f, this;
  }
};
function ec(t, e) {
  return new Q(t, e).transformO(this.screenCTM().inverseO());
}
function ae(t, e, n) {
  return Math.abs(e - t) < 1e-6;
}
var z = class J {
  constructor(...e) {
    this.init(...e);
  }
  static formatTransforms(e) {
    const n = e.flip === "both" || e.flip === !0, r = e.flip && (n || e.flip === "x") ? -1 : 1, s = e.flip && (n || e.flip === "y") ? -1 : 1, i = e.skew && e.skew.length ? e.skew[0] : isFinite(e.skew) ? e.skew : isFinite(e.skewX) ? e.skewX : 0, o = e.skew && e.skew.length ? e.skew[1] : isFinite(e.skew) ? e.skew : isFinite(e.skewY) ? e.skewY : 0, a = e.scale && e.scale.length ? e.scale[0] * r : isFinite(e.scale) ? e.scale * r : isFinite(e.scaleX) ? e.scaleX * r : r, u = e.scale && e.scale.length ? e.scale[1] * s : isFinite(e.scale) ? e.scale * s : isFinite(e.scaleY) ? e.scaleY * s : s, d = e.shear || 0, f = e.rotate || e.theta || 0, c = new Q(e.origin || e.around || e.ox || e.originX, e.oy || e.originY), h = c.x, l = c.y, b = new Q(e.position ?? e.px ?? e.positionX ?? NaN, e.py ?? e.positionY ?? NaN), m = b.x, y = b.y, x = new Q(e.translate || e.tx || e.translateX, e.ty || e.translateY), v = x.x, S = x.y, O = new Q(e.relative || e.rx || e.relativeX, e.ry || e.relativeY);
    return {
      scaleX: a,
      scaleY: u,
      skewX: i,
      skewY: o,
      shear: d,
      theta: f,
      rx: O.x,
      ry: O.y,
      tx: v,
      ty: S,
      ox: h,
      oy: l,
      px: m,
      py: y
    };
  }
  static fromArray(e) {
    return {
      a: e[0],
      b: e[1],
      c: e[2],
      d: e[3],
      e: e[4],
      f: e[5]
    };
  }
  static isMatrixLike(e) {
    return e.a != null || e.b != null || e.c != null || e.d != null || e.e != null || e.f != null;
  }
  static matrixMultiply(e, n, r) {
    const s = e.a * n.a + e.c * n.b, i = e.b * n.a + e.d * n.b, o = e.a * n.c + e.c * n.d, a = e.b * n.c + e.d * n.d, u = e.e + e.a * n.e + e.c * n.f, d = e.f + e.b * n.e + e.d * n.f;
    return r.a = s, r.b = i, r.c = o, r.d = a, r.e = u, r.f = d, r;
  }
  around(e, n, r) {
    return this.clone().aroundO(e, n, r);
  }
  aroundO(e, n, r) {
    const s = e || 0, i = n || 0;
    return this.translateO(-s, -i).lmultiplyO(r).translateO(s, i);
  }
  clone() {
    return new J(this);
  }
  decompose(e = 0, n = 0) {
    const r = this.a, s = this.b, i = this.c, o = this.d, a = this.e, u = this.f, d = r * o - s * i, f = d > 0 ? 1 : -1, c = f * Math.sqrt(r * r + s * s), h = Math.atan2(f * s, f * r), l = 180 / Math.PI * h, b = (r * i + s * o) / d;
    return {
      scaleX: c,
      scaleY: i * c / (b * r - s) || o * c / (b * s + r),
      shear: b,
      rotate: l,
      translateX: a - e + e * r + n * i,
      translateY: u - n + e * s + n * o,
      originX: e,
      originY: n,
      a: this.a,
      b: this.b,
      c: this.c,
      d: this.d,
      e: this.e,
      f: this.f
    };
  }
  equals(e) {
    if (e === this) return !0;
    const n = new J(e);
    return ae(this.a, n.a) && ae(this.b, n.b) && ae(this.c, n.c) && ae(this.d, n.d) && ae(this.e, n.e) && ae(this.f, n.f);
  }
  flip(e, n) {
    return this.clone().flipO(e, n);
  }
  flipO(e, n) {
    return e === "x" ? this.scaleO(-1, 1, n, 0) : e === "y" ? this.scaleO(1, -1, 0, n) : this.scaleO(-1, -1, e, n || e);
  }
  init(e) {
    const n = J.fromArray([
      1,
      0,
      0,
      1,
      0,
      0
    ]);
    return e = e instanceof Nt ? e.matrixify() : typeof e == "string" ? J.fromArray(e.split(Dt).map(parseFloat)) : Array.isArray(e) ? J.fromArray(e) : typeof e == "object" && J.isMatrixLike(e) ? e : typeof e == "object" ? new J().transform(e) : arguments.length === 6 ? J.fromArray([].slice.call(arguments)) : n, this.a = e.a != null ? e.a : n.a, this.b = e.b != null ? e.b : n.b, this.c = e.c != null ? e.c : n.c, this.d = e.d != null ? e.d : n.d, this.e = e.e != null ? e.e : n.e, this.f = e.f != null ? e.f : n.f, this;
  }
  inverse() {
    return this.clone().inverseO();
  }
  inverseO() {
    const e = this.a, n = this.b, r = this.c, s = this.d, i = this.e, o = this.f, a = e * s - n * r;
    if (!a) throw new Error("Cannot invert " + this);
    const u = s / a, d = -n / a, f = -r / a, c = e / a, h = -(u * i + f * o), l = -(d * i + c * o);
    return this.a = u, this.b = d, this.c = f, this.d = c, this.e = h, this.f = l, this;
  }
  lmultiply(e) {
    return this.clone().lmultiplyO(e);
  }
  lmultiplyO(e) {
    const n = this, r = e instanceof J ? e : new J(e);
    return J.matrixMultiply(r, n, this);
  }
  multiply(e) {
    return this.clone().multiplyO(e);
  }
  multiplyO(e) {
    const n = this, r = e instanceof J ? e : new J(e);
    return J.matrixMultiply(n, r, this);
  }
  rotate(e, n, r) {
    return this.clone().rotateO(e, n, r);
  }
  rotateO(e, n = 0, r = 0) {
    e = Tn(e);
    const s = Math.cos(e), i = Math.sin(e), { a: o, b: a, c: u, d, e: f, f: c } = this;
    return this.a = o * s - a * i, this.b = a * s + o * i, this.c = u * s - d * i, this.d = d * s + u * i, this.e = f * s - c * i + r * i - n * s + n, this.f = c * s + f * i - n * i - r * s + r, this;
  }
  scale() {
    return this.clone().scaleO(...arguments);
  }
  scaleO(e, n = e, r = 0, s = 0) {
    arguments.length === 3 && (s = r, r = n, n = e);
    const { a: i, b: o, c: a, d: u, e: d, f } = this;
    return this.a = i * e, this.b = o * n, this.c = a * e, this.d = u * n, this.e = d * e - r * e + r, this.f = f * n - s * n + s, this;
  }
  shear(e, n, r) {
    return this.clone().shearO(e, n, r);
  }
  shearO(e, n = 0, r = 0) {
    const { a: s, b: i, c: o, d: a, e: u, f: d } = this;
    return this.a = s + i * e, this.c = o + a * e, this.e = u + d * e - r * e, this;
  }
  skew() {
    return this.clone().skewO(...arguments);
  }
  skewO(e, n = e, r = 0, s = 0) {
    arguments.length === 3 && (s = r, r = n, n = e), e = Tn(e), n = Tn(n);
    const i = Math.tan(e), o = Math.tan(n), { a, b: u, c: d, d: f, e: c, f: h } = this;
    return this.a = a + u * i, this.b = u + a * o, this.c = d + f * i, this.d = f + d * o, this.e = c + h * i - s * i, this.f = h + c * o - r * o, this;
  }
  skewX(e, n, r) {
    return this.skew(e, 0, n, r);
  }
  skewY(e, n, r) {
    return this.skew(0, e, n, r);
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
  transform(e) {
    if (J.isMatrixLike(e)) return new J(e).multiplyO(this);
    const n = J.formatTransforms(e), r = this, { x: s, y: i } = new Q(n.ox, n.oy).transform(r), o = new J().translateO(n.rx, n.ry).lmultiplyO(r).translateO(-s, -i).scaleO(n.scaleX, n.scaleY).skewO(n.skewX, n.skewY).shearO(n.shear).rotateO(n.theta).translateO(s, i);
    if (isFinite(n.px) || isFinite(n.py)) {
      const a = new Q(s, i).transform(o), u = isFinite(n.px) ? n.px - a.x : 0, d = isFinite(n.py) ? n.py - a.y : 0;
      o.translateO(u, d);
    }
    return o.translateO(n.tx, n.ty), o;
  }
  translate(e, n) {
    return this.clone().translateO(e, n);
  }
  translateO(e, n) {
    return this.e += e || 0, this.f += n || 0, this;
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
function nc() {
  return new z(this.node.getCTM());
}
function rc() {
  try {
    if (typeof this.isRoot == "function" && !this.isRoot()) {
      const t = this.rect(1, 1), e = t.node.getScreenCTM();
      return t.remove(), new z(e);
    }
    return new z(this.node.getScreenCTM());
  } catch {
    return console.warn(`Cannot get CTM from SVG node ${this.node.nodeName}. Is the element rendered?`), new z();
  }
}
F(z, "Matrix");
function Lt() {
  if (!Lt.nodes || Lt.nodes.svg.node.ownerDocument !== B.document) {
    const t = at().size(2, 0);
    t.node.style.cssText = [
      "opacity: 0",
      "position: absolute",
      "left: -100%",
      "top: -100%",
      "overflow: hidden"
    ].join(";"), t.attr("focusable", "false"), t.attr("aria-hidden", "true"), Lt.nodes = {
      svg: t,
      path: t.path().node
    };
  }
  return Lt.nodes.svg.node.parentNode || Lt.nodes.svg.addTo(B.document.body || B.document.documentElement), Lt.nodes;
}
function Zs(t) {
  return !t.width && !t.height && !t.x && !t.y;
}
function sc(t) {
  return t === B.document || (B.document.documentElement.contains || function(e) {
    for (; e.parentNode; ) e = e.parentNode;
    return e === B.document;
  }).call(B.document.documentElement, t);
}
var lt = class nn {
  constructor(...e) {
    this.init(...e);
  }
  addOffset() {
    return this.x += B.window.pageXOffset, this.y += B.window.pageYOffset, new nn(this);
  }
  init(e) {
    return e = typeof e == "string" ? e.split(Dt).map(parseFloat) : Array.isArray(e) ? e : typeof e == "object" ? [
      e.left != null ? e.left : e.x,
      e.top != null ? e.top : e.y,
      e.width,
      e.height
    ] : arguments.length === 4 ? [].slice.call(arguments) : [
      0,
      0,
      0,
      0
    ], this.x = e[0] || 0, this.y = e[1] || 0, this.width = this.w = e[2] || 0, this.height = this.h = e[3] || 0, this.x2 = this.x + this.w, this.y2 = this.y + this.h, this.cx = this.x + this.w / 2, this.cy = this.y + this.h / 2, this;
  }
  isNulled() {
    return Zs(this);
  }
  merge(e) {
    const n = Math.min(this.x, e.x), r = Math.min(this.y, e.y), s = Math.max(this.x + this.width, e.x + e.width) - n, i = Math.max(this.y + this.height, e.y + e.height) - r;
    return new nn(n, r, s, i);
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
  transform(e) {
    e instanceof z || (e = new z(e));
    let n = 1 / 0, r = -1 / 0, s = 1 / 0, i = -1 / 0;
    return [
      new Q(this.x, this.y),
      new Q(this.x2, this.y),
      new Q(this.x, this.y2),
      new Q(this.x2, this.y2)
    ].forEach(function(o) {
      o = o.transform(e), n = Math.min(n, o.x), r = Math.max(r, o.x), s = Math.min(s, o.y), i = Math.max(i, o.y);
    }), new nn(n, s, r - n, i - s);
  }
};
function Js(t, e, n) {
  let r;
  try {
    if (r = e(t.node), Zs(r) && !sc(t.node)) throw new Error("Element not in the dom");
  } catch {
    r = n(t);
  }
  return r;
}
function ic() {
  const n = Js(this, (r) => r.getBBox(), (r) => {
    try {
      const s = r.clone().addTo(Lt().svg).show(), i = s.node.getBBox();
      return s.remove(), i;
    } catch (s) {
      throw new Error(`Getting bbox of element "${r.node.nodeName}" is not possible: ${s.toString()}`);
    }
  });
  return new lt(n);
}
function oc(t) {
  const r = Js(this, (i) => i.getBoundingClientRect(), (i) => {
    throw new Error(`Getting rbox of element "${i.node.nodeName}" is not possible`);
  }), s = new lt(r);
  return t ? s.transform(t.screenCTM().inverseO()) : s.addOffset();
}
function ac(t, e) {
  const n = this.bbox();
  return t > n.x && e > n.y && t < n.x + n.width && e < n.y + n.height;
}
N({ viewbox: {
  viewbox(t, e, n, r) {
    return t == null ? new lt(this.attr("viewBox")) : this.attr("viewBox", new lt(t, e, n, r));
  },
  zoom(t, e) {
    let { width: n, height: r } = this.attr(["width", "height"]);
    if ((!n && !r || typeof n == "string" || typeof r == "string") && (n = this.node.clientWidth, r = this.node.clientHeight), !n || !r) throw new Error("Impossible to get absolute width and height. Please provide an absolute width and height attribute on the zooming element");
    const s = this.viewbox(), i = n / s.width, o = r / s.height, a = Math.min(i, o);
    if (t == null) return a;
    let u = a / t;
    u === 1 / 0 && (u = Number.MAX_SAFE_INTEGER / 100), e = e || new Q(n / 2 / i + s.x, r / 2 / o + s.y);
    const d = new lt(s).transform(new z({
      scale: u,
      origin: e
    }));
    return this.viewbox(d);
  }
} });
F(lt, "Box");
var Rt = class extends Array {
  constructor(t = [], ...e) {
    if (super(t, ...e), typeof t == "number") return this;
    this.length = 0, this.push(...t);
  }
};
R([Rt], {
  each(t, ...e) {
    return typeof t == "function" ? this.map((n, r, s) => t.call(n, n, r, s)) : this.map((n) => n[t](...e));
  },
  toArray() {
    return Array.prototype.concat.apply([], this);
  }
});
const Qr = [
  "toArray",
  "constructor",
  "each"
];
Rt.extend = function(t) {
  t = t.reduce((e, n) => ((0, te.default)(Qr).call(Qr, n) || n[0] === "_" || (n in Array.prototype && (e["$" + n] = Array.prototype[n]), e[n] = function(...r) {
    return this.each(n, ...r);
  }), e), {}), R([Rt], t);
};
function Gn(t) {
  let e = (t + "").trim();
  const n = e.match(/^url\((.*)\)$/i);
  if (n) {
    e = n[1].trim();
    const s = e[0];
    if (s === '"' || s === "'") {
      if (e[e.length - 1] !== s) return null;
      e = e.slice(1, -1);
    }
  }
  const r = e.match(Ca);
  return r ? r[1].slice(1) : null;
}
function Qs(t, e) {
  const n = `#${B.window.CSS.escape(e)}`;
  return t.nodeType === 1 && t.matches(n) ? t : t.querySelector(n);
}
function cc(t, e) {
  const n = Gn(e);
  return n ? Qs(t.getRootNode(), n) : null;
}
function Ye(t, e, n = `[${e}]`) {
  const r = t.getAttribute("id"), s = t.getRootNode();
  if (!r || Qs(s, r) !== t) return new Rt();
  const i = [];
  s.nodeType === 1 && s.matches(n) && Gn(s.getAttribute(e)) === r && i.push(ot(s));
  for (const o of s.querySelectorAll(n)) Gn(o.getAttribute(e)) === r && i.push(ot(o));
  return new Rt(i);
}
function uc(t, e) {
  return new Rt(_r((e || B.document).querySelectorAll(t), function(n) {
    return ot(n);
  }));
}
function hc(t) {
  return uc(t, this.node);
}
function lc(t) {
  return ot(this.node.querySelector(t));
}
let dc = 0;
const Hn = /* @__PURE__ */ new WeakMap(), Un = /* @__PURE__ */ new WeakMap(), Wn = () => /* @__PURE__ */ Object.create(null);
function Or(t) {
  const e = t.getEventHolder();
  let n = Hn.get(e);
  return n || (n = Wn(), Hn.set(e, n)), n;
}
function Ar(t) {
  return t.getEventTarget();
}
function fc(t) {
  Hn.delete(t.getEventHolder());
}
function Xn(t, e, n, r, s) {
  const i = n.bind(r || t), o = s || !1, a = at(t), u = Or(a), d = Ar(a);
  e = Array.isArray(e) ? e : e.split(Dt);
  let f = Un.get(n);
  f || (f = ++dc, Un.set(n, f)), e.forEach(function(c) {
    const h = c.split(".")[0], l = c.split(".")[1] || "*";
    u[h] = u[h] || Wn(), u[h][l] = u[h][l] || Wn(), u[h][l][f] = u[h][l][f] || [], u[h][l][f].push({
      listener: i,
      options: o
    }), d.addEventListener(h, i, o);
  });
}
function he(t, e, n, r) {
  const s = at(t), i = Or(s), o = Ar(s);
  typeof n == "function" && (n = Un.get(n), !n) || (e = Array.isArray(e) ? e : (e || "").split(Dt), e.forEach(function(a) {
    const u = a && a.split(".")[0], d = a && a.split(".")[1];
    let f, c;
    if (n) {
      if (i[u] && i[u][d || "*"]) {
        const h = i[u][d || "*"][n];
        if (!h) return;
        h.forEach(function(l) {
          o.removeEventListener(u, l.listener, l.options ?? r ?? !1);
        }), delete i[u][d || "*"][n];
      }
    } else if (u && d) {
      if (i[u] && i[u][d]) {
        for (c in i[u][d]) he(o, [u, d].join("."), c);
        delete i[u][d];
      }
    } else if (d)
      for (a in i) for (f in i[a]) d === f && he(o, [a, d].join("."));
    else if (u) {
      if (i[u]) {
        for (f in i[u]) he(o, [u, f].join("."));
        delete i[u];
      }
    } else {
      for (a in i) he(o, a);
      fc(s);
    }
  }));
}
function pc(t, e, n, r) {
  const s = Ar(t);
  return e instanceof B.window.Event || (e = new B.window.CustomEvent(e, {
    detail: n,
    cancelable: !0,
    ...r
  })), s.dispatchEvent(e), e;
}
var Ge = class extends kr {
  addEventListener() {
  }
  dispatch(t, e, n) {
    return pc(this, t, e, n);
  }
  dispatchEvent(t) {
    const e = Or(this)[t.type];
    if (!e) return !0;
    for (const n in e) for (const r in e[n]) e[n][r].forEach(function(s) {
      s.listener(t);
    });
    return !t.defaultPrevented;
  }
  fire(t, e, n) {
    return this.dispatch(t, e, n), this;
  }
  getEventHolder() {
    return this;
  }
  getEventTarget() {
    return this;
  }
  off(t, e, n) {
    return he(this, t, e, n), this;
  }
  on(t, e, n, r) {
    return Xn(this, t, e, n, r), this;
  }
  removeEventListener() {
  }
};
F(Ge, "EventTarget");
function ts() {
}
const Ae = {
  duration: 400,
  ease: ">",
  delay: 0
}, mc = {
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
var pe = class extends Array {
  constructor(...t) {
    super(...t), this.init(...t);
  }
  clone() {
    return new this.constructor(this);
  }
  init(t) {
    return typeof t == "number" ? this : (this.length = 0, this.push(...this.parse(t)), this);
  }
  parse(t = []) {
    return t instanceof Array ? t : t.trim().split(Dt).map(parseFloat);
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
    const t = [];
    return t.push(...this), t;
  }
}, Y = class kt {
  constructor(...e) {
    this.init(...e);
  }
  convert(e) {
    return new kt(this.value, e);
  }
  divide(e) {
    return e = new kt(e), new kt(this / e, this.unit || e.unit);
  }
  init(e, n) {
    return n = Array.isArray(e) ? e[1] : n, e = Array.isArray(e) ? e[0] : e, this.value = 0, this.unit = n || "", typeof e == "number" ? this.value = isNaN(e) ? 0 : isFinite(e) ? e : e < 0 ? -34e37 : 34e37 : typeof e == "string" ? (n = e.match(Vs), n && (this.value = parseFloat(n[1]), n[5] === "%" ? this.value /= 100 : n[5] === "s" && (this.value *= 1e3), this.unit = n[5])) : e instanceof kt && (this.value = e.valueOf(), this.unit = e.unit), this;
  }
  minus(e) {
    return e = new kt(e), new kt(this - e, this.unit || e.unit);
  }
  plus(e) {
    return e = new kt(e), new kt(this + e, this.unit || e.unit);
  }
  times(e) {
    return e = new kt(e), new kt(this * e, this.unit || e.unit);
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
const gc = /* @__PURE__ */ new Set([
  "fill",
  "stroke",
  "color",
  "bgcolor",
  "stop-color",
  "flood-color",
  "lighting-color"
]), ti = [];
function yc(t) {
  ti.push(t);
}
function bc(t, e, n) {
  if (t == null) {
    t = {}, e = this.node.attributes;
    for (const r of e) t[r.nodeName] = Jr.test(r.nodeValue) ? parseFloat(r.nodeValue) : r.nodeValue;
    return t;
  } else {
    if (t instanceof Array) return t.reduce((r, s) => (r[s] = this.attr(s), r), {});
    if (typeof t == "object" && t.constructor === Object) for (e in t) this.attr(e, t[e]);
    else if (e === null) this.node.removeAttribute(t);
    else {
      if (e == null)
        return e = this.node.getAttribute(t), e == null ? mc[t] : Jr.test(e) ? parseFloat(e) : e;
      e = ti.reduce((r, s) => s(t, r, this), e), typeof e == "number" ? e = new Y(e) : gc.has(t) && It.isColor(e) ? e = new It(e) : e.constructor === Array && (e = new pe(e)), t === "leading" ? this.leading && this.leading(e) : typeof n == "string" ? this.node.setAttributeNS(n, t, e.toString()) : this.node.setAttribute(t, e.toString()), this.rebuild && (t === "font-size" || t === "x") && this.rebuild();
    }
  }
  return this;
}
var me = class ei extends Ge {
  constructor(e, n) {
    super(), this.node = e, this.type = e.nodeName, n && e !== n && this.attr(n);
  }
  add(e, n) {
    return e = at(e), e.removeNamespace && this.node instanceof B.window.SVGElement && e.removeNamespace(), n == null ? this.node.appendChild(e.node) : e.node !== this.node.childNodes[n] && this.node.insertBefore(e.node, this.node.childNodes[n]), this;
  }
  addTo(e, n) {
    return at(e).put(this, n);
  }
  children() {
    return new Rt(_r(this.node.children, function(e) {
      return ot(e);
    }));
  }
  clear() {
    for (; this.node.hasChildNodes(); ) this.node.removeChild(this.node.lastChild);
    return this;
  }
  clone(e = !0, n = !0) {
    this.writeDataToDom();
    let r = this.node.cloneNode(e);
    return n && (r = Xs(r)), new this.constructor(r);
  }
  each(e, n) {
    const r = this.children();
    let s, i;
    for (s = 0, i = r.length; s < i; s++)
      e.apply(r[s], [s, r]), n && r[s].each(e, n);
    return this;
  }
  element(e, n) {
    return this.put(new ei(Pe(e), n));
  }
  first() {
    return ot(this.node.firstChild);
  }
  get(e) {
    return ot(this.node.childNodes[e]);
  }
  getEventHolder() {
    return this.node;
  }
  getEventTarget() {
    return this.node;
  }
  has(e) {
    return this.index(e) >= 0;
  }
  html(e, n) {
    return this.xml(e, n, ga);
  }
  id(e) {
    return typeof e > "u" && !this.node.id && (this.node.id = Ws(this.type)), this.attr("id", e);
  }
  index(e) {
    return [].slice.call(this.node.childNodes).indexOf(e.node);
  }
  last() {
    return ot(this.node.lastChild);
  }
  matches(e) {
    const n = this.node, r = n.matches || n.matchesSelector || n.msMatchesSelector || n.mozMatchesSelector || n.webkitMatchesSelector || n.oMatchesSelector || null;
    return r && r.call(n, e);
  }
  parent(e) {
    let n = this;
    if (!n.node.parentNode) return null;
    if (n = ot(n.node.parentNode), !e) return n;
    do
      if (typeof e == "string" ? n.matches(e) : n instanceof e) return n;
    while (n = ot(n.node.parentNode));
    return n;
  }
  put(e, n) {
    return e = at(e), this.add(e, n), e;
  }
  putIn(e, n) {
    return at(e).add(this, n);
  }
  remove() {
    return this.parent() && this.parent().removeElement(this), this;
  }
  removeElement(e) {
    return this.node.removeChild(e.node), this;
  }
  replace(e) {
    return e = at(e), this.node.parentNode && this.node.parentNode.replaceChild(e.node, this.node), e;
  }
  round(e = 2, n = null) {
    const r = 10 ** e, s = this.attr(n);
    for (const i in s) typeof s[i] == "number" && (s[i] = Math.round(s[i] * r) / r);
    return this.attr(s), this;
  }
  svg(e, n) {
    return this.xml(e, n, vr);
  }
  toString() {
    return this.id();
  }
  words(e) {
    return this.node.textContent = e, this;
  }
  wrap(e) {
    const n = this.parent();
    if (!n) return this.addTo(e);
    const r = n.index(this);
    return n.put(e, r).put(this);
  }
  writeDataToDom() {
    return this.each(function() {
      this.writeDataToDom();
    }), this;
  }
  xml(e, n, r) {
    if (typeof e == "boolean" && (r = n, n = e, e = null), e == null || typeof e == "function") {
      n = n ?? !0, this.writeDataToDom();
      let a = this;
      if (e != null) {
        if (a = ot(a.node.cloneNode(!0)), n) {
          const u = e(a);
          if (a = u || a, u === !1) return "";
        }
        a.each(function() {
          const u = e(this), d = u || this;
          u === !1 ? this.remove() : u && this !== d && this.replace(d);
        }, !0);
      }
      return n ? a.node.outerHTML : a.node.innerHTML;
    }
    n = n ?? !1;
    const s = Pe("wrapper", r), i = B.document.createDocumentFragment();
    s.innerHTML = e;
    for (let a = s.children.length; a--; ) i.appendChild(s.firstElementChild);
    const o = this.parent();
    return n ? this.replace(i) && o : this.add(i);
  }
};
R(me, {
  attr: bc,
  find: hc,
  findOne: lc
});
F(me, "Dom");
var Nt = class extends me {
  constructor(t, e) {
    super(t, e), this.dom = {}, this.node.instance = this, (t.hasAttribute("data-svgjs") || t.hasAttribute("svgjs:data")) && this.setData(JSON.parse(t.getAttribute("data-svgjs")) ?? JSON.parse(t.getAttribute("svgjs:data")) ?? {});
  }
  center(t, e) {
    return this.cx(t).cy(e);
  }
  cx(t) {
    return t == null ? this.x() + this.width() / 2 : this.x(t - this.width() / 2);
  }
  cy(t) {
    return t == null ? this.y() + this.height() / 2 : this.y(t - this.height() / 2);
  }
  defs() {
    const t = this.root();
    return t && t.defs();
  }
  dmove(t, e) {
    return this.dx(t).dy(e);
  }
  dx(t = 0) {
    return this.x(new Y(t).plus(this.x()));
  }
  dy(t = 0) {
    return this.y(new Y(t).plus(this.y()));
  }
  getEventHolder() {
    return this;
  }
  height(t) {
    return this.attr("height", t);
  }
  move(t, e) {
    return this.x(t).y(e);
  }
  parents(t = this.root()) {
    const e = typeof t == "string", n = this.root(), r = n && n.node;
    e || (t = t && at(t).node);
    const s = new Rt();
    let i = this;
    for (; (i = i.parent()) && i.node !== B.document && i.node.nodeName !== "#document-fragment" && (s.push(i), !(!e && i.node === t || e && i.matches(t))); )
      if (r && i.node === r) return null;
    return s;
  }
  reference(t) {
    if (t = this.attr(t), !t) return null;
    const e = cc(this.node, t);
    return e ? at(e) : null;
  }
  root() {
    const t = this.parent(ba($r));
    return t && t.root();
  }
  setData(t) {
    return this.dom = t, this;
  }
  size(t, e) {
    const n = se(this, t, e);
    return this.width(new Y(n.width)).height(new Y(n.height));
  }
  width(t) {
    return this.attr("width", t);
  }
  writeDataToDom(t) {
    return ma(this, this.dom, t), super.writeDataToDom();
  }
  x(t) {
    return this.attr("x", t);
  }
  y(t) {
    return this.attr("y", t);
  }
};
R(Nt, {
  bbox: ic,
  rbox: oc,
  inside: ac,
  point: ec,
  ctm: nc,
  screenCTM: rc
});
F(Nt, "Element");
const $e = {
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
  prefix: function(t, e) {
    return e === "color" ? t : t + "-" + e;
  }
};
["fill", "stroke"].forEach(function(t) {
  const e = {};
  let n;
  e[t] = function(r) {
    if (typeof r > "u") return this.attr(t);
    if (typeof r == "string" || r instanceof It || It.isRgb(r) || r instanceof Nt) this.attr(t, r);
    else for (n = $e[t].length - 1; n >= 0; n--) r[$e[t][n]] != null && this.attr($e.prefix(t, $e[t][n]), r[$e[t][n]]);
    return this;
  }, N(["Element", "Runner"], e);
});
N(["Element", "Runner"], {
  matrix: function(t, e, n, r, s, i) {
    return t == null ? new z(this) : this.attr("transform", new z(t, e, n, r, s, i));
  },
  rotate: function(t, e, n) {
    return this.transform({
      rotate: t,
      ox: e,
      oy: n
    }, !0);
  },
  skew: function(t, e, n, r) {
    return arguments.length === 1 || arguments.length === 3 ? this.transform({
      skew: t,
      ox: e,
      oy: n
    }, !0) : this.transform({
      skew: [t, e],
      ox: n,
      oy: r
    }, !0);
  },
  shear: function(t, e, n) {
    return this.transform({
      shear: t,
      ox: e,
      oy: n
    }, !0);
  },
  scale: function(t, e, n, r) {
    return arguments.length === 1 || arguments.length === 3 ? this.transform({
      scale: t,
      ox: e,
      oy: n
    }, !0) : this.transform({
      scale: [t, e],
      ox: n,
      oy: r
    }, !0);
  },
  translate: function(t, e) {
    return this.transform({ translate: [t, e] }, !0);
  },
  relative: function(t, e) {
    return this.transform({ relative: [t, e] }, !0);
  },
  flip: function(t = "both", e = "center") {
    return "xybothtrue".indexOf(t) === -1 && (e = t, t = "both"), this.transform({
      flip: t,
      origin: e
    }, !0);
  },
  opacity: function(t) {
    return this.attr("opacity", t);
  }
});
N("radius", { radius: function(t, e = t) {
  return (this._element || this).type === "radialGradient" ? this.attr("r", new Y(t)) : this.rx(t).ry(e);
} });
N("Path", {
  length: function() {
    return this.node.getTotalLength();
  },
  pointAt: function(t) {
    return new Q(this.node.getPointAtLength(t));
  }
});
N(["Element", "Runner"], { font: function(t, e) {
  if (typeof t == "object") {
    for (e in t) this.font(e, t[e]);
    return this;
  }
  return t === "leading" ? this.leading(e) : t === "anchor" ? this.attr("text-anchor", e) : t === "size" || t === "family" || t === "weight" || t === "stretch" || t === "variant" || t === "style" ? this.attr("font-" + t, e) : this.attr(t, e);
} });
N("Element", [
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
].reduce(function(t, e) {
  const n = function(r) {
    return r === null ? this.off(e) : this.on(e, r), this;
  };
  return t[e] = n, t;
}, {}));
function wc() {
  return this.attr("transform", null);
}
function xc() {
  return (this.attr("transform") || "").split(ja).slice(0, -1).map(function(t) {
    const e = t.trim().split("(");
    return [e[0].trim(), e[1].split(Dt).map(function(n) {
      return parseFloat(n);
    })];
  }).reverse().reduce(function(t, e) {
    return e[0] === "matrix" ? t.lmultiply(z.fromArray(e[1])) : t[e[0]].apply(t, e[1]);
  }, new z());
}
function _c(t, e) {
  if (this === t) return this;
  if (Yn(this.node)) return this.addTo(t, e);
  const n = this.screenCTM(), r = t.screenCTM().inverse();
  return this.addTo(t, e).untransform().transform(r.multiply(n)), this;
}
function vc(t) {
  return this.toParent(this.root(), t);
}
function kc(t, e) {
  if (t == null || typeof t == "string") {
    const r = new z(this).decompose();
    return t == null ? r : r[t];
  }
  z.isMatrixLike(t) || (t = {
    ...t,
    origin: Fn(t, this)
  });
  const n = new z(e === !0 ? this : e || !1).transform(t);
  return this.attr("transform", n);
}
N("Element", {
  untransform: wc,
  matrixify: xc,
  toParent: _c,
  toRoot: vc,
  transform: kc
});
var wt = class ni extends Nt {
  flatten() {
    return this.each(function() {
      if (this instanceof ni) return this.flatten().ungroup();
    }), this;
  }
  ungroup(e = this.parent(), n = e.index(this)) {
    return n = n === -1 ? e.children().length : n, this.each(function(r, s) {
      return s[s.length - r - 1].toParent(e, n);
    }), this.remove();
  }
};
F(wt, "Container");
var Tr = class extends wt {
  constructor(t, e = t) {
    super(V("defs", t), e);
  }
  flatten() {
    return this;
  }
  ungroup() {
    return this;
  }
};
F(Tr, "Defs");
var dt = class extends Nt {
};
F(dt, "Shape");
var $c = /* @__PURE__ */ we({
  cx: () => ii,
  cy: () => oi,
  height: () => ci,
  rx: () => Mr,
  ry: () => Ir,
  width: () => ai,
  x: () => ri,
  y: () => si
});
function Mr(t) {
  return this.attr("rx", t);
}
function Ir(t) {
  return this.attr("ry", t);
}
function ri(t) {
  return t == null ? this.cx() - this.rx() : this.cx(t + this.rx());
}
function si(t) {
  return t == null ? this.cy() - this.ry() : this.cy(t + this.ry());
}
function ii(t) {
  return this.attr("cx", t);
}
function oi(t) {
  return this.attr("cy", t);
}
function ai(t) {
  return t == null ? this.rx() * 2 : this.rx(new Y(t).divide(2));
}
function ci(t) {
  return t == null ? this.ry() * 2 : this.ry(new Y(t).divide(2));
}
var yn = class extends dt {
  constructor(t, e = t) {
    super(V("ellipse", t), e);
  }
  size(t, e) {
    const n = se(this, t, e);
    return this.rx(new Y(n.width).divide(2)).ry(new Y(n.height).divide(2));
  }
};
R(yn, $c);
N("Container", { ellipse: X(function(t = 0, e = t) {
  return this.put(new yn()).size(t, e).move(0, 0);
}) });
F(yn, "Ellipse");
var ui = class extends me {
  constructor(t = B.document.createDocumentFragment()) {
    super(t);
  }
  xml(t, e, n) {
    if (typeof t == "boolean" && (n = e, e = t, t = null), t == null || typeof t == "function") {
      const r = new me(Pe("wrapper", n));
      return r.add(this.node.cloneNode(!0)), r.xml(!1, n);
    }
    return super.xml(t, !1, n);
  }
};
F(ui, "Fragment");
var Sc = /* @__PURE__ */ we({
  from: () => hi,
  to: () => li
});
function hi(t, e) {
  return (this._element || this).type === "radialGradient" ? this.attr({
    fx: new Y(t),
    fy: new Y(e)
  }) : this.attr({
    x1: new Y(t),
    y1: new Y(e)
  });
}
function li(t, e) {
  return (this._element || this).type === "radialGradient" ? this.attr({
    cx: new Y(t),
    cy: new Y(e)
  }) : this.attr({
    x2: new Y(t),
    y2: new Y(e)
  });
}
var He = class extends wt {
  constructor(t, e) {
    super(V(t + "Gradient", typeof t == "string" ? null : t), e);
  }
  attr(t, e, n) {
    return t === "transform" && (t = "gradientTransform"), super.attr(t, e, n);
  }
  bbox() {
    return new lt();
  }
  targets() {
    return Ye(this.node, "fill");
  }
  toString() {
    return this.url();
  }
  update(t) {
    return this.clear(), typeof t == "function" && t.call(this, this), this;
  }
  url() {
    return "url(#" + this.id() + ")";
  }
};
R(He, Sc);
N({
  Container: { gradient(...t) {
    return this.defs().gradient(...t);
  } },
  Defs: { gradient: X(function(t, e) {
    return this.put(new He(t)).update(e);
  }) }
});
F(He, "Gradient");
var Ce = class extends wt {
  constructor(t, e = t) {
    super(V("pattern", t), e);
  }
  attr(t, e, n) {
    return t === "transform" && (t = "patternTransform"), super.attr(t, e, n);
  }
  bbox() {
    return new lt();
  }
  targets() {
    return Ye(this.node, "fill");
  }
  toString() {
    return this.url();
  }
  update(t) {
    return this.clear(), typeof t == "function" && t.call(this, this), this;
  }
  url() {
    return "url(#" + this.id() + ")";
  }
};
N({
  Container: { pattern(...t) {
    return this.defs().pattern(...t);
  } },
  Defs: { pattern: X(function(t, e, n) {
    return this.put(new Ce()).update(n).attr({
      x: 0,
      y: 0,
      width: t,
      height: e,
      patternUnits: "userSpaceOnUse"
    });
  }) }
});
F(Ce, "Pattern");
var bn = class extends dt {
  constructor(t, e = t) {
    super(V("image", t), e);
  }
  load(t, e) {
    if (!t) return this;
    const n = new B.window.Image();
    return Xn(n, "load", function(r) {
      const s = this.parent(Ce);
      this.width() === 0 && this.height() === 0 && this.size(n.width, n.height), s instanceof Ce && s.width() === 0 && s.height() === 0 && s.size(this.width(), this.height()), typeof e == "function" && e.call(this, r);
    }, this), Xn(n, "load error", function() {
      he(n);
    }), this.attr("href", n.src = t, Fe);
  }
};
yc(function(t, e, n) {
  return (t === "fill" || t === "stroke") && Ra.test(e) && (e = n.root().defs().image(e)), e instanceof bn && (e = n.root().defs().pattern(0, 0, (r) => {
    r.add(e);
  })), e;
});
N({ Container: { image: X(function(t, e) {
  return this.put(new bn()).size(0, 0).load(t, e);
}) } });
F(bn, "Image");
var Gt = class extends pe {
  bbox() {
    let t = -1 / 0, e = -1 / 0, n = 1 / 0, r = 1 / 0;
    return this.forEach(function(s) {
      t = Math.max(s[0], t), e = Math.max(s[1], e), n = Math.min(s[0], n), r = Math.min(s[1], r);
    }), new lt(n, r, t - n, e - r);
  }
  move(t, e) {
    const n = this.bbox();
    if (t -= n.x, e -= n.y, !isNaN(t) && !isNaN(e)) for (let r = this.length - 1; r >= 0; r--) this[r] = [this[r][0] + t, this[r][1] + e];
    return this;
  }
  parse(t = [0, 0]) {
    const e = [];
    t instanceof Array ? t = Array.prototype.concat.apply([], t) : t = t.trim().split(Dt).map(parseFloat), t.length % 2 !== 0 && t.pop();
    for (let n = 0, r = t.length; n < r; n = n + 2) e.push([t[n], t[n + 1]]);
    return e;
  }
  size(t, e) {
    let n;
    const r = this.bbox();
    for (n = this.length - 1; n >= 0; n--)
      r.width && (this[n][0] = (this[n][0] - r.x) * t / r.width + r.x), r.height && (this[n][1] = (this[n][1] - r.y) * e / r.height + r.y);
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
    const t = [];
    for (let e = 0, n = this.length; e < n; e++) t.push(this[e].join(","));
    return t.join(" ");
  }
  transform(t) {
    return this.clone().transformO(t);
  }
  transformO(t) {
    z.isMatrixLike(t) || (t = new z(t));
    for (let e = this.length; e--; ) {
      const [n, r] = this[e];
      this[e][0] = t.a * n + t.c * r + t.e, this[e][1] = t.b * n + t.d * r + t.f;
    }
    return this;
  }
}, Er = /* @__PURE__ */ we({
  MorphArray: () => Oc,
  height: () => Ic,
  width: () => Mc,
  x: () => Ac,
  y: () => Tc
});
const Oc = Gt;
function Ac(t) {
  return t == null ? this.bbox().x : this.move(t, this.bbox().y);
}
function Tc(t) {
  return t == null ? this.bbox().y : this.move(this.bbox().x, t);
}
function Mc(t) {
  const e = this.bbox();
  return t == null ? e.width : this.size(t, e.height);
}
function Ic(t) {
  const e = this.bbox();
  return t == null ? e.height : this.size(e.width, t);
}
var je = class extends dt {
  constructor(t, e = t) {
    super(V("line", t), e);
  }
  array() {
    return new Gt([[this.attr("x1"), this.attr("y1")], [this.attr("x2"), this.attr("y2")]]);
  }
  move(t, e) {
    return this.attr(this.array().move(t, e).toLine());
  }
  plot(t, e, n, r) {
    return t == null ? this.array() : (typeof e < "u" ? t = {
      x1: t,
      y1: e,
      x2: n,
      y2: r
    } : t = new Gt(t).toLine(), this.attr(t));
  }
  size(t, e) {
    const n = se(this, t, e);
    return this.attr(this.array().size(n.width, n.height).toLine());
  }
};
R(je, Er);
N({ Container: { line: X(function(...t) {
  return je.prototype.plot.apply(this.put(new je()), t[0] != null ? t : [
    0,
    0,
    0,
    0
  ]);
}) } });
F(je, "Line");
var an = class extends wt {
  constructor(t, e = t) {
    super(V("marker", t), e);
  }
  height(t) {
    return this.attr("markerHeight", t);
  }
  orient(t) {
    return this.attr("orient", t);
  }
  ref(t, e) {
    return this.attr("refX", t).attr("refY", e);
  }
  toString() {
    return "url(#" + this.id() + ")";
  }
  update(t) {
    return this.clear(), typeof t == "function" && t.call(this, this), this;
  }
  width(t) {
    return this.attr("markerWidth", t);
  }
};
N({
  Container: { marker(...t) {
    return this.defs().marker(...t);
  } },
  Defs: { marker: X(function(t, e, n) {
    return this.put(new an()).size(t, e).ref(t / 2, e / 2).viewbox(0, 0, t, e).attr("orient", "auto").update(n);
  }) },
  marker: { marker(t, e, n, r) {
    let s = ["marker"];
    return t !== "all" && s.push(t), s = s.join("-"), t = arguments[1] instanceof an ? arguments[1] : this.defs().marker(e, n, r), this.attr(s, t);
  } }
});
F(an, "Marker");
function le(t, e) {
  return function(n) {
    return n == null ? this[t] : (this[t] = n, e && e.call(this), this);
  };
}
const Ec = {
  "-": function(t) {
    return t;
  },
  "<>": function(t) {
    return -Math.cos(t * Math.PI) / 2 + 0.5;
  },
  ">": function(t) {
    return Math.sin(t * Math.PI / 2);
  },
  "<": function(t) {
    return -Math.cos(t * Math.PI / 2) + 1;
  },
  bezier: function(t, e, n, r) {
    return function(s) {
      return s < 0 ? t > 0 ? e / t * s : n > 0 ? r / n * s : 0 : s > 1 ? n < 1 ? (1 - r) / (1 - n) * s + (r - n) / (1 - n) : t < 1 ? (1 - e) / (1 - t) * s + (e - t) / (1 - t) : 1 : 3 * s * (1 - s) ** 2 * e + 3 * s ** 2 * (1 - s) * r + s ** 3;
    };
  },
  steps: function(t, e = "end") {
    e = e.split("-").reverse()[0];
    let n = t;
    return e === "none" ? --n : e === "both" && ++n, (r, s = !1) => {
      let i = Math.floor(r * t);
      const o = r * i % 1 === 0;
      return (e === "start" || e === "both") && ++i, s && o && --i, r >= 0 && i < 0 && (i = 0), r <= 1 && i > n && (i = n), i / n;
    };
  }
};
var Nr = class {
  done() {
    return !1;
  }
}, Vn = class extends Nr {
  constructor(t = Ae.ease) {
    super(), this.ease = Ec[t] || t;
  }
  step(t, e, n) {
    return typeof t != "number" ? n < 1 ? t : e : t + (e - t) * this.ease(n);
  }
}, cn = class extends Nr {
  constructor(t) {
    super(), this.stepper = t;
  }
  done(t) {
    return t.done;
  }
  step(t, e, n, r) {
    return this.stepper(t, e, n, r);
  }
};
function es() {
  const t = (this._duration || 500) / 1e3, e = this._overshoot || 0, n = 1e-10, r = Math.PI, s = Math.log(e / 100 + n), i = -s / Math.sqrt(r * r + s * s), o = 3.9 / (i * t);
  this.d = 2 * i * o, this.k = o * o;
}
var Nc = class extends cn {
  constructor(t = 500, e = 0) {
    super(), this.duration(t).overshoot(e);
  }
  step(t, e, n, r) {
    if (typeof t == "string") return t;
    if (r.done = n === 1 / 0, n === 1 / 0) return e;
    if (n === 0) return t;
    n > 100 && (n = 16), n /= 1e3;
    const s = r.velocity || 0, i = -this.d * s - this.k * (t - e), o = t + s * n + i * n * n / 2;
    return r.velocity = s + i * n, r.done = Math.abs(e - o) + Math.abs(s) < 2e-3, r.done ? e : o;
  }
};
R(Nc, {
  duration: le("_duration", es),
  overshoot: le("_overshoot", es)
});
var Pc = class extends cn {
  constructor(t = 0.1, e = 0.01, n = 0, r = 1e3) {
    super(), this.p(t).i(e).d(n).windup(r);
  }
  step(t, e, n, r) {
    if (typeof t == "string") return t;
    if (r.done = n === 1 / 0, n === 1 / 0) return e;
    if (n === 0) return t;
    const s = e - t;
    let i = (r.integral || 0) + s * n;
    const o = (s - (r.error || 0)) / n, a = this._windup;
    return a !== !1 && (i = Math.max(-a, Math.min(i, a))), r.error = s, r.integral = i, r.done = Math.abs(s) < 1e-3, r.done ? e : t + (this.P * s + this.I * i + this.D * o);
  }
};
R(Pc, {
  windup: le("_windup"),
  p: le("P"),
  i: le("I"),
  d: le("D")
});
const Cc = {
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
  M: function(t, e, n) {
    return e.x = n.x = t[0], e.y = n.y = t[1], [
      "M",
      e.x,
      e.y
    ];
  },
  L: function(t, e) {
    return e.x = t[0], e.y = t[1], [
      "L",
      t[0],
      t[1]
    ];
  },
  H: function(t, e) {
    return e.x = t[0], ["H", t[0]];
  },
  V: function(t, e) {
    return e.y = t[0], ["V", t[0]];
  },
  C: function(t, e) {
    return e.x = t[4], e.y = t[5], [
      "C",
      t[0],
      t[1],
      t[2],
      t[3],
      t[4],
      t[5]
    ];
  },
  S: function(t, e) {
    return e.x = t[2], e.y = t[3], [
      "S",
      t[0],
      t[1],
      t[2],
      t[3]
    ];
  },
  Q: function(t, e) {
    return e.x = t[2], e.y = t[3], [
      "Q",
      t[0],
      t[1],
      t[2],
      t[3]
    ];
  },
  T: function(t, e) {
    return e.x = t[0], e.y = t[1], [
      "T",
      t[0],
      t[1]
    ];
  },
  Z: function(t, e, n) {
    return e.x = n.x, e.y = n.y, ["Z"];
  },
  A: function(t, e) {
    return e.x = t[5], e.y = t[6], [
      "A",
      t[0],
      t[1],
      t[2],
      t[3],
      t[4],
      t[5],
      t[6]
    ];
  }
}, Nn = "mlhvqtcsaz".split("");
for (let t = 0, e = Nn.length; t < e; ++t) Kn[Nn[t]] = /* @__PURE__ */ function(n) {
  return function(r, s, i) {
    if (n === "H") r[0] = r[0] + s.x;
    else if (n === "V") r[0] = r[0] + s.y;
    else if (n === "A")
      r[5] = r[5] + s.x, r[6] = r[6] + s.y;
    else for (let o = 0, a = r.length; o < a; ++o) r[o] = r[o] + (o % 2 ? s.y : s.x);
    return Kn[n](r, s, i);
  };
}(Nn[t].toUpperCase());
function jc(t) {
  return Kn[t.segment[0]](t.segment.slice(1), t.p, t.p0);
}
function Zn(t) {
  return t.segment.length && t.segment.length - 1 === Cc[t.segment[0].toUpperCase()];
}
function Lc(t, e) {
  t.inNumber && Zt(t, !1);
  const n = Sr.test(e);
  if (n) t.segment = [e];
  else {
    const r = t.lastCommand, s = r.toLowerCase();
    t.segment = [s === "m" ? r === s ? "l" : "L" : r];
  }
  return t.inSegment = !0, t.lastCommand = t.segment[0], n;
}
function Zt(t, e) {
  if (!t.inNumber) throw new Error("Parser Error");
  t.number && t.segment.push(parseFloat(t.number)), t.inNumber = e, t.number = "", t.pointSeen = !1, t.hasExponent = !1, Zn(t) && Jn(t);
}
function Jn(t) {
  t.inSegment = !1, t.absolute && (t.segment = jc(t)), t.segments.push(t.segment);
}
function Rc(t) {
  if (!t.segment.length) return !1;
  const e = t.segment[0].toUpperCase() === "A", n = t.segment.length;
  return e && (n === 4 || n === 5);
}
function zc(t) {
  return t.lastToken.toUpperCase() === "E";
}
const Dc = /* @__PURE__ */ new Set([
  " ",
  ",",
  "	",
  `
`,
  "\r",
  "\f"
]);
function qc(t, e = !0) {
  let n = 0, r = "";
  const s = {
    segment: [],
    inNumber: !1,
    number: "",
    lastToken: "",
    inSegment: !1,
    segments: [],
    pointSeen: !1,
    hasExponent: !1,
    absolute: e,
    p0: new Q(),
    p: new Q()
  };
  for (; s.lastToken = r, r = t.charAt(n++); )
    if (!(!s.inSegment && Lc(s, r))) {
      if (r === ".") {
        if (s.pointSeen || s.hasExponent) {
          Zt(s, !1), --n;
          continue;
        }
        s.inNumber = !0, s.pointSeen = !0, s.number += r;
        continue;
      }
      if (!isNaN(parseInt(r))) {
        if (s.number === "0" || Rc(s)) {
          s.inNumber = !0, s.number = r, Zt(s, !0);
          continue;
        }
        s.inNumber = !0, s.number += r;
        continue;
      }
      if (Dc.has(r)) {
        s.inNumber && Zt(s, !1);
        continue;
      }
      if (r === "-" || r === "+") {
        if (s.inNumber && !zc(s)) {
          Zt(s, !1), --n;
          continue;
        }
        s.number += r, s.inNumber = !0;
        continue;
      }
      if (r.toUpperCase() === "E") {
        s.number += r, s.hasExponent = !0;
        continue;
      }
      if (Sr.test(r)) {
        if (s.inNumber) Zt(s, !1);
        else if (Zn(s)) Jn(s);
        else throw new Error("parser Error");
        --n;
      }
    }
  return s.inNumber && Zt(s, !1), s.inSegment && Zn(s) && Jn(s), s.segments;
}
function Bc(t) {
  let e = "";
  for (let n = 0, r = t.length; n < r; n++)
    e += t[n][0], t[n][1] != null && (e += t[n][1], t[n][2] != null && (e += " ", e += t[n][2], t[n][3] != null && (e += " ", e += t[n][3], e += " ", e += t[n][4], t[n][5] != null && (e += " ", e += t[n][5], e += " ", e += t[n][6], t[n][7] != null && (e += " ", e += t[n][7])))));
  return e + " ";
}
var Ht = class extends pe {
  bbox() {
    return Lt().path.setAttribute("d", this.toString()), new lt(Lt.nodes.path.getBBox());
  }
  move(t, e) {
    const n = this.bbox();
    if (t -= n.x, e -= n.y, !isNaN(t) && !isNaN(e)) for (let r, s = this.length - 1; s >= 0; s--)
      r = this[s][0], r === "M" || r === "L" || r === "T" ? (this[s][1] += t, this[s][2] += e) : r === "H" ? this[s][1] += t : r === "V" ? this[s][1] += e : r === "C" || r === "S" || r === "Q" ? (this[s][1] += t, this[s][2] += e, this[s][3] += t, this[s][4] += e, r === "C" && (this[s][5] += t, this[s][6] += e)) : r === "A" && (this[s][6] += t, this[s][7] += e);
    return this;
  }
  parse(t = "M0 0") {
    return Array.isArray(t) && (t = Array.prototype.concat.apply([], t).toString()), qc(t);
  }
  size(t, e) {
    const n = this.bbox();
    let r, s;
    for (n.width = n.width === 0 ? 1 : n.width, n.height = n.height === 0 ? 1 : n.height, r = this.length - 1; r >= 0; r--)
      s = this[r][0], s === "M" || s === "L" || s === "T" ? (this[r][1] = (this[r][1] - n.x) * t / n.width + n.x, this[r][2] = (this[r][2] - n.y) * e / n.height + n.y) : s === "H" ? this[r][1] = (this[r][1] - n.x) * t / n.width + n.x : s === "V" ? this[r][1] = (this[r][1] - n.y) * e / n.height + n.y : s === "C" || s === "S" || s === "Q" ? (this[r][1] = (this[r][1] - n.x) * t / n.width + n.x, this[r][2] = (this[r][2] - n.y) * e / n.height + n.y, this[r][3] = (this[r][3] - n.x) * t / n.width + n.x, this[r][4] = (this[r][4] - n.y) * e / n.height + n.y, s === "C" && (this[r][5] = (this[r][5] - n.x) * t / n.width + n.x, this[r][6] = (this[r][6] - n.y) * e / n.height + n.y)) : s === "A" && (this[r][1] = this[r][1] * t / n.width, this[r][2] = this[r][2] * e / n.height, this[r][6] = (this[r][6] - n.x) * t / n.width + n.x, this[r][7] = (this[r][7] - n.y) * e / n.height + n.y);
    return this;
  }
  toString() {
    return Bc(this);
  }
};
const di = (t) => {
  const e = typeof t;
  return e === "number" ? Y : e === "string" ? It.isColor(t) ? It : Dt.test(t) ? Sr.test(t) ? Ht : pe : Vs.test(t) ? Y : Qn : Pr.indexOf(t.constructor) > -1 ? t.constructor : Array.isArray(t) ? pe : e === "object" ? Le : Qn;
};
var Ft = class {
  constructor(t) {
    this._stepper = t || new Vn("-"), this._from = null, this._to = null, this._type = null, this._context = null, this._morphObj = null;
  }
  at(t) {
    return this._morphObj.morph(this._from, this._to, t, this._stepper, this._context);
  }
  done() {
    return this._context.map(this._stepper.done).reduce(function(t, e) {
      return t && e;
    }, !0);
  }
  from(t) {
    return t == null ? this._from : (this._from = this._set(t), this);
  }
  stepper(t) {
    return t == null ? this._stepper : (this._stepper = t, this);
  }
  to(t) {
    return t == null ? this._to : (this._to = this._set(t), this);
  }
  type(t) {
    return t == null ? this._type : (this._type = t, this);
  }
  _set(t) {
    this._type || this.type(di(t));
    let e = new this._type(t);
    return this._type === It && (e = this._to ? e[this._to[4]]() : this._from ? e[this._from[4]]() : e), this._type === Le && (e = this._to ? e.align(this._to) : this._from ? e.align(this._from) : e), e = e.toConsumable(), this._morphObj = this._morphObj || new this._type(), this._context = this._context || Array.apply(null, Array(e.length)).map(Object).map(function(n) {
      return n.done = !0, n;
    }), e;
  }
}, Qn = class {
  constructor(...t) {
    this.init(...t);
  }
  init(t) {
    return t = Array.isArray(t) ? t[0] : t, this.value = t, this;
  }
  toArray() {
    return [this.value];
  }
  valueOf() {
    return this.value;
  }
}, Ie = class fi {
  constructor(...e) {
    this.init(...e);
  }
  init(e) {
    return Array.isArray(e) && (e = {
      scaleX: e[0],
      scaleY: e[1],
      shear: e[2],
      rotate: e[3],
      translateX: e[4],
      translateY: e[5],
      originX: e[6],
      originY: e[7]
    }), Object.assign(this, fi.defaults, e), this;
  }
  toArray() {
    const e = this;
    return [
      e.scaleX,
      e.scaleY,
      e.shear,
      e.rotate,
      e.translateX,
      e.translateY,
      e.originX,
      e.originY
    ];
  }
};
Ie.defaults = {
  scaleX: 1,
  scaleY: 1,
  shear: 0,
  rotate: 0,
  translateX: 0,
  translateY: 0,
  originX: 0,
  originY: 0
};
const Fc = (t, e) => t[0] < e[0] ? -1 : t[0] > e[0] ? 1 : 0;
var Le = class {
  constructor(...t) {
    this.init(...t);
  }
  align(t) {
    const e = this.values;
    for (let n = 0, r = e.length; n < r; ++n) {
      if (e[n + 1] === t[n + 1]) {
        if (e[n + 1] === It && t[n + 7] !== e[n + 7]) {
          const o = t[n + 7], a = new It(this.values.splice(n + 3, 5))[o]().toArray();
          this.values.splice(n + 3, 0, ...a);
        }
        n += e[n + 2] + 2;
        continue;
      }
      if (!t[n + 1]) return this;
      const s = new t[n + 1]().toArray(), i = e[n + 2] + 3;
      e.splice(n, i, t[n], t[n + 1], t[n + 2], ...s), n += e[n + 2] + 2;
    }
    return this;
  }
  init(t) {
    if (this.values = [], Array.isArray(t)) {
      this.values = t.slice();
      return;
    }
    t = t || {};
    const e = [];
    for (const n in t) {
      const r = di(t[n]), s = new r(t[n]).toArray();
      e.push([
        n,
        r,
        s.length,
        ...s
      ]);
    }
    return e.sort(Fc), this.values = e.reduce((n, r) => n.concat(r), []), this;
  }
  toArray() {
    return this.values;
  }
  valueOf() {
    const t = {}, e = this.values;
    for (; e.length; ) {
      const n = e.shift(), r = e.shift(), s = e.shift();
      t[n] = new r(e.splice(0, s));
    }
    return t;
  }
};
const Pr = [
  Qn,
  Ie,
  Le
];
function Yc(t = []) {
  Pr.push(...[].concat(t));
}
function Gc() {
  R(Pr, {
    to(t) {
      return new Ft().type(this.constructor).from(this.toArray()).to(t);
    },
    fromArray(t) {
      return this.init(t), this;
    },
    toConsumable() {
      return this.toArray();
    },
    morph(t, e, n, r, s) {
      const i = function(o, a) {
        return r.step(o, e[a], n, s[a], s);
      };
      return this.fromArray(t.map(i));
    }
  });
}
var xe = class extends dt {
  constructor(t, e = t) {
    super(V("path", t), e);
  }
  array() {
    return this._array || (this._array = new Ht(this.attr("d")));
  }
  clear() {
    return delete this._array, this;
  }
  height(t) {
    return t == null ? this.bbox().height : this.size(this.bbox().width, t);
  }
  move(t, e) {
    return this.attr("d", this.array().move(t, e));
  }
  plot(t) {
    return t == null ? this.array() : this.clear().attr("d", typeof t == "string" ? t : this._array = new Ht(t));
  }
  size(t, e) {
    const n = se(this, t, e);
    return this.attr("d", this.array().size(n.width, n.height));
  }
  width(t) {
    return t == null ? this.bbox().width : this.size(t, this.bbox().height);
  }
  x(t) {
    return t == null ? this.bbox().x : this.move(t, this.bbox().y);
  }
  y(t) {
    return t == null ? this.bbox().y : this.move(this.bbox().x, t);
  }
};
xe.prototype.MorphArray = Ht;
N({ Container: { path: X(function(t) {
  return this.put(new xe()).plot(t || new Ht());
}) } });
F(xe, "Path");
var pi = /* @__PURE__ */ we({
  array: () => Hc,
  clear: () => Uc,
  move: () => Wc,
  plot: () => Xc,
  size: () => Vc
});
function Hc() {
  return this._array || (this._array = new Gt(this.attr("points")));
}
function Uc() {
  return delete this._array, this;
}
function Wc(t, e) {
  return this.attr("points", this.array().move(t, e));
}
function Xc(t) {
  return t == null ? this.array() : this.clear().attr("points", typeof t == "string" ? t : this._array = new Gt(t));
}
function Vc(t, e) {
  const n = se(this, t, e);
  return this.attr("points", this.array().size(n.width, n.height));
}
var Ue = class extends dt {
  constructor(t, e = t) {
    super(V("polygon", t), e);
  }
};
N({ Container: { polygon: X(function(t) {
  return this.put(new Ue()).plot(t || new Gt());
}) } });
R(Ue, Er);
R(Ue, pi);
F(Ue, "Polygon");
var We = class extends dt {
  constructor(t, e = t) {
    super(V("polyline", t), e);
  }
};
N({ Container: { polyline: X(function(t) {
  return this.put(new We()).plot(t || new Gt());
}) } });
R(We, Er);
R(We, pi);
F(We, "Polyline");
var wn = class extends dt {
  constructor(t, e = t) {
    super(V("rect", t), e);
  }
};
R(wn, {
  rx: Mr,
  ry: Ir
});
N({ Container: { rect: X(function(t, e) {
  return this.put(new wn()).size(t, e);
}) } });
F(wn, "Rect");
var Pn = class {
  constructor() {
    this._first = null, this._last = null;
  }
  first() {
    return this._first && this._first.value;
  }
  last() {
    return this._last && this._last.value;
  }
  push(t) {
    const e = typeof t.next < "u" ? t : {
      value: t,
      next: null,
      prev: null
    };
    return this._last ? (e.prev = this._last, this._last.next = e, this._last = e) : (this._last = e, this._first = e), e;
  }
  remove(t) {
    t.prev && (t.prev.next = t.next), t.next && (t.next.prev = t.prev), t === this._last && (this._last = t.prev), t === this._first && (this._first = t.next), t.prev = null, t.next = null;
  }
  shift() {
    const t = this._first;
    return t ? (this._first = t.next, this._first && (this._first.prev = null), this._last = this._first ? this._last : null, t.value) : null;
  }
};
const G = {
  nextDraw: null,
  frames: new Pn(),
  timeouts: new Pn(),
  immediates: new Pn(),
  timer: () => B.window.performance || B.window.Date,
  frame(t) {
    const e = G.frames.push({ run: t });
    return G.nextDraw === null && (G.nextDraw = B.window.requestAnimationFrame(G._draw)), e;
  },
  timeout(t, e) {
    e = e || 0;
    const n = G.timer().now() + e, r = G.timeouts.push({
      run: t,
      time: n
    });
    return G.nextDraw === null && (G.nextDraw = B.window.requestAnimationFrame(G._draw)), r;
  },
  immediate(t) {
    const e = G.immediates.push(t);
    return G.nextDraw === null && (G.nextDraw = B.window.requestAnimationFrame(G._draw)), e;
  },
  cancelFrame(t) {
    t != null && G.frames.remove(t);
  },
  clearTimeout(t) {
    t != null && G.timeouts.remove(t);
  },
  cancelImmediate(t) {
    t != null && G.immediates.remove(t);
  },
  _draw(t) {
    try {
      let e = null;
      const n = G.timeouts.last();
      for (; (e = G.timeouts.shift()) && (t >= e.time ? e.run() : G.timeouts.push(e), e !== n); )
        ;
      let r = null;
      const s = G.frames.last();
      for (; r !== s && (r = G.frames.shift()); ) r.run(t);
      let i = null;
      for (; i = G.immediates.shift(); ) i();
    } finally {
      const e = G.timeouts.first() || G.frames.first() || G.immediates.first();
      G.nextDraw = e ? B.window.requestAnimationFrame(G._draw) : null;
    }
  }
}, Kc = function(t) {
  const e = t.start, n = t.runner.duration();
  return {
    start: e,
    duration: n,
    end: e + n,
    runner: t.runner
  };
}, Zc = function() {
  const t = B.window;
  return (t.performance || t.Date).now();
};
var mi = class extends Ge {
  constructor(t = Zc) {
    super(), this._timeSource = t, this.terminate();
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
    const t = this.getLastRunnerInfo(), e = t ? t.runner.duration() : 0;
    return (t ? t.start : this._time) + e;
  }
  getEndTimeOfTimeline() {
    const t = this._runners.map((e) => e.start + e.runner.duration());
    return Math.max(0, ...t);
  }
  getLastRunnerInfo() {
    return this.getRunnerInfoById(this._lastRunnerId);
  }
  getRunnerInfoById(t) {
    return this._runners[this._runnerIds.indexOf(t)] || null;
  }
  pause() {
    return this._paused = !0, this._continue();
  }
  persist(t) {
    return t == null ? this._persist : (this._persist = t, this);
  }
  play() {
    return this._paused = !1, this.updateTime()._continue();
  }
  reverse(t) {
    const e = this.speed();
    if (t == null) return this.speed(-e);
    const n = Math.abs(e);
    return this.speed(t ? -n : n);
  }
  schedule(t, e, n) {
    if (t == null) return this._runners.map(Kc);
    let r = 0;
    const s = this.getEndTime();
    if (e = e || 0, n == null || n === "last" || n === "after") r = s;
    else if (n === "absolute" || n === "start")
      r = e, e = 0;
    else if (n === "now") r = this._time;
    else if (n === "relative") {
      const a = this.getRunnerInfoById(t.id);
      a && (r = a.start + e, e = 0);
    } else if (n === "with-last") {
      const a = this.getLastRunnerInfo();
      r = a ? a.start : this._time;
    } else throw new Error('Invalid value for the "when" parameter');
    t.unschedule(), t.timeline(this), t._retired = !1;
    const i = t.persist(), o = {
      persist: i === null ? this._persist : i,
      start: r + e,
      runner: t
    };
    return this._lastRunnerId = t.id, t._runnerInfo = o, this._runners.push(o), this._runners.sort((a, u) => a.start - u.start), this._runnerIds = this._runners.map((a) => a.runner.id), this.updateTime()._continue(), this;
  }
  seek(t) {
    return this.time(this._time + t);
  }
  source(t) {
    return t == null ? this._timeSource : (this._timeSource = t, this);
  }
  speed(t) {
    return t == null ? this._speed : (this._speed = t, this);
  }
  stop() {
    return this.time(0), this.pause();
  }
  time(t) {
    return t == null ? this._time : (this._time = t, this._continue(!0));
  }
  unschedule(t) {
    const e = this._runnerIds.indexOf(t.id);
    return e < 0 ? this : (this._runners.splice(e, 1), this._runnerIds.splice(e, 1), t.timeline(null), t._runnerInfo = null, t._retired = !0, this);
  }
  updateTime() {
    return this.active() || (this._lastSourceTime = this._timeSource()), this;
  }
  _continue(t = !1) {
    return G.cancelFrame(this._nextFrame), this._nextFrame = null, t ? this._stepImmediate() : this._paused ? this : (this._nextFrame = G.frame(this._step), this);
  }
  _stepFn(t = !1) {
    const e = this._generation, n = this._timeSource();
    let r = n - this._lastSourceTime;
    t && (r = 0);
    const s = this._speed * r + (this._time - this._lastStepTime);
    this._lastSourceTime = n, t || (this._time += s, this._time = this._time < 0 ? 0 : this._time), this._lastStepTime = this._time, this.fire("time", this._time);
    const i = this._runners.slice();
    for (let a = i.length; a--; ) {
      const u = i[a];
      if (u.runner._runnerInfo !== u) continue;
      const d = u.runner;
      this._time - u.start < 0 && d.reset(!0);
    }
    let o = !1;
    for (const a of this._runners.slice()) {
      if (a.runner._runnerInfo !== a) continue;
      const u = a.runner;
      let d = s;
      const f = this._time - a.start;
      if (f < 0) {
        o = !0;
        continue;
      } else if (f === 0) {
        u.reset(), o = !0;
        continue;
      } else f < d && (d = f);
      if (!u.active()) continue;
      const c = (this._finishing && u._isDeclarative ? u.finish() : u.step(d)).done;
      u._runnerInfo === a && (c ? a.persist !== !0 && u.duration() - u.time() + this._time + a.persist <= this._time && u.unschedule() : o = !0);
    }
    return e !== this._generation ? this : (o || (o = this._runners.some(({ start: a, runner: u }) => a >= this._time || u.active() && !u.done)), o && !(this._speed < 0 && this._time === 0) || this._runnerIds.length && this._speed < 0 && this._time > 0 ? this._continue() : (this.pause(), this.fire("finished")), this);
  }
  terminate() {
    G.cancelFrame(this._nextFrame), this._generation = (this._generation || 0) + 1, this._startTime = 0, this._speed = 1, this._persist = 0;
    for (const { runner: t } of this._runners || [])
      t._retired = !0, t._runnerInfo = null;
    this._nextFrame = null, this._paused = !0, this._finishing = !1, this._runners = [], this._runnerIds = [], this._lastRunnerId = -1, this._time = 0, this._lastSourceTime = 0, this._lastStepTime = 0, this._step = this._stepFn.bind(this, !1), this._stepImmediate = this._stepFn.bind(this, !0);
  }
};
N({ Element: { timeline: function(t) {
  return t == null ? (this._timeline = this._timeline || new mi(), this._timeline) : (this._timeline = t, this);
} } });
var zt = class rn extends Ge {
  constructor(e) {
    super(), this.id = rn.id++, e = e ?? Ae.duration, e = typeof e == "function" ? new cn(e) : e, this._element = null, this._timeline = null, this._runnerInfo = null, this.done = !1, this._queue = [], this._duration = typeof e == "number" && e, this._isDeclarative = e instanceof cn, this._stepper = this._isDeclarative ? e : new Vn(), this._history = {}, this.enabled = !0, this._time = 0, this._lastTime = 0, this._reseted = !0, this.transforms = new z(), this._isAbsoluteTransform = !1, this._hasTransform = !1, this._transformInitialised = !1, this._transformActive = !1, this._retired = !1, this._reverse = !1, this._swing = !1, this._wait = 0, this._times = 1, this._persist = this._isDeclarative ? !0 : null;
  }
  static sanitise(e, n, r) {
    let s = 1, i = !1, o = 0;
    return e = e ?? Ae.duration, n = n ?? Ae.delay, r = r || "last", typeof e == "object" && !(e instanceof Nr) && (n = e.delay ?? n, r = e.when ?? r, i = e.swing || i, s = e.times ?? s, o = e.wait ?? o, e = e.duration ?? Ae.duration), {
      duration: e,
      delay: n,
      swing: i,
      times: s,
      wait: o,
      when: r
    };
  }
  active(e) {
    return e == null ? this.enabled : (this.enabled = e, this);
  }
  addTransform(e) {
    return this.transforms.lmultiplyO(e), this._transformInitialised = !0, this._transformActive = !0, this;
  }
  after(e) {
    return this.on("finished", e);
  }
  animate(e, n, r) {
    const s = rn.sanitise(e, n, r), i = new rn(s.duration);
    return this._timeline && i.timeline(this._timeline), this._element && i.element(this._element), i.loop(s).schedule(s.delay, s.when);
  }
  clearTransform() {
    return this.transforms = new z(), this;
  }
  delay(e) {
    return this.animate(0, e);
  }
  duration() {
    return this._times * (this._wait + this._duration) - this._wait;
  }
  during(e) {
    return this.queue(null, e);
  }
  ease(e) {
    return this._stepper = new Vn(e), this;
  }
  element(e) {
    return e == null ? this._element : (this._element = e, e._prepareRunner(), this);
  }
  finish() {
    if (!this._isDeclarative) return this.time(this.duration());
    const e = this._time;
    return this.step(1 / 0), this._time = e, this;
  }
  loop(e, n, r) {
    return typeof e == "object" && (n = e.swing, r = e.wait, e = e.times), this._times = e || 1 / 0, this._swing = n || !1, this._wait = r || 0, this._times === !0 && (this._times = 1 / 0), this;
  }
  loops(e) {
    const n = this._duration + this._wait;
    if (e == null) {
      const o = Math.floor(this._time / n), a = (this._time - o * n) / this._duration;
      return Math.min(o + a, this._times);
    }
    const r = Math.floor(e), s = e % 1, i = n * r + this._duration * s;
    return this.time(i);
  }
  persist(e) {
    return e == null ? this._persist : (this._persist = e, this);
  }
  position(e) {
    const n = this._time, r = this._duration, s = this._wait, i = this._times, o = this._swing, a = this._reverse;
    let u;
    if (e == null) {
      const c = function(l) {
        const b = o * Math.floor(l % (2 * (s + r)) / (s + r)), m = b && !a || !b && a, y = Math.pow(-1, m) * (l % (s + r)) / r + m;
        return Math.max(Math.min(y, 1), 0);
      }, h = i * (s + r) - s;
      return u = n <= 0 ? Math.round(c(1e-5)) : n < h ? c(n) : Math.round(c(h - 1e-5)), u;
    }
    const d = Math.floor(this.loops()), f = o && d % 2 === 0;
    return u = d + (f && !a || a && f ? e : 1 - e), this.loops(u);
  }
  progress(e) {
    return e == null ? Math.min(1, this._time / this.duration()) : this.time(e * this.duration());
  }
  queue(e, n, r, s) {
    return this._isDeclarative && (this.done = !1), this._queue.push({
      initialiser: e || ts,
      runner: n || ts,
      retarget: r,
      isTransform: s,
      initialised: !1,
      finished: !1
    }), this.timeline() && this.timeline()._continue(), this;
  }
  reset(e = !1) {
    if (this._reseted) {
      const n = !e && this._hasTransform && this.position() !== 0;
      return n && !this._transformInitialised ? (this.step(0), this._reseted = !0, this) : (n !== this._transformActive && (this._transformActive = n, this._element && this._element._addRunner(this)), this);
    }
    return this._reseted || (this.time(0), this._reseted = !0), e && this._transformActive && (this._transformActive = !1, this._element && this._element._addRunner(this)), this;
  }
  reverse(e) {
    return this._reverse = e ?? !this._reverse, this;
  }
  schedule(e, n, r) {
    if (e instanceof mi || (r = n, n = e, e = this.timeline()), !e) throw Error("Runner cannot be scheduled without timeline");
    return e.schedule(this, n, r), this;
  }
  step(e) {
    if (!this.enabled) return this;
    const n = this.done;
    e = e ?? 16, this._time += e;
    const r = this.position(), s = this._lastPosition !== r && this._time >= 0;
    this._lastPosition = r;
    const i = this.duration(), o = this._lastTime <= 0 && this._time > 0;
    this._lastTime = this._time, o && this.fire("start", this);
    const a = this._isDeclarative;
    this.done = !a && this._time >= i, this._reseted = !1;
    const u = this._hasTransform && (this._time > 0 || r !== 0);
    this._transformActive = u;
    let d = !1;
    return (s || a) && (this._initialise(s), this.transforms = new z(), d = this._run(a ? e : r), this._transformActive = u, this.fire("step", this)), this.done = this.done || d && a, this.done && !n && this.fire("finished", this), this;
  }
  time(e) {
    if (e == null) return this._time;
    const n = e - this._time;
    return this.step(n), this;
  }
  timeline(e) {
    return typeof e > "u" ? this._timeline : (this._timeline = e, this);
  }
  unschedule() {
    const e = this.timeline();
    return e && e.unschedule(this), this;
  }
  _initialise(e) {
    if (!(!e && !this._isDeclarative))
      for (let n = 0, r = this._queue.length; n < r; ++n) {
        const s = this._queue[n], i = this._isDeclarative || !s.initialised && e;
        e = !s.finished, i && e && (s.initialiser.call(this), s.initialised = !0);
      }
  }
  _rememberMorpher(e, n) {
    if (this._history[e] = {
      morpher: n,
      caller: this._queue[this._queue.length - 1]
    }, this._isDeclarative) {
      const r = this.timeline();
      r && r.play();
    }
  }
  _run(e) {
    let n = !0;
    for (let r = 0, s = this._queue.length; r < s; ++r) {
      const i = this._queue[r];
      if (this._isDeclarative && i.finished && !i.isTransform) continue;
      const o = i.runner.call(this, e);
      i.finished = i.finished || o === !0, n = n && i.finished;
    }
    return n;
  }
  _tryRetarget(e, n, r) {
    if (this._history[e]) {
      if (!this._history[e].caller.initialised) {
        const i = this._queue.indexOf(this._history[e].caller);
        return this._queue.splice(i, 1), !1;
      }
      this._history[e].caller.retarget ? this._history[e].caller.retarget.call(this, n, r) : this._history[e].morpher.to(n), this._history[e].caller.finished = !1, this._isDeclarative && (this.done = !1);
      const s = this.timeline();
      return s && s.play(), !0;
    }
    return !1;
  }
};
zt.id = 0;
var tr = class {
  constructor(t = new z(), e = -1, n = !0, r = !1) {
    this.transforms = t, this.id = e, this.done = n, this._isAbsoluteTransform = r, this._transformActive = !0, this._retired = !0;
  }
};
R([zt, tr], { mergeWith(t) {
  return new tr(this._isAbsoluteTransform ? this.transforms : t.transforms.lmultiply(this.transforms), t.id, !0, t._isAbsoluteTransform || this._isAbsoluteTransform);
} });
const gi = (t, e) => t.lmultiplyO(e), yi = (t) => t.transforms, Jc = (t) => t._transformActive;
function bi(t) {
  const e = t.filter(Jc);
  let n = 0;
  for (let r = 0; r < e.length; ++r) e[r]._isAbsoluteTransform && (n = r);
  return e.slice(n);
}
function Qc() {
  const t = bi(this._transformationRunners.runners).map(yi).reduce(gi, new z());
  this.transform(t), this._transformationRunners.merge(), this._transformationRunners.length() === 1 && (this._frameId = null);
}
var tu = class {
  constructor() {
    this.runners = [];
  }
  add(t) {
    var e;
    if (!(0, te.default)(e = this.runners).call(e, t))
      return this.runners.push(t), this;
  }
  edit(t, e) {
    const n = this.runners.findIndex((r) => r.id === t);
    return n >= 0 && this.runners.splice(n, 1, e), this;
  }
  getByID(t) {
    return this.runners.find((e) => e.id === t);
  }
  length() {
    return this.runners.length;
  }
  merge() {
    let t = null;
    for (let e = 0; e < this.runners.length; ++e) {
      const n = this.runners[e];
      if (t && n.done && t.done && n._retired && t._retired) {
        this.remove(n.id);
        const r = n.mergeWith(t);
        this.edit(t.id, r), t = r, --e;
      } else t = n;
    }
    return this;
  }
  remove(t) {
    const e = this.runners.findIndex((n) => n.id === t);
    return e >= 0 && this.runners.splice(e, 1), this;
  }
};
N({ Element: {
  animate(t, e, n) {
    const r = zt.sanitise(t, e, n), s = this.timeline();
    return new zt(r.duration).loop(r).element(this).timeline(s.play()).schedule(r.delay, r.when);
  },
  delay(t, e) {
    return this.animate(0, t, e);
  },
  _currentTransform(t) {
    const e = this._transformationRunners.runners, n = e.indexOf(t);
    return bi(e.slice(0, n + 1)).map(yi).reduce(gi, new z());
  },
  _addRunner(t) {
    this._transformationRunners.length() === 1 && this._transformationRunners.runners[0].id === -1 && (this._transformationRunners.runners[0].transforms = new z(this)), this._transformationRunners.add(t), G.cancelImmediate(this._frameId), this._frameId = G.immediate(Qc.bind(this));
  },
  _prepareRunner() {
    this._frameId == null && (this._transformationRunners = new tu().add(new tr(new z(this))));
  }
} });
const eu = (t, e) => t.filter((n) => !(0, te.default)(e).call(e, n));
R(zt, {
  attr(t, e) {
    return this.styleAttr("attr", t, e);
  },
  css(t, e) {
    return this.styleAttr("css", t, e);
  },
  styleAttr(t, e, n) {
    if (typeof e == "string") return this.styleAttr(t, { [e]: n });
    const r = e, s = this._history[t];
    if (s && !s.caller.initialised && s.caller.retarget)
      return s.caller.retarget.call(this, r), this;
    if (this._tryRetarget(t, r)) return this;
    let i = new Ft(this._stepper).to(r), o = Object.keys(r);
    return this.queue(function() {
      i = i.from(this.element()[t](o));
    }, function(a) {
      return this.element()[t](i.at(a).valueOf()), i.done();
    }, function(a) {
      const u = eu(Object.keys(a), o);
      if (u.length && i.from() != null) {
        const f = this.element()[t](u), c = new Le(i.from()).valueOf();
        Object.assign(c, f), i.from(c);
      }
      const d = new Le(i.to()).valueOf();
      Object.assign(d, a), i.to(d), o = Object.keys(d);
    }), this._rememberMorpher(t, i), this;
  },
  zoom(t, e) {
    if (this._tryRetarget("zoom", t, e)) return this;
    let n = new Ft(this._stepper).to(new Y(t));
    return this.queue(function() {
      n = n.from(this.element().zoom());
    }, function(r) {
      return this.element().zoom(n.at(r), e), n.done();
    }, function(r, s) {
      e = s, n.to(r);
    }), this._rememberMorpher("zoom", n), this;
  },
  /**
  ** absolute transformations
  **/
  transform(t, e, n) {
    if (e = t.relative || e, this._hasTransform = !0, this._isAbsoluteTransform = this._isAbsoluteTransform || !e, this._isDeclarative && !e && this._tryRetarget("transform", t)) return this;
    const r = z.isMatrixLike(t);
    n = t.affine != null ? t.affine : n ?? !r;
    const s = new Ft(this._stepper).type(n ? Ie : z), i = n ? new Ft(this._stepper).type(z) : s;
    let o, a, u, d, f;
    function c() {
      a = a || this.element(), o = o || Fn(t, a), f = new z(e ? void 0 : a), a._addRunner(this);
    }
    function h(b) {
      e || this.clearTransform();
      const { x: m, y } = new Q(o).transform(a._currentTransform(this)), x = {
        ...t,
        origin: [m, y]
      };
      x.relative === !0 && delete x.relative;
      let v = new z(x), S = this._isDeclarative && u ? u : f, O = s;
      if (n) {
        const g = v.decompose(m, y), w = S.decompose(m, y);
        if (!new Ie(g).toArray().concat(new Ie(w).toArray()).every(Number.isFinite)) O = i;
        else {
          v = g, S = w;
          const _ = v.rotate, k = S.rotate, T = [
            _ - 360,
            _,
            _ + 360
          ], I = T.map((P) => Math.abs(P - k)), E = Math.min(...I), q = I.indexOf(E);
          v.rotate = T[q];
        }
      }
      e && O === s && (r || (v.rotate = t.rotate || 0), this._isDeclarative && d && (S.rotate = d)), O.from(S), O.to(v);
      const p = O.at(b);
      return d = p.rotate, u = new z(p), this.addTransform(u), a._addRunner(this), O.done();
    }
    function l(b) {
      o = Fn(b, a), t = { ...b };
    }
    return this.queue(c, h, l, !0), this._isDeclarative && this._rememberMorpher("transform", s), this;
  },
  x(t) {
    return this._queueNumber("x", t);
  },
  y(t) {
    return this._queueNumber("y", t);
  },
  ax(t) {
    return this._queueNumber("ax", t);
  },
  ay(t) {
    return this._queueNumber("ay", t);
  },
  dx(t = 0) {
    return this._queueNumberDelta("x", t);
  },
  dy(t = 0) {
    return this._queueNumberDelta("y", t);
  },
  dmove(t, e) {
    return this.dx(t).dy(e);
  },
  _queueNumberDelta(t, e) {
    if (e = new Y(e), this._tryRetarget(t, e)) return this;
    const n = new Ft(this._stepper).to(e);
    let r = null;
    return this.queue(function() {
      r = this.element()[t](), n.from(r), n.to(r + e);
    }, function(s) {
      return this.element()[t](n.at(s)), n.done();
    }, function(s) {
      n.to(r + new Y(s));
    }), this._rememberMorpher(t, n), this;
  },
  _queueObject(t, e) {
    if (this._tryRetarget(t, e)) return this;
    const n = new Ft(this._stepper).to(e);
    return this.queue(function() {
      n.from(this.element()[t]());
    }, function(r) {
      return this.element()[t](n.at(r)), n.done();
    }), this._rememberMorpher(t, n), this;
  },
  _queueNumber(t, e) {
    return this._queueObject(t, new Y(e));
  },
  cx(t) {
    return this._queueNumber("cx", t);
  },
  cy(t) {
    return this._queueNumber("cy", t);
  },
  move(t, e) {
    return this.x(t).y(e);
  },
  amove(t, e) {
    return this.ax(t).ay(e);
  },
  center(t, e) {
    return this.cx(t).cy(e);
  },
  size(t, e) {
    const n = se(this._element, t, e);
    return this.width(n.width).height(n.height);
  },
  width(t) {
    return this._queueNumber("width", t);
  },
  height(t) {
    return this._queueNumber("height", t);
  },
  plot(t, e, n, r) {
    if (arguments.length === 4) return this.plot([
      t,
      e,
      n,
      r
    ]);
    if (this._tryRetarget("plot", t)) return this;
    const s = new Ft(this._stepper).type(this._element.MorphArray).to(t);
    return this.queue(function() {
      s.from(this._element.array());
    }, function(i) {
      return this._element.plot(s.at(i)), s.done();
    }), this._rememberMorpher("plot", s), this;
  },
  leading(t) {
    return this._queueNumber("leading", t);
  },
  viewbox(t, e, n, r) {
    return this._queueObject("viewbox", new lt(t, e, n, r));
  },
  update(t) {
    return typeof t != "object" ? this.update({
      offset: arguments[0],
      color: arguments[1],
      opacity: arguments[2]
    }) : (t.opacity != null && this.attr("stop-opacity", t.opacity), t.color != null && this.attr("stop-color", t.color), t.offset != null && this.attr("offset", t.offset), this);
  }
});
R(zt, {
  rx: Mr,
  ry: Ir,
  from: hi,
  to: li
});
F(zt, "Runner");
var Cr = class extends wt {
  constructor(t, e = t) {
    super(V("svg", t), e), this.namespace();
  }
  defs() {
    return this.isRoot() ? ot(this.node.querySelector("defs")) || this.put(new Tr()) : this.root().defs();
  }
  isRoot() {
    return !this.node.parentNode || !(this.node.parentNode instanceof B.window.SVGElement) && this.node.parentNode.nodeName !== "#document-fragment";
  }
  namespace() {
    return this.isRoot() ? this.attr({
      xmlns: vr,
      version: "1.1"
    }).attr("xmlns:xlink", Fe, Mn) : this.root().namespace();
  }
  removeNamespace() {
    return this.attr({
      xmlns: null,
      version: null
    }).attr("xmlns:xlink", null, Mn).attr("xmlns:svgjs", null, Mn);
  }
  root() {
    return this.isRoot() ? this : super.root();
  }
};
N({ Container: { nested: X(function() {
  return this.put(new Cr());
}) } });
F(Cr, "Svg", !0);
var jr = class extends wt {
  constructor(t, e = t) {
    super(V("symbol", t), e);
  }
};
N({ Container: { symbol: X(function() {
  return this.put(new jr());
}) } });
F(jr, "Symbol");
var wi = /* @__PURE__ */ we({
  amove: () => du,
  ax: () => hu,
  ay: () => lu,
  build: () => fu,
  center: () => uu,
  cx: () => au,
  cy: () => cu,
  length: () => ru,
  move: () => ou,
  plain: () => nu,
  x: () => su,
  y: () => iu
});
function nu(t) {
  return this._build === !1 && this.clear(), this.node.appendChild(B.document.createTextNode(t)), this;
}
function ru() {
  return this.node.getComputedTextLength();
}
function su(t, e = this.bbox()) {
  return t == null ? e.x : this.attr("x", this.attr("x") + t - e.x);
}
function iu(t, e = this.bbox()) {
  return t == null ? e.y : this.attr("y", this.attr("y") + t - e.y);
}
function ou(t, e, n = this.bbox()) {
  return this.x(t, n).y(e, n);
}
function au(t, e = this.bbox()) {
  return t == null ? e.cx : this.attr("x", this.attr("x") + t - e.cx);
}
function cu(t, e = this.bbox()) {
  return t == null ? e.cy : this.attr("y", this.attr("y") + t - e.cy);
}
function uu(t, e, n = this.bbox()) {
  return this.cx(t, n).cy(e, n);
}
function hu(t) {
  return this.attr("x", t);
}
function lu(t) {
  return this.attr("y", t);
}
function du(t, e) {
  return this.ax(t).ay(e);
}
function fu(t) {
  return this._build = !!t, this;
}
var $t = class extends dt {
  constructor(t, e = t) {
    super(V("text", t), e), this.dom.leading = this.dom.leading ?? new Y(1.3), this._rebuild = !0, this._build = !1;
  }
  leading(t) {
    return t == null ? this.dom.leading : (this.dom.leading = new Y(t), this.rebuild());
  }
  rebuild(t) {
    if (typeof t == "boolean" && (this._rebuild = t), this._rebuild) {
      const e = this;
      let n = 0;
      const r = this.dom.leading;
      this.each(function(s) {
        if (Yn(this.node)) return;
        const i = B.window.getComputedStyle(this.node).getPropertyValue("font-size"), o = r * new Y(i);
        this.dom.newLined && (this.attr("x", e.attr("x")), this.text() === `
` ? n += o : (this.attr("dy", s ? o + n : 0), n = 0));
      }), this.fire("rebuild");
    }
    return this;
  }
  setData(t) {
    return this.dom = t, this.dom.leading = new Y(t.leading || 1.3), this;
  }
  writeDataToDom() {
    return super.writeDataToDom({ leading: 1.3 });
  }
  text(t) {
    if (t === void 0) {
      const e = this.node.childNodes;
      let n = 0;
      t = "";
      for (let r = 0, s = e.length; r < s; ++r) {
        if (e[r].nodeName === "textPath" || Yn(e[r])) {
          r === 0 && (n = r + 1);
          continue;
        }
        r !== n && e[r].nodeType !== 3 && ot(e[r]).dom.newLined === !0 && (t += `
`), t += e[r].textContent;
      }
      return t;
    }
    if (this.clear().build(!0), typeof t == "function") t.call(this, this);
    else {
      t = (t + "").split(`
`);
      for (let e = 0, n = t.length; e < n; e++) this.newLine(t[e]);
    }
    return this.build(!1).rebuild();
  }
};
R($t, wi);
N({ Container: {
  text: X(function(t = "") {
    return this.put(new $t()).text(t);
  }),
  plain: X(function(t = "") {
    return this.put(new $t()).plain(t);
  })
} });
F($t, "Text");
var xn = class extends dt {
  constructor(t, e = t) {
    super(V("tspan", t), e), this._build = !1;
  }
  dx(t) {
    return this.attr("dx", t);
  }
  dy(t) {
    return this.attr("dy", t);
  }
  newLine() {
    this.dom.newLined = !0;
    const t = this.parent();
    if (!(t instanceof $t)) return this;
    const e = t.index(this), n = B.window.getComputedStyle(this.node).getPropertyValue("font-size"), r = t.dom.leading * new Y(n);
    return this.dy(e ? r : 0).attr("x", t.x());
  }
  text(t) {
    return t == null ? this.node.textContent + (this.dom.newLined ? `
` : "") : (typeof t == "function" ? (this.clear().build(!0), t.call(this, this), this.build(!1)) : this.plain(t), this);
  }
};
R(xn, wi);
N({
  Tspan: { tspan: X(function(t = "") {
    const e = new xn();
    return this._build || this.clear(), this.put(e).text(t);
  }) },
  Text: { newLine: function(t = "") {
    return this.tspan(t).newLine();
  } }
});
F(xn, "Tspan");
var Lr = class extends dt {
  constructor(t, e = t) {
    super(V("circle", t), e);
  }
  radius(t) {
    return this.attr("r", t);
  }
  rx(t) {
    return this.attr("r", t);
  }
  ry(t) {
    return this.rx(t);
  }
  size(t) {
    return this.radius(new Y(t).divide(2));
  }
};
R(Lr, {
  x: ri,
  y: si,
  cx: ii,
  cy: oi,
  width: ai,
  height: ci
});
N({ Container: { circle: X(function(t = 0) {
  return this.put(new Lr()).size(t).move(0, 0);
}) } });
F(Lr, "Circle");
var er = class extends wt {
  constructor(t, e = t) {
    super(V("clipPath", t), e);
  }
  remove() {
    return this.targets().forEach(function(t) {
      t.unclip();
    }), super.remove();
  }
  targets() {
    return Ye(this.node, "clip-path");
  }
};
N({
  Container: { clip: X(function() {
    return this.defs().put(new er());
  }) },
  Element: {
    clipper() {
      return this.reference("clip-path");
    },
    clipWith(t) {
      const e = t instanceof er ? t : this.parent().clip().add(t);
      return this.attr("clip-path", "url(#" + e.id() + ")");
    },
    unclip() {
      return this.attr("clip-path", null);
    }
  }
});
F(er, "ClipPath");
var xi = class extends Nt {
  constructor(t, e = t) {
    super(V("foreignObject", t), e);
  }
};
N({ Container: { foreignObject: X(function(t, e) {
  return this.put(new xi()).size(t, e);
}) } });
F(xi, "ForeignObject");
var _i = /* @__PURE__ */ we({
  dmove: () => pu,
  dx: () => mu,
  dy: () => gu,
  height: () => yu,
  move: () => bu,
  size: () => wu,
  width: () => xu,
  x: () => _u,
  y: () => vu
});
function pu(t, e) {
  return this.children().forEach((n) => {
    let r;
    try {
      r = n.node instanceof ya().SVGSVGElement ? new lt(n.attr([
        "x",
        "y",
        "width",
        "height"
      ])) : n.bbox();
    } catch {
      return;
    }
    const s = new z(n), i = s.translate(t, e).transform(s.inverse()), o = new Q(r.x, r.y).transform(i);
    n.dmove(o.x - r.x, o.y - r.y);
  }), this;
}
function mu(t) {
  return this.dmove(t, 0);
}
function gu(t) {
  return this.dmove(0, t);
}
function yu(t, e = this.bbox()) {
  return t == null ? e.height : this.size(e.width, t, e);
}
function bu(t = 0, e = 0, n = this.bbox()) {
  const r = t - n.x, s = e - n.y;
  return this.dmove(r, s);
}
function wu(t, e, n = this.bbox()) {
  const r = se(this, t, e, n), s = r.width / n.width, i = r.height / n.height;
  return this.children().forEach((o) => {
    const a = new Q(n).transform(new z(o).inverse());
    o.scale(s, i, a.x, a.y);
  }), this;
}
function xu(t, e = this.bbox()) {
  return t == null ? e.width : this.size(t, e.height, e);
}
function _u(t, e = this.bbox()) {
  return t == null ? e.x : this.move(t, e.y, e);
}
function vu(t, e = this.bbox()) {
  return t == null ? e.y : this.move(e.x, t, e);
}
var Rr = class extends wt {
  constructor(t, e = t) {
    super(V("g", t), e);
  }
};
R(Rr, _i);
N({ Container: { group: X(function() {
  return this.put(new Rr());
}) } });
F(Rr, "G");
var un = class extends wt {
  constructor(t, e = t) {
    super(V("a", t), e);
  }
  target(t) {
    return this.attr("target", t);
  }
  to(t) {
    return this.attr("href", t, Fe);
  }
};
R(un, _i);
N({
  Container: { link: X(function(t) {
    return this.put(new un()).to(t);
  }) },
  Element: {
    unlink() {
      const t = this.linker();
      if (!t) return this;
      const e = t.parent();
      if (!e) return this.remove();
      const n = e.index(t);
      return e.add(this, n), t.remove(), this;
    },
    linkTo(t) {
      let e = this.linker();
      return e || (e = new un(), this.wrap(e)), typeof t == "function" ? t.call(e, e) : e.to(t), this;
    },
    linker() {
      const t = this.parent();
      return t && t.node.nodeName.toLowerCase() === "a" ? t : null;
    }
  }
});
F(un, "A");
var nr = class extends wt {
  constructor(t, e = t) {
    super(V("mask", t), e);
  }
  remove() {
    return this.targets().forEach(function(t) {
      t.unmask();
    }), super.remove();
  }
  targets() {
    return Ye(this.node, "mask");
  }
};
N({
  Container: { mask: X(function() {
    return this.defs().put(new nr());
  }) },
  Element: {
    masker() {
      return this.reference("mask");
    },
    maskWith(t) {
      const e = t instanceof nr ? t : this.parent().mask().add(t);
      return this.attr("mask", "url(#" + e.id() + ")");
    },
    unmask() {
      return this.attr("mask", null);
    }
  }
});
F(nr, "Mask");
var vi = class extends Nt {
  constructor(t, e = t) {
    super(V("stop", t), e);
  }
  update(t) {
    return (typeof t == "number" || t instanceof Y) && (t = {
      offset: arguments[0],
      color: arguments[1],
      opacity: arguments[2]
    }), t.opacity != null && this.attr("stop-opacity", t.opacity), t.color != null && this.attr("stop-color", t.color), t.offset != null && this.attr("offset", new Y(t.offset)), this;
  }
};
N({ Gradient: { stop: function(t, e, n) {
  return this.put(new vi()).update(t, e, n);
} } });
F(vi, "Stop");
function ku(t, e) {
  if (!t) return "";
  if (!e) return t;
  let n = t + "{";
  for (const r in e) n += Hs(r) + ":" + e[r] + ";";
  return n += "}", n;
}
var rr = class extends Nt {
  constructor(t, e = t) {
    super(V("style", t), e);
  }
  addText(t = "") {
    return this.node.textContent += t, this;
  }
  font(t, e, n = {}) {
    return this.rule("@font-face", {
      fontFamily: t,
      src: e,
      ...n
    });
  }
  rule(t, e) {
    return this.addText(ku(t, e));
  }
};
N("Dom", {
  style(t, e) {
    return this.put(new rr()).rule(t, e);
  },
  fontface(t, e, n) {
    return this.put(new rr()).font(t, e, n);
  }
});
F(rr, "Style");
var zr = class extends $t {
  constructor(t, e = t) {
    super(V("textPath", t), e);
  }
  array() {
    const t = this.track();
    return t ? t.array() : null;
  }
  plot(t) {
    const e = this.track();
    let n = null;
    return e && (n = e.plot(t)), t == null ? n : this;
  }
  track() {
    return this.reference("href");
  }
};
N({
  Container: { textPath: X(function(t, e) {
    return t instanceof $t || (t = this.text(t)), t.path(e);
  }) },
  Text: {
    path: X(function(t, e = !0) {
      const n = new zr();
      t instanceof xe || (t = this.defs().path(t)), n.attr("href", "#" + t, Fe);
      let r;
      if (e) for (; r = this.node.firstChild; ) n.node.appendChild(r);
      return this.put(n);
    }),
    textPath() {
      return this.findOne("textPath");
    }
  },
  Path: {
    text: X(function(t) {
      return t instanceof $t || (t = new $t().addTo(this.parent()).text(t)), t.path(this);
    }),
    targets() {
      return Ye(this.node, "href", "textPath");
    }
  }
});
zr.prototype.MorphArray = Ht;
F(zr, "TextPath");
var ki = class extends dt {
  constructor(t, e = t) {
    super(V("use", t), e);
  }
  use(t, e) {
    return this.attr("href", (e || "") + "#" + t, Fe);
  }
};
N({ Container: { use: X(function(t, e) {
  return this.put(new ki()).use(t, e);
}) } });
F(ki, "Use");
R([
  Cr,
  jr,
  bn,
  Ce,
  an
], ut("viewbox"));
R([
  je,
  We,
  Ue,
  xe
], ut("marker"));
R($t, ut("Text"));
R(xe, ut("Path"));
R(Tr, ut("Defs"));
R([$t, xn], ut("Tspan"));
R([
  wn,
  yn,
  He,
  zt
], ut("radius"));
R(Ge, ut("EventTarget"));
R(me, ut("Dom"));
R(Nt, ut("Element"));
R(dt, ut("Shape"));
R([wt, ui], ut("Container"));
R(He, ut("Gradient"));
R(zt, ut("Runner"));
Rt.extend(So());
Yc([
  Y,
  It,
  lt,
  z,
  pe,
  Gt,
  Ht,
  Q
]);
Gc();
const Ee = 2 * Math.PI;
function Mt(t, e) {
  return { x: t, y: e };
}
function At(t, e, n) {
  return Mt(t.x + (e.x - t.x) * n, t.y + (e.y - t.y) * n);
}
function sn(t, e, n, r) {
  return { kind: "cubic", start: t, first: e, second: n, end: r };
}
function Te(t, e) {
  return sn(t, t, e, e);
}
function $u(t, e, n, r, s, i, o) {
  if (n = Math.abs(n), r = Math.abs(r), !n || !r || t.x === e.x && t.y === e.y) return Te(t, e);
  const a = s * Math.PI / 180, u = Math.cos(a), d = Math.sin(a), f = (t.x - e.x) / 2, c = (t.y - e.y) / 2;
  let h = (u * f + d * c) / n, l = (-d * f + u * c) / r;
  const b = Math.max(1, Math.hypot(h, l));
  n *= b, r *= b, h /= b, l /= b;
  const m = h * h + l * l, y = (i === o ? -1 : 1) * Math.sqrt(Math.max(0, (1 - m) / m)), x = y * l, v = -y * h, S = Mt(n * u, n * d), O = Mt(-r * d, r * u), p = Mt(
    (t.x + e.x) / 2 + x * S.x + v * O.x,
    (t.y + e.y) / 2 + x * S.y + v * O.y
  ), g = Math.atan2(l - v, h - x);
  let w = Math.atan2(-l - v, -h - x) - g;
  return o && w < 0 && (w += Ee), !o && w > 0 && (w -= Ee), { kind: "arc", start: t, end: e, center: p, axisX: S, axisY: O, angle: g, sweep: w };
}
function Su(t) {
  const e = [];
  let n = Mt(0, 0), r = n, s, i;
  for (const o of new Ht(t)) {
    const a = o[0], u = o.slice(1), d = (h) => Mt(u[h], u[h + 1]);
    let f, c;
    switch (a) {
      case "M":
        r = d(0), f = { kind: "move", end: r };
        break;
      case "H":
        f = Te(n, Mt(u[0], n.y));
        break;
      case "V":
        f = Te(n, Mt(n.x, u[0]));
        break;
      case "L":
        f = Te(n, d(0));
        break;
      case "Z":
        f = Te(n, r);
        break;
      case "C":
        f = sn(n, d(0), d(2), d(4));
        break;
      case "S":
        f = sn(n, s ? At(s, n, 2) : n, d(0), d(2));
        break;
      case "Q":
      case "T": {
        const h = d(a === "Q" ? 2 : 0);
        c = a === "Q" ? d(0) : i ? At(i, n, 2) : n, f = sn(n, At(n, c, 2 / 3), At(h, c, 2 / 3), h);
        break;
      }
      case "A":
        f = $u(n, d(5), u[0], u[1], u[2], u[3], u[4]);
        break;
      default:
        continue;
    }
    e.push(f), s = a === "C" || a === "S" ? f.second : void 0, i = c, n = f.end;
  }
  return e;
}
function Ou(t, e) {
  return Mt(
    t.center.x + t.axisX.x * Math.cos(e) + t.axisY.x * Math.sin(e),
    t.center.y + t.axisX.y * Math.cos(e) + t.axisY.y * Math.sin(e)
  );
}
function Au(t, e, n, r) {
  const s = -t + 3 * e - 3 * n + r, i = 2 * (t - 2 * e + n), o = e - t;
  if (Math.abs(s) < Number.EPSILON * Math.max(1, Math.abs(i), Math.abs(o))) return i ? [-o / i] : [];
  const a = i * i - 4 * s * o;
  if (a < 0) return [];
  const u = Math.sqrt(a);
  return [(-i - u) / (2 * s), (-i + u) / (2 * s)];
}
function Tu(t, e) {
  const n = At(t.start, t.first, e), r = At(t.first, t.second, e), s = At(t.second, t.end, e);
  return At(At(n, r, e), At(r, s, e), e);
}
function Mu(t) {
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, s = -1 / 0;
  function i(o) {
    e = Math.min(e, o.x), r = Math.max(r, o.x), n = Math.min(n, o.y), s = Math.max(s, o.y);
  }
  t.length || i(Mt(0, 0));
  for (const o of t)
    if (i(o.end), o.kind !== "move") {
      i(o.start);
      for (const a of ["x", "y"])
        if (o.kind === "cubic")
          for (const u of Au(o.start[a], o.first[a], o.second[a], o.end[a]))
            u > 0 && u < 1 && i(Tu(o, u));
        else {
          const u = Math.atan2(o.axisY[a], o.axisX[a]);
          for (const d of [u, u + Math.PI])
            (Math.sign(o.sweep) * (d - o.angle) % Ee + Ee) % Ee <= Math.abs(o.sweep) && i(Ou(o, d));
        }
    }
  return { x: e, y: n, x2: r, y2: s, width: r - e, height: s - n, cx: (e + r) / 2, cy: (n + s) / 2 };
}
function Iu(t) {
  return Mu(Su(t));
}
const Eu = 10, Vt = (t) => String(Math.round(t * 1e3) / 1e3);
function ns(t, e, n = Eu) {
  const r = Math.max(0, Number(t) || 0), s = Math.max(0, Number(e) || 0), i = Math.max(0, Math.min(Number(n) || 0, r / 2, s / 2));
  if (!i) return `M 0 0 H ${Vt(r)} V ${Vt(s)} H 0 Z`;
  const o = Vt(i), a = (u, d) => `A ${o} ${o} 0 0 1 ${Vt(u)} ${Vt(d)}`;
  return [
    `M ${o} 0`,
    `H ${Vt(r - i)}`,
    a(r, i),
    `V ${Vt(s - i)}`,
    a(r - i, s),
    `H ${o}`,
    a(0, s - i),
    `V ${o}`,
    a(i, 0),
    "Z"
  ].join(" ");
}
const nt = /* @__PURE__ */ new Map();
nt.set("rectangle", {
  path: "M 0 0 H 100 V 60 H 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
nt.set("roundedrectangle", {
  path: ns(100, 60),
  defaultWidth: 100,
  defaultHeight: 60,
  hasRounding: !0,
  viewBox: "0 0 100 60",
  pathAt: (t, e) => ns(t, e)
});
nt.set("ellipse", {
  path: "M 50 0 A 50 30 0 1 1 50 60 A 50 30 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
nt.set("circle", {
  path: "M 50 0 A 50 50 0 1 1 50 100 A 50 50 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
nt.set("star", {
  path: "M 50 0 L 61.8 38.2 L 100 38.2 L 69.1 61.8 L 80.9 100 L 50 76.4 L 19.1 100 L 30.9 61.8 L 0 38.2 L 38.2 38.2 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
nt.set("triangle", {
  path: "M 50 0 L 100 87 L 0 87 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87"
});
nt.set("pentagon", {
  path: "M 50 0 L 97.6 34.5 L 79.4 90.5 L 20.6 90.5 L 2.4 34.5 Z",
  defaultWidth: 100,
  defaultHeight: 95,
  viewBox: "0 0 100 95"
});
nt.set("hexagon", {
  path: "M 25 0 L 75 0 L 100 43.3 L 75 86.6 L 25 86.6 L 0 43.3 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87"
});
nt.set("octagon", {
  path: "M 29.3 0 L 70.7 0 L 100 29.3 L 100 70.7 L 70.7 100 L 29.3 100 L 0 70.7 L 0 29.3 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
nt.set("trapezium", {
  path: "M 20 0 L 80 0 L 100 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
nt.set("parallelogram", {
  path: "M 20 0 L 100 0 L 80 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
nt.set("rarrow", {
  path: "M 0 15 L 70 15 L 70 0 L 100 30 L 70 60 L 70 45 L 0 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
nt.set("larrow", {
  path: "M 100 15 L 30 15 L 30 0 L 0 30 L 30 60 L 30 45 L 100 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
nt.set("diamond", {
  path: "M 50 0 L 100 50 L 50 100 L 0 50 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
nt.set("stickynote", {
  path: "M1 1l18 0.1l-0.1 17.8s-15.5 0.4-17.6-1c-0.4-2.1-0.3-16.9-0.3-16.9z",
  defaultWidth: 108,
  defaultHeight: 108,
  viewBox: "1 1 18 18"
});
function Nu() {
  return Array.from(nt.keys());
}
const Kt = "0.6s cubic-bezier(0.4, 0, 0.2, 1) both", Pu = {
  mystery: {
    id: "sb-mystery",
    types: ["text", "vect"],
    display: "Mystery",
    description: "Gentle fade in with a subtle zoom",
    css: `.sb-animation-mystery{animation:sb-mystery ${Kt}}@keyframes sb-mystery{0%{opacity:0;transform:scale(1.2)}50%{opacity:.5;transform:scale(1.1)}100%{opacity:1;transform:scale(1)}}`
  },
  fadeSlideUp: {
    id: "sb-fade-slide-up",
    types: ["text", "vect"],
    display: "Fade up",
    description: "Smooth upward entrance",
    css: `.sb-animation-fadeSlideUp{animation:sb-fade-slide-up ${Kt}}@keyframes sb-fade-slide-up{0%{opacity:0;transform:translateY(100%) rotateX(40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  fadeSlideDown: {
    id: "sb-fade-slide-down",
    types: ["text", "vect"],
    display: "Fade down",
    description: "Smooth downward entrance",
    css: `.sb-animation-fadeSlideDown{animation:sb-fade-slide-down ${Kt}}@keyframes sb-fade-slide-down{0%{opacity:0;transform:translateY(-100%) rotateX(-40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  bumpUpIn: {
    id: "sb-bump-up-in",
    types: ["text", "vect"],
    display: "Bump up",
    description: "Playful bounce from below",
    css: `.sb-animation-bumpUpIn{animation:sb-bump-up-in ${Kt}}@keyframes sb-bump-up-in{0%{opacity:0;transform:scale(.8) rotate(-3deg) translateY(100%)}55%{opacity:.8;transform:scale(1.1) rotate(2deg) translateY(-20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
  },
  bumpDownIn: {
    id: "sb-bump-down-in",
    types: ["text", "vect"],
    display: "Bump down",
    description: "Playful bounce from above",
    css: `.sb-animation-bumpDownIn{animation:sb-bump-down-in ${Kt}}@keyframes sb-bump-down-in{0%{opacity:0;transform:scale(.8) rotate(3deg) translateY(-100%)}55%{opacity:.8;transform:scale(1.1) rotate(-2deg) translateY(20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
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
    css: `.sb-animation-smoke{animation:sb-smoke ${Kt}}@keyframes sb-smoke{0%{opacity:0;transform:scale(1.5) rotate(5deg);filter:blur(10px)}55%{opacity:.75;transform:scale(1.1) rotate(-2deg);filter:blur(3px)}100%{opacity:1;transform:scale(1);filter:blur(0)}}`
  },
  fractured: {
    id: "sb-fractured",
    types: ["text", "vect"],
    display: "Fractured",
    description: "Sharp geometric reveal",
    css: `.sb-animation-fractured{animation:sb-fractured ${Kt}}@keyframes sb-fractured{0%{opacity:0;clip-path:polygon(50% 50%,50% 50%,50% 50%);transform:rotate(45deg) scale(.3)}55%{opacity:.7;clip-path:polygon(10% 0,90% 0,100% 100%,0 100%);transform:rotate(-8deg) scale(1.1)}100%{opacity:1;clip-path:polygon(0 0,100% 0,100% 100%,0 100%);transform:rotate(0) scale(1)}}`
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
};
function Cu() {
  return { ...Pu };
}
function L(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
const ju = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i, Lu = /^https?:\/\/[^\s]+$/i, $i = 2e3, Ru = /^[A-Za-z0-9_-]{1,64}$/;
function hn(t, e) {
  if (typeof e != "string") return;
  const n = e.trim().toLowerCase();
  return t.find((r) => r.toLowerCase() === n);
}
function U(t, e, n) {
  switch (t.type) {
    case "string":
      return e === null && t.nullable ? null : typeof e != "string" ? `${n} must be a string.` : e.length > t.maxLength ? `${n} must be at most ${t.maxLength} characters.` : t.minLength && e.trim().length < t.minLength ? `${n} must not be empty.` : null;
    case "number":
      return typeof e != "number" || !Number.isFinite(e) || e < t.min || e > t.max ? `${n} must be a number from ${t.min} to ${t.max}.` : null;
    case "boolean":
      return typeof e == "boolean" ? null : `${n} must be true or false.`;
    case "enum":
      return e === null && t.nullable || (t.caseless ? hn(t.values, e) : t.values.find((s) => s === e)) !== void 0 ? null : `${n} must be one of: ${t.values.join(", ")}.`;
    case "shape": {
      if (e && typeof e == "object" && !Array.isArray(e)) {
        const r = gr(e);
        return r.ok ? null : `${n} is not a usable custom shape: ${r.message}`;
      }
      return hn(t.values, e) !== void 0 ? null : `${n} must be one of: ${t.values.join(", ")} (or a custom shape {name, d, fillRule}).`;
    }
    case "list":
      return Array.isArray(e) && e.every((r) => typeof r == "string" && t.values.includes(r)) && new Set(e).size === e.length ? null : `${n} must be a list of different values from: ${t.values.join(", ")} (or an empty list).`;
    case "color":
      return typeof e == "string" && ju.test(e.trim()) ? null : `${n} must be a colour such as #336699 or rgb(51, 102, 153).`;
    case "point":
      return L(e) && Object.keys(e).every((r) => r === "x" || r === "y") && [e.x, e.y].every((r) => typeof r == "number" && Number.isFinite(r) && Math.abs(r) <= 1e6) ? null : `${n} must be a point {x, y} with numbers from -1000000 to 1000000.`;
    case "object":
      return L(e) ? null : `${n} must be an object.`;
    case "url":
      return e === null && t.nullable || typeof e == "string" && e.length <= $i && Lu.test(e.trim()) ? null : `${n} must be an http or https address${t.nullable ? ", or null to remove it" : ""}.`;
    case "id":
      return e === null && t.nullable || typeof e == "string" && Ru.test(e) ? null : `${n} must be 1 to 64 letters, digits, _ or -${t.nullable ? ", or null" : ""}.`;
    case "custom":
      return t.check(e, n);
  }
}
function rt(t) {
  switch (t.type) {
    case "string":
      return { type: t.nullable ? ["string", "null"] : "string", maxLength: t.maxLength, ...t.minLength ? { minLength: t.minLength } : {} };
    case "number":
      return { type: "number", minimum: t.min, maximum: t.max };
    case "boolean":
      return { type: "boolean" };
    case "enum":
      return t.nullable ? { type: ["string", "null"], enum: [...t.values, null] } : { type: "string", enum: [...t.values] };
    case "shape":
      return { oneOf: [{ type: "string", enum: [...t.values] }, zu()] };
    case "list":
      return { type: "array", items: { type: "string", enum: [...t.values] } };
    case "color":
      return { type: "string", maxLength: 64, description: "A CSS colour, such as #336699." };
    case "point":
      return {
        type: "object",
        additionalProperties: !1,
        required: ["x", "y"],
        properties: { x: { type: "number" }, y: { type: "number" } }
      };
    case "object":
      return { type: "object" };
    case "url":
      return {
        type: t.nullable ? ["string", "null"] : "string",
        maxLength: $i,
        pattern: "^https?://\\S+$",
        description: "An http or https address."
      };
    case "id":
      return { type: t.nullable ? ["string", "null"] : "string", pattern: "^[A-Za-z0-9_-]{1,64}$" };
    case "custom":
      return t.schema;
  }
}
function zu() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["name", "d"],
    description: "A custom shape: one SVG path (several closed parts and holes allowed, no markup), as shapes.generate or shapes.list return it.",
    properties: {
      name: { type: "string", minLength: 1, maxLength: An.maxName },
      d: { type: "string", minLength: 1, maxLength: An.maxInput, description: "Path data: commands and plain numbers only." },
      fillRule: { type: "string", enum: ["nonzero", "evenodd"], description: "evenodd when the shape has holes." },
      ref: {
        type: "object",
        additionalProperties: !1,
        required: ["id"],
        description: "The shape library entry it came from.",
        properties: { id: { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" }, name: { type: "string", maxLength: An.maxName } }
      }
    }
  };
}
function Du(t) {
  return Array.isArray(t.oneOf) && t.oneOf[0]?.type === "string" && t.oneOf[0]?.enum ? { ...t.oneOf[0], ...Object.fromEntries(Object.entries(t).filter(([e]) => e !== "oneOf")) } : t;
}
const Si = ["linear", "radial"], sr = Object.freeze({ minStops: 2, maxStops: 8 }), qu = ["e0", "e1", "e2", "e3", "e4"], vd = Object.freeze({
  e0: [],
  e1: [{ dx: 0, dy: 1, blur: 1, opacity: 0.08 }, { dx: 0, dy: 4, blur: 6, opacity: 0.08 }],
  e2: [{ dx: 0, dy: 2, blur: 2, opacity: 0.08 }, { dx: 0, dy: 8, blur: 12, opacity: 0.1 }],
  e3: [{ dx: 0, dy: 3, blur: 3, opacity: 0.1 }, { dx: 0, dy: 14, blur: 20, opacity: 0.12 }],
  e4: [{ dx: 0, dy: 4, blur: 4, opacity: 0.12 }, { dx: 0, dy: 22, blur: 32, opacity: 0.14 }]
}), ir = 4, ln = [100, 200, 300, 400, 500, 600, 700, 800, 900], Bu = ["normal", "italic"], rs = ["none", "uppercase", "lowercase", "capitalize"], Fu = ["proportional", "tabular"], Bt = Object.freeze({
  /** letterSpacing in em: -0.1 (tight display titles) to 1 (tracked kickers). */
  letterSpacingMin: -0.1,
  letterSpacingMax: 1,
  /** lineHeight as a multiple of the font size (the engine's default is 1.3). */
  lineHeightMin: 0.8,
  lineHeightMax: 3
}), or = ["meet", "slice", "none"], ar = [
  "xMinYMin",
  "xMidYMin",
  "xMaxYMin",
  "xMinYMid",
  "xMidYMid",
  "xMaxYMid",
  "xMinYMax",
  "xMidYMax",
  "xMaxYMax"
], yt = Object.freeze({
  /** Characters of markup one artwork note may hold, after sanitizing. */
  maxChars: 12e4,
  maxElements: 1500,
  maxTokens: 16,
  /** A token name: data-sb-token-fill="sky" etc. */
  tokenName: /^[a-z][a-z0-9-]{0,23}$/
}), Oi = Object.freeze([
  "svg",
  "g",
  "defs",
  "title",
  "desc",
  "path",
  "rect",
  "circle",
  "ellipse",
  "line",
  "polyline",
  "polygon",
  "linearGradient",
  "radialGradient",
  "stop",
  "clipPath",
  "mask",
  "pattern",
  "filter",
  "feGaussianBlur",
  "feDropShadow",
  "feOffset",
  "feFlood",
  "feComposite",
  "feMerge",
  "feMergeNode",
  "feBlend",
  "feColorMatrix",
  "feTurbulence"
]), ss = [
  "title",
  "subtitle",
  "kicker",
  "body",
  "stat",
  "label",
  "callout",
  "badge",
  "icon",
  "art",
  "hero",
  "chart-mark",
  "legend",
  "divider",
  "source",
  "footer",
  "card",
  "frame",
  "background"
], kd = ["canvas", "portable", "designTools"], $d = 3 * 1024 * 1024, Yu = "#0b1220", de = Object.freeze({ minRadius: 1, maxRadius: 60 }), Gu = ["type", "angle", "center", "radius", "stops"], Hu = ["offset", "color", "opacity"], Uu = ["color", "radius", "opacity"], Wu = (t) => typeof t == "number" && Number.isFinite(t), ne = (t, e, n) => Wu(t) && t >= e && t <= n;
function Xu(t, e) {
  if (!L(t)) return `${e} must be an object {offset, color, opacity?}.`;
  const n = Object.keys(t).find((s) => !Hu.includes(s));
  if (n) return `${e} has an unknown field: ${n}.`;
  if (!ne(t.offset, 0, 1)) return `${e}.offset must be a number from 0 to 1.`;
  const r = U({ type: "color" }, t.color, `${e}.color`);
  return r || (t.opacity !== void 0 && !ne(t.opacity, 0, 1) ? `${e}.opacity must be a number from 0 to 1.` : null);
}
function Ai(t, e) {
  const { minStops: n, maxStops: r } = sr;
  if (!Array.isArray(t) || t.length < n || t.length > r)
    return `${e} must list ${n} to ${r} stops {offset, color, opacity?}.`;
  for (let s = 0; s < t.length; s++) {
    const i = Xu(t[s], `${e}[${s}]`);
    if (i) return i;
    if (s > 0 && t[s].offset < t[s - 1].offset) return `${e} must be in ascending offset order (${e}[${s}] comes before the stop above it).`;
  }
  return null;
}
function Vu(t, e) {
  if (t === null) return null;
  if (!L(t)) return `${e} must be a gradient {type, stops, angle?, center?, radius?}, or null to remove it.`;
  const n = Object.keys(t).find((i) => !Gu.includes(i));
  if (n) return `${e} has an unknown field: ${n}.`;
  const r = U({ type: "enum", values: Si }, t.type, `${e}.type`);
  if (r) return r;
  const s = Ai(t.stops, `${e}.stops`);
  if (s) return s;
  if (t.type === "linear") {
    if (t.center !== void 0 || t.radius !== void 0) return `${e}: center and radius are for a radial gradient only.`;
    if (t.angle !== void 0 && !(Number.isInteger(t.angle) && t.angle >= 0 && t.angle <= 359))
      return `${e}.angle must be a whole number of degrees from 0 to 359.`;
  } else {
    if (t.angle !== void 0) return `${e}: angle is for a linear gradient only.`;
    if (t.center !== void 0) {
      const i = t.center;
      if (!L(i) || Object.keys(i).some((o) => o !== "x" && o !== "y") || !ne(i.x, 0, 1) || !ne(i.y, 0, 1))
        return `${e}.center must be {x, y}, each a number from 0 to 1.`;
    }
    if (t.radius !== void 0 && !ne(t.radius, 0.05, 1.5)) return `${e}.radius must be a number from 0.05 to 1.5.`;
  }
  return null;
}
function Ku(t, e) {
  if (t === null) return null;
  if (!L(t)) return `${e} must be a glow {color, radius, opacity}, or null to remove it.`;
  const n = Object.keys(t).find((s) => !Uu.includes(s));
  if (n) return `${e} has an unknown field: ${n}.`;
  const r = U({ type: "color" }, t.color, `${e}.color`);
  return r || (ne(t.radius, de.minRadius, de.maxRadius) ? ne(t.opacity, 0, 1) ? null : `${e}.opacity must be a number from 0 to 1.` : `${e}.radius must be a number from ${de.minRadius} to ${de.maxRadius}.`);
}
function Ti() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["offset", "color"],
    properties: {
      offset: { type: "number", minimum: 0, maximum: 1, description: "Where the stop sits, 0 to 1; stops in ascending order." },
      color: rt({ type: "color" }),
      opacity: { type: "number", minimum: 0, maximum: 1 }
    }
  };
}
function Zu() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["type", "stops"],
    description: "A gradient fill that wins over backgroundColor (which stays the plain fallback color), or null to remove it. Linear: angle in whole degrees clockwise from left to right (90 runs top to bottom). Radial: center {x, y} and radius as shares of the note's box.",
    properties: {
      type: { type: "string", enum: [...Si] },
      angle: { type: "integer", minimum: 0, maximum: 359 },
      center: {
        type: "object",
        additionalProperties: !1,
        required: ["x", "y"],
        properties: { x: { type: "number", minimum: 0, maximum: 1 }, y: { type: "number", minimum: 0, maximum: 1 } }
      },
      radius: { type: "number", minimum: 0.05, maximum: 1.5 },
      stops: { type: "array", minItems: sr.minStops, maxItems: sr.maxStops, items: Ti() }
    }
  };
}
function Ju() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["color", "radius", "opacity"],
    description: "A soft colored glow around the note's shape, or null to remove it.",
    properties: {
      color: rt({ type: "color" }),
      radius: { type: "number", minimum: de.minRadius, maximum: de.maxRadius },
      opacity: { type: "number", minimum: 0, maximum: 1 }
    }
  };
}
const Qu = (t) => ({
  type: t.type,
  ...t.type === "linear" && t.angle !== void 0 ? { angle: t.angle } : {},
  ...t.type === "radial" && t.center ? { center: { x: t.center.x, y: t.center.y } } : {},
  ...t.type === "radial" && t.radius !== void 0 ? { radius: t.radius } : {},
  stops: t.stops.map((e) => ({ offset: e.offset, color: e.color.trim(), ...e.opacity !== void 0 ? { opacity: e.opacity } : {} }))
}), Ze = (t, e = (n) => n) => ({
  store: (n, r) => {
    r === null ? delete n[t] : n[t] = e(r);
  },
  read: (n) => n[t] ?? null
}), th = {
  fillGradient: {
    spec: () => ({ type: "custom", check: Vu, schema: Zu() }),
    description: "A linear or radial gradient fill with 2 to 8 stops, or null to remove it. It wins over backgroundColor, which stays the plain fallback color (text contrast and flat exports use it).",
    ...Ze("fillGradient", Qu)
  },
  elevation: {
    spec: () => ({ type: "enum", values: qu, nullable: !0 }),
    description: "A soft two-layer shadow under the note's shape, e0 (flat) to e4 (highest), or null for none.",
    ...Ze("elevation")
  },
  shadowColor: {
    spec: () => ({ type: "custom", check: (t, e) => t === null ? null : U({ type: "color" }, t, e), schema: { ...rt({ type: "color" }), type: ["string", "null"] } }),
    description: `The color of the elevation shadow (default ${Yu}), or null for the default.`,
    ...Ze("shadowColor", (t) => t.trim())
  },
  glow: {
    spec: () => ({ type: "custom", check: Ku, schema: Ju() }),
    description: "A soft colored glow around the note's shape {color, radius 1 to 60, opacity 0 to 1}, or null to remove it.",
    ...Ze("glow", (t) => ({ color: t.color.trim(), radius: t.radius, opacity: t.opacity }))
  }
}, ce = (t) => ({
  store: (e, n) => {
    e[t] = n;
  }
});
function eh(t) {
  if (typeof t == "number" && ln.includes(t)) return t;
  if (typeof t == "string") {
    const e = t.trim().toLowerCase();
    if (e === "bold") return 700;
    const n = Number(e);
    if (ln.includes(n)) return n;
  }
  return 400;
}
const is = (t, e, n) => typeof t == "number" && Number.isFinite(t) && t >= e && t <= n, nh = {
  fontWeight: {
    spec: () => ({
      type: "custom",
      check: (t, e) => typeof t == "number" && ln.includes(t) ? null : `${e} must be a font weight from 100 to 900 in steps of 100 (400 is regular, 700 bold).`,
      schema: { type: "integer", enum: [...ln] }
    }),
    description: "Font weight, 100 to 900 in steps of 100 (400 regular, 600 semibold, 700 bold, 800 extra bold).",
    ...ce("fontWeight"),
    read: (t) => eh(t.fontWeight)
  },
  fontStyle: {
    spec: () => ({ type: "enum", values: Bu }),
    description: "normal or italic.",
    ...ce("fontStyle"),
    read: (t) => t.fontStyle === "italic" ? "italic" : "normal"
  },
  letterSpacing: {
    spec: () => ({ type: "number", min: Bt.letterSpacingMin, max: Bt.letterSpacingMax }),
    description: "Space added between letters, in em: 0 is the font's own spacing, 0.08 to 0.14 suits tracked small capitals, -0.02 tight display titles.",
    ...ce("letterSpacing"),
    read: (t) => is(t.letterSpacing, Bt.letterSpacingMin, Bt.letterSpacingMax) ? t.letterSpacing : 0
  },
  lineHeight: {
    spec: () => ({ type: "number", min: Bt.lineHeightMin, max: Bt.lineHeightMax }),
    description: "Distance between lines as a multiple of the font size (1.3 by default).",
    ...ce("lineHeight"),
    read: (t) => is(t.lineHeight, Bt.lineHeightMin, Bt.lineHeightMax) ? t.lineHeight : 1.3
  },
  textTransform: {
    spec: () => ({ type: "enum", values: rs }),
    description: "Draw the text in capitals (uppercase), small letters (lowercase) or with each word capitalized. The stored text is kept as written.",
    ...ce("textTransform"),
    read: (t) => rs.includes(t.textTransform) ? t.textTransform : "none"
  },
  numeric: {
    spec: () => ({ type: "enum", values: Fu }),
    description: "tabular draws every figure the same width, so numbers in a column or a counting stat line up.",
    ...ce("numeric"),
    read: (t) => t.numeric === "tabular" ? "tabular" : "proportional"
  }
}, cr = "http://www.w3.org/2000/svg", ur = "http://www.w3.org/1999/xlink", rh = new Set(Oi), sh = /* @__PURE__ */ new Set(["title", "desc"]), ih = /* @__PURE__ */ new Set([
  "id",
  // geometry
  "x",
  "y",
  "width",
  "height",
  "rx",
  "ry",
  "cx",
  "cy",
  "r",
  "fx",
  "fy",
  "fr",
  "x1",
  "y1",
  "x2",
  "y2",
  "d",
  "points",
  "pathLength",
  "transform",
  "viewBox",
  "preserveAspectRatio",
  // presentation
  "fill",
  "fill-opacity",
  "fill-rule",
  "stroke",
  "stroke-width",
  "stroke-opacity",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-dasharray",
  "stroke-dashoffset",
  "opacity",
  "color",
  "visibility",
  "display",
  "clip-path",
  "clip-rule",
  "mask",
  "filter",
  "stop-color",
  "stop-opacity",
  "offset",
  "vector-effect",
  "shape-rendering",
  "color-interpolation",
  "color-interpolation-filters",
  "paint-order",
  // gradients, patterns, clips and masks
  "gradientUnits",
  "gradientTransform",
  "spreadMethod",
  "href",
  "xlink:href",
  "clipPathUnits",
  "maskUnits",
  "maskContentUnits",
  "patternUnits",
  "patternContentUnits",
  "patternTransform",
  // filters
  "filterUnits",
  "primitiveUnits",
  "in",
  "in2",
  "result",
  "stdDeviation",
  "dx",
  "dy",
  "flood-color",
  "flood-opacity",
  "operator",
  "k1",
  "k2",
  "k3",
  "k4",
  "mode",
  "type",
  "values",
  "baseFrequency",
  "numOctaves",
  "seed",
  "stitchTiles",
  "edgeMode",
  // the root
  "xmlns",
  "xmlns:xlink",
  "version"
]), hr = {
  "data-sb-token-fill": null,
  "data-sb-token-stroke": null,
  "data-sb-token-stop": "stop"
}, oh = /^#[A-Za-z_][\w.-]{0,127}$/, os = /url\(\s*([^)]*?)\s*\)/gi, ah = /^#[A-Za-z_][\w.-]{0,127}$/, ch = /^[A-Za-z_][\w.-]{0,127}$/, uh = /(javascript|vbscript)\s*:|data\s*:|expression\s*\(|@import|<!|<\?/i, hh = /^[A-Za-z_][\w:.-]*$/, as = /([^\s=/>]+)\s*=\s*("([^"]*)"|'([^']*)')/y, cs = 64, us = yt.maxChars * 2;
class Dr extends Error {
}
const j = (t) => {
  throw new Dr(t);
}, hs = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
function ls(t, e) {
  return t.replace(/&([^;\s&]{1,12});|&/g, (n, r) => {
    if (!r) return j(`Artwork has a bare "&" in ${e}; write it as &amp;.`);
    if (hs[r] !== void 0) return hs[r];
    const s = /^#(x[0-9a-f]{1,6}|[0-9]{1,7})$/i.exec(r);
    if (s) {
      const i = s[1][0].toLowerCase() === "x" ? parseInt(s[1].slice(1), 16) : parseInt(s[1], 10);
      if (i > 0 && i <= 1114111 && !(i >= 55296 && i <= 57343)) return String.fromCodePoint(i);
    }
    return j(`Artwork uses the entity ${n} in ${e}, which is not allowed.`);
  });
}
const lh = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), dh = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function Mi(t) {
  let e = 0;
  const n = [], r = [];
  let s = 0;
  const i = t.length;
  for (; e < i; ) {
    const o = t.indexOf("<", e), a = o === -1 ? i : o;
    if (a > e) {
      const m = t.slice(e, a), y = r[r.length - 1];
      m.trim() && (y || j("Artwork must be one <svg> element, with nothing before or after it."), sh.has(y.name) || j(`Artwork has words inside <${y.name}>; only <title> and <desc> may hold words.`), y.children.push({ text: ls(m, `<${y.name}>`) })), e = a;
    }
    if (o === -1) break;
    if (t.startsWith("<!--", o)) {
      const m = t.indexOf("-->", o + 4);
      m === -1 && j("Artwork has a comment that never ends."), e = m + 3;
      continue;
    }
    if (t.startsWith("<?xml", o) && !r.length && !n.length) {
      const m = t.indexOf("?>", o);
      m === -1 && j("Artwork has an XML declaration that never ends."), e = m + 2;
      continue;
    }
    if (t.startsWith("<!", o) || t.startsWith("<?", o)) {
      const m = t.startsWith("<![CDATA[", o) ? "a CDATA section" : t.startsWith("<!DOCTYPE", o) || t.startsWith("<!doctype", o) ? "a doctype" : "a processing instruction";
      j(`Artwork may not contain ${m}.`);
    }
    if (t[o + 1] === "/") {
      const m = t.indexOf(">", o);
      m === -1 && j("Artwork has a closing tag that never ends.");
      const y = t.slice(o + 2, m).trim(), x = r.pop();
      (!x || x.name !== y) && j(`Artwork closes </${y}> where ${x ? `</${x.name}>` : "nothing"} was expected.`), e = m + 1;
      continue;
    }
    let u = o + 1;
    const d = /^[^\s/>]+/.exec(t.slice(u, u + 200));
    d || j("Artwork has a tag without a name.");
    const f = d[0];
    u += f.length, hh.test(f) || j(`Artwork has a tag with an unreadable name: <${f.slice(0, 40)}>.`), rh.has(f) || j(`Artwork may not contain <${f}>. Allowed: ${Oi.join(", ")}.`), r.length === 0 && n.length > 0 && j("Artwork must be one <svg> element, with nothing before or after it."), r.length === 0 && f !== "svg" && j(`Artwork must start with <svg>, not <${f}>.`), r.length >= cs && j(`Artwork nests deeper than ${cs} levels.`), s += 1, s > yt.maxElements && j(`Artwork has more than ${yt.maxElements} elements.`);
    const c = { name: f, attrs: [], children: [] }, h = /* @__PURE__ */ new Set();
    let l = !1;
    for (; ; ) {
      for (; u < i && /\s/.test(t[u]); ) u++;
      if (u >= i && j(`Artwork has a <${f}> tag that never ends.`), t[u] === ">") {
        u++;
        break;
      }
      if (t[u] === "/" && t[u + 1] === ">") {
        u += 2, l = !0;
        break;
      }
      as.lastIndex = u;
      const m = as.exec(t);
      m || j(`Artwork has an attribute on <${f}> without a quoted value.`);
      const y = m[1], x = m[3] ?? m[4] ?? "";
      u += m[0].length, h.has(y) && j(`Artwork gives <${f}> the attribute ${y} twice.`), h.add(y), c.attrs.push([y, fh(f, y, ls(x, `${y} on <${f}>`))]);
    }
    const b = r[r.length - 1];
    b ? b.children.push(c) : n.push(c), l || r.push(c), e = u;
  }
  return r.length && j(`Artwork never closes <${r[r.length - 1].name}>.`), n.length !== 1 && j("Artwork must be one <svg> element."), n[0];
}
function fh(t, e, n) {
  const r = e.toLowerCase();
  if (r.startsWith("on") && j(`Artwork may not carry event attributes (${e} on <${t}>).`), (r === "style" || r === "class") && j(`Artwork may not use ${r} attributes (on <${t}>); use presentation attributes such as fill and stroke.`), e in hr) {
    const s = hr[e];
    return s && t !== s && j(`${e} goes on <${s}> only (found on <${t}>).`), yt.tokenName.test(n) || j(`Artwork token name "${n.slice(0, 40)}" must be 1 to 24 of a-z, 0-9 and -, starting with a letter.`), n;
  }
  if (ih.has(e) || j(`Artwork may not use the attribute ${e} (on <${t}>).`), e === "xmlns")
    return n !== cr && j(`Artwork's xmlns must be ${cr}.`), n;
  if (e === "xmlns:xlink")
    return n !== ur && j(`Artwork's xmlns:xlink must be ${ur}.`), n;
  if (e === "id")
    return ch.test(n) || j(`Artwork id "${n.slice(0, 40)}" must start with a letter or _ and use only letters, digits, _, . and -.`), n;
  if (e === "href" || e === "xlink:href")
    return oh.test(n) || j(`Artwork may link only to its own parts (#id); ${e} on <${t}> points elsewhere.`), n;
  if (uh.test(n) && j(`Artwork's ${e} on <${t}> holds a script, data or import address, which is not allowed.`), /url\s*\(/i.test(n)) {
    for (const s of n.matchAll(os)) {
      const i = s[1].replace(/^['"]|['"]$/g, "");
      ah.test(i) || j(`Artwork may use url() only for its own parts, as url(#id); ${e} on <${t}> points elsewhere.`);
    }
    (n.match(/url\s*\(/gi) || []).length !== (n.match(os) || []).length && j(`Artwork's ${e} on <${t}> has an unfinished url().`);
  }
  return n;
}
function Ii(t) {
  const e = t.attrs.map(([r, s]) => ` ${r}="${lh(s)}"`).join("");
  if (!t.children.length) return `<${t.name}${e}/>`;
  const n = t.children.map((r) => "text" in r ? dh(r.text) : Ii(r)).join("");
  return `<${t.name}${e}>${n}</${t.name}>`;
}
const ds = (t, e) => t.attrs.find(([n]) => n === e)?.[1];
function ph(t) {
  const e = ds(t, "viewBox");
  if (e !== void 0) {
    const i = e.trim().split(/[\s,]+/).map(Number);
    return i.length !== 4 || !i.every(Number.isFinite) || i[2] <= 0 || i[3] <= 0 ? j(`Artwork's viewBox "${e.slice(0, 60)}" must be four numbers with a positive width and height.`) : i;
  }
  const n = (i) => {
    const o = ds(t, i), a = o !== void 0 ? /^\s*(\d+(?:\.\d+)?)\s*(px)?\s*$/.exec(o) : null;
    return a ? Number(a[1]) : NaN;
  }, r = n("width"), s = n("height");
  return Number.isFinite(r) && Number.isFinite(s) && r > 0 && s > 0 ? [0, 0, r, s] : j("Artwork needs a viewBox (or a width and height in plain numbers) so it can be fitted to its note.");
}
function Ei(t, e = /* @__PURE__ */ new Set()) {
  for (const [n, r] of t.attrs) n in hr && e.add(r);
  for (const n of t.children) "text" in n || Ei(n, e);
  return e;
}
function Ni(t) {
  return t.attrs.some(([e]) => e === "xlink:href") || t.children.some((e) => !("text" in e) && Ni(e));
}
function Sd(t) {
  try {
    return Mi(t);
  } catch (e) {
    if (e instanceof Dr) return null;
    throw e;
  }
}
function Pi(t) {
  if (typeof t != "string" || !t.trim()) return { ok: !1, message: "Artwork must be SVG markup: one <svg> element." };
  if (t.length > us) return { ok: !1, message: `Artwork is longer than ${us} characters.` };
  try {
    const e = Mi(t.replace(/^﻿/, "")), n = ph(e), r = Ei(e);
    r.size > yt.maxTokens && j(`Artwork uses ${r.size} token names; at most ${yt.maxTokens} are allowed.`);
    const s = e.attrs.filter(([o]) => o !== "xmlns" && o !== "xmlns:xlink");
    e.attrs = [["xmlns", cr], ...Ni(e) ? [["xmlns:xlink", ur]] : [], ...s];
    const i = Ii(e);
    return i.length > yt.maxChars && j(`Artwork is ${i.length} characters once cleaned; at most ${yt.maxChars} are allowed.`), { ok: !0, svg: i, viewBox: n };
  } catch (e) {
    if (e instanceof Dr) return { ok: !1, message: e.message };
    throw e;
  }
}
const mh = ["section", "slot", "index", "manual"], gh = /^[A-Za-z0-9_-]{1,64}$/, yh = /^[a-z0-9-]{1,40}$/, bh = (t) => !!t && typeof t == "object" && !Array.isArray(t);
function Ci(t, e) {
  if (t === null) return null;
  if (!bh(t)) return `${e} must be an object {section, slot, index?, manual?}, or null.`;
  const n = Object.keys(t).filter((r) => !mh.includes(r));
  return n.length ? `${e} has an unknown field: ${n.join(", ")}.` : typeof t.section != "string" || !gh.test(t.section) ? `${e}.section must be 1 to 64 letters, digits, _ or -.` : typeof t.slot != "string" || !yh.test(t.slot) ? `${e}.slot must be 1 to 40 of a-z, 0-9 and -.` : t.index !== void 0 && !(Number.isInteger(t.index) && t.index >= 0 && t.index <= 999) ? `${e}.index must be a whole number from 0 to 999.` : t.manual !== void 0 && typeof t.manual != "boolean" ? `${e}.manual must be true or false.` : null;
}
const wh = (t) => t !== null && Ci(t, "part") === null, xh = ["svg", "fit", "align", "tokens"];
function _h(t, e) {
  if (t === null) return null;
  if (!L(t)) return `${e} must be an object {svg, fit?, align?, tokens?}, or null.`;
  const n = Object.keys(t).filter((s) => !xh.includes(s));
  if (n.length) return `${e} has an unknown field: ${n.join(", ")}.`;
  if (t.fit !== void 0 && !or.includes(t.fit)) return `${e}.fit must be one of: ${or.join(", ")}.`;
  if (t.align !== void 0 && !ar.includes(t.align)) return `${e}.align must be one of: ${ar.join(", ")}.`;
  if (t.tokens !== void 0) {
    if (!L(t.tokens)) return `${e}.tokens must be an object of token names and colors.`;
    const s = Object.entries(t.tokens);
    if (s.length > yt.maxTokens) return `${e}.tokens may name at most ${yt.maxTokens} tokens.`;
    for (const [i, o] of s) {
      if (!yt.tokenName.test(i)) return `${e}.tokens has the name "${i.slice(0, 40)}"; a token name is 1 to 24 of a-z, 0-9 and -, starting with a letter.`;
      const a = U({ type: "color" }, o, `${e}.tokens.${i}`);
      if (a) return a;
    }
  }
  if (typeof t.svg != "string") return `${e}.svg must be SVG markup: one <svg> element.`;
  const r = Pi(t.svg);
  return r.ok ? null : `${e}.svg is not usable: ${r.message}`;
}
function vh() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["svg"],
    properties: {
      svg: {
        type: "string",
        maxLength: yt.maxChars,
        description: "One <svg> element with a viewBox: paths, shapes, gradients, clip paths, masks and filters only. No script, style, class, text, image or links outside it."
      },
      fit: { type: "string", enum: [...or], description: "meet shows it whole (the default), slice fills the note and crops, none stretches." },
      align: { type: "string", enum: [...ar], description: "Where it sits when it does not fill the note (default xMidYMid)." },
      tokens: {
        type: "object",
        description: "Colors for the markup's token slots (data-sb-token-fill, -stroke, -stop), by token name.",
        additionalProperties: { type: "string", maxLength: 64 }
      }
    }
  };
}
function kh() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["section", "slot"],
    properties: {
      section: { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" },
      slot: { type: "string", pattern: "^[a-z0-9-]{1,40}$" },
      index: { type: "integer", minimum: 0, maximum: 999 },
      manual: { type: "boolean" }
    }
  };
}
const $h = {
  artwork: {
    spec: () => ({ type: "custom", check: _h, schema: vh() }),
    description: "Vector artwork that fills the note: {svg, fit?, align?, tokens?}. The markup is checked and kept as drawn; tokens recolor its token slots. null takes it off. Reads give its fit, alignment, tokens, viewBox and size, not the markup.",
    store: (t, e) => {
      if (e === null) {
        delete t.svgContent, delete t.artwork;
        return;
      }
      const n = Pi(e.svg);
      if (!n.ok) return;
      const r = {
        fit: e.fit ?? "meet",
        align: e.align ?? "xMidYMid",
        tokens: Object.fromEntries(Object.entries(e.tokens ?? {}).map(([s, i]) => [s, i.trim()])),
        viewBox: n.viewBox,
        v: 1
      };
      t.svgContent = n.svg, t.artwork = r;
    },
    read: (t) => {
      const e = t.artwork;
      return !L(e) || typeof t.svgContent != "string" ? null : { fit: e.fit, align: e.align, tokens: { ...e.tokens || {} }, viewBox: Array.isArray(e.viewBox) ? [...e.viewBox] : null, chars: t.svgContent.length };
    }
  },
  role: {
    spec: () => ({ type: "enum", values: ss, nullable: !0 }),
    description: "What the note is in an infographic (title, stat, chart-mark, icon, art, source and so on). Kept in exports so design tools and screen readers can find it. null for none.",
    store: (t, e) => {
      e === null ? delete t.sbRole : t.sbRole = e;
    },
    read: (t) => ss.includes(t.sbRole) ? t.sbRole : null
  },
  part: {
    spec: () => ({ type: "custom", check: Ci, schema: kh() }),
    description: "Which section of an infographic component the note belongs to, and its slot there: {section, slot, index?, manual?}. manual: a person placed it by hand, so a reflow keeps it. null for none.",
    store: (t, e) => {
      e === null ? delete t.sbPart : t.sbPart = { section: e.section, slot: e.slot, ...e.index !== void 0 ? { index: e.index } : {}, ...e.manual !== void 0 ? { manual: e.manual } : {} };
    },
    read: (t) => wh(t.sbPart) ? { ...t.sbPart } : null
  }
}, lr = Object.freeze({
  color: "showColorTab",
  text: "showTextTab",
  shape: "showShapeTab",
  picture: "showImageTab",
  effects: "showEffectTab",
  ask: "showAITab"
}), fs = Object.keys(lr), ft = (t) => ({
  store: (e, n) => {
    e[t] = n;
  },
  read: (e) => e[t]
}), Sh = ["solid", "dashed", "dotted", "combo"], Oh = Object.freeze(["dropShadow", "blur", "outline", "postItNote", "pencil"]), Ah = ["front", "back"], Th = ["left", "middle", "right"], Mh = ["top", "middle", "bottom"], H = {
  text: { spec: () => ({ type: "string", maxLength: 1e4 }), description: "The note's text.", ...ft("text") },
  shape: {
    spec: (t) => ({ type: "shape", values: t.shapes }),
    description: "A shape registered with the engine (custom shapes read back as custom:<name>).",
    store: (t, e, n) => {
      if (delete t.ink, e && typeof e == "object") {
        const s = gr(e);
        s.ok && go(t, s.shape);
        return;
      }
      const r = hn(n.shapes, e);
      t.shape = r, t.vectorPath = r, t.shapeHint = r, delete t.fillRule, delete t.textBox, delete t.shapeRef;
    },
    // A custom outline reads as its name, never its (long) path.
    // A named shape (or a shapeHint like "rect") reads as itself, even when
    // the note also stores its drawn path.
    read: (t) => {
      const e = String(t.shape || t.shapeHint || t.vectorPath || "rectangle");
      if (e === "custom" || /^[Mm]/.test(e.trim())) {
        const n = t.shapeRef?.name;
        return typeof n == "string" && n ? `custom:${n}` : "custom";
      }
      return e;
    }
  },
  x: {
    spec: () => ({ type: "number", min: -1e6, max: 1e6 }),
    description: "Left edge on the canvas.",
    store: (t, e) => {
      t.xPos = e, delete t.x;
    },
    read: (t) => Number(t.xPos ?? t.x ?? 0)
  },
  y: {
    spec: () => ({ type: "number", min: -1e6, max: 1e6 }),
    description: "Top edge on the canvas.",
    store: (t, e) => {
      t.yPos = e, delete t.y;
    },
    read: (t) => Number(t.yPos ?? t.y ?? 0)
  },
  width: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Width in canvas units.", ...ft("width") },
  height: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Height in canvas units.", ...ft("height") },
  rotationAngle: {
    spec: () => ({ type: "number", min: -360, max: 360 }),
    description: "Rotation in degrees.",
    store: (t, e) => {
      t.rotate = { ...t.rotate || {}, rotationAngle: e }, delete t.rotationAngle;
    },
    read: (t) => Number(t.rotate?.rotationAngle ?? 0)
  },
  backgroundColor: { spec: () => ({ type: "color" }), description: "Fill colour.", ...ft("backgroundColor") },
  foregroundColor: {
    spec: () => ({ type: "color" }),
    description: "Text colour.",
    store: (t, e) => {
      t.foregroundColor = e, t.fontColor = e;
    },
    read: (t) => t.fontColor ?? t.foregroundColor
  },
  borderColor: { spec: () => ({ type: "color" }), description: "Border colour.", ...ft("borderColor") },
  borderWidth: { spec: () => ({ type: "number", min: 0, max: 100 }), description: "Border width.", ...ft("borderWidth") },
  borderOpacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Border opacity from 0 to 1.", ...ft("borderOpacity") },
  borderStyle: {
    spec: () => ({ type: "enum", values: Sh }),
    description: "Border line style.",
    ...ft("borderStyle")
  },
  opacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Note opacity from 0 to 1.", ...ft("opacity") },
  fontFamily: {
    spec: (t) => ({ type: "enum", values: t.fonts, caseless: !0 }),
    description: "A font this instance offers.",
    store: (t, e, n) => {
      t.fontFamily = hn(n.fonts, e);
    },
    read: (t) => t.fontFamily
  },
  fontSize: { spec: () => ({ type: "number", min: 1, max: 500 }), description: "Font size.", ...ft("fontSize") },
  textXAlign: { spec: () => ({ type: "enum", values: Th }), description: "Horizontal text alignment.", ...ft("textXAlign") },
  textYAlign: { spec: () => ({ type: "enum", values: Mh }), description: "Vertical text alignment.", ...ft("textYAlign") },
  animation: {
    spec: (t) => ({ type: "enum", values: t.animations, nullable: !0 }),
    description: "An entrance or looping animation, or null for none.",
    store: (t, e) => {
      t.animations = { ...t.animations || {}, vect: e ?? null };
    },
    read: (t) => t.animations?.vect ?? null
  },
  textOpacity: {
    spec: () => ({ type: "number", min: 0, max: 1 }),
    description: "Text opacity from 0 to 1.",
    store: (t, e) => {
      t.textOpacity = e;
    },
    // A note with none stored draws its text fully opaque (Node's default).
    read: (t) => t.textOpacity ?? 1
  },
  link: {
    spec: () => ({ type: "url", nullable: !0 }),
    description: "A web address the note opens (http or https), or null to remove it.",
    store: (t, e) => {
      e === null ? delete t.link : t.link = { show: !0, type: "url", data: `${e}`.trim() };
    },
    read: (t) => t.link?.show && t.link.type === "url" ? t.link.data : null
  },
  effect: {
    spec: (t) => ({ type: "enum", values: t.effects, nullable: !0 }),
    description: "A note effect such as dropShadow or postItNote, or null for none.",
    store: (t, e) => {
      t.filters = { ...t.filters || {}, vect: e ?? null };
    },
    read: (t) => t.filters?.vect ?? null
  },
  groupId: {
    spec: () => ({ type: "id", nullable: !0 }),
    description: "Notes sharing a groupId select and move as one group; null takes the note out of its group.",
    store: (t, e) => {
      e === null ? delete t.groupId : t.groupId = e;
    },
    read: (t) => t.groupId ?? null
  },
  templateCategory: {
    spec: () => ({ type: "string", minLength: 1, maxLength: 200, nullable: !0 }),
    description: "Only when asked to make a note a template's category heading: names the bucket the template's AI conversation files notes under, and presentations skip the note. Not for grouping or labelling notes by theme (use groupId or text). null makes it an ordinary note.",
    store: (t, e) => {
      e === null ? (t.isCategory = !1, delete t.categoryName) : (t.isCategory = !0, t.categoryName = `${e}`.trim());
    },
    // Read the way the template conversation reads it: a category has a name.
    read: (t) => t.isCategory === !0 && t.categoryName ? t.categoryName : null
  },
  hiddenControls: {
    spec: () => ({ type: "list", values: fs }),
    description: "Controls left off this note's style bar: color (fill and border), text (text colour, size, alignment, font), shape, picture, effects, ask. The list replaces the note's whole list, so to hide one more, send the ones already hidden (the summary lists them) plus it. An empty list shows them all. Chat and exec can still change the note.",
    store: (t, e) => {
      for (const [n, r] of Object.entries(lr)) t[r] = !e.includes(n);
    },
    read: (t) => fs.filter((e) => t[lr[e]] === !1)
  },
  locked: {
    spec: () => ({ type: "boolean" }),
    description: "A locked note cannot be moved, changed or deleted until it is unlocked.",
    store: (t, e) => {
      t.isLocked = e;
    },
    read: (t) => t.isLocked === !0
  },
  // Infographic keys (docs/infographics-engine-contract.md): paint is builder X's, type and
  // artwork builder Y's. Each lives in its own file so the two never edit this table.
  ...th,
  ...nh,
  ...$h
}, Xe = {
  order: {
    spec: { type: "enum", values: Ah },
    description: "Bring the note to the front or send it to the back."
  }
}, Ih = [...Object.keys(H), ...Object.keys(Xe)], Eh = /* @__PURE__ */ new Set(["text", "shape", "x", "y", "width", "height"]), qr = Object.keys(H).filter((t) => !Eh.has(t)), _e = [
  "add_nodes",
  "update_nodes",
  "delete_nodes",
  "duplicate_nodes",
  "connect_nodes",
  "disconnect_nodes",
  "update_connections",
  "arrange_nodes",
  "update_slate",
  "tidy_ink"
], _n = {
  add_nodes: ["kind", "count", "shape", "preset", "text", "ids", "x", "y", "width", "height", "placement", "style", "media", "photo", "ink"],
  update_nodes: ["kind", "target", "changes"],
  delete_nodes: ["kind", "target"],
  duplicate_nodes: ["kind", "target", "offset", "ids"],
  connect_nodes: ["kind", "from", "to", "ids", "style"],
  disconnect_nodes: ["kind", "from", "to", "connectionIds"],
  update_connections: ["kind", "from", "to", "connectionIds", "changes"],
  arrange_nodes: ["kind", "target", "layout", "gap"],
  update_slate: ["kind", "changes"],
  tidy_ink: ["kind", "target", "ids"]
}, ji = ["left", "right", "above", "below", "center"], Li = ["row", "column", "grid"], Nh = ["align-left", "align-center", "align-right", "align-top", "align-middle", "align-bottom"], Ph = ["distribute-horizontal", "distribute-vertical"], Br = ["row", "column", "grid", "circle", ...Nh, ...Ph, "tidy", "tree"], Fr = ["text", "sticky"], Ch = 75, jh = Object.freeze({ x: 20, y: 20 }), Lh = Object.freeze({
  operationsPerPlan: 50,
  notesPerAdd: 20,
  notesPerSlate: 1e3,
  connectorsPerOperation: 400,
  connectorsPerSlate: 5e3
}), Cn = /^(?!__free_)[A-Za-z0-9_-]{1,64}$/, ps = 200, Rh = Object.freeze([
  "Manrope",
  "Arial",
  "Times New Roman",
  "Georgia",
  "Courier Prime",
  "Indie Flower",
  "Abril Fatface",
  "Bangers",
  "Caveat",
  "EB Garamond",
  "Fredoka One",
  "Graduate",
  "Gravitas One",
  "IBM Plex Mono",
  "IBM Plex Sans",
  "IBM Plex Serif",
  "Lemon",
  "Lora",
  "Nixie One",
  "Noto Sans",
  "Open Sans",
  "Poppins",
  "PT Sans",
  "PT Sans Narrow",
  "PT Serif",
  "Permanent Marker",
  "Rammetto One",
  "Roboto",
  "Roboto Condensed",
  "Roboto Mono",
  "Roboto Slab",
  "Rubik",
  "Titan One",
  "Urbanist",
  // The presentation styles' faces (a slate that wears a style draws its notes in them).
  "Anton",
  "Space Grotesk",
  "Fraunces",
  "Inter"
]);
function vn(t = {}) {
  return {
    shapes: [...t.shapes ?? Nu()],
    fonts: [...t.fonts ?? Rh],
    animations: Object.keys(Cu()),
    effects: [...Oh]
  };
}
function kn(t = {}) {
  return { ...Lh, ...t.limits || {} };
}
class tt extends Error {
  constructor(e, n, r, s) {
    super(r), this.name = "OperationPlanError", this.code = e, this.status = n, s && (this.details = s);
  }
}
const zh = ["bezier", "orthogonal", "straight", "linear", "curved"], Dh = ["cubic", "quadratic"], qh = ["solid", "dashed", "dotted"], Bh = ["follow", "pinned"], ms = ["follow", "pinned", "top", "right", "bottom", "left"], Ut = {
  label: { spec: { type: "string", maxLength: 500 }, description: "Text shown on the connector." },
  lineColor: { spec: { type: "color" }, description: "Line colour." },
  lineWidth: { spec: { type: "number", min: 0.1, max: 100 }, description: "Line width." },
  lineOpacity: { spec: { type: "number", min: 0, max: 1 }, description: "Line opacity from 0 to 1." },
  lineType: { spec: { type: "enum", values: zh }, description: "Path style." },
  lineCurveType: { spec: { type: "enum", values: Dh }, description: "Curve type." },
  lineCurviness: { spec: { type: "number", min: 0, max: 1 }, description: "How much the line bends." },
  lineDash: { spec: { type: "enum", values: qh }, description: "Solid, dashed or dotted line." },
  labelPosition: {
    spec: { type: "number", min: 0.05, max: 0.95 },
    description: "Where the label sits along the line, from near its start (0.05) to near its end (0.95); the middle (0.5) when unset."
  },
  showParentArrow: { spec: { type: "boolean" }, description: "Arrowhead at the starting note." },
  showChildArrow: { spec: { type: "boolean" }, description: "Arrowhead at the far end." },
  ends: {
    spec: { type: "enum", values: Bh },
    description: "Both ends that are on notes: follow (each end takes the shortest way round its note as things move) or pinned (each end stays at the spot on its note's edge that faces the line's other end, where a following end sits)."
  },
  fromEnd: {
    spec: { type: "enum", values: ms },
    description: "The starting end: follow, pinned (at the spot on the note's edge facing the line's other end), or pinned to the middle of the note's top, right, bottom or left side."
  },
  toEnd: {
    spec: { type: "enum", values: ms },
    description: "The far end: follow, pinned (at the spot on the note's edge facing the line's other end), or pinned to the middle of the note's top, right, bottom or left side. Not for a free end."
  },
  toNote: {
    spec: { type: "string", minLength: 1, maxLength: 200 },
    description: "Reconnect the far end to this note (its id). A free end is attached to it. The connector keeps its id."
  },
  fromNote: {
    spec: { type: "string", minLength: 1, maxLength: 200 },
    description: "Reconnect the starting end to this note (its id); the connector then belongs to that note and keeps its id."
  },
  toPoint: {
    spec: { type: "point" },
    description: "Leave the far end free at this point on the canvas (a saved point that stays put). Detaches it from its note if it is on one; moves it if it is already free.",
    field: "targetPoint"
  },
  fromPoint: {
    spec: { type: "point" },
    description: "Leave the starting end free at this point. The connector then belongs to the note at its far end, its arrows kept as drawn. A connector keeps at least one end on a note."
  }
}, Yr = ["ends", "fromEnd", "toEnd", "toNote", "fromNote", "toPoint", "fromPoint"], Gr = Object.keys(Ut).filter((t) => !Yr.includes(t)), jn = { lineColor: "#333333", lineWidth: 3, lineType: "bezier" }, Re = "__free_", Ri = ["linear", "radial"], zi = ["horizontal", "vertical", "diagonal"], Hr = ["cover", "contain", "repeat"], dn = 0.8, Di = Object.freeze({ maxOpacity: 0.3, minFrequency: 0.2, maxFrequency: 2, maxSeed: 9999 }), qi = Object.freeze({ minRadius: 20, maxRadius: 5e3, maxCoordinate: 1e6 }), Bi = /^(https:\/\/[A-Za-z0-9.-]+(:\d{1,5})?(\/[A-Za-z0-9._~!$&*+,;=:@%\/?#-]*)?|\/(?!\/)[A-Za-z0-9._~%\/-]+)$/, Fi = 2e3;
function Fh(t) {
  return typeof t == "string" && t.length <= Fi && Bi.test(t) && !/(^|\/)\.\.(\/|$)/.test(t);
}
const Je = (t) => ({
  store: (e, n) => {
    e.options[t] = n;
  }
}), gs = (t) => ({
  store: (e, n) => {
    e.options.viewPort = { ...e.options.viewPort || {}, [t]: n };
  }
}), ge = {
  name: { spec: { type: "string", minLength: 1, maxLength: 200 }, description: "The slate's name.", ...Je("name") },
  description: { spec: { type: "string", maxLength: 5e3 }, description: "The slate's description.", ...Je("description") },
  background: {
    spec: { type: "object" },
    description: "Canvas background: {color, gradient?: {type, colors or stops, direction?, angle?}} or {color, picture: {url, fit?, dim?}}, either with grain? {opacity, frequency?, seed?} and glows? (up to 4 {x, y, radius, color, opacity} in canvas units). A picture is an https address or a file this app stored; dim (0 to 0.8) lays the color over it so notes stay readable.",
    store: (t, e) => {
      const n = { ...t.options.containerStyle || {}, ...Zh(e) };
      delete n.backgroundEffect;
      for (const s of Object.keys(n)) n[s] === void 0 && delete n[s];
      t.options.containerStyle = n;
      const r = t.options.style;
      if (L(r) && typeof r.id == "string") {
        const s = { ...L(r.overrides) ? r.overrides : {}, bg: e.color }, i = Jh(e);
        i ? s.background = i : delete s.background, t.options.style = { ...r, overrides: s };
      }
    }
  },
  style: {
    spec: { type: "object" },
    description: "The style the slate wears, as a record: {id, overrides?: {bg?, palette?, fonts?: {display?, body?}}, v?}, or null to take it off. The look itself lives in the slate's background, its notes and its style art (real notes the app writes with the style); sent alone, the app wears the whole style.",
    store: (t, e) => {
      e === null ? delete t.options.style : t.options.style = e;
    }
  },
  mindMapMode: {
    spec: { type: "boolean" },
    description: "Mind map mode: the slate's style colors notes by their depth in the connected tree.",
    ...Je("mindMapMode")
  },
  autoResizeNodesBasedOnText: {
    spec: { type: "boolean" },
    description: "Notes grow to fit their text while it is typed.",
    ...Je("autoResizeNodesBasedOnText")
  },
  showGrid: { spec: { type: "boolean" }, description: "Show the grid behind the canvas.", ...gs("showGrid") },
  snapToObjects: { spec: { type: "boolean" }, description: "A dragged note snaps to the edges of its neighbours.", ...gs("snapToObjects") },
  defaultLineColor: {
    spec: { type: "color" },
    description: "The slate's line colour: every connector and every note's line colour takes it, as the Colours panel does.",
    store: (t, e) => {
      t.options.defaultLineColor = e;
      for (const n of t.nodes) {
        n.options.lineColor = e;
        for (const r of n.relationships.associations) r.lineColor = e;
      }
    }
  },
  // The infographic record (docs/infographics-engine-contract.md 4.5, builder Y): the app owns
  // its schema; the engine checks only that it is plain JSON of a bounded size, and never reads it.
  infographic: {
    spec: { type: "custom", check: Yh, schema: { type: ["object", "null"], description: "The infographic record the app keeps for this slate (its own schema), or null." } },
    description: "The infographic this slate is: the app's record of its sections, facts and theme, or null when it is an ordinary slate.",
    store: (t, e) => {
      e === null ? delete t.options.infographic : t.options.infographic = JSON.parse(JSON.stringify(e));
    }
  }
}, ys = 2e5;
function dr(t, e = 0) {
  if (e > 64) return !1;
  if (t === null || typeof t == "boolean" || typeof t == "string") return !0;
  if (typeof t == "number") return Number.isFinite(t);
  if (Array.isArray(t)) return t.every((n) => dr(n, e + 1));
  if (typeof t == "object") {
    const n = Object.getPrototypeOf(t);
    return n !== Object.prototype && n !== null ? !1 : Object.values(t).every((r) => dr(r, e + 1));
  }
  return !1;
}
function Yh(t, e) {
  return t === null ? null : !L(t) || !dr(t) ? `${e} must be an object of plain JSON values, or null.` : JSON.stringify(t).length > ys ? `${e} must be at most ${ys} characters as JSON.` : null;
}
function Yi(t, e) {
  if (!L(t)) return [`${e} must be an object {color, gradient?}.`];
  const n = [];
  for (const s of Object.keys(t))
    ["color", "gradient", "picture", "grain", "glows"].includes(s) || n.push(`${e} has an unknown field: ${s}.`);
  t.grain !== void 0 && n.push(...Gh(t.grain, `${e}.grain`)), t.glows !== void 0 && n.push(...Hh(t.glows, `${e}.glows`));
  const r = U({ type: "color" }, t.color, `${e}.color`);
  if (r && n.push(r), t.gradient !== void 0 && t.picture !== void 0 && n.push(`${e} is a gradient or a picture, not both.`), t.picture !== void 0 && n.push(...Uh(t.picture, `${e}.picture`)), t.gradient !== void 0) {
    const s = t.gradient;
    if (!L(s)) return [...n, `${e}.gradient must be an object {type, colors or stops, direction?, angle?}.`];
    for (const o of Object.keys(s))
      ["type", "colors", "stops", "direction", "angle"].includes(o) || n.push(`${e}.gradient has an unknown field: ${o}.`);
    if (s.stops !== void 0) {
      const o = Ai(s.stops, `${e}.gradient.stops`);
      o && n.push(o);
    }
    s.angle !== void 0 && (typeof s.angle != "number" || !Number.isInteger(s.angle) || s.angle < 0 || s.angle > 359) && n.push(`${e}.gradient.angle must be a whole number of degrees from 0 to 359.`);
    const i = U({ type: "enum", values: Ri }, s.type, `${e}.gradient.type`);
    if (i && n.push(i), s.direction !== void 0) {
      const o = U({ type: "enum", values: zi }, s.direction, `${e}.gradient.direction`);
      o && n.push(o);
    }
    s.colors === void 0 && s.stops !== void 0 || (!Array.isArray(s.colors) || s.colors.length < 2 || s.colors.length > 8 ? n.push(`${e}.gradient.colors must list 2 to 8 colours.`) : s.colors.forEach((o, a) => {
      const u = U({ type: "color" }, o, `${e}.gradient.colors[${a}]`);
      u && n.push(u);
    }));
  }
  return n;
}
function Gh(t, e) {
  if (!L(t)) return [`${e} must be an object {opacity, frequency?, seed?}.`];
  const n = [];
  for (const a of Object.keys(t)) ["opacity", "frequency", "seed"].includes(a) || n.push(`${e} has an unknown field: ${a}.`);
  const { maxOpacity: r, minFrequency: s, maxFrequency: i, maxSeed: o } = Di;
  return (typeof t.opacity != "number" || !Number.isFinite(t.opacity) || t.opacity < 0 || t.opacity > r) && n.push(`${e}.opacity must be a number from 0 to ${r}.`), t.frequency !== void 0 && (typeof t.frequency != "number" || !Number.isFinite(t.frequency) || t.frequency < s || t.frequency > i) && n.push(`${e}.frequency must be a number from ${s} to ${i}.`), t.seed !== void 0 && !(Number.isInteger(t.seed) && t.seed >= 0 && t.seed <= o) && n.push(`${e}.seed must be a whole number from 0 to ${o}.`), n;
}
function Hh(t, e) {
  if (!Array.isArray(t) || t.length > ir) return [`${e} must list at most ${ir} glows {x, y, radius, color, opacity}.`];
  const n = [], { minRadius: r, maxRadius: s, maxCoordinate: i } = qi, o = (a) => typeof a == "number" && Number.isFinite(a);
  return t.forEach((a, u) => {
    const d = `${e}[${u}]`;
    if (!L(a)) {
      n.push(`${d} must be an object {x, y, radius, color, opacity}.`);
      return;
    }
    for (const c of Object.keys(a)) ["x", "y", "radius", "color", "opacity"].includes(c) || n.push(`${d} has an unknown field: ${c}.`);
    (!o(a.x) || !o(a.y) || Math.abs(a.x) > i || Math.abs(a.y) > i) && n.push(`${d}.x and ${d}.y must be numbers from -${i} to ${i}.`), (!o(a.radius) || a.radius < r || a.radius > s) && n.push(`${d}.radius must be a number from ${r} to ${s}.`);
    const f = U({ type: "color" }, a.color, `${d}.color`);
    f && n.push(f), (!o(a.opacity) || a.opacity < 0 || a.opacity > 1) && n.push(`${d}.opacity must be a number from 0 to 1.`);
  }), n;
}
function Uh(t, e) {
  if (!L(t)) return [`${e} must be an object {url, fit?, dim?}.`];
  const n = [];
  for (const r of Object.keys(t))
    ["url", "fit", "dim"].includes(r) || n.push(`${e} has an unknown field: ${r}.`);
  if (Fh(t.url) || n.push(`${e}.url must be an https address or a file this app stored (a path such as /files/...).`), t.fit !== void 0) {
    const r = U({ type: "enum", values: Hr }, t.fit, `${e}.fit`);
    r && n.push(r);
  }
  return t.dim !== void 0 && (typeof t.dim != "number" || !Number.isFinite(t.dim) || t.dim < 0 || t.dim > dn) && n.push(`${e}.dim must be a number from 0 to ${dn}.`), n;
}
const Wh = /^[a-z][a-z-]{0,39}$/, Xh = ["bg", "palette", "fonts", "background"];
function Vh(t, e, n) {
  if (t === null) return [];
  if (!L(t)) return [`${e} must be an object {id, overrides?, v?} or null.`];
  const r = [];
  for (const i of Object.keys(t))
    ["id", "overrides", "v"].includes(i) || r.push(`${e} has an unknown field: ${i}.`);
  (typeof t.id != "string" || !Wh.test(t.id)) && r.push(`${e}.id must be a style name (lowercase letters and hyphens, at most 40).`), t.v !== void 0 && (typeof t.v != "number" || !Number.isInteger(t.v) || t.v < 1 || t.v > 1e3) && r.push(`${e}.v must be a whole number from 1 to 1000.`);
  const s = t.overrides;
  if (s === void 0) return r;
  if (!L(s)) return [...r, `${e}.overrides must be an object.`];
  for (const i of Object.keys(s))
    Xh.includes(i) || r.push(`${e}.overrides has an unknown field: ${i}.`);
  if (s.bg !== void 0) {
    const i = U({ type: "color" }, s.bg, `${e}.overrides.bg`);
    i && r.push(i);
  }
  if (s.background !== void 0) {
    const i = s.background, o = `${e}.overrides.background`;
    if (!L(i) || Object.keys(i).length !== 1 || !["gradient", "picture"].includes(Object.keys(i)[0]))
      r.push(`${o} must be {gradient} or {picture}.`);
    else {
      const a = typeof s.bg == "string" ? s.bg : "#ffffff";
      r.push(...Yi({ color: a, ...i }, o).filter((u) => !u.startsWith(`${o}.color`)));
    }
  }
  if (s.palette !== void 0 && (!Array.isArray(s.palette) || s.palette.length < 1 || s.palette.length > 12 ? r.push(`${e}.overrides.palette must list 1 to 12 colors.`) : s.palette.forEach((i, o) => {
    const a = typeof i == "string" ? i.split("-") : [i];
    a.length > 2 && r.push(`${e}.overrides.palette[${o}] must be a color or a "from-to" pair.`);
    for (const u of a) {
      const d = U({ type: "color" }, u, `${e}.overrides.palette[${o}]`);
      if (d) {
        r.push(d);
        break;
      }
    }
  })), s.fonts !== void 0)
    if (!L(s.fonts)) r.push(`${e}.overrides.fonts must be an object {display?, body?}.`);
    else
      for (const [i, o] of Object.entries(s.fonts))
        i !== "display" && i !== "body" ? r.push(`${e}.overrides.fonts has an unknown field: ${i}.`) : (typeof o != "string" || !n.some((a) => a.toLowerCase() === o.toLowerCase())) && r.push(`${e}.overrides.fonts.${i} must be a font this instance offers.`);
  return r;
}
const Kh = (t) => {
  const e = (t % 180 + 180) % 180;
  return e < 22.5 || e >= 157.5 ? "vertical" : e >= 67.5 && e < 112.5 ? "horizontal" : "diagonal";
};
function Zh(t) {
  const e = t.gradient, n = t.picture, r = typeof e?.angle == "number" ? e.angle : void 0, s = Array.isArray(e?.stops) ? e.stops.map((i) => ({ offset: i.offset, color: i.color, ...i.opacity !== void 0 ? { opacity: i.opacity } : {} })) : void 0;
  return {
    backgroundColor: t.color,
    backgroundColorAsGradient: !!e,
    backgroundGradientType: e?.type ?? "linear",
    // An older reader draws the colors evenly spaced: with stops they are the stops' colors.
    backgroundGradientColors: e?.colors ?? s?.map((i) => i.color) ?? [],
    backgroundGradientStops: s,
    backgroundGrain: t.grain ? { ...t.grain } : void 0,
    backgroundGlows: t.glows?.length ? t.glows.map((i) => ({ ...i })) : void 0,
    backgroundGradientStrategy: e?.direction ?? (r !== void 0 ? Kh(r) : "horizontal"),
    backgroundGradientAngle: e?.type === "linear" ? r : void 0,
    backgroundImage: n?.url,
    backgroundSize: n ? n.fit ?? "cover" : void 0,
    backgroundDim: n && n.dim ? n.dim : void 0
  };
}
function Jh(t) {
  if (t.picture) {
    const { url: e, fit: n = "cover", dim: r = 0 } = t.picture;
    return { picture: { url: e, fit: n, dim: r } };
  }
  if (t.gradient) {
    const { type: e, colors: n, stops: r, angle: s } = t.gradient;
    return {
      gradient: {
        type: e,
        ...n ? { colors: [...n] } : {},
        ...r ? { stops: r.map((i) => ({ ...i })) } : {},
        ...e === "linear" && typeof s == "number" ? { angle: s } : {}
      }
    };
  }
  return null;
}
function Gi() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["id"],
    properties: {
      id: { type: "string", pattern: "^[a-z][a-z-]{0,39}$" },
      v: { type: "integer", minimum: 1, maximum: 1e3 },
      overrides: {
        type: "object",
        additionalProperties: !1,
        properties: {
          bg: rt({ type: "color" }),
          palette: { type: "array", minItems: 1, maxItems: 12, items: { type: "string", maxLength: 64 } },
          fonts: { type: "object", additionalProperties: !1, properties: { display: { type: "string" }, body: { type: "string" } } },
          background: {
            type: "object",
            description: "The background beside bg: {gradient} or {picture}, as background takes them.",
            additionalProperties: !1,
            minProperties: 1,
            maxProperties: 1,
            properties: { gradient: Hi(), picture: Ui() }
          }
        }
      }
    }
  };
}
function Hi() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["type"],
    description: "colors (spaced evenly) or stops (each at its own offset); stops win when both are given.",
    properties: {
      type: { type: "string", enum: [...Ri] },
      colors: { type: "array", minItems: 2, maxItems: 8, items: rt({ type: "color" }) },
      stops: { type: "array", minItems: 2, maxItems: 8, items: Ti() },
      direction: { type: "string", enum: [...zi] },
      angle: { type: "integer", minimum: 0, maximum: 359, description: "Degrees, as CSS: 0 runs bottom to top, 90 left to right. Linear only." }
    }
  };
}
function Ui() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["url"],
    properties: {
      url: { type: "string", maxLength: Fi, pattern: Bi.source, description: "An https address, or a file this app stored (/files/...)." },
      fit: { type: "string", enum: [...Hr], description: "cover fills the canvas, contain shows the whole picture, repeat tiles it." },
      dim: { type: "number", minimum: 0, maximum: dn, description: "How much of the color is laid over the picture, so notes stay readable." }
    }
  };
}
function Wi() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["color"],
    properties: {
      color: rt({ type: "color" }),
      gradient: Hi(),
      picture: Ui(),
      grain: Qh(),
      glows: { type: "array", maxItems: ir, items: tl() }
    }
  };
}
function Qh() {
  const { maxOpacity: t, minFrequency: e, maxFrequency: n, maxSeed: r } = Di;
  return {
    type: "object",
    additionalProperties: !1,
    required: ["opacity"],
    description: "Paper grain over the background. 0.05 to 0.1 reads as print.",
    properties: {
      opacity: { type: "number", minimum: 0, maximum: t },
      frequency: { type: "number", minimum: e, maximum: n, description: "Grain size: higher is finer (default 0.9)." },
      seed: { type: "integer", minimum: 0, maximum: r }
    }
  };
}
function tl() {
  const { minRadius: t, maxRadius: e } = qi;
  return {
    type: "object",
    additionalProperties: !1,
    required: ["x", "y", "radius", "color", "opacity"],
    description: "A soft radial glow on the background, its center and radius in canvas units.",
    properties: {
      x: { type: "number" },
      y: { type: "number" },
      radius: { type: "number", minimum: t, maximum: e },
      color: rt({ type: "color" }),
      opacity: { type: "number", minimum: 0, maximum: 1 }
    }
  };
}
function el(t) {
  const e = nl(t);
  if (!e) return null;
  const n = L(t?.backgroundGrain) ? { ...t.backgroundGrain } : void 0, r = Array.isArray(t?.backgroundGlows) && t.backgroundGlows.length ? t.backgroundGlows.map((s) => ({ ...s })) : void 0;
  return { ...e, ...n ? { grain: n } : {}, ...r ? { glows: r } : {} };
}
function nl(t) {
  if (!t?.backgroundColor) return null;
  const e = t.backgroundGradientColors;
  if (!t.backgroundColorAsGradient || !Array.isArray(e) || e.length < 2) {
    if (typeof t.backgroundImage == "string" && t.backgroundImage) {
      const i = Hr.includes(t.backgroundSize) ? t.backgroundSize : "cover", o = typeof t.backgroundDim == "number" && t.backgroundDim > 0 ? Math.min(t.backgroundDim, dn) : 0;
      return { color: t.backgroundColor, picture: { url: t.backgroundImage, fit: i, dim: o } };
    }
    return { color: t.backgroundColor };
  }
  const n = t.backgroundGradientType ?? "linear", r = n === "linear" && typeof t.backgroundGradientAngle == "number" ? t.backgroundGradientAngle : void 0, s = Array.isArray(t.backgroundGradientStops) && t.backgroundGradientStops.length > 1 ? t.backgroundGradientStops.map((i) => ({ ...i })) : void 0;
  return {
    color: t.backgroundColor,
    gradient: {
      type: n,
      colors: [...e],
      ...s ? { stops: s } : {},
      direction: t.backgroundGradientStrategy ?? "horizontal",
      ...r !== void 0 ? { angle: r } : {}
    }
  };
}
const rl = ["ids", "text", "match", "all", "within", "groupId"], sl = ["ids", "text", "within", "groupId"];
function Jt(t, e) {
  if (!L(t)) return [`${e} must be a selector such as {ids: [...]}, {text}, {within}, {groupId} or {all: true}.`];
  const n = [];
  for (const s of Object.keys(t))
    rl.includes(s) || n.push(`${e} has an unknown field: ${s}.`);
  const r = sl.filter((s) => t[s] !== void 0);
  if (r.length > 1 && n.push(`${e} must name notes one way, not by ${r.join(" and ")}.`), !r.length && t.all !== !0 && n.push(`${e} must name notes by ids, text, within, groupId or all: true.`), t.ids !== void 0 && (!Array.isArray(t.ids) || !t.ids.length || t.ids.some((s) => typeof s != "string" || !s)) && n.push(`${e}.ids must be a list of note ids.`), t.text !== void 0 && (typeof t.text != "string" || !t.text.trim()) && n.push(`${e}.text must be the text of a note.`), t.match !== void 0) {
    t.text === void 0 && n.push(`${e}.match goes with text.`);
    const s = U({ type: "enum", values: ["exact", "contains"] }, t.match, `${e}.match`);
    s && n.push(s);
  }
  if (t.all !== void 0 && t.all !== !0 && n.push(`${e}.all must be true when given.`), t.groupId !== void 0 && (typeof t.groupId != "string" || !t.groupId) && n.push(`${e}.groupId must be a group id.`), t.within !== void 0) {
    const s = t.within;
    L(s) && Object.keys(s).every((o) => ["x", "y", "width", "height"].includes(o)) && ["x", "y", "width", "height"].every((o) => typeof s[o] == "number" && Number.isFinite(s[o])) && s.width > 0 && s.height > 0 || n.push(`${e}.within must be {x, y, width, height} with a positive width and height.`);
  }
  return n;
}
function Xi() {
  return {
    type: "object",
    additionalProperties: !1,
    description: 'Name notes one way: ids, text (the whole text, ignoring case and extra spaces; match: "contains" to search), within a rectangle, groupId, or all: true. A text selector matching several notes also needs all: true.',
    properties: {
      ids: { type: "array", minItems: 1, items: { type: "string" } },
      text: { type: "string" },
      match: { type: "string", enum: ["exact", "contains"] },
      all: { type: "boolean", enum: [!0] },
      within: {
        type: "object",
        additionalProperties: !1,
        required: ["x", "y", "width", "height"],
        properties: { x: { type: "number" }, y: { type: "number" }, width: { type: "number" }, height: { type: "number" } }
      },
      groupId: { type: "string" }
    }
  };
}
const Vi = ["youtube", "vimeo", "loom"], il = Object.freeze({
  youtube: "YouTube",
  vimeo: "Vimeo",
  loom: "Loom"
}), Od = Object.freeze([
  "https://www.youtube-nocookie.com",
  "https://player.vimeo.com",
  "https://www.loom.com"
]), ol = Object.freeze({ width: 320, height: 180 }), gt = Object.freeze({ urlLength: 2e3, titleLength: 300, authorLength: 120, startSeconds: 86400 }), Ki = /^[A-Za-z0-9_-]{11}$/, fr = /^\d{1,12}$/, pr = /^[0-9a-f]{6,20}$/i, Zi = /^[0-9a-f]{32}$/i, al = /* @__PURE__ */ new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be", "www.youtube-nocookie.com", "youtube-nocookie.com"]), cl = /* @__PURE__ */ new Set(["vimeo.com", "www.vimeo.com", "player.vimeo.com"]), ul = /* @__PURE__ */ new Set(["loom.com", "www.loom.com"]);
function Ur(t) {
  if (!t) return;
  const e = String(t).trim().toLowerCase();
  let n;
  if (/^\d+$/.test(e)) n = Number(e);
  else {
    const r = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(e);
    if (!r || !r[0]) return;
    n = Number(r[1] || 0) * 3600 + Number(r[2] || 0) * 60 + Number(r[3] || 0);
  }
  return Number.isSafeInteger(n) && n > 0 && n <= gt.startSeconds ? n : void 0;
}
function Wr(t) {
  return t.hostname.toLowerCase().replace(/\.$/, "");
}
function hl(t) {
  const e = Wr(t), n = t.pathname.split("/").filter(Boolean);
  let r;
  if (e === "youtu.be" ? r = n[0] : n[0] === "watch" ? r = t.searchParams.get("v") ?? void 0 : ["shorts", "embed", "live", "v"].includes(n[0]) && (r = n[1]), !r || !Ki.test(r)) return null;
  const s = Ur(t.searchParams.get("t") ?? t.searchParams.get("start"));
  return { provider: "youtube", id: r, url: `https://www.youtube.com/watch?v=${r}`, ...s ? { start: s } : {} };
}
function ll(t) {
  const e = Wr(t), n = t.pathname.split("/").filter(Boolean);
  let r, s;
  if (e === "player.vimeo.com") {
    if (n[0] !== "video") return null;
    r = n[1], s = t.searchParams.get("h") ?? void 0;
  } else {
    const o = n.findIndex((u) => fr.test(u));
    if (o < 0) return null;
    r = n[o];
    const a = n[o + 1];
    a && pr.test(a) && (s = a);
  }
  if (!r || !fr.test(r)) return null;
  s !== void 0 && !pr.test(s) && (s = void 0);
  const i = Ur((t.hash.match(/t=([0-9hms]+)/i) || [])[1]);
  return {
    provider: "vimeo",
    id: r,
    url: s ? `https://vimeo.com/${r}/${s}` : `https://vimeo.com/${r}`,
    ...s ? { hash: s } : {},
    ...i ? { start: i } : {}
  };
}
function dl(t) {
  const e = t.pathname.split("/").filter(Boolean);
  if (!["share", "embed"].includes(e[0])) return null;
  const n = e[1] ? e[1].split("-").pop() : void 0;
  if (!n || !Zi.test(n)) return null;
  const r = n.toLowerCase(), s = Ur(t.searchParams.get("t"));
  return { provider: "loom", id: r, url: `https://www.loom.com/share/${r}`, ...s ? { start: s } : {} };
}
function Ji(t) {
  if (typeof t != "string") return null;
  const e = t.trim();
  if (!e || e.length > gt.urlLength || /\s/.test(e)) return null;
  let n;
  try {
    n = new URL(/^[a-z][a-z0-9+.-]*:/i.test(e) ? e : `https://${e}`);
  } catch {
    return null;
  }
  if (n.protocol !== "https:" && n.protocol !== "http:" || n.username || n.password || n.port) return null;
  const r = Wr(n);
  return al.has(r) ? hl(n) : cl.has(r) ? ll(n) : ul.has(r) ? dl(n) : null;
}
const Ad = (t) => Ji(t) !== null;
function Td(t, { play: e = !1 } = {}) {
  const n = e ? "1" : "0";
  switch (t?.provider) {
    case "youtube": {
      if (!Ki.test(t.id)) return null;
      const r = new URLSearchParams({ autoplay: n, rel: "0", playsinline: "1", modestbranding: "1" });
      return t.start && r.set("start", String(t.start)), `https://www.youtube-nocookie.com/embed/${t.id}?${r}`;
    }
    case "vimeo": {
      if (!fr.test(t.id)) return null;
      const r = new URLSearchParams({ autoplay: n, dnt: "1" });
      return t.hash && pr.test(t.hash) && r.set("h", t.hash), `https://player.vimeo.com/video/${t.id}?${r}${t.start ? `#t=${t.start}s` : ""}`;
    }
    case "loom": {
      if (!Zi.test(t.id)) return null;
      const r = new URLSearchParams({ autoplay: n, hide_owner: "true", hideEmbedTopBar: "true" });
      return t.start && r.set("t", String(t.start)), `https://www.loom.com/embed/${t.id}?${r}`;
    }
    default:
      return null;
  }
}
const fl = /^(?:https:\/\/[^\s"'<>]+|\/sbimages\/media-posters(?:\/|%2F)(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]*)$/i, bs = (t, e) => typeof t != "string" ? void 0 : t.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, e) || void 0, ws = (t) => typeof t == "number" && Number.isFinite(t) && t > 0 && t <= 1e4 ? Math.round(t) : void 0;
function Qi(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the video's url." };
  const e = t, n = ["url", "provider", "id", "hash", "start", "title", "author", "poster", "posterWidth", "posterHeight"], r = Object.keys(e).filter((f) => !n.includes(f));
  if (r.length) return { ok: !1, message: `has fields it does not take: ${r.join(", ")}.` };
  const s = Ji(e.url);
  if (!s) return { ok: !1, message: "url must be a YouTube, Vimeo or Loom video address." };
  if (e.provider !== void 0 && e.provider !== s.provider) return { ok: !1, message: "provider does not match the url." };
  if (e.id !== void 0 && e.id !== s.id) return { ok: !1, message: "id does not match the url." };
  if (e.poster !== void 0 && (typeof e.poster != "string" || e.poster.length > gt.urlLength || !fl.test(e.poster)))
    return { ok: !1, message: "poster must be an https address or a poster this app stored (/sbimages/media-posters/...)." };
  const i = e.start === void 0 ? s.start : Number.isSafeInteger(e.start) && e.start > 0 && e.start <= gt.startSeconds ? e.start : NaN;
  if (Number.isNaN(i)) return { ok: !1, message: `start must be whole seconds from 1 to ${gt.startSeconds}.` };
  const o = bs(e.title, gt.titleLength), a = bs(e.author, gt.authorLength), u = ws(e.posterWidth), d = ws(e.posterHeight);
  return {
    ok: !0,
    media: {
      ...s,
      ...i ? { start: i } : {},
      ...o ? { title: o } : {},
      ...a ? { author: a } : {},
      ...typeof e.poster == "string" ? { poster: e.poster } : {},
      ...u && d ? { posterWidth: u, posterHeight: d } : {}
    }
  };
}
function pl(t, e) {
  t.media = { ...e }, t.text = "", t.shape = "rectangle", t.vectorPath = "rectangle", t.shapeHint = "rectangle", t.imageFit = "cover", t.backgroundColor = "#111418", t.borderColor = "#111418", t.showTextTab = !1, e.poster ? (t.image = e.poster, t.imageOrigWidth = e.posterWidth || 480, t.imageOrigHeight = e.posterHeight || 360) : delete t.image;
}
function ml(t) {
  const e = t?.media;
  return !e || typeof e != "object" || !Vi.includes(e.provider) ? null : {
    provider: e.provider,
    url: e.url,
    ...e.title ? { title: e.title } : {},
    ...e.author ? { author: e.author } : {},
    ...e.start ? { start: e.start } : {},
    ...e.poster ? { poster: e.poster } : {}
  };
}
function Md(t) {
  if (!t || !Vi.includes(t.provider)) return "Video";
  const e = il[t.provider];
  return t.title ? `Video: ${t.title} (${e})` : `${e} video`;
}
const Tt = Object.freeze({ urlLength: 2e3, dimension: 1e4, altLength: 300 }), gl = 320, yl = /^(?:https:\/\/[^\s"'<>]+|\/(?:files|sbimages)\/(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]+)$/i, ye = (t) => typeof t == "number" && Number.isFinite(t) && t >= 1 && t <= Tt.dimension ? Math.round(t) : void 0, bl = (t, e) => typeof t != "string" ? void 0 : t.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, e) || void 0;
function to(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the photo's url, width and height." };
  const e = t, n = Object.keys(e).filter((o) => !["url", "width", "height", "alt"].includes(o));
  if (n.length) return { ok: !1, message: `has fields it does not take: ${n.join(", ")}.` };
  if (typeof e.url != "string" || e.url.length > Tt.urlLength || !yl.test(e.url))
    return { ok: !1, message: "url must be an https address or a photo this app stored (/files/... or /sbimages/...)." };
  const r = ye(e.width), s = ye(e.height);
  if (!r || !s) return { ok: !1, message: `width and height must be numbers from 1 to ${Tt.dimension}.` };
  if (e.alt !== void 0 && (typeof e.alt != "string" || e.alt.length > Tt.altLength))
    return { ok: !1, message: `alt must be text of at most ${Tt.altLength} characters.` };
  const i = bl(e.alt, Tt.altLength);
  return { ok: !0, photo: { url: e.url, width: r, height: s, ...i ? { alt: i } : {} } };
}
function wl(t, e) {
  const n = ye(t) ?? 1, r = ye(e) ?? 1, s = gl / Math.max(n, r);
  return { width: Math.max(20, Math.round(n * s)), height: Math.max(20, Math.round(r * s)) };
}
function xl(t, e) {
  t.photo = { ...e }, t.text = "", t.shape = "rectangle", t.vectorPath = "rectangle", t.shapeHint = "rectangle", t.image = e.url, t.imageOrigWidth = e.width, t.imageOrigHeight = e.height, t.imageFit = "cover", t.showTextTab = !1;
}
function _l(t) {
  const e = t?.photo;
  if (!e || typeof e != "object" || typeof t.image != "string" || !t.image) return null;
  const n = ye(e.width), r = ye(e.height);
  return !n || !r ? null : { url: t.image, width: n, height: r, ...typeof e.alt == "string" && e.alt ? { alt: e.alt } : {} };
}
const eo = ["pen", "highlighter"];
function Xr(t) {
  const e = t?.ink;
  return !!e && typeof e == "object" && Array.isArray(e.points) && eo.includes(e.tool);
}
const pt = Object.freeze({ points: 2e3, minSize: 1, maxSize: 64, coordinate: 1e6 }), Ne = Object.freeze({ color: "#1f2937", penSize: 4, highlighterSize: 18, highlighterOpacity: 0.35 }), vl = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i, ct = (t, e = 1) => {
  const n = 10 ** e;
  return Math.round(t * n) / n;
}, Qt = (t) => typeof t == "number" && Number.isFinite(t);
function no(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the stroke's points." };
  const e = t, n = Object.keys(e).filter((d) => !["points", "tool", "color", "size"].includes(d));
  if (n.length) return { ok: !1, message: `has fields it does not take: ${n.join(", ")}.` };
  const r = e.tool === void 0 ? "pen" : e.tool;
  if (!eo.includes(r)) return { ok: !1, message: "tool must be pen or highlighter." };
  const s = e.color === void 0 ? Ne.color : e.color;
  if (typeof s != "string" || !vl.test(s)) return { ok: !1, message: "color must be a hex color such as #1f2937." };
  const i = r === "highlighter" ? Ne.highlighterSize : Ne.penSize, o = e.size === void 0 ? i : e.size;
  if (!Qt(o) || o < pt.minSize || o > pt.maxSize)
    return { ok: !1, message: `size must be a number from ${pt.minSize} to ${pt.maxSize}.` };
  const a = e.points;
  if (!Array.isArray(a) || a.length < 1 || a.length > pt.points)
    return { ok: !1, message: `points must be a list of 1 to ${pt.points} points, each [x, y] or [x, y, pressure].` };
  const u = [];
  for (const d of a) {
    if (!Array.isArray(d) || d.length < 2 || d.length > 3 || !d.every(Qt))
      return { ok: !1, message: "each point must be [x, y] or [x, y, pressure], all numbers." };
    const [f, c, h = 0.5] = d;
    if (Math.abs(f) > pt.coordinate || Math.abs(c) > pt.coordinate)
      return { ok: !1, message: `each point must lie within ${pt.coordinate} of the origin.` };
    if (h < 0 || h > 1) return { ok: !1, message: "pressure must be from 0 to 1." };
    u.push([f, c, h]);
  }
  return { ok: !0, ink: { tool: r, color: s.toLowerCase(), size: o, points: u } };
}
function $n(t, e = 1) {
  if (t.length <= 2) return t.slice();
  const n = [t[0]];
  for (let r = 1; r < t.length - 1; r += 1) {
    const s = n[n.length - 1];
    Math.hypot(t[r][0] - s[0], t[r][1] - s[1]) >= e && n.push(t[r]);
  }
  return n.push(t[t.length - 1]), n;
}
const Qe = (t, e, n) => t === "highlighter" ? e / 2 : Math.max(0.5, e / 2 * (0.5 + n));
function kl(t) {
  return t.length < 3 ? t : t.map((e, n) => {
    if (n === 0 || n === t.length - 1) return e;
    const r = t[n - 1], s = t[n + 1];
    return [(r[0] + 2 * e[0] + s[0]) / 4, (r[1] + 2 * e[1] + s[1]) / 4, e[2]];
  });
}
function $l(t, e, n = "pen") {
  const r = kl($n(t, Math.max(0.5, e / 8))), s = (b, m, y, x, v = 8) => Array.from({ length: v + 1 }, (S, O) => {
    const p = x + Math.PI * O / v;
    return [b + Math.cos(p) * y, m + Math.sin(p) * y];
  }), i = r[0], o = r[r.length - 1];
  if (r.length < 2 || r.every((b) => Math.hypot(b[0] - i[0], b[1] - i[1]) < 0.5)) {
    const b = Qe(n, e, i[2]);
    return [...s(i[0], i[1], b, 0, 12), ...s(i[0], i[1], b, Math.PI, 12).slice(1, -1)];
  }
  const a = [], u = [];
  r.forEach((b, m) => {
    const y = r[Math.max(0, m - 1)], x = r[Math.min(r.length - 1, m + 1)];
    let v = x[0] - y[0], S = x[1] - y[1];
    const O = Math.hypot(v, S) || 1;
    v /= O, S /= O;
    const p = Qe(n, e, b[2]);
    a.push([b[0] - S * p, b[1] + v * p]), u.push([b[0] + S * p, b[1] - v * p]);
  });
  const d = (b, m) => Math.atan2(m[1] - b[1], m[0] - b[0]), f = d(r[r.length - 2], o) + Math.PI / 2, c = d(r[1], i) + Math.PI / 2, h = s(o[0], o[1], Qe(n, e, o[2]), f).slice(1, -1), l = s(i[0], i[1], Qe(n, e, i[2]), c).slice(1, -1);
  return [...a, ...h, ...u.reverse(), ...l];
}
function xs(t, e = 0, n = 0) {
  const r = t.length;
  if (r < 3) return "";
  const s = (d) => t[(d + r) % r], i = (d, f) => [(d[0] + f[0]) / 2 - e, (d[1] + f[1]) / 2 - n], o = (d) => `${ct(d, 2)}`, a = i(s(0), s(1)), u = [`M${o(a[0])} ${o(a[1])}`];
  for (let d = 1; d <= r; d += 1) {
    const f = s(d), c = i(s(d), s(d + 1));
    u.push(`Q${o(f[0] - e)} ${o(f[1] - n)} ${o(c[0])} ${o(c[1])}`);
  }
  return u.join("") + "Z";
}
function Sl(t) {
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, s = -1 / 0;
  for (const [i, o] of t)
    i < e && (e = i), o < n && (n = o), i > r && (r = i), o > s && (s = o);
  return { x: e, y: n, width: Math.max(r - e, 1), height: Math.max(s - n, 1) };
}
function ro(t) {
  const e = $n(t.points, 0.5), n = $l(e, t.size, t.tool), r = Iu(xs(n)), s = ct(r.x, 2), i = ct(r.y, 2), o = ct(Math.max(r.width, 1), 2), a = ct(Math.max(r.height, 1), 2), u = { x: s, y: i, width: o, height: a };
  return Ol(u, t, { x: s, y: i, width: o, height: a }, xs(n, s, i)), { x: s, y: i, width: o, height: a, options: u };
}
function Ol(t, e, n, r) {
  const s = [];
  for (const [i, o, a] of $n(e.points, 0.5)) s.push(ct(i - n.x), ct(o - n.y), ct(a, 2));
  t.ink = { tool: e.tool, size: e.size, points: s, w: n.width, h: n.height }, t.text = "", t.shape = "custom", t.shapeHint = "custom", t.vectorPath = r, t.fillRule = "nonzero", t.textBox = null, t.backgroundColor = e.color, t.borderWidth = 0, t.borderColor = e.color, t.borderOpacity = 0, t.opacity = e.tool === "highlighter" ? Ne.highlighterOpacity : 1, t.filters = { vect: null, text: null }, t.showTextTab = !1, t.showShapeTab = !1, t.showAITab = !1, t.showImageTab = !1;
}
function so(t) {
  if (!Xr(t)) return null;
  const e = t.ink, n = Qt(e.w) && e.w > 0 && Qt(t.width) ? t.width / e.w : 1, r = Qt(e.h) && e.h > 0 && Qt(t.height) ? t.height / e.h : 1, s = Number(t.xPos ?? t.x ?? 0) || 0, i = Number(t.yPos ?? t.y ?? 0) || 0, o = [];
  for (let a = 0; a + 2 < e.points.length; a += 3) {
    const u = Qt(e.points[a + 2]) ? e.points[a + 2] : 0.5;
    o.push([ct(s + e.points[a] * n), ct(i + e.points[a + 1] * r), u]);
  }
  return { tool: e.tool, color: typeof t.backgroundColor == "string" ? t.backgroundColor : Ne.color, size: e.size, points: o };
}
function Al(t) {
  const e = $n(t, 1);
  if (e.length < 2) return null;
  const n = e.map((p) => [p[0], p[1]]), r = Sl(n), s = Math.hypot(r.width, r.height);
  if (s < 12) return null;
  let i = 0;
  for (let p = 1; p < n.length; p += 1) i += Math.hypot(n[p][0] - n[p - 1][0], n[p][1] - n[p - 1][1]);
  const o = n[0], a = n[n.length - 1], u = Math.hypot(a[0] - o[0], a[1] - o[1]);
  if (u >= 0.92 * i) return { shape: "line", ...r, from: o, to: a };
  if (u > Math.max(0.25 * s, 24) || n.length < 8) return null;
  const d = 2 * (r.width + r.height);
  if (i > 1.6 * d) return null;
  const f = i / 48, c = [[n[0][0], n[0][1]]];
  let h = 0;
  for (let p = 1; p < n.length; p += 1) {
    let [g, w] = n[p - 1];
    const [_, k] = n[p];
    let T = Math.hypot(_ - g, k - w);
    for (; T > 0 && h + T >= f; ) {
      const I = (f - h) / T;
      g += (_ - g) * I, w += (k - w) * I, c.push([g, w]), T = Math.hypot(_ - g, k - w), h = 0;
    }
    h += T;
  }
  const l = c.length;
  if (l < 8) return null;
  const b = [], m = Math.max(2, Math.round(l / 16));
  for (let p = 0; p < l; p += 1) {
    const g = c[(p - m + l) % l], w = c[p], _ = c[(p + m) % l], k = [w[0] - g[0], w[1] - g[1]], T = [_[0] - w[0], _[1] - w[1]], I = k[0] * T[0] + k[1] * T[1];
    Math.acos(Math.max(-1, Math.min(1, I / ((Math.hypot(k[0], k[1]) || 1) * (Math.hypot(T[0], T[1]) || 1))))) > 0.95 && b.push(p);
  }
  const y = [];
  b.forEach((p, g) => {
    (g === 0 || p - b[g - 1] > m) && y.push(p);
  }), y.length > 1 && y[0] + l - y[y.length - 1] <= m && y.pop();
  const x = y.length;
  let v = 0;
  for (let p = 0; p < l; p += 1) {
    const [g, w] = c[p], [_, k] = c[(p + 1) % l];
    v += g * k - _ * w;
  }
  const S = Math.abs(v) / 2 / (r.width * r.height), O = (p) => ({ shape: p, ...r });
  return x <= 1 && S > 0.62 && S < 0.92 ? O("ellipse") : x === 3 && S < 0.7 ? O("triangle") : x === 4 && S < 0.7 && y.filter((g) => {
    const [w, _] = c[g], k = r.x + r.width / 2, T = r.y + r.height / 2;
    return Math.abs(w - k) < r.width * 0.2 || Math.abs(_ - T) < r.height * 0.2;
  }).length >= 3 ? O("diamond") : x >= 3 && x <= 5 && S >= 0.78 ? O("rectangle") : x <= 2 && S > 0.62 && S < 0.92 ? O("ellipse") : null;
}
function Tl(t) {
  const e = so(t);
  if (!e || e.tool !== "pen") return null;
  const n = Al(e.points);
  if (!n) return null;
  const r = typeof t.groupId == "string" && t.groupId ? { groupId: t.groupId } : {};
  if (n.shape === "line") {
    const o = e.points.reduce((u, d) => u + d[2], 0) / e.points.length;
    return { ...ro({ tool: "pen", color: e.color, size: e.size, points: [[...n.from, o], [...n.to, o]] }).options, ...r };
  }
  const s = Math.max(20, ct(n.width)), i = Math.max(20, ct(n.height));
  return {
    ...r,
    x: ct(n.x + (n.width - s) / 2),
    y: ct(n.y + (n.height - i) / 2),
    width: s,
    height: i,
    text: "",
    shape: n.shape,
    vectorPath: n.shape,
    shapeHint: n.shape,
    backgroundColor: "#ffffff",
    borderColor: e.color,
    borderWidth: Math.min(8, Math.max(1, Math.round(e.size / 2))),
    borderOpacity: 1,
    borderStyle: "solid",
    opacity: 1,
    fontFamily: "Manrope",
    fontSize: 20,
    fontColor: "#000000",
    foregroundColor: "#000000",
    textXAlign: "middle",
    textYAlign: "middle",
    lineColor: e.color,
    lineWidth: 3,
    filters: { vect: null, text: null },
    animations: { vect: null, text: null }
  };
}
const Ml = /\b(theme|background|canvas|palette|gradient|recolor|colour|color scheme)\b/i, io = /\b(clear|replace|reset|start over|delete all|remove all)\b/i;
function Se(t, e, n, r, s, { required: i = !0, plural: o = `${r}s` } = {}) {
  const a = [];
  if (t === void 0 && !i) return a;
  if (!L(t) || i && !Object.keys(t).length)
    return [i ? `${n} requires at least one ${r}.` : `${n} ${o} must be an object.`];
  const u = Object.keys(t).filter((d) => !e.includes(d));
  u.length && a.push(`${n} contains unsupported ${o}: ${u.join(", ")}.`);
  for (const [d, f] of Object.entries(t))
    e.includes(d) && s(d, f, a);
  return a;
}
function _s(t, e) {
  return (n, r, s) => {
    const i = Xe[n]?.spec ?? H[n].spec(t), o = U(i, r, `${e} ${n}`);
    o && s.push(o);
  };
}
function vs(t) {
  return (e, n, r) => {
    const s = U(Ut[e].spec, n, `${t} ${e}`);
    s && r.push(s);
  };
}
function vt(t) {
  return Array.isArray(t) && t.length > 0 && t.every((e) => typeof e == "string" && e.length > 0);
}
function Il(t, e = {}) {
  const n = vn(e), r = kn(e), s = e.userMessage || "";
  if (!L(t)) return { valid: !1, errors: ["The operation plan must be an object."] };
  const i = [];
  for (const c of Object.keys(t))
    c !== "message" && c !== "operations" && i.push(`The plan has an unknown field: ${c}.`);
  (typeof t.message != "string" || !t.message.trim()) && i.push("A natural completion message is required."), !Array.isArray(t.operations) || t.operations.length === 0 ? i.push("At least one slate operation is required.") : t.operations.length > r.operationsPerPlan && i.push(`A plan cannot contain more than ${r.operationsPerPlan} operations.`);
  const o = !!e.existingNodeIds?.length, a = new Set((e.existingNodeIds || []).filter(Boolean)), u = !!e.existingConnectionIds?.length, d = new Set((e.existingConnectionIds || []).filter(Boolean)), f = (c, h) => {
    o && L(c) && Array.isArray(c.ids) && c.ids.some((l) => !a.has(l)) && i.push(`${h} references notes that are not in the slate.`);
  };
  return (Array.isArray(t.operations) ? t.operations : []).forEach((c, h) => {
    const l = `Operation ${h + 1}`;
    if (!L(c) || !_e.includes(c.kind)) {
      i.push(`${l} has an unsupported kind.`);
      return;
    }
    const b = _n[c.kind], m = Object.keys(c).filter((y) => !b.includes(y));
    for (const y of m) i.push(`${l} has an unknown field: ${y}.`);
    switch (c.kind) {
      case "add_nodes": {
        if ((!Number.isInteger(c.count) || c.count < 1 || c.count > r.notesPerAdd) && i.push(`${l} count must be an integer from 1 to ${r.notesPerAdd}.`), c.preset !== void 0) {
          const p = U({ type: "enum", values: Fr }, c.preset, `${l} preset`);
          p && i.push(p);
        }
        const y = L(c.placement) && c.placement.connect === !0, x = c.media !== void 0;
        if (x) {
          const p = Qi(c.media);
          p.ok || i.push(`${l} media ${p.message}`), c.count !== 1 && i.push(`${l} adds one media note at a time (count 1).`);
          for (const g of ["shape", "preset", "text"])
            c[g] !== void 0 && i.push(`${l} is a media note, so it takes no ${g}.`);
          y && i.push(`${l} is a media note, so it cannot copy and connect from another note.`);
        }
        const v = c.photo !== void 0;
        if (v) {
          const p = to(c.photo);
          p.ok || i.push(`${l} photo ${p.message}`), c.count !== 1 && i.push(`${l} adds one photo note at a time (count 1).`);
          for (const g of ["shape", "preset", "text", "media"])
            c[g] !== void 0 && i.push(`${l} is a photo note, so it takes no ${g}.`);
          y && i.push(`${l} is a photo note, so it cannot copy and connect from another note.`);
        }
        const S = c.ink !== void 0;
        if (S) {
          const p = no(c.ink);
          p.ok || i.push(`${l} ink ${p.message}`), c.count !== 1 && i.push(`${l} adds one ink stroke at a time (count 1).`);
          for (const g of ["shape", "preset", "text", "media", "photo", "x", "y", "width", "height", "placement", "style"])
            c[g] !== void 0 && i.push(`${l} is an ink stroke, so it takes no ${g}.`);
        }
        if (!x && !v && !S && (c.shape !== void 0 || c.preset === void 0 && !y)) {
          const p = U(H.shape.spec(n), c.shape, `${l} shape`);
          p && i.push(p);
        }
        for (const p of ["text", "width", "height"]) {
          if (c[p] === void 0) continue;
          const g = U(H[p].spec(n), c[p], `${l} ${p}`);
          g && i.push(g);
        }
        c.x === void 0 != (c.y === void 0) && i.push(`${l} needs both x and y, or neither.`);
        for (const p of ["x", "y"]) {
          if (c[p] === void 0) continue;
          const g = U(H[p].spec(n), c[p], `${l} ${p}`);
          g && i.push(g);
        }
        c.ids !== void 0 && (!vt(c.ids) || new Set(c.ids).size !== c.ids.length ? i.push(`${l} ids must be a list of different note ids.`) : c.ids.some((p) => !Cn.test(p)) ? i.push(`${l} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : Number.isInteger(c.count) && c.ids.length > c.count && i.push(`${l} has more ids than notes to add.`));
        const O = c.placement;
        if (O !== void 0)
          if (!L(O))
            i.push(`${l} placement must be an object.`);
          else {
            const p = c.x !== void 0 ? ["arrangement", "gap", ...O.connect === !0 ? ["relativeTo", "connect"] : []] : ["relativeTo", "direction", "arrangement", "gap", "connect"];
            for (const g of Object.keys(O))
              p.includes(g) || i.push(
                c.x !== void 0 && ["relativeTo", "direction", "connect"].includes(g) ? `${l} gives x and y, so placement cannot also give ${g}.` : `${l} placement has an unknown field: ${g}.`
              );
            O.connect !== void 0 && (typeof O.connect != "boolean" ? i.push(`${l} placement.connect must be true or false.`) : O.connect && (O.relativeTo === void 0 && i.push(`${l} placement.connect needs relativeTo, the note to copy and connect from.`), O.direction === "center" && i.push(`${l} cannot connect a note placed at the centre of another; choose left, right, above or below.`))), O.relativeTo !== void 0 && typeof O.relativeTo != "string" ? i.push(`${l} placement.relativeTo must be a note id.`) : O.relativeTo && o && !a.has(O.relativeTo) && i.push(`${l} references a note that is not in the slate.`);
            for (const [g, w] of [["direction", ji], ["arrangement", Li]]) {
              if (O[g] === void 0) continue;
              const _ = U({ type: "enum", values: w }, O[g], `${l} placement.${g}`);
              _ && i.push(_);
            }
            if (O.gap !== void 0) {
              const g = U({ type: "number", min: 0, max: 2e3 }, O.gap, `${l} placement.gap`);
              g && i.push(g);
            }
          }
        i.push(...Se(c.style, qr, l, "node style", _s(n, l), { required: !1 })), vt(c.ids) && c.ids.forEach((p) => a.add(p));
        return;
      }
      case "update_nodes":
      case "delete_nodes":
      case "arrange_nodes": {
        const y = Jt(c.target, `${l} target`);
        if (i.push(...y), y.length || f(c.target, l), c.kind === "update_nodes" && i.push(...Se(c.changes, Ih, l, "node change", _s(n, l), { plural: "changes" })), c.kind === "delete_nodes" && L(c.target) && c.target.all === !0 && Object.keys(c.target).length === 1 && !io.test(s) && i.push(`${l} cannot delete every note without an explicit request.`), c.kind === "arrange_nodes") {
          const x = U({ type: "enum", values: Br }, c.layout, `${l} layout`);
          if (x && i.push(x), c.gap !== void 0) {
            const v = U({ type: "number", min: 0, max: 2e3 }, c.gap, `${l} gap`);
            v && i.push(v);
          }
        }
        return;
      }
      case "tidy_ink": {
        const y = Jt(c.target, `${l} target`);
        i.push(...y), y.length || f(c.target, l), c.ids !== void 0 && (!vt(c.ids) || new Set(c.ids).size !== c.ids.length ? i.push(`${l} ids must be a list of different note ids.`) : c.ids.some((x) => !Cn.test(x)) ? i.push(`${l} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : c.ids.forEach((x) => a.add(x)));
        return;
      }
      case "duplicate_nodes": {
        const y = Jt(c.target, `${l} target`);
        if (i.push(...y), y.length || f(c.target, l), c.offset !== void 0) {
          const x = U({ type: "point" }, c.offset, `${l} offset`);
          x && i.push(x);
        }
        c.ids !== void 0 && (!vt(c.ids) || new Set(c.ids).size !== c.ids.length ? i.push(`${l} ids must be a list of different note ids.`) : c.ids.some((x) => !Cn.test(x)) ? i.push(`${l} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : L(c.target) && vt(c.target.ids) && c.ids.length > c.target.ids.length && i.push(`${l} has more ids than notes to copy.`)), vt(c.ids) && c.ids.forEach((x) => a.add(x));
        return;
      }
      case "connect_nodes": {
        const y = Jt(c.from, `${l} from`);
        if (i.push(...y), y.length || f(c.from, l), L(c.to) && c.to.point !== void 0) {
          Object.keys(c.to).length !== 1 && i.push(`${l} to must be a note selector or {point}, not both.`);
          const S = U({ type: "point" }, c.to.point, `${l} to.point`);
          S && i.push(S);
        } else {
          const S = Jt(c.to, `${l} to`);
          i.push(...S), S.length || f(c.to, l);
        }
        c.ids !== void 0 && (!vt(c.ids) || new Set(c.ids).size !== c.ids.length ? i.push(`${l} ids must be a list of different connector ids.`) : c.ids.some((S) => S.length > ps) && i.push(`${l} connector ids can be at most ${ps} characters.`)), i.push(...Se(c.style, Gr, l, "connection style", vs(l), { required: !1 })), vt(c.ids) && c.ids.forEach((S) => d.add(S));
        const x = c.from?.ids, v = c.to?.ids;
        vt(x) && vt(v) && x.forEach((S) => v.forEach((O) => d.add(`${S}->${O}`)));
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        const y = c.connectionIds !== void 0, x = c.from !== void 0 || c.to !== void 0;
        if (y && x && i.push(`${l} names connectors by connectionIds or by from and to, not both.`), !y && !x && i.push(`${l} requires connectionIds or both from and to note selectors.`), y && (vt(c.connectionIds) ? u && c.connectionIds.some((v) => !d.has(v)) && i.push(`${l} references connectors that are not in the slate.`) : i.push(`${l} connectionIds must be a list of connector ids.`)), x)
          for (const v of ["from", "to"]) {
            const S = Jt(c[v], `${l} ${v}`);
            i.push(...S), S.length || f(c[v], l);
          }
        if (c.kind === "update_connections") {
          i.push(...Se(c.changes, Object.keys(Ut), l, "connection change", vs(l)));
          const v = L(c.changes) ? c.changes : {};
          v.toNote !== void 0 && v.toPoint !== void 0 && i.push(`${l} moves the far end with toNote or toPoint, not both.`), v.fromNote !== void 0 && v.fromPoint !== void 0 && i.push(`${l} moves the starting end with fromNote or fromPoint, not both.`), v.ends !== void 0 && (v.fromEnd !== void 0 || v.toEnd !== void 0) && i.push(`${l} sets ends, or fromEnd and toEnd, not both.`), v.toPoint !== void 0 && v.toEnd !== void 0 && i.push(`${l} cannot pin a far end it leaves free (toPoint with toEnd).`), v.fromPoint !== void 0 && (v.toPoint !== void 0 || v.fromEnd !== void 0) && i.push(`${l} keeps one end on a note: fromPoint goes with neither toPoint nor fromEnd.`);
        }
        return;
      }
      case "update_slate": {
        i.push(
          ...Se(c.changes, Object.keys(ge), l, "slate change", (y, x, v) => {
            if (y === "background") {
              v.push(...Yi(x, `${l} background`));
              return;
            }
            if (y === "style") {
              v.push(...Vh(x, `${l} style`, n.fonts));
              return;
            }
            const S = U(ge[y].spec, x, `${l} ${y}`);
            S && v.push(S);
          })
        ), L(c.changes) && c.changes.background !== void 0 && !Ml.test(s) && i.push(`${l} cannot change the canvas background unless the user explicitly asks for it.`);
        return;
      }
    }
  }), { valid: i.length === 0, errors: i };
}
const A = (t) => t.options.id, mt = (t, e) => H[e].read(t.options), bt = (t) => ({
  x: mt(t, "x"),
  y: mt(t, "y"),
  width: Number(t.options.width ?? 120),
  height: Number(t.options.height ?? 80)
}), Yt = (t) => !!t.targetPoint || `${t.childId || ""}`.startsWith(Re), Me = (t, e) => `${t}->${e}`;
function fn(t) {
  return JSON.parse(JSON.stringify(t ?? null));
}
function Sn(t) {
  const e = t?.nodes && !Array.isArray(t.nodes), n = e ? t.v2 ?? t : null, r = e ? {
    options: fn(n.options || {}),
    nodes: (n.freeNodes?.() ?? n.nodes.allNodes ?? []).map((s) => El(s?.v2 ?? s))
  } : fn(t || {});
  return r.options || (r.options = {}), r.nodes = (Array.isArray(r.nodes) ? r.nodes : []).map((s) => {
    const i = s?.options ? s : { options: { ...s || {} }, relationships: s?.relationships };
    return i.options.relationships && delete i.options.relationships, i.relationships = { ...i.relationships || {}, associations: [...i.relationships?.associations || []] }, i.relationships.associations.forEach((o) => {
      o.parentId || (o.parentId = i.options.id), o.id || (o.id = Me(o.parentId, o.childId));
    }), i;
  }), r;
}
function El(t) {
  const e = fn(t.options || {});
  e.x !== void 0 && (e.xPos = e.x, delete e.x), e.y !== void 0 && (e.yPos = e.y, delete e.y), e.fontColor !== void 0 && e.foregroundColor === void 0 && (e.foregroundColor = e.fontColor);
  const n = typeof t.getRotation == "function" ? t.getRotation() : void 0;
  typeof n == "number" && (e.rotate = { ...e.rotate || {}, rotationAngle: n });
  const r = t.relationships, s = typeof r?.getAssociations == "function" ? r.getAssociations() : Array.from(r?.associations || []);
  return {
    options: e,
    relationships: {
      associations: s.map(({ parent: i, child: o, ...a }) => fn(a))
    }
  };
}
function jt(t) {
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const r of t.nodes)
    for (const s of r.relationships.associations)
      e.has(s.id) || (e.add(s.id), n.push({ node: r, association: s }));
  return n;
}
const Ln = (t) => `${t ?? ""}`.replace(/\s+/g, " ").trim().toLowerCase();
function Ot(t, e, n) {
  const r = t.nodes;
  if (e.ids)
    return e.ids.map((s) => r.find((i) => A(i) === s)).filter(Boolean);
  if (e.text !== void 0) {
    const s = Ln(e.text), i = r.filter(
      (o) => e.match === "contains" ? Ln(o.options.text).includes(s) : Ln(o.options.text) === s
    );
    if (i.length > 1 && e.all !== !0)
      throw new tt(
        "ambiguous_selector",
        400,
        `${n} "${e.text}" matches ${i.length} notes (${i.map(A).join(", ")}). Name them by ids, or add all: true to change every one.`,
        { candidates: i.map((o) => ({ id: A(o), text: o.options.text ?? "" })) }
      );
    return i;
  }
  if (e.within) {
    const s = e.within;
    return r.filter((i) => {
      const o = bt(i);
      return o.x >= s.x && o.y >= s.y && o.x + o.width <= s.x + s.width && o.y + o.height <= s.y + s.height;
    });
  }
  return e.groupId !== void 0 ? r.filter((s) => s.options.groupId === e.groupId) : e.all === !0 ? [...r] : [];
}
const fe = (t) => Math.round(t * 1e4) / 1e4, ks = (t) => Math.max(0, Math.min(1, t));
function Nl(t) {
  const e = ks(t.x), n = ks(t.y), r = [e, 1 - e, n, 1 - n], s = Math.min(...r);
  return s === r[0] ? { x: 0, y: fe(n) } : s === r[1] ? { x: 1, y: fe(n) } : s === r[2] ? { x: fe(e), y: 0 } : { x: fe(e), y: 1 };
}
function Pl(t) {
  return { top: { x: 0.5, y: 0 }, right: { x: 1, y: 0.5 }, bottom: { x: 0.5, y: 1 }, left: { x: 0, y: 0.5 } }[t];
}
function oo(t, e, n) {
  if (!n) return { ...t };
  const r = n * Math.PI / 180, s = t.x - e.x, i = t.y - e.y;
  return { x: e.x + s * Math.cos(r) - i * Math.sin(r), y: e.y + s * Math.sin(r) + i * Math.cos(r) };
}
function Cl(t, e) {
  const n = { x: t.x + t.width / 2, y: t.y + t.height / 2 }, r = oo(e, n, -(t.rotation || 0));
  return { x: (r.x - t.x) / (t.width || 1), y: (r.y - t.y) / (t.height || 1) };
}
function jl(t, e) {
  const n = { x: t.x + t.width / 2, y: t.y + t.height / 2 }, r = oo({ x: t.x + e.x * t.width, y: t.y + e.y * t.height }, n, t.rotation || 0);
  return { x: fe(r.x), y: fe(r.y) };
}
function Ll(t, e) {
  const n = Cl(t, e), r = (n.x - 0.5) * (t.width || 1), s = (n.y - 0.5) * (t.height || 1);
  if (Math.abs(r) < 1e-9 && Math.abs(s) < 1e-9) return { x: 0.5, y: 0 };
  const i = r !== 0 ? t.width / 2 / Math.abs(r) : 1 / 0, o = s !== 0 ? t.height / 2 / Math.abs(s) : 1 / 0, a = Math.min(i, o);
  return Nl({ x: 0.5 + r * a / (t.width || 1), y: 0.5 + s * a / (t.height || 1) });
}
function Rl(t) {
  const e = { ...t };
  return e.showParentArrow = t.showChildArrow !== !1, e.showChildArrow = !!t.showParentArrow, e.sourceAnchor = t.targetAnchor ?? null, e.targetAnchor = null, e;
}
const Rn = (t) => ({ ...bt(t), rotation: Number(mt(t, "rotationAngle")) || 0 }), zl = (t) => ({ x: t.x + t.width / 2, y: t.y + t.height / 2 });
function Dl(t, e, n, r, s, i) {
  const o = (l) => t.nodes.find((b) => A(b) === l), a = (l) => {
    throw new tt("invalid_operation_plan", 400, `${s} ${l}`);
  }, u = (l) => {
    throw new tt("no_match", 409, `${s} names no note ${JSON.stringify(l)} on the slate.`);
  }, d = (l, b) => {
    l !== b && (l.relationships.associations = l.relationships.associations.filter((m) => m !== n), b.relationships.associations.push(n));
  };
  let f = e;
  if (r.toNote !== void 0) {
    const l = o(r.toNote) ?? u(r.toNote);
    n.childId = A(l), delete n.targetPoint, n.targetAnchor = null;
  } else r.toPoint !== void 0 && (Yt(n) || (n.childId = `${Re}${i()}`), n.targetPoint = { x: r.toPoint.x, y: r.toPoint.y }, n.targetAnchor = null);
  if (r.fromNote !== void 0) {
    const l = o(r.fromNote) ?? u(r.fromNote);
    n.parentId = A(l), n.sourceAnchor = null, d(f, l), f = l;
  } else if (r.fromPoint !== void 0) {
    Yt(n) && a(`keeps one end on a note: the far end of ${n.id} is already free.`);
    const l = o(n.childId) ?? u(n.childId), b = Rl(n);
    for (const m of Object.keys(n)) delete n[m];
    Object.assign(n, b, {
      parentId: A(l),
      childId: `${Re}${i()}`,
      targetPoint: { x: r.fromPoint.x, y: r.fromPoint.y }
    }), d(f, l), f = l;
  }
  n.parentId === n.childId && a(`cannot connect ${n.id} from a note to itself.`);
  const c = (l) => {
    if (l === "target" && Yt(n)) return n.targetPoint;
    const b = o(l === "source" ? n.parentId : n.childId);
    if (!b) return null;
    const m = l === "source" ? n.sourceAnchor : n.targetAnchor;
    return m ? jl(Rn(b), m) : zl(Rn(b));
  }, h = (l, b, m) => {
    if (l === "target" && Yt(n)) {
      m && a(`cannot pin or follow the far end of ${n.id}: it is free, on no note.`);
      return;
    }
    const y = l === "source" ? "sourceAnchor" : "targetAnchor";
    if (b === "follow") n[y] = null;
    else if (b !== "pinned") n[y] = Pl(b);
    else if (!n[y]) {
      const x = o(l === "source" ? n.parentId : n.childId), v = c(l === "source" ? "target" : "source");
      x && v && (n[y] = Ll(Rn(x), v));
    }
  };
  return r.ends !== void 0 && (h("source", r.ends, !1), h("target", r.ends, !1)), r.fromEnd !== void 0 && h("source", r.fromEnd, !0), r.toEnd !== void 0 && h("target", r.toEnd, !0), f;
}
function ql(t) {
  return {
    fromEnd: t.sourceAnchor ? "pinned" : "follow",
    toEnd: Yt(t) ? "free" : t.targetAnchor ? "pinned" : "follow"
  };
}
function ao(t) {
  const { x: e, y: n, width: r, height: s } = t, i = t.rotationAngle || 0;
  if (!i) return { minX: e, minY: n, maxX: e + r, maxY: n + s };
  const o = e + r / 2, a = n + s / 2, u = i * Math.PI / 180, d = Math.cos(u), f = Math.sin(u);
  let c = 1 / 0, h = 1 / 0, l = -1 / 0, b = -1 / 0;
  for (const [y, x] of [[e, n], [e + r, n], [e + r, n + s], [e, n + s]]) {
    const v = y - o, S = x - a, O = o + v * d - S * f, p = a + v * f + S * d;
    c = Math.min(c, O), h = Math.min(h, p), l = Math.max(l, O), b = Math.max(b, p);
  }
  const m = (y) => Math.round(y * 1e6) / 1e6;
  return { minX: m(c), minY: m(h), maxX: m(l), maxY: m(b) };
}
function Bl(t, e) {
  if (e.length < 2) return [];
  const n = e.map(ao), r = Math.min(...n.map((d) => d.minX)), s = Math.max(...n.map((d) => d.maxX)), i = Math.min(...n.map((d) => d.minY)), o = Math.max(...n.map((d) => d.maxY)), a = (r + s) / 2, u = (i + o) / 2;
  return e.map((d, f) => {
    const c = n[f];
    let { x: h, y: l } = d;
    return t === "left" ? h += r - c.minX : t === "right" ? h += s - c.maxX : t === "centerH" ? h += a - (c.minX + c.maxX) / 2 : t === "top" ? l += i - c.minY : t === "bottom" ? l += o - c.maxY : t === "middle" && (l += u - (c.minY + c.maxY) / 2), { id: d.id, x: h, y: l };
  });
}
function Fl(t, e) {
  if (e.length < 3) return [];
  const n = e.map((h, l) => ({ box: h, index: l, b: ao(h) })), r = t === "horizontal", s = (h) => r ? h.b.minX : h.b.minY, i = (h) => r ? h.b.maxX - h.b.minX : h.b.maxY - h.b.minY, o = [...n].sort((h, l) => s(h) - s(l) || h.index - l.index), a = s(o[0]), d = (o.reduce((h, l) => Math.max(h, s(l) + i(l)), -1 / 0) - a - o.reduce((h, l) => h + i(l), 0)) / (o.length - 1), f = /* @__PURE__ */ new Map();
  let c = a;
  for (const h of o) {
    const l = c - s(h);
    f.set(h.index, {
      id: h.box.id,
      x: r ? h.box.x + l : h.box.x,
      y: r ? h.box.y : h.box.y + l
    }), c += i(h) + d;
  }
  return n.map((h) => f.get(h.index));
}
function pn(t, e, n) {
  const r = Math.min(t.x + t.width + n - e.x, e.x + e.width + n - t.x), s = Math.min(t.y + t.height + n - e.y, e.y + e.height + n - t.y);
  return r > 0 && s > 0 ? { x: r, y: s } : null;
}
const Yl = 4e6;
function Gl(t, e, { gap: n = 20 } = {}) {
  const r = t.map((f) => ({ ...f })), s = e.map((f) => ({ ...f })), i = (f, c, h, l, b) => {
    const m = f.x + f.width / 2 - (c.x + c.width / 2), y = f.y + f.height / 2 - (c.y + c.height / 2);
    h.y <= h.x ? f.y += (y > 0 || y === 0 && b > 0 ? 1 : -1) * h.y * l : f.x += (m > 0 || m === 0 && b > 0 ? 1 : -1) * h.x * l;
  }, o = Math.max(1, r.length * (s.length + r.length / 2)), a = Math.max(1, Math.min(1e3, Math.floor(Yl / o)));
  let u = !1;
  for (let f = 0; f < a; f += 1) {
    let c = !1;
    for (let h = 0; h < r.length; h += 1) {
      for (const l of s) {
        const b = pn(r[h], l, n);
        b && (i(r[h], l, b, 1, 1), c = !0);
      }
      for (let l = h + 1; l < r.length; l += 1) {
        const b = pn(r[h], r[l], n);
        b && (i(r[h], r[l], b, 0.5, -1), i(r[l], r[h], b, 0.5, 1), c = !0);
      }
    }
    if (!c) {
      u = !0;
      break;
    }
  }
  const d = (f) => Math.round(f * 100) / 100;
  for (const f of r)
    f.x = d(f.x), f.y = d(f.y);
  return u || Hl(r, s, n), r.map(({ id: f, x: c, y: h }) => ({ id: f, x: c, y: h }));
}
function Hl(t, e, n) {
  const r = [...e], s = [];
  for (const l of t)
    r.some((b) => pn(l, b, n)) ? s.push(l) : r.push(l);
  if (!s.length) return;
  const i = Math.min(...t.map((l) => l.x)), o = r.length ? Math.max(...r.map((l) => l.y + l.height)) + n : Math.min(...t.map((l) => l.y)), a = r.length ? Math.max(...r.map((l) => l.x + l.width)) : i, u = s.reduce((l, b) => l + (b.width + n) * (b.height + n), 0), d = Math.max(a - i, Math.sqrt(u) * 1.5, ...s.map((l) => l.width));
  let f = i, c = o, h = 0;
  for (const l of s)
    f > i && f + l.width > i + d && (f = i, c += h + n, h = 0), l.x = f, l.y = c, f += l.width + n, h = Math.max(h, l.height);
}
function Ul(t, e, { gap: n = 48, obstacles: r = [] } = {}) {
  if (!t.length) return [];
  const s = new Map(t.map((p) => [p.id, p])), i = new Map(t.map((p) => [p.id, []])), o = new Map(t.map((p) => [p.id, 0]));
  for (const [p, g] of e)
    !s.has(p) || !s.has(g) || p === g || (i.get(p).push(g), o.set(g, o.get(g) + 1));
  const a = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = [], f = (p) => {
    d.push(p), u.set(p, 0), a.set(p, []);
    const g = [p];
    for (; g.length; ) {
      const w = g.shift();
      for (const _ of i.get(w))
        u.has(_) || (u.set(_, u.get(w) + 1), a.set(_, []), a.get(w).push(_), g.push(_));
    }
  };
  for (const p of t) o.get(p.id) === 0 && !u.has(p.id) && f(p.id);
  for (const p of t) u.has(p.id) || f(p.id);
  const c = [];
  for (const p of t) {
    const g = u.get(p.id);
    c[g] = Math.max(c[g] ?? 0, p.height);
  }
  const h = Math.min(...t.map((p) => p.x)), l = Math.min(...t.map((p) => p.y)), b = [];
  c.forEach((p, g) => {
    b[g] = g === 0 ? l : b[g - 1] + c[g - 1] + n;
  });
  const m = /* @__PURE__ */ new Map(), y = (p) => {
    const g = a.get(p), w = g.reduce((k, T) => k + y(T), 0) + n * Math.max(0, g.length - 1), _ = Math.max(s.get(p).width, w);
    return m.set(p, _), _;
  }, x = /* @__PURE__ */ new Map(), v = (p, g) => {
    const w = s.get(p), _ = a.get(p), k = m.get(p), T = b[u.get(p)];
    if (!_.length) {
      x.set(p, { id: p, x: g + (k - w.width) / 2, y: T });
      return;
    }
    const I = _.reduce((C, K) => C + m.get(K), 0) + n * (_.length - 1);
    let E = g + (k - I) / 2;
    for (const C of _)
      v(C, E), E += m.get(C) + n;
    const q = x.get(_[0]), P = x.get(_[_.length - 1]), D = (q.x + s.get(_[0]).width / 2 + P.x + s.get(_[_.length - 1]).width / 2) / 2, M = Math.min(Math.max(D - w.width / 2, g), g + k - w.width);
    x.set(p, { id: p, x: M, y: T });
  };
  let S = h;
  for (const p of d) {
    const g = y(p);
    v(p, S), S += g + n;
  }
  const O = t.map((p) => x.get(p.id));
  return Wl(t, O, r, n);
}
function Wl(t, e, n, r) {
  if (!n.length) return e;
  let s = 0;
  for (let i = 0; i <= n.length; i += 1) {
    let o = 0;
    if (e.forEach((a, u) => {
      const d = { ...t[u], x: a.x, y: a.y + s };
      for (const f of n)
        pn(d, f, r) && (o = Math.max(o, f.y + f.height + r - d.y));
    }), !o) break;
    s += o;
  }
  return s ? e.map((i) => ({ ...i, y: i.y + s })) : e;
}
function Xl() {
  const t = "abcdefghijklmnopqrstuvwxyz0123456789";
  let e = "";
  for (let n = 0; n < 12; n += 1) e += t[Math.floor(Math.random() * t.length)];
  return e;
}
function Vl(t) {
  const e = (i) => {
    const o = (parseInt(i, 16) || 0) / 255;
    return o <= 0.03928 ? o / 12.92 : Math.pow((o + 0.055) / 1.055, 2.4);
  }, n = (i) => 0.2126 * e(i.substr(1, 2)) + 0.7152 * e(i.substr(3, 2)) + 0.0722 * e(i.substr(-2)), r = (i, o) => {
    const [a, u] = [n(i), n(o)];
    return (Math.max(a, u) + 0.05) / (Math.min(a, u) + 0.05);
  }, s = /^#[0-9a-f]{6}$/i.test(t) ? t : "#7aa2c8";
  return r(s, "#ffffff") > r(s, "#000000") ? "#ffffff" : "#000000";
}
function Kl(t, e, n) {
  return t.x < e.x + e.width + n && t.x + t.width + n > e.x && t.y < e.y + e.height + n && t.y + t.height + n > e.y;
}
function Zl(t, e, n, r, s, i) {
  let o = t;
  for (let a = 0; a <= e.length; a += 1) {
    const u = e.filter((c) => o.some((h) => Kl({ ...h, width: n, height: r }, c, i)));
    if (!u.length) return o;
    let d = 0, f = 0;
    s === "left" ? d = Math.min(...u.map((c) => c.x - i)) - Math.max(...o.map((c) => c.x + n)) : s === "above" ? f = Math.min(...u.map((c) => c.y - i)) - Math.max(...o.map((c) => c.y + r)) : s === "below" || s === "center" ? f = Math.max(...u.map((c) => c.y + c.height + i)) - Math.min(...o.map((c) => c.y)) : d = Math.max(...u.map((c) => c.x + c.width + i)) - Math.min(...o.map((c) => c.x)), o = o.map((c) => ({ x: c.x + d, y: c.y + f }));
  }
  return o;
}
function co(t, e) {
  if (e) {
    const n = t.nodes.find((s) => A(s) === e);
    if (n) return n;
    const r = t.nodes.filter((s) => `${s.options.text ?? ""}`.trim().toLowerCase() === e.trim().toLowerCase());
    if (r.length === 1) return r[0];
  }
  return [...t.nodes].sort((n, r) => bt(r).x + bt(r).width - (bt(n).x + bt(n).width))[0];
}
function mr(t, e) {
  const n = e === "grid" ? Math.ceil(Math.sqrt(t)) : t;
  return Array.from({ length: t }, (r, s) => ({
    row: e === "column" ? s : e === "grid" ? Math.floor(s / n) : 0,
    column: e === "column" ? 0 : e === "grid" ? s % n : s
  }));
}
function Jl(t, e, n, r) {
  const s = e.count, i = e.placement || {}, o = i.gap ?? (i.connect ? Ch : 48);
  if (e.x !== void 0 && e.y !== void 0) {
    const h = i.arrangement || "row";
    return { points: mr(s, h).map(({ row: b, column: m }) => ({
      x: e.x + m * (n + o),
      y: e.y + b * (r + o)
    })), arrangement: h, gap: o };
  }
  const a = co(t, i.relativeTo), u = a ? bt(a) : { x: 0, y: 0, width: 160, height: 100 }, d = i.direction || "right", f = i.arrangement || (["left", "right"].includes(d) ? "column" : "row"), c = mr(s, f).map(({ row: h, column: l }) => {
    let b = u.x + l * (n + o), m = u.y + h * (r + o);
    return d === "right" && (b += u.width + o), d === "left" && (b -= n + o), d === "below" && (m += u.height + o), d === "above" && (m -= r + o), { x: b, y: m };
  });
  return { points: Zl(c, t.nodes.map(bt), n, r, d, o), arrangement: f, gap: o };
}
function Ql(t, e) {
  if (!t) return { childId: `${Re}${e()}` };
  const n = t.match(/->(__free_.+)$/);
  return { id: t, childId: n ? n[1] : `${Re}${t.replace(/[^A-Za-z0-9_-]/g, "_")}` };
}
function zn(t, e) {
  if (!t.has(e)) return e;
  let n = 2;
  for (; t.has(`${e}~${n}`); ) n += 1;
  return `${e}~${n}`;
}
const Dn = (t, e) => JSON.stringify([t, e]);
function Oe(t, e, n) {
  return new tt(
    "id_taken",
    409,
    `${t} names ${e} ids already in use: ${n.join(", ")}. Choose new ids, or name the existing ${e}s in a later operation.`,
    { ids: n }
  );
}
const $s = (t, e) => JSON.stringify(t) === JSON.stringify(e), td = ["id", "name", "text", "xPos", "yPos", "x", "y", "isLocked"], qn = (t) => JSON.parse(JSON.stringify(t)), tn = 1e6, Ss = {
  "align-left": "left",
  "align-center": "centerH",
  "align-right": "right",
  "align-top": "top",
  "align-middle": "middle",
  "align-bottom": "bottom"
}, ue = (t) => ({ id: A(t), ...bt(t), rotationAngle: mt(t, "rotationAngle") });
function Id(t, e, n = {}) {
  const r = vn(n), s = kn(n), i = n.idFactory || Xl, o = Sn(t), a = Il(e, {
    ...n,
    existingNodeIds: o.nodes.map(A),
    existingConnectionIds: jt(o).map(({ association: h }) => h.id)
  });
  if (!a.valid)
    throw new tt("invalid_operation_plan", 400, a.errors.join(" "), { errors: a.errors });
  const u = JSON.stringify(o), d = o.nodes.length, f = [], c = {
    created: [],
    updated: [],
    deleted: [],
    connected: [],
    disconnected: [],
    connectionsUpdated: [],
    operations: [],
    skipped: [],
    warnings: [],
    unchanged: !1
  };
  if (e.operations.forEach((h, l) => {
    const b = l + 1, m = `Operation ${b}`, y = { operation: b, kind: h.kind, matched: [], changed: [] };
    c.operations.push(y);
    const x = () => c.warnings.push(`${m} matched no notes.`), v = (p) => {
      c.skipped.push({ operation: b, id: A(p), reason: "locked" });
    }, S = (p) => {
      const g = o.nodes.length + p;
      if (p > 0 && g > s.notesPerSlate && g > d)
        throw new tt(
          "note_limit",
          422,
          `${m} would leave ${g} notes; a slate can hold at most ${s.notesPerSlate} notes.`,
          { limit: s.notesPerSlate, operation: b }
        );
    }, O = (p, g) => {
      if (g > 0 && p > s.connectorsPerSlate)
        throw new tt(
          "connector_limit",
          422,
          `${m} would leave ${p} connectors; a slate can hold at most ${s.connectorsPerSlate} connectors.`,
          { limit: s.connectorsPerSlate, operation: b }
        );
    };
    switch (h.kind) {
      case "add_nodes": {
        if (h.ink !== void 0) {
          const et = no(h.ink);
          if (!et.ok) throw new tt("invalid_operation_plan", 400, `${m} ink ${et.message}`, { operation: b });
          const ke = new Set(o.nodes.map(A)), _t = h.ids?.[0] || i();
          if (y.matched.push(_t), ke.has(_t)) {
            if (!n.replay) throw Oe(m, "note", [_t]);
          } else {
            S(1);
            const it = ro(et.ink), ie = { ...it.options, id: _t, name: _t };
            H.x.store(ie, it.x, r), H.y.store(ie, it.y, r), o.nodes.push({ options: ie, relationships: { associations: [] } }), y.changed.push(_t), c.created.push(_t);
          }
          f.push({ ...h, ids: [_t] });
          return;
        }
        const p = h.preset ? yo[h.preset] : void 0, g = h.placement?.connect === !0, w = g ? o.nodes.find((et) => A(et) === h.placement.relativeTo) : void 0;
        if (g && !w)
          throw new tt("no_match", 409, `${m} placement.relativeTo names no note on the slate to connect from.`, { operation: b });
        if (w && w.options.isLocked === !0) {
          v(w);
          return;
        }
        const _ = h.shape ?? p?.shape, k = w ? bt(w) : void 0, T = typeof _ == "string" && _.toLowerCase() === "triangle", I = _ && typeof _ == "object" ? uo(_) : 0, E = h.media !== void 0 ? Qi(h.media) : null;
        if (E && !E.ok) throw new tt("invalid_operation_plan", 400, `${m} media ${E.message}`, { operation: b });
        const q = h.photo !== void 0 ? to(h.photo) : null;
        if (q && !q.ok) throw new tt("invalid_operation_plan", 400, `${m} photo ${q.message}`, { operation: b });
        const P = E ? ol : q?.ok ? wl(q.photo.width, q.photo.height) : void 0, D = h.width ?? P?.width ?? p?.width ?? k?.width ?? (T ? 150 : I ? Math.round(I >= 1 ? 180 : 180 * I) : 180), M = h.height ?? P?.height ?? p?.height ?? k?.height ?? (T ? 130 : I ? Math.round(I >= 1 ? 180 / I : 180) : 110), C = w ?? co(o, h.placement?.relativeTo), K = h.style?.backgroundColor || p?.style?.backgroundColor || C?.options.backgroundColor || "#7aa2c8", { points: W, arrangement: xt, gap: St } = Jl(o, h, D, M), st = new Set(jt(o).map(({ association: et }) => et.id)), qt = new Set(o.nodes.map(A)), ht = (h.ids || []).filter((et) => qt.has(et));
        if (ht.length && !n.replay) throw Oe(m, "note", ht);
        const ve = W.map((et, ke) => h.ids?.[ke] || i());
        S(ve.filter((et) => !qt.has(et)).length), w && O(st.size + ve.filter((et) => !qt.has(et)).length, ve.length), W.forEach(({ x: et, y: ke }, _t) => {
          const it = ve[_t];
          if (y.matched.push(it), qt.has(it)) return;
          const ie = h.text ? h.count > 1 ? h.text.replace(/\{n\}/g, `${_t + 1}`) : h.text : "", Ve = w ? qn(w.options) : void 0;
          if (Ve) for (const Ct of td) delete Ve[Ct];
          const Pt = Ve ? { ...Ve, id: it, name: it, text: ie, width: D, height: M } : {
            id: it,
            name: it,
            text: ie,
            defaultShaped: !0,
            width: D,
            height: M,
            backgroundColor: K,
            borderColor: "#333333",
            borderWidth: 1,
            borderOpacity: 1,
            borderStyle: "solid",
            opacity: 1,
            fontFamily: "Manrope",
            fontSize: 20,
            textXAlign: "middle",
            textYAlign: "middle",
            lineColor: "#333333",
            lineWidth: 3,
            filters: { vect: null, text: null },
            animations: { vect: null, text: null }
          };
          _ && H.shape.store(Pt, _, r), H.x.store(Pt, et, r), H.y.store(Pt, ke, r), w || H.foregroundColor.store(Pt, Vl(K), r);
          for (const [Ct, On] of Object.entries(p?.style || {})) H[Ct].store(Pt, On, r);
          for (const [Ct, On] of Object.entries(h.style || {})) H[Ct].store(Pt, On, r);
          if (E?.ok && pl(Pt, E.media), q?.ok && xl(Pt, q.photo), o.nodes.push({ options: Pt, relationships: { associations: [] } }), y.changed.push(it), c.created.push(it), w) {
            const Ct = zn(st, Me(A(w), it));
            st.add(Ct), w.relationships.associations.push({ id: Ct, parentId: A(w), childId: it, ...jn }), c.connected.push(Ct);
          }
        });
        const { placement: wd, ...mo } = h;
        f.push({
          ...mo,
          ids: ve,
          x: W[0].x,
          y: W[0].y,
          placement: { arrangement: xt, gap: St, ...w ? { relativeTo: A(w), connect: !0 } : {} }
        });
        return;
      }
      case "update_nodes": {
        const p = Ot(o, h.target, `${m} target`);
        y.matched = p.map(A), p.length || x();
        const g = [];
        for (const w of p) {
          if (w.options.isLocked === !0 && h.changes.locked !== !1) {
            v(w);
            continue;
          }
          const _ = JSON.stringify(w.options);
          for (const [k, T] of Object.entries(h.changes))
            Xe[k] || H[k].store(w.options, T, r);
          ed(w.options, h.changes), g.push(A(w)), JSON.stringify(w.options) !== _ && y.changed.push(A(w));
        }
        if (h.changes.order && g.length) {
          const w = new Set(g), _ = o.nodes.map(A), k = o.nodes.filter((I) => w.has(A(I))), T = o.nodes.filter((I) => !w.has(A(I)));
          o.nodes = h.changes.order === "front" ? [...T, ...k] : [...k, ...T], o.nodes.forEach((I, E) => {
            const q = A(I);
            w.has(q) && _[E] !== q && !y.changed.includes(q) && y.changed.push(q);
          });
        }
        c.updated.push(...g), g.length && f.push({ kind: "update_nodes", target: { ids: g }, changes: h.changes });
        return;
      }
      case "delete_nodes": {
        const p = Ot(o, h.target, `${m} target`);
        if (y.matched = p.map(A), p.length || x(), !h.target.ids && o.nodes.length > 1 && p.length === o.nodes.length && !io.test(n.userMessage || ""))
          throw new tt("invalid_operation_plan", 400, `${m} cannot delete every note without an explicit request.`);
        const w = /* @__PURE__ */ new Set();
        for (const _ of p)
          _.options.isLocked === !0 ? v(_) : w.add(A(_));
        o.nodes = o.nodes.filter((_) => !w.has(A(_)));
        for (const _ of o.nodes)
          _.relationships.associations = _.relationships.associations.filter(
            (k) => !w.has(k.parentId) && !w.has(k.childId)
          );
        y.changed = [...w], c.deleted.push(...w), w.size && f.push({ kind: "delete_nodes", target: { ids: [...w] } });
        return;
      }
      case "tidy_ink": {
        const p = Ot(o, h.target, `${m} target`).filter((k) => Xr(k.options));
        y.matched = p.map(A), p.length || x();
        const g = new Set(o.nodes.map(A)), w = [], _ = [];
        for (const k of p) {
          if (k.options.isLocked === !0) {
            v(k);
            continue;
          }
          const T = Tl(k.options);
          if (!T) continue;
          const I = A(k), E = h.ids?.[_.length] || i();
          if (g.has(E)) throw Oe(m, "note", [E]);
          g.add(E);
          const q = o.nodes.indexOf(k), P = { ...T, id: E, name: E };
          H.x.store(P, T.x, r), H.y.store(P, T.y, r), o.nodes[q] = { options: P, relationships: k.relationships };
          for (const D of o.nodes)
            for (const M of D.relationships.associations)
              M.parentId === I && (M.parentId = E), M.childId === I && (M.childId = E);
          w.push(I), _.push(E);
        }
        y.changed = _, c.deleted.push(...w), c.created.push(..._), p.length && !_.length && c.warnings.push(`${m} found no stroke that looks like a shape or a straight line.`), _.length && f.push({ kind: "tidy_ink", target: { ids: w }, ids: _ });
        return;
      }
      case "duplicate_nodes": {
        const p = Ot(o, h.target, `${m} target`);
        y.matched = p.map(A), p.length || x();
        const g = h.offset ?? jh, w = new Set(o.nodes.map(A)), _ = (h.ids || []).filter((P) => w.has(P));
        if (_.length && !n.replay) throw Oe(m, "note", _);
        const k = p.map((P, D) => h.ids?.[D] || i());
        S(k.filter((P) => !w.has(P)).length);
        for (const P of p) {
          const D = mt(P, "x") + g.x, M = mt(P, "y") + g.y;
          if (Math.abs(D) > tn || Math.abs(M) > tn)
            throw new tt(
              "invalid_operation_plan",
              400,
              `${m} would put the copy of ${A(P)} at ${D}, ${M}; a note's position must be from -${tn} to ${tn}.`
            );
        }
        const T = new Map(p.map((P, D) => [A(P), k[D]])), I = /* @__PURE__ */ new Map();
        p.forEach((P, D) => {
          const M = k[D];
          if (w.has(M)) return;
          const C = { options: { ...qn(P.options), id: M, name: M }, relationships: { associations: [] } };
          H.x.store(C.options, mt(P, "x") + g.x, r), H.y.store(C.options, mt(P, "y") + g.y, r), o.nodes.push(C), I.set(M, C), y.changed.push(M), c.created.push(M);
        });
        const E = new Set(jt(o).map(({ association: P }) => P.id));
        let q = 0;
        for (const P of p) {
          const D = I.get(T.get(A(P)));
          if (D)
            for (const M of P.relationships.associations) {
              const C = T.get(M.childId);
              if (!C || Yt(M)) continue;
              const K = zn(E, Me(A(D), C));
              E.add(K), D.relationships.associations.push({ ...qn(M), id: K, parentId: A(D), childId: C }), c.connected.push(K), q += 1;
            }
        }
        O(E.size, q), p.length && f.push({ kind: "duplicate_nodes", target: { ids: p.map(A) }, ids: k, offset: { ...g } });
        return;
      }
      case "connect_nodes": {
        const p = Ot(o, h.from, `${m} from`), g = h.to?.point, w = g ? [] : Ot(o, h.to, `${m} to`);
        (!p.length || !g && !w.length) && x();
        const _ = p.length * (g ? 1 : w.length);
        if (_ > s.connectorsPerOperation)
          throw new tt(
            "connector_limit",
            422,
            `${m} would join ${_} pairs of notes; one operation may join at most ${s.connectorsPerOperation}.`,
            { limit: s.connectorsPerOperation }
          );
        const k = /* @__PURE__ */ new Set(), T = /* @__PURE__ */ new Map();
        for (const { association: D } of jt(o)) {
          k.add(D.id);
          const M = Dn(D.parentId, D.childId);
          T.has(M) || T.set(M, D.id);
        }
        const I = [], E = [], q = [];
        let P = 0;
        for (const D of p) {
          const M = A(D), C = g ? [null] : w.filter((K) => A(K) !== M);
          if (D.options.isLocked === !0) {
            C.length && v(D), P += C.length;
            continue;
          }
          C.length && q.push(M);
          for (const K of C) {
            const W = h.ids?.[P];
            if (P += 1, !K) {
              const qt = Ql(W, i), ht = qt.id ?? Me(M, qt.childId);
              if (k.has(ht)) {
                n.replay || I.push(ht), E.push(ht), y.matched.push(ht);
                continue;
              }
              D.relationships.associations.push({ id: ht, parentId: M, childId: qt.childId, targetPoint: { ...g }, ...jn, ...h.style || {} }), k.add(ht), E.push(ht), y.matched.push(ht), y.changed.push(ht), c.connected.push(ht);
              continue;
            }
            const xt = A(K), St = T.get(Dn(M, xt));
            if (St) {
              E.push(St), y.matched.push(St);
              continue;
            }
            if (W && k.has(W)) {
              n.replay || I.push(W), E.push(W), y.matched.push(W);
              continue;
            }
            const st = W || zn(k, Me(M, xt));
            D.relationships.associations.push({ id: st, parentId: M, childId: xt, ...jn, ...h.style || {} }), k.add(st), T.set(Dn(M, xt), st), E.push(st), y.matched.push(st), y.changed.push(st), c.connected.push(st);
          }
        }
        if (I.length) throw Oe(m, "connector", I);
        if (k.size > s.connectorsPerSlate && y.changed.length)
          throw new tt(
            "connector_limit",
            422,
            `A slate can hold at most ${s.connectorsPerSlate} connectors; this plan would leave ${k.size}.`,
            { limit: s.connectorsPerSlate }
          );
        y.changed.length && f.push({
          kind: "connect_nodes",
          from: { ids: q },
          to: g ? { point: { ...g } } : { ids: w.map(A) },
          ids: E,
          ...h.style ? { style: h.style } : {}
        });
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        let p;
        if (h.connectionIds) {
          const g = new Set(h.connectionIds);
          p = jt(o).filter(({ association: w }) => g.has(w.id));
        } else {
          const g = new Set(Ot(o, h.from, `${m} from`).map(A)), w = new Set(Ot(o, h.to, `${m} to`).map(A));
          p = jt(o).filter(
            ({ association: _ }) => g.has(_.parentId) && w.has(_.childId) || w.has(_.parentId) && g.has(_.childId)
          );
        }
        if (y.matched = p.map(({ association: g }) => g.id), p.length || c.warnings.push(`${m} matched no connectors.`), h.kind === "disconnect_nodes") {
          for (const { node: g, association: w } of p)
            g.relationships.associations = g.relationships.associations.filter((_) => _ !== w);
          y.changed = [...y.matched], c.disconnected.push(...y.matched), p.length && f.push({ kind: "disconnect_nodes", connectionIds: y.matched });
          return;
        }
        for (const { node: g, association: w } of p) {
          const _ = JSON.stringify([A(g), w]), k = Object.entries(h.changes).filter(([I]) => !Yr.includes(I));
          for (const [I, E] of k) w[Ut[I].field || I] = E;
          const T = Dl(o, g, w, h.changes, m, i);
          JSON.stringify([A(T), w]) !== _ && y.changed.push(w.id);
        }
        c.connectionsUpdated.push(...y.matched), p.length && f.push({ kind: "update_connections", connectionIds: y.matched, changes: h.changes });
        return;
      }
      case "arrange_nodes": {
        const p = Ot(o, h.target, `${m} target`);
        y.matched = p.map(A), p.length || x();
        const g = p.filter((M) => M.options.isLocked !== !0 ? !0 : (v(M), !1));
        if (!g.length) return;
        const w = h.layout;
        let _;
        if (Ss[w]) _ = Bl(Ss[w], g.map(ue));
        else if (w === "distribute-horizontal" || w === "distribute-vertical")
          _ = Fl(w === "distribute-horizontal" ? "horizontal" : "vertical", g.map(ue));
        else if (w === "tidy") {
          const M = new Set(g.map(A)), C = o.nodes.filter((K) => !M.has(A(K))).map(ue);
          _ = Gl(g.map(ue), C, { gap: h.gap ?? 20 });
        } else if (w === "tree") {
          const M = jt(o).filter(({ association: W }) => !Yt(W)).map(({ association: W }) => [W.parentId, W.childId]), C = new Set(g.map(A)), K = o.nodes.filter((W) => !C.has(A(W))).map(ue);
          _ = Ul(g.map(ue), M, { gap: h.gap ?? 48, obstacles: K });
        }
        if (_) {
          const M = new Map(g.map((C) => [A(C), C]));
          for (const C of _) {
            const K = M.get(C.id), W = [mt(K, "x"), mt(K, "y")];
            H.x.store(K.options, C.x, r), H.y.store(K.options, C.y, r), $s(W, [C.x, C.y]) || y.changed.push(C.id);
          }
          c.updated.push(...g.map(A)), f.push({ kind: "arrange_nodes", target: { ids: g.map(A) }, layout: h.layout, ...h.gap !== void 0 ? { gap: h.gap } : {} });
          return;
        }
        const k = g.map(bt), T = h.gap ?? 48, I = Math.min(...k.map((M) => M.x)), E = Math.min(...k.map((M) => M.y)), q = Math.max(...k.map((M) => M.width), 120), P = Math.max(...k.map((M) => M.height), 80), D = mr(g.length, h.layout === "circle" ? "row" : h.layout);
        g.forEach((M, C) => {
          const K = [mt(M, "x"), mt(M, "y")];
          let W, xt;
          if (h.layout === "circle") {
            const St = Math.max(180, g.length * 35), st = Math.PI * 2 * C / g.length;
            W = I + St + Math.cos(st) * St, xt = E + St + Math.sin(st) * St;
          } else
            W = I + D[C].column * (q + T), xt = E + D[C].row * (P + T);
          H.x.store(M.options, W, r), H.y.store(M.options, xt, r), $s(K, [W, xt]) || y.changed.push(A(M));
        }), c.updated.push(...g.map(A)), f.push({ kind: "arrange_nodes", target: { ids: g.map(A) }, layout: h.layout, ...h.gap !== void 0 ? { gap: T } : {} });
        return;
      }
      case "update_slate": {
        const p = h.changes, g = JSON.stringify(o);
        for (const [w, _] of Object.entries(ge))
          p[w] !== void 0 && _.store(o, p[w]);
        JSON.stringify(o) !== g && y.changed.push("slate"), f.push({ kind: "update_slate", changes: p });
        return;
      }
    }
  }), n.requireMatches && c.warnings.length) {
    const h = c.warnings[0];
    throw new tt("no_match", 409, h, { operation: Number(h.match(/^Operation (\d+)/)?.[1]) });
  }
  return c.unchanged = JSON.stringify(o) === u, { slate: o, materializedPlan: { message: e.message.trim(), operations: f }, report: c };
}
function ed(t, e) {
  const n = e.shape;
  if (!n || typeof n != "object" || t.shape !== "custom" || e.width !== void 0 && e.height !== void 0) return;
  const r = uo(n);
  if (!r) return;
  const s = (i) => Math.round(Math.min(5e3, Math.max(20, i)));
  e.height !== void 0 ? t.width = s(Number(t.height) * r) : t.height = s(Number(t.width || 180) / r);
}
function uo(t) {
  const e = gr(t);
  return e.ok && e.shape.aspect > 0 ? Math.min(10, Math.max(0.1, e.shape.aspect)) : 0;
}
const Os = ["id", ...Object.keys(H), "image", "media", "photo", "ink", "styleRole"], en = Object.freeze({ notes: 100, maxNotes: 500, maxChars: 6e4 }), ze = (t) => t.options.isComment === !0;
function ho(t, e) {
  const n = t.options, r = (i) => !e || e.includes(i), s = { id: A(t) };
  for (const [i, o] of Object.entries(H)) {
    if (!r(i)) continue;
    const a = o.read(n);
    s[i] = a === void 0 ? null : a;
  }
  return r("image") && (s.image = n.image || null), r("media") && (s.media = ml(n)), r("photo") && (s.photo = _l(n)), r("ink") && (s.ink = so(n)), r("styleRole") && (s.styleRole = typeof n.styleRole == "string" ? n.styleRole : null), s;
}
function lo(t) {
  const e = Yt(t), n = { id: t.id, from: t.parentId, to: e ? null : t.childId };
  for (const [s, i] of Object.entries(Ut)) {
    if (Yr.includes(s)) continue;
    const o = t[i.field ?? s];
    n[s] = o === void 0 ? null : o;
  }
  e && (n.toPoint = t.targetPoint ?? null);
  const r = ql(t);
  return (r.fromEnd !== "follow" || r.toEnd !== "follow") && Object.assign(n, r), n;
}
const be = (t) => new tt("invalid_selection", 400, t);
function nd(t) {
  const e = {};
  if (t.ids !== void 0 && (e.ids = t.ids), t.within !== void 0 && (e.within = t.within), t.groupId !== void 0 && (e.groupId = t.groupId), t.q !== void 0)
    e.text = t.q, e.all = !0, t.match !== void 0 && (e.match = t.match);
  else if (t.match !== void 0)
    throw be("match goes with q.");
  if (!Object.keys(e).length) return null;
  const n = Jt(e, "selection").map(
    (r) => r.replace("selection.text", "q").replace(/selection\./g, "").replace("by text", "by q")
  );
  if (n.length) throw be(n.join(" "));
  return e;
}
const rd = (t) => btoa(encodeURIComponent(JSON.stringify(t))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
function sd(t) {
  try {
    const { after: e, at: n } = JSON.parse(decodeURIComponent(atob(t.replace(/-/g, "+").replace(/_/g, "/"))));
    if (typeof e == "string" && e && Number.isSafeInteger(n) && n >= 0) return { after: e, at: n };
  } catch {
  }
  throw be("cursor is not one this slate gave. Read again from the first page.");
}
function id(t, { after: e, at: n }) {
  let r = -1;
  if (t.forEach((s, i) => {
    A(s) === e && (r < 0 || Math.abs(i - n) < Math.abs(r - n)) && (r = i);
  }), r < 0) throw be("The note this cursor continues from is gone. Read again from the first page.");
  return r + 1;
}
function od(t) {
  if (!t.length) return null;
  const e = t.map(bt), n = Math.min(...e.map((o) => o.x)), r = Math.min(...e.map((o) => o.y)), s = Math.max(...e.map((o) => o.x + o.width)), i = Math.max(...e.map((o) => o.y + o.height));
  return { x: n, y: r, width: s - n, height: i - r };
}
function Ed(t, e = {}) {
  const n = Sn(t), r = n.nodes.filter((x) => !ze(x)), s = e.fields;
  if (s !== void 0) {
    const x = s.filter((v) => !Os.includes(v));
    if (x.length) throw be(`Unknown note field: ${x.join(", ")}. Choose from ${Os.join(", ")}.`);
  }
  const i = e.limit ?? en.notes;
  if (!Number.isInteger(i) || i < 1 || i > en.maxNotes)
    throw be(`limit must be a whole number from 1 to ${en.maxNotes}.`);
  const o = e.maxChars ?? en.maxChars, a = nd(e), u = a ? Ot({ ...n, nodes: r }, a, "selection") : r;
  let d = 0;
  e.cursor !== void 0 && (d = id(u, sd(e.cursor)));
  const f = new Set(n.nodes.filter(ze).map(A)), c = /* @__PURE__ */ new Map();
  for (const { association: x } of jt(n)) {
    if (f.has(x.parentId) || f.has(x.childId)) continue;
    const v = c.get(x.parentId) ?? [];
    v.push(x), c.set(x.parentId, v);
  }
  const h = [], l = [];
  let b = 0, m = d;
  for (; m < u.length && h.length < i; m += 1) {
    const x = u[m], v = ho(x, s), S = (c.get(A(x)) ?? []).map(lo), O = JSON.stringify(v).length + JSON.stringify(S).length;
    if (h.length && b + O > o) break;
    b += O, h.push(v), l.push(...S);
  }
  const y = h[h.length - 1];
  return {
    name: n.options.name || "",
    description: n.options.description || "",
    background: el(n.options.containerStyle),
    style: n.options.style && typeof n.options.style == "object" ? n.options.style : null,
    bounds: od(r),
    nodeCount: u.length,
    nodes: h,
    connections: l,
    nextCursor: m < u.length && y ? rd({ after: y.id, at: m - 1 }) : null
  };
}
const ad = [
  "id",
  "name",
  "description",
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
  "isTemplate",
  "basedOnTemplate",
  "allowCollaboration",
  "defaultLineColor",
  "style",
  "layoutType",
  "disableAutoLayoutOfManuallyPositionedNodes",
  "nodeOrder",
  "viewPort",
  "containerStyle"
];
function Nd(t) {
  const e = Sn(t), n = new Set(e.nodes.filter(ze).map(A)), r = {};
  for (const i of ad) e.options[i] !== void 0 && (r[i] = e.options[i]);
  const s = e.nodes.filter((i) => !n.has(A(i))).map((i) => ({
    options: i.options,
    relationships: {
      ...i.relationships,
      associations: i.relationships.associations.filter((o) => !n.has(o.childId))
    }
  }));
  return { options: r, nodes: s, shareId: `${t?.shareId ?? e.options.shareId ?? ""}` };
}
const cd = ["text", "shape", "x", "y", "width", "height", "rotationAngle", "locked", "templateCategory", "hiddenControls"], ud = [
  "lineColor",
  "lineWidth",
  "lineOpacity",
  "lineType",
  "lineCurveType",
  "lineCurviness",
  "showParentArrow",
  "showChildArrow"
];
function Pd(t) {
  const e = Sn(t), n = e.nodes.filter((o) => !ze(o)), r = new Set(e.nodes.filter(ze).map((o) => o.options.id)), s = n.slice(0, 150).map((o) => {
    const a = ho(o, cd);
    return {
      id: a.id,
      text: `${a.text ?? ""}`.replace(/\s+/g, " ").trim().slice(0, 240),
      shape: a.shape,
      x: a.x,
      y: a.y,
      width: Number(a.width ?? 120),
      height: Number(a.height ?? 80),
      ...a.rotationAngle ? { rotationAngle: a.rotationAngle } : {},
      ...a.locked === !0 ? { locked: !0 } : {},
      ...a.templateCategory ? { templateCategory: a.templateCategory } : {},
      ...a.hiddenControls?.length ? { hiddenControls: a.hiddenControls } : {},
      ...Xr(o.options) ? { ink: o.options.ink.tool } : {}
    };
  }), i = jt(e).filter(({ association: o }) => !r.has(o.parentId) && !r.has(o.childId)).slice(0, 250).map(({ association: o }) => {
    const a = lo(o);
    return {
      id: a.id,
      from: a.from,
      to: a.to,
      ..."toPoint" in a ? { toPoint: a.toPoint } : {},
      // Whether each end follows its note, is pinned to a spot on its edge, or is free.
      ..."fromEnd" in a ? { fromEnd: a.fromEnd, toEnd: a.toEnd } : {},
      label: a.label || "",
      // A key the connector does not store reads as undefined, as it always has in the summary.
      ...Object.fromEntries(ud.map((u) => [u, a[u] ?? void 0]))
    };
  });
  return {
    name: e.options.name || "",
    description: e.options.description || "",
    nodeCount: n.length,
    nodes: s,
    connections: i
  };
}
const hd = /^Operation (\d+) (.+)$/s, ld = {
  has: "have",
  is: "are",
  needs: "need",
  adds: "add",
  references: "reference",
  requires: "require",
  contains: "contain",
  gives: "give",
  names: "name",
  moves: "move",
  keeps: "keep",
  sets: "set"
};
function As(t) {
  const e = [...new Set(t)].sort((r, s) => r - s), n = [];
  for (let r = 0; r < e.length; r += 1) {
    let s = r;
    for (; s + 1 < e.length && e[s + 1] === e[s] + 1; ) s += 1;
    n.push(s > r ? `${e[r]}–${e[s]}` : String(e[r])), r = s;
  }
  return n.join(", ");
}
function Cd(t) {
  return String(t ?? "").split(/(?<=\.)\s+(?=[A-Z])/).map((e) => e.trim()).filter(Boolean);
}
function fo(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    const r = String(n ?? "").trim();
    if (!r) continue;
    const s = hd.exec(r), i = s ? s[2] : r, o = s ? `op:${i}` : `plan:${r}`, a = e.get(o) ?? { problem: i, operations: [], message: "" };
    s && a.operations.push(Number(s[1])), e.set(o, a);
  }
  for (const n of e.values())
    if (!n.operations.length) n.message = n.problem;
    else if (n.operations.length === 1) n.message = `Operation ${n.operations[0]} ${n.problem}`;
    else {
      const [r, ...s] = n.problem.split(" "), i = ld[r];
      n.message = i ? `Operations ${As(n.operations)} ${[i, ...s].join(" ")}` : `Operations ${As(n.operations)}: ${n.problem}`;
    }
  return [...e.values()];
}
const dd = (t) => _e.filter((e) => _n[e].includes(t));
function fd(t) {
  const e = /* @__PURE__ */ new Set();
  for (const { problem: n } of fo(t)) {
    if (/^count must be an integer/.test(n)) {
      e.add('add_nodes requires count, a whole number: how many notes it adds. With ids, count is ids.length (count 1 with ids ["a"]).');
      continue;
    }
    const r = /^has an unknown field: ([A-Za-z_]+)\.$/.exec(n);
    if (r) {
      const s = r[1], i = dd(s);
      s === "connectionIds" ? e.add("connect_nodes names its new connectors with ids; connectionIds is only for disconnect_nodes and update_connections.") : i.length ? e.add(`${s} belongs to ${i.join(", ")} only.`) : e.add(`No operation takes ${s}.`);
      continue;
    }
    /^needs both x and y/.test(n) && e.add("add_nodes gives both x and y, or neither (then placement says where the notes go)."), /^has an unsupported kind/.test(n) && e.add(`kind is one of ${_e.join(", ")}.`);
  }
  return [...e];
}
function jd(t = {}) {
  const e = vn(t), n = (r, s) => Object.fromEntries(Object.entries(r).map(([i, o]) => [i, { ...rt(s(o)), description: o.description }]));
  return {
    version: 1,
    kinds: Object.fromEntries(_e.map((r) => [r, { fields: _n[r].filter((s) => s !== "kind") }])),
    noteKeys: { ...n(H, (r) => r.spec(e)), ...n(Xe, (r) => r.spec) },
    noteStyleKeys: [...qr],
    connectorKeys: n(Ut, (r) => r.spec),
    connectorStyleKeys: [...Gr],
    slateKeys: Object.fromEntries(
      Object.entries(ge).map(([r, s]) => [
        r,
        { ...r === "background" ? Wi() : r === "style" ? Gi() : rt(s.spec), description: s.description }
      ])
    ),
    selector: Xi(),
    layouts: [...Br],
    presets: [...Fr],
    limits: kn(t),
    shapes: e.shapes,
    fonts: e.fonts,
    animations: e.animations,
    effects: e.effects,
    errors: {
      invalid_operation_plan: "400: the plan breaks the contract; the message lists each problem.",
      ambiguous_selector: "400: a text selector matched several notes; details.candidates lists them.",
      no_match: "409 on save: an operation matched no notes or connectors. A preview reports it as a warning instead.",
      note_limit: "422: the plan would leave more notes than the slate may hold.",
      connector_limit: "422: one connect_nodes would join more pairs than limits.connectorsPerOperation, or the slate would hold more connectors than limits.connectorsPerSlate.",
      id_taken: "409: add_nodes or connect_nodes named an id already in use; details.ids lists them."
    }
  };
}
function pd(t = {}, e = {}) {
  const n = vn(t), r = kn(t), s = (c) => {
    const h = rt(H[c].spec(n));
    return e.modelTool ? Du(h) : h;
  }, i = (c) => Object.fromEntries(c.map((h) => [h, s(h)])), o = (c) => Object.fromEntries(c.map((h) => [h, { ...s(h), description: H[h].description }])), a = (c) => Object.fromEntries(c.map((h) => [h, rt(Ut[h].spec)])), u = Xi(), d = { type: "array", items: { type: "string" } }, f = po();
  return {
    type: "object",
    additionalProperties: !1,
    required: ["message", "operations"],
    properties: {
      message: {
        type: "string",
        description: "A concise, natural response describing exactly what will change. Do not claim an operation that is absent from operations."
      },
      operations: {
        type: "array",
        minItems: 1,
        maxItems: r.operationsPerPlan,
        // On the array as well as its items: a renderer that reads property descriptions only
        // (the exec declarations) still shows which fields each kind takes, and that add_nodes needs count.
        description: md(r.notesPerAdd),
        items: {
          type: "object",
          additionalProperties: !1,
          required: ["kind"],
          description: `Fields by kind (any other field is refused). ${f}. add_nodes requires count.`,
          properties: {
            kind: { type: "string", enum: [..._e], description: "Which operation this is; it decides the fields the operation may carry." },
            count: {
              type: "integer",
              minimum: 1,
              maximum: r.notesPerAdd,
              description: `add_nodes only, and required there: how many notes it adds, 1 to ${r.notesPerAdd}. With ids, count is normally ids.length (never fewer). Other kinds take no count.`
            },
            ...i(["shape", "text", "x", "y", "width", "height"]),
            preset: {
              type: "string",
              enum: [...Fr],
              description: "add_nodes: text (no fill or border) or sticky (a sticky note), as the note toolbar makes them. Gives the shape when none is given."
            },
            ids: { ...d, description: "add_nodes and duplicate_nodes: new note ids (1 to 64 letters, digits, _ or -), which later operations in the plan may name. connect_nodes: ids for the new connectors, one per pair. tidy_ink: ids for the notes its strokes become. An id already in use is refused." },
            connectionIds: {
              ...d,
              description: "disconnect_nodes and update_connections only: ids of connectors already on the slate. connect_nodes names its new connectors with ids, never connectionIds."
            },
            gap: { type: "number", minimum: 0, maximum: 2e3 },
            offset: { ...rt({ type: "point" }), description: "duplicate_nodes: how far the copies sit from the notes copied; 20, 20 when left out." },
            placement: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: where to put the notes. With x and y, only arrangement and gap apply. connect: true with relativeTo makes notes that copy that note's look and are joined to it, 75 from its edge, as the canvas's connection handles do.",
              properties: {
                relativeTo: { type: "string" },
                direction: { type: "string", enum: [...ji] },
                arrangement: { type: "string", enum: [...Li] },
                gap: { type: "number", minimum: 0, maximum: 2e3 },
                connect: { type: "boolean" }
              }
            },
            // Not in a model's tool: a model asks the host's add-media action, which fetches and stores the poster.
            ...e.modelTool ? {} : { media: {
              type: "object",
              additionalProperties: !1,
              required: ["url"],
              description: "add_nodes, count 1, no shape, preset or text: a media note, a video from YouTube, Vimeo or Loom drawn as its poster with a play button; it plays where it sits when someone presses play, never on its own. Hosts add videos through their own add-media action, which fetches the title and stores the poster.",
              properties: {
                url: { type: "string", maxLength: gt.urlLength, description: "The video's address." },
                title: { type: "string", maxLength: gt.titleLength },
                author: { type: "string", maxLength: gt.authorLength },
                start: { type: "integer", minimum: 1, maximum: gt.startSeconds, description: "Where to start, in seconds." },
                poster: { type: "string", maxLength: gt.urlLength, pattern: "^(https://\\S+|/[^/\\\\\\s]\\S*)$", description: "The poster picture: an https address, or a path on this app (/...)." },
                posterWidth: { type: "number", minimum: 1, maximum: 1e4 },
                posterHeight: { type: "number", minimum: 1, maximum: 1e4 }
              }
            } },
            // Not in a model's tool: a photo comes from a person's phone through the host's add-photo action, which cleans and stores it.
            ...e.modelTool ? {} : { photo: {
              type: "object",
              additionalProperties: !1,
              required: ["url", "width", "height"],
              description: "add_nodes, count 1, no shape, preset, text or media: a photo note, a picture the host stored, drawn as the whole note at 320 on its longer side. Hosts add photos through their own add-photo action, which turns the picture upright, shrinks it and removes its location data.",
              properties: {
                url: { type: "string", maxLength: Tt.urlLength, pattern: "^(https://\\S+|/(files|sbimages)/\\S+)$", description: "The stored picture: an https address, or a path in this app's file store (/files/... or /sbimages/...)." },
                width: { type: "number", minimum: 1, maximum: Tt.dimension, description: "The picture's width in pixels." },
                height: { type: "number", minimum: 1, maximum: Tt.dimension, description: "The picture's height in pixels." },
                alt: { type: "string", maxLength: Tt.altLength, description: "What the photo shows, for a screen reader." }
              }
            } },
            // Not in a model's tool: a model tidies ink (tidy_ink) but does not draw strokes point by point.
            ...e.modelTool ? {} : { ink: {
              type: "object",
              additionalProperties: !1,
              required: ["points"],
              description: "add_nodes, count 1, no shape, preset, text, x, y, width, height, placement or style: one freehand stroke, drawn as a note whose outline is the stroke (wider where a pen pressed harder). Its points give its place and size. tidy_ink turns pen strokes that look like a box, oval, triangle, diamond or straight line into that shape.",
              properties: {
                points: {
                  type: "array",
                  minItems: 1,
                  maxItems: pt.points,
                  items: { type: "array", minItems: 2, maxItems: 3, items: { type: "number" } },
                  description: "[x, y] or [x, y, pressure 0 to 1] in canvas units, in drawing order."
                },
                tool: { type: "string", enum: ["pen", "highlighter"], description: "pen (the default) or highlighter (wide, see-through)." },
                color: { type: "string", pattern: "^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$" },
                size: { type: "number", minimum: pt.minSize, maximum: pt.maxSize, description: "Width in canvas units: 4 for a pen, 18 for a highlighter when left out." }
              }
            } },
            style: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: note keys for the new notes. connect_nodes: connector keys for the new connectors.",
              properties: { ...i(qr), ...a(Gr) }
            },
            target: u,
            from: u,
            to: {
              ...u,
              description: `${u.description} connect_nodes may instead give {point: {x, y}} for a connector with a free end.`,
              properties: { ...u.properties, point: rt({ type: "point" }) }
            },
            layout: {
              type: "string",
              enum: [...Br],
              description: "arrange_nodes: row, column, grid, circle; align-* and distribute-* as the canvas aligns by what you see; tidy moves notes apart until none overlaps; tree lays connected notes out in layers under their root."
            },
            changes: {
              type: "object",
              additionalProperties: !1,
              minProperties: 1,
              description: `update_nodes: note keys (and order: front or back). update_connections: connector keys. update_slate: ${Object.keys(ge).join(", ")}.`,
              properties: {
                ...o(Object.keys(H)),
                ...Object.fromEntries(Object.entries(Xe).map(([c, h]) => [c, rt(h.spec)])),
                ...a(Object.keys(Ut)),
                ...Object.fromEntries(
                  Object.entries(ge).map(([c, h]) => [c, c === "background" ? Wi() : c === "style" ? Gi() : rt(h.spec)])
                )
              }
            }
          }
        }
      }
    }
  };
}
function po() {
  return _e.map((t) => `${t}: ${_n[t].filter((e) => e !== "kind").join(", ")}`).join("; ");
}
function md(t = 20) {
  return [
    `The operations, applied in order. Each operation's kind decides which fields it may carry; any other field is refused. Fields by kind: ${po()}.`,
    `add_nodes requires count (1 to ${t}): one add_nodes may add several notes (count 3, ids ["a","b","c"]) or one (count 1, ids ["a"]).`,
    "connect_nodes names its new connectors with ids (one per pair); connectionIds is only for disconnect_nodes and update_connections.",
    'Examples: {"kind":"add_nodes","count":1,"ids":["title"],"shape":"rectangle","text":"Title","x":0,"y":0,"width":240,"height":80}; {"kind":"add_nodes","count":2,"ids":["a","b"],"shape":"rectangle","text":"Step","placement":{"relativeTo":"title","direction":"below","arrangement":"row"}}; {"kind":"connect_nodes","from":{"ids":["title"]},"to":{"ids":["a"]},"ids":["title-a"]}; {"kind":"update_nodes","target":{"ids":["a"]},"changes":{"text":"First step"}}.'
  ].join(" ");
}
const Ld = Object.freeze({
  name: "applySlateOperations",
  description: "Edit the existing slate without starting a new slate, replacing its content, or changing its theme unless the user explicitly asked for that. Always include a natural completion message.",
  parameters: pd({}, { modelTool: !0 })
});
function Rd(t) {
  return `Call applySlateOperations again with a safe, valid plan. ${[...fo(t).map((n) => n.message), ...fd(t)].join(" ")}`;
}
function zd(t) {
  if (typeof t?.message == "string" && t.message.trim()) return t.message.trim();
  const e = (t?.operations || []).reduce(
    (n, r) => n + (r.kind === "add_nodes" ? r.count || 0 : 1),
    0
  );
  return `Done — I applied ${e} ${e === 1 ? "change" : "changes"} to the slate.`;
}
const gd = /^\s*-?\d+(?:\.\d+)?\s*$/, yd = /^\s*\d+\s*$/, bd = {
  add_nodes: { count: "integer", x: "number", y: "number", width: "number", height: "number" },
  arrange_nodes: { gap: "number" }
};
function Dd(t) {
  if (!L(t) || !Array.isArray(t.operations)) return { plan: t, changes: [] };
  const e = [], n = t.operations.map((r, s) => {
    if (!L(r) || typeof r.kind != "string") return r;
    const i = `Operation ${s + 1}`, o = bd[r.kind];
    if (!o) return r;
    const a = { ...r };
    for (const [u, d] of Object.entries(o)) {
      const f = a[u];
      typeof f == "string" && (d === "integer" ? yd : gd).test(f) && (a[u] = Number(f), e.push(`${i} ${u} ${JSON.stringify(f)} read as ${a[u]}.`));
    }
    return r.kind === "add_nodes" && a.count === void 0 && Array.isArray(a.ids) && a.ids.length > 0 && a.ids.every((u) => typeof u == "string" && u.length > 0) && (a.count = a.ids.length, e.push(`${i} count read as ${a.count}, one note per id.`)), a;
  });
  return e.length ? { plan: { ...t, operations: n }, changes: e } : { plan: t, changes: e };
}
export {
  ar as ARTWORK_ALIGNS,
  Oi as ARTWORK_ELEMENTS,
  or as ARTWORK_FITS,
  yt as ARTWORK_LIMITS,
  ir as BACKGROUND_GLOWS_MAX,
  Sh as BORDER_STYLES,
  Ut as CONNECTOR_KEYS,
  Gr as CONNECTOR_STYLE_KEYS,
  Rh as DEFAULT_FONTS,
  $d as DESIGN_TOOLS_MAX_BYTES,
  ad as DOCUMENT_OPTION_KEYS,
  Oh as EFFECTS,
  qu as ELEVATIONS,
  vd as ELEVATION_LAYERS,
  kd as EXPORT_MODES,
  Bu as FONT_STYLES,
  ln as FONT_WEIGHTS,
  sr as GRADIENT_LIMITS,
  Ne as INK_DEFAULTS,
  pt as INK_LIMITS,
  eo as INK_TOOLS,
  Br as LAYOUTS,
  Lh as LIMITS,
  Od as MEDIA_FRAME_ORIGINS,
  il as MEDIA_HOST_NAMES,
  gt as MEDIA_LIMITS,
  ol as MEDIA_NOTE_SIZE,
  Vi as MEDIA_PROVIDERS,
  Xe as NODE_INTENT_KEYS,
  H as NODE_KEYS,
  qr as NODE_STYLE_KEYS,
  Si as NOTE_GRADIENT_TYPES,
  Os as NOTE_READ_KEYS,
  ss as NOTE_ROLES,
  Fu as NUMERIC_STYLES,
  _n as OPERATION_FIELDS,
  tt as OperationPlanError,
  Tt as PHOTO_LIMITS,
  gl as PHOTO_NOTE_LONG_SIDE,
  Fr as PRESETS,
  en as READ_LIMITS,
  ge as SLATE_KEYS,
  _e as SLATE_OPERATION_KINDS,
  Ld as SLATE_OPERATION_TOOL,
  rs as TEXT_TRANSFORMS,
  Bt as TYPE_LIMITS,
  Bl as alignPositions,
  Id as applyPlanToJSON,
  el as backgroundOf,
  _h as checkArtwork,
  Ci as checkPart,
  kn as contractLimits,
  vn as contractLists,
  jd as describeOperations,
  Fl as distributePositions,
  fo as groupPlanErrors,
  ro as inkNote,
  $l as inkOutline,
  Xr as isInkNote,
  Ad as isMediaUrl,
  Td as mediaEmbedUrl,
  Md as mediaLabel,
  zd as naturalOperationFallback,
  Dd as normalizePlan,
  po as operationFieldsByKind,
  Rd as operationPlanRetryPrompt,
  As as operationRanges,
  md as operationsDescription,
  Sd as parseArtwork,
  Ji as parseMediaUrl,
  Ur as parseStart,
  wl as photoNoteSize,
  fd as planErrorHints,
  Cd as planErrorsOf,
  lo as readConnector,
  eh as readFontWeight,
  so as readInk,
  no as readInkValue,
  ml as readMedia,
  Qi as readMediaValue,
  ho as readNote,
  _l as readPhoto,
  to as readPhotoValue,
  Ed as readSlate,
  Al as recognizeInk,
  ao as rotatedBounds,
  Pi as sanitizeArtwork,
  pd as slateOperationPlanSchema,
  Ol as storeInk,
  xl as storePhoto,
  Pd as summarizeSlate,
  Tl as tidyInkOptions,
  Gl as tidyPositions,
  Nd as toSlateDocument,
  Sn as toStoredSlate,
  Ul as treePositions,
  Il as validatePlan
};
