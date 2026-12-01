import { SHAPE_LIMITS as wn, prepareShape as tr, storeCustomShape as Ti } from "./shapes.mjs";
import { N as Ai } from "./NoteDefaults-BjVBa8YH.mjs";
var Ei = Object.create, Je = Object.defineProperty, Ni = Object.getOwnPropertyDescriptor, Pi = Object.getOwnPropertyNames, Ci = Object.getPrototypeOf, ji = Object.prototype.hasOwnProperty, S = (t, e) => () => (e || (t((e = { exports: {} }).exports, e), t = null), e.exports), fe = (t, e) => {
  let n = {};
  for (var r in t)
    Je(n, r, {
      get: t[r],
      enumerable: !0
    });
  return Je(n, Symbol.toStringTag, { value: "Module" }), n;
}, Li = (t, e, n, r) => {
  if (e && typeof e == "object" || typeof e == "function")
    for (var s = Pi(e), i = 0, o = s.length, a; i < o; i++)
      a = s[i], !ji.call(t, a) && a !== n && Je(t, a, {
        get: ((h) => e[h]).bind(null, a),
        enumerable: !(r = Ni(e, a)) || r.enumerable
      });
  return t;
}, Ri = (t, e, n) => (n = t != null ? Ei(Ci(t)) : {}, Li(Je(n, "default", {
  value: t,
  enumerable: !0
}), t));
const Pn = {}, ts = [];
function N(t, e) {
  if (Array.isArray(t)) {
    for (const n of t) N(n, e);
    return;
  }
  if (typeof t == "object") {
    for (const n in t) N(n, t[n]);
    return;
  }
  es(Object.getOwnPropertyNames(e)), Pn[t] = Object.assign(Pn[t] || {}, e);
}
function at(t) {
  return Pn[t] || {};
}
function zi() {
  return [...new Set(ts)];
}
function es(t) {
  ts.push(...t);
}
var Ht = /* @__PURE__ */ S((t, e) => {
  e.exports = function(n) {
    try {
      return !!n();
    } catch {
      return !0;
    }
  };
}), an = /* @__PURE__ */ S((t, e) => {
  var n = Ht();
  e.exports = !n(function() {
    var r = function() {
    }.bind();
    return typeof r != "function" || r.hasOwnProperty("prototype");
  });
}), Qt = /* @__PURE__ */ S((t, e) => {
  var n = an(), r = Function.prototype, s = r.call, i = n && r.bind.bind(s, s);
  e.exports = n ? i : function(o) {
    return function() {
      return s.apply(o, arguments);
    };
  };
}), ns = /* @__PURE__ */ S((t, e) => {
  var n = Qt();
  e.exports = n({}.isPrototypeOf);
}), Tt = /* @__PURE__ */ S((t, e) => {
  var n = function(r) {
    return r && r.Math === Math && r;
  };
  e.exports = n(typeof globalThis == "object" && globalThis) || n(typeof window == "object" && window) || n(typeof self == "object" && self) || n(typeof global == "object" && global) || n(typeof t == "object" && t) || /* @__PURE__ */ function() {
    return this;
  }() || Function("return this")();
}), Di = /* @__PURE__ */ S((t, e) => {
  var n = an(), r = Function.prototype, s = r.apply, i = r.call;
  e.exports = typeof Reflect == "object" && Reflect.apply || (n ? i.bind(s) : function() {
    return i.apply(s, arguments);
  });
}), cn = /* @__PURE__ */ S((t, e) => {
  var n = Qt(), r = n({}.toString), s = n("".slice);
  e.exports = function(i) {
    return s(r(i), 8, -1);
  };
}), rs = /* @__PURE__ */ S((t, e) => {
  var n = cn(), r = Qt();
  e.exports = function(s) {
    if (n(s) === "Function") return r(s);
  };
}), Ut = /* @__PURE__ */ S((t, e) => {
  var n = typeof document == "object" && document.all;
  e.exports = typeof n > "u" && n !== void 0 ? function(r) {
    return typeof r == "function" || r === n;
  } : function(r) {
    return typeof r == "function";
  };
}), Pe = /* @__PURE__ */ S((t, e) => {
  var n = Ht();
  e.exports = !n(function() {
    return Object.defineProperty({}, 1, { get: function() {
      return 7;
    } })[1] !== 7;
  });
}), er = /* @__PURE__ */ S((t, e) => {
  var n = an(), r = Function.prototype.call;
  e.exports = n ? r.bind(r) : function() {
    return r.apply(r, arguments);
  };
}), qi = /* @__PURE__ */ S((t) => {
  var e = {}.propertyIsEnumerable, n = Object.getOwnPropertyDescriptor, r = n && !e.call({ 1: 2 }, 1);
  t.f = r ? function(i) {
    var o = n(this, i);
    return !!o && o.enumerable;
  } : e;
}), ss = /* @__PURE__ */ S((t, e) => {
  e.exports = function(n, r) {
    return {
      enumerable: !(n & 1),
      configurable: !(n & 2),
      writable: !(n & 4),
      value: r
    };
  };
}), Yi = /* @__PURE__ */ S((t, e) => {
  var n = Qt(), r = Ht(), s = cn(), i = Object, o = n("".split);
  e.exports = r(function() {
    return !i("z").propertyIsEnumerable(0);
  }) ? function(a) {
    return s(a) === "String" ? o(a, "") : i(a);
  } : i;
}), is = /* @__PURE__ */ S((t, e) => {
  e.exports = function(n) {
    return n == null;
  };
}), nr = /* @__PURE__ */ S((t, e) => {
  var n = is(), r = TypeError;
  e.exports = function(s) {
    if (n(s)) throw new r("Can't call method on " + s);
    return s;
  };
}), os = /* @__PURE__ */ S((t, e) => {
  var n = Yi(), r = nr();
  e.exports = function(s) {
    return n(r(s));
  };
}), Ce = /* @__PURE__ */ S((t, e) => {
  var n = Ut();
  e.exports = function(r) {
    return typeof r == "object" ? r !== null : n(r);
  };
}), rr = /* @__PURE__ */ S((t, e) => {
  e.exports = {};
}), Bi = /* @__PURE__ */ S((t, e) => {
  var n = rr(), r = Tt(), s = Ut(), i = function(o) {
    return s(o) ? o : void 0;
  };
  e.exports = function(o, a) {
    return arguments.length < 2 ? i(n[o]) || i(r[o]) : n[o] && n[o][a] || r[o] && r[o][a];
  };
}), Fi = /* @__PURE__ */ S((t, e) => {
  var n = Tt().navigator, r = n && n.userAgent;
  e.exports = r ? String(r) : "";
}), Hi = /* @__PURE__ */ S((t, e) => {
  var n = Tt(), r = Fi(), s = n.process, i = n.Deno, o = s && s.versions || i && i.version, a = o && o.v8, h, d;
  a && (h = a.split("."), d = h[0] > 0 && h[0] < 4 ? 1 : +(h[0] + h[1])), !d && r && (h = r.match(/Edge\/(\d+)/), (!h || h[1] >= 74) && (h = r.match(/Chrome\/(\d+)/), h && (d = +h[1]))), e.exports = d;
}), as = /* @__PURE__ */ S((t, e) => {
  var n = Hi(), r = Ht(), s = Tt().String;
  e.exports = !!Object.getOwnPropertySymbols && !r(function() {
    var i = Symbol("symbol detection");
    return !s(i) || !(Object(i) instanceof Symbol) || !Symbol.sham && n && n < 41;
  });
}), cs = /* @__PURE__ */ S((t, e) => {
  var n = as();
  e.exports = n && !Symbol.sham && typeof Symbol.iterator == "symbol";
}), hs = /* @__PURE__ */ S((t, e) => {
  var n = Bi(), r = Ut(), s = ns(), i = cs(), o = Object;
  e.exports = i ? function(a) {
    return typeof a == "symbol";
  } : function(a) {
    var h = n("Symbol");
    return r(h) && s(h.prototype, o(a));
  };
}), Ui = /* @__PURE__ */ S((t, e) => {
  var n = String;
  e.exports = function(r) {
    try {
      return n(r);
    } catch {
      return "Object";
    }
  };
}), us = /* @__PURE__ */ S((t, e) => {
  var n = Ut(), r = Ui(), s = TypeError;
  e.exports = function(i) {
    if (n(i)) return i;
    throw new s(r(i) + " is not a function");
  };
}), Xi = /* @__PURE__ */ S((t, e) => {
  var n = us(), r = is();
  e.exports = function(s, i) {
    var o = s[i];
    return r(o) ? void 0 : n(o);
  };
}), Gi = /* @__PURE__ */ S((t, e) => {
  var n = er(), r = Ut(), s = Ce(), i = TypeError;
  e.exports = function(o, a) {
    var h, d;
    if (a === "string" && r(h = o.toString) && !s(d = n(h, o)) || r(h = o.valueOf) && !s(d = n(h, o)) || a !== "string" && r(h = o.toString) && !s(d = n(h, o))) return d;
    throw new i("Can't convert object to primitive value");
  };
}), Wi = /* @__PURE__ */ S((t, e) => {
  e.exports = !0;
}), Vi = /* @__PURE__ */ S((t, e) => {
  var n = Tt(), r = Object.defineProperty;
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
}), ls = /* @__PURE__ */ S((t, e) => {
  var n = Wi(), r = Tt(), s = Vi(), i = "__core-js_shared__", o = e.exports = r[i] || s(i, {});
  (o.versions || (o.versions = [])).push({
    version: "3.49.0",
    mode: n ? "pure" : "global",
    copyright: "© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.",
    license: "https://github.com/zloirock/core-js/blob/v3.49.0/LICENSE",
    source: "https://github.com/zloirock/core-js"
  });
}), Ki = /* @__PURE__ */ S((t, e) => {
  var n = ls();
  e.exports = function(r, s) {
    return n[r] || (n[r] = s || {});
  };
}), Zi = /* @__PURE__ */ S((t, e) => {
  var n = nr(), r = Object;
  e.exports = function(s) {
    return r(n(s));
  };
}), sr = /* @__PURE__ */ S((t, e) => {
  var n = Qt(), r = Zi(), s = n({}.hasOwnProperty);
  e.exports = Object.hasOwn || function(o, a) {
    return s(r(o), a);
  };
}), Ji = /* @__PURE__ */ S((t, e) => {
  var n = Qt(), r = 0, s = Math.random(), i = n(1.1.toString);
  e.exports = function(o) {
    return "Symbol(" + (o === void 0 ? "" : o) + ")_" + i(++r + s, 36);
  };
}), je = /* @__PURE__ */ S((t, e) => {
  var n = Tt(), r = Ki(), s = sr(), i = Ji(), o = as(), a = cs(), h = n.Symbol, d = r("wks"), f = a ? h.for || h : h && h.withoutSetter || i;
  e.exports = function(c) {
    return s(d, c) || (d[c] = o && s(h, c) ? h[c] : f("Symbol." + c)), d[c];
  };
}), Qi = /* @__PURE__ */ S((t, e) => {
  var n = er(), r = Ce(), s = hs(), i = Xi(), o = Gi(), a = je(), h = TypeError, d = a("toPrimitive");
  e.exports = function(f, c) {
    if (!r(f) || s(f)) return f;
    var u = i(f, d), l;
    if (u) {
      if (c === void 0 && (c = "default"), l = n(u, f, c), !r(l) || s(l)) return l;
      throw new h("Can't convert object to primitive value");
    }
    return c === void 0 && (c = "number"), o(f, c);
  };
}), ds = /* @__PURE__ */ S((t, e) => {
  var n = Qi(), r = hs();
  e.exports = function(s) {
    var i = n(s, "string");
    return r(i) ? i : i + "";
  };
}), to = /* @__PURE__ */ S((t, e) => {
  var n = Tt(), r = Ce(), s = n.document, i = r(s) && r(s.createElement);
  e.exports = function(o) {
    return i ? s.createElement(o) : {};
  };
}), fs = /* @__PURE__ */ S((t, e) => {
  var n = Pe(), r = Ht(), s = to();
  e.exports = !n && !r(function() {
    return Object.defineProperty(s("div"), "a", { get: function() {
      return 7;
    } }).a !== 7;
  });
}), eo = /* @__PURE__ */ S((t) => {
  var e = Pe(), n = er(), r = qi(), s = ss(), i = os(), o = ds(), a = sr(), h = fs(), d = Object.getOwnPropertyDescriptor;
  t.f = e ? d : function(c, u) {
    if (c = i(c), u = o(u), h) try {
      return d(c, u);
    } catch {
    }
    if (a(c, u)) return s(!n(r.f, c, u), c[u]);
  };
}), no = /* @__PURE__ */ S((t, e) => {
  var n = Ht(), r = Ut(), s = /#|\.prototype\./, i = function(f, c) {
    var u = a[o(f)];
    return u === d ? !0 : u === h ? !1 : r(c) ? n(c) : !!c;
  }, o = i.normalize = function(f) {
    return String(f).replace(s, ".").toLowerCase();
  }, a = i.data = {}, h = i.NATIVE = "N", d = i.POLYFILL = "P";
  e.exports = i;
}), ro = /* @__PURE__ */ S((t, e) => {
  var n = rs(), r = us(), s = an(), i = n(n.bind);
  e.exports = function(o, a) {
    return r(o), a === void 0 ? o : s ? i(o, a) : function() {
      return o.apply(a, arguments);
    };
  };
}), so = /* @__PURE__ */ S((t, e) => {
  var n = Pe(), r = Ht();
  e.exports = n && r(function() {
    return Object.defineProperty(function() {
    }, "prototype", {
      value: 42,
      writable: !1
    }).prototype !== 42;
  });
}), io = /* @__PURE__ */ S((t, e) => {
  var n = Ce(), r = String, s = TypeError;
  e.exports = function(i) {
    if (n(i)) return i;
    throw new s(r(i) + " is not an object");
  };
}), oo = /* @__PURE__ */ S((t) => {
  var e = Pe(), n = fs(), r = so(), s = io(), i = ds(), o = TypeError, a = Object.defineProperty, h = Object.getOwnPropertyDescriptor, d = "enumerable", f = "configurable", c = "writable";
  t.f = e ? r ? function(l, y, g) {
    if (s(l), y = i(y), s(g), typeof l == "function" && y === "prototype" && "value" in g && c in g && !g[c]) {
      var b = h(l, y);
      b && b[c] && (l[y] = g.value, g = {
        configurable: f in g ? g[f] : b[f],
        enumerable: d in g ? g[d] : b[d],
        writable: !1
      });
    }
    return a(l, y, g);
  } : a : function(l, y, g) {
    if (s(l), y = i(y), s(g), n) try {
      return a(l, y, g);
    } catch {
    }
    if ("get" in g || "set" in g) throw new o("Accessors not supported");
    return "value" in g && (l[y] = g.value), l;
  };
}), ao = /* @__PURE__ */ S((t, e) => {
  var n = Pe(), r = oo(), s = ss();
  e.exports = n ? function(i, o, a) {
    return r.f(i, o, s(1, a));
  } : function(i, o, a) {
    return i[o] = a, i;
  };
}), ps = /* @__PURE__ */ S((t, e) => {
  var n = Tt(), r = Di(), s = rs(), i = Ut(), o = eo().f, a = no(), h = rr(), d = ro(), f = ao(), c = sr();
  ls();
  var u = function(l) {
    var y = function(g, b, v) {
      if (this instanceof y) {
        switch (arguments.length) {
          case 0:
            return new l();
          case 1:
            return new l(g);
          case 2:
            return new l(g, b);
        }
        return new l(g, b, v);
      }
      return r(l, this, arguments);
    };
    return y.prototype = l.prototype, y;
  };
  e.exports = function(l, y) {
    var g = l.target, b = l.global, v = l.stat, _ = l.proto, O = b ? n : v ? n[g] : n[g] && n[g].prototype, $ = b ? h : h[g] || f(h, g, {})[g], p = $.prototype, m, w, x, k, I, A, E, z, P;
    for (k in y)
      m = a(b ? k : g + (v ? "." : "#") + k, l.forced), w = !m && O && c(O, k), A = $[k], w && (l.dontCallGetSet ? (P = o(O, k), E = P && P.value) : E = O[k]), I = w && E ? E : y[k], !(!m && !_ && typeof A == typeof I) && (l.bind && w ? z = d(I, n) : l.wrap && w ? z = u(I) : _ && i(I) ? z = s(I) : z = I, (l.sham || I && I.sham || A && A.sham) && f(z, "sham", !0), f($, k, z), _ && (x = g + "Prototype", c(h, x) || f(h, x, {}), f(h[x], k, I), l.real && p && (m || !p[k]) && f(p, k, I)));
  };
}), co = /* @__PURE__ */ S((t, e) => {
  var n = Math.ceil, r = Math.floor;
  e.exports = Math.trunc || function(i) {
    var o = +i;
    return (o > 0 ? r : n)(o);
  };
}), ms = /* @__PURE__ */ S((t, e) => {
  var n = co();
  e.exports = function(r) {
    var s = +r;
    return s !== s || s === 0 ? 0 : n(s);
  };
}), ho = /* @__PURE__ */ S((t, e) => {
  var n = ms(), r = Math.max, s = Math.min;
  e.exports = function(i, o) {
    var a = n(i);
    return a < 0 ? r(a + o, 0) : s(a, o);
  };
}), uo = /* @__PURE__ */ S((t, e) => {
  var n = ms(), r = Math.min;
  e.exports = function(s) {
    var i = n(s);
    return i > 0 ? r(i, 9007199254740991) : 0;
  };
}), lo = /* @__PURE__ */ S((t, e) => {
  var n = uo();
  e.exports = function(r) {
    return n(r.length);
  };
}), fo = /* @__PURE__ */ S((t, e) => {
  var n = os(), r = ho(), s = lo(), i = function(o) {
    return function(a, h, d) {
      var f = n(a), c = s(f);
      if (c === 0) return !o && -1;
      var u = r(d, c), l;
      if (o && h !== h) {
        for (; c > u; )
          if (l = f[u++], l !== l) return !0;
      } else for (; c > u; u++) if ((o || u in f) && f[u] === h) return o || u || 0;
      return !o && -1;
    };
  };
  e.exports = {
    includes: i(!0),
    indexOf: i(!1)
  };
}), po = /* @__PURE__ */ S((t, e) => {
  e.exports = function() {
  };
}), mo = /* @__PURE__ */ S(() => {
  var t = ps(), e = fo().includes, n = Ht(), r = po(), s = n(function() {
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
}), gs = /* @__PURE__ */ S((t, e) => {
  var n = Tt(), r = rr();
  e.exports = function(s, i) {
    var o = r[s + "Prototype"], a = o && o[i];
    if (a) return a;
    var h = n[s], d = h && h.prototype;
    return d && d[i];
  };
}), go = /* @__PURE__ */ S((t, e) => {
  mo();
  var n = gs();
  e.exports = n("Array", "includes");
}), yo = /* @__PURE__ */ S((t, e) => {
  var n = Ce(), r = cn(), s = je()("match");
  e.exports = function(i) {
    var o;
    return n(i) && ((o = i[s]) !== void 0 ? !!o : r(i) === "RegExp");
  };
}), bo = /* @__PURE__ */ S((t, e) => {
  var n = yo(), r = TypeError;
  e.exports = function(s) {
    if (n(s)) throw new r("The method doesn't accept regular expressions");
    return s;
  };
}), wo = /* @__PURE__ */ S((t, e) => {
  var n = je()("toStringTag"), r = {};
  r[n] = "z", e.exports = String(r) === "[object z]";
}), xo = /* @__PURE__ */ S((t, e) => {
  var n = wo(), r = Ut(), s = cn(), i = je()("toStringTag"), o = Object, a = s(/* @__PURE__ */ function() {
    return arguments;
  }()) === "Arguments", h = function(d, f) {
    try {
      return d[f];
    } catch {
    }
  };
  e.exports = n ? s : function(d) {
    var f, c, u;
    return d === void 0 ? "Undefined" : d === null ? "Null" : typeof (c = h(f = o(d), i)) == "string" ? c : a ? s(f) : (u = s(f)) === "Object" && r(f.callee) ? "Arguments" : u;
  };
}), vo = /* @__PURE__ */ S((t, e) => {
  var n = xo(), r = String;
  e.exports = function(s) {
    if (n(s) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
    return r(s);
  };
}), _o = /* @__PURE__ */ S((t, e) => {
  var n = je()("match");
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
}), ko = /* @__PURE__ */ S(() => {
  var t = ps(), e = Qt(), n = bo(), r = nr(), s = vo(), i = _o(), o = e("".indexOf);
  t({
    target: "String",
    proto: !0,
    forced: !i("includes")
  }, { includes: function(h) {
    return !!~o(s(r(this)), s(n(h)), arguments.length > 1 ? arguments[1] : void 0);
  } });
}), So = /* @__PURE__ */ S((t, e) => {
  ko();
  var n = gs();
  e.exports = n("String", "includes");
}), Oo = /* @__PURE__ */ S((t, e) => {
  var n = ns(), r = go(), s = So(), i = Array.prototype, o = String.prototype;
  e.exports = function(a) {
    var h = a.includes;
    return a === i || n(i, a) && h === i.includes ? r : typeof a == "string" || a === o || n(o, a) && h === o.includes ? s : h;
  };
}), $o = /* @__PURE__ */ S((t, e) => {
  var n = Oo();
  e.exports = n;
}), Zt = /* @__PURE__ */ Ri($o());
function ir(t, e) {
  let n;
  const r = t.length, s = [];
  for (n = 0; n < r; n++) s.push(e(t[n]));
  return s;
}
function Mo(t, e) {
  let n;
  const r = t.length, s = [];
  for (n = 0; n < r; n++) e(t[n]) && s.push(t[n]);
  return s;
}
function xn(t) {
  return t % 360 * Math.PI / 180;
}
function ys(t) {
  return t.replace(/([A-Z])/g, function(e, n) {
    return "-" + n.toLowerCase();
  });
}
function bs(t) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function te(t, e, n, r) {
  return (e == null || n == null) && (r = r || t.bbox(), e == null ? e = r.width / r.height * n : n == null && (n = r.height / r.width * e)), {
    width: e,
    height: n
  };
}
function Cn(t, e) {
  const n = t.origin;
  let r = t.ox != null ? t.ox : t.originX != null ? t.originX : "center", s = t.oy != null ? t.oy : t.originY != null ? t.originY : "center";
  n != null && ([r, s] = Array.isArray(n) ? n : typeof n == "object" ? [n.x, n.y] : [n, n]);
  const i = typeof r == "string", o = typeof s == "string";
  if (i || o) {
    const { height: a, width: h, x: d, y: f } = e.bbox();
    i && (r = (0, Zt.default)(r).call(r, "left") ? d : (0, Zt.default)(r).call(r, "right") ? d + h : d + h / 2), o && (s = (0, Zt.default)(s).call(s, "top") ? f : (0, Zt.default)(s).call(s, "bottom") ? f + a : f + a / 2);
  }
  return [r, s];
}
const Io = /* @__PURE__ */ new Set([
  "desc",
  "metadata",
  "title"
]), jn = (t) => Io.has(t.nodeName), To = (t, e, n = {}) => {
  const r = { ...e };
  for (const s in r) r[s].valueOf() === n[s] && delete r[s];
  Object.keys(r).length ? t.node.setAttribute("data-svgjs", JSON.stringify(r)) : (t.node.removeAttribute("data-svgjs"), t.node.removeAttribute("svgjs:data"));
}, or = "http://www.w3.org/2000/svg", Ao = "http://www.w3.org/1999/xhtml", vn = "http://www.w3.org/2000/xmlns/", Le = "http://www.w3.org/1999/xlink", D = {
  window: typeof window > "u" ? null : window,
  document: typeof document > "u" ? null : document
};
function Eo() {
  return D.window;
}
var ar = class {
};
const Jt = {}, cr = "___SYMBOL___ROOT___";
function Me(t, e = or) {
  return D.document.createElementNS(e, t);
}
function it(t, e = !1) {
  if (t instanceof ar) return t;
  if (typeof t == "object") return _n(t);
  if (t == null) return new Jt[cr]();
  if (typeof t == "string" && t.trim().charAt(0) !== "<") return _n(D.document.querySelector(t));
  const n = e ? D.document.createElement("div") : Me("svg");
  return n.innerHTML = t.trim(), t = _n(n.firstElementChild), n.removeChild(n.firstElementChild), t;
}
function G(t, e) {
  return e && (e instanceof D.window.Node || e.ownerDocument && e instanceof e.ownerDocument.defaultView.Node) ? e : Me(t);
}
function st(t) {
  if (!t) return null;
  if (t.instance instanceof ar) return t.instance;
  if (t.nodeName === "#document-fragment") return new Jt.Fragment(t);
  let e = bs(t.nodeName || "Dom");
  return e === "LinearGradient" || e === "RadialGradient" ? e = "Gradient" : Jt[e] || (e = "Dom"), new Jt[e](t);
}
let _n = st;
function q(t, e = t.name, n = !1) {
  return Jt[e] = t, n && (Jt[cr] = t), es(Object.getOwnPropertyNames(t.prototype)), t;
}
function No(t) {
  return Jt[t];
}
let Po = 1e3;
function ws(t) {
  return "Svgjs" + bs(t) + Po++;
}
function xs(t) {
  for (let e = t.children.length - 1; e >= 0; e--) xs(t.children[e]);
  return t.id && (t.id = ws(t.nodeName)), t;
}
function j(t, e) {
  let n, r;
  for (t = Array.isArray(t) ? t : [t], r = t.length - 1; r >= 0; r--) for (n in e) t[r].prototype[n] = e[n];
}
function X(t) {
  return function(...e) {
    const n = e[e.length - 1];
    return n && n.constructor === Object && !(n instanceof Array) ? t.apply(this, e.slice(0, -1)).attr(n) : t.apply(this, e);
  };
}
function Co() {
  return this.parent().children();
}
function jo() {
  return this.parent().index(this);
}
function Lo() {
  return this.siblings()[this.position() + 1];
}
function Ro() {
  return this.siblings()[this.position() - 1];
}
function zo() {
  const t = this.position();
  return this.parent().add(this.remove(), t + 1), this;
}
function Do() {
  const t = this.position();
  return this.parent().add(this.remove(), t ? t - 1 : 0), this;
}
function qo() {
  return this.parent().add(this.remove()), this;
}
function Yo() {
  return this.parent().add(this.remove(), 0), this;
}
function Bo(t) {
  t = it(t), t.remove();
  const e = this.position();
  return this.parent().add(t, e), this;
}
function Fo(t) {
  t = it(t), t.remove();
  const e = this.position();
  return this.parent().add(t, e + 1), this;
}
function Ho(t) {
  return t = it(t), t.before(this), this;
}
function Uo(t) {
  return t = it(t), t.after(this), this;
}
N("Dom", {
  siblings: Co,
  position: jo,
  next: Lo,
  prev: Ro,
  forward: zo,
  backward: Do,
  front: qo,
  back: Yo,
  before: Bo,
  after: Fo,
  insertBefore: Ho,
  insertAfter: Uo
});
const vs = /^([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)([a-z%]*)$/i, Xo = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i, Go = /rgb\((\d+),(\d+),(\d+)\)/, Wo = /^(#[^\s]+)$/, Vo = /\)\s*,?\s*/, Ko = /\s/g, Nr = /^#[a-f0-9]{3}$|^#[a-f0-9]{6}$/i, Pr = /^rgb\(/, Cr = /^(\s+)?$/, jr = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, Zo = /\.(jpg|jpeg|png|gif|svg)(\?[^=]+.*)?/i, Rt = /[\s,]+/, hr = /[MLHVCSQTAZ]/i;
function Jo() {
  const t = this.attr("class");
  return t == null ? [] : t.trim().split(Rt);
}
function Qo(t) {
  return this.classes().indexOf(t) !== -1;
}
function ta(t) {
  if (!this.hasClass(t)) {
    const e = this.classes();
    e.push(t), this.attr("class", e.join(" "));
  }
  return this;
}
function ea(t) {
  return this.hasClass(t) && this.attr("class", this.classes().filter(function(e) {
    return e !== t;
  }).join(" ")), this;
}
function na(t) {
  return this.hasClass(t) ? this.removeClass(t) : this.addClass(t);
}
N("Dom", {
  classes: Jo,
  hasClass: Qo,
  addClass: ta,
  removeClass: ea,
  toggleClass: na
});
const He = (t) => t.startsWith("--") ? t : ys(t);
function ra(t, e) {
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
        const s = He(r);
        n[r] = this.node.style.getPropertyValue(s);
      }
      return n;
    }
    if (typeof t == "string") return this.node.style.getPropertyValue(He(t));
    if (typeof t == "object") for (const r in t) this.node.style.setProperty(He(r), t[r] == null || Cr.test(t[r]) ? "" : t[r]);
  }
  return arguments.length === 2 && this.node.style.setProperty(He(t), e == null || Cr.test(e) ? "" : e), this;
}
function sa() {
  return this.css("display", "");
}
function ia() {
  return this.css("display", "none");
}
function oa() {
  return this.css("display") !== "none";
}
N("Dom", {
  css: ra,
  show: sa,
  hide: ia,
  visible: oa
});
function aa(t, e, n) {
  if (t == null) return this.data(ir(Mo(this.node.attributes, (r) => r.nodeName.indexOf("data-") === 0), (r) => r.nodeName.slice(5)));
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
N("Dom", { data: aa });
function ca(t, e) {
  if (typeof arguments[0] == "object") for (const n in t) this.remember(n, t[n]);
  else {
    if (arguments.length === 1) return this.memory()[t];
    this.memory()[t] = e;
  }
  return this;
}
function ha() {
  if (arguments.length === 0) this._memory = {};
  else for (let t = arguments.length - 1; t >= 0; t--) delete this.memory()[arguments[t]];
  return this;
}
function ua() {
  return this._memory = this._memory || {};
}
N("Dom", {
  remember: ca,
  forget: ha,
  memory: ua
});
function la(t) {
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
function da(t) {
  const e = Math.max(0, Math.min(255, Math.round(t))).toString(16);
  return e.length === 1 ? "0" + e : e;
}
function ne(t, e) {
  for (let n = e.length; n--; ) if (t[e[n]] == null) return !1;
  return !0;
}
function fa(t, e) {
  const n = ne(t, "rgb") ? {
    _a: t.r,
    _b: t.g,
    _c: t.b,
    _d: 0,
    space: "rgb"
  } : ne(t, "xyz") ? {
    _a: t.x,
    _b: t.y,
    _c: t.z,
    _d: 0,
    space: "xyz"
  } : ne(t, "hsl") ? {
    _a: t.h,
    _b: t.s,
    _c: t.l,
    _d: 0,
    space: "hsl"
  } : ne(t, "lab") ? {
    _a: t.l,
    _b: t.a,
    _c: t.b,
    _d: 0,
    space: "lab"
  } : ne(t, "lch") ? {
    _a: t.l,
    _b: t.c,
    _c: t.h,
    _d: 0,
    space: "lch"
  } : ne(t, "cmyk") ? {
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
function pa(t) {
  return t === "lab" || t === "xyz" || t === "lch";
}
function kn(t, e, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? t + (e - t) * 6 * n : n < 1 / 2 ? e : n < 2 / 3 ? t + (e - t) * (2 / 3 - n) * 6 : t;
}
var It = class K {
  constructor(...e) {
    this.init(...e);
  }
  static isColor(e) {
    return e && (e instanceof K || this.isRgb(e) || this.test(e));
  }
  static isRgb(e) {
    return e && typeof e.r == "number" && typeof e.g == "number" && typeof e.b == "number";
  }
  static random(e = "vibrant", n) {
    const { random: r, round: s, sin: i, PI: o } = Math;
    if (e === "vibrant") {
      const a = 24 * r() + 57, h = 38 * r() + 45, d = 360 * r();
      return new K(a, h, d, "lch");
    } else if (e === "sine") {
      n = n ?? r();
      const a = s(80 * i(2 * o * n / 0.5 + 0.01) + 150), h = s(50 * i(2 * o * n / 0.5 + 4.6) + 200), d = s(100 * i(2 * o * n / 0.5 + 2.3) + 150);
      return new K(a, h, d);
    } else if (e === "pastel") {
      const a = 8 * r() + 86, h = 17 * r() + 9, d = 360 * r();
      return new K(a, h, d, "lch");
    } else if (e === "dark") {
      const a = 10 + 10 * r(), h = 50 * r() + 86, d = 360 * r();
      return new K(a, h, d, "lch");
    } else if (e === "rgb") {
      const a = 255 * r(), h = 255 * r(), d = 255 * r();
      return new K(a, h, d);
    } else if (e === "lab") {
      const a = 100 * r(), h = 256 * r() - 128, d = 256 * r() - 128;
      return new K(a, h, d, "lab");
    } else if (e === "grey") {
      const a = 255 * r();
      return new K(a, a, a);
    } else throw new Error("Unsupported random color mode");
  }
  static test(e) {
    return typeof e == "string" && (Nr.test(e) || Pr.test(e));
  }
  cmyk() {
    const { _a: e, _b: n, _c: r } = this.rgb(), [s, i, o] = [
      e,
      n,
      r
    ].map((c) => c / 255), a = Math.min(1 - s, 1 - i, 1 - o);
    if (a === 1) return new K(0, 0, 0, 1, "cmyk");
    const h = (1 - s - a) / (1 - a), d = (1 - i - a) / (1 - a), f = (1 - o - a) / (1 - a);
    return new K(h, d, f, a, "cmyk");
  }
  hsl() {
    const { _a: e, _b: n, _c: r } = this.rgb(), [s, i, o] = [
      e,
      n,
      r
    ].map((y) => y / 255), a = Math.max(s, i, o), h = Math.min(s, i, o), d = (a + h) / 2, f = a === h, c = a - h, u = f ? 0 : d > 0.5 ? c / (2 - a - h) : c / (a + h), l = f ? 0 : a === s ? ((i - o) / c + (i < o ? 6 : 0)) / 6 : a === i ? ((o - s) / c + 2) / 6 : a === o ? ((s - i) / c + 4) / 6 : 0;
    return new K(360 * l, 100 * u, 100 * d, "hsl");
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
      const c = fa(e, n);
      Object.assign(this, c);
    } else if (typeof e == "string") if (Pr.test(e)) {
      const c = e.replace(Ko, ""), [u, l, y] = Go.exec(c).slice(1, 4).map((g) => parseInt(g));
      Object.assign(this, {
        _a: u,
        _b: l,
        _c: y,
        _d: 0,
        space: "rgb"
      });
    } else if (Nr.test(e)) {
      const c = (g) => parseInt(g, 16), [, u, l, y] = Xo.exec(la(e)).map(c);
      Object.assign(this, {
        _a: u,
        _b: l,
        _c: y,
        _d: 0,
        space: "rgb"
      });
    } else throw Error("Unsupported string format, can't construct Color");
    const { _a: o, _b: a, _c: h, _d: d } = this, f = this.space === "rgb" ? {
      r: o,
      g: a,
      b: h
    } : this.space === "xyz" ? {
      x: o,
      y: a,
      z: h
    } : this.space === "hsl" ? {
      h: o,
      s: a,
      l: h
    } : this.space === "lab" ? {
      l: o,
      a,
      b: h
    } : this.space === "lch" ? {
      l: o,
      c: a,
      h
    } : this.space === "cmyk" ? {
      c: o,
      m: a,
      y: h,
      k: d
    } : {};
    Object.assign(this, f);
  }
  lab() {
    const { x: e, y: n, z: r } = this.xyz(), s = 116 * n - 16, i = 500 * (e - n), o = 200 * (n - r);
    return new K(s, i, o, "lab");
  }
  lch() {
    const { l: e, a: n, b: r } = this.lab(), s = Math.sqrt(n ** 2 + r ** 2);
    let i = 180 * Math.atan2(r, n) / Math.PI;
    return i < 0 && (i *= -1, i = 360 - i), new K(e, s, i, "lch");
  }
  rgb() {
    if (this.space === "rgb") return this;
    if (pa(this.space)) {
      let { x: e, y: n, z: r } = this;
      if (this.space === "lab" || this.space === "lch") {
        let { l: u, a: l, b: y } = this;
        if (this.space === "lch") {
          const { c: p, h: m } = this, w = Math.PI / 180;
          l = p * Math.cos(w * m), y = p * Math.sin(w * m);
        }
        const g = (u + 16) / 116, b = l / 500 + g, v = g - y / 200, _ = 16 / 116, O = 8856e-6, $ = 7.787;
        e = 0.95047 * (b ** 3 > O ? b ** 3 : (b - _) / $), n = 1 * (g ** 3 > O ? g ** 3 : (g - _) / $), r = 1.08883 * (v ** 3 > O ? v ** 3 : (v - _) / $);
      }
      const s = e * 3.2406 + n * -1.5372 + r * -0.4986, i = e * -0.9689 + n * 1.8758 + r * 0.0415, o = e * 0.0557 + n * -0.204 + r * 1.057, a = Math.pow, h = 31308e-7, d = s > h ? 1.055 * a(s, 1 / 2.4) - 0.055 : 12.92 * s, f = i > h ? 1.055 * a(i, 1 / 2.4) - 0.055 : 12.92 * i, c = o > h ? 1.055 * a(o, 1 / 2.4) - 0.055 : 12.92 * o;
      return new K(255 * d, 255 * f, 255 * c);
    } else if (this.space === "hsl") {
      let { h: e, s: n, l: r } = this;
      if (e /= 360, n /= 100, r /= 100, n === 0)
        return r *= 255, new K(r, r, r);
      const s = r < 0.5 ? r * (1 + n) : r + n - r * n, i = 2 * r - s, o = 255 * kn(i, s, e + 1 / 3), a = 255 * kn(i, s, e), h = 255 * kn(i, s, e - 1 / 3);
      return new K(o, a, h);
    } else if (this.space === "cmyk") {
      const { c: e, m: n, y: r, k: s } = this, i = 255 * (1 - Math.min(1, e * (1 - s) + s)), o = 255 * (1 - Math.min(1, n * (1 - s) + s)), a = 255 * (1 - Math.min(1, r * (1 - s) + s));
      return new K(i, o, a);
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
    const [e, n, r] = this._clamped().map(da);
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
    ].map((b) => b / 255), a = s > 0.04045 ? Math.pow((s + 0.055) / 1.055, 2.4) : s / 12.92, h = i > 0.04045 ? Math.pow((i + 0.055) / 1.055, 2.4) : i / 12.92, d = o > 0.04045 ? Math.pow((o + 0.055) / 1.055, 2.4) : o / 12.92, f = (a * 0.4124 + h * 0.3576 + d * 0.1805) / 0.95047, c = (a * 0.2126 + h * 0.7152 + d * 0.0722) / 1, u = (a * 0.0193 + h * 0.1192 + d * 0.9505) / 1.08883, l = f > 8856e-6 ? Math.pow(f, 1 / 3) : 7.787 * f + 16 / 116, y = c > 8856e-6 ? Math.pow(c, 1 / 3) : 7.787 * c + 16 / 116, g = u > 8856e-6 ? Math.pow(u, 1 / 3) : 7.787 * u + 16 / 116;
    return new K(l, y, g, "xyz");
  }
  _clamped() {
    const { _a: e, _b: n, _c: r } = this.rgb(), { max: s, min: i, round: o } = Math, a = (h) => s(0, i(o(h), 255));
    return [
      e,
      n,
      r
    ].map(a);
  }
}, J = class _s {
  constructor(...e) {
    this.init(...e);
  }
  clone() {
    return new _s(this);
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
    L.isMatrixLike(e) || (e = new L(e));
    const { x: n, y: r } = this;
    return this.x = e.a * n + e.c * r + e.e, this.y = e.b * n + e.d * r + e.f, this;
  }
};
function ma(t, e) {
  return new J(t, e).transformO(this.screenCTM().inverseO());
}
function re(t, e, n) {
  return Math.abs(e - t) < 1e-6;
}
var L = class Z {
  constructor(...e) {
    this.init(...e);
  }
  static formatTransforms(e) {
    const n = e.flip === "both" || e.flip === !0, r = e.flip && (n || e.flip === "x") ? -1 : 1, s = e.flip && (n || e.flip === "y") ? -1 : 1, i = e.skew && e.skew.length ? e.skew[0] : isFinite(e.skew) ? e.skew : isFinite(e.skewX) ? e.skewX : 0, o = e.skew && e.skew.length ? e.skew[1] : isFinite(e.skew) ? e.skew : isFinite(e.skewY) ? e.skewY : 0, a = e.scale && e.scale.length ? e.scale[0] * r : isFinite(e.scale) ? e.scale * r : isFinite(e.scaleX) ? e.scaleX * r : r, h = e.scale && e.scale.length ? e.scale[1] * s : isFinite(e.scale) ? e.scale * s : isFinite(e.scaleY) ? e.scaleY * s : s, d = e.shear || 0, f = e.rotate || e.theta || 0, c = new J(e.origin || e.around || e.ox || e.originX, e.oy || e.originY), u = c.x, l = c.y, y = new J(e.position ?? e.px ?? e.positionX ?? NaN, e.py ?? e.positionY ?? NaN), g = y.x, b = y.y, v = new J(e.translate || e.tx || e.translateX, e.ty || e.translateY), _ = v.x, O = v.y, $ = new J(e.relative || e.rx || e.relativeX, e.ry || e.relativeY);
    return {
      scaleX: a,
      scaleY: h,
      skewX: i,
      skewY: o,
      shear: d,
      theta: f,
      rx: $.x,
      ry: $.y,
      tx: _,
      ty: O,
      ox: u,
      oy: l,
      px: g,
      py: b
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
    const s = e.a * n.a + e.c * n.b, i = e.b * n.a + e.d * n.b, o = e.a * n.c + e.c * n.d, a = e.b * n.c + e.d * n.d, h = e.e + e.a * n.e + e.c * n.f, d = e.f + e.b * n.e + e.d * n.f;
    return r.a = s, r.b = i, r.c = o, r.d = a, r.e = h, r.f = d, r;
  }
  around(e, n, r) {
    return this.clone().aroundO(e, n, r);
  }
  aroundO(e, n, r) {
    const s = e || 0, i = n || 0;
    return this.translateO(-s, -i).lmultiplyO(r).translateO(s, i);
  }
  clone() {
    return new Z(this);
  }
  decompose(e = 0, n = 0) {
    const r = this.a, s = this.b, i = this.c, o = this.d, a = this.e, h = this.f, d = r * o - s * i, f = d > 0 ? 1 : -1, c = f * Math.sqrt(r * r + s * s), u = Math.atan2(f * s, f * r), l = 180 / Math.PI * u, y = (r * i + s * o) / d;
    return {
      scaleX: c,
      scaleY: i * c / (y * r - s) || o * c / (y * s + r),
      shear: y,
      rotate: l,
      translateX: a - e + e * r + n * i,
      translateY: h - n + e * s + n * o,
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
    const n = new Z(e);
    return re(this.a, n.a) && re(this.b, n.b) && re(this.c, n.c) && re(this.d, n.d) && re(this.e, n.e) && re(this.f, n.f);
  }
  flip(e, n) {
    return this.clone().flipO(e, n);
  }
  flipO(e, n) {
    return e === "x" ? this.scaleO(-1, 1, n, 0) : e === "y" ? this.scaleO(1, -1, 0, n) : this.scaleO(-1, -1, e, n || e);
  }
  init(e) {
    const n = Z.fromArray([
      1,
      0,
      0,
      1,
      0,
      0
    ]);
    return e = e instanceof At ? e.matrixify() : typeof e == "string" ? Z.fromArray(e.split(Rt).map(parseFloat)) : Array.isArray(e) ? Z.fromArray(e) : typeof e == "object" && Z.isMatrixLike(e) ? e : typeof e == "object" ? new Z().transform(e) : arguments.length === 6 ? Z.fromArray([].slice.call(arguments)) : n, this.a = e.a != null ? e.a : n.a, this.b = e.b != null ? e.b : n.b, this.c = e.c != null ? e.c : n.c, this.d = e.d != null ? e.d : n.d, this.e = e.e != null ? e.e : n.e, this.f = e.f != null ? e.f : n.f, this;
  }
  inverse() {
    return this.clone().inverseO();
  }
  inverseO() {
    const e = this.a, n = this.b, r = this.c, s = this.d, i = this.e, o = this.f, a = e * s - n * r;
    if (!a) throw new Error("Cannot invert " + this);
    const h = s / a, d = -n / a, f = -r / a, c = e / a, u = -(h * i + f * o), l = -(d * i + c * o);
    return this.a = h, this.b = d, this.c = f, this.d = c, this.e = u, this.f = l, this;
  }
  lmultiply(e) {
    return this.clone().lmultiplyO(e);
  }
  lmultiplyO(e) {
    const n = this, r = e instanceof Z ? e : new Z(e);
    return Z.matrixMultiply(r, n, this);
  }
  multiply(e) {
    return this.clone().multiplyO(e);
  }
  multiplyO(e) {
    const n = this, r = e instanceof Z ? e : new Z(e);
    return Z.matrixMultiply(n, r, this);
  }
  rotate(e, n, r) {
    return this.clone().rotateO(e, n, r);
  }
  rotateO(e, n = 0, r = 0) {
    e = xn(e);
    const s = Math.cos(e), i = Math.sin(e), { a: o, b: a, c: h, d, e: f, f: c } = this;
    return this.a = o * s - a * i, this.b = a * s + o * i, this.c = h * s - d * i, this.d = d * s + h * i, this.e = f * s - c * i + r * i - n * s + n, this.f = c * s + f * i - n * i - r * s + r, this;
  }
  scale() {
    return this.clone().scaleO(...arguments);
  }
  scaleO(e, n = e, r = 0, s = 0) {
    arguments.length === 3 && (s = r, r = n, n = e);
    const { a: i, b: o, c: a, d: h, e: d, f } = this;
    return this.a = i * e, this.b = o * n, this.c = a * e, this.d = h * n, this.e = d * e - r * e + r, this.f = f * n - s * n + s, this;
  }
  shear(e, n, r) {
    return this.clone().shearO(e, n, r);
  }
  shearO(e, n = 0, r = 0) {
    const { a: s, b: i, c: o, d: a, e: h, f: d } = this;
    return this.a = s + i * e, this.c = o + a * e, this.e = h + d * e - r * e, this;
  }
  skew() {
    return this.clone().skewO(...arguments);
  }
  skewO(e, n = e, r = 0, s = 0) {
    arguments.length === 3 && (s = r, r = n, n = e), e = xn(e), n = xn(n);
    const i = Math.tan(e), o = Math.tan(n), { a, b: h, c: d, d: f, e: c, f: u } = this;
    return this.a = a + h * i, this.b = h + a * o, this.c = d + f * i, this.d = f + d * o, this.e = c + u * i - s * i, this.f = u + c * o - r * o, this;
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
    if (Z.isMatrixLike(e)) return new Z(e).multiplyO(this);
    const n = Z.formatTransforms(e), r = this, { x: s, y: i } = new J(n.ox, n.oy).transform(r), o = new Z().translateO(n.rx, n.ry).lmultiplyO(r).translateO(-s, -i).scaleO(n.scaleX, n.scaleY).skewO(n.skewX, n.skewY).shearO(n.shear).rotateO(n.theta).translateO(s, i);
    if (isFinite(n.px) || isFinite(n.py)) {
      const a = new J(s, i).transform(o), h = isFinite(n.px) ? n.px - a.x : 0, d = isFinite(n.py) ? n.py - a.y : 0;
      o.translateO(h, d);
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
function ga() {
  return new L(this.node.getCTM());
}
function ya() {
  try {
    if (typeof this.isRoot == "function" && !this.isRoot()) {
      const t = this.rect(1, 1), e = t.node.getScreenCTM();
      return t.remove(), new L(e);
    }
    return new L(this.node.getScreenCTM());
  } catch {
    return console.warn(`Cannot get CTM from SVG node ${this.node.nodeName}. Is the element rendered?`), new L();
  }
}
q(L, "Matrix");
function Ct() {
  if (!Ct.nodes || Ct.nodes.svg.node.ownerDocument !== D.document) {
    const t = it().size(2, 0);
    t.node.style.cssText = [
      "opacity: 0",
      "position: absolute",
      "left: -100%",
      "top: -100%",
      "overflow: hidden"
    ].join(";"), t.attr("focusable", "false"), t.attr("aria-hidden", "true"), Ct.nodes = {
      svg: t,
      path: t.path().node
    };
  }
  return Ct.nodes.svg.node.parentNode || Ct.nodes.svg.addTo(D.document.body || D.document.documentElement), Ct.nodes;
}
function ks(t) {
  return !t.width && !t.height && !t.x && !t.y;
}
function ba(t) {
  return t === D.document || (D.document.documentElement.contains || function(e) {
    for (; e.parentNode; ) e = e.parentNode;
    return e === D.document;
  }).call(D.document.documentElement, t);
}
var ht = class Ve {
  constructor(...e) {
    this.init(...e);
  }
  addOffset() {
    return this.x += D.window.pageXOffset, this.y += D.window.pageYOffset, new Ve(this);
  }
  init(e) {
    return e = typeof e == "string" ? e.split(Rt).map(parseFloat) : Array.isArray(e) ? e : typeof e == "object" ? [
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
    return ks(this);
  }
  merge(e) {
    const n = Math.min(this.x, e.x), r = Math.min(this.y, e.y), s = Math.max(this.x + this.width, e.x + e.width) - n, i = Math.max(this.y + this.height, e.y + e.height) - r;
    return new Ve(n, r, s, i);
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
    e instanceof L || (e = new L(e));
    let n = 1 / 0, r = -1 / 0, s = 1 / 0, i = -1 / 0;
    return [
      new J(this.x, this.y),
      new J(this.x2, this.y),
      new J(this.x, this.y2),
      new J(this.x2, this.y2)
    ].forEach(function(o) {
      o = o.transform(e), n = Math.min(n, o.x), r = Math.max(r, o.x), s = Math.min(s, o.y), i = Math.max(i, o.y);
    }), new Ve(n, s, r - n, i - s);
  }
};
function Ss(t, e, n) {
  let r;
  try {
    if (r = e(t.node), ks(r) && !ba(t.node)) throw new Error("Element not in the dom");
  } catch {
    r = n(t);
  }
  return r;
}
function wa() {
  const n = Ss(this, (r) => r.getBBox(), (r) => {
    try {
      const s = r.clone().addTo(Ct().svg).show(), i = s.node.getBBox();
      return s.remove(), i;
    } catch (s) {
      throw new Error(`Getting bbox of element "${r.node.nodeName}" is not possible: ${s.toString()}`);
    }
  });
  return new ht(n);
}
function xa(t) {
  const r = Ss(this, (i) => i.getBoundingClientRect(), (i) => {
    throw new Error(`Getting rbox of element "${i.node.nodeName}" is not possible`);
  }), s = new ht(r);
  return t ? s.transform(t.screenCTM().inverseO()) : s.addOffset();
}
function va(t, e) {
  const n = this.bbox();
  return t > n.x && e > n.y && t < n.x + n.width && e < n.y + n.height;
}
N({ viewbox: {
  viewbox(t, e, n, r) {
    return t == null ? new ht(this.attr("viewBox")) : this.attr("viewBox", new ht(t, e, n, r));
  },
  zoom(t, e) {
    let { width: n, height: r } = this.attr(["width", "height"]);
    if ((!n && !r || typeof n == "string" || typeof r == "string") && (n = this.node.clientWidth, r = this.node.clientHeight), !n || !r) throw new Error("Impossible to get absolute width and height. Please provide an absolute width and height attribute on the zooming element");
    const s = this.viewbox(), i = n / s.width, o = r / s.height, a = Math.min(i, o);
    if (t == null) return a;
    let h = a / t;
    h === 1 / 0 && (h = Number.MAX_SAFE_INTEGER / 100), e = e || new J(n / 2 / i + s.x, r / 2 / o + s.y);
    const d = new ht(s).transform(new L({
      scale: h,
      origin: e
    }));
    return this.viewbox(d);
  }
} });
q(ht, "Box");
var jt = class extends Array {
  constructor(t = [], ...e) {
    if (super(t, ...e), typeof t == "number") return this;
    this.length = 0, this.push(...t);
  }
};
j([jt], {
  each(t, ...e) {
    return typeof t == "function" ? this.map((n, r, s) => t.call(n, n, r, s)) : this.map((n) => n[t](...e));
  },
  toArray() {
    return Array.prototype.concat.apply([], this);
  }
});
const Lr = [
  "toArray",
  "constructor",
  "each"
];
jt.extend = function(t) {
  t = t.reduce((e, n) => ((0, Zt.default)(Lr).call(Lr, n) || n[0] === "_" || (n in Array.prototype && (e["$" + n] = Array.prototype[n]), e[n] = function(...r) {
    return this.each(n, ...r);
  }), e), {}), j([jt], t);
};
function Ln(t) {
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
  const r = e.match(Wo);
  return r ? r[1].slice(1) : null;
}
function Os(t, e) {
  const n = `#${D.window.CSS.escape(e)}`;
  return t.nodeType === 1 && t.matches(n) ? t : t.querySelector(n);
}
function _a(t, e) {
  const n = Ln(e);
  return n ? Os(t.getRootNode(), n) : null;
}
function Re(t, e, n = `[${e}]`) {
  const r = t.getAttribute("id"), s = t.getRootNode();
  if (!r || Os(s, r) !== t) return new jt();
  const i = [];
  s.nodeType === 1 && s.matches(n) && Ln(s.getAttribute(e)) === r && i.push(st(s));
  for (const o of s.querySelectorAll(n)) Ln(o.getAttribute(e)) === r && i.push(st(o));
  return new jt(i);
}
function ka(t, e) {
  return new jt(ir((e || D.document).querySelectorAll(t), function(n) {
    return st(n);
  }));
}
function Sa(t) {
  return ka(t, this.node);
}
function Oa(t) {
  return st(this.node.querySelector(t));
}
let $a = 0;
const Rn = /* @__PURE__ */ new WeakMap(), zn = /* @__PURE__ */ new WeakMap(), Dn = () => /* @__PURE__ */ Object.create(null);
function ur(t) {
  const e = t.getEventHolder();
  let n = Rn.get(e);
  return n || (n = Dn(), Rn.set(e, n)), n;
}
function lr(t) {
  return t.getEventTarget();
}
function Ma(t) {
  Rn.delete(t.getEventHolder());
}
function qn(t, e, n, r, s) {
  const i = n.bind(r || t), o = s || !1, a = it(t), h = ur(a), d = lr(a);
  e = Array.isArray(e) ? e : e.split(Rt);
  let f = zn.get(n);
  f || (f = ++$a, zn.set(n, f)), e.forEach(function(c) {
    const u = c.split(".")[0], l = c.split(".")[1] || "*";
    h[u] = h[u] || Dn(), h[u][l] = h[u][l] || Dn(), h[u][l][f] = h[u][l][f] || [], h[u][l][f].push({
      listener: i,
      options: o
    }), d.addEventListener(u, i, o);
  });
}
function ie(t, e, n, r) {
  const s = it(t), i = ur(s), o = lr(s);
  typeof n == "function" && (n = zn.get(n), !n) || (e = Array.isArray(e) ? e : (e || "").split(Rt), e.forEach(function(a) {
    const h = a && a.split(".")[0], d = a && a.split(".")[1];
    let f, c;
    if (n) {
      if (i[h] && i[h][d || "*"]) {
        const u = i[h][d || "*"][n];
        if (!u) return;
        u.forEach(function(l) {
          o.removeEventListener(h, l.listener, l.options ?? r ?? !1);
        }), delete i[h][d || "*"][n];
      }
    } else if (h && d) {
      if (i[h] && i[h][d]) {
        for (c in i[h][d]) ie(o, [h, d].join("."), c);
        delete i[h][d];
      }
    } else if (d)
      for (a in i) for (f in i[a]) d === f && ie(o, [a, d].join("."));
    else if (h) {
      if (i[h]) {
        for (f in i[h]) ie(o, [h, f].join("."));
        delete i[h];
      }
    } else {
      for (a in i) ie(o, a);
      Ma(s);
    }
  }));
}
function Ia(t, e, n, r) {
  const s = lr(t);
  return e instanceof D.window.Event || (e = new D.window.CustomEvent(e, {
    detail: n,
    cancelable: !0,
    ...r
  })), s.dispatchEvent(e), e;
}
var ze = class extends ar {
  addEventListener() {
  }
  dispatch(t, e, n) {
    return Ia(this, t, e, n);
  }
  dispatchEvent(t) {
    const e = ur(this)[t.type];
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
    return ie(this, t, e, n), this;
  }
  on(t, e, n, r) {
    return qn(this, t, e, n, r), this;
  }
  removeEventListener() {
  }
};
q(ze, "EventTarget");
function Rr() {
}
const ve = {
  duration: 400,
  ease: ">",
  delay: 0
}, Ta = {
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
var ce = class extends Array {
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
    return t instanceof Array ? t : t.trim().split(Rt).map(parseFloat);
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
}, Y = class xt {
  constructor(...e) {
    this.init(...e);
  }
  convert(e) {
    return new xt(this.value, e);
  }
  divide(e) {
    return e = new xt(e), new xt(this / e, this.unit || e.unit);
  }
  init(e, n) {
    return n = Array.isArray(e) ? e[1] : n, e = Array.isArray(e) ? e[0] : e, this.value = 0, this.unit = n || "", typeof e == "number" ? this.value = isNaN(e) ? 0 : isFinite(e) ? e : e < 0 ? -34e37 : 34e37 : typeof e == "string" ? (n = e.match(vs), n && (this.value = parseFloat(n[1]), n[5] === "%" ? this.value /= 100 : n[5] === "s" && (this.value *= 1e3), this.unit = n[5])) : e instanceof xt && (this.value = e.valueOf(), this.unit = e.unit), this;
  }
  minus(e) {
    return e = new xt(e), new xt(this - e, this.unit || e.unit);
  }
  plus(e) {
    return e = new xt(e), new xt(this + e, this.unit || e.unit);
  }
  times(e) {
    return e = new xt(e), new xt(this * e, this.unit || e.unit);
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
const Aa = /* @__PURE__ */ new Set([
  "fill",
  "stroke",
  "color",
  "bgcolor",
  "stop-color",
  "flood-color",
  "lighting-color"
]), $s = [];
function Ea(t) {
  $s.push(t);
}
function Na(t, e, n) {
  if (t == null) {
    t = {}, e = this.node.attributes;
    for (const r of e) t[r.nodeName] = jr.test(r.nodeValue) ? parseFloat(r.nodeValue) : r.nodeValue;
    return t;
  } else {
    if (t instanceof Array) return t.reduce((r, s) => (r[s] = this.attr(s), r), {});
    if (typeof t == "object" && t.constructor === Object) for (e in t) this.attr(e, t[e]);
    else if (e === null) this.node.removeAttribute(t);
    else {
      if (e == null)
        return e = this.node.getAttribute(t), e == null ? Ta[t] : jr.test(e) ? parseFloat(e) : e;
      e = $s.reduce((r, s) => s(t, r, this), e), typeof e == "number" ? e = new Y(e) : Aa.has(t) && It.isColor(e) ? e = new It(e) : e.constructor === Array && (e = new ce(e)), t === "leading" ? this.leading && this.leading(e) : typeof n == "string" ? this.node.setAttributeNS(n, t, e.toString()) : this.node.setAttribute(t, e.toString()), this.rebuild && (t === "font-size" || t === "x") && this.rebuild();
    }
  }
  return this;
}
var he = class Ms extends ze {
  constructor(e, n) {
    super(), this.node = e, this.type = e.nodeName, n && e !== n && this.attr(n);
  }
  add(e, n) {
    return e = it(e), e.removeNamespace && this.node instanceof D.window.SVGElement && e.removeNamespace(), n == null ? this.node.appendChild(e.node) : e.node !== this.node.childNodes[n] && this.node.insertBefore(e.node, this.node.childNodes[n]), this;
  }
  addTo(e, n) {
    return it(e).put(this, n);
  }
  children() {
    return new jt(ir(this.node.children, function(e) {
      return st(e);
    }));
  }
  clear() {
    for (; this.node.hasChildNodes(); ) this.node.removeChild(this.node.lastChild);
    return this;
  }
  clone(e = !0, n = !0) {
    this.writeDataToDom();
    let r = this.node.cloneNode(e);
    return n && (r = xs(r)), new this.constructor(r);
  }
  each(e, n) {
    const r = this.children();
    let s, i;
    for (s = 0, i = r.length; s < i; s++)
      e.apply(r[s], [s, r]), n && r[s].each(e, n);
    return this;
  }
  element(e, n) {
    return this.put(new Ms(Me(e), n));
  }
  first() {
    return st(this.node.firstChild);
  }
  get(e) {
    return st(this.node.childNodes[e]);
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
    return this.xml(e, n, Ao);
  }
  id(e) {
    return typeof e > "u" && !this.node.id && (this.node.id = ws(this.type)), this.attr("id", e);
  }
  index(e) {
    return [].slice.call(this.node.childNodes).indexOf(e.node);
  }
  last() {
    return st(this.node.lastChild);
  }
  matches(e) {
    const n = this.node, r = n.matches || n.matchesSelector || n.msMatchesSelector || n.mozMatchesSelector || n.webkitMatchesSelector || n.oMatchesSelector || null;
    return r && r.call(n, e);
  }
  parent(e) {
    let n = this;
    if (!n.node.parentNode) return null;
    if (n = st(n.node.parentNode), !e) return n;
    do
      if (typeof e == "string" ? n.matches(e) : n instanceof e) return n;
    while (n = st(n.node.parentNode));
    return n;
  }
  put(e, n) {
    return e = it(e), this.add(e, n), e;
  }
  putIn(e, n) {
    return it(e).add(this, n);
  }
  remove() {
    return this.parent() && this.parent().removeElement(this), this;
  }
  removeElement(e) {
    return this.node.removeChild(e.node), this;
  }
  replace(e) {
    return e = it(e), this.node.parentNode && this.node.parentNode.replaceChild(e.node, this.node), e;
  }
  round(e = 2, n = null) {
    const r = 10 ** e, s = this.attr(n);
    for (const i in s) typeof s[i] == "number" && (s[i] = Math.round(s[i] * r) / r);
    return this.attr(s), this;
  }
  svg(e, n) {
    return this.xml(e, n, or);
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
        if (a = st(a.node.cloneNode(!0)), n) {
          const h = e(a);
          if (a = h || a, h === !1) return "";
        }
        a.each(function() {
          const h = e(this), d = h || this;
          h === !1 ? this.remove() : h && this !== d && this.replace(d);
        }, !0);
      }
      return n ? a.node.outerHTML : a.node.innerHTML;
    }
    n = n ?? !1;
    const s = Me("wrapper", r), i = D.document.createDocumentFragment();
    s.innerHTML = e;
    for (let a = s.children.length; a--; ) i.appendChild(s.firstElementChild);
    const o = this.parent();
    return n ? this.replace(i) && o : this.add(i);
  }
};
j(he, {
  attr: Na,
  find: Sa,
  findOne: Oa
});
q(he, "Dom");
var At = class extends he {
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
    e || (t = t && it(t).node);
    const s = new jt();
    let i = this;
    for (; (i = i.parent()) && i.node !== D.document && i.node.nodeName !== "#document-fragment" && (s.push(i), !(!e && i.node === t || e && i.matches(t))); )
      if (r && i.node === r) return null;
    return s;
  }
  reference(t) {
    if (t = this.attr(t), !t) return null;
    const e = _a(this.node, t);
    return e ? it(e) : null;
  }
  root() {
    const t = this.parent(No(cr));
    return t && t.root();
  }
  setData(t) {
    return this.dom = t, this;
  }
  size(t, e) {
    const n = te(this, t, e);
    return this.width(new Y(n.width)).height(new Y(n.height));
  }
  width(t) {
    return this.attr("width", t);
  }
  writeDataToDom(t) {
    return To(this, this.dom, t), super.writeDataToDom();
  }
  x(t) {
    return this.attr("x", t);
  }
  y(t) {
    return this.attr("y", t);
  }
};
j(At, {
  bbox: wa,
  rbox: xa,
  inside: va,
  point: ma,
  ctm: ga,
  screenCTM: ya
});
q(At, "Element");
const be = {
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
    if (typeof r == "string" || r instanceof It || It.isRgb(r) || r instanceof At) this.attr(t, r);
    else for (n = be[t].length - 1; n >= 0; n--) r[be[t][n]] != null && this.attr(be.prefix(t, be[t][n]), r[be[t][n]]);
    return this;
  }, N(["Element", "Runner"], e);
});
N(["Element", "Runner"], {
  matrix: function(t, e, n, r, s, i) {
    return t == null ? new L(this) : this.attr("transform", new L(t, e, n, r, s, i));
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
    return new J(this.node.getPointAtLength(t));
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
function Pa() {
  return this.attr("transform", null);
}
function Ca() {
  return (this.attr("transform") || "").split(Vo).slice(0, -1).map(function(t) {
    const e = t.trim().split("(");
    return [e[0].trim(), e[1].split(Rt).map(function(n) {
      return parseFloat(n);
    })];
  }).reverse().reduce(function(t, e) {
    return e[0] === "matrix" ? t.lmultiply(L.fromArray(e[1])) : t[e[0]].apply(t, e[1]);
  }, new L());
}
function ja(t, e) {
  if (this === t) return this;
  if (jn(this.node)) return this.addTo(t, e);
  const n = this.screenCTM(), r = t.screenCTM().inverse();
  return this.addTo(t, e).untransform().transform(r.multiply(n)), this;
}
function La(t) {
  return this.toParent(this.root(), t);
}
function Ra(t, e) {
  if (t == null || typeof t == "string") {
    const r = new L(this).decompose();
    return t == null ? r : r[t];
  }
  L.isMatrixLike(t) || (t = {
    ...t,
    origin: Cn(t, this)
  });
  const n = new L(e === !0 ? this : e || !1).transform(t);
  return this.attr("transform", n);
}
N("Element", {
  untransform: Pa,
  matrixify: Ca,
  toParent: ja,
  toRoot: La,
  transform: Ra
});
var gt = class Is extends At {
  flatten() {
    return this.each(function() {
      if (this instanceof Is) return this.flatten().ungroup();
    }), this;
  }
  ungroup(e = this.parent(), n = e.index(this)) {
    return n = n === -1 ? e.children().length : n, this.each(function(r, s) {
      return s[s.length - r - 1].toParent(e, n);
    }), this.remove();
  }
};
q(gt, "Container");
var dr = class extends gt {
  constructor(t, e = t) {
    super(G("defs", t), e);
  }
  flatten() {
    return this;
  }
  ungroup() {
    return this;
  }
};
q(dr, "Defs");
var ut = class extends At {
};
q(ut, "Shape");
var za = /* @__PURE__ */ fe({
  cx: () => Es,
  cy: () => Ns,
  height: () => Cs,
  rx: () => fr,
  ry: () => pr,
  width: () => Ps,
  x: () => Ts,
  y: () => As
});
function fr(t) {
  return this.attr("rx", t);
}
function pr(t) {
  return this.attr("ry", t);
}
function Ts(t) {
  return t == null ? this.cx() - this.rx() : this.cx(t + this.rx());
}
function As(t) {
  return t == null ? this.cy() - this.ry() : this.cy(t + this.ry());
}
function Es(t) {
  return this.attr("cx", t);
}
function Ns(t) {
  return this.attr("cy", t);
}
function Ps(t) {
  return t == null ? this.rx() * 2 : this.rx(new Y(t).divide(2));
}
function Cs(t) {
  return t == null ? this.ry() * 2 : this.ry(new Y(t).divide(2));
}
var hn = class extends ut {
  constructor(t, e = t) {
    super(G("ellipse", t), e);
  }
  size(t, e) {
    const n = te(this, t, e);
    return this.rx(new Y(n.width).divide(2)).ry(new Y(n.height).divide(2));
  }
};
j(hn, za);
N("Container", { ellipse: X(function(t = 0, e = t) {
  return this.put(new hn()).size(t, e).move(0, 0);
}) });
q(hn, "Ellipse");
var js = class extends he {
  constructor(t = D.document.createDocumentFragment()) {
    super(t);
  }
  xml(t, e, n) {
    if (typeof t == "boolean" && (n = e, e = t, t = null), t == null || typeof t == "function") {
      const r = new he(Me("wrapper", n));
      return r.add(this.node.cloneNode(!0)), r.xml(!1, n);
    }
    return super.xml(t, !1, n);
  }
};
q(js, "Fragment");
var Da = /* @__PURE__ */ fe({
  from: () => Ls,
  to: () => Rs
});
function Ls(t, e) {
  return (this._element || this).type === "radialGradient" ? this.attr({
    fx: new Y(t),
    fy: new Y(e)
  }) : this.attr({
    x1: new Y(t),
    y1: new Y(e)
  });
}
function Rs(t, e) {
  return (this._element || this).type === "radialGradient" ? this.attr({
    cx: new Y(t),
    cy: new Y(e)
  }) : this.attr({
    x2: new Y(t),
    y2: new Y(e)
  });
}
var De = class extends gt {
  constructor(t, e) {
    super(G(t + "Gradient", typeof t == "string" ? null : t), e);
  }
  attr(t, e, n) {
    return t === "transform" && (t = "gradientTransform"), super.attr(t, e, n);
  }
  bbox() {
    return new ht();
  }
  targets() {
    return Re(this.node, "fill");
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
j(De, Da);
N({
  Container: { gradient(...t) {
    return this.defs().gradient(...t);
  } },
  Defs: { gradient: X(function(t, e) {
    return this.put(new De(t)).update(e);
  }) }
});
q(De, "Gradient");
var Ie = class extends gt {
  constructor(t, e = t) {
    super(G("pattern", t), e);
  }
  attr(t, e, n) {
    return t === "transform" && (t = "patternTransform"), super.attr(t, e, n);
  }
  bbox() {
    return new ht();
  }
  targets() {
    return Re(this.node, "fill");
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
    return this.put(new Ie()).update(n).attr({
      x: 0,
      y: 0,
      width: t,
      height: e,
      patternUnits: "userSpaceOnUse"
    });
  }) }
});
q(Ie, "Pattern");
var un = class extends ut {
  constructor(t, e = t) {
    super(G("image", t), e);
  }
  load(t, e) {
    if (!t) return this;
    const n = new D.window.Image();
    return qn(n, "load", function(r) {
      const s = this.parent(Ie);
      this.width() === 0 && this.height() === 0 && this.size(n.width, n.height), s instanceof Ie && s.width() === 0 && s.height() === 0 && s.size(this.width(), this.height()), typeof e == "function" && e.call(this, r);
    }, this), qn(n, "load error", function() {
      ie(n);
    }), this.attr("href", n.src = t, Le);
  }
};
Ea(function(t, e, n) {
  return (t === "fill" || t === "stroke") && Zo.test(e) && (e = n.root().defs().image(e)), e instanceof un && (e = n.root().defs().pattern(0, 0, (r) => {
    r.add(e);
  })), e;
});
N({ Container: { image: X(function(t, e) {
  return this.put(new un()).size(0, 0).load(t, e);
}) } });
q(un, "Image");
var Yt = class extends ce {
  bbox() {
    let t = -1 / 0, e = -1 / 0, n = 1 / 0, r = 1 / 0;
    return this.forEach(function(s) {
      t = Math.max(s[0], t), e = Math.max(s[1], e), n = Math.min(s[0], n), r = Math.min(s[1], r);
    }), new ht(n, r, t - n, e - r);
  }
  move(t, e) {
    const n = this.bbox();
    if (t -= n.x, e -= n.y, !isNaN(t) && !isNaN(e)) for (let r = this.length - 1; r >= 0; r--) this[r] = [this[r][0] + t, this[r][1] + e];
    return this;
  }
  parse(t = [0, 0]) {
    const e = [];
    t instanceof Array ? t = Array.prototype.concat.apply([], t) : t = t.trim().split(Rt).map(parseFloat), t.length % 2 !== 0 && t.pop();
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
    L.isMatrixLike(t) || (t = new L(t));
    for (let e = this.length; e--; ) {
      const [n, r] = this[e];
      this[e][0] = t.a * n + t.c * r + t.e, this[e][1] = t.b * n + t.d * r + t.f;
    }
    return this;
  }
}, mr = /* @__PURE__ */ fe({
  MorphArray: () => qa,
  height: () => Ha,
  width: () => Fa,
  x: () => Ya,
  y: () => Ba
});
const qa = Yt;
function Ya(t) {
  return t == null ? this.bbox().x : this.move(t, this.bbox().y);
}
function Ba(t) {
  return t == null ? this.bbox().y : this.move(this.bbox().x, t);
}
function Fa(t) {
  const e = this.bbox();
  return t == null ? e.width : this.size(t, e.height);
}
function Ha(t) {
  const e = this.bbox();
  return t == null ? e.height : this.size(e.width, t);
}
var Te = class extends ut {
  constructor(t, e = t) {
    super(G("line", t), e);
  }
  array() {
    return new Yt([[this.attr("x1"), this.attr("y1")], [this.attr("x2"), this.attr("y2")]]);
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
    } : t = new Yt(t).toLine(), this.attr(t));
  }
  size(t, e) {
    const n = te(this, t, e);
    return this.attr(this.array().size(n.width, n.height).toLine());
  }
};
j(Te, mr);
N({ Container: { line: X(function(...t) {
  return Te.prototype.plot.apply(this.put(new Te()), t[0] != null ? t : [
    0,
    0,
    0,
    0
  ]);
}) } });
q(Te, "Line");
var Qe = class extends gt {
  constructor(t, e = t) {
    super(G("marker", t), e);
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
    return this.put(new Qe()).size(t, e).ref(t / 2, e / 2).viewbox(0, 0, t, e).attr("orient", "auto").update(n);
  }) },
  marker: { marker(t, e, n, r) {
    let s = ["marker"];
    return t !== "all" && s.push(t), s = s.join("-"), t = arguments[1] instanceof Qe ? arguments[1] : this.defs().marker(e, n, r), this.attr(s, t);
  } }
});
q(Qe, "Marker");
function oe(t, e) {
  return function(n) {
    return n == null ? this[t] : (this[t] = n, e && e.call(this), this);
  };
}
const Ua = {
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
var gr = class {
  done() {
    return !1;
  }
}, Yn = class extends gr {
  constructor(t = ve.ease) {
    super(), this.ease = Ua[t] || t;
  }
  step(t, e, n) {
    return typeof t != "number" ? n < 1 ? t : e : t + (e - t) * this.ease(n);
  }
}, tn = class extends gr {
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
function zr() {
  const t = (this._duration || 500) / 1e3, e = this._overshoot || 0, n = 1e-10, r = Math.PI, s = Math.log(e / 100 + n), i = -s / Math.sqrt(r * r + s * s), o = 3.9 / (i * t);
  this.d = 2 * i * o, this.k = o * o;
}
var Xa = class extends tn {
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
j(Xa, {
  duration: oe("_duration", zr),
  overshoot: oe("_overshoot", zr)
});
var Ga = class extends tn {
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
j(Ga, {
  windup: oe("_windup"),
  p: oe("P"),
  i: oe("I"),
  d: oe("D")
});
const Wa = {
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
}, Bn = {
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
}, Sn = "mlhvqtcsaz".split("");
for (let t = 0, e = Sn.length; t < e; ++t) Bn[Sn[t]] = /* @__PURE__ */ function(n) {
  return function(r, s, i) {
    if (n === "H") r[0] = r[0] + s.x;
    else if (n === "V") r[0] = r[0] + s.y;
    else if (n === "A")
      r[5] = r[5] + s.x, r[6] = r[6] + s.y;
    else for (let o = 0, a = r.length; o < a; ++o) r[o] = r[o] + (o % 2 ? s.y : s.x);
    return Bn[n](r, s, i);
  };
}(Sn[t].toUpperCase());
function Va(t) {
  return Bn[t.segment[0]](t.segment.slice(1), t.p, t.p0);
}
function Fn(t) {
  return t.segment.length && t.segment.length - 1 === Wa[t.segment[0].toUpperCase()];
}
function Ka(t, e) {
  t.inNumber && Wt(t, !1);
  const n = hr.test(e);
  if (n) t.segment = [e];
  else {
    const r = t.lastCommand, s = r.toLowerCase();
    t.segment = [s === "m" ? r === s ? "l" : "L" : r];
  }
  return t.inSegment = !0, t.lastCommand = t.segment[0], n;
}
function Wt(t, e) {
  if (!t.inNumber) throw new Error("Parser Error");
  t.number && t.segment.push(parseFloat(t.number)), t.inNumber = e, t.number = "", t.pointSeen = !1, t.hasExponent = !1, Fn(t) && Hn(t);
}
function Hn(t) {
  t.inSegment = !1, t.absolute && (t.segment = Va(t)), t.segments.push(t.segment);
}
function Za(t) {
  if (!t.segment.length) return !1;
  const e = t.segment[0].toUpperCase() === "A", n = t.segment.length;
  return e && (n === 4 || n === 5);
}
function Ja(t) {
  return t.lastToken.toUpperCase() === "E";
}
const Qa = /* @__PURE__ */ new Set([
  " ",
  ",",
  "	",
  `
`,
  "\r",
  "\f"
]);
function tc(t, e = !0) {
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
    p0: new J(),
    p: new J()
  };
  for (; s.lastToken = r, r = t.charAt(n++); )
    if (!(!s.inSegment && Ka(s, r))) {
      if (r === ".") {
        if (s.pointSeen || s.hasExponent) {
          Wt(s, !1), --n;
          continue;
        }
        s.inNumber = !0, s.pointSeen = !0, s.number += r;
        continue;
      }
      if (!isNaN(parseInt(r))) {
        if (s.number === "0" || Za(s)) {
          s.inNumber = !0, s.number = r, Wt(s, !0);
          continue;
        }
        s.inNumber = !0, s.number += r;
        continue;
      }
      if (Qa.has(r)) {
        s.inNumber && Wt(s, !1);
        continue;
      }
      if (r === "-" || r === "+") {
        if (s.inNumber && !Ja(s)) {
          Wt(s, !1), --n;
          continue;
        }
        s.number += r, s.inNumber = !0;
        continue;
      }
      if (r.toUpperCase() === "E") {
        s.number += r, s.hasExponent = !0;
        continue;
      }
      if (hr.test(r)) {
        if (s.inNumber) Wt(s, !1);
        else if (Fn(s)) Hn(s);
        else throw new Error("parser Error");
        --n;
      }
    }
  return s.inNumber && Wt(s, !1), s.inSegment && Fn(s) && Hn(s), s.segments;
}
function ec(t) {
  let e = "";
  for (let n = 0, r = t.length; n < r; n++)
    e += t[n][0], t[n][1] != null && (e += t[n][1], t[n][2] != null && (e += " ", e += t[n][2], t[n][3] != null && (e += " ", e += t[n][3], e += " ", e += t[n][4], t[n][5] != null && (e += " ", e += t[n][5], e += " ", e += t[n][6], t[n][7] != null && (e += " ", e += t[n][7])))));
  return e + " ";
}
var Bt = class extends ce {
  bbox() {
    return Ct().path.setAttribute("d", this.toString()), new ht(Ct.nodes.path.getBBox());
  }
  move(t, e) {
    const n = this.bbox();
    if (t -= n.x, e -= n.y, !isNaN(t) && !isNaN(e)) for (let r, s = this.length - 1; s >= 0; s--)
      r = this[s][0], r === "M" || r === "L" || r === "T" ? (this[s][1] += t, this[s][2] += e) : r === "H" ? this[s][1] += t : r === "V" ? this[s][1] += e : r === "C" || r === "S" || r === "Q" ? (this[s][1] += t, this[s][2] += e, this[s][3] += t, this[s][4] += e, r === "C" && (this[s][5] += t, this[s][6] += e)) : r === "A" && (this[s][6] += t, this[s][7] += e);
    return this;
  }
  parse(t = "M0 0") {
    return Array.isArray(t) && (t = Array.prototype.concat.apply([], t).toString()), tc(t);
  }
  size(t, e) {
    const n = this.bbox();
    let r, s;
    for (n.width = n.width === 0 ? 1 : n.width, n.height = n.height === 0 ? 1 : n.height, r = this.length - 1; r >= 0; r--)
      s = this[r][0], s === "M" || s === "L" || s === "T" ? (this[r][1] = (this[r][1] - n.x) * t / n.width + n.x, this[r][2] = (this[r][2] - n.y) * e / n.height + n.y) : s === "H" ? this[r][1] = (this[r][1] - n.x) * t / n.width + n.x : s === "V" ? this[r][1] = (this[r][1] - n.y) * e / n.height + n.y : s === "C" || s === "S" || s === "Q" ? (this[r][1] = (this[r][1] - n.x) * t / n.width + n.x, this[r][2] = (this[r][2] - n.y) * e / n.height + n.y, this[r][3] = (this[r][3] - n.x) * t / n.width + n.x, this[r][4] = (this[r][4] - n.y) * e / n.height + n.y, s === "C" && (this[r][5] = (this[r][5] - n.x) * t / n.width + n.x, this[r][6] = (this[r][6] - n.y) * e / n.height + n.y)) : s === "A" && (this[r][1] = this[r][1] * t / n.width, this[r][2] = this[r][2] * e / n.height, this[r][6] = (this[r][6] - n.x) * t / n.width + n.x, this[r][7] = (this[r][7] - n.y) * e / n.height + n.y);
    return this;
  }
  toString() {
    return ec(this);
  }
};
const zs = (t) => {
  const e = typeof t;
  return e === "number" ? Y : e === "string" ? It.isColor(t) ? It : Rt.test(t) ? hr.test(t) ? Bt : ce : vs.test(t) ? Y : Un : yr.indexOf(t.constructor) > -1 ? t.constructor : Array.isArray(t) ? ce : e === "object" ? Ae : Un;
};
var Dt = class {
  constructor(t) {
    this._stepper = t || new Yn("-"), this._from = null, this._to = null, this._type = null, this._context = null, this._morphObj = null;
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
    this._type || this.type(zs(t));
    let e = new this._type(t);
    return this._type === It && (e = this._to ? e[this._to[4]]() : this._from ? e[this._from[4]]() : e), this._type === Ae && (e = this._to ? e.align(this._to) : this._from ? e.align(this._from) : e), e = e.toConsumable(), this._morphObj = this._morphObj || new this._type(), this._context = this._context || Array.apply(null, Array(e.length)).map(Object).map(function(n) {
      return n.done = !0, n;
    }), e;
  }
}, Un = class {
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
}, Se = class Ds {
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
    }), Object.assign(this, Ds.defaults, e), this;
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
Se.defaults = {
  scaleX: 1,
  scaleY: 1,
  shear: 0,
  rotate: 0,
  translateX: 0,
  translateY: 0,
  originX: 0,
  originY: 0
};
const nc = (t, e) => t[0] < e[0] ? -1 : t[0] > e[0] ? 1 : 0;
var Ae = class {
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
      const r = zs(t[n]), s = new r(t[n]).toArray();
      e.push([
        n,
        r,
        s.length,
        ...s
      ]);
    }
    return e.sort(nc), this.values = e.reduce((n, r) => n.concat(r), []), this;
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
const yr = [
  Un,
  Se,
  Ae
];
function rc(t = []) {
  yr.push(...[].concat(t));
}
function sc() {
  j(yr, {
    to(t) {
      return new Dt().type(this.constructor).from(this.toArray()).to(t);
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
var pe = class extends ut {
  constructor(t, e = t) {
    super(G("path", t), e);
  }
  array() {
    return this._array || (this._array = new Bt(this.attr("d")));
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
    return t == null ? this.array() : this.clear().attr("d", typeof t == "string" ? t : this._array = new Bt(t));
  }
  size(t, e) {
    const n = te(this, t, e);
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
pe.prototype.MorphArray = Bt;
N({ Container: { path: X(function(t) {
  return this.put(new pe()).plot(t || new Bt());
}) } });
q(pe, "Path");
var qs = /* @__PURE__ */ fe({
  array: () => ic,
  clear: () => oc,
  move: () => ac,
  plot: () => cc,
  size: () => hc
});
function ic() {
  return this._array || (this._array = new Yt(this.attr("points")));
}
function oc() {
  return delete this._array, this;
}
function ac(t, e) {
  return this.attr("points", this.array().move(t, e));
}
function cc(t) {
  return t == null ? this.array() : this.clear().attr("points", typeof t == "string" ? t : this._array = new Yt(t));
}
function hc(t, e) {
  const n = te(this, t, e);
  return this.attr("points", this.array().size(n.width, n.height));
}
var qe = class extends ut {
  constructor(t, e = t) {
    super(G("polygon", t), e);
  }
};
N({ Container: { polygon: X(function(t) {
  return this.put(new qe()).plot(t || new Yt());
}) } });
j(qe, mr);
j(qe, qs);
q(qe, "Polygon");
var Ye = class extends ut {
  constructor(t, e = t) {
    super(G("polyline", t), e);
  }
};
N({ Container: { polyline: X(function(t) {
  return this.put(new Ye()).plot(t || new Yt());
}) } });
j(Ye, mr);
j(Ye, qs);
q(Ye, "Polyline");
var ln = class extends ut {
  constructor(t, e = t) {
    super(G("rect", t), e);
  }
};
j(ln, {
  rx: fr,
  ry: pr
});
N({ Container: { rect: X(function(t, e) {
  return this.put(new ln()).size(t, e);
}) } });
q(ln, "Rect");
var On = class {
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
const B = {
  nextDraw: null,
  frames: new On(),
  timeouts: new On(),
  immediates: new On(),
  timer: () => D.window.performance || D.window.Date,
  frame(t) {
    const e = B.frames.push({ run: t });
    return B.nextDraw === null && (B.nextDraw = D.window.requestAnimationFrame(B._draw)), e;
  },
  timeout(t, e) {
    e = e || 0;
    const n = B.timer().now() + e, r = B.timeouts.push({
      run: t,
      time: n
    });
    return B.nextDraw === null && (B.nextDraw = D.window.requestAnimationFrame(B._draw)), r;
  },
  immediate(t) {
    const e = B.immediates.push(t);
    return B.nextDraw === null && (B.nextDraw = D.window.requestAnimationFrame(B._draw)), e;
  },
  cancelFrame(t) {
    t != null && B.frames.remove(t);
  },
  clearTimeout(t) {
    t != null && B.timeouts.remove(t);
  },
  cancelImmediate(t) {
    t != null && B.immediates.remove(t);
  },
  _draw(t) {
    try {
      let e = null;
      const n = B.timeouts.last();
      for (; (e = B.timeouts.shift()) && (t >= e.time ? e.run() : B.timeouts.push(e), e !== n); )
        ;
      let r = null;
      const s = B.frames.last();
      for (; r !== s && (r = B.frames.shift()); ) r.run(t);
      let i = null;
      for (; i = B.immediates.shift(); ) i();
    } finally {
      const e = B.timeouts.first() || B.frames.first() || B.immediates.first();
      B.nextDraw = e ? D.window.requestAnimationFrame(B._draw) : null;
    }
  }
}, uc = function(t) {
  const e = t.start, n = t.runner.duration();
  return {
    start: e,
    duration: n,
    end: e + n,
    runner: t.runner
  };
}, lc = function() {
  const t = D.window;
  return (t.performance || t.Date).now();
};
var Ys = class extends ze {
  constructor(t = lc) {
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
    if (t == null) return this._runners.map(uc);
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
    return this._lastRunnerId = t.id, t._runnerInfo = o, this._runners.push(o), this._runners.sort((a, h) => a.start - h.start), this._runnerIds = this._runners.map((a) => a.runner.id), this.updateTime()._continue(), this;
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
    return B.cancelFrame(this._nextFrame), this._nextFrame = null, t ? this._stepImmediate() : this._paused ? this : (this._nextFrame = B.frame(this._step), this);
  }
  _stepFn(t = !1) {
    const e = this._generation, n = this._timeSource();
    let r = n - this._lastSourceTime;
    t && (r = 0);
    const s = this._speed * r + (this._time - this._lastStepTime);
    this._lastSourceTime = n, t || (this._time += s, this._time = this._time < 0 ? 0 : this._time), this._lastStepTime = this._time, this.fire("time", this._time);
    const i = this._runners.slice();
    for (let a = i.length; a--; ) {
      const h = i[a];
      if (h.runner._runnerInfo !== h) continue;
      const d = h.runner;
      this._time - h.start < 0 && d.reset(!0);
    }
    let o = !1;
    for (const a of this._runners.slice()) {
      if (a.runner._runnerInfo !== a) continue;
      const h = a.runner;
      let d = s;
      const f = this._time - a.start;
      if (f < 0) {
        o = !0;
        continue;
      } else if (f === 0) {
        h.reset(), o = !0;
        continue;
      } else f < d && (d = f);
      if (!h.active()) continue;
      const c = (this._finishing && h._isDeclarative ? h.finish() : h.step(d)).done;
      h._runnerInfo === a && (c ? a.persist !== !0 && h.duration() - h.time() + this._time + a.persist <= this._time && h.unschedule() : o = !0);
    }
    return e !== this._generation ? this : (o || (o = this._runners.some(({ start: a, runner: h }) => a >= this._time || h.active() && !h.done)), o && !(this._speed < 0 && this._time === 0) || this._runnerIds.length && this._speed < 0 && this._time > 0 ? this._continue() : (this.pause(), this.fire("finished")), this);
  }
  terminate() {
    B.cancelFrame(this._nextFrame), this._generation = (this._generation || 0) + 1, this._startTime = 0, this._speed = 1, this._persist = 0;
    for (const { runner: t } of this._runners || [])
      t._retired = !0, t._runnerInfo = null;
    this._nextFrame = null, this._paused = !0, this._finishing = !1, this._runners = [], this._runnerIds = [], this._lastRunnerId = -1, this._time = 0, this._lastSourceTime = 0, this._lastStepTime = 0, this._step = this._stepFn.bind(this, !1), this._stepImmediate = this._stepFn.bind(this, !0);
  }
};
N({ Element: { timeline: function(t) {
  return t == null ? (this._timeline = this._timeline || new Ys(), this._timeline) : (this._timeline = t, this);
} } });
var Lt = class Ke extends ze {
  constructor(e) {
    super(), this.id = Ke.id++, e = e ?? ve.duration, e = typeof e == "function" ? new tn(e) : e, this._element = null, this._timeline = null, this._runnerInfo = null, this.done = !1, this._queue = [], this._duration = typeof e == "number" && e, this._isDeclarative = e instanceof tn, this._stepper = this._isDeclarative ? e : new Yn(), this._history = {}, this.enabled = !0, this._time = 0, this._lastTime = 0, this._reseted = !0, this.transforms = new L(), this._isAbsoluteTransform = !1, this._hasTransform = !1, this._transformInitialised = !1, this._transformActive = !1, this._retired = !1, this._reverse = !1, this._swing = !1, this._wait = 0, this._times = 1, this._persist = this._isDeclarative ? !0 : null;
  }
  static sanitise(e, n, r) {
    let s = 1, i = !1, o = 0;
    return e = e ?? ve.duration, n = n ?? ve.delay, r = r || "last", typeof e == "object" && !(e instanceof gr) && (n = e.delay ?? n, r = e.when ?? r, i = e.swing || i, s = e.times ?? s, o = e.wait ?? o, e = e.duration ?? ve.duration), {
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
    const s = Ke.sanitise(e, n, r), i = new Ke(s.duration);
    return this._timeline && i.timeline(this._timeline), this._element && i.element(this._element), i.loop(s).schedule(s.delay, s.when);
  }
  clearTransform() {
    return this.transforms = new L(), this;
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
    return this._stepper = new Yn(e), this;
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
    let h;
    if (e == null) {
      const c = function(l) {
        const y = o * Math.floor(l % (2 * (s + r)) / (s + r)), g = y && !a || !y && a, b = Math.pow(-1, g) * (l % (s + r)) / r + g;
        return Math.max(Math.min(b, 1), 0);
      }, u = i * (s + r) - s;
      return h = n <= 0 ? Math.round(c(1e-5)) : n < u ? c(n) : Math.round(c(u - 1e-5)), h;
    }
    const d = Math.floor(this.loops()), f = o && d % 2 === 0;
    return h = d + (f && !a || a && f ? e : 1 - e), this.loops(h);
  }
  progress(e) {
    return e == null ? Math.min(1, this._time / this.duration()) : this.time(e * this.duration());
  }
  queue(e, n, r, s) {
    return this._isDeclarative && (this.done = !1), this._queue.push({
      initialiser: e || Rr,
      runner: n || Rr,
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
    if (e instanceof Ys || (r = n, n = e, e = this.timeline()), !e) throw Error("Runner cannot be scheduled without timeline");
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
    const h = this._hasTransform && (this._time > 0 || r !== 0);
    this._transformActive = h;
    let d = !1;
    return (s || a) && (this._initialise(s), this.transforms = new L(), d = this._run(a ? e : r), this._transformActive = h, this.fire("step", this)), this.done = this.done || d && a, this.done && !n && this.fire("finished", this), this;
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
Lt.id = 0;
var Xn = class {
  constructor(t = new L(), e = -1, n = !0, r = !1) {
    this.transforms = t, this.id = e, this.done = n, this._isAbsoluteTransform = r, this._transformActive = !0, this._retired = !0;
  }
};
j([Lt, Xn], { mergeWith(t) {
  return new Xn(this._isAbsoluteTransform ? this.transforms : t.transforms.lmultiply(this.transforms), t.id, !0, t._isAbsoluteTransform || this._isAbsoluteTransform);
} });
const Bs = (t, e) => t.lmultiplyO(e), Fs = (t) => t.transforms, dc = (t) => t._transformActive;
function Hs(t) {
  const e = t.filter(dc);
  let n = 0;
  for (let r = 0; r < e.length; ++r) e[r]._isAbsoluteTransform && (n = r);
  return e.slice(n);
}
function fc() {
  const t = Hs(this._transformationRunners.runners).map(Fs).reduce(Bs, new L());
  this.transform(t), this._transformationRunners.merge(), this._transformationRunners.length() === 1 && (this._frameId = null);
}
var pc = class {
  constructor() {
    this.runners = [];
  }
  add(t) {
    var e;
    if (!(0, Zt.default)(e = this.runners).call(e, t))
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
    const r = Lt.sanitise(t, e, n), s = this.timeline();
    return new Lt(r.duration).loop(r).element(this).timeline(s.play()).schedule(r.delay, r.when);
  },
  delay(t, e) {
    return this.animate(0, t, e);
  },
  _currentTransform(t) {
    const e = this._transformationRunners.runners, n = e.indexOf(t);
    return Hs(e.slice(0, n + 1)).map(Fs).reduce(Bs, new L());
  },
  _addRunner(t) {
    this._transformationRunners.length() === 1 && this._transformationRunners.runners[0].id === -1 && (this._transformationRunners.runners[0].transforms = new L(this)), this._transformationRunners.add(t), B.cancelImmediate(this._frameId), this._frameId = B.immediate(fc.bind(this));
  },
  _prepareRunner() {
    this._frameId == null && (this._transformationRunners = new pc().add(new Xn(new L(this))));
  }
} });
const mc = (t, e) => t.filter((n) => !(0, Zt.default)(e).call(e, n));
j(Lt, {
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
    let i = new Dt(this._stepper).to(r), o = Object.keys(r);
    return this.queue(function() {
      i = i.from(this.element()[t](o));
    }, function(a) {
      return this.element()[t](i.at(a).valueOf()), i.done();
    }, function(a) {
      const h = mc(Object.keys(a), o);
      if (h.length && i.from() != null) {
        const f = this.element()[t](h), c = new Ae(i.from()).valueOf();
        Object.assign(c, f), i.from(c);
      }
      const d = new Ae(i.to()).valueOf();
      Object.assign(d, a), i.to(d), o = Object.keys(d);
    }), this._rememberMorpher(t, i), this;
  },
  zoom(t, e) {
    if (this._tryRetarget("zoom", t, e)) return this;
    let n = new Dt(this._stepper).to(new Y(t));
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
    const r = L.isMatrixLike(t);
    n = t.affine != null ? t.affine : n ?? !r;
    const s = new Dt(this._stepper).type(n ? Se : L), i = n ? new Dt(this._stepper).type(L) : s;
    let o, a, h, d, f;
    function c() {
      a = a || this.element(), o = o || Cn(t, a), f = new L(e ? void 0 : a), a._addRunner(this);
    }
    function u(y) {
      e || this.clearTransform();
      const { x: g, y: b } = new J(o).transform(a._currentTransform(this)), v = {
        ...t,
        origin: [g, b]
      };
      v.relative === !0 && delete v.relative;
      let _ = new L(v), O = this._isDeclarative && h ? h : f, $ = s;
      if (n) {
        const m = _.decompose(g, b), w = O.decompose(g, b);
        if (!new Se(m).toArray().concat(new Se(w).toArray()).every(Number.isFinite)) $ = i;
        else {
          _ = m, O = w;
          const x = _.rotate, k = O.rotate, I = [
            x - 360,
            x,
            x + 360
          ], A = I.map((P) => Math.abs(P - k)), E = Math.min(...A), z = A.indexOf(E);
          _.rotate = I[z];
        }
      }
      e && $ === s && (r || (_.rotate = t.rotate || 0), this._isDeclarative && d && (O.rotate = d)), $.from(O), $.to(_);
      const p = $.at(y);
      return d = p.rotate, h = new L(p), this.addTransform(h), a._addRunner(this), $.done();
    }
    function l(y) {
      o = Cn(y, a), t = { ...y };
    }
    return this.queue(c, u, l, !0), this._isDeclarative && this._rememberMorpher("transform", s), this;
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
    const n = new Dt(this._stepper).to(e);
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
    const n = new Dt(this._stepper).to(e);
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
    const n = te(this._element, t, e);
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
    const s = new Dt(this._stepper).type(this._element.MorphArray).to(t);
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
    return this._queueObject("viewbox", new ht(t, e, n, r));
  },
  update(t) {
    return typeof t != "object" ? this.update({
      offset: arguments[0],
      color: arguments[1],
      opacity: arguments[2]
    }) : (t.opacity != null && this.attr("stop-opacity", t.opacity), t.color != null && this.attr("stop-color", t.color), t.offset != null && this.attr("offset", t.offset), this);
  }
});
j(Lt, {
  rx: fr,
  ry: pr,
  from: Ls,
  to: Rs
});
q(Lt, "Runner");
var br = class extends gt {
  constructor(t, e = t) {
    super(G("svg", t), e), this.namespace();
  }
  defs() {
    return this.isRoot() ? st(this.node.querySelector("defs")) || this.put(new dr()) : this.root().defs();
  }
  isRoot() {
    return !this.node.parentNode || !(this.node.parentNode instanceof D.window.SVGElement) && this.node.parentNode.nodeName !== "#document-fragment";
  }
  namespace() {
    return this.isRoot() ? this.attr({
      xmlns: or,
      version: "1.1"
    }).attr("xmlns:xlink", Le, vn) : this.root().namespace();
  }
  removeNamespace() {
    return this.attr({
      xmlns: null,
      version: null
    }).attr("xmlns:xlink", null, vn).attr("xmlns:svgjs", null, vn);
  }
  root() {
    return this.isRoot() ? this : super.root();
  }
};
N({ Container: { nested: X(function() {
  return this.put(new br());
}) } });
q(br, "Svg", !0);
var wr = class extends gt {
  constructor(t, e = t) {
    super(G("symbol", t), e);
  }
};
N({ Container: { symbol: X(function() {
  return this.put(new wr());
}) } });
q(wr, "Symbol");
var Us = /* @__PURE__ */ fe({
  amove: () => $c,
  ax: () => Sc,
  ay: () => Oc,
  build: () => Mc,
  center: () => kc,
  cx: () => vc,
  cy: () => _c,
  length: () => yc,
  move: () => xc,
  plain: () => gc,
  x: () => bc,
  y: () => wc
});
function gc(t) {
  return this._build === !1 && this.clear(), this.node.appendChild(D.document.createTextNode(t)), this;
}
function yc() {
  return this.node.getComputedTextLength();
}
function bc(t, e = this.bbox()) {
  return t == null ? e.x : this.attr("x", this.attr("x") + t - e.x);
}
function wc(t, e = this.bbox()) {
  return t == null ? e.y : this.attr("y", this.attr("y") + t - e.y);
}
function xc(t, e, n = this.bbox()) {
  return this.x(t, n).y(e, n);
}
function vc(t, e = this.bbox()) {
  return t == null ? e.cx : this.attr("x", this.attr("x") + t - e.cx);
}
function _c(t, e = this.bbox()) {
  return t == null ? e.cy : this.attr("y", this.attr("y") + t - e.cy);
}
function kc(t, e, n = this.bbox()) {
  return this.cx(t, n).cy(e, n);
}
function Sc(t) {
  return this.attr("x", t);
}
function Oc(t) {
  return this.attr("y", t);
}
function $c(t, e) {
  return this.ax(t).ay(e);
}
function Mc(t) {
  return this._build = !!t, this;
}
var _t = class extends ut {
  constructor(t, e = t) {
    super(G("text", t), e), this.dom.leading = this.dom.leading ?? new Y(1.3), this._rebuild = !0, this._build = !1;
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
        if (jn(this.node)) return;
        const i = D.window.getComputedStyle(this.node).getPropertyValue("font-size"), o = r * new Y(i);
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
        if (e[r].nodeName === "textPath" || jn(e[r])) {
          r === 0 && (n = r + 1);
          continue;
        }
        r !== n && e[r].nodeType !== 3 && st(e[r]).dom.newLined === !0 && (t += `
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
j(_t, Us);
N({ Container: {
  text: X(function(t = "") {
    return this.put(new _t()).text(t);
  }),
  plain: X(function(t = "") {
    return this.put(new _t()).plain(t);
  })
} });
q(_t, "Text");
var dn = class extends ut {
  constructor(t, e = t) {
    super(G("tspan", t), e), this._build = !1;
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
    if (!(t instanceof _t)) return this;
    const e = t.index(this), n = D.window.getComputedStyle(this.node).getPropertyValue("font-size"), r = t.dom.leading * new Y(n);
    return this.dy(e ? r : 0).attr("x", t.x());
  }
  text(t) {
    return t == null ? this.node.textContent + (this.dom.newLined ? `
` : "") : (typeof t == "function" ? (this.clear().build(!0), t.call(this, this), this.build(!1)) : this.plain(t), this);
  }
};
j(dn, Us);
N({
  Tspan: { tspan: X(function(t = "") {
    const e = new dn();
    return this._build || this.clear(), this.put(e).text(t);
  }) },
  Text: { newLine: function(t = "") {
    return this.tspan(t).newLine();
  } }
});
q(dn, "Tspan");
var xr = class extends ut {
  constructor(t, e = t) {
    super(G("circle", t), e);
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
j(xr, {
  x: Ts,
  y: As,
  cx: Es,
  cy: Ns,
  width: Ps,
  height: Cs
});
N({ Container: { circle: X(function(t = 0) {
  return this.put(new xr()).size(t).move(0, 0);
}) } });
q(xr, "Circle");
var Gn = class extends gt {
  constructor(t, e = t) {
    super(G("clipPath", t), e);
  }
  remove() {
    return this.targets().forEach(function(t) {
      t.unclip();
    }), super.remove();
  }
  targets() {
    return Re(this.node, "clip-path");
  }
};
N({
  Container: { clip: X(function() {
    return this.defs().put(new Gn());
  }) },
  Element: {
    clipper() {
      return this.reference("clip-path");
    },
    clipWith(t) {
      const e = t instanceof Gn ? t : this.parent().clip().add(t);
      return this.attr("clip-path", "url(#" + e.id() + ")");
    },
    unclip() {
      return this.attr("clip-path", null);
    }
  }
});
q(Gn, "ClipPath");
var Xs = class extends At {
  constructor(t, e = t) {
    super(G("foreignObject", t), e);
  }
};
N({ Container: { foreignObject: X(function(t, e) {
  return this.put(new Xs()).size(t, e);
}) } });
q(Xs, "ForeignObject");
var Gs = /* @__PURE__ */ fe({
  dmove: () => Ic,
  dx: () => Tc,
  dy: () => Ac,
  height: () => Ec,
  move: () => Nc,
  size: () => Pc,
  width: () => Cc,
  x: () => jc,
  y: () => Lc
});
function Ic(t, e) {
  return this.children().forEach((n) => {
    let r;
    try {
      r = n.node instanceof Eo().SVGSVGElement ? new ht(n.attr([
        "x",
        "y",
        "width",
        "height"
      ])) : n.bbox();
    } catch {
      return;
    }
    const s = new L(n), i = s.translate(t, e).transform(s.inverse()), o = new J(r.x, r.y).transform(i);
    n.dmove(o.x - r.x, o.y - r.y);
  }), this;
}
function Tc(t) {
  return this.dmove(t, 0);
}
function Ac(t) {
  return this.dmove(0, t);
}
function Ec(t, e = this.bbox()) {
  return t == null ? e.height : this.size(e.width, t, e);
}
function Nc(t = 0, e = 0, n = this.bbox()) {
  const r = t - n.x, s = e - n.y;
  return this.dmove(r, s);
}
function Pc(t, e, n = this.bbox()) {
  const r = te(this, t, e, n), s = r.width / n.width, i = r.height / n.height;
  return this.children().forEach((o) => {
    const a = new J(n).transform(new L(o).inverse());
    o.scale(s, i, a.x, a.y);
  }), this;
}
function Cc(t, e = this.bbox()) {
  return t == null ? e.width : this.size(t, e.height, e);
}
function jc(t, e = this.bbox()) {
  return t == null ? e.x : this.move(t, e.y, e);
}
function Lc(t, e = this.bbox()) {
  return t == null ? e.y : this.move(e.x, t, e);
}
var vr = class extends gt {
  constructor(t, e = t) {
    super(G("g", t), e);
  }
};
j(vr, Gs);
N({ Container: { group: X(function() {
  return this.put(new vr());
}) } });
q(vr, "G");
var en = class extends gt {
  constructor(t, e = t) {
    super(G("a", t), e);
  }
  target(t) {
    return this.attr("target", t);
  }
  to(t) {
    return this.attr("href", t, Le);
  }
};
j(en, Gs);
N({
  Container: { link: X(function(t) {
    return this.put(new en()).to(t);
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
      return e || (e = new en(), this.wrap(e)), typeof t == "function" ? t.call(e, e) : e.to(t), this;
    },
    linker() {
      const t = this.parent();
      return t && t.node.nodeName.toLowerCase() === "a" ? t : null;
    }
  }
});
q(en, "A");
var Wn = class extends gt {
  constructor(t, e = t) {
    super(G("mask", t), e);
  }
  remove() {
    return this.targets().forEach(function(t) {
      t.unmask();
    }), super.remove();
  }
  targets() {
    return Re(this.node, "mask");
  }
};
N({
  Container: { mask: X(function() {
    return this.defs().put(new Wn());
  }) },
  Element: {
    masker() {
      return this.reference("mask");
    },
    maskWith(t) {
      const e = t instanceof Wn ? t : this.parent().mask().add(t);
      return this.attr("mask", "url(#" + e.id() + ")");
    },
    unmask() {
      return this.attr("mask", null);
    }
  }
});
q(Wn, "Mask");
var Ws = class extends At {
  constructor(t, e = t) {
    super(G("stop", t), e);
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
  return this.put(new Ws()).update(t, e, n);
} } });
q(Ws, "Stop");
function Rc(t, e) {
  if (!t) return "";
  if (!e) return t;
  let n = t + "{";
  for (const r in e) n += ys(r) + ":" + e[r] + ";";
  return n += "}", n;
}
var Vn = class extends At {
  constructor(t, e = t) {
    super(G("style", t), e);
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
    return this.addText(Rc(t, e));
  }
};
N("Dom", {
  style(t, e) {
    return this.put(new Vn()).rule(t, e);
  },
  fontface(t, e, n) {
    return this.put(new Vn()).font(t, e, n);
  }
});
q(Vn, "Style");
var _r = class extends _t {
  constructor(t, e = t) {
    super(G("textPath", t), e);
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
    return t instanceof _t || (t = this.text(t)), t.path(e);
  }) },
  Text: {
    path: X(function(t, e = !0) {
      const n = new _r();
      t instanceof pe || (t = this.defs().path(t)), n.attr("href", "#" + t, Le);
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
      return t instanceof _t || (t = new _t().addTo(this.parent()).text(t)), t.path(this);
    }),
    targets() {
      return Re(this.node, "href", "textPath");
    }
  }
});
_r.prototype.MorphArray = Bt;
q(_r, "TextPath");
var Vs = class extends ut {
  constructor(t, e = t) {
    super(G("use", t), e);
  }
  use(t, e) {
    return this.attr("href", (e || "") + "#" + t, Le);
  }
};
N({ Container: { use: X(function(t, e) {
  return this.put(new Vs()).use(t, e);
}) } });
q(Vs, "Use");
j([
  br,
  wr,
  un,
  Ie,
  Qe
], at("viewbox"));
j([
  Te,
  Ye,
  qe,
  pe
], at("marker"));
j(_t, at("Text"));
j(pe, at("Path"));
j(dr, at("Defs"));
j([_t, dn], at("Tspan"));
j([
  ln,
  hn,
  De,
  Lt
], at("radius"));
j(ze, at("EventTarget"));
j(he, at("Dom"));
j(At, at("Element"));
j(ut, at("Shape"));
j([gt, js], at("Container"));
j(De, at("Gradient"));
j(Lt, at("Runner"));
jt.extend(zi());
rc([
  Y,
  It,
  ht,
  L,
  ce,
  Yt,
  Bt,
  J
]);
sc();
const Oe = 2 * Math.PI;
function Mt(t, e) {
  return { x: t, y: e };
}
function Ot(t, e, n) {
  return Mt(t.x + (e.x - t.x) * n, t.y + (e.y - t.y) * n);
}
function Ze(t, e, n, r) {
  return { kind: "cubic", start: t, first: e, second: n, end: r };
}
function _e(t, e) {
  return Ze(t, t, e, e);
}
function zc(t, e, n, r, s, i, o) {
  if (n = Math.abs(n), r = Math.abs(r), !n || !r || t.x === e.x && t.y === e.y) return _e(t, e);
  const a = s * Math.PI / 180, h = Math.cos(a), d = Math.sin(a), f = (t.x - e.x) / 2, c = (t.y - e.y) / 2;
  let u = (h * f + d * c) / n, l = (-d * f + h * c) / r;
  const y = Math.max(1, Math.hypot(u, l));
  n *= y, r *= y, u /= y, l /= y;
  const g = u * u + l * l, b = (i === o ? -1 : 1) * Math.sqrt(Math.max(0, (1 - g) / g)), v = b * l, _ = -b * u, O = Mt(n * h, n * d), $ = Mt(-r * d, r * h), p = Mt(
    (t.x + e.x) / 2 + v * O.x + _ * $.x,
    (t.y + e.y) / 2 + v * O.y + _ * $.y
  ), m = Math.atan2(l - _, u - v);
  let w = Math.atan2(-l - _, -u - v) - m;
  return o && w < 0 && (w += Oe), !o && w > 0 && (w -= Oe), { kind: "arc", start: t, end: e, center: p, axisX: O, axisY: $, angle: m, sweep: w };
}
function Dc(t) {
  const e = [];
  let n = Mt(0, 0), r = n, s, i;
  for (const o of new Bt(t)) {
    const a = o[0], h = o.slice(1), d = (u) => Mt(h[u], h[u + 1]);
    let f, c;
    switch (a) {
      case "M":
        r = d(0), f = { kind: "move", end: r };
        break;
      case "H":
        f = _e(n, Mt(h[0], n.y));
        break;
      case "V":
        f = _e(n, Mt(n.x, h[0]));
        break;
      case "L":
        f = _e(n, d(0));
        break;
      case "Z":
        f = _e(n, r);
        break;
      case "C":
        f = Ze(n, d(0), d(2), d(4));
        break;
      case "S":
        f = Ze(n, s ? Ot(s, n, 2) : n, d(0), d(2));
        break;
      case "Q":
      case "T": {
        const u = d(a === "Q" ? 2 : 0);
        c = a === "Q" ? d(0) : i ? Ot(i, n, 2) : n, f = Ze(n, Ot(n, c, 2 / 3), Ot(u, c, 2 / 3), u);
        break;
      }
      case "A":
        f = zc(n, d(5), h[0], h[1], h[2], h[3], h[4]);
        break;
      default:
        continue;
    }
    e.push(f), s = a === "C" || a === "S" ? f.second : void 0, i = c, n = f.end;
  }
  return e;
}
function qc(t, e) {
  return Mt(
    t.center.x + t.axisX.x * Math.cos(e) + t.axisY.x * Math.sin(e),
    t.center.y + t.axisX.y * Math.cos(e) + t.axisY.y * Math.sin(e)
  );
}
function Yc(t, e, n, r) {
  const s = -t + 3 * e - 3 * n + r, i = 2 * (t - 2 * e + n), o = e - t;
  if (Math.abs(s) < Number.EPSILON * Math.max(1, Math.abs(i), Math.abs(o))) return i ? [-o / i] : [];
  const a = i * i - 4 * s * o;
  if (a < 0) return [];
  const h = Math.sqrt(a);
  return [(-i - h) / (2 * s), (-i + h) / (2 * s)];
}
function Bc(t, e) {
  const n = Ot(t.start, t.first, e), r = Ot(t.first, t.second, e), s = Ot(t.second, t.end, e);
  return Ot(Ot(n, r, e), Ot(r, s, e), e);
}
function Fc(t) {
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
          for (const h of Yc(o.start[a], o.first[a], o.second[a], o.end[a]))
            h > 0 && h < 1 && i(Bc(o, h));
        else {
          const h = Math.atan2(o.axisY[a], o.axisX[a]);
          for (const d of [h, h + Math.PI])
            (Math.sign(o.sweep) * (d - o.angle) % Oe + Oe) % Oe <= Math.abs(o.sweep) && i(qc(o, d));
        }
    }
  return { x: e, y: n, x2: r, y2: s, width: r - e, height: s - n, cx: (e + r) / 2, cy: (n + s) / 2 };
}
function Hc(t) {
  return Fc(Dc(t));
}
const Uc = 10, Xt = (t) => String(Math.round(t * 1e3) / 1e3);
function Dr(t, e, n = Uc) {
  const r = Math.max(0, Number(t) || 0), s = Math.max(0, Number(e) || 0), i = Math.max(0, Math.min(Number(n) || 0, r / 2, s / 2));
  if (!i) return `M 0 0 H ${Xt(r)} V ${Xt(s)} H 0 Z`;
  const o = Xt(i), a = (h, d) => `A ${o} ${o} 0 0 1 ${Xt(h)} ${Xt(d)}`;
  return [
    `M ${o} 0`,
    `H ${Xt(r - i)}`,
    a(r, i),
    `V ${Xt(s - i)}`,
    a(r - i, s),
    `H ${o}`,
    a(0, s - i),
    `V ${o}`,
    a(i, 0),
    "Z"
  ].join(" ");
}
const et = /* @__PURE__ */ new Map();
et.set("rectangle", {
  path: "M 0 0 H 100 V 60 H 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
et.set("roundedrectangle", {
  path: Dr(100, 60),
  defaultWidth: 100,
  defaultHeight: 60,
  hasRounding: !0,
  viewBox: "0 0 100 60",
  pathAt: (t, e) => Dr(t, e)
});
et.set("ellipse", {
  path: "M 50 0 A 50 30 0 1 1 50 60 A 50 30 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
et.set("circle", {
  path: "M 50 0 A 50 50 0 1 1 50 100 A 50 50 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
et.set("star", {
  path: "M 50 0 L 61.8 38.2 L 100 38.2 L 69.1 61.8 L 80.9 100 L 50 76.4 L 19.1 100 L 30.9 61.8 L 0 38.2 L 38.2 38.2 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
et.set("triangle", {
  path: "M 50 0 L 100 87 L 0 87 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87"
});
et.set("pentagon", {
  path: "M 50 0 L 97.6 34.5 L 79.4 90.5 L 20.6 90.5 L 2.4 34.5 Z",
  defaultWidth: 100,
  defaultHeight: 95,
  viewBox: "0 0 100 95"
});
et.set("hexagon", {
  path: "M 25 0 L 75 0 L 100 43.3 L 75 86.6 L 25 86.6 L 0 43.3 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87"
});
et.set("octagon", {
  path: "M 29.3 0 L 70.7 0 L 100 29.3 L 100 70.7 L 70.7 100 L 29.3 100 L 0 70.7 L 0 29.3 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
et.set("trapezium", {
  path: "M 20 0 L 80 0 L 100 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
et.set("parallelogram", {
  path: "M 20 0 L 100 0 L 80 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
et.set("rarrow", {
  path: "M 0 15 L 70 15 L 70 0 L 100 30 L 70 60 L 70 45 L 0 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
et.set("larrow", {
  path: "M 100 15 L 30 15 L 30 0 L 0 30 L 30 60 L 30 45 L 100 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
et.set("diamond", {
  path: "M 50 0 L 100 50 L 50 100 L 0 50 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
et.set("stickynote", {
  path: "M1 1l18 0.1l-0.1 17.8s-15.5 0.4-17.6-1c-0.4-2.1-0.3-16.9-0.3-16.9z",
  defaultWidth: 108,
  defaultHeight: 108,
  viewBox: "1 1 18 18"
});
function Xc() {
  return Array.from(et.keys());
}
const Gt = "0.6s cubic-bezier(0.4, 0, 0.2, 1) both", Gc = {
  mystery: {
    id: "sb-mystery",
    types: ["text", "vect"],
    display: "Mystery",
    description: "Gentle fade in with a subtle zoom",
    css: `.sb-animation-mystery{animation:sb-mystery ${Gt}}@keyframes sb-mystery{0%{opacity:0;transform:scale(1.2)}50%{opacity:.5;transform:scale(1.1)}100%{opacity:1;transform:scale(1)}}`
  },
  fadeSlideUp: {
    id: "sb-fade-slide-up",
    types: ["text", "vect"],
    display: "Fade up",
    description: "Smooth upward entrance",
    css: `.sb-animation-fadeSlideUp{animation:sb-fade-slide-up ${Gt}}@keyframes sb-fade-slide-up{0%{opacity:0;transform:translateY(100%) rotateX(40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  fadeSlideDown: {
    id: "sb-fade-slide-down",
    types: ["text", "vect"],
    display: "Fade down",
    description: "Smooth downward entrance",
    css: `.sb-animation-fadeSlideDown{animation:sb-fade-slide-down ${Gt}}@keyframes sb-fade-slide-down{0%{opacity:0;transform:translateY(-100%) rotateX(-40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  bumpUpIn: {
    id: "sb-bump-up-in",
    types: ["text", "vect"],
    display: "Bump up",
    description: "Playful bounce from below",
    css: `.sb-animation-bumpUpIn{animation:sb-bump-up-in ${Gt}}@keyframes sb-bump-up-in{0%{opacity:0;transform:scale(.8) rotate(-3deg) translateY(100%)}55%{opacity:.8;transform:scale(1.1) rotate(2deg) translateY(-20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
  },
  bumpDownIn: {
    id: "sb-bump-down-in",
    types: ["text", "vect"],
    display: "Bump down",
    description: "Playful bounce from above",
    css: `.sb-animation-bumpDownIn{animation:sb-bump-down-in ${Gt}}@keyframes sb-bump-down-in{0%{opacity:0;transform:scale(.8) rotate(3deg) translateY(-100%)}55%{opacity:.8;transform:scale(1.1) rotate(-2deg) translateY(20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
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
    css: `.sb-animation-smoke{animation:sb-smoke ${Gt}}@keyframes sb-smoke{0%{opacity:0;transform:scale(1.5) rotate(5deg);filter:blur(10px)}55%{opacity:.75;transform:scale(1.1) rotate(-2deg);filter:blur(3px)}100%{opacity:1;transform:scale(1);filter:blur(0)}}`
  },
  fractured: {
    id: "sb-fractured",
    types: ["text", "vect"],
    display: "Fractured",
    description: "Sharp geometric reveal",
    css: `.sb-animation-fractured{animation:sb-fractured ${Gt}}@keyframes sb-fractured{0%{opacity:0;clip-path:polygon(50% 50%,50% 50%,50% 50%);transform:rotate(45deg) scale(.3)}55%{opacity:.7;clip-path:polygon(10% 0,90% 0,100% 100%,0 100%);transform:rotate(-8deg) scale(1.1)}100%{opacity:1;clip-path:polygon(0 0,100% 0,100% 100%,0 100%);transform:rotate(0) scale(1)}}`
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
function Wc() {
  return { ...Gc };
}
function U(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
const Vc = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i, Kc = /^https?:\/\/[^\s]+$/i, Ks = 2e3, Zc = /^[A-Za-z0-9_-]{1,64}$/;
function nn(t, e) {
  if (typeof e != "string") return;
  const n = e.trim().toLowerCase();
  return t.find((r) => r.toLowerCase() === n);
}
function V(t, e, n) {
  switch (t.type) {
    case "string":
      return e === null && t.nullable ? null : typeof e != "string" ? `${n} must be a string.` : e.length > t.maxLength ? `${n} must be at most ${t.maxLength} characters.` : t.minLength && e.trim().length < t.minLength ? `${n} must not be empty.` : null;
    case "number":
      return typeof e != "number" || !Number.isFinite(e) || e < t.min || e > t.max ? `${n} must be a number from ${t.min} to ${t.max}.` : null;
    case "boolean":
      return typeof e == "boolean" ? null : `${n} must be true or false.`;
    case "enum":
      return e === null && t.nullable || (t.caseless ? nn(t.values, e) : t.values.find((s) => s === e)) !== void 0 ? null : `${n} must be one of: ${t.values.join(", ")}.`;
    case "shape": {
      if (e && typeof e == "object" && !Array.isArray(e)) {
        const r = tr(e);
        return r.ok ? null : `${n} is not a usable custom shape: ${r.message}`;
      }
      return nn(t.values, e) !== void 0 ? null : `${n} must be one of: ${t.values.join(", ")} (or a custom shape {name, d, fillRule}).`;
    }
    case "list":
      return Array.isArray(e) && e.every((r) => typeof r == "string" && t.values.includes(r)) && new Set(e).size === e.length ? null : `${n} must be a list of different values from: ${t.values.join(", ")} (or an empty list).`;
    case "color":
      return typeof e == "string" && Vc.test(e.trim()) ? null : `${n} must be a colour such as #336699 or rgb(51, 102, 153).`;
    case "point":
      return U(e) && Object.keys(e).every((r) => r === "x" || r === "y") && [e.x, e.y].every((r) => typeof r == "number" && Number.isFinite(r) && Math.abs(r) <= 1e6) ? null : `${n} must be a point {x, y} with numbers from -1000000 to 1000000.`;
    case "object":
      return U(e) ? null : `${n} must be an object.`;
    case "url":
      return e === null && t.nullable || typeof e == "string" && e.length <= Ks && Kc.test(e.trim()) ? null : `${n} must be an http or https address${t.nullable ? ", or null to remove it" : ""}.`;
    case "id":
      return e === null && t.nullable || typeof e == "string" && Zc.test(e) ? null : `${n} must be 1 to 64 letters, digits, _ or -${t.nullable ? ", or null" : ""}.`;
  }
}
function vt(t) {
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
      return { oneOf: [{ type: "string", enum: [...t.values] }, Jc()] };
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
        maxLength: Ks,
        pattern: "^https?://\\S+$",
        description: "An http or https address."
      };
    case "id":
      return { type: t.nullable ? ["string", "null"] : "string", pattern: "^[A-Za-z0-9_-]{1,64}$" };
  }
}
function Jc() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["name", "d"],
    description: "A custom shape: one SVG path (several closed parts and holes allowed, no markup), as shapes.generate or shapes.list return it.",
    properties: {
      name: { type: "string", minLength: 1, maxLength: wn.maxName },
      d: { type: "string", minLength: 1, maxLength: wn.maxInput, description: "Path data: commands and plain numbers only." },
      fillRule: { type: "string", enum: ["nonzero", "evenodd"], description: "evenodd when the shape has holes." },
      ref: {
        type: "object",
        additionalProperties: !1,
        required: ["id"],
        description: "The shape library entry it came from.",
        properties: { id: { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" }, name: { type: "string", maxLength: wn.maxName } }
      }
    }
  };
}
function Qc(t) {
  return Array.isArray(t.oneOf) && t.oneOf[0]?.type === "string" && t.oneOf[0]?.enum ? { ...t.oneOf[0], ...Object.fromEntries(Object.entries(t).filter(([e]) => e !== "oneOf")) } : t;
}
const lt = (t) => ({
  store: (e, n) => {
    e[t] = n;
  },
  read: (e) => e[t]
}), th = ["solid", "dashed", "dotted", "combo"], eh = Object.freeze(["dropShadow", "blur", "outline", "postItNote", "pencil"]), nh = ["front", "back"], rh = ["left", "middle", "right"], sh = ["top", "middle", "bottom"], Kn = Object.freeze({
  color: "showColorTab",
  text: "showTextTab",
  shape: "showShapeTab",
  picture: "showImageTab",
  effects: "showEffectTab",
  ask: "showAITab"
}), qr = Object.keys(Kn), F = {
  text: { spec: () => ({ type: "string", maxLength: 1e4 }), description: "The note's text.", ...lt("text") },
  shape: {
    spec: (t) => ({ type: "shape", values: t.shapes }),
    description: "A shape registered with the engine (custom shapes read back as custom:<name>).",
    store: (t, e, n) => {
      if (delete t.ink, e && typeof e == "object") {
        const s = tr(e);
        s.ok && Ti(t, s.shape);
        return;
      }
      const r = nn(n.shapes, e);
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
  width: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Width in canvas units.", ...lt("width") },
  height: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Height in canvas units.", ...lt("height") },
  rotationAngle: {
    spec: () => ({ type: "number", min: -360, max: 360 }),
    description: "Rotation in degrees.",
    store: (t, e) => {
      t.rotate = { ...t.rotate || {}, rotationAngle: e }, delete t.rotationAngle;
    },
    read: (t) => Number(t.rotate?.rotationAngle ?? 0)
  },
  backgroundColor: { spec: () => ({ type: "color" }), description: "Fill colour.", ...lt("backgroundColor") },
  foregroundColor: {
    spec: () => ({ type: "color" }),
    description: "Text colour.",
    store: (t, e) => {
      t.foregroundColor = e, t.fontColor = e;
    },
    read: (t) => t.fontColor ?? t.foregroundColor
  },
  borderColor: { spec: () => ({ type: "color" }), description: "Border colour.", ...lt("borderColor") },
  borderWidth: { spec: () => ({ type: "number", min: 0, max: 100 }), description: "Border width.", ...lt("borderWidth") },
  borderOpacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Border opacity from 0 to 1.", ...lt("borderOpacity") },
  borderStyle: {
    spec: () => ({ type: "enum", values: th }),
    description: "Border line style.",
    ...lt("borderStyle")
  },
  opacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Note opacity from 0 to 1.", ...lt("opacity") },
  fontFamily: {
    spec: (t) => ({ type: "enum", values: t.fonts, caseless: !0 }),
    description: "A font this instance offers.",
    store: (t, e, n) => {
      t.fontFamily = nn(n.fonts, e);
    },
    read: (t) => t.fontFamily
  },
  fontSize: { spec: () => ({ type: "number", min: 1, max: 500 }), description: "Font size.", ...lt("fontSize") },
  textXAlign: { spec: () => ({ type: "enum", values: rh }), description: "Horizontal text alignment.", ...lt("textXAlign") },
  textYAlign: { spec: () => ({ type: "enum", values: sh }), description: "Vertical text alignment.", ...lt("textYAlign") },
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
    spec: () => ({ type: "list", values: qr }),
    description: "Controls left off this note's style bar: color (fill and border), text (text colour, size, alignment, font), shape, picture, effects, ask. The list replaces the note's whole list, so to hide one more, send the ones already hidden (the summary lists them) plus it. An empty list shows them all. Chat and exec can still change the note.",
    store: (t, e) => {
      for (const [n, r] of Object.entries(Kn)) t[r] = !e.includes(n);
    },
    read: (t) => qr.filter((e) => t[Kn[e]] === !1)
  },
  locked: {
    spec: () => ({ type: "boolean" }),
    description: "A locked note cannot be moved, changed or deleted until it is unlocked.",
    store: (t, e) => {
      t.isLocked = e;
    },
    read: (t) => t.isLocked === !0
  }
}, Be = {
  order: {
    spec: { type: "enum", values: nh },
    description: "Bring the note to the front or send it to the back."
  }
}, ih = [...Object.keys(F), ...Object.keys(Be)], oh = /* @__PURE__ */ new Set(["text", "shape", "x", "y", "width", "height"]), kr = Object.keys(F).filter((t) => !oh.has(t)), me = [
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
], fn = {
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
}, Zs = ["left", "right", "above", "below", "center"], Js = ["row", "column", "grid"], ah = ["align-left", "align-center", "align-right", "align-top", "align-middle", "align-bottom"], ch = ["distribute-horizontal", "distribute-vertical"], Sr = ["row", "column", "grid", "circle", ...ah, ...ch, "tidy", "tree"], Or = ["text", "sticky"], hh = 75, uh = Object.freeze({ x: 20, y: 20 }), lh = Object.freeze({
  operationsPerPlan: 50,
  notesPerAdd: 20,
  notesPerSlate: 1e3,
  connectorsPerOperation: 400,
  connectorsPerSlate: 5e3
}), $n = /^(?!__free_)[A-Za-z0-9_-]{1,64}$/, Yr = 200, dh = Object.freeze([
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
function pn(t = {}) {
  return {
    shapes: [...t.shapes ?? Xc()],
    fonts: [...t.fonts ?? dh],
    animations: Object.keys(Wc()),
    effects: [...eh]
  };
}
function mn(t = {}) {
  return { ...lh, ...t.limits || {} };
}
class Q extends Error {
  constructor(e, n, r, s) {
    super(r), this.name = "OperationPlanError", this.code = e, this.status = n, s && (this.details = s);
  }
}
const fh = ["bezier", "orthogonal", "straight", "linear", "curved"], ph = ["cubic", "quadratic"], mh = ["solid", "dashed", "dotted"], gh = ["follow", "pinned"], Br = ["follow", "pinned", "top", "right", "bottom", "left"], Ft = {
  label: { spec: { type: "string", maxLength: 500 }, description: "Text shown on the connector." },
  lineColor: { spec: { type: "color" }, description: "Line colour." },
  lineWidth: { spec: { type: "number", min: 0.1, max: 100 }, description: "Line width." },
  lineOpacity: { spec: { type: "number", min: 0, max: 1 }, description: "Line opacity from 0 to 1." },
  lineType: { spec: { type: "enum", values: fh }, description: "Path style." },
  lineCurveType: { spec: { type: "enum", values: ph }, description: "Curve type." },
  lineCurviness: { spec: { type: "number", min: 0, max: 1 }, description: "How much the line bends." },
  lineDash: { spec: { type: "enum", values: mh }, description: "Solid, dashed or dotted line." },
  labelPosition: {
    spec: { type: "number", min: 0.05, max: 0.95 },
    description: "Where the label sits along the line, from near its start (0.05) to near its end (0.95); the middle (0.5) when unset."
  },
  showParentArrow: { spec: { type: "boolean" }, description: "Arrowhead at the starting note." },
  showChildArrow: { spec: { type: "boolean" }, description: "Arrowhead at the far end." },
  ends: {
    spec: { type: "enum", values: gh },
    description: "Both ends that are on notes: follow (each end takes the shortest way round its note as things move) or pinned (each end stays at the spot on its note's edge that faces the line's other end, where a following end sits)."
  },
  fromEnd: {
    spec: { type: "enum", values: Br },
    description: "The starting end: follow, pinned (at the spot on the note's edge facing the line's other end), or pinned to the middle of the note's top, right, bottom or left side."
  },
  toEnd: {
    spec: { type: "enum", values: Br },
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
}, $r = ["ends", "fromEnd", "toEnd", "toNote", "fromNote", "toPoint", "fromPoint"], Mr = Object.keys(Ft).filter((t) => !$r.includes(t)), Mn = { lineColor: "#333333", lineWidth: 3, lineType: "bezier" }, Ee = "__free_", Qs = ["linear", "radial"], ti = ["horizontal", "vertical", "diagonal"], Ir = ["cover", "contain", "repeat"], rn = 0.8, ei = /^(https:\/\/[A-Za-z0-9.-]+(:\d{1,5})?(\/[A-Za-z0-9._~!$&*+,;=:@%\/?#-]*)?|\/(?!\/)[A-Za-z0-9._~%\/-]+)$/, ni = 2e3;
function yh(t) {
  return typeof t == "string" && t.length <= ni && ei.test(t) && !/(^|\/)\.\.(\/|$)/.test(t);
}
const Ue = (t) => ({
  store: (e, n) => {
    e.options[t] = n;
  }
}), Fr = (t) => ({
  store: (e, n) => {
    e.options.viewPort = { ...e.options.viewPort || {}, [t]: n };
  }
}), ue = {
  name: { spec: { type: "string", minLength: 1, maxLength: 200 }, description: "The slate's name.", ...Ue("name") },
  description: { spec: { type: "string", maxLength: 5e3 }, description: "The slate's description.", ...Ue("description") },
  background: {
    spec: { type: "object" },
    description: "Canvas background: {color, gradient?: {type, colors, direction?, angle?}} or {color, picture: {url, fit?, dim?}}. A picture is an https address or a file this app stored; dim (0 to 0.8) lays the color over it so notes stay readable.",
    store: (t, e) => {
      const n = { ...t.options.containerStyle || {}, ...kh(e) };
      delete n.backgroundEffect;
      for (const s of Object.keys(n)) n[s] === void 0 && delete n[s];
      t.options.containerStyle = n;
      const r = t.options.style;
      if (U(r) && typeof r.id == "string") {
        const s = { ...U(r.overrides) ? r.overrides : {}, bg: e.color }, i = Sh(e);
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
    ...Ue("mindMapMode")
  },
  autoResizeNodesBasedOnText: {
    spec: { type: "boolean" },
    description: "Notes grow to fit their text while it is typed.",
    ...Ue("autoResizeNodesBasedOnText")
  },
  showGrid: { spec: { type: "boolean" }, description: "Show the grid behind the canvas.", ...Fr("showGrid") },
  snapToObjects: { spec: { type: "boolean" }, description: "A dragged note snaps to the edges of its neighbours.", ...Fr("snapToObjects") },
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
  }
};
function ri(t, e) {
  if (!U(t)) return [`${e} must be an object {color, gradient?}.`];
  const n = [];
  for (const s of Object.keys(t))
    s !== "color" && s !== "gradient" && s !== "picture" && n.push(`${e} has an unknown field: ${s}.`);
  const r = V({ type: "color" }, t.color, `${e}.color`);
  if (r && n.push(r), t.gradient !== void 0 && t.picture !== void 0 && n.push(`${e} is a gradient or a picture, not both.`), t.picture !== void 0 && n.push(...bh(t.picture, `${e}.picture`)), t.gradient !== void 0) {
    const s = t.gradient;
    if (!U(s)) return [...n, `${e}.gradient must be an object {type, colors, direction?, angle?}.`];
    for (const o of Object.keys(s))
      ["type", "colors", "direction", "angle"].includes(o) || n.push(`${e}.gradient has an unknown field: ${o}.`);
    s.angle !== void 0 && (typeof s.angle != "number" || !Number.isInteger(s.angle) || s.angle < 0 || s.angle > 359) && n.push(`${e}.gradient.angle must be a whole number of degrees from 0 to 359.`);
    const i = V({ type: "enum", values: Qs }, s.type, `${e}.gradient.type`);
    if (i && n.push(i), s.direction !== void 0) {
      const o = V({ type: "enum", values: ti }, s.direction, `${e}.gradient.direction`);
      o && n.push(o);
    }
    !Array.isArray(s.colors) || s.colors.length < 2 || s.colors.length > 8 ? n.push(`${e}.gradient.colors must list 2 to 8 colours.`) : s.colors.forEach((o, a) => {
      const h = V({ type: "color" }, o, `${e}.gradient.colors[${a}]`);
      h && n.push(h);
    });
  }
  return n;
}
function bh(t, e) {
  if (!U(t)) return [`${e} must be an object {url, fit?, dim?}.`];
  const n = [];
  for (const r of Object.keys(t))
    ["url", "fit", "dim"].includes(r) || n.push(`${e} has an unknown field: ${r}.`);
  if (yh(t.url) || n.push(`${e}.url must be an https address or a file this app stored (a path such as /files/...).`), t.fit !== void 0) {
    const r = V({ type: "enum", values: Ir }, t.fit, `${e}.fit`);
    r && n.push(r);
  }
  return t.dim !== void 0 && (typeof t.dim != "number" || !Number.isFinite(t.dim) || t.dim < 0 || t.dim > rn) && n.push(`${e}.dim must be a number from 0 to ${rn}.`), n;
}
const wh = /^[a-z][a-z-]{0,39}$/, xh = ["bg", "palette", "fonts", "background"];
function vh(t, e, n) {
  if (t === null) return [];
  if (!U(t)) return [`${e} must be an object {id, overrides?, v?} or null.`];
  const r = [];
  for (const i of Object.keys(t))
    ["id", "overrides", "v"].includes(i) || r.push(`${e} has an unknown field: ${i}.`);
  (typeof t.id != "string" || !wh.test(t.id)) && r.push(`${e}.id must be a style name (lowercase letters and hyphens, at most 40).`), t.v !== void 0 && (typeof t.v != "number" || !Number.isInteger(t.v) || t.v < 1 || t.v > 1e3) && r.push(`${e}.v must be a whole number from 1 to 1000.`);
  const s = t.overrides;
  if (s === void 0) return r;
  if (!U(s)) return [...r, `${e}.overrides must be an object.`];
  for (const i of Object.keys(s))
    xh.includes(i) || r.push(`${e}.overrides has an unknown field: ${i}.`);
  if (s.bg !== void 0) {
    const i = V({ type: "color" }, s.bg, `${e}.overrides.bg`);
    i && r.push(i);
  }
  if (s.background !== void 0) {
    const i = s.background, o = `${e}.overrides.background`;
    if (!U(i) || Object.keys(i).length !== 1 || !["gradient", "picture"].includes(Object.keys(i)[0]))
      r.push(`${o} must be {gradient} or {picture}.`);
    else {
      const a = typeof s.bg == "string" ? s.bg : "#ffffff";
      r.push(...ri({ color: a, ...i }, o).filter((h) => !h.startsWith(`${o}.color`)));
    }
  }
  if (s.palette !== void 0 && (!Array.isArray(s.palette) || s.palette.length < 1 || s.palette.length > 12 ? r.push(`${e}.overrides.palette must list 1 to 12 colors.`) : s.palette.forEach((i, o) => {
    const a = typeof i == "string" ? i.split("-") : [i];
    a.length > 2 && r.push(`${e}.overrides.palette[${o}] must be a color or a "from-to" pair.`);
    for (const h of a) {
      const d = V({ type: "color" }, h, `${e}.overrides.palette[${o}]`);
      if (d) {
        r.push(d);
        break;
      }
    }
  })), s.fonts !== void 0)
    if (!U(s.fonts)) r.push(`${e}.overrides.fonts must be an object {display?, body?}.`);
    else
      for (const [i, o] of Object.entries(s.fonts))
        i !== "display" && i !== "body" ? r.push(`${e}.overrides.fonts has an unknown field: ${i}.`) : (typeof o != "string" || !n.some((a) => a.toLowerCase() === o.toLowerCase())) && r.push(`${e}.overrides.fonts.${i} must be a font this instance offers.`);
  return r;
}
const _h = (t) => {
  const e = (t % 180 + 180) % 180;
  return e < 22.5 || e >= 157.5 ? "vertical" : e >= 67.5 && e < 112.5 ? "horizontal" : "diagonal";
};
function kh(t) {
  const e = t.gradient, n = t.picture, r = typeof e?.angle == "number" ? e.angle : void 0;
  return {
    backgroundColor: t.color,
    backgroundColorAsGradient: !!e,
    backgroundGradientType: e?.type ?? "linear",
    backgroundGradientColors: e?.colors ?? [],
    backgroundGradientStrategy: e?.direction ?? (r !== void 0 ? _h(r) : "horizontal"),
    backgroundGradientAngle: e?.type === "linear" ? r : void 0,
    backgroundImage: n?.url,
    backgroundSize: n ? n.fit ?? "cover" : void 0,
    backgroundDim: n && n.dim ? n.dim : void 0
  };
}
function Sh(t) {
  if (t.picture) {
    const { url: e, fit: n = "cover", dim: r = 0 } = t.picture;
    return { picture: { url: e, fit: n, dim: r } };
  }
  if (t.gradient) {
    const { type: e, colors: n, angle: r } = t.gradient;
    return { gradient: { type: e, colors: [...n], ...e === "linear" && typeof r == "number" ? { angle: r } : {} } };
  }
  return null;
}
function si() {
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
          bg: vt({ type: "color" }),
          palette: { type: "array", minItems: 1, maxItems: 12, items: { type: "string", maxLength: 64 } },
          fonts: { type: "object", additionalProperties: !1, properties: { display: { type: "string" }, body: { type: "string" } } },
          background: {
            type: "object",
            description: "The background beside bg: {gradient} or {picture}, as background takes them.",
            additionalProperties: !1,
            minProperties: 1,
            maxProperties: 1,
            properties: { gradient: ii(), picture: oi() }
          }
        }
      }
    }
  };
}
function ii() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["type", "colors"],
    properties: {
      type: { type: "string", enum: [...Qs] },
      colors: { type: "array", minItems: 2, maxItems: 8, items: vt({ type: "color" }) },
      direction: { type: "string", enum: [...ti] },
      angle: { type: "integer", minimum: 0, maximum: 359, description: "Degrees, as CSS: 0 runs bottom to top, 90 left to right. Linear only." }
    }
  };
}
function oi() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["url"],
    properties: {
      url: { type: "string", maxLength: ni, pattern: ei.source, description: "An https address, or a file this app stored (/files/...)." },
      fit: { type: "string", enum: [...Ir], description: "cover fills the canvas, contain shows the whole picture, repeat tiles it." },
      dim: { type: "number", minimum: 0, maximum: rn, description: "How much of the color is laid over the picture, so notes stay readable." }
    }
  };
}
function ai() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["color"],
    properties: {
      color: vt({ type: "color" }),
      gradient: ii(),
      picture: oi()
    }
  };
}
function Oh(t) {
  if (!t?.backgroundColor) return null;
  const e = t.backgroundGradientColors;
  if (!t.backgroundColorAsGradient || !Array.isArray(e) || e.length < 2) {
    if (typeof t.backgroundImage == "string" && t.backgroundImage) {
      const s = Ir.includes(t.backgroundSize) ? t.backgroundSize : "cover", i = typeof t.backgroundDim == "number" && t.backgroundDim > 0 ? Math.min(t.backgroundDim, rn) : 0;
      return { color: t.backgroundColor, picture: { url: t.backgroundImage, fit: s, dim: i } };
    }
    return { color: t.backgroundColor };
  }
  const n = t.backgroundGradientType ?? "linear", r = n === "linear" && typeof t.backgroundGradientAngle == "number" ? t.backgroundGradientAngle : void 0;
  return {
    color: t.backgroundColor,
    gradient: {
      type: n,
      colors: [...e],
      direction: t.backgroundGradientStrategy ?? "horizontal",
      ...r !== void 0 ? { angle: r } : {}
    }
  };
}
const $h = ["ids", "text", "match", "all", "within", "groupId"], Mh = ["ids", "text", "within", "groupId"];
function Vt(t, e) {
  if (!U(t)) return [`${e} must be a selector such as {ids: [...]}, {text}, {within}, {groupId} or {all: true}.`];
  const n = [];
  for (const s of Object.keys(t))
    $h.includes(s) || n.push(`${e} has an unknown field: ${s}.`);
  const r = Mh.filter((s) => t[s] !== void 0);
  if (r.length > 1 && n.push(`${e} must name notes one way, not by ${r.join(" and ")}.`), !r.length && t.all !== !0 && n.push(`${e} must name notes by ids, text, within, groupId or all: true.`), t.ids !== void 0 && (!Array.isArray(t.ids) || !t.ids.length || t.ids.some((s) => typeof s != "string" || !s)) && n.push(`${e}.ids must be a list of note ids.`), t.text !== void 0 && (typeof t.text != "string" || !t.text.trim()) && n.push(`${e}.text must be the text of a note.`), t.match !== void 0) {
    t.text === void 0 && n.push(`${e}.match goes with text.`);
    const s = V({ type: "enum", values: ["exact", "contains"] }, t.match, `${e}.match`);
    s && n.push(s);
  }
  if (t.all !== void 0 && t.all !== !0 && n.push(`${e}.all must be true when given.`), t.groupId !== void 0 && (typeof t.groupId != "string" || !t.groupId) && n.push(`${e}.groupId must be a group id.`), t.within !== void 0) {
    const s = t.within;
    U(s) && Object.keys(s).every((o) => ["x", "y", "width", "height"].includes(o)) && ["x", "y", "width", "height"].every((o) => typeof s[o] == "number" && Number.isFinite(s[o])) && s.width > 0 && s.height > 0 || n.push(`${e}.within must be {x, y, width, height} with a positive width and height.`);
  }
  return n;
}
function ci() {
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
const hi = ["youtube", "vimeo", "loom"], Ih = Object.freeze({
  youtube: "YouTube",
  vimeo: "Vimeo",
  loom: "Loom"
}), Uu = Object.freeze([
  "https://www.youtube-nocookie.com",
  "https://player.vimeo.com",
  "https://www.loom.com"
]), Th = Object.freeze({ width: 320, height: 180 }), pt = Object.freeze({ urlLength: 2e3, titleLength: 300, authorLength: 120, startSeconds: 86400 }), ui = /^[A-Za-z0-9_-]{11}$/, Zn = /^\d{1,12}$/, Jn = /^[0-9a-f]{6,20}$/i, li = /^[0-9a-f]{32}$/i, Ah = /* @__PURE__ */ new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be", "www.youtube-nocookie.com", "youtube-nocookie.com"]), Eh = /* @__PURE__ */ new Set(["vimeo.com", "www.vimeo.com", "player.vimeo.com"]), Nh = /* @__PURE__ */ new Set(["loom.com", "www.loom.com"]);
function Tr(t) {
  if (!t) return;
  const e = String(t).trim().toLowerCase();
  let n;
  if (/^\d+$/.test(e)) n = Number(e);
  else {
    const r = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(e);
    if (!r || !r[0]) return;
    n = Number(r[1] || 0) * 3600 + Number(r[2] || 0) * 60 + Number(r[3] || 0);
  }
  return Number.isSafeInteger(n) && n > 0 && n <= pt.startSeconds ? n : void 0;
}
function Ar(t) {
  return t.hostname.toLowerCase().replace(/\.$/, "");
}
function Ph(t) {
  const e = Ar(t), n = t.pathname.split("/").filter(Boolean);
  let r;
  if (e === "youtu.be" ? r = n[0] : n[0] === "watch" ? r = t.searchParams.get("v") ?? void 0 : ["shorts", "embed", "live", "v"].includes(n[0]) && (r = n[1]), !r || !ui.test(r)) return null;
  const s = Tr(t.searchParams.get("t") ?? t.searchParams.get("start"));
  return { provider: "youtube", id: r, url: `https://www.youtube.com/watch?v=${r}`, ...s ? { start: s } : {} };
}
function Ch(t) {
  const e = Ar(t), n = t.pathname.split("/").filter(Boolean);
  let r, s;
  if (e === "player.vimeo.com") {
    if (n[0] !== "video") return null;
    r = n[1], s = t.searchParams.get("h") ?? void 0;
  } else {
    const o = n.findIndex((h) => Zn.test(h));
    if (o < 0) return null;
    r = n[o];
    const a = n[o + 1];
    a && Jn.test(a) && (s = a);
  }
  if (!r || !Zn.test(r)) return null;
  s !== void 0 && !Jn.test(s) && (s = void 0);
  const i = Tr((t.hash.match(/t=([0-9hms]+)/i) || [])[1]);
  return {
    provider: "vimeo",
    id: r,
    url: s ? `https://vimeo.com/${r}/${s}` : `https://vimeo.com/${r}`,
    ...s ? { hash: s } : {},
    ...i ? { start: i } : {}
  };
}
function jh(t) {
  const e = t.pathname.split("/").filter(Boolean);
  if (!["share", "embed"].includes(e[0])) return null;
  const n = e[1] ? e[1].split("-").pop() : void 0;
  if (!n || !li.test(n)) return null;
  const r = n.toLowerCase(), s = Tr(t.searchParams.get("t"));
  return { provider: "loom", id: r, url: `https://www.loom.com/share/${r}`, ...s ? { start: s } : {} };
}
function di(t) {
  if (typeof t != "string") return null;
  const e = t.trim();
  if (!e || e.length > pt.urlLength || /\s/.test(e)) return null;
  let n;
  try {
    n = new URL(/^[a-z][a-z0-9+.-]*:/i.test(e) ? e : `https://${e}`);
  } catch {
    return null;
  }
  if (n.protocol !== "https:" && n.protocol !== "http:" || n.username || n.password || n.port) return null;
  const r = Ar(n);
  return Ah.has(r) ? Ph(n) : Eh.has(r) ? Ch(n) : Nh.has(r) ? jh(n) : null;
}
const Xu = (t) => di(t) !== null;
function Gu(t, { play: e = !1 } = {}) {
  const n = e ? "1" : "0";
  switch (t?.provider) {
    case "youtube": {
      if (!ui.test(t.id)) return null;
      const r = new URLSearchParams({ autoplay: n, rel: "0", playsinline: "1", modestbranding: "1" });
      return t.start && r.set("start", String(t.start)), `https://www.youtube-nocookie.com/embed/${t.id}?${r}`;
    }
    case "vimeo": {
      if (!Zn.test(t.id)) return null;
      const r = new URLSearchParams({ autoplay: n, dnt: "1" });
      return t.hash && Jn.test(t.hash) && r.set("h", t.hash), `https://player.vimeo.com/video/${t.id}?${r}${t.start ? `#t=${t.start}s` : ""}`;
    }
    case "loom": {
      if (!li.test(t.id)) return null;
      const r = new URLSearchParams({ autoplay: n, hide_owner: "true", hideEmbedTopBar: "true" });
      return t.start && r.set("t", String(t.start)), `https://www.loom.com/embed/${t.id}?${r}`;
    }
    default:
      return null;
  }
}
const Lh = /^(?:https:\/\/[^\s"'<>]+|\/sbimages\/media-posters(?:\/|%2F)(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]*)$/i, Hr = (t, e) => typeof t != "string" ? void 0 : t.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, e) || void 0, Ur = (t) => typeof t == "number" && Number.isFinite(t) && t > 0 && t <= 1e4 ? Math.round(t) : void 0;
function fi(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the video's url." };
  const e = t, n = ["url", "provider", "id", "hash", "start", "title", "author", "poster", "posterWidth", "posterHeight"], r = Object.keys(e).filter((f) => !n.includes(f));
  if (r.length) return { ok: !1, message: `has fields it does not take: ${r.join(", ")}.` };
  const s = di(e.url);
  if (!s) return { ok: !1, message: "url must be a YouTube, Vimeo or Loom video address." };
  if (e.provider !== void 0 && e.provider !== s.provider) return { ok: !1, message: "provider does not match the url." };
  if (e.id !== void 0 && e.id !== s.id) return { ok: !1, message: "id does not match the url." };
  if (e.poster !== void 0 && (typeof e.poster != "string" || e.poster.length > pt.urlLength || !Lh.test(e.poster)))
    return { ok: !1, message: "poster must be an https address or a poster this app stored (/sbimages/media-posters/...)." };
  const i = e.start === void 0 ? s.start : Number.isSafeInteger(e.start) && e.start > 0 && e.start <= pt.startSeconds ? e.start : NaN;
  if (Number.isNaN(i)) return { ok: !1, message: `start must be whole seconds from 1 to ${pt.startSeconds}.` };
  const o = Hr(e.title, pt.titleLength), a = Hr(e.author, pt.authorLength), h = Ur(e.posterWidth), d = Ur(e.posterHeight);
  return {
    ok: !0,
    media: {
      ...s,
      ...i ? { start: i } : {},
      ...o ? { title: o } : {},
      ...a ? { author: a } : {},
      ...typeof e.poster == "string" ? { poster: e.poster } : {},
      ...h && d ? { posterWidth: h, posterHeight: d } : {}
    }
  };
}
function Rh(t, e) {
  t.media = { ...e }, t.text = "", t.shape = "rectangle", t.vectorPath = "rectangle", t.shapeHint = "rectangle", t.imageFit = "cover", t.backgroundColor = "#111418", t.borderColor = "#111418", t.showTextTab = !1, e.poster ? (t.image = e.poster, t.imageOrigWidth = e.posterWidth || 480, t.imageOrigHeight = e.posterHeight || 360) : delete t.image;
}
function zh(t) {
  const e = t?.media;
  return !e || typeof e != "object" || !hi.includes(e.provider) ? null : {
    provider: e.provider,
    url: e.url,
    ...e.title ? { title: e.title } : {},
    ...e.author ? { author: e.author } : {},
    ...e.start ? { start: e.start } : {},
    ...e.poster ? { poster: e.poster } : {}
  };
}
function Wu(t) {
  if (!t || !hi.includes(t.provider)) return "Video";
  const e = Ih[t.provider];
  return t.title ? `Video: ${t.title} (${e})` : `${e} video`;
}
const $t = Object.freeze({ urlLength: 2e3, dimension: 1e4, altLength: 300 }), Dh = 320, qh = /^(?:https:\/\/[^\s"'<>]+|\/(?:files|sbimages)\/(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]+)$/i, le = (t) => typeof t == "number" && Number.isFinite(t) && t >= 1 && t <= $t.dimension ? Math.round(t) : void 0, Yh = (t, e) => typeof t != "string" ? void 0 : t.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, e) || void 0;
function pi(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the photo's url, width and height." };
  const e = t, n = Object.keys(e).filter((o) => !["url", "width", "height", "alt"].includes(o));
  if (n.length) return { ok: !1, message: `has fields it does not take: ${n.join(", ")}.` };
  if (typeof e.url != "string" || e.url.length > $t.urlLength || !qh.test(e.url))
    return { ok: !1, message: "url must be an https address or a photo this app stored (/files/... or /sbimages/...)." };
  const r = le(e.width), s = le(e.height);
  if (!r || !s) return { ok: !1, message: `width and height must be numbers from 1 to ${$t.dimension}.` };
  if (e.alt !== void 0 && (typeof e.alt != "string" || e.alt.length > $t.altLength))
    return { ok: !1, message: `alt must be text of at most ${$t.altLength} characters.` };
  const i = Yh(e.alt, $t.altLength);
  return { ok: !0, photo: { url: e.url, width: r, height: s, ...i ? { alt: i } : {} } };
}
function Bh(t, e) {
  const n = le(t) ?? 1, r = le(e) ?? 1, s = Dh / Math.max(n, r);
  return { width: Math.max(20, Math.round(n * s)), height: Math.max(20, Math.round(r * s)) };
}
function Fh(t, e) {
  t.photo = { ...e }, t.text = "", t.shape = "rectangle", t.vectorPath = "rectangle", t.shapeHint = "rectangle", t.image = e.url, t.imageOrigWidth = e.width, t.imageOrigHeight = e.height, t.imageFit = "cover", t.showTextTab = !1;
}
function Hh(t) {
  const e = t?.photo;
  if (!e || typeof e != "object" || typeof t.image != "string" || !t.image) return null;
  const n = le(e.width), r = le(e.height);
  return !n || !r ? null : { url: t.image, width: n, height: r, ...typeof e.alt == "string" && e.alt ? { alt: e.alt } : {} };
}
const mi = ["pen", "highlighter"];
function Er(t) {
  const e = t?.ink;
  return !!e && typeof e == "object" && Array.isArray(e.points) && mi.includes(e.tool);
}
const dt = Object.freeze({ points: 2e3, minSize: 1, maxSize: 64, coordinate: 1e6 }), $e = Object.freeze({ color: "#1f2937", penSize: 4, highlighterSize: 18, highlighterOpacity: 0.35 }), Uh = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i, ot = (t, e = 1) => {
  const n = 10 ** e;
  return Math.round(t * n) / n;
}, Kt = (t) => typeof t == "number" && Number.isFinite(t);
function gi(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the stroke's points." };
  const e = t, n = Object.keys(e).filter((d) => !["points", "tool", "color", "size"].includes(d));
  if (n.length) return { ok: !1, message: `has fields it does not take: ${n.join(", ")}.` };
  const r = e.tool === void 0 ? "pen" : e.tool;
  if (!mi.includes(r)) return { ok: !1, message: "tool must be pen or highlighter." };
  const s = e.color === void 0 ? $e.color : e.color;
  if (typeof s != "string" || !Uh.test(s)) return { ok: !1, message: "color must be a hex color such as #1f2937." };
  const i = r === "highlighter" ? $e.highlighterSize : $e.penSize, o = e.size === void 0 ? i : e.size;
  if (!Kt(o) || o < dt.minSize || o > dt.maxSize)
    return { ok: !1, message: `size must be a number from ${dt.minSize} to ${dt.maxSize}.` };
  const a = e.points;
  if (!Array.isArray(a) || a.length < 1 || a.length > dt.points)
    return { ok: !1, message: `points must be a list of 1 to ${dt.points} points, each [x, y] or [x, y, pressure].` };
  const h = [];
  for (const d of a) {
    if (!Array.isArray(d) || d.length < 2 || d.length > 3 || !d.every(Kt))
      return { ok: !1, message: "each point must be [x, y] or [x, y, pressure], all numbers." };
    const [f, c, u = 0.5] = d;
    if (Math.abs(f) > dt.coordinate || Math.abs(c) > dt.coordinate)
      return { ok: !1, message: `each point must lie within ${dt.coordinate} of the origin.` };
    if (u < 0 || u > 1) return { ok: !1, message: "pressure must be from 0 to 1." };
    h.push([f, c, u]);
  }
  return { ok: !0, ink: { tool: r, color: s.toLowerCase(), size: o, points: h } };
}
function gn(t, e = 1) {
  if (t.length <= 2) return t.slice();
  const n = [t[0]];
  for (let r = 1; r < t.length - 1; r += 1) {
    const s = n[n.length - 1];
    Math.hypot(t[r][0] - s[0], t[r][1] - s[1]) >= e && n.push(t[r]);
  }
  return n.push(t[t.length - 1]), n;
}
const Xe = (t, e, n) => t === "highlighter" ? e / 2 : Math.max(0.5, e / 2 * (0.5 + n));
function Xh(t) {
  return t.length < 3 ? t : t.map((e, n) => {
    if (n === 0 || n === t.length - 1) return e;
    const r = t[n - 1], s = t[n + 1];
    return [(r[0] + 2 * e[0] + s[0]) / 4, (r[1] + 2 * e[1] + s[1]) / 4, e[2]];
  });
}
function Gh(t, e, n = "pen") {
  const r = Xh(gn(t, Math.max(0.5, e / 8))), s = (y, g, b, v, _ = 8) => Array.from({ length: _ + 1 }, (O, $) => {
    const p = v + Math.PI * $ / _;
    return [y + Math.cos(p) * b, g + Math.sin(p) * b];
  }), i = r[0], o = r[r.length - 1];
  if (r.length < 2 || r.every((y) => Math.hypot(y[0] - i[0], y[1] - i[1]) < 0.5)) {
    const y = Xe(n, e, i[2]);
    return [...s(i[0], i[1], y, 0, 12), ...s(i[0], i[1], y, Math.PI, 12).slice(1, -1)];
  }
  const a = [], h = [];
  r.forEach((y, g) => {
    const b = r[Math.max(0, g - 1)], v = r[Math.min(r.length - 1, g + 1)];
    let _ = v[0] - b[0], O = v[1] - b[1];
    const $ = Math.hypot(_, O) || 1;
    _ /= $, O /= $;
    const p = Xe(n, e, y[2]);
    a.push([y[0] - O * p, y[1] + _ * p]), h.push([y[0] + O * p, y[1] - _ * p]);
  });
  const d = (y, g) => Math.atan2(g[1] - y[1], g[0] - y[0]), f = d(r[r.length - 2], o) + Math.PI / 2, c = d(r[1], i) + Math.PI / 2, u = s(o[0], o[1], Xe(n, e, o[2]), f).slice(1, -1), l = s(i[0], i[1], Xe(n, e, i[2]), c).slice(1, -1);
  return [...a, ...u, ...h.reverse(), ...l];
}
function Xr(t, e = 0, n = 0) {
  const r = t.length;
  if (r < 3) return "";
  const s = (d) => t[(d + r) % r], i = (d, f) => [(d[0] + f[0]) / 2 - e, (d[1] + f[1]) / 2 - n], o = (d) => `${ot(d, 2)}`, a = i(s(0), s(1)), h = [`M${o(a[0])} ${o(a[1])}`];
  for (let d = 1; d <= r; d += 1) {
    const f = s(d), c = i(s(d), s(d + 1));
    h.push(`Q${o(f[0] - e)} ${o(f[1] - n)} ${o(c[0])} ${o(c[1])}`);
  }
  return h.join("") + "Z";
}
function Wh(t) {
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, s = -1 / 0;
  for (const [i, o] of t)
    i < e && (e = i), o < n && (n = o), i > r && (r = i), o > s && (s = o);
  return { x: e, y: n, width: Math.max(r - e, 1), height: Math.max(s - n, 1) };
}
function yi(t) {
  const e = gn(t.points, 0.5), n = Gh(e, t.size, t.tool), r = Hc(Xr(n)), s = ot(r.x, 2), i = ot(r.y, 2), o = ot(Math.max(r.width, 1), 2), a = ot(Math.max(r.height, 1), 2), h = { x: s, y: i, width: o, height: a };
  return Vh(h, t, { x: s, y: i, width: o, height: a }, Xr(n, s, i)), { x: s, y: i, width: o, height: a, options: h };
}
function Vh(t, e, n, r) {
  const s = [];
  for (const [i, o, a] of gn(e.points, 0.5)) s.push(ot(i - n.x), ot(o - n.y), ot(a, 2));
  t.ink = { tool: e.tool, size: e.size, points: s, w: n.width, h: n.height }, t.text = "", t.shape = "custom", t.shapeHint = "custom", t.vectorPath = r, t.fillRule = "nonzero", t.textBox = null, t.backgroundColor = e.color, t.borderWidth = 0, t.borderColor = e.color, t.borderOpacity = 0, t.opacity = e.tool === "highlighter" ? $e.highlighterOpacity : 1, t.filters = { vect: null, text: null }, t.showTextTab = !1, t.showShapeTab = !1, t.showAITab = !1, t.showImageTab = !1;
}
function bi(t) {
  if (!Er(t)) return null;
  const e = t.ink, n = Kt(e.w) && e.w > 0 && Kt(t.width) ? t.width / e.w : 1, r = Kt(e.h) && e.h > 0 && Kt(t.height) ? t.height / e.h : 1, s = Number(t.xPos ?? t.x ?? 0) || 0, i = Number(t.yPos ?? t.y ?? 0) || 0, o = [];
  for (let a = 0; a + 2 < e.points.length; a += 3) {
    const h = Kt(e.points[a + 2]) ? e.points[a + 2] : 0.5;
    o.push([ot(s + e.points[a] * n), ot(i + e.points[a + 1] * r), h]);
  }
  return { tool: e.tool, color: typeof t.backgroundColor == "string" ? t.backgroundColor : $e.color, size: e.size, points: o };
}
function Kh(t) {
  const e = gn(t, 1);
  if (e.length < 2) return null;
  const n = e.map((p) => [p[0], p[1]]), r = Wh(n), s = Math.hypot(r.width, r.height);
  if (s < 12) return null;
  let i = 0;
  for (let p = 1; p < n.length; p += 1) i += Math.hypot(n[p][0] - n[p - 1][0], n[p][1] - n[p - 1][1]);
  const o = n[0], a = n[n.length - 1], h = Math.hypot(a[0] - o[0], a[1] - o[1]);
  if (h >= 0.92 * i) return { shape: "line", ...r, from: o, to: a };
  if (h > Math.max(0.25 * s, 24) || n.length < 8) return null;
  const d = 2 * (r.width + r.height);
  if (i > 1.6 * d) return null;
  const f = i / 48, c = [[n[0][0], n[0][1]]];
  let u = 0;
  for (let p = 1; p < n.length; p += 1) {
    let [m, w] = n[p - 1];
    const [x, k] = n[p];
    let I = Math.hypot(x - m, k - w);
    for (; I > 0 && u + I >= f; ) {
      const A = (f - u) / I;
      m += (x - m) * A, w += (k - w) * A, c.push([m, w]), I = Math.hypot(x - m, k - w), u = 0;
    }
    u += I;
  }
  const l = c.length;
  if (l < 8) return null;
  const y = [], g = Math.max(2, Math.round(l / 16));
  for (let p = 0; p < l; p += 1) {
    const m = c[(p - g + l) % l], w = c[p], x = c[(p + g) % l], k = [w[0] - m[0], w[1] - m[1]], I = [x[0] - w[0], x[1] - w[1]], A = k[0] * I[0] + k[1] * I[1];
    Math.acos(Math.max(-1, Math.min(1, A / ((Math.hypot(k[0], k[1]) || 1) * (Math.hypot(I[0], I[1]) || 1))))) > 0.95 && y.push(p);
  }
  const b = [];
  y.forEach((p, m) => {
    (m === 0 || p - y[m - 1] > g) && b.push(p);
  }), b.length > 1 && b[0] + l - b[b.length - 1] <= g && b.pop();
  const v = b.length;
  let _ = 0;
  for (let p = 0; p < l; p += 1) {
    const [m, w] = c[p], [x, k] = c[(p + 1) % l];
    _ += m * k - x * w;
  }
  const O = Math.abs(_) / 2 / (r.width * r.height), $ = (p) => ({ shape: p, ...r });
  return v <= 1 && O > 0.62 && O < 0.92 ? $("ellipse") : v === 3 && O < 0.7 ? $("triangle") : v === 4 && O < 0.7 && b.filter((m) => {
    const [w, x] = c[m], k = r.x + r.width / 2, I = r.y + r.height / 2;
    return Math.abs(w - k) < r.width * 0.2 || Math.abs(x - I) < r.height * 0.2;
  }).length >= 3 ? $("diamond") : v >= 3 && v <= 5 && O >= 0.78 ? $("rectangle") : v <= 2 && O > 0.62 && O < 0.92 ? $("ellipse") : null;
}
function Zh(t) {
  const e = bi(t);
  if (!e || e.tool !== "pen") return null;
  const n = Kh(e.points);
  if (!n) return null;
  const r = typeof t.groupId == "string" && t.groupId ? { groupId: t.groupId } : {};
  if (n.shape === "line") {
    const o = e.points.reduce((h, d) => h + d[2], 0) / e.points.length;
    return { ...yi({ tool: "pen", color: e.color, size: e.size, points: [[...n.from, o], [...n.to, o]] }).options, ...r };
  }
  const s = Math.max(20, ot(n.width)), i = Math.max(20, ot(n.height));
  return {
    ...r,
    x: ot(n.x + (n.width - s) / 2),
    y: ot(n.y + (n.height - i) / 2),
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
const Jh = /\b(theme|background|canvas|palette|gradient|recolor|colour|color scheme)\b/i, wi = /\b(clear|replace|reset|start over|delete all|remove all)\b/i;
function we(t, e, n, r, s, { required: i = !0, plural: o = `${r}s` } = {}) {
  const a = [];
  if (t === void 0 && !i) return a;
  if (!U(t) || i && !Object.keys(t).length)
    return [i ? `${n} requires at least one ${r}.` : `${n} ${o} must be an object.`];
  const h = Object.keys(t).filter((d) => !e.includes(d));
  h.length && a.push(`${n} contains unsupported ${o}: ${h.join(", ")}.`);
  for (const [d, f] of Object.entries(t))
    e.includes(d) && s(d, f, a);
  return a;
}
function Gr(t, e) {
  return (n, r, s) => {
    const i = Be[n]?.spec ?? F[n].spec(t), o = V(i, r, `${e} ${n}`);
    o && s.push(o);
  };
}
function Wr(t) {
  return (e, n, r) => {
    const s = V(Ft[e].spec, n, `${t} ${e}`);
    s && r.push(s);
  };
}
function wt(t) {
  return Array.isArray(t) && t.length > 0 && t.every((e) => typeof e == "string" && e.length > 0);
}
function Qh(t, e = {}) {
  const n = pn(e), r = mn(e), s = e.userMessage || "";
  if (!U(t)) return { valid: !1, errors: ["The operation plan must be an object."] };
  const i = [];
  for (const c of Object.keys(t))
    c !== "message" && c !== "operations" && i.push(`The plan has an unknown field: ${c}.`);
  (typeof t.message != "string" || !t.message.trim()) && i.push("A natural completion message is required."), !Array.isArray(t.operations) || t.operations.length === 0 ? i.push("At least one slate operation is required.") : t.operations.length > r.operationsPerPlan && i.push(`A plan cannot contain more than ${r.operationsPerPlan} operations.`);
  const o = !!e.existingNodeIds?.length, a = new Set((e.existingNodeIds || []).filter(Boolean)), h = !!e.existingConnectionIds?.length, d = new Set((e.existingConnectionIds || []).filter(Boolean)), f = (c, u) => {
    o && U(c) && Array.isArray(c.ids) && c.ids.some((l) => !a.has(l)) && i.push(`${u} references notes that are not in the slate.`);
  };
  return (Array.isArray(t.operations) ? t.operations : []).forEach((c, u) => {
    const l = `Operation ${u + 1}`;
    if (!U(c) || !me.includes(c.kind)) {
      i.push(`${l} has an unsupported kind.`);
      return;
    }
    const y = fn[c.kind], g = Object.keys(c).filter((b) => !y.includes(b));
    for (const b of g) i.push(`${l} has an unknown field: ${b}.`);
    switch (c.kind) {
      case "add_nodes": {
        if ((!Number.isInteger(c.count) || c.count < 1 || c.count > r.notesPerAdd) && i.push(`${l} count must be an integer from 1 to ${r.notesPerAdd}.`), c.preset !== void 0) {
          const p = V({ type: "enum", values: Or }, c.preset, `${l} preset`);
          p && i.push(p);
        }
        const b = U(c.placement) && c.placement.connect === !0, v = c.media !== void 0;
        if (v) {
          const p = fi(c.media);
          p.ok || i.push(`${l} media ${p.message}`), c.count !== 1 && i.push(`${l} adds one media note at a time (count 1).`);
          for (const m of ["shape", "preset", "text"])
            c[m] !== void 0 && i.push(`${l} is a media note, so it takes no ${m}.`);
          b && i.push(`${l} is a media note, so it cannot copy and connect from another note.`);
        }
        const _ = c.photo !== void 0;
        if (_) {
          const p = pi(c.photo);
          p.ok || i.push(`${l} photo ${p.message}`), c.count !== 1 && i.push(`${l} adds one photo note at a time (count 1).`);
          for (const m of ["shape", "preset", "text", "media"])
            c[m] !== void 0 && i.push(`${l} is a photo note, so it takes no ${m}.`);
          b && i.push(`${l} is a photo note, so it cannot copy and connect from another note.`);
        }
        const O = c.ink !== void 0;
        if (O) {
          const p = gi(c.ink);
          p.ok || i.push(`${l} ink ${p.message}`), c.count !== 1 && i.push(`${l} adds one ink stroke at a time (count 1).`);
          for (const m of ["shape", "preset", "text", "media", "photo", "x", "y", "width", "height", "placement", "style"])
            c[m] !== void 0 && i.push(`${l} is an ink stroke, so it takes no ${m}.`);
        }
        if (!v && !_ && !O && (c.shape !== void 0 || c.preset === void 0 && !b)) {
          const p = V(F.shape.spec(n), c.shape, `${l} shape`);
          p && i.push(p);
        }
        for (const p of ["text", "width", "height"]) {
          if (c[p] === void 0) continue;
          const m = V(F[p].spec(n), c[p], `${l} ${p}`);
          m && i.push(m);
        }
        c.x === void 0 != (c.y === void 0) && i.push(`${l} needs both x and y, or neither.`);
        for (const p of ["x", "y"]) {
          if (c[p] === void 0) continue;
          const m = V(F[p].spec(n), c[p], `${l} ${p}`);
          m && i.push(m);
        }
        c.ids !== void 0 && (!wt(c.ids) || new Set(c.ids).size !== c.ids.length ? i.push(`${l} ids must be a list of different note ids.`) : c.ids.some((p) => !$n.test(p)) ? i.push(`${l} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : Number.isInteger(c.count) && c.ids.length > c.count && i.push(`${l} has more ids than notes to add.`));
        const $ = c.placement;
        if ($ !== void 0)
          if (!U($))
            i.push(`${l} placement must be an object.`);
          else {
            const p = c.x !== void 0 ? ["arrangement", "gap", ...$.connect === !0 ? ["relativeTo", "connect"] : []] : ["relativeTo", "direction", "arrangement", "gap", "connect"];
            for (const m of Object.keys($))
              p.includes(m) || i.push(
                c.x !== void 0 && ["relativeTo", "direction", "connect"].includes(m) ? `${l} gives x and y, so placement cannot also give ${m}.` : `${l} placement has an unknown field: ${m}.`
              );
            $.connect !== void 0 && (typeof $.connect != "boolean" ? i.push(`${l} placement.connect must be true or false.`) : $.connect && ($.relativeTo === void 0 && i.push(`${l} placement.connect needs relativeTo, the note to copy and connect from.`), $.direction === "center" && i.push(`${l} cannot connect a note placed at the centre of another; choose left, right, above or below.`))), $.relativeTo !== void 0 && typeof $.relativeTo != "string" ? i.push(`${l} placement.relativeTo must be a note id.`) : $.relativeTo && o && !a.has($.relativeTo) && i.push(`${l} references a note that is not in the slate.`);
            for (const [m, w] of [["direction", Zs], ["arrangement", Js]]) {
              if ($[m] === void 0) continue;
              const x = V({ type: "enum", values: w }, $[m], `${l} placement.${m}`);
              x && i.push(x);
            }
            if ($.gap !== void 0) {
              const m = V({ type: "number", min: 0, max: 2e3 }, $.gap, `${l} placement.gap`);
              m && i.push(m);
            }
          }
        i.push(...we(c.style, kr, l, "node style", Gr(n, l), { required: !1 })), wt(c.ids) && c.ids.forEach((p) => a.add(p));
        return;
      }
      case "update_nodes":
      case "delete_nodes":
      case "arrange_nodes": {
        const b = Vt(c.target, `${l} target`);
        if (i.push(...b), b.length || f(c.target, l), c.kind === "update_nodes" && i.push(...we(c.changes, ih, l, "node change", Gr(n, l), { plural: "changes" })), c.kind === "delete_nodes" && U(c.target) && c.target.all === !0 && Object.keys(c.target).length === 1 && !wi.test(s) && i.push(`${l} cannot delete every note without an explicit request.`), c.kind === "arrange_nodes") {
          const v = V({ type: "enum", values: Sr }, c.layout, `${l} layout`);
          if (v && i.push(v), c.gap !== void 0) {
            const _ = V({ type: "number", min: 0, max: 2e3 }, c.gap, `${l} gap`);
            _ && i.push(_);
          }
        }
        return;
      }
      case "tidy_ink": {
        const b = Vt(c.target, `${l} target`);
        i.push(...b), b.length || f(c.target, l), c.ids !== void 0 && (!wt(c.ids) || new Set(c.ids).size !== c.ids.length ? i.push(`${l} ids must be a list of different note ids.`) : c.ids.some((v) => !$n.test(v)) ? i.push(`${l} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : c.ids.forEach((v) => a.add(v)));
        return;
      }
      case "duplicate_nodes": {
        const b = Vt(c.target, `${l} target`);
        if (i.push(...b), b.length || f(c.target, l), c.offset !== void 0) {
          const v = V({ type: "point" }, c.offset, `${l} offset`);
          v && i.push(v);
        }
        c.ids !== void 0 && (!wt(c.ids) || new Set(c.ids).size !== c.ids.length ? i.push(`${l} ids must be a list of different note ids.`) : c.ids.some((v) => !$n.test(v)) ? i.push(`${l} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : U(c.target) && wt(c.target.ids) && c.ids.length > c.target.ids.length && i.push(`${l} has more ids than notes to copy.`)), wt(c.ids) && c.ids.forEach((v) => a.add(v));
        return;
      }
      case "connect_nodes": {
        const b = Vt(c.from, `${l} from`);
        if (i.push(...b), b.length || f(c.from, l), U(c.to) && c.to.point !== void 0) {
          Object.keys(c.to).length !== 1 && i.push(`${l} to must be a note selector or {point}, not both.`);
          const O = V({ type: "point" }, c.to.point, `${l} to.point`);
          O && i.push(O);
        } else {
          const O = Vt(c.to, `${l} to`);
          i.push(...O), O.length || f(c.to, l);
        }
        c.ids !== void 0 && (!wt(c.ids) || new Set(c.ids).size !== c.ids.length ? i.push(`${l} ids must be a list of different connector ids.`) : c.ids.some((O) => O.length > Yr) && i.push(`${l} connector ids can be at most ${Yr} characters.`)), i.push(...we(c.style, Mr, l, "connection style", Wr(l), { required: !1 })), wt(c.ids) && c.ids.forEach((O) => d.add(O));
        const v = c.from?.ids, _ = c.to?.ids;
        wt(v) && wt(_) && v.forEach((O) => _.forEach(($) => d.add(`${O}->${$}`)));
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        const b = c.connectionIds !== void 0, v = c.from !== void 0 || c.to !== void 0;
        if (b && v && i.push(`${l} names connectors by connectionIds or by from and to, not both.`), !b && !v && i.push(`${l} requires connectionIds or both from and to note selectors.`), b && (wt(c.connectionIds) ? h && c.connectionIds.some((_) => !d.has(_)) && i.push(`${l} references connectors that are not in the slate.`) : i.push(`${l} connectionIds must be a list of connector ids.`)), v)
          for (const _ of ["from", "to"]) {
            const O = Vt(c[_], `${l} ${_}`);
            i.push(...O), O.length || f(c[_], l);
          }
        if (c.kind === "update_connections") {
          i.push(...we(c.changes, Object.keys(Ft), l, "connection change", Wr(l)));
          const _ = U(c.changes) ? c.changes : {};
          _.toNote !== void 0 && _.toPoint !== void 0 && i.push(`${l} moves the far end with toNote or toPoint, not both.`), _.fromNote !== void 0 && _.fromPoint !== void 0 && i.push(`${l} moves the starting end with fromNote or fromPoint, not both.`), _.ends !== void 0 && (_.fromEnd !== void 0 || _.toEnd !== void 0) && i.push(`${l} sets ends, or fromEnd and toEnd, not both.`), _.toPoint !== void 0 && _.toEnd !== void 0 && i.push(`${l} cannot pin a far end it leaves free (toPoint with toEnd).`), _.fromPoint !== void 0 && (_.toPoint !== void 0 || _.fromEnd !== void 0) && i.push(`${l} keeps one end on a note: fromPoint goes with neither toPoint nor fromEnd.`);
        }
        return;
      }
      case "update_slate": {
        i.push(
          ...we(c.changes, Object.keys(ue), l, "slate change", (b, v, _) => {
            if (b === "background") {
              _.push(...ri(v, `${l} background`));
              return;
            }
            if (b === "style") {
              _.push(...vh(v, `${l} style`, n.fonts));
              return;
            }
            const O = V(ue[b].spec, v, `${l} ${b}`);
            O && _.push(O);
          })
        ), U(c.changes) && c.changes.background !== void 0 && !Jh.test(s) && i.push(`${l} cannot change the canvas background unless the user explicitly asks for it.`);
        return;
      }
    }
  }), { valid: i.length === 0, errors: i };
}
const M = (t) => t.options.id, ft = (t, e) => F[e].read(t.options), mt = (t) => ({
  x: ft(t, "x"),
  y: ft(t, "y"),
  width: Number(t.options.width ?? 120),
  height: Number(t.options.height ?? 80)
}), qt = (t) => !!t.targetPoint || `${t.childId || ""}`.startsWith(Ee), ke = (t, e) => `${t}->${e}`;
function sn(t) {
  return JSON.parse(JSON.stringify(t ?? null));
}
function yn(t) {
  const e = t?.nodes && !Array.isArray(t.nodes), n = e ? t.v2 ?? t : null, r = e ? {
    options: sn(n.options || {}),
    nodes: (n.freeNodes?.() ?? n.nodes.allNodes ?? []).map((s) => tu(s?.v2 ?? s))
  } : sn(t || {});
  return r.options || (r.options = {}), r.nodes = (Array.isArray(r.nodes) ? r.nodes : []).map((s) => {
    const i = s?.options ? s : { options: { ...s || {} }, relationships: s?.relationships };
    return i.options.relationships && delete i.options.relationships, i.relationships = { ...i.relationships || {}, associations: [...i.relationships?.associations || []] }, i.relationships.associations.forEach((o) => {
      o.parentId || (o.parentId = i.options.id), o.id || (o.id = ke(o.parentId, o.childId));
    }), i;
  }), r;
}
function tu(t) {
  const e = sn(t.options || {});
  e.x !== void 0 && (e.xPos = e.x, delete e.x), e.y !== void 0 && (e.yPos = e.y, delete e.y), e.fontColor !== void 0 && e.foregroundColor === void 0 && (e.foregroundColor = e.fontColor);
  const n = typeof t.getRotation == "function" ? t.getRotation() : void 0;
  typeof n == "number" && (e.rotate = { ...e.rotate || {}, rotationAngle: n });
  const r = t.relationships, s = typeof r?.getAssociations == "function" ? r.getAssociations() : Array.from(r?.associations || []);
  return {
    options: e,
    relationships: {
      associations: s.map(({ parent: i, child: o, ...a }) => sn(a))
    }
  };
}
function Pt(t) {
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const r of t.nodes)
    for (const s of r.relationships.associations)
      e.has(s.id) || (e.add(s.id), n.push({ node: r, association: s }));
  return n;
}
const In = (t) => `${t ?? ""}`.replace(/\s+/g, " ").trim().toLowerCase();
function St(t, e, n) {
  const r = t.nodes;
  if (e.ids)
    return e.ids.map((s) => r.find((i) => M(i) === s)).filter(Boolean);
  if (e.text !== void 0) {
    const s = In(e.text), i = r.filter(
      (o) => e.match === "contains" ? In(o.options.text).includes(s) : In(o.options.text) === s
    );
    if (i.length > 1 && e.all !== !0)
      throw new Q(
        "ambiguous_selector",
        400,
        `${n} "${e.text}" matches ${i.length} notes (${i.map(M).join(", ")}). Name them by ids, or add all: true to change every one.`,
        { candidates: i.map((o) => ({ id: M(o), text: o.options.text ?? "" })) }
      );
    return i;
  }
  if (e.within) {
    const s = e.within;
    return r.filter((i) => {
      const o = mt(i);
      return o.x >= s.x && o.y >= s.y && o.x + o.width <= s.x + s.width && o.y + o.height <= s.y + s.height;
    });
  }
  return e.groupId !== void 0 ? r.filter((s) => s.options.groupId === e.groupId) : e.all === !0 ? [...r] : [];
}
const ae = (t) => Math.round(t * 1e4) / 1e4, Vr = (t) => Math.max(0, Math.min(1, t));
function eu(t) {
  const e = Vr(t.x), n = Vr(t.y), r = [e, 1 - e, n, 1 - n], s = Math.min(...r);
  return s === r[0] ? { x: 0, y: ae(n) } : s === r[1] ? { x: 1, y: ae(n) } : s === r[2] ? { x: ae(e), y: 0 } : { x: ae(e), y: 1 };
}
function nu(t) {
  return { top: { x: 0.5, y: 0 }, right: { x: 1, y: 0.5 }, bottom: { x: 0.5, y: 1 }, left: { x: 0, y: 0.5 } }[t];
}
function xi(t, e, n) {
  if (!n) return { ...t };
  const r = n * Math.PI / 180, s = t.x - e.x, i = t.y - e.y;
  return { x: e.x + s * Math.cos(r) - i * Math.sin(r), y: e.y + s * Math.sin(r) + i * Math.cos(r) };
}
function ru(t, e) {
  const n = { x: t.x + t.width / 2, y: t.y + t.height / 2 }, r = xi(e, n, -(t.rotation || 0));
  return { x: (r.x - t.x) / (t.width || 1), y: (r.y - t.y) / (t.height || 1) };
}
function su(t, e) {
  const n = { x: t.x + t.width / 2, y: t.y + t.height / 2 }, r = xi({ x: t.x + e.x * t.width, y: t.y + e.y * t.height }, n, t.rotation || 0);
  return { x: ae(r.x), y: ae(r.y) };
}
function iu(t, e) {
  const n = ru(t, e), r = (n.x - 0.5) * (t.width || 1), s = (n.y - 0.5) * (t.height || 1);
  if (Math.abs(r) < 1e-9 && Math.abs(s) < 1e-9) return { x: 0.5, y: 0 };
  const i = r !== 0 ? t.width / 2 / Math.abs(r) : 1 / 0, o = s !== 0 ? t.height / 2 / Math.abs(s) : 1 / 0, a = Math.min(i, o);
  return eu({ x: 0.5 + r * a / (t.width || 1), y: 0.5 + s * a / (t.height || 1) });
}
function ou(t) {
  const e = { ...t };
  return e.showParentArrow = t.showChildArrow !== !1, e.showChildArrow = !!t.showParentArrow, e.sourceAnchor = t.targetAnchor ?? null, e.targetAnchor = null, e;
}
const Tn = (t) => ({ ...mt(t), rotation: Number(ft(t, "rotationAngle")) || 0 }), au = (t) => ({ x: t.x + t.width / 2, y: t.y + t.height / 2 });
function cu(t, e, n, r, s, i) {
  const o = (l) => t.nodes.find((y) => M(y) === l), a = (l) => {
    throw new Q("invalid_operation_plan", 400, `${s} ${l}`);
  }, h = (l) => {
    throw new Q("no_match", 409, `${s} names no note ${JSON.stringify(l)} on the slate.`);
  }, d = (l, y) => {
    l !== y && (l.relationships.associations = l.relationships.associations.filter((g) => g !== n), y.relationships.associations.push(n));
  };
  let f = e;
  if (r.toNote !== void 0) {
    const l = o(r.toNote) ?? h(r.toNote);
    n.childId = M(l), delete n.targetPoint, n.targetAnchor = null;
  } else r.toPoint !== void 0 && (qt(n) || (n.childId = `${Ee}${i()}`), n.targetPoint = { x: r.toPoint.x, y: r.toPoint.y }, n.targetAnchor = null);
  if (r.fromNote !== void 0) {
    const l = o(r.fromNote) ?? h(r.fromNote);
    n.parentId = M(l), n.sourceAnchor = null, d(f, l), f = l;
  } else if (r.fromPoint !== void 0) {
    qt(n) && a(`keeps one end on a note: the far end of ${n.id} is already free.`);
    const l = o(n.childId) ?? h(n.childId), y = ou(n);
    for (const g of Object.keys(n)) delete n[g];
    Object.assign(n, y, {
      parentId: M(l),
      childId: `${Ee}${i()}`,
      targetPoint: { x: r.fromPoint.x, y: r.fromPoint.y }
    }), d(f, l), f = l;
  }
  n.parentId === n.childId && a(`cannot connect ${n.id} from a note to itself.`);
  const c = (l) => {
    if (l === "target" && qt(n)) return n.targetPoint;
    const y = o(l === "source" ? n.parentId : n.childId);
    if (!y) return null;
    const g = l === "source" ? n.sourceAnchor : n.targetAnchor;
    return g ? su(Tn(y), g) : au(Tn(y));
  }, u = (l, y, g) => {
    if (l === "target" && qt(n)) {
      g && a(`cannot pin or follow the far end of ${n.id}: it is free, on no note.`);
      return;
    }
    const b = l === "source" ? "sourceAnchor" : "targetAnchor";
    if (y === "follow") n[b] = null;
    else if (y !== "pinned") n[b] = nu(y);
    else if (!n[b]) {
      const v = o(l === "source" ? n.parentId : n.childId), _ = c(l === "source" ? "target" : "source");
      v && _ && (n[b] = iu(Tn(v), _));
    }
  };
  return r.ends !== void 0 && (u("source", r.ends, !1), u("target", r.ends, !1)), r.fromEnd !== void 0 && u("source", r.fromEnd, !0), r.toEnd !== void 0 && u("target", r.toEnd, !0), f;
}
function hu(t) {
  return {
    fromEnd: t.sourceAnchor ? "pinned" : "follow",
    toEnd: qt(t) ? "free" : t.targetAnchor ? "pinned" : "follow"
  };
}
function vi(t) {
  const { x: e, y: n, width: r, height: s } = t, i = t.rotationAngle || 0;
  if (!i) return { minX: e, minY: n, maxX: e + r, maxY: n + s };
  const o = e + r / 2, a = n + s / 2, h = i * Math.PI / 180, d = Math.cos(h), f = Math.sin(h);
  let c = 1 / 0, u = 1 / 0, l = -1 / 0, y = -1 / 0;
  for (const [b, v] of [[e, n], [e + r, n], [e + r, n + s], [e, n + s]]) {
    const _ = b - o, O = v - a, $ = o + _ * d - O * f, p = a + _ * f + O * d;
    c = Math.min(c, $), u = Math.min(u, p), l = Math.max(l, $), y = Math.max(y, p);
  }
  const g = (b) => Math.round(b * 1e6) / 1e6;
  return { minX: g(c), minY: g(u), maxX: g(l), maxY: g(y) };
}
function uu(t, e) {
  if (e.length < 2) return [];
  const n = e.map(vi), r = Math.min(...n.map((d) => d.minX)), s = Math.max(...n.map((d) => d.maxX)), i = Math.min(...n.map((d) => d.minY)), o = Math.max(...n.map((d) => d.maxY)), a = (r + s) / 2, h = (i + o) / 2;
  return e.map((d, f) => {
    const c = n[f];
    let { x: u, y: l } = d;
    return t === "left" ? u += r - c.minX : t === "right" ? u += s - c.maxX : t === "centerH" ? u += a - (c.minX + c.maxX) / 2 : t === "top" ? l += i - c.minY : t === "bottom" ? l += o - c.maxY : t === "middle" && (l += h - (c.minY + c.maxY) / 2), { id: d.id, x: u, y: l };
  });
}
function lu(t, e) {
  if (e.length < 3) return [];
  const n = e.map((u, l) => ({ box: u, index: l, b: vi(u) })), r = t === "horizontal", s = (u) => r ? u.b.minX : u.b.minY, i = (u) => r ? u.b.maxX - u.b.minX : u.b.maxY - u.b.minY, o = [...n].sort((u, l) => s(u) - s(l) || u.index - l.index), a = s(o[0]), d = (o.reduce((u, l) => Math.max(u, s(l) + i(l)), -1 / 0) - a - o.reduce((u, l) => u + i(l), 0)) / (o.length - 1), f = /* @__PURE__ */ new Map();
  let c = a;
  for (const u of o) {
    const l = c - s(u);
    f.set(u.index, {
      id: u.box.id,
      x: r ? u.box.x + l : u.box.x,
      y: r ? u.box.y : u.box.y + l
    }), c += i(u) + d;
  }
  return n.map((u) => f.get(u.index));
}
function on(t, e, n) {
  const r = Math.min(t.x + t.width + n - e.x, e.x + e.width + n - t.x), s = Math.min(t.y + t.height + n - e.y, e.y + e.height + n - t.y);
  return r > 0 && s > 0 ? { x: r, y: s } : null;
}
const du = 4e6;
function fu(t, e, { gap: n = 20 } = {}) {
  const r = t.map((f) => ({ ...f })), s = e.map((f) => ({ ...f })), i = (f, c, u, l, y) => {
    const g = f.x + f.width / 2 - (c.x + c.width / 2), b = f.y + f.height / 2 - (c.y + c.height / 2);
    u.y <= u.x ? f.y += (b > 0 || b === 0 && y > 0 ? 1 : -1) * u.y * l : f.x += (g > 0 || g === 0 && y > 0 ? 1 : -1) * u.x * l;
  }, o = Math.max(1, r.length * (s.length + r.length / 2)), a = Math.max(1, Math.min(1e3, Math.floor(du / o)));
  let h = !1;
  for (let f = 0; f < a; f += 1) {
    let c = !1;
    for (let u = 0; u < r.length; u += 1) {
      for (const l of s) {
        const y = on(r[u], l, n);
        y && (i(r[u], l, y, 1, 1), c = !0);
      }
      for (let l = u + 1; l < r.length; l += 1) {
        const y = on(r[u], r[l], n);
        y && (i(r[u], r[l], y, 0.5, -1), i(r[l], r[u], y, 0.5, 1), c = !0);
      }
    }
    if (!c) {
      h = !0;
      break;
    }
  }
  const d = (f) => Math.round(f * 100) / 100;
  for (const f of r)
    f.x = d(f.x), f.y = d(f.y);
  return h || pu(r, s, n), r.map(({ id: f, x: c, y: u }) => ({ id: f, x: c, y: u }));
}
function pu(t, e, n) {
  const r = [...e], s = [];
  for (const l of t)
    r.some((y) => on(l, y, n)) ? s.push(l) : r.push(l);
  if (!s.length) return;
  const i = Math.min(...t.map((l) => l.x)), o = r.length ? Math.max(...r.map((l) => l.y + l.height)) + n : Math.min(...t.map((l) => l.y)), a = r.length ? Math.max(...r.map((l) => l.x + l.width)) : i, h = s.reduce((l, y) => l + (y.width + n) * (y.height + n), 0), d = Math.max(a - i, Math.sqrt(h) * 1.5, ...s.map((l) => l.width));
  let f = i, c = o, u = 0;
  for (const l of s)
    f > i && f + l.width > i + d && (f = i, c += u + n, u = 0), l.x = f, l.y = c, f += l.width + n, u = Math.max(u, l.height);
}
function mu(t, e, { gap: n = 48, obstacles: r = [] } = {}) {
  if (!t.length) return [];
  const s = new Map(t.map((p) => [p.id, p])), i = new Map(t.map((p) => [p.id, []])), o = new Map(t.map((p) => [p.id, 0]));
  for (const [p, m] of e)
    !s.has(p) || !s.has(m) || p === m || (i.get(p).push(m), o.set(m, o.get(m) + 1));
  const a = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), d = [], f = (p) => {
    d.push(p), h.set(p, 0), a.set(p, []);
    const m = [p];
    for (; m.length; ) {
      const w = m.shift();
      for (const x of i.get(w))
        h.has(x) || (h.set(x, h.get(w) + 1), a.set(x, []), a.get(w).push(x), m.push(x));
    }
  };
  for (const p of t) o.get(p.id) === 0 && !h.has(p.id) && f(p.id);
  for (const p of t) h.has(p.id) || f(p.id);
  const c = [];
  for (const p of t) {
    const m = h.get(p.id);
    c[m] = Math.max(c[m] ?? 0, p.height);
  }
  const u = Math.min(...t.map((p) => p.x)), l = Math.min(...t.map((p) => p.y)), y = [];
  c.forEach((p, m) => {
    y[m] = m === 0 ? l : y[m - 1] + c[m - 1] + n;
  });
  const g = /* @__PURE__ */ new Map(), b = (p) => {
    const m = a.get(p), w = m.reduce((k, I) => k + b(I), 0) + n * Math.max(0, m.length - 1), x = Math.max(s.get(p).width, w);
    return g.set(p, x), x;
  }, v = /* @__PURE__ */ new Map(), _ = (p, m) => {
    const w = s.get(p), x = a.get(p), k = g.get(p), I = y[h.get(p)];
    if (!x.length) {
      v.set(p, { id: p, x: m + (k - w.width) / 2, y: I });
      return;
    }
    const A = x.reduce((C, W) => C + g.get(W), 0) + n * (x.length - 1);
    let E = m + (k - A) / 2;
    for (const C of x)
      _(C, E), E += g.get(C) + n;
    const z = v.get(x[0]), P = v.get(x[x.length - 1]), R = (z.x + s.get(x[0]).width / 2 + P.x + s.get(x[x.length - 1]).width / 2) / 2, T = Math.min(Math.max(R - w.width / 2, m), m + k - w.width);
    v.set(p, { id: p, x: T, y: I });
  };
  let O = u;
  for (const p of d) {
    const m = b(p);
    _(p, O), O += m + n;
  }
  const $ = t.map((p) => v.get(p.id));
  return gu(t, $, r, n);
}
function gu(t, e, n, r) {
  if (!n.length) return e;
  let s = 0;
  for (let i = 0; i <= n.length; i += 1) {
    let o = 0;
    if (e.forEach((a, h) => {
      const d = { ...t[h], x: a.x, y: a.y + s };
      for (const f of n)
        on(d, f, r) && (o = Math.max(o, f.y + f.height + r - d.y));
    }), !o) break;
    s += o;
  }
  return s ? e.map((i) => ({ ...i, y: i.y + s })) : e;
}
function yu() {
  const t = "abcdefghijklmnopqrstuvwxyz0123456789";
  let e = "";
  for (let n = 0; n < 12; n += 1) e += t[Math.floor(Math.random() * t.length)];
  return e;
}
function bu(t) {
  const e = (i) => {
    const o = (parseInt(i, 16) || 0) / 255;
    return o <= 0.03928 ? o / 12.92 : Math.pow((o + 0.055) / 1.055, 2.4);
  }, n = (i) => 0.2126 * e(i.substr(1, 2)) + 0.7152 * e(i.substr(3, 2)) + 0.0722 * e(i.substr(-2)), r = (i, o) => {
    const [a, h] = [n(i), n(o)];
    return (Math.max(a, h) + 0.05) / (Math.min(a, h) + 0.05);
  }, s = /^#[0-9a-f]{6}$/i.test(t) ? t : "#7aa2c8";
  return r(s, "#ffffff") > r(s, "#000000") ? "#ffffff" : "#000000";
}
function wu(t, e, n) {
  return t.x < e.x + e.width + n && t.x + t.width + n > e.x && t.y < e.y + e.height + n && t.y + t.height + n > e.y;
}
function xu(t, e, n, r, s, i) {
  let o = t;
  for (let a = 0; a <= e.length; a += 1) {
    const h = e.filter((c) => o.some((u) => wu({ ...u, width: n, height: r }, c, i)));
    if (!h.length) return o;
    let d = 0, f = 0;
    s === "left" ? d = Math.min(...h.map((c) => c.x - i)) - Math.max(...o.map((c) => c.x + n)) : s === "above" ? f = Math.min(...h.map((c) => c.y - i)) - Math.max(...o.map((c) => c.y + r)) : s === "below" || s === "center" ? f = Math.max(...h.map((c) => c.y + c.height + i)) - Math.min(...o.map((c) => c.y)) : d = Math.max(...h.map((c) => c.x + c.width + i)) - Math.min(...o.map((c) => c.x)), o = o.map((c) => ({ x: c.x + d, y: c.y + f }));
  }
  return o;
}
function _i(t, e) {
  if (e) {
    const n = t.nodes.find((s) => M(s) === e);
    if (n) return n;
    const r = t.nodes.filter((s) => `${s.options.text ?? ""}`.trim().toLowerCase() === e.trim().toLowerCase());
    if (r.length === 1) return r[0];
  }
  return [...t.nodes].sort((n, r) => mt(r).x + mt(r).width - (mt(n).x + mt(n).width))[0];
}
function Qn(t, e) {
  const n = e === "grid" ? Math.ceil(Math.sqrt(t)) : t;
  return Array.from({ length: t }, (r, s) => ({
    row: e === "column" ? s : e === "grid" ? Math.floor(s / n) : 0,
    column: e === "column" ? 0 : e === "grid" ? s % n : s
  }));
}
function vu(t, e, n, r) {
  const s = e.count, i = e.placement || {}, o = i.gap ?? (i.connect ? hh : 48);
  if (e.x !== void 0 && e.y !== void 0) {
    const u = i.arrangement || "row";
    return { points: Qn(s, u).map(({ row: y, column: g }) => ({
      x: e.x + g * (n + o),
      y: e.y + y * (r + o)
    })), arrangement: u, gap: o };
  }
  const a = _i(t, i.relativeTo), h = a ? mt(a) : { x: 0, y: 0, width: 160, height: 100 }, d = i.direction || "right", f = i.arrangement || (["left", "right"].includes(d) ? "column" : "row"), c = Qn(s, f).map(({ row: u, column: l }) => {
    let y = h.x + l * (n + o), g = h.y + u * (r + o);
    return d === "right" && (y += h.width + o), d === "left" && (y -= n + o), d === "below" && (g += h.height + o), d === "above" && (g -= r + o), { x: y, y: g };
  });
  return { points: xu(c, t.nodes.map(mt), n, r, d, o), arrangement: f, gap: o };
}
function _u(t, e) {
  if (!t) return { childId: `${Ee}${e()}` };
  const n = t.match(/->(__free_.+)$/);
  return { id: t, childId: n ? n[1] : `${Ee}${t.replace(/[^A-Za-z0-9_-]/g, "_")}` };
}
function An(t, e) {
  if (!t.has(e)) return e;
  let n = 2;
  for (; t.has(`${e}~${n}`); ) n += 1;
  return `${e}~${n}`;
}
const En = (t, e) => JSON.stringify([t, e]);
function xe(t, e, n) {
  return new Q(
    "id_taken",
    409,
    `${t} names ${e} ids already in use: ${n.join(", ")}. Choose new ids, or name the existing ${e}s in a later operation.`,
    { ids: n }
  );
}
const Kr = (t, e) => JSON.stringify(t) === JSON.stringify(e), ku = ["id", "name", "text", "xPos", "yPos", "x", "y", "isLocked"], Nn = (t) => JSON.parse(JSON.stringify(t)), Ge = 1e6, Zr = {
  "align-left": "left",
  "align-center": "centerH",
  "align-right": "right",
  "align-top": "top",
  "align-middle": "middle",
  "align-bottom": "bottom"
}, se = (t) => ({ id: M(t), ...mt(t), rotationAngle: ft(t, "rotationAngle") });
function Vu(t, e, n = {}) {
  const r = pn(n), s = mn(n), i = n.idFactory || yu, o = yn(t), a = Qh(e, {
    ...n,
    existingNodeIds: o.nodes.map(M),
    existingConnectionIds: Pt(o).map(({ association: u }) => u.id)
  });
  if (!a.valid)
    throw new Q("invalid_operation_plan", 400, a.errors.join(" "), { errors: a.errors });
  const h = JSON.stringify(o), d = o.nodes.length, f = [], c = {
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
  if (e.operations.forEach((u, l) => {
    const y = l + 1, g = `Operation ${y}`, b = { operation: y, kind: u.kind, matched: [], changed: [] };
    c.operations.push(b);
    const v = () => c.warnings.push(`${g} matched no notes.`), _ = (p) => {
      c.skipped.push({ operation: y, id: M(p), reason: "locked" });
    }, O = (p) => {
      const m = o.nodes.length + p;
      if (p > 0 && m > s.notesPerSlate && m > d)
        throw new Q(
          "note_limit",
          422,
          `${g} would leave ${m} notes; a slate can hold at most ${s.notesPerSlate} notes.`,
          { limit: s.notesPerSlate, operation: y }
        );
    }, $ = (p, m) => {
      if (m > 0 && p > s.connectorsPerSlate)
        throw new Q(
          "connector_limit",
          422,
          `${g} would leave ${p} connectors; a slate can hold at most ${s.connectorsPerSlate} connectors.`,
          { limit: s.connectorsPerSlate, operation: y }
        );
    };
    switch (u.kind) {
      case "add_nodes": {
        if (u.ink !== void 0) {
          const tt = gi(u.ink);
          if (!tt.ok) throw new Q("invalid_operation_plan", 400, `${g} ink ${tt.message}`, { operation: y });
          const ye = new Set(o.nodes.map(M)), bt = u.ids?.[0] || i();
          if (b.matched.push(bt), ye.has(bt)) {
            if (!n.replay) throw xe(g, "note", [bt]);
          } else {
            O(1);
            const rt = yi(tt.ink), ee = { ...rt.options, id: bt, name: bt };
            F.x.store(ee, rt.x, r), F.y.store(ee, rt.y, r), o.nodes.push({ options: ee, relationships: { associations: [] } }), b.changed.push(bt), c.created.push(bt);
          }
          f.push({ ...u, ids: [bt] });
          return;
        }
        const p = u.preset ? Ai[u.preset] : void 0, m = u.placement?.connect === !0, w = m ? o.nodes.find((tt) => M(tt) === u.placement.relativeTo) : void 0;
        if (m && !w)
          throw new Q("no_match", 409, `${g} placement.relativeTo names no note on the slate to connect from.`, { operation: y });
        if (w && w.options.isLocked === !0) {
          _(w);
          return;
        }
        const x = u.shape ?? p?.shape, k = w ? mt(w) : void 0, I = typeof x == "string" && x.toLowerCase() === "triangle", A = x && typeof x == "object" ? ki(x) : 0, E = u.media !== void 0 ? fi(u.media) : null;
        if (E && !E.ok) throw new Q("invalid_operation_plan", 400, `${g} media ${E.message}`, { operation: y });
        const z = u.photo !== void 0 ? pi(u.photo) : null;
        if (z && !z.ok) throw new Q("invalid_operation_plan", 400, `${g} photo ${z.message}`, { operation: y });
        const P = E ? Th : z?.ok ? Bh(z.photo.width, z.photo.height) : void 0, R = u.width ?? P?.width ?? p?.width ?? k?.width ?? (I ? 150 : A ? Math.round(A >= 1 ? 180 : 180 * A) : 180), T = u.height ?? P?.height ?? p?.height ?? k?.height ?? (I ? 130 : A ? Math.round(A >= 1 ? 180 / A : 180) : 110), C = w ?? _i(o, u.placement?.relativeTo), W = u.style?.backgroundColor || p?.style?.backgroundColor || C?.options.backgroundColor || "#7aa2c8", { points: H, arrangement: yt, gap: kt } = vu(o, u, R, T), nt = new Set(Pt(o).map(({ association: tt }) => tt.id)), zt = new Set(o.nodes.map(M)), ct = (u.ids || []).filter((tt) => zt.has(tt));
        if (ct.length && !n.replay) throw xe(g, "note", ct);
        const ge = H.map((tt, ye) => u.ids?.[ye] || i());
        O(ge.filter((tt) => !zt.has(tt)).length), w && $(nt.size + ge.filter((tt) => !zt.has(tt)).length, ge.length), H.forEach(({ x: tt, y: ye }, bt) => {
          const rt = ge[bt];
          if (b.matched.push(rt), zt.has(rt)) return;
          const ee = u.text ? u.count > 1 ? u.text.replace(/\{n\}/g, `${bt + 1}`) : u.text : "", Fe = w ? Nn(w.options) : void 0;
          if (Fe) for (const Nt of ku) delete Fe[Nt];
          const Et = Fe ? { ...Fe, id: rt, name: rt, text: ee, width: R, height: T } : {
            id: rt,
            name: rt,
            text: ee,
            defaultShaped: !0,
            width: R,
            height: T,
            backgroundColor: W,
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
          x && F.shape.store(Et, x, r), F.x.store(Et, tt, r), F.y.store(Et, ye, r), w || F.foregroundColor.store(Et, bu(W), r);
          for (const [Nt, bn] of Object.entries(p?.style || {})) F[Nt].store(Et, bn, r);
          for (const [Nt, bn] of Object.entries(u.style || {})) F[Nt].store(Et, bn, r);
          if (E?.ok && Rh(Et, E.media), z?.ok && Fh(Et, z.photo), o.nodes.push({ options: Et, relationships: { associations: [] } }), b.changed.push(rt), c.created.push(rt), w) {
            const Nt = An(nt, ke(M(w), rt));
            nt.add(Nt), w.relationships.associations.push({ id: Nt, parentId: M(w), childId: rt, ...Mn }), c.connected.push(Nt);
          }
        });
        const { placement: Bu, ...Ii } = u;
        f.push({
          ...Ii,
          ids: ge,
          x: H[0].x,
          y: H[0].y,
          placement: { arrangement: yt, gap: kt, ...w ? { relativeTo: M(w), connect: !0 } : {} }
        });
        return;
      }
      case "update_nodes": {
        const p = St(o, u.target, `${g} target`);
        b.matched = p.map(M), p.length || v();
        const m = [];
        for (const w of p) {
          if (w.options.isLocked === !0 && u.changes.locked !== !1) {
            _(w);
            continue;
          }
          const x = JSON.stringify(w.options);
          for (const [k, I] of Object.entries(u.changes))
            Be[k] || F[k].store(w.options, I, r);
          Su(w.options, u.changes), m.push(M(w)), JSON.stringify(w.options) !== x && b.changed.push(M(w));
        }
        if (u.changes.order && m.length) {
          const w = new Set(m), x = o.nodes.map(M), k = o.nodes.filter((A) => w.has(M(A))), I = o.nodes.filter((A) => !w.has(M(A)));
          o.nodes = u.changes.order === "front" ? [...I, ...k] : [...k, ...I], o.nodes.forEach((A, E) => {
            const z = M(A);
            w.has(z) && x[E] !== z && !b.changed.includes(z) && b.changed.push(z);
          });
        }
        c.updated.push(...m), m.length && f.push({ kind: "update_nodes", target: { ids: m }, changes: u.changes });
        return;
      }
      case "delete_nodes": {
        const p = St(o, u.target, `${g} target`);
        if (b.matched = p.map(M), p.length || v(), !u.target.ids && o.nodes.length > 1 && p.length === o.nodes.length && !wi.test(n.userMessage || ""))
          throw new Q("invalid_operation_plan", 400, `${g} cannot delete every note without an explicit request.`);
        const w = /* @__PURE__ */ new Set();
        for (const x of p)
          x.options.isLocked === !0 ? _(x) : w.add(M(x));
        o.nodes = o.nodes.filter((x) => !w.has(M(x)));
        for (const x of o.nodes)
          x.relationships.associations = x.relationships.associations.filter(
            (k) => !w.has(k.parentId) && !w.has(k.childId)
          );
        b.changed = [...w], c.deleted.push(...w), w.size && f.push({ kind: "delete_nodes", target: { ids: [...w] } });
        return;
      }
      case "tidy_ink": {
        const p = St(o, u.target, `${g} target`).filter((k) => Er(k.options));
        b.matched = p.map(M), p.length || v();
        const m = new Set(o.nodes.map(M)), w = [], x = [];
        for (const k of p) {
          if (k.options.isLocked === !0) {
            _(k);
            continue;
          }
          const I = Zh(k.options);
          if (!I) continue;
          const A = M(k), E = u.ids?.[x.length] || i();
          if (m.has(E)) throw xe(g, "note", [E]);
          m.add(E);
          const z = o.nodes.indexOf(k), P = { ...I, id: E, name: E };
          F.x.store(P, I.x, r), F.y.store(P, I.y, r), o.nodes[z] = { options: P, relationships: k.relationships };
          for (const R of o.nodes)
            for (const T of R.relationships.associations)
              T.parentId === A && (T.parentId = E), T.childId === A && (T.childId = E);
          w.push(A), x.push(E);
        }
        b.changed = x, c.deleted.push(...w), c.created.push(...x), p.length && !x.length && c.warnings.push(`${g} found no stroke that looks like a shape or a straight line.`), x.length && f.push({ kind: "tidy_ink", target: { ids: w }, ids: x });
        return;
      }
      case "duplicate_nodes": {
        const p = St(o, u.target, `${g} target`);
        b.matched = p.map(M), p.length || v();
        const m = u.offset ?? uh, w = new Set(o.nodes.map(M)), x = (u.ids || []).filter((P) => w.has(P));
        if (x.length && !n.replay) throw xe(g, "note", x);
        const k = p.map((P, R) => u.ids?.[R] || i());
        O(k.filter((P) => !w.has(P)).length);
        for (const P of p) {
          const R = ft(P, "x") + m.x, T = ft(P, "y") + m.y;
          if (Math.abs(R) > Ge || Math.abs(T) > Ge)
            throw new Q(
              "invalid_operation_plan",
              400,
              `${g} would put the copy of ${M(P)} at ${R}, ${T}; a note's position must be from -${Ge} to ${Ge}.`
            );
        }
        const I = new Map(p.map((P, R) => [M(P), k[R]])), A = /* @__PURE__ */ new Map();
        p.forEach((P, R) => {
          const T = k[R];
          if (w.has(T)) return;
          const C = { options: { ...Nn(P.options), id: T, name: T }, relationships: { associations: [] } };
          F.x.store(C.options, ft(P, "x") + m.x, r), F.y.store(C.options, ft(P, "y") + m.y, r), o.nodes.push(C), A.set(T, C), b.changed.push(T), c.created.push(T);
        });
        const E = new Set(Pt(o).map(({ association: P }) => P.id));
        let z = 0;
        for (const P of p) {
          const R = A.get(I.get(M(P)));
          if (R)
            for (const T of P.relationships.associations) {
              const C = I.get(T.childId);
              if (!C || qt(T)) continue;
              const W = An(E, ke(M(R), C));
              E.add(W), R.relationships.associations.push({ ...Nn(T), id: W, parentId: M(R), childId: C }), c.connected.push(W), z += 1;
            }
        }
        $(E.size, z), p.length && f.push({ kind: "duplicate_nodes", target: { ids: p.map(M) }, ids: k, offset: { ...m } });
        return;
      }
      case "connect_nodes": {
        const p = St(o, u.from, `${g} from`), m = u.to?.point, w = m ? [] : St(o, u.to, `${g} to`);
        (!p.length || !m && !w.length) && v();
        const x = p.length * (m ? 1 : w.length);
        if (x > s.connectorsPerOperation)
          throw new Q(
            "connector_limit",
            422,
            `${g} would join ${x} pairs of notes; one operation may join at most ${s.connectorsPerOperation}.`,
            { limit: s.connectorsPerOperation }
          );
        const k = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Map();
        for (const { association: R } of Pt(o)) {
          k.add(R.id);
          const T = En(R.parentId, R.childId);
          I.has(T) || I.set(T, R.id);
        }
        const A = [], E = [], z = [];
        let P = 0;
        for (const R of p) {
          const T = M(R), C = m ? [null] : w.filter((W) => M(W) !== T);
          if (R.options.isLocked === !0) {
            C.length && _(R), P += C.length;
            continue;
          }
          C.length && z.push(T);
          for (const W of C) {
            const H = u.ids?.[P];
            if (P += 1, !W) {
              const zt = _u(H, i), ct = zt.id ?? ke(T, zt.childId);
              if (k.has(ct)) {
                n.replay || A.push(ct), E.push(ct), b.matched.push(ct);
                continue;
              }
              R.relationships.associations.push({ id: ct, parentId: T, childId: zt.childId, targetPoint: { ...m }, ...Mn, ...u.style || {} }), k.add(ct), E.push(ct), b.matched.push(ct), b.changed.push(ct), c.connected.push(ct);
              continue;
            }
            const yt = M(W), kt = I.get(En(T, yt));
            if (kt) {
              E.push(kt), b.matched.push(kt);
              continue;
            }
            if (H && k.has(H)) {
              n.replay || A.push(H), E.push(H), b.matched.push(H);
              continue;
            }
            const nt = H || An(k, ke(T, yt));
            R.relationships.associations.push({ id: nt, parentId: T, childId: yt, ...Mn, ...u.style || {} }), k.add(nt), I.set(En(T, yt), nt), E.push(nt), b.matched.push(nt), b.changed.push(nt), c.connected.push(nt);
          }
        }
        if (A.length) throw xe(g, "connector", A);
        if (k.size > s.connectorsPerSlate && b.changed.length)
          throw new Q(
            "connector_limit",
            422,
            `A slate can hold at most ${s.connectorsPerSlate} connectors; this plan would leave ${k.size}.`,
            { limit: s.connectorsPerSlate }
          );
        b.changed.length && f.push({
          kind: "connect_nodes",
          from: { ids: z },
          to: m ? { point: { ...m } } : { ids: w.map(M) },
          ids: E,
          ...u.style ? { style: u.style } : {}
        });
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        let p;
        if (u.connectionIds) {
          const m = new Set(u.connectionIds);
          p = Pt(o).filter(({ association: w }) => m.has(w.id));
        } else {
          const m = new Set(St(o, u.from, `${g} from`).map(M)), w = new Set(St(o, u.to, `${g} to`).map(M));
          p = Pt(o).filter(
            ({ association: x }) => m.has(x.parentId) && w.has(x.childId) || w.has(x.parentId) && m.has(x.childId)
          );
        }
        if (b.matched = p.map(({ association: m }) => m.id), p.length || c.warnings.push(`${g} matched no connectors.`), u.kind === "disconnect_nodes") {
          for (const { node: m, association: w } of p)
            m.relationships.associations = m.relationships.associations.filter((x) => x !== w);
          b.changed = [...b.matched], c.disconnected.push(...b.matched), p.length && f.push({ kind: "disconnect_nodes", connectionIds: b.matched });
          return;
        }
        for (const { node: m, association: w } of p) {
          const x = JSON.stringify([M(m), w]), k = Object.entries(u.changes).filter(([A]) => !$r.includes(A));
          for (const [A, E] of k) w[Ft[A].field || A] = E;
          const I = cu(o, m, w, u.changes, g, i);
          JSON.stringify([M(I), w]) !== x && b.changed.push(w.id);
        }
        c.connectionsUpdated.push(...b.matched), p.length && f.push({ kind: "update_connections", connectionIds: b.matched, changes: u.changes });
        return;
      }
      case "arrange_nodes": {
        const p = St(o, u.target, `${g} target`);
        b.matched = p.map(M), p.length || v();
        const m = p.filter((T) => T.options.isLocked !== !0 ? !0 : (_(T), !1));
        if (!m.length) return;
        const w = u.layout;
        let x;
        if (Zr[w]) x = uu(Zr[w], m.map(se));
        else if (w === "distribute-horizontal" || w === "distribute-vertical")
          x = lu(w === "distribute-horizontal" ? "horizontal" : "vertical", m.map(se));
        else if (w === "tidy") {
          const T = new Set(m.map(M)), C = o.nodes.filter((W) => !T.has(M(W))).map(se);
          x = fu(m.map(se), C, { gap: u.gap ?? 20 });
        } else if (w === "tree") {
          const T = Pt(o).filter(({ association: H }) => !qt(H)).map(({ association: H }) => [H.parentId, H.childId]), C = new Set(m.map(M)), W = o.nodes.filter((H) => !C.has(M(H))).map(se);
          x = mu(m.map(se), T, { gap: u.gap ?? 48, obstacles: W });
        }
        if (x) {
          const T = new Map(m.map((C) => [M(C), C]));
          for (const C of x) {
            const W = T.get(C.id), H = [ft(W, "x"), ft(W, "y")];
            F.x.store(W.options, C.x, r), F.y.store(W.options, C.y, r), Kr(H, [C.x, C.y]) || b.changed.push(C.id);
          }
          c.updated.push(...m.map(M)), f.push({ kind: "arrange_nodes", target: { ids: m.map(M) }, layout: u.layout, ...u.gap !== void 0 ? { gap: u.gap } : {} });
          return;
        }
        const k = m.map(mt), I = u.gap ?? 48, A = Math.min(...k.map((T) => T.x)), E = Math.min(...k.map((T) => T.y)), z = Math.max(...k.map((T) => T.width), 120), P = Math.max(...k.map((T) => T.height), 80), R = Qn(m.length, u.layout === "circle" ? "row" : u.layout);
        m.forEach((T, C) => {
          const W = [ft(T, "x"), ft(T, "y")];
          let H, yt;
          if (u.layout === "circle") {
            const kt = Math.max(180, m.length * 35), nt = Math.PI * 2 * C / m.length;
            H = A + kt + Math.cos(nt) * kt, yt = E + kt + Math.sin(nt) * kt;
          } else
            H = A + R[C].column * (z + I), yt = E + R[C].row * (P + I);
          F.x.store(T.options, H, r), F.y.store(T.options, yt, r), Kr(W, [H, yt]) || b.changed.push(M(T));
        }), c.updated.push(...m.map(M)), f.push({ kind: "arrange_nodes", target: { ids: m.map(M) }, layout: u.layout, ...u.gap !== void 0 ? { gap: I } : {} });
        return;
      }
      case "update_slate": {
        const p = u.changes, m = JSON.stringify(o);
        for (const [w, x] of Object.entries(ue))
          p[w] !== void 0 && x.store(o, p[w]);
        JSON.stringify(o) !== m && b.changed.push("slate"), f.push({ kind: "update_slate", changes: p });
        return;
      }
    }
  }), n.requireMatches && c.warnings.length) {
    const u = c.warnings[0];
    throw new Q("no_match", 409, u, { operation: Number(u.match(/^Operation (\d+)/)?.[1]) });
  }
  return c.unchanged = JSON.stringify(o) === h, { slate: o, materializedPlan: { message: e.message.trim(), operations: f }, report: c };
}
function Su(t, e) {
  const n = e.shape;
  if (!n || typeof n != "object" || t.shape !== "custom" || e.width !== void 0 && e.height !== void 0) return;
  const r = ki(n);
  if (!r) return;
  const s = (i) => Math.round(Math.min(5e3, Math.max(20, i)));
  e.height !== void 0 ? t.width = s(Number(t.height) * r) : t.height = s(Number(t.width || 180) / r);
}
function ki(t) {
  const e = tr(t);
  return e.ok && e.shape.aspect > 0 ? Math.min(10, Math.max(0.1, e.shape.aspect)) : 0;
}
const Jr = ["id", ...Object.keys(F), "image", "media", "photo", "ink", "styleRole"], We = Object.freeze({ notes: 100, maxNotes: 500, maxChars: 6e4 }), Ne = (t) => t.options.isComment === !0;
function Si(t, e) {
  const n = t.options, r = (i) => !e || e.includes(i), s = { id: M(t) };
  for (const [i, o] of Object.entries(F)) {
    if (!r(i)) continue;
    const a = o.read(n);
    s[i] = a === void 0 ? null : a;
  }
  return r("image") && (s.image = n.image || null), r("media") && (s.media = zh(n)), r("photo") && (s.photo = Hh(n)), r("ink") && (s.ink = bi(n)), r("styleRole") && (s.styleRole = typeof n.styleRole == "string" ? n.styleRole : null), s;
}
function Oi(t) {
  const e = qt(t), n = { id: t.id, from: t.parentId, to: e ? null : t.childId };
  for (const [s, i] of Object.entries(Ft)) {
    if ($r.includes(s)) continue;
    const o = t[i.field ?? s];
    n[s] = o === void 0 ? null : o;
  }
  e && (n.toPoint = t.targetPoint ?? null);
  const r = hu(t);
  return (r.fromEnd !== "follow" || r.toEnd !== "follow") && Object.assign(n, r), n;
}
const de = (t) => new Q("invalid_selection", 400, t);
function Ou(t) {
  const e = {};
  if (t.ids !== void 0 && (e.ids = t.ids), t.within !== void 0 && (e.within = t.within), t.groupId !== void 0 && (e.groupId = t.groupId), t.q !== void 0)
    e.text = t.q, e.all = !0, t.match !== void 0 && (e.match = t.match);
  else if (t.match !== void 0)
    throw de("match goes with q.");
  if (!Object.keys(e).length) return null;
  const n = Vt(e, "selection").map(
    (r) => r.replace("selection.text", "q").replace(/selection\./g, "").replace("by text", "by q")
  );
  if (n.length) throw de(n.join(" "));
  return e;
}
const $u = (t) => btoa(encodeURIComponent(JSON.stringify(t))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
function Mu(t) {
  try {
    const { after: e, at: n } = JSON.parse(decodeURIComponent(atob(t.replace(/-/g, "+").replace(/_/g, "/"))));
    if (typeof e == "string" && e && Number.isSafeInteger(n) && n >= 0) return { after: e, at: n };
  } catch {
  }
  throw de("cursor is not one this slate gave. Read again from the first page.");
}
function Iu(t, { after: e, at: n }) {
  let r = -1;
  if (t.forEach((s, i) => {
    M(s) === e && (r < 0 || Math.abs(i - n) < Math.abs(r - n)) && (r = i);
  }), r < 0) throw de("The note this cursor continues from is gone. Read again from the first page.");
  return r + 1;
}
function Tu(t) {
  if (!t.length) return null;
  const e = t.map(mt), n = Math.min(...e.map((o) => o.x)), r = Math.min(...e.map((o) => o.y)), s = Math.max(...e.map((o) => o.x + o.width)), i = Math.max(...e.map((o) => o.y + o.height));
  return { x: n, y: r, width: s - n, height: i - r };
}
function Ku(t, e = {}) {
  const n = yn(t), r = n.nodes.filter((v) => !Ne(v)), s = e.fields;
  if (s !== void 0) {
    const v = s.filter((_) => !Jr.includes(_));
    if (v.length) throw de(`Unknown note field: ${v.join(", ")}. Choose from ${Jr.join(", ")}.`);
  }
  const i = e.limit ?? We.notes;
  if (!Number.isInteger(i) || i < 1 || i > We.maxNotes)
    throw de(`limit must be a whole number from 1 to ${We.maxNotes}.`);
  const o = e.maxChars ?? We.maxChars, a = Ou(e), h = a ? St({ ...n, nodes: r }, a, "selection") : r;
  let d = 0;
  e.cursor !== void 0 && (d = Iu(h, Mu(e.cursor)));
  const f = new Set(n.nodes.filter(Ne).map(M)), c = /* @__PURE__ */ new Map();
  for (const { association: v } of Pt(n)) {
    if (f.has(v.parentId) || f.has(v.childId)) continue;
    const _ = c.get(v.parentId) ?? [];
    _.push(v), c.set(v.parentId, _);
  }
  const u = [], l = [];
  let y = 0, g = d;
  for (; g < h.length && u.length < i; g += 1) {
    const v = h[g], _ = Si(v, s), O = (c.get(M(v)) ?? []).map(Oi), $ = JSON.stringify(_).length + JSON.stringify(O).length;
    if (u.length && y + $ > o) break;
    y += $, u.push(_), l.push(...O);
  }
  const b = u[u.length - 1];
  return {
    name: n.options.name || "",
    description: n.options.description || "",
    background: Oh(n.options.containerStyle),
    style: n.options.style && typeof n.options.style == "object" ? n.options.style : null,
    bounds: Tu(r),
    nodeCount: h.length,
    nodes: u,
    connections: l,
    nextCursor: g < h.length && b ? $u({ after: b.id, at: g - 1 }) : null
  };
}
const Au = [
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
function Zu(t) {
  const e = yn(t), n = new Set(e.nodes.filter(Ne).map(M)), r = {};
  for (const i of Au) e.options[i] !== void 0 && (r[i] = e.options[i]);
  const s = e.nodes.filter((i) => !n.has(M(i))).map((i) => ({
    options: i.options,
    relationships: {
      ...i.relationships,
      associations: i.relationships.associations.filter((o) => !n.has(o.childId))
    }
  }));
  return { options: r, nodes: s, shareId: `${t?.shareId ?? e.options.shareId ?? ""}` };
}
const Eu = ["text", "shape", "x", "y", "width", "height", "rotationAngle", "locked", "templateCategory", "hiddenControls"], Nu = [
  "lineColor",
  "lineWidth",
  "lineOpacity",
  "lineType",
  "lineCurveType",
  "lineCurviness",
  "showParentArrow",
  "showChildArrow"
];
function Ju(t) {
  const e = yn(t), n = e.nodes.filter((o) => !Ne(o)), r = new Set(e.nodes.filter(Ne).map((o) => o.options.id)), s = n.slice(0, 150).map((o) => {
    const a = Si(o, Eu);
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
      ...Er(o.options) ? { ink: o.options.ink.tool } : {}
    };
  }), i = Pt(e).filter(({ association: o }) => !r.has(o.parentId) && !r.has(o.childId)).slice(0, 250).map(({ association: o }) => {
    const a = Oi(o);
    return {
      id: a.id,
      from: a.from,
      to: a.to,
      ..."toPoint" in a ? { toPoint: a.toPoint } : {},
      // Whether each end follows its note, is pinned to a spot on its edge, or is free.
      ..."fromEnd" in a ? { fromEnd: a.fromEnd, toEnd: a.toEnd } : {},
      label: a.label || "",
      // A key the connector does not store reads as undefined, as it always has in the summary.
      ...Object.fromEntries(Nu.map((h) => [h, a[h] ?? void 0]))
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
const Pu = /^Operation (\d+) (.+)$/s, Cu = {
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
function Qr(t) {
  const e = [...new Set(t)].sort((r, s) => r - s), n = [];
  for (let r = 0; r < e.length; r += 1) {
    let s = r;
    for (; s + 1 < e.length && e[s + 1] === e[s] + 1; ) s += 1;
    n.push(s > r ? `${e[r]}–${e[s]}` : String(e[r])), r = s;
  }
  return n.join(", ");
}
function Qu(t) {
  return String(t ?? "").split(/(?<=\.)\s+(?=[A-Z])/).map((e) => e.trim()).filter(Boolean);
}
function $i(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    const r = String(n ?? "").trim();
    if (!r) continue;
    const s = Pu.exec(r), i = s ? s[2] : r, o = s ? `op:${i}` : `plan:${r}`, a = e.get(o) ?? { problem: i, operations: [], message: "" };
    s && a.operations.push(Number(s[1])), e.set(o, a);
  }
  for (const n of e.values())
    if (!n.operations.length) n.message = n.problem;
    else if (n.operations.length === 1) n.message = `Operation ${n.operations[0]} ${n.problem}`;
    else {
      const [r, ...s] = n.problem.split(" "), i = Cu[r];
      n.message = i ? `Operations ${Qr(n.operations)} ${[i, ...s].join(" ")}` : `Operations ${Qr(n.operations)}: ${n.problem}`;
    }
  return [...e.values()];
}
const ju = (t) => me.filter((e) => fn[e].includes(t));
function Lu(t) {
  const e = /* @__PURE__ */ new Set();
  for (const { problem: n } of $i(t)) {
    if (/^count must be an integer/.test(n)) {
      e.add('add_nodes requires count, a whole number: how many notes it adds. With ids, count is ids.length (count 1 with ids ["a"]).');
      continue;
    }
    const r = /^has an unknown field: ([A-Za-z_]+)\.$/.exec(n);
    if (r) {
      const s = r[1], i = ju(s);
      s === "connectionIds" ? e.add("connect_nodes names its new connectors with ids; connectionIds is only for disconnect_nodes and update_connections.") : i.length ? e.add(`${s} belongs to ${i.join(", ")} only.`) : e.add(`No operation takes ${s}.`);
      continue;
    }
    /^needs both x and y/.test(n) && e.add("add_nodes gives both x and y, or neither (then placement says where the notes go)."), /^has an unsupported kind/.test(n) && e.add(`kind is one of ${me.join(", ")}.`);
  }
  return [...e];
}
function tl(t = {}) {
  const e = pn(t), n = (r, s) => Object.fromEntries(Object.entries(r).map(([i, o]) => [i, { ...vt(s(o)), description: o.description }]));
  return {
    version: 1,
    kinds: Object.fromEntries(me.map((r) => [r, { fields: fn[r].filter((s) => s !== "kind") }])),
    noteKeys: { ...n(F, (r) => r.spec(e)), ...n(Be, (r) => r.spec) },
    noteStyleKeys: [...kr],
    connectorKeys: n(Ft, (r) => r.spec),
    connectorStyleKeys: [...Mr],
    slateKeys: Object.fromEntries(
      Object.entries(ue).map(([r, s]) => [
        r,
        { ...r === "background" ? ai() : r === "style" ? si() : vt(s.spec), description: s.description }
      ])
    ),
    selector: ci(),
    layouts: [...Sr],
    presets: [...Or],
    limits: mn(t),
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
function Ru(t = {}, e = {}) {
  const n = pn(t), r = mn(t), s = (c) => {
    const u = vt(F[c].spec(n));
    return e.modelTool ? Qc(u) : u;
  }, i = (c) => Object.fromEntries(c.map((u) => [u, s(u)])), o = (c) => Object.fromEntries(c.map((u) => [u, { ...s(u), description: F[u].description }])), a = (c) => Object.fromEntries(c.map((u) => [u, vt(Ft[u].spec)])), h = ci(), d = { type: "array", items: { type: "string" } }, f = Mi();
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
        description: zu(r.notesPerAdd),
        items: {
          type: "object",
          additionalProperties: !1,
          required: ["kind"],
          description: `Fields by kind (any other field is refused). ${f}. add_nodes requires count.`,
          properties: {
            kind: { type: "string", enum: [...me], description: "Which operation this is; it decides the fields the operation may carry." },
            count: {
              type: "integer",
              minimum: 1,
              maximum: r.notesPerAdd,
              description: `add_nodes only, and required there: how many notes it adds, 1 to ${r.notesPerAdd}. With ids, count is normally ids.length (never fewer). Other kinds take no count.`
            },
            ...i(["shape", "text", "x", "y", "width", "height"]),
            preset: {
              type: "string",
              enum: [...Or],
              description: "add_nodes: text (no fill or border) or sticky (a sticky note), as the note toolbar makes them. Gives the shape when none is given."
            },
            ids: { ...d, description: "add_nodes and duplicate_nodes: new note ids (1 to 64 letters, digits, _ or -), which later operations in the plan may name. connect_nodes: ids for the new connectors, one per pair. tidy_ink: ids for the notes its strokes become. An id already in use is refused." },
            connectionIds: {
              ...d,
              description: "disconnect_nodes and update_connections only: ids of connectors already on the slate. connect_nodes names its new connectors with ids, never connectionIds."
            },
            gap: { type: "number", minimum: 0, maximum: 2e3 },
            offset: { ...vt({ type: "point" }), description: "duplicate_nodes: how far the copies sit from the notes copied; 20, 20 when left out." },
            placement: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: where to put the notes. With x and y, only arrangement and gap apply. connect: true with relativeTo makes notes that copy that note's look and are joined to it, 75 from its edge, as the canvas's connection handles do.",
              properties: {
                relativeTo: { type: "string" },
                direction: { type: "string", enum: [...Zs] },
                arrangement: { type: "string", enum: [...Js] },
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
                url: { type: "string", maxLength: pt.urlLength, description: "The video's address." },
                title: { type: "string", maxLength: pt.titleLength },
                author: { type: "string", maxLength: pt.authorLength },
                start: { type: "integer", minimum: 1, maximum: pt.startSeconds, description: "Where to start, in seconds." },
                poster: { type: "string", maxLength: pt.urlLength, pattern: "^(https://\\S+|/[^/\\\\\\s]\\S*)$", description: "The poster picture: an https address, or a path on this app (/...)." },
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
                url: { type: "string", maxLength: $t.urlLength, pattern: "^(https://\\S+|/(files|sbimages)/\\S+)$", description: "The stored picture: an https address, or a path in this app's file store (/files/... or /sbimages/...)." },
                width: { type: "number", minimum: 1, maximum: $t.dimension, description: "The picture's width in pixels." },
                height: { type: "number", minimum: 1, maximum: $t.dimension, description: "The picture's height in pixels." },
                alt: { type: "string", maxLength: $t.altLength, description: "What the photo shows, for a screen reader." }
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
                  maxItems: dt.points,
                  items: { type: "array", minItems: 2, maxItems: 3, items: { type: "number" } },
                  description: "[x, y] or [x, y, pressure 0 to 1] in canvas units, in drawing order."
                },
                tool: { type: "string", enum: ["pen", "highlighter"], description: "pen (the default) or highlighter (wide, see-through)." },
                color: { type: "string", pattern: "^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$" },
                size: { type: "number", minimum: dt.minSize, maximum: dt.maxSize, description: "Width in canvas units: 4 for a pen, 18 for a highlighter when left out." }
              }
            } },
            style: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: note keys for the new notes. connect_nodes: connector keys for the new connectors.",
              properties: { ...i(kr), ...a(Mr) }
            },
            target: h,
            from: h,
            to: {
              ...h,
              description: `${h.description} connect_nodes may instead give {point: {x, y}} for a connector with a free end.`,
              properties: { ...h.properties, point: vt({ type: "point" }) }
            },
            layout: {
              type: "string",
              enum: [...Sr],
              description: "arrange_nodes: row, column, grid, circle; align-* and distribute-* as the canvas aligns by what you see; tidy moves notes apart until none overlaps; tree lays connected notes out in layers under their root."
            },
            changes: {
              type: "object",
              additionalProperties: !1,
              minProperties: 1,
              description: `update_nodes: note keys (and order: front or back). update_connections: connector keys. update_slate: ${Object.keys(ue).join(", ")}.`,
              properties: {
                ...o(Object.keys(F)),
                ...Object.fromEntries(Object.entries(Be).map(([c, u]) => [c, vt(u.spec)])),
                ...a(Object.keys(Ft)),
                ...Object.fromEntries(
                  Object.entries(ue).map(([c, u]) => [c, c === "background" ? ai() : c === "style" ? si() : vt(u.spec)])
                )
              }
            }
          }
        }
      }
    }
  };
}
function Mi() {
  return me.map((t) => `${t}: ${fn[t].filter((e) => e !== "kind").join(", ")}`).join("; ");
}
function zu(t = 20) {
  return [
    `The operations, applied in order. Each operation's kind decides which fields it may carry; any other field is refused. Fields by kind: ${Mi()}.`,
    `add_nodes requires count (1 to ${t}): one add_nodes may add several notes (count 3, ids ["a","b","c"]) or one (count 1, ids ["a"]).`,
    "connect_nodes names its new connectors with ids (one per pair); connectionIds is only for disconnect_nodes and update_connections.",
    'Examples: {"kind":"add_nodes","count":1,"ids":["title"],"shape":"rectangle","text":"Title","x":0,"y":0,"width":240,"height":80}; {"kind":"add_nodes","count":2,"ids":["a","b"],"shape":"rectangle","text":"Step","placement":{"relativeTo":"title","direction":"below","arrangement":"row"}}; {"kind":"connect_nodes","from":{"ids":["title"]},"to":{"ids":["a"]},"ids":["title-a"]}; {"kind":"update_nodes","target":{"ids":["a"]},"changes":{"text":"First step"}}.'
  ].join(" ");
}
const el = Object.freeze({
  name: "applySlateOperations",
  description: "Edit the existing slate without starting a new slate, replacing its content, or changing its theme unless the user explicitly asked for that. Always include a natural completion message.",
  parameters: Ru({}, { modelTool: !0 })
});
function nl(t) {
  return `Call applySlateOperations again with a safe, valid plan. ${[...$i(t).map((n) => n.message), ...Lu(t)].join(" ")}`;
}
function rl(t) {
  if (typeof t?.message == "string" && t.message.trim()) return t.message.trim();
  const e = (t?.operations || []).reduce(
    (n, r) => n + (r.kind === "add_nodes" ? r.count || 0 : 1),
    0
  );
  return `Done — I applied ${e} ${e === 1 ? "change" : "changes"} to the slate.`;
}
const Du = /^\s*-?\d+(?:\.\d+)?\s*$/, qu = /^\s*\d+\s*$/, Yu = {
  add_nodes: { count: "integer", x: "number", y: "number", width: "number", height: "number" },
  arrange_nodes: { gap: "number" }
};
function sl(t) {
  if (!U(t) || !Array.isArray(t.operations)) return { plan: t, changes: [] };
  const e = [], n = t.operations.map((r, s) => {
    if (!U(r) || typeof r.kind != "string") return r;
    const i = `Operation ${s + 1}`, o = Yu[r.kind];
    if (!o) return r;
    const a = { ...r };
    for (const [h, d] of Object.entries(o)) {
      const f = a[h];
      typeof f == "string" && (d === "integer" ? qu : Du).test(f) && (a[h] = Number(f), e.push(`${i} ${h} ${JSON.stringify(f)} read as ${a[h]}.`));
    }
    return r.kind === "add_nodes" && a.count === void 0 && Array.isArray(a.ids) && a.ids.length > 0 && a.ids.every((h) => typeof h == "string" && h.length > 0) && (a.count = a.ids.length, e.push(`${i} count read as ${a.count}, one note per id.`)), a;
  });
  return e.length ? { plan: { ...t, operations: n }, changes: e } : { plan: t, changes: e };
}
export {
  th as BORDER_STYLES,
  Ft as CONNECTOR_KEYS,
  Mr as CONNECTOR_STYLE_KEYS,
  dh as DEFAULT_FONTS,
  Au as DOCUMENT_OPTION_KEYS,
  eh as EFFECTS,
  $e as INK_DEFAULTS,
  dt as INK_LIMITS,
  mi as INK_TOOLS,
  Sr as LAYOUTS,
  lh as LIMITS,
  Uu as MEDIA_FRAME_ORIGINS,
  Ih as MEDIA_HOST_NAMES,
  pt as MEDIA_LIMITS,
  Th as MEDIA_NOTE_SIZE,
  hi as MEDIA_PROVIDERS,
  Be as NODE_INTENT_KEYS,
  F as NODE_KEYS,
  kr as NODE_STYLE_KEYS,
  Jr as NOTE_READ_KEYS,
  fn as OPERATION_FIELDS,
  Q as OperationPlanError,
  $t as PHOTO_LIMITS,
  Dh as PHOTO_NOTE_LONG_SIDE,
  Or as PRESETS,
  We as READ_LIMITS,
  ue as SLATE_KEYS,
  me as SLATE_OPERATION_KINDS,
  el as SLATE_OPERATION_TOOL,
  uu as alignPositions,
  Vu as applyPlanToJSON,
  Oh as backgroundOf,
  mn as contractLimits,
  pn as contractLists,
  tl as describeOperations,
  lu as distributePositions,
  $i as groupPlanErrors,
  yi as inkNote,
  Gh as inkOutline,
  Er as isInkNote,
  Xu as isMediaUrl,
  Gu as mediaEmbedUrl,
  Wu as mediaLabel,
  rl as naturalOperationFallback,
  sl as normalizePlan,
  Mi as operationFieldsByKind,
  nl as operationPlanRetryPrompt,
  Qr as operationRanges,
  zu as operationsDescription,
  di as parseMediaUrl,
  Tr as parseStart,
  Bh as photoNoteSize,
  Lu as planErrorHints,
  Qu as planErrorsOf,
  Oi as readConnector,
  bi as readInk,
  gi as readInkValue,
  zh as readMedia,
  fi as readMediaValue,
  Si as readNote,
  Hh as readPhoto,
  pi as readPhotoValue,
  Ku as readSlate,
  Kh as recognizeInk,
  vi as rotatedBounds,
  Ru as slateOperationPlanSchema,
  Vh as storeInk,
  Fh as storePhoto,
  Ju as summarizeSlate,
  Zh as tidyInkOptions,
  fu as tidyPositions,
  Zu as toSlateDocument,
  yn as toStoredSlate,
  mu as treePositions,
  Qh as validatePlan
};
