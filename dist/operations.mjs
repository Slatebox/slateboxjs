import { prepareShape as ur, SHAPE_LIMITS as Sn, storeCustomShape as io } from "./shapes.mjs";
import { N as oo } from "./NoteDefaults-BjVBa8YH.mjs";
var ao = Object.create, nn = Object.defineProperty, co = Object.getOwnPropertyDescriptor, ho = Object.getOwnPropertyNames, lo = Object.getPrototypeOf, uo = Object.prototype.hasOwnProperty, S = (t, e) => () => (e || (t((e = { exports: {} }).exports, e), t = null), e.exports), ye = (t, e) => {
  let n = {};
  for (var r in t)
    nn(n, r, {
      get: t[r],
      enumerable: !0
    });
  return nn(n, Symbol.toStringTag, { value: "Module" }), n;
}, fo = (t, e, n, r) => {
  if (e && typeof e == "object" || typeof e == "function")
    for (var s = ho(e), i = 0, o = s.length, a; i < o; i++)
      a = s[i], !uo.call(t, a) && a !== n && nn(t, a, {
        get: ((h) => e[h]).bind(null, a),
        enumerable: !(r = co(e, a)) || r.enumerable
      });
  return t;
}, po = (t, e, n) => (n = t != null ? ao(lo(t)) : {}, fo(nn(n, "default", {
  value: t,
  enumerable: !0
}), t));
const zn = {}, ks = [];
function N(t, e) {
  if (Array.isArray(t)) {
    for (const n of t) N(n, e);
    return;
  }
  if (typeof t == "object") {
    for (const n in t) N(n, t[n]);
    return;
  }
  Ss(Object.getOwnPropertyNames(e)), zn[t] = Object.assign(zn[t] || {}, e);
}
function ct(t) {
  return zn[t] || {};
}
function mo() {
  return [...new Set(ks)];
}
function Ss(t) {
  ks.push(...t);
}
var Gt = /* @__PURE__ */ S((t, e) => {
  e.exports = function(n) {
    try {
      return !!n();
    } catch {
      return !0;
    }
  };
}), dn = /* @__PURE__ */ S((t, e) => {
  var n = Gt();
  e.exports = !n(function() {
    var r = function() {
    }.bind();
    return typeof r != "function" || r.hasOwnProperty("prototype");
  });
}), ne = /* @__PURE__ */ S((t, e) => {
  var n = dn(), r = Function.prototype, s = r.call, i = n && r.bind.bind(s, s);
  e.exports = n ? i : function(o) {
    return function() {
      return s.apply(o, arguments);
    };
  };
}), $s = /* @__PURE__ */ S((t, e) => {
  var n = ne();
  e.exports = n({}.isPrototypeOf);
}), Et = /* @__PURE__ */ S((t, e) => {
  var n = function(r) {
    return r && r.Math === Math && r;
  };
  e.exports = n(typeof globalThis == "object" && globalThis) || n(typeof window == "object" && window) || n(typeof self == "object" && self) || n(typeof global == "object" && global) || n(typeof t == "object" && t) || /* @__PURE__ */ function() {
    return this;
  }() || Function("return this")();
}), go = /* @__PURE__ */ S((t, e) => {
  var n = dn(), r = Function.prototype, s = r.apply, i = r.call;
  e.exports = typeof Reflect == "object" && Reflect.apply || (n ? i.bind(s) : function() {
    return i.apply(s, arguments);
  });
}), fn = /* @__PURE__ */ S((t, e) => {
  var n = ne(), r = n({}.toString), s = n("".slice);
  e.exports = function(i) {
    return s(r(i), 8, -1);
  };
}), Os = /* @__PURE__ */ S((t, e) => {
  var n = fn(), r = ne();
  e.exports = function(s) {
    if (n(s) === "Function") return r(s);
  };
}), Wt = /* @__PURE__ */ S((t, e) => {
  var n = typeof document == "object" && document.all;
  e.exports = typeof n > "u" && n !== void 0 ? function(r) {
    return typeof r == "function" || r === n;
  } : function(r) {
    return typeof r == "function";
  };
}), Re = /* @__PURE__ */ S((t, e) => {
  var n = Gt();
  e.exports = !n(function() {
    return Object.defineProperty({}, 1, { get: function() {
      return 7;
    } })[1] !== 7;
  });
}), dr = /* @__PURE__ */ S((t, e) => {
  var n = dn(), r = Function.prototype.call;
  e.exports = n ? r.bind(r) : function() {
    return r.apply(r, arguments);
  };
}), yo = /* @__PURE__ */ S((t) => {
  var e = {}.propertyIsEnumerable, n = Object.getOwnPropertyDescriptor, r = n && !e.call({ 1: 2 }, 1);
  t.f = r ? function(i) {
    var o = n(this, i);
    return !!o && o.enumerable;
  } : e;
}), Ts = /* @__PURE__ */ S((t, e) => {
  e.exports = function(n, r) {
    return {
      enumerable: !(n & 1),
      configurable: !(n & 2),
      writable: !(n & 4),
      value: r
    };
  };
}), bo = /* @__PURE__ */ S((t, e) => {
  var n = ne(), r = Gt(), s = fn(), i = Object, o = n("".split);
  e.exports = r(function() {
    return !i("z").propertyIsEnumerable(0);
  }) ? function(a) {
    return s(a) === "String" ? o(a, "") : i(a);
  } : i;
}), Ms = /* @__PURE__ */ S((t, e) => {
  e.exports = function(n) {
    return n == null;
  };
}), fr = /* @__PURE__ */ S((t, e) => {
  var n = Ms(), r = TypeError;
  e.exports = function(s) {
    if (n(s)) throw new r("Can't call method on " + s);
    return s;
  };
}), As = /* @__PURE__ */ S((t, e) => {
  var n = bo(), r = fr();
  e.exports = function(s) {
    return n(r(s));
  };
}), ze = /* @__PURE__ */ S((t, e) => {
  var n = Wt();
  e.exports = function(r) {
    return typeof r == "object" ? r !== null : n(r);
  };
}), pr = /* @__PURE__ */ S((t, e) => {
  e.exports = {};
}), wo = /* @__PURE__ */ S((t, e) => {
  var n = pr(), r = Et(), s = Wt(), i = function(o) {
    return s(o) ? o : void 0;
  };
  e.exports = function(o, a) {
    return arguments.length < 2 ? i(n[o]) || i(r[o]) : n[o] && n[o][a] || r[o] && r[o][a];
  };
}), xo = /* @__PURE__ */ S((t, e) => {
  var n = Et().navigator, r = n && n.userAgent;
  e.exports = r ? String(r) : "";
}), _o = /* @__PURE__ */ S((t, e) => {
  var n = Et(), r = xo(), s = n.process, i = n.Deno, o = s && s.versions || i && i.version, a = o && o.v8, h, d;
  a && (h = a.split("."), d = h[0] > 0 && h[0] < 4 ? 1 : +(h[0] + h[1])), !d && r && (h = r.match(/Edge\/(\d+)/), (!h || h[1] >= 74) && (h = r.match(/Chrome\/(\d+)/), h && (d = +h[1]))), e.exports = d;
}), Is = /* @__PURE__ */ S((t, e) => {
  var n = _o(), r = Gt(), s = Et().String;
  e.exports = !!Object.getOwnPropertySymbols && !r(function() {
    var i = Symbol("symbol detection");
    return !s(i) || !(Object(i) instanceof Symbol) || !Symbol.sham && n && n < 41;
  });
}), Es = /* @__PURE__ */ S((t, e) => {
  var n = Is();
  e.exports = n && !Symbol.sham && typeof Symbol.iterator == "symbol";
}), Ns = /* @__PURE__ */ S((t, e) => {
  var n = wo(), r = Wt(), s = $s(), i = Es(), o = Object;
  e.exports = i ? function(a) {
    return typeof a == "symbol";
  } : function(a) {
    var h = n("Symbol");
    return r(h) && s(h.prototype, o(a));
  };
}), vo = /* @__PURE__ */ S((t, e) => {
  var n = String;
  e.exports = function(r) {
    try {
      return n(r);
    } catch {
      return "Object";
    }
  };
}), Ps = /* @__PURE__ */ S((t, e) => {
  var n = Wt(), r = vo(), s = TypeError;
  e.exports = function(i) {
    if (n(i)) return i;
    throw new s(r(i) + " is not a function");
  };
}), ko = /* @__PURE__ */ S((t, e) => {
  var n = Ps(), r = Ms();
  e.exports = function(s, i) {
    var o = s[i];
    return r(o) ? void 0 : n(o);
  };
}), So = /* @__PURE__ */ S((t, e) => {
  var n = dr(), r = Wt(), s = ze(), i = TypeError;
  e.exports = function(o, a) {
    var h, d;
    if (a === "string" && r(h = o.toString) && !s(d = n(h, o)) || r(h = o.valueOf) && !s(d = n(h, o)) || a !== "string" && r(h = o.toString) && !s(d = n(h, o))) return d;
    throw new i("Can't convert object to primitive value");
  };
}), $o = /* @__PURE__ */ S((t, e) => {
  e.exports = !0;
}), Oo = /* @__PURE__ */ S((t, e) => {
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
}), Cs = /* @__PURE__ */ S((t, e) => {
  var n = $o(), r = Et(), s = Oo(), i = "__core-js_shared__", o = e.exports = r[i] || s(i, {});
  (o.versions || (o.versions = [])).push({
    version: "3.49.0",
    mode: n ? "pure" : "global",
    copyright: "© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.",
    license: "https://github.com/zloirock/core-js/blob/v3.49.0/LICENSE",
    source: "https://github.com/zloirock/core-js"
  });
}), To = /* @__PURE__ */ S((t, e) => {
  var n = Cs();
  e.exports = function(r, s) {
    return n[r] || (n[r] = s || {});
  };
}), Mo = /* @__PURE__ */ S((t, e) => {
  var n = fr(), r = Object;
  e.exports = function(s) {
    return r(n(s));
  };
}), mr = /* @__PURE__ */ S((t, e) => {
  var n = ne(), r = Mo(), s = n({}.hasOwnProperty);
  e.exports = Object.hasOwn || function(o, a) {
    return s(r(o), a);
  };
}), Ao = /* @__PURE__ */ S((t, e) => {
  var n = ne(), r = 0, s = Math.random(), i = n(1.1.toString);
  e.exports = function(o) {
    return "Symbol(" + (o === void 0 ? "" : o) + ")_" + i(++r + s, 36);
  };
}), De = /* @__PURE__ */ S((t, e) => {
  var n = Et(), r = To(), s = mr(), i = Ao(), o = Is(), a = Es(), h = n.Symbol, d = r("wks"), f = a ? h.for || h : h && h.withoutSetter || i;
  e.exports = function(c) {
    return s(d, c) || (d[c] = o && s(h, c) ? h[c] : f("Symbol." + c)), d[c];
  };
}), Io = /* @__PURE__ */ S((t, e) => {
  var n = dr(), r = ze(), s = Ns(), i = ko(), o = So(), a = De(), h = TypeError, d = a("toPrimitive");
  e.exports = function(f, c) {
    if (!r(f) || s(f)) return f;
    var l = i(f, d), u;
    if (l) {
      if (c === void 0 && (c = "default"), u = n(l, f, c), !r(u) || s(u)) return u;
      throw new h("Can't convert object to primitive value");
    }
    return c === void 0 && (c = "number"), o(f, c);
  };
}), js = /* @__PURE__ */ S((t, e) => {
  var n = Io(), r = Ns();
  e.exports = function(s) {
    var i = n(s, "string");
    return r(i) ? i : i + "";
  };
}), Eo = /* @__PURE__ */ S((t, e) => {
  var n = Et(), r = ze(), s = n.document, i = r(s) && r(s.createElement);
  e.exports = function(o) {
    return i ? s.createElement(o) : {};
  };
}), Ls = /* @__PURE__ */ S((t, e) => {
  var n = Re(), r = Gt(), s = Eo();
  e.exports = !n && !r(function() {
    return Object.defineProperty(s("div"), "a", { get: function() {
      return 7;
    } }).a !== 7;
  });
}), No = /* @__PURE__ */ S((t) => {
  var e = Re(), n = dr(), r = yo(), s = Ts(), i = As(), o = js(), a = mr(), h = Ls(), d = Object.getOwnPropertyDescriptor;
  t.f = e ? d : function(c, l) {
    if (c = i(c), l = o(l), h) try {
      return d(c, l);
    } catch {
    }
    if (a(c, l)) return s(!n(r.f, c, l), c[l]);
  };
}), Po = /* @__PURE__ */ S((t, e) => {
  var n = Gt(), r = Wt(), s = /#|\.prototype\./, i = function(f, c) {
    var l = a[o(f)];
    return l === d ? !0 : l === h ? !1 : r(c) ? n(c) : !!c;
  }, o = i.normalize = function(f) {
    return String(f).replace(s, ".").toLowerCase();
  }, a = i.data = {}, h = i.NATIVE = "N", d = i.POLYFILL = "P";
  e.exports = i;
}), Co = /* @__PURE__ */ S((t, e) => {
  var n = Os(), r = Ps(), s = dn(), i = n(n.bind);
  e.exports = function(o, a) {
    return r(o), a === void 0 ? o : s ? i(o, a) : function() {
      return o.apply(a, arguments);
    };
  };
}), jo = /* @__PURE__ */ S((t, e) => {
  var n = Re(), r = Gt();
  e.exports = n && r(function() {
    return Object.defineProperty(function() {
    }, "prototype", {
      value: 42,
      writable: !1
    }).prototype !== 42;
  });
}), Lo = /* @__PURE__ */ S((t, e) => {
  var n = ze(), r = String, s = TypeError;
  e.exports = function(i) {
    if (n(i)) return i;
    throw new s(r(i) + " is not an object");
  };
}), Ro = /* @__PURE__ */ S((t) => {
  var e = Re(), n = Ls(), r = jo(), s = Lo(), i = js(), o = TypeError, a = Object.defineProperty, h = Object.getOwnPropertyDescriptor, d = "enumerable", f = "configurable", c = "writable";
  t.f = e ? r ? function(u, b, m) {
    if (s(u), b = i(b), s(m), typeof u == "function" && b === "prototype" && "value" in m && c in m && !m[c]) {
      var y = h(u, b);
      y && y[c] && (u[b] = m.value, m = {
        configurable: f in m ? m[f] : y[f],
        enumerable: d in m ? m[d] : y[d],
        writable: !1
      });
    }
    return a(u, b, m);
  } : a : function(u, b, m) {
    if (s(u), b = i(b), s(m), n) try {
      return a(u, b, m);
    } catch {
    }
    if ("get" in m || "set" in m) throw new o("Accessors not supported");
    return "value" in m && (u[b] = m.value), u;
  };
}), zo = /* @__PURE__ */ S((t, e) => {
  var n = Re(), r = Ro(), s = Ts();
  e.exports = n ? function(i, o, a) {
    return r.f(i, o, s(1, a));
  } : function(i, o, a) {
    return i[o] = a, i;
  };
}), Rs = /* @__PURE__ */ S((t, e) => {
  var n = Et(), r = go(), s = Os(), i = Wt(), o = No().f, a = Po(), h = pr(), d = Co(), f = zo(), c = mr();
  Cs();
  var l = function(u) {
    var b = function(m, y, x) {
      if (this instanceof b) {
        switch (arguments.length) {
          case 0:
            return new u();
          case 1:
            return new u(m);
          case 2:
            return new u(m, y);
        }
        return new u(m, y, x);
      }
      return r(u, this, arguments);
    };
    return b.prototype = u.prototype, b;
  };
  e.exports = function(u, b) {
    var m = u.target, y = u.global, x = u.stat, v = u.proto, $ = y ? n : x ? n[m] : n[m] && n[m].prototype, O = y ? h : h[m] || f(h, m, {})[m], p = O.prototype, g, w, _, k, M, I, E, D, P;
    for (k in b)
      g = a(y ? k : m + (x ? "." : "#") + k, u.forced), w = !g && $ && c($, k), I = O[k], w && (u.dontCallGetSet ? (P = o($, k), E = P && P.value) : E = $[k]), M = w && E ? E : b[k], !(!g && !v && typeof I == typeof M) && (u.bind && w ? D = d(M, n) : u.wrap && w ? D = l(M) : v && i(M) ? D = s(M) : D = M, (u.sham || M && M.sham || I && I.sham) && f(D, "sham", !0), f(O, k, D), v && (_ = m + "Prototype", c(h, _) || f(h, _, {}), f(h[_], k, M), u.real && p && (g || !p[k]) && f(p, k, M)));
  };
}), Do = /* @__PURE__ */ S((t, e) => {
  var n = Math.ceil, r = Math.floor;
  e.exports = Math.trunc || function(i) {
    var o = +i;
    return (o > 0 ? r : n)(o);
  };
}), zs = /* @__PURE__ */ S((t, e) => {
  var n = Do();
  e.exports = function(r) {
    var s = +r;
    return s !== s || s === 0 ? 0 : n(s);
  };
}), qo = /* @__PURE__ */ S((t, e) => {
  var n = zs(), r = Math.max, s = Math.min;
  e.exports = function(i, o) {
    var a = n(i);
    return a < 0 ? r(a + o, 0) : s(a, o);
  };
}), Yo = /* @__PURE__ */ S((t, e) => {
  var n = zs(), r = Math.min;
  e.exports = function(s) {
    var i = n(s);
    return i > 0 ? r(i, 9007199254740991) : 0;
  };
}), Bo = /* @__PURE__ */ S((t, e) => {
  var n = Yo();
  e.exports = function(r) {
    return n(r.length);
  };
}), Fo = /* @__PURE__ */ S((t, e) => {
  var n = As(), r = qo(), s = Bo(), i = function(o) {
    return function(a, h, d) {
      var f = n(a), c = s(f);
      if (c === 0) return !o && -1;
      var l = r(d, c), u;
      if (o && h !== h) {
        for (; c > l; )
          if (u = f[l++], u !== u) return !0;
      } else for (; c > l; l++) if ((o || l in f) && f[l] === h) return o || l || 0;
      return !o && -1;
    };
  };
  e.exports = {
    includes: i(!0),
    indexOf: i(!1)
  };
}), Ho = /* @__PURE__ */ S((t, e) => {
  e.exports = function() {
  };
}), Uo = /* @__PURE__ */ S(() => {
  var t = Rs(), e = Fo().includes, n = Gt(), r = Ho(), s = n(function() {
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
}), Ds = /* @__PURE__ */ S((t, e) => {
  var n = Et(), r = pr();
  e.exports = function(s, i) {
    var o = r[s + "Prototype"], a = o && o[i];
    if (a) return a;
    var h = n[s], d = h && h.prototype;
    return d && d[i];
  };
}), Xo = /* @__PURE__ */ S((t, e) => {
  Uo();
  var n = Ds();
  e.exports = n("Array", "includes");
}), Go = /* @__PURE__ */ S((t, e) => {
  var n = ze(), r = fn(), s = De()("match");
  e.exports = function(i) {
    var o;
    return n(i) && ((o = i[s]) !== void 0 ? !!o : r(i) === "RegExp");
  };
}), Wo = /* @__PURE__ */ S((t, e) => {
  var n = Go(), r = TypeError;
  e.exports = function(s) {
    if (n(s)) throw new r("The method doesn't accept regular expressions");
    return s;
  };
}), Vo = /* @__PURE__ */ S((t, e) => {
  var n = De()("toStringTag"), r = {};
  r[n] = "z", e.exports = String(r) === "[object z]";
}), Ko = /* @__PURE__ */ S((t, e) => {
  var n = Vo(), r = Wt(), s = fn(), i = De()("toStringTag"), o = Object, a = s(/* @__PURE__ */ function() {
    return arguments;
  }()) === "Arguments", h = function(d, f) {
    try {
      return d[f];
    } catch {
    }
  };
  e.exports = n ? s : function(d) {
    var f, c, l;
    return d === void 0 ? "Undefined" : d === null ? "Null" : typeof (c = h(f = o(d), i)) == "string" ? c : a ? s(f) : (l = s(f)) === "Object" && r(f.callee) ? "Arguments" : l;
  };
}), Zo = /* @__PURE__ */ S((t, e) => {
  var n = Ko(), r = String;
  e.exports = function(s) {
    if (n(s) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
    return r(s);
  };
}), Jo = /* @__PURE__ */ S((t, e) => {
  var n = De()("match");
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
}), Qo = /* @__PURE__ */ S(() => {
  var t = Rs(), e = ne(), n = Wo(), r = fr(), s = Zo(), i = Jo(), o = e("".indexOf);
  t({
    target: "String",
    proto: !0,
    forced: !i("includes")
  }, { includes: function(h) {
    return !!~o(s(r(this)), s(n(h)), arguments.length > 1 ? arguments[1] : void 0);
  } });
}), ta = /* @__PURE__ */ S((t, e) => {
  Qo();
  var n = Ds();
  e.exports = n("String", "includes");
}), ea = /* @__PURE__ */ S((t, e) => {
  var n = $s(), r = Xo(), s = ta(), i = Array.prototype, o = String.prototype;
  e.exports = function(a) {
    var h = a.includes;
    return a === i || n(i, a) && h === i.includes ? r : typeof a == "string" || a === o || n(o, a) && h === o.includes ? s : h;
  };
}), na = /* @__PURE__ */ S((t, e) => {
  var n = ea();
  e.exports = n;
}), te = /* @__PURE__ */ po(na());
function gr(t, e) {
  let n;
  const r = t.length, s = [];
  for (n = 0; n < r; n++) s.push(e(t[n]));
  return s;
}
function ra(t, e) {
  let n;
  const r = t.length, s = [];
  for (n = 0; n < r; n++) e(t[n]) && s.push(t[n]);
  return s;
}
function $n(t) {
  return t % 360 * Math.PI / 180;
}
function qs(t) {
  return t.replace(/([A-Z])/g, function(e, n) {
    return "-" + n.toLowerCase();
  });
}
function Ys(t) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function re(t, e, n, r) {
  return (e == null || n == null) && (r = r || t.bbox(), e == null ? e = r.width / r.height * n : n == null && (n = r.height / r.width * e)), {
    width: e,
    height: n
  };
}
function Dn(t, e) {
  const n = t.origin;
  let r = t.ox != null ? t.ox : t.originX != null ? t.originX : "center", s = t.oy != null ? t.oy : t.originY != null ? t.originY : "center";
  n != null && ([r, s] = Array.isArray(n) ? n : typeof n == "object" ? [n.x, n.y] : [n, n]);
  const i = typeof r == "string", o = typeof s == "string";
  if (i || o) {
    const { height: a, width: h, x: d, y: f } = e.bbox();
    i && (r = (0, te.default)(r).call(r, "left") ? d : (0, te.default)(r).call(r, "right") ? d + h : d + h / 2), o && (s = (0, te.default)(s).call(s, "top") ? f : (0, te.default)(s).call(s, "bottom") ? f + a : f + a / 2);
  }
  return [r, s];
}
const sa = /* @__PURE__ */ new Set([
  "desc",
  "metadata",
  "title"
]), qn = (t) => sa.has(t.nodeName), ia = (t, e, n = {}) => {
  const r = { ...e };
  for (const s in r) r[s].valueOf() === n[s] && delete r[s];
  Object.keys(r).length ? t.node.setAttribute("data-svgjs", JSON.stringify(r)) : (t.node.removeAttribute("data-svgjs"), t.node.removeAttribute("svgjs:data"));
}, yr = "http://www.w3.org/2000/svg", oa = "http://www.w3.org/1999/xhtml", On = "http://www.w3.org/2000/xmlns/", qe = "http://www.w3.org/1999/xlink", q = {
  window: typeof window > "u" ? null : window,
  document: typeof document > "u" ? null : document
};
function aa() {
  return q.window;
}
var br = class {
};
const ee = {}, wr = "___SYMBOL___ROOT___";
function Ee(t, e = yr) {
  return q.document.createElementNS(e, t);
}
function ot(t, e = !1) {
  if (t instanceof br) return t;
  if (typeof t == "object") return Tn(t);
  if (t == null) return new ee[wr]();
  if (typeof t == "string" && t.trim().charAt(0) !== "<") return Tn(q.document.querySelector(t));
  const n = e ? q.document.createElement("div") : Ee("svg");
  return n.innerHTML = t.trim(), t = Tn(n.firstElementChild), n.removeChild(n.firstElementChild), t;
}
function W(t, e) {
  return e && (e instanceof q.window.Node || e.ownerDocument && e instanceof e.ownerDocument.defaultView.Node) ? e : Ee(t);
}
function it(t) {
  if (!t) return null;
  if (t.instance instanceof br) return t.instance;
  if (t.nodeName === "#document-fragment") return new ee.Fragment(t);
  let e = Ys(t.nodeName || "Dom");
  return e === "LinearGradient" || e === "RadialGradient" ? e = "Gradient" : ee[e] || (e = "Dom"), new ee[e](t);
}
let Tn = it;
function Y(t, e = t.name, n = !1) {
  return ee[e] = t, n && (ee[wr] = t), Ss(Object.getOwnPropertyNames(t.prototype)), t;
}
function ca(t) {
  return ee[t];
}
let ha = 1e3;
function Bs(t) {
  return "Svgjs" + Ys(t) + ha++;
}
function Fs(t) {
  for (let e = t.children.length - 1; e >= 0; e--) Fs(t.children[e]);
  return t.id && (t.id = Bs(t.nodeName)), t;
}
function L(t, e) {
  let n, r;
  for (t = Array.isArray(t) ? t : [t], r = t.length - 1; r >= 0; r--) for (n in e) t[r].prototype[n] = e[n];
}
function G(t) {
  return function(...e) {
    const n = e[e.length - 1];
    return n && n.constructor === Object && !(n instanceof Array) ? t.apply(this, e.slice(0, -1)).attr(n) : t.apply(this, e);
  };
}
function la() {
  return this.parent().children();
}
function ua() {
  return this.parent().index(this);
}
function da() {
  return this.siblings()[this.position() + 1];
}
function fa() {
  return this.siblings()[this.position() - 1];
}
function pa() {
  const t = this.position();
  return this.parent().add(this.remove(), t + 1), this;
}
function ma() {
  const t = this.position();
  return this.parent().add(this.remove(), t ? t - 1 : 0), this;
}
function ga() {
  return this.parent().add(this.remove()), this;
}
function ya() {
  return this.parent().add(this.remove(), 0), this;
}
function ba(t) {
  t = ot(t), t.remove();
  const e = this.position();
  return this.parent().add(t, e), this;
}
function wa(t) {
  t = ot(t), t.remove();
  const e = this.position();
  return this.parent().add(t, e + 1), this;
}
function xa(t) {
  return t = ot(t), t.before(this), this;
}
function _a(t) {
  return t = ot(t), t.after(this), this;
}
N("Dom", {
  siblings: la,
  position: ua,
  next: da,
  prev: fa,
  forward: pa,
  backward: ma,
  front: ga,
  back: ya,
  before: ba,
  after: wa,
  insertBefore: xa,
  insertAfter: _a
});
const Hs = /^([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)([a-z%]*)$/i, va = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i, ka = /rgb\((\d+),(\d+),(\d+)\)/, Sa = /^(#[^\s]+)$/, $a = /\)\s*,?\s*/, Oa = /\s/g, Hr = /^#[a-f0-9]{3}$|^#[a-f0-9]{6}$/i, Ur = /^rgb\(/, Xr = /^(\s+)?$/, Gr = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, Ta = /\.(jpg|jpeg|png|gif|svg)(\?[^=]+.*)?/i, Dt = /[\s,]+/, xr = /[MLHVCSQTAZ]/i;
function Ma() {
  const t = this.attr("class");
  return t == null ? [] : t.trim().split(Dt);
}
function Aa(t) {
  return this.classes().indexOf(t) !== -1;
}
function Ia(t) {
  if (!this.hasClass(t)) {
    const e = this.classes();
    e.push(t), this.attr("class", e.join(" "));
  }
  return this;
}
function Ea(t) {
  return this.hasClass(t) && this.attr("class", this.classes().filter(function(e) {
    return e !== t;
  }).join(" ")), this;
}
function Na(t) {
  return this.hasClass(t) ? this.removeClass(t) : this.addClass(t);
}
N("Dom", {
  classes: Ma,
  hasClass: Aa,
  addClass: Ia,
  removeClass: Ea,
  toggleClass: Na
});
const We = (t) => t.startsWith("--") ? t : qs(t);
function Pa(t, e) {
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
        const s = We(r);
        n[r] = this.node.style.getPropertyValue(s);
      }
      return n;
    }
    if (typeof t == "string") return this.node.style.getPropertyValue(We(t));
    if (typeof t == "object") for (const r in t) this.node.style.setProperty(We(r), t[r] == null || Xr.test(t[r]) ? "" : t[r]);
  }
  return arguments.length === 2 && this.node.style.setProperty(We(t), e == null || Xr.test(e) ? "" : e), this;
}
function Ca() {
  return this.css("display", "");
}
function ja() {
  return this.css("display", "none");
}
function La() {
  return this.css("display") !== "none";
}
N("Dom", {
  css: Pa,
  show: Ca,
  hide: ja,
  visible: La
});
function Ra(t, e, n) {
  if (t == null) return this.data(gr(ra(this.node.attributes, (r) => r.nodeName.indexOf("data-") === 0), (r) => r.nodeName.slice(5)));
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
N("Dom", { data: Ra });
function za(t, e) {
  if (typeof arguments[0] == "object") for (const n in t) this.remember(n, t[n]);
  else {
    if (arguments.length === 1) return this.memory()[t];
    this.memory()[t] = e;
  }
  return this;
}
function Da() {
  if (arguments.length === 0) this._memory = {};
  else for (let t = arguments.length - 1; t >= 0; t--) delete this.memory()[arguments[t]];
  return this;
}
function qa() {
  return this._memory = this._memory || {};
}
N("Dom", {
  remember: za,
  forget: Da,
  memory: qa
});
function Ya(t) {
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
function Ba(t) {
  const e = Math.max(0, Math.min(255, Math.round(t))).toString(16);
  return e.length === 1 ? "0" + e : e;
}
function ie(t, e) {
  for (let n = e.length; n--; ) if (t[e[n]] == null) return !1;
  return !0;
}
function Fa(t, e) {
  const n = ie(t, "rgb") ? {
    _a: t.r,
    _b: t.g,
    _c: t.b,
    _d: 0,
    space: "rgb"
  } : ie(t, "xyz") ? {
    _a: t.x,
    _b: t.y,
    _c: t.z,
    _d: 0,
    space: "xyz"
  } : ie(t, "hsl") ? {
    _a: t.h,
    _b: t.s,
    _c: t.l,
    _d: 0,
    space: "hsl"
  } : ie(t, "lab") ? {
    _a: t.l,
    _b: t.a,
    _c: t.b,
    _d: 0,
    space: "lab"
  } : ie(t, "lch") ? {
    _a: t.l,
    _b: t.c,
    _c: t.h,
    _d: 0,
    space: "lch"
  } : ie(t, "cmyk") ? {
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
function Ha(t) {
  return t === "lab" || t === "xyz" || t === "lch";
}
function Mn(t, e, n) {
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
      const a = 24 * r() + 57, h = 38 * r() + 45, d = 360 * r();
      return new Z(a, h, d, "lch");
    } else if (e === "sine") {
      n = n ?? r();
      const a = s(80 * i(2 * o * n / 0.5 + 0.01) + 150), h = s(50 * i(2 * o * n / 0.5 + 4.6) + 200), d = s(100 * i(2 * o * n / 0.5 + 2.3) + 150);
      return new Z(a, h, d);
    } else if (e === "pastel") {
      const a = 8 * r() + 86, h = 17 * r() + 9, d = 360 * r();
      return new Z(a, h, d, "lch");
    } else if (e === "dark") {
      const a = 10 + 10 * r(), h = 50 * r() + 86, d = 360 * r();
      return new Z(a, h, d, "lch");
    } else if (e === "rgb") {
      const a = 255 * r(), h = 255 * r(), d = 255 * r();
      return new Z(a, h, d);
    } else if (e === "lab") {
      const a = 100 * r(), h = 256 * r() - 128, d = 256 * r() - 128;
      return new Z(a, h, d, "lab");
    } else if (e === "grey") {
      const a = 255 * r();
      return new Z(a, a, a);
    } else throw new Error("Unsupported random color mode");
  }
  static test(e) {
    return typeof e == "string" && (Hr.test(e) || Ur.test(e));
  }
  cmyk() {
    const { _a: e, _b: n, _c: r } = this.rgb(), [s, i, o] = [
      e,
      n,
      r
    ].map((c) => c / 255), a = Math.min(1 - s, 1 - i, 1 - o);
    if (a === 1) return new Z(0, 0, 0, 1, "cmyk");
    const h = (1 - s - a) / (1 - a), d = (1 - i - a) / (1 - a), f = (1 - o - a) / (1 - a);
    return new Z(h, d, f, a, "cmyk");
  }
  hsl() {
    const { _a: e, _b: n, _c: r } = this.rgb(), [s, i, o] = [
      e,
      n,
      r
    ].map((b) => b / 255), a = Math.max(s, i, o), h = Math.min(s, i, o), d = (a + h) / 2, f = a === h, c = a - h, l = f ? 0 : d > 0.5 ? c / (2 - a - h) : c / (a + h), u = f ? 0 : a === s ? ((i - o) / c + (i < o ? 6 : 0)) / 6 : a === i ? ((o - s) / c + 2) / 6 : a === o ? ((s - i) / c + 4) / 6 : 0;
    return new Z(360 * u, 100 * l, 100 * d, "hsl");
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
      const c = Fa(e, n);
      Object.assign(this, c);
    } else if (typeof e == "string") if (Ur.test(e)) {
      const c = e.replace(Oa, ""), [l, u, b] = ka.exec(c).slice(1, 4).map((m) => parseInt(m));
      Object.assign(this, {
        _a: l,
        _b: u,
        _c: b,
        _d: 0,
        space: "rgb"
      });
    } else if (Hr.test(e)) {
      const c = (m) => parseInt(m, 16), [, l, u, b] = va.exec(Ya(e)).map(c);
      Object.assign(this, {
        _a: l,
        _b: u,
        _c: b,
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
    return new Z(s, i, o, "lab");
  }
  lch() {
    const { l: e, a: n, b: r } = this.lab(), s = Math.sqrt(n ** 2 + r ** 2);
    let i = 180 * Math.atan2(r, n) / Math.PI;
    return i < 0 && (i *= -1, i = 360 - i), new Z(e, s, i, "lch");
  }
  rgb() {
    if (this.space === "rgb") return this;
    if (Ha(this.space)) {
      let { x: e, y: n, z: r } = this;
      if (this.space === "lab" || this.space === "lch") {
        let { l, a: u, b } = this;
        if (this.space === "lch") {
          const { c: p, h: g } = this, w = Math.PI / 180;
          u = p * Math.cos(w * g), b = p * Math.sin(w * g);
        }
        const m = (l + 16) / 116, y = u / 500 + m, x = m - b / 200, v = 16 / 116, $ = 8856e-6, O = 7.787;
        e = 0.95047 * (y ** 3 > $ ? y ** 3 : (y - v) / O), n = 1 * (m ** 3 > $ ? m ** 3 : (m - v) / O), r = 1.08883 * (x ** 3 > $ ? x ** 3 : (x - v) / O);
      }
      const s = e * 3.2406 + n * -1.5372 + r * -0.4986, i = e * -0.9689 + n * 1.8758 + r * 0.0415, o = e * 0.0557 + n * -0.204 + r * 1.057, a = Math.pow, h = 31308e-7, d = s > h ? 1.055 * a(s, 1 / 2.4) - 0.055 : 12.92 * s, f = i > h ? 1.055 * a(i, 1 / 2.4) - 0.055 : 12.92 * i, c = o > h ? 1.055 * a(o, 1 / 2.4) - 0.055 : 12.92 * o;
      return new Z(255 * d, 255 * f, 255 * c);
    } else if (this.space === "hsl") {
      let { h: e, s: n, l: r } = this;
      if (e /= 360, n /= 100, r /= 100, n === 0)
        return r *= 255, new Z(r, r, r);
      const s = r < 0.5 ? r * (1 + n) : r + n - r * n, i = 2 * r - s, o = 255 * Mn(i, s, e + 1 / 3), a = 255 * Mn(i, s, e), h = 255 * Mn(i, s, e - 1 / 3);
      return new Z(o, a, h);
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
    const [e, n, r] = this._clamped().map(Ba);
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
    ].map((y) => y / 255), a = s > 0.04045 ? Math.pow((s + 0.055) / 1.055, 2.4) : s / 12.92, h = i > 0.04045 ? Math.pow((i + 0.055) / 1.055, 2.4) : i / 12.92, d = o > 0.04045 ? Math.pow((o + 0.055) / 1.055, 2.4) : o / 12.92, f = (a * 0.4124 + h * 0.3576 + d * 0.1805) / 0.95047, c = (a * 0.2126 + h * 0.7152 + d * 0.0722) / 1, l = (a * 0.0193 + h * 0.1192 + d * 0.9505) / 1.08883, u = f > 8856e-6 ? Math.pow(f, 1 / 3) : 7.787 * f + 16 / 116, b = c > 8856e-6 ? Math.pow(c, 1 / 3) : 7.787 * c + 16 / 116, m = l > 8856e-6 ? Math.pow(l, 1 / 3) : 7.787 * l + 16 / 116;
    return new Z(u, b, m, "xyz");
  }
  _clamped() {
    const { _a: e, _b: n, _c: r } = this.rgb(), { max: s, min: i, round: o } = Math, a = (h) => s(0, i(o(h), 255));
    return [
      e,
      n,
      r
    ].map(a);
  }
}, Q = class Us {
  constructor(...e) {
    this.init(...e);
  }
  clone() {
    return new Us(this);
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
    R.isMatrixLike(e) || (e = new R(e));
    const { x: n, y: r } = this;
    return this.x = e.a * n + e.c * r + e.e, this.y = e.b * n + e.d * r + e.f, this;
  }
};
function Ua(t, e) {
  return new Q(t, e).transformO(this.screenCTM().inverseO());
}
function oe(t, e, n) {
  return Math.abs(e - t) < 1e-6;
}
var R = class J {
  constructor(...e) {
    this.init(...e);
  }
  static formatTransforms(e) {
    const n = e.flip === "both" || e.flip === !0, r = e.flip && (n || e.flip === "x") ? -1 : 1, s = e.flip && (n || e.flip === "y") ? -1 : 1, i = e.skew && e.skew.length ? e.skew[0] : isFinite(e.skew) ? e.skew : isFinite(e.skewX) ? e.skewX : 0, o = e.skew && e.skew.length ? e.skew[1] : isFinite(e.skew) ? e.skew : isFinite(e.skewY) ? e.skewY : 0, a = e.scale && e.scale.length ? e.scale[0] * r : isFinite(e.scale) ? e.scale * r : isFinite(e.scaleX) ? e.scaleX * r : r, h = e.scale && e.scale.length ? e.scale[1] * s : isFinite(e.scale) ? e.scale * s : isFinite(e.scaleY) ? e.scaleY * s : s, d = e.shear || 0, f = e.rotate || e.theta || 0, c = new Q(e.origin || e.around || e.ox || e.originX, e.oy || e.originY), l = c.x, u = c.y, b = new Q(e.position ?? e.px ?? e.positionX ?? NaN, e.py ?? e.positionY ?? NaN), m = b.x, y = b.y, x = new Q(e.translate || e.tx || e.translateX, e.ty || e.translateY), v = x.x, $ = x.y, O = new Q(e.relative || e.rx || e.relativeX, e.ry || e.relativeY);
    return {
      scaleX: a,
      scaleY: h,
      skewX: i,
      skewY: o,
      shear: d,
      theta: f,
      rx: O.x,
      ry: O.y,
      tx: v,
      ty: $,
      ox: l,
      oy: u,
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
    return new J(this);
  }
  decompose(e = 0, n = 0) {
    const r = this.a, s = this.b, i = this.c, o = this.d, a = this.e, h = this.f, d = r * o - s * i, f = d > 0 ? 1 : -1, c = f * Math.sqrt(r * r + s * s), l = Math.atan2(f * s, f * r), u = 180 / Math.PI * l, b = (r * i + s * o) / d;
    return {
      scaleX: c,
      scaleY: i * c / (b * r - s) || o * c / (b * s + r),
      shear: b,
      rotate: u,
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
    const n = new J(e);
    return oe(this.a, n.a) && oe(this.b, n.b) && oe(this.c, n.c) && oe(this.d, n.d) && oe(this.e, n.e) && oe(this.f, n.f);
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
    const h = s / a, d = -n / a, f = -r / a, c = e / a, l = -(h * i + f * o), u = -(d * i + c * o);
    return this.a = h, this.b = d, this.c = f, this.d = c, this.e = l, this.f = u, this;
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
    e = $n(e);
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
    arguments.length === 3 && (s = r, r = n, n = e), e = $n(e), n = $n(n);
    const i = Math.tan(e), o = Math.tan(n), { a, b: h, c: d, d: f, e: c, f: l } = this;
    return this.a = a + h * i, this.b = h + a * o, this.c = d + f * i, this.d = f + d * o, this.e = c + l * i - s * i, this.f = l + c * o - r * o, this;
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
      const a = new Q(s, i).transform(o), h = isFinite(n.px) ? n.px - a.x : 0, d = isFinite(n.py) ? n.py - a.y : 0;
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
function Xa() {
  return new R(this.node.getCTM());
}
function Ga() {
  try {
    if (typeof this.isRoot == "function" && !this.isRoot()) {
      const t = this.rect(1, 1), e = t.node.getScreenCTM();
      return t.remove(), new R(e);
    }
    return new R(this.node.getScreenCTM());
  } catch {
    return console.warn(`Cannot get CTM from SVG node ${this.node.nodeName}. Is the element rendered?`), new R();
  }
}
Y(R, "Matrix");
function Lt() {
  if (!Lt.nodes || Lt.nodes.svg.node.ownerDocument !== q.document) {
    const t = ot().size(2, 0);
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
  return Lt.nodes.svg.node.parentNode || Lt.nodes.svg.addTo(q.document.body || q.document.documentElement), Lt.nodes;
}
function Xs(t) {
  return !t.width && !t.height && !t.x && !t.y;
}
function Wa(t) {
  return t === q.document || (q.document.documentElement.contains || function(e) {
    for (; e.parentNode; ) e = e.parentNode;
    return e === q.document;
  }).call(q.document.documentElement, t);
}
var lt = class Qe {
  constructor(...e) {
    this.init(...e);
  }
  addOffset() {
    return this.x += q.window.pageXOffset, this.y += q.window.pageYOffset, new Qe(this);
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
    return Xs(this);
  }
  merge(e) {
    const n = Math.min(this.x, e.x), r = Math.min(this.y, e.y), s = Math.max(this.x + this.width, e.x + e.width) - n, i = Math.max(this.y + this.height, e.y + e.height) - r;
    return new Qe(n, r, s, i);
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
    e instanceof R || (e = new R(e));
    let n = 1 / 0, r = -1 / 0, s = 1 / 0, i = -1 / 0;
    return [
      new Q(this.x, this.y),
      new Q(this.x2, this.y),
      new Q(this.x, this.y2),
      new Q(this.x2, this.y2)
    ].forEach(function(o) {
      o = o.transform(e), n = Math.min(n, o.x), r = Math.max(r, o.x), s = Math.min(s, o.y), i = Math.max(i, o.y);
    }), new Qe(n, s, r - n, i - s);
  }
};
function Gs(t, e, n) {
  let r;
  try {
    if (r = e(t.node), Xs(r) && !Wa(t.node)) throw new Error("Element not in the dom");
  } catch {
    r = n(t);
  }
  return r;
}
function Va() {
  const n = Gs(this, (r) => r.getBBox(), (r) => {
    try {
      const s = r.clone().addTo(Lt().svg).show(), i = s.node.getBBox();
      return s.remove(), i;
    } catch (s) {
      throw new Error(`Getting bbox of element "${r.node.nodeName}" is not possible: ${s.toString()}`);
    }
  });
  return new lt(n);
}
function Ka(t) {
  const r = Gs(this, (i) => i.getBoundingClientRect(), (i) => {
    throw new Error(`Getting rbox of element "${i.node.nodeName}" is not possible`);
  }), s = new lt(r);
  return t ? s.transform(t.screenCTM().inverseO()) : s.addOffset();
}
function Za(t, e) {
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
    let h = a / t;
    h === 1 / 0 && (h = Number.MAX_SAFE_INTEGER / 100), e = e || new Q(n / 2 / i + s.x, r / 2 / o + s.y);
    const d = new lt(s).transform(new R({
      scale: h,
      origin: e
    }));
    return this.viewbox(d);
  }
} });
Y(lt, "Box");
var Rt = class extends Array {
  constructor(t = [], ...e) {
    if (super(t, ...e), typeof t == "number") return this;
    this.length = 0, this.push(...t);
  }
};
L([Rt], {
  each(t, ...e) {
    return typeof t == "function" ? this.map((n, r, s) => t.call(n, n, r, s)) : this.map((n) => n[t](...e));
  },
  toArray() {
    return Array.prototype.concat.apply([], this);
  }
});
const Wr = [
  "toArray",
  "constructor",
  "each"
];
Rt.extend = function(t) {
  t = t.reduce((e, n) => ((0, te.default)(Wr).call(Wr, n) || n[0] === "_" || (n in Array.prototype && (e["$" + n] = Array.prototype[n]), e[n] = function(...r) {
    return this.each(n, ...r);
  }), e), {}), L([Rt], t);
};
function Yn(t) {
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
  const r = e.match(Sa);
  return r ? r[1].slice(1) : null;
}
function Ws(t, e) {
  const n = `#${q.window.CSS.escape(e)}`;
  return t.nodeType === 1 && t.matches(n) ? t : t.querySelector(n);
}
function Ja(t, e) {
  const n = Yn(e);
  return n ? Ws(t.getRootNode(), n) : null;
}
function Ye(t, e, n = `[${e}]`) {
  const r = t.getAttribute("id"), s = t.getRootNode();
  if (!r || Ws(s, r) !== t) return new Rt();
  const i = [];
  s.nodeType === 1 && s.matches(n) && Yn(s.getAttribute(e)) === r && i.push(it(s));
  for (const o of s.querySelectorAll(n)) Yn(o.getAttribute(e)) === r && i.push(it(o));
  return new Rt(i);
}
function Qa(t, e) {
  return new Rt(gr((e || q.document).querySelectorAll(t), function(n) {
    return it(n);
  }));
}
function tc(t) {
  return Qa(t, this.node);
}
function ec(t) {
  return it(this.node.querySelector(t));
}
let nc = 0;
const Bn = /* @__PURE__ */ new WeakMap(), Fn = /* @__PURE__ */ new WeakMap(), Hn = () => /* @__PURE__ */ Object.create(null);
function _r(t) {
  const e = t.getEventHolder();
  let n = Bn.get(e);
  return n || (n = Hn(), Bn.set(e, n)), n;
}
function vr(t) {
  return t.getEventTarget();
}
function rc(t) {
  Bn.delete(t.getEventHolder());
}
function Un(t, e, n, r, s) {
  const i = n.bind(r || t), o = s || !1, a = ot(t), h = _r(a), d = vr(a);
  e = Array.isArray(e) ? e : e.split(Dt);
  let f = Fn.get(n);
  f || (f = ++nc, Fn.set(n, f)), e.forEach(function(c) {
    const l = c.split(".")[0], u = c.split(".")[1] || "*";
    h[l] = h[l] || Hn(), h[l][u] = h[l][u] || Hn(), h[l][u][f] = h[l][u][f] || [], h[l][u][f].push({
      listener: i,
      options: o
    }), d.addEventListener(l, i, o);
  });
}
function he(t, e, n, r) {
  const s = ot(t), i = _r(s), o = vr(s);
  typeof n == "function" && (n = Fn.get(n), !n) || (e = Array.isArray(e) ? e : (e || "").split(Dt), e.forEach(function(a) {
    const h = a && a.split(".")[0], d = a && a.split(".")[1];
    let f, c;
    if (n) {
      if (i[h] && i[h][d || "*"]) {
        const l = i[h][d || "*"][n];
        if (!l) return;
        l.forEach(function(u) {
          o.removeEventListener(h, u.listener, u.options ?? r ?? !1);
        }), delete i[h][d || "*"][n];
      }
    } else if (h && d) {
      if (i[h] && i[h][d]) {
        for (c in i[h][d]) he(o, [h, d].join("."), c);
        delete i[h][d];
      }
    } else if (d)
      for (a in i) for (f in i[a]) d === f && he(o, [a, d].join("."));
    else if (h) {
      if (i[h]) {
        for (f in i[h]) he(o, [h, f].join("."));
        delete i[h];
      }
    } else {
      for (a in i) he(o, a);
      rc(s);
    }
  }));
}
function sc(t, e, n, r) {
  const s = vr(t);
  return e instanceof q.window.Event || (e = new q.window.CustomEvent(e, {
    detail: n,
    cancelable: !0,
    ...r
  })), s.dispatchEvent(e), e;
}
var Be = class extends br {
  addEventListener() {
  }
  dispatch(t, e, n) {
    return sc(this, t, e, n);
  }
  dispatchEvent(t) {
    const e = _r(this)[t.type];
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
    return Un(this, t, e, n, r), this;
  }
  removeEventListener() {
  }
};
Y(Be, "EventTarget");
function Vr() {
}
const $e = {
  duration: 400,
  ease: ">",
  delay: 0
}, ic = {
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
var de = class extends Array {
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
}, B = class vt {
  constructor(...e) {
    this.init(...e);
  }
  convert(e) {
    return new vt(this.value, e);
  }
  divide(e) {
    return e = new vt(e), new vt(this / e, this.unit || e.unit);
  }
  init(e, n) {
    return n = Array.isArray(e) ? e[1] : n, e = Array.isArray(e) ? e[0] : e, this.value = 0, this.unit = n || "", typeof e == "number" ? this.value = isNaN(e) ? 0 : isFinite(e) ? e : e < 0 ? -34e37 : 34e37 : typeof e == "string" ? (n = e.match(Hs), n && (this.value = parseFloat(n[1]), n[5] === "%" ? this.value /= 100 : n[5] === "s" && (this.value *= 1e3), this.unit = n[5])) : e instanceof vt && (this.value = e.valueOf(), this.unit = e.unit), this;
  }
  minus(e) {
    return e = new vt(e), new vt(this - e, this.unit || e.unit);
  }
  plus(e) {
    return e = new vt(e), new vt(this + e, this.unit || e.unit);
  }
  times(e) {
    return e = new vt(e), new vt(this * e, this.unit || e.unit);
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
const oc = /* @__PURE__ */ new Set([
  "fill",
  "stroke",
  "color",
  "bgcolor",
  "stop-color",
  "flood-color",
  "lighting-color"
]), Vs = [];
function ac(t) {
  Vs.push(t);
}
function cc(t, e, n) {
  if (t == null) {
    t = {}, e = this.node.attributes;
    for (const r of e) t[r.nodeName] = Gr.test(r.nodeValue) ? parseFloat(r.nodeValue) : r.nodeValue;
    return t;
  } else {
    if (t instanceof Array) return t.reduce((r, s) => (r[s] = this.attr(s), r), {});
    if (typeof t == "object" && t.constructor === Object) for (e in t) this.attr(e, t[e]);
    else if (e === null) this.node.removeAttribute(t);
    else {
      if (e == null)
        return e = this.node.getAttribute(t), e == null ? ic[t] : Gr.test(e) ? parseFloat(e) : e;
      e = Vs.reduce((r, s) => s(t, r, this), e), typeof e == "number" ? e = new B(e) : oc.has(t) && It.isColor(e) ? e = new It(e) : e.constructor === Array && (e = new de(e)), t === "leading" ? this.leading && this.leading(e) : typeof n == "string" ? this.node.setAttributeNS(n, t, e.toString()) : this.node.setAttribute(t, e.toString()), this.rebuild && (t === "font-size" || t === "x") && this.rebuild();
    }
  }
  return this;
}
var fe = class Ks extends Be {
  constructor(e, n) {
    super(), this.node = e, this.type = e.nodeName, n && e !== n && this.attr(n);
  }
  add(e, n) {
    return e = ot(e), e.removeNamespace && this.node instanceof q.window.SVGElement && e.removeNamespace(), n == null ? this.node.appendChild(e.node) : e.node !== this.node.childNodes[n] && this.node.insertBefore(e.node, this.node.childNodes[n]), this;
  }
  addTo(e, n) {
    return ot(e).put(this, n);
  }
  children() {
    return new Rt(gr(this.node.children, function(e) {
      return it(e);
    }));
  }
  clear() {
    for (; this.node.hasChildNodes(); ) this.node.removeChild(this.node.lastChild);
    return this;
  }
  clone(e = !0, n = !0) {
    this.writeDataToDom();
    let r = this.node.cloneNode(e);
    return n && (r = Fs(r)), new this.constructor(r);
  }
  each(e, n) {
    const r = this.children();
    let s, i;
    for (s = 0, i = r.length; s < i; s++)
      e.apply(r[s], [s, r]), n && r[s].each(e, n);
    return this;
  }
  element(e, n) {
    return this.put(new Ks(Ee(e), n));
  }
  first() {
    return it(this.node.firstChild);
  }
  get(e) {
    return it(this.node.childNodes[e]);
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
    return this.xml(e, n, oa);
  }
  id(e) {
    return typeof e > "u" && !this.node.id && (this.node.id = Bs(this.type)), this.attr("id", e);
  }
  index(e) {
    return [].slice.call(this.node.childNodes).indexOf(e.node);
  }
  last() {
    return it(this.node.lastChild);
  }
  matches(e) {
    const n = this.node, r = n.matches || n.matchesSelector || n.msMatchesSelector || n.mozMatchesSelector || n.webkitMatchesSelector || n.oMatchesSelector || null;
    return r && r.call(n, e);
  }
  parent(e) {
    let n = this;
    if (!n.node.parentNode) return null;
    if (n = it(n.node.parentNode), !e) return n;
    do
      if (typeof e == "string" ? n.matches(e) : n instanceof e) return n;
    while (n = it(n.node.parentNode));
    return n;
  }
  put(e, n) {
    return e = ot(e), this.add(e, n), e;
  }
  putIn(e, n) {
    return ot(e).add(this, n);
  }
  remove() {
    return this.parent() && this.parent().removeElement(this), this;
  }
  removeElement(e) {
    return this.node.removeChild(e.node), this;
  }
  replace(e) {
    return e = ot(e), this.node.parentNode && this.node.parentNode.replaceChild(e.node, this.node), e;
  }
  round(e = 2, n = null) {
    const r = 10 ** e, s = this.attr(n);
    for (const i in s) typeof s[i] == "number" && (s[i] = Math.round(s[i] * r) / r);
    return this.attr(s), this;
  }
  svg(e, n) {
    return this.xml(e, n, yr);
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
        if (a = it(a.node.cloneNode(!0)), n) {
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
    const s = Ee("wrapper", r), i = q.document.createDocumentFragment();
    s.innerHTML = e;
    for (let a = s.children.length; a--; ) i.appendChild(s.firstElementChild);
    const o = this.parent();
    return n ? this.replace(i) && o : this.add(i);
  }
};
L(fe, {
  attr: cc,
  find: tc,
  findOne: ec
});
Y(fe, "Dom");
var Nt = class extends fe {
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
    return this.x(new B(t).plus(this.x()));
  }
  dy(t = 0) {
    return this.y(new B(t).plus(this.y()));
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
    e || (t = t && ot(t).node);
    const s = new Rt();
    let i = this;
    for (; (i = i.parent()) && i.node !== q.document && i.node.nodeName !== "#document-fragment" && (s.push(i), !(!e && i.node === t || e && i.matches(t))); )
      if (r && i.node === r) return null;
    return s;
  }
  reference(t) {
    if (t = this.attr(t), !t) return null;
    const e = Ja(this.node, t);
    return e ? ot(e) : null;
  }
  root() {
    const t = this.parent(ca(wr));
    return t && t.root();
  }
  setData(t) {
    return this.dom = t, this;
  }
  size(t, e) {
    const n = re(this, t, e);
    return this.width(new B(n.width)).height(new B(n.height));
  }
  width(t) {
    return this.attr("width", t);
  }
  writeDataToDom(t) {
    return ia(this, this.dom, t), super.writeDataToDom();
  }
  x(t) {
    return this.attr("x", t);
  }
  y(t) {
    return this.attr("y", t);
  }
};
L(Nt, {
  bbox: Va,
  rbox: Ka,
  inside: Za,
  point: Ua,
  ctm: Xa,
  screenCTM: Ga
});
Y(Nt, "Element");
const ve = {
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
    else for (n = ve[t].length - 1; n >= 0; n--) r[ve[t][n]] != null && this.attr(ve.prefix(t, ve[t][n]), r[ve[t][n]]);
    return this;
  }, N(["Element", "Runner"], e);
});
N(["Element", "Runner"], {
  matrix: function(t, e, n, r, s, i) {
    return t == null ? new R(this) : this.attr("transform", new R(t, e, n, r, s, i));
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
  return (this._element || this).type === "radialGradient" ? this.attr("r", new B(t)) : this.rx(t).ry(e);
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
function hc() {
  return this.attr("transform", null);
}
function lc() {
  return (this.attr("transform") || "").split($a).slice(0, -1).map(function(t) {
    const e = t.trim().split("(");
    return [e[0].trim(), e[1].split(Dt).map(function(n) {
      return parseFloat(n);
    })];
  }).reverse().reduce(function(t, e) {
    return e[0] === "matrix" ? t.lmultiply(R.fromArray(e[1])) : t[e[0]].apply(t, e[1]);
  }, new R());
}
function uc(t, e) {
  if (this === t) return this;
  if (qn(this.node)) return this.addTo(t, e);
  const n = this.screenCTM(), r = t.screenCTM().inverse();
  return this.addTo(t, e).untransform().transform(r.multiply(n)), this;
}
function dc(t) {
  return this.toParent(this.root(), t);
}
function fc(t, e) {
  if (t == null || typeof t == "string") {
    const r = new R(this).decompose();
    return t == null ? r : r[t];
  }
  R.isMatrixLike(t) || (t = {
    ...t,
    origin: Dn(t, this)
  });
  const n = new R(e === !0 ? this : e || !1).transform(t);
  return this.attr("transform", n);
}
N("Element", {
  untransform: hc,
  matrixify: lc,
  toParent: uc,
  toRoot: dc,
  transform: fc
});
var bt = class Zs extends Nt {
  flatten() {
    return this.each(function() {
      if (this instanceof Zs) return this.flatten().ungroup();
    }), this;
  }
  ungroup(e = this.parent(), n = e.index(this)) {
    return n = n === -1 ? e.children().length : n, this.each(function(r, s) {
      return s[s.length - r - 1].toParent(e, n);
    }), this.remove();
  }
};
Y(bt, "Container");
var kr = class extends bt {
  constructor(t, e = t) {
    super(W("defs", t), e);
  }
  flatten() {
    return this;
  }
  ungroup() {
    return this;
  }
};
Y(kr, "Defs");
var ut = class extends Nt {
};
Y(ut, "Shape");
var pc = /* @__PURE__ */ ye({
  cx: () => ti,
  cy: () => ei,
  height: () => ri,
  rx: () => Sr,
  ry: () => $r,
  width: () => ni,
  x: () => Js,
  y: () => Qs
});
function Sr(t) {
  return this.attr("rx", t);
}
function $r(t) {
  return this.attr("ry", t);
}
function Js(t) {
  return t == null ? this.cx() - this.rx() : this.cx(t + this.rx());
}
function Qs(t) {
  return t == null ? this.cy() - this.ry() : this.cy(t + this.ry());
}
function ti(t) {
  return this.attr("cx", t);
}
function ei(t) {
  return this.attr("cy", t);
}
function ni(t) {
  return t == null ? this.rx() * 2 : this.rx(new B(t).divide(2));
}
function ri(t) {
  return t == null ? this.ry() * 2 : this.ry(new B(t).divide(2));
}
var pn = class extends ut {
  constructor(t, e = t) {
    super(W("ellipse", t), e);
  }
  size(t, e) {
    const n = re(this, t, e);
    return this.rx(new B(n.width).divide(2)).ry(new B(n.height).divide(2));
  }
};
L(pn, pc);
N("Container", { ellipse: G(function(t = 0, e = t) {
  return this.put(new pn()).size(t, e).move(0, 0);
}) });
Y(pn, "Ellipse");
var si = class extends fe {
  constructor(t = q.document.createDocumentFragment()) {
    super(t);
  }
  xml(t, e, n) {
    if (typeof t == "boolean" && (n = e, e = t, t = null), t == null || typeof t == "function") {
      const r = new fe(Ee("wrapper", n));
      return r.add(this.node.cloneNode(!0)), r.xml(!1, n);
    }
    return super.xml(t, !1, n);
  }
};
Y(si, "Fragment");
var mc = /* @__PURE__ */ ye({
  from: () => ii,
  to: () => oi
});
function ii(t, e) {
  return (this._element || this).type === "radialGradient" ? this.attr({
    fx: new B(t),
    fy: new B(e)
  }) : this.attr({
    x1: new B(t),
    y1: new B(e)
  });
}
function oi(t, e) {
  return (this._element || this).type === "radialGradient" ? this.attr({
    cx: new B(t),
    cy: new B(e)
  }) : this.attr({
    x2: new B(t),
    y2: new B(e)
  });
}
var Fe = class extends bt {
  constructor(t, e) {
    super(W(t + "Gradient", typeof t == "string" ? null : t), e);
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
L(Fe, mc);
N({
  Container: { gradient(...t) {
    return this.defs().gradient(...t);
  } },
  Defs: { gradient: G(function(t, e) {
    return this.put(new Fe(t)).update(e);
  }) }
});
Y(Fe, "Gradient");
var Ne = class extends bt {
  constructor(t, e = t) {
    super(W("pattern", t), e);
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
  Defs: { pattern: G(function(t, e, n) {
    return this.put(new Ne()).update(n).attr({
      x: 0,
      y: 0,
      width: t,
      height: e,
      patternUnits: "userSpaceOnUse"
    });
  }) }
});
Y(Ne, "Pattern");
var mn = class extends ut {
  constructor(t, e = t) {
    super(W("image", t), e);
  }
  load(t, e) {
    if (!t) return this;
    const n = new q.window.Image();
    return Un(n, "load", function(r) {
      const s = this.parent(Ne);
      this.width() === 0 && this.height() === 0 && this.size(n.width, n.height), s instanceof Ne && s.width() === 0 && s.height() === 0 && s.size(this.width(), this.height()), typeof e == "function" && e.call(this, r);
    }, this), Un(n, "load error", function() {
      he(n);
    }), this.attr("href", n.src = t, qe);
  }
};
ac(function(t, e, n) {
  return (t === "fill" || t === "stroke") && Ta.test(e) && (e = n.root().defs().image(e)), e instanceof mn && (e = n.root().defs().pattern(0, 0, (r) => {
    r.add(e);
  })), e;
});
N({ Container: { image: G(function(t, e) {
  return this.put(new mn()).size(0, 0).load(t, e);
}) } });
Y(mn, "Image");
var Ht = class extends de {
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
    R.isMatrixLike(t) || (t = new R(t));
    for (let e = this.length; e--; ) {
      const [n, r] = this[e];
      this[e][0] = t.a * n + t.c * r + t.e, this[e][1] = t.b * n + t.d * r + t.f;
    }
    return this;
  }
}, Or = /* @__PURE__ */ ye({
  MorphArray: () => gc,
  height: () => xc,
  width: () => wc,
  x: () => yc,
  y: () => bc
});
const gc = Ht;
function yc(t) {
  return t == null ? this.bbox().x : this.move(t, this.bbox().y);
}
function bc(t) {
  return t == null ? this.bbox().y : this.move(this.bbox().x, t);
}
function wc(t) {
  const e = this.bbox();
  return t == null ? e.width : this.size(t, e.height);
}
function xc(t) {
  const e = this.bbox();
  return t == null ? e.height : this.size(e.width, t);
}
var Pe = class extends ut {
  constructor(t, e = t) {
    super(W("line", t), e);
  }
  array() {
    return new Ht([[this.attr("x1"), this.attr("y1")], [this.attr("x2"), this.attr("y2")]]);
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
    } : t = new Ht(t).toLine(), this.attr(t));
  }
  size(t, e) {
    const n = re(this, t, e);
    return this.attr(this.array().size(n.width, n.height).toLine());
  }
};
L(Pe, Or);
N({ Container: { line: G(function(...t) {
  return Pe.prototype.plot.apply(this.put(new Pe()), t[0] != null ? t : [
    0,
    0,
    0,
    0
  ]);
}) } });
Y(Pe, "Line");
var rn = class extends bt {
  constructor(t, e = t) {
    super(W("marker", t), e);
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
  Defs: { marker: G(function(t, e, n) {
    return this.put(new rn()).size(t, e).ref(t / 2, e / 2).viewbox(0, 0, t, e).attr("orient", "auto").update(n);
  }) },
  marker: { marker(t, e, n, r) {
    let s = ["marker"];
    return t !== "all" && s.push(t), s = s.join("-"), t = arguments[1] instanceof rn ? arguments[1] : this.defs().marker(e, n, r), this.attr(s, t);
  } }
});
Y(rn, "Marker");
function le(t, e) {
  return function(n) {
    return n == null ? this[t] : (this[t] = n, e && e.call(this), this);
  };
}
const _c = {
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
var Tr = class {
  done() {
    return !1;
  }
}, Xn = class extends Tr {
  constructor(t = $e.ease) {
    super(), this.ease = _c[t] || t;
  }
  step(t, e, n) {
    return typeof t != "number" ? n < 1 ? t : e : t + (e - t) * this.ease(n);
  }
}, sn = class extends Tr {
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
function Kr() {
  const t = (this._duration || 500) / 1e3, e = this._overshoot || 0, n = 1e-10, r = Math.PI, s = Math.log(e / 100 + n), i = -s / Math.sqrt(r * r + s * s), o = 3.9 / (i * t);
  this.d = 2 * i * o, this.k = o * o;
}
var vc = class extends sn {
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
L(vc, {
  duration: le("_duration", Kr),
  overshoot: le("_overshoot", Kr)
});
var kc = class extends sn {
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
L(kc, {
  windup: le("_windup"),
  p: le("P"),
  i: le("I"),
  d: le("D")
});
const Sc = {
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
}, Gn = {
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
}, An = "mlhvqtcsaz".split("");
for (let t = 0, e = An.length; t < e; ++t) Gn[An[t]] = /* @__PURE__ */ function(n) {
  return function(r, s, i) {
    if (n === "H") r[0] = r[0] + s.x;
    else if (n === "V") r[0] = r[0] + s.y;
    else if (n === "A")
      r[5] = r[5] + s.x, r[6] = r[6] + s.y;
    else for (let o = 0, a = r.length; o < a; ++o) r[o] = r[o] + (o % 2 ? s.y : s.x);
    return Gn[n](r, s, i);
  };
}(An[t].toUpperCase());
function $c(t) {
  return Gn[t.segment[0]](t.segment.slice(1), t.p, t.p0);
}
function Wn(t) {
  return t.segment.length && t.segment.length - 1 === Sc[t.segment[0].toUpperCase()];
}
function Oc(t, e) {
  t.inNumber && Zt(t, !1);
  const n = xr.test(e);
  if (n) t.segment = [e];
  else {
    const r = t.lastCommand, s = r.toLowerCase();
    t.segment = [s === "m" ? r === s ? "l" : "L" : r];
  }
  return t.inSegment = !0, t.lastCommand = t.segment[0], n;
}
function Zt(t, e) {
  if (!t.inNumber) throw new Error("Parser Error");
  t.number && t.segment.push(parseFloat(t.number)), t.inNumber = e, t.number = "", t.pointSeen = !1, t.hasExponent = !1, Wn(t) && Vn(t);
}
function Vn(t) {
  t.inSegment = !1, t.absolute && (t.segment = $c(t)), t.segments.push(t.segment);
}
function Tc(t) {
  if (!t.segment.length) return !1;
  const e = t.segment[0].toUpperCase() === "A", n = t.segment.length;
  return e && (n === 4 || n === 5);
}
function Mc(t) {
  return t.lastToken.toUpperCase() === "E";
}
const Ac = /* @__PURE__ */ new Set([
  " ",
  ",",
  "	",
  `
`,
  "\r",
  "\f"
]);
function Ic(t, e = !0) {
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
    if (!(!s.inSegment && Oc(s, r))) {
      if (r === ".") {
        if (s.pointSeen || s.hasExponent) {
          Zt(s, !1), --n;
          continue;
        }
        s.inNumber = !0, s.pointSeen = !0, s.number += r;
        continue;
      }
      if (!isNaN(parseInt(r))) {
        if (s.number === "0" || Tc(s)) {
          s.inNumber = !0, s.number = r, Zt(s, !0);
          continue;
        }
        s.inNumber = !0, s.number += r;
        continue;
      }
      if (Ac.has(r)) {
        s.inNumber && Zt(s, !1);
        continue;
      }
      if (r === "-" || r === "+") {
        if (s.inNumber && !Mc(s)) {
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
      if (xr.test(r)) {
        if (s.inNumber) Zt(s, !1);
        else if (Wn(s)) Vn(s);
        else throw new Error("parser Error");
        --n;
      }
    }
  return s.inNumber && Zt(s, !1), s.inSegment && Wn(s) && Vn(s), s.segments;
}
function Ec(t) {
  let e = "";
  for (let n = 0, r = t.length; n < r; n++)
    e += t[n][0], t[n][1] != null && (e += t[n][1], t[n][2] != null && (e += " ", e += t[n][2], t[n][3] != null && (e += " ", e += t[n][3], e += " ", e += t[n][4], t[n][5] != null && (e += " ", e += t[n][5], e += " ", e += t[n][6], t[n][7] != null && (e += " ", e += t[n][7])))));
  return e + " ";
}
var Ut = class extends de {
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
    return Array.isArray(t) && (t = Array.prototype.concat.apply([], t).toString()), Ic(t);
  }
  size(t, e) {
    const n = this.bbox();
    let r, s;
    for (n.width = n.width === 0 ? 1 : n.width, n.height = n.height === 0 ? 1 : n.height, r = this.length - 1; r >= 0; r--)
      s = this[r][0], s === "M" || s === "L" || s === "T" ? (this[r][1] = (this[r][1] - n.x) * t / n.width + n.x, this[r][2] = (this[r][2] - n.y) * e / n.height + n.y) : s === "H" ? this[r][1] = (this[r][1] - n.x) * t / n.width + n.x : s === "V" ? this[r][1] = (this[r][1] - n.y) * e / n.height + n.y : s === "C" || s === "S" || s === "Q" ? (this[r][1] = (this[r][1] - n.x) * t / n.width + n.x, this[r][2] = (this[r][2] - n.y) * e / n.height + n.y, this[r][3] = (this[r][3] - n.x) * t / n.width + n.x, this[r][4] = (this[r][4] - n.y) * e / n.height + n.y, s === "C" && (this[r][5] = (this[r][5] - n.x) * t / n.width + n.x, this[r][6] = (this[r][6] - n.y) * e / n.height + n.y)) : s === "A" && (this[r][1] = this[r][1] * t / n.width, this[r][2] = this[r][2] * e / n.height, this[r][6] = (this[r][6] - n.x) * t / n.width + n.x, this[r][7] = (this[r][7] - n.y) * e / n.height + n.y);
    return this;
  }
  toString() {
    return Ec(this);
  }
};
const ai = (t) => {
  const e = typeof t;
  return e === "number" ? B : e === "string" ? It.isColor(t) ? It : Dt.test(t) ? xr.test(t) ? Ut : de : Hs.test(t) ? B : Kn : Mr.indexOf(t.constructor) > -1 ? t.constructor : Array.isArray(t) ? de : e === "object" ? Ce : Kn;
};
var Bt = class {
  constructor(t) {
    this._stepper = t || new Xn("-"), this._from = null, this._to = null, this._type = null, this._context = null, this._morphObj = null;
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
    this._type || this.type(ai(t));
    let e = new this._type(t);
    return this._type === It && (e = this._to ? e[this._to[4]]() : this._from ? e[this._from[4]]() : e), this._type === Ce && (e = this._to ? e.align(this._to) : this._from ? e.align(this._from) : e), e = e.toConsumable(), this._morphObj = this._morphObj || new this._type(), this._context = this._context || Array.apply(null, Array(e.length)).map(Object).map(function(n) {
      return n.done = !0, n;
    }), e;
  }
}, Kn = class {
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
}, Me = class ci {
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
    }), Object.assign(this, ci.defaults, e), this;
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
Me.defaults = {
  scaleX: 1,
  scaleY: 1,
  shear: 0,
  rotate: 0,
  translateX: 0,
  translateY: 0,
  originX: 0,
  originY: 0
};
const Nc = (t, e) => t[0] < e[0] ? -1 : t[0] > e[0] ? 1 : 0;
var Ce = class {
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
      const r = ai(t[n]), s = new r(t[n]).toArray();
      e.push([
        n,
        r,
        s.length,
        ...s
      ]);
    }
    return e.sort(Nc), this.values = e.reduce((n, r) => n.concat(r), []), this;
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
const Mr = [
  Kn,
  Me,
  Ce
];
function Pc(t = []) {
  Mr.push(...[].concat(t));
}
function Cc() {
  L(Mr, {
    to(t) {
      return new Bt().type(this.constructor).from(this.toArray()).to(t);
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
var be = class extends ut {
  constructor(t, e = t) {
    super(W("path", t), e);
  }
  array() {
    return this._array || (this._array = new Ut(this.attr("d")));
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
    return t == null ? this.array() : this.clear().attr("d", typeof t == "string" ? t : this._array = new Ut(t));
  }
  size(t, e) {
    const n = re(this, t, e);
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
be.prototype.MorphArray = Ut;
N({ Container: { path: G(function(t) {
  return this.put(new be()).plot(t || new Ut());
}) } });
Y(be, "Path");
var hi = /* @__PURE__ */ ye({
  array: () => jc,
  clear: () => Lc,
  move: () => Rc,
  plot: () => zc,
  size: () => Dc
});
function jc() {
  return this._array || (this._array = new Ht(this.attr("points")));
}
function Lc() {
  return delete this._array, this;
}
function Rc(t, e) {
  return this.attr("points", this.array().move(t, e));
}
function zc(t) {
  return t == null ? this.array() : this.clear().attr("points", typeof t == "string" ? t : this._array = new Ht(t));
}
function Dc(t, e) {
  const n = re(this, t, e);
  return this.attr("points", this.array().size(n.width, n.height));
}
var He = class extends ut {
  constructor(t, e = t) {
    super(W("polygon", t), e);
  }
};
N({ Container: { polygon: G(function(t) {
  return this.put(new He()).plot(t || new Ht());
}) } });
L(He, Or);
L(He, hi);
Y(He, "Polygon");
var Ue = class extends ut {
  constructor(t, e = t) {
    super(W("polyline", t), e);
  }
};
N({ Container: { polyline: G(function(t) {
  return this.put(new Ue()).plot(t || new Ht());
}) } });
L(Ue, Or);
L(Ue, hi);
Y(Ue, "Polyline");
var gn = class extends ut {
  constructor(t, e = t) {
    super(W("rect", t), e);
  }
};
L(gn, {
  rx: Sr,
  ry: $r
});
N({ Container: { rect: G(function(t, e) {
  return this.put(new gn()).size(t, e);
}) } });
Y(gn, "Rect");
var In = class {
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
const F = {
  nextDraw: null,
  frames: new In(),
  timeouts: new In(),
  immediates: new In(),
  timer: () => q.window.performance || q.window.Date,
  frame(t) {
    const e = F.frames.push({ run: t });
    return F.nextDraw === null && (F.nextDraw = q.window.requestAnimationFrame(F._draw)), e;
  },
  timeout(t, e) {
    e = e || 0;
    const n = F.timer().now() + e, r = F.timeouts.push({
      run: t,
      time: n
    });
    return F.nextDraw === null && (F.nextDraw = q.window.requestAnimationFrame(F._draw)), r;
  },
  immediate(t) {
    const e = F.immediates.push(t);
    return F.nextDraw === null && (F.nextDraw = q.window.requestAnimationFrame(F._draw)), e;
  },
  cancelFrame(t) {
    t != null && F.frames.remove(t);
  },
  clearTimeout(t) {
    t != null && F.timeouts.remove(t);
  },
  cancelImmediate(t) {
    t != null && F.immediates.remove(t);
  },
  _draw(t) {
    try {
      let e = null;
      const n = F.timeouts.last();
      for (; (e = F.timeouts.shift()) && (t >= e.time ? e.run() : F.timeouts.push(e), e !== n); )
        ;
      let r = null;
      const s = F.frames.last();
      for (; r !== s && (r = F.frames.shift()); ) r.run(t);
      let i = null;
      for (; i = F.immediates.shift(); ) i();
    } finally {
      const e = F.timeouts.first() || F.frames.first() || F.immediates.first();
      F.nextDraw = e ? q.window.requestAnimationFrame(F._draw) : null;
    }
  }
}, qc = function(t) {
  const e = t.start, n = t.runner.duration();
  return {
    start: e,
    duration: n,
    end: e + n,
    runner: t.runner
  };
}, Yc = function() {
  const t = q.window;
  return (t.performance || t.Date).now();
};
var li = class extends Be {
  constructor(t = Yc) {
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
    if (t == null) return this._runners.map(qc);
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
    return F.cancelFrame(this._nextFrame), this._nextFrame = null, t ? this._stepImmediate() : this._paused ? this : (this._nextFrame = F.frame(this._step), this);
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
    F.cancelFrame(this._nextFrame), this._generation = (this._generation || 0) + 1, this._startTime = 0, this._speed = 1, this._persist = 0;
    for (const { runner: t } of this._runners || [])
      t._retired = !0, t._runnerInfo = null;
    this._nextFrame = null, this._paused = !0, this._finishing = !1, this._runners = [], this._runnerIds = [], this._lastRunnerId = -1, this._time = 0, this._lastSourceTime = 0, this._lastStepTime = 0, this._step = this._stepFn.bind(this, !1), this._stepImmediate = this._stepFn.bind(this, !0);
  }
};
N({ Element: { timeline: function(t) {
  return t == null ? (this._timeline = this._timeline || new li(), this._timeline) : (this._timeline = t, this);
} } });
var zt = class tn extends Be {
  constructor(e) {
    super(), this.id = tn.id++, e = e ?? $e.duration, e = typeof e == "function" ? new sn(e) : e, this._element = null, this._timeline = null, this._runnerInfo = null, this.done = !1, this._queue = [], this._duration = typeof e == "number" && e, this._isDeclarative = e instanceof sn, this._stepper = this._isDeclarative ? e : new Xn(), this._history = {}, this.enabled = !0, this._time = 0, this._lastTime = 0, this._reseted = !0, this.transforms = new R(), this._isAbsoluteTransform = !1, this._hasTransform = !1, this._transformInitialised = !1, this._transformActive = !1, this._retired = !1, this._reverse = !1, this._swing = !1, this._wait = 0, this._times = 1, this._persist = this._isDeclarative ? !0 : null;
  }
  static sanitise(e, n, r) {
    let s = 1, i = !1, o = 0;
    return e = e ?? $e.duration, n = n ?? $e.delay, r = r || "last", typeof e == "object" && !(e instanceof Tr) && (n = e.delay ?? n, r = e.when ?? r, i = e.swing || i, s = e.times ?? s, o = e.wait ?? o, e = e.duration ?? $e.duration), {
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
    const s = tn.sanitise(e, n, r), i = new tn(s.duration);
    return this._timeline && i.timeline(this._timeline), this._element && i.element(this._element), i.loop(s).schedule(s.delay, s.when);
  }
  clearTransform() {
    return this.transforms = new R(), this;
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
    return this._stepper = new Xn(e), this;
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
      const c = function(u) {
        const b = o * Math.floor(u % (2 * (s + r)) / (s + r)), m = b && !a || !b && a, y = Math.pow(-1, m) * (u % (s + r)) / r + m;
        return Math.max(Math.min(y, 1), 0);
      }, l = i * (s + r) - s;
      return h = n <= 0 ? Math.round(c(1e-5)) : n < l ? c(n) : Math.round(c(l - 1e-5)), h;
    }
    const d = Math.floor(this.loops()), f = o && d % 2 === 0;
    return h = d + (f && !a || a && f ? e : 1 - e), this.loops(h);
  }
  progress(e) {
    return e == null ? Math.min(1, this._time / this.duration()) : this.time(e * this.duration());
  }
  queue(e, n, r, s) {
    return this._isDeclarative && (this.done = !1), this._queue.push({
      initialiser: e || Vr,
      runner: n || Vr,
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
    if (e instanceof li || (r = n, n = e, e = this.timeline()), !e) throw Error("Runner cannot be scheduled without timeline");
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
    return (s || a) && (this._initialise(s), this.transforms = new R(), d = this._run(a ? e : r), this._transformActive = h, this.fire("step", this)), this.done = this.done || d && a, this.done && !n && this.fire("finished", this), this;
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
var Zn = class {
  constructor(t = new R(), e = -1, n = !0, r = !1) {
    this.transforms = t, this.id = e, this.done = n, this._isAbsoluteTransform = r, this._transformActive = !0, this._retired = !0;
  }
};
L([zt, Zn], { mergeWith(t) {
  return new Zn(this._isAbsoluteTransform ? this.transforms : t.transforms.lmultiply(this.transforms), t.id, !0, t._isAbsoluteTransform || this._isAbsoluteTransform);
} });
const ui = (t, e) => t.lmultiplyO(e), di = (t) => t.transforms, Bc = (t) => t._transformActive;
function fi(t) {
  const e = t.filter(Bc);
  let n = 0;
  for (let r = 0; r < e.length; ++r) e[r]._isAbsoluteTransform && (n = r);
  return e.slice(n);
}
function Fc() {
  const t = fi(this._transformationRunners.runners).map(di).reduce(ui, new R());
  this.transform(t), this._transformationRunners.merge(), this._transformationRunners.length() === 1 && (this._frameId = null);
}
var Hc = class {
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
    return fi(e.slice(0, n + 1)).map(di).reduce(ui, new R());
  },
  _addRunner(t) {
    this._transformationRunners.length() === 1 && this._transformationRunners.runners[0].id === -1 && (this._transformationRunners.runners[0].transforms = new R(this)), this._transformationRunners.add(t), F.cancelImmediate(this._frameId), this._frameId = F.immediate(Fc.bind(this));
  },
  _prepareRunner() {
    this._frameId == null && (this._transformationRunners = new Hc().add(new Zn(new R(this))));
  }
} });
const Uc = (t, e) => t.filter((n) => !(0, te.default)(e).call(e, n));
L(zt, {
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
    let i = new Bt(this._stepper).to(r), o = Object.keys(r);
    return this.queue(function() {
      i = i.from(this.element()[t](o));
    }, function(a) {
      return this.element()[t](i.at(a).valueOf()), i.done();
    }, function(a) {
      const h = Uc(Object.keys(a), o);
      if (h.length && i.from() != null) {
        const f = this.element()[t](h), c = new Ce(i.from()).valueOf();
        Object.assign(c, f), i.from(c);
      }
      const d = new Ce(i.to()).valueOf();
      Object.assign(d, a), i.to(d), o = Object.keys(d);
    }), this._rememberMorpher(t, i), this;
  },
  zoom(t, e) {
    if (this._tryRetarget("zoom", t, e)) return this;
    let n = new Bt(this._stepper).to(new B(t));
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
    const r = R.isMatrixLike(t);
    n = t.affine != null ? t.affine : n ?? !r;
    const s = new Bt(this._stepper).type(n ? Me : R), i = n ? new Bt(this._stepper).type(R) : s;
    let o, a, h, d, f;
    function c() {
      a = a || this.element(), o = o || Dn(t, a), f = new R(e ? void 0 : a), a._addRunner(this);
    }
    function l(b) {
      e || this.clearTransform();
      const { x: m, y } = new Q(o).transform(a._currentTransform(this)), x = {
        ...t,
        origin: [m, y]
      };
      x.relative === !0 && delete x.relative;
      let v = new R(x), $ = this._isDeclarative && h ? h : f, O = s;
      if (n) {
        const g = v.decompose(m, y), w = $.decompose(m, y);
        if (!new Me(g).toArray().concat(new Me(w).toArray()).every(Number.isFinite)) O = i;
        else {
          v = g, $ = w;
          const _ = v.rotate, k = $.rotate, M = [
            _ - 360,
            _,
            _ + 360
          ], I = M.map((P) => Math.abs(P - k)), E = Math.min(...I), D = I.indexOf(E);
          v.rotate = M[D];
        }
      }
      e && O === s && (r || (v.rotate = t.rotate || 0), this._isDeclarative && d && ($.rotate = d)), O.from($), O.to(v);
      const p = O.at(b);
      return d = p.rotate, h = new R(p), this.addTransform(h), a._addRunner(this), O.done();
    }
    function u(b) {
      o = Dn(b, a), t = { ...b };
    }
    return this.queue(c, l, u, !0), this._isDeclarative && this._rememberMorpher("transform", s), this;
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
    if (e = new B(e), this._tryRetarget(t, e)) return this;
    const n = new Bt(this._stepper).to(e);
    let r = null;
    return this.queue(function() {
      r = this.element()[t](), n.from(r), n.to(r + e);
    }, function(s) {
      return this.element()[t](n.at(s)), n.done();
    }, function(s) {
      n.to(r + new B(s));
    }), this._rememberMorpher(t, n), this;
  },
  _queueObject(t, e) {
    if (this._tryRetarget(t, e)) return this;
    const n = new Bt(this._stepper).to(e);
    return this.queue(function() {
      n.from(this.element()[t]());
    }, function(r) {
      return this.element()[t](n.at(r)), n.done();
    }), this._rememberMorpher(t, n), this;
  },
  _queueNumber(t, e) {
    return this._queueObject(t, new B(e));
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
    const n = re(this._element, t, e);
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
    const s = new Bt(this._stepper).type(this._element.MorphArray).to(t);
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
L(zt, {
  rx: Sr,
  ry: $r,
  from: ii,
  to: oi
});
Y(zt, "Runner");
var Ar = class extends bt {
  constructor(t, e = t) {
    super(W("svg", t), e), this.namespace();
  }
  defs() {
    return this.isRoot() ? it(this.node.querySelector("defs")) || this.put(new kr()) : this.root().defs();
  }
  isRoot() {
    return !this.node.parentNode || !(this.node.parentNode instanceof q.window.SVGElement) && this.node.parentNode.nodeName !== "#document-fragment";
  }
  namespace() {
    return this.isRoot() ? this.attr({
      xmlns: yr,
      version: "1.1"
    }).attr("xmlns:xlink", qe, On) : this.root().namespace();
  }
  removeNamespace() {
    return this.attr({
      xmlns: null,
      version: null
    }).attr("xmlns:xlink", null, On).attr("xmlns:svgjs", null, On);
  }
  root() {
    return this.isRoot() ? this : super.root();
  }
};
N({ Container: { nested: G(function() {
  return this.put(new Ar());
}) } });
Y(Ar, "Svg", !0);
var Ir = class extends bt {
  constructor(t, e = t) {
    super(W("symbol", t), e);
  }
};
N({ Container: { symbol: G(function() {
  return this.put(new Ir());
}) } });
Y(Ir, "Symbol");
var pi = /* @__PURE__ */ ye({
  amove: () => nh,
  ax: () => th,
  ay: () => eh,
  build: () => rh,
  center: () => Qc,
  cx: () => Zc,
  cy: () => Jc,
  length: () => Gc,
  move: () => Kc,
  plain: () => Xc,
  x: () => Wc,
  y: () => Vc
});
function Xc(t) {
  return this._build === !1 && this.clear(), this.node.appendChild(q.document.createTextNode(t)), this;
}
function Gc() {
  return this.node.getComputedTextLength();
}
function Wc(t, e = this.bbox()) {
  return t == null ? e.x : this.attr("x", this.attr("x") + t - e.x);
}
function Vc(t, e = this.bbox()) {
  return t == null ? e.y : this.attr("y", this.attr("y") + t - e.y);
}
function Kc(t, e, n = this.bbox()) {
  return this.x(t, n).y(e, n);
}
function Zc(t, e = this.bbox()) {
  return t == null ? e.cx : this.attr("x", this.attr("x") + t - e.cx);
}
function Jc(t, e = this.bbox()) {
  return t == null ? e.cy : this.attr("y", this.attr("y") + t - e.cy);
}
function Qc(t, e, n = this.bbox()) {
  return this.cx(t, n).cy(e, n);
}
function th(t) {
  return this.attr("x", t);
}
function eh(t) {
  return this.attr("y", t);
}
function nh(t, e) {
  return this.ax(t).ay(e);
}
function rh(t) {
  return this._build = !!t, this;
}
var St = class extends ut {
  constructor(t, e = t) {
    super(W("text", t), e), this.dom.leading = this.dom.leading ?? new B(1.3), this._rebuild = !0, this._build = !1;
  }
  leading(t) {
    return t == null ? this.dom.leading : (this.dom.leading = new B(t), this.rebuild());
  }
  rebuild(t) {
    if (typeof t == "boolean" && (this._rebuild = t), this._rebuild) {
      const e = this;
      let n = 0;
      const r = this.dom.leading;
      this.each(function(s) {
        if (qn(this.node)) return;
        const i = q.window.getComputedStyle(this.node).getPropertyValue("font-size"), o = r * new B(i);
        this.dom.newLined && (this.attr("x", e.attr("x")), this.text() === `
` ? n += o : (this.attr("dy", s ? o + n : 0), n = 0));
      }), this.fire("rebuild");
    }
    return this;
  }
  setData(t) {
    return this.dom = t, this.dom.leading = new B(t.leading || 1.3), this;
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
        if (e[r].nodeName === "textPath" || qn(e[r])) {
          r === 0 && (n = r + 1);
          continue;
        }
        r !== n && e[r].nodeType !== 3 && it(e[r]).dom.newLined === !0 && (t += `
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
L(St, pi);
N({ Container: {
  text: G(function(t = "") {
    return this.put(new St()).text(t);
  }),
  plain: G(function(t = "") {
    return this.put(new St()).plain(t);
  })
} });
Y(St, "Text");
var yn = class extends ut {
  constructor(t, e = t) {
    super(W("tspan", t), e), this._build = !1;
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
    if (!(t instanceof St)) return this;
    const e = t.index(this), n = q.window.getComputedStyle(this.node).getPropertyValue("font-size"), r = t.dom.leading * new B(n);
    return this.dy(e ? r : 0).attr("x", t.x());
  }
  text(t) {
    return t == null ? this.node.textContent + (this.dom.newLined ? `
` : "") : (typeof t == "function" ? (this.clear().build(!0), t.call(this, this), this.build(!1)) : this.plain(t), this);
  }
};
L(yn, pi);
N({
  Tspan: { tspan: G(function(t = "") {
    const e = new yn();
    return this._build || this.clear(), this.put(e).text(t);
  }) },
  Text: { newLine: function(t = "") {
    return this.tspan(t).newLine();
  } }
});
Y(yn, "Tspan");
var Er = class extends ut {
  constructor(t, e = t) {
    super(W("circle", t), e);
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
    return this.radius(new B(t).divide(2));
  }
};
L(Er, {
  x: Js,
  y: Qs,
  cx: ti,
  cy: ei,
  width: ni,
  height: ri
});
N({ Container: { circle: G(function(t = 0) {
  return this.put(new Er()).size(t).move(0, 0);
}) } });
Y(Er, "Circle");
var Jn = class extends bt {
  constructor(t, e = t) {
    super(W("clipPath", t), e);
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
  Container: { clip: G(function() {
    return this.defs().put(new Jn());
  }) },
  Element: {
    clipper() {
      return this.reference("clip-path");
    },
    clipWith(t) {
      const e = t instanceof Jn ? t : this.parent().clip().add(t);
      return this.attr("clip-path", "url(#" + e.id() + ")");
    },
    unclip() {
      return this.attr("clip-path", null);
    }
  }
});
Y(Jn, "ClipPath");
var mi = class extends Nt {
  constructor(t, e = t) {
    super(W("foreignObject", t), e);
  }
};
N({ Container: { foreignObject: G(function(t, e) {
  return this.put(new mi()).size(t, e);
}) } });
Y(mi, "ForeignObject");
var gi = /* @__PURE__ */ ye({
  dmove: () => sh,
  dx: () => ih,
  dy: () => oh,
  height: () => ah,
  move: () => ch,
  size: () => hh,
  width: () => lh,
  x: () => uh,
  y: () => dh
});
function sh(t, e) {
  return this.children().forEach((n) => {
    let r;
    try {
      r = n.node instanceof aa().SVGSVGElement ? new lt(n.attr([
        "x",
        "y",
        "width",
        "height"
      ])) : n.bbox();
    } catch {
      return;
    }
    const s = new R(n), i = s.translate(t, e).transform(s.inverse()), o = new Q(r.x, r.y).transform(i);
    n.dmove(o.x - r.x, o.y - r.y);
  }), this;
}
function ih(t) {
  return this.dmove(t, 0);
}
function oh(t) {
  return this.dmove(0, t);
}
function ah(t, e = this.bbox()) {
  return t == null ? e.height : this.size(e.width, t, e);
}
function ch(t = 0, e = 0, n = this.bbox()) {
  const r = t - n.x, s = e - n.y;
  return this.dmove(r, s);
}
function hh(t, e, n = this.bbox()) {
  const r = re(this, t, e, n), s = r.width / n.width, i = r.height / n.height;
  return this.children().forEach((o) => {
    const a = new Q(n).transform(new R(o).inverse());
    o.scale(s, i, a.x, a.y);
  }), this;
}
function lh(t, e = this.bbox()) {
  return t == null ? e.width : this.size(t, e.height, e);
}
function uh(t, e = this.bbox()) {
  return t == null ? e.x : this.move(t, e.y, e);
}
function dh(t, e = this.bbox()) {
  return t == null ? e.y : this.move(e.x, t, e);
}
var Nr = class extends bt {
  constructor(t, e = t) {
    super(W("g", t), e);
  }
};
L(Nr, gi);
N({ Container: { group: G(function() {
  return this.put(new Nr());
}) } });
Y(Nr, "G");
var on = class extends bt {
  constructor(t, e = t) {
    super(W("a", t), e);
  }
  target(t) {
    return this.attr("target", t);
  }
  to(t) {
    return this.attr("href", t, qe);
  }
};
L(on, gi);
N({
  Container: { link: G(function(t) {
    return this.put(new on()).to(t);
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
      return e || (e = new on(), this.wrap(e)), typeof t == "function" ? t.call(e, e) : e.to(t), this;
    },
    linker() {
      const t = this.parent();
      return t && t.node.nodeName.toLowerCase() === "a" ? t : null;
    }
  }
});
Y(on, "A");
var Qn = class extends bt {
  constructor(t, e = t) {
    super(W("mask", t), e);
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
  Container: { mask: G(function() {
    return this.defs().put(new Qn());
  }) },
  Element: {
    masker() {
      return this.reference("mask");
    },
    maskWith(t) {
      const e = t instanceof Qn ? t : this.parent().mask().add(t);
      return this.attr("mask", "url(#" + e.id() + ")");
    },
    unmask() {
      return this.attr("mask", null);
    }
  }
});
Y(Qn, "Mask");
var yi = class extends Nt {
  constructor(t, e = t) {
    super(W("stop", t), e);
  }
  update(t) {
    return (typeof t == "number" || t instanceof B) && (t = {
      offset: arguments[0],
      color: arguments[1],
      opacity: arguments[2]
    }), t.opacity != null && this.attr("stop-opacity", t.opacity), t.color != null && this.attr("stop-color", t.color), t.offset != null && this.attr("offset", new B(t.offset)), this;
  }
};
N({ Gradient: { stop: function(t, e, n) {
  return this.put(new yi()).update(t, e, n);
} } });
Y(yi, "Stop");
function fh(t, e) {
  if (!t) return "";
  if (!e) return t;
  let n = t + "{";
  for (const r in e) n += qs(r) + ":" + e[r] + ";";
  return n += "}", n;
}
var tr = class extends Nt {
  constructor(t, e = t) {
    super(W("style", t), e);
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
    return this.addText(fh(t, e));
  }
};
N("Dom", {
  style(t, e) {
    return this.put(new tr()).rule(t, e);
  },
  fontface(t, e, n) {
    return this.put(new tr()).font(t, e, n);
  }
});
Y(tr, "Style");
var Pr = class extends St {
  constructor(t, e = t) {
    super(W("textPath", t), e);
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
  Container: { textPath: G(function(t, e) {
    return t instanceof St || (t = this.text(t)), t.path(e);
  }) },
  Text: {
    path: G(function(t, e = !0) {
      const n = new Pr();
      t instanceof be || (t = this.defs().path(t)), n.attr("href", "#" + t, qe);
      let r;
      if (e) for (; r = this.node.firstChild; ) n.node.appendChild(r);
      return this.put(n);
    }),
    textPath() {
      return this.findOne("textPath");
    }
  },
  Path: {
    text: G(function(t) {
      return t instanceof St || (t = new St().addTo(this.parent()).text(t)), t.path(this);
    }),
    targets() {
      return Ye(this.node, "href", "textPath");
    }
  }
});
Pr.prototype.MorphArray = Ut;
Y(Pr, "TextPath");
var bi = class extends ut {
  constructor(t, e = t) {
    super(W("use", t), e);
  }
  use(t, e) {
    return this.attr("href", (e || "") + "#" + t, qe);
  }
};
N({ Container: { use: G(function(t, e) {
  return this.put(new bi()).use(t, e);
}) } });
Y(bi, "Use");
L([
  Ar,
  Ir,
  mn,
  Ne,
  rn
], ct("viewbox"));
L([
  Pe,
  Ue,
  He,
  be
], ct("marker"));
L(St, ct("Text"));
L(be, ct("Path"));
L(kr, ct("Defs"));
L([St, yn], ct("Tspan"));
L([
  gn,
  pn,
  Fe,
  zt
], ct("radius"));
L(Be, ct("EventTarget"));
L(fe, ct("Dom"));
L(Nt, ct("Element"));
L(ut, ct("Shape"));
L([bt, si], ct("Container"));
L(Fe, ct("Gradient"));
L(zt, ct("Runner"));
Rt.extend(mo());
Pc([
  B,
  It,
  lt,
  R,
  de,
  Ht,
  Ut,
  Q
]);
Cc();
const Ae = 2 * Math.PI;
function At(t, e) {
  return { x: t, y: e };
}
function Tt(t, e, n) {
  return At(t.x + (e.x - t.x) * n, t.y + (e.y - t.y) * n);
}
function en(t, e, n, r) {
  return { kind: "cubic", start: t, first: e, second: n, end: r };
}
function Oe(t, e) {
  return en(t, t, e, e);
}
function ph(t, e, n, r, s, i, o) {
  if (n = Math.abs(n), r = Math.abs(r), !n || !r || t.x === e.x && t.y === e.y) return Oe(t, e);
  const a = s * Math.PI / 180, h = Math.cos(a), d = Math.sin(a), f = (t.x - e.x) / 2, c = (t.y - e.y) / 2;
  let l = (h * f + d * c) / n, u = (-d * f + h * c) / r;
  const b = Math.max(1, Math.hypot(l, u));
  n *= b, r *= b, l /= b, u /= b;
  const m = l * l + u * u, y = (i === o ? -1 : 1) * Math.sqrt(Math.max(0, (1 - m) / m)), x = y * u, v = -y * l, $ = At(n * h, n * d), O = At(-r * d, r * h), p = At(
    (t.x + e.x) / 2 + x * $.x + v * O.x,
    (t.y + e.y) / 2 + x * $.y + v * O.y
  ), g = Math.atan2(u - v, l - x);
  let w = Math.atan2(-u - v, -l - x) - g;
  return o && w < 0 && (w += Ae), !o && w > 0 && (w -= Ae), { kind: "arc", start: t, end: e, center: p, axisX: $, axisY: O, angle: g, sweep: w };
}
function mh(t) {
  const e = [];
  let n = At(0, 0), r = n, s, i;
  for (const o of new Ut(t)) {
    const a = o[0], h = o.slice(1), d = (l) => At(h[l], h[l + 1]);
    let f, c;
    switch (a) {
      case "M":
        r = d(0), f = { kind: "move", end: r };
        break;
      case "H":
        f = Oe(n, At(h[0], n.y));
        break;
      case "V":
        f = Oe(n, At(n.x, h[0]));
        break;
      case "L":
        f = Oe(n, d(0));
        break;
      case "Z":
        f = Oe(n, r);
        break;
      case "C":
        f = en(n, d(0), d(2), d(4));
        break;
      case "S":
        f = en(n, s ? Tt(s, n, 2) : n, d(0), d(2));
        break;
      case "Q":
      case "T": {
        const l = d(a === "Q" ? 2 : 0);
        c = a === "Q" ? d(0) : i ? Tt(i, n, 2) : n, f = en(n, Tt(n, c, 2 / 3), Tt(l, c, 2 / 3), l);
        break;
      }
      case "A":
        f = ph(n, d(5), h[0], h[1], h[2], h[3], h[4]);
        break;
      default:
        continue;
    }
    e.push(f), s = a === "C" || a === "S" ? f.second : void 0, i = c, n = f.end;
  }
  return e;
}
function gh(t, e) {
  return At(
    t.center.x + t.axisX.x * Math.cos(e) + t.axisY.x * Math.sin(e),
    t.center.y + t.axisX.y * Math.cos(e) + t.axisY.y * Math.sin(e)
  );
}
function yh(t, e, n, r) {
  const s = -t + 3 * e - 3 * n + r, i = 2 * (t - 2 * e + n), o = e - t;
  if (Math.abs(s) < Number.EPSILON * Math.max(1, Math.abs(i), Math.abs(o))) return i ? [-o / i] : [];
  const a = i * i - 4 * s * o;
  if (a < 0) return [];
  const h = Math.sqrt(a);
  return [(-i - h) / (2 * s), (-i + h) / (2 * s)];
}
function bh(t, e) {
  const n = Tt(t.start, t.first, e), r = Tt(t.first, t.second, e), s = Tt(t.second, t.end, e);
  return Tt(Tt(n, r, e), Tt(r, s, e), e);
}
function wh(t) {
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, s = -1 / 0;
  function i(o) {
    e = Math.min(e, o.x), r = Math.max(r, o.x), n = Math.min(n, o.y), s = Math.max(s, o.y);
  }
  t.length || i(At(0, 0));
  for (const o of t)
    if (i(o.end), o.kind !== "move") {
      i(o.start);
      for (const a of ["x", "y"])
        if (o.kind === "cubic")
          for (const h of yh(o.start[a], o.first[a], o.second[a], o.end[a]))
            h > 0 && h < 1 && i(bh(o, h));
        else {
          const h = Math.atan2(o.axisY[a], o.axisX[a]);
          for (const d of [h, h + Math.PI])
            (Math.sign(o.sweep) * (d - o.angle) % Ae + Ae) % Ae <= Math.abs(o.sweep) && i(gh(o, d));
        }
    }
  return { x: e, y: n, x2: r, y2: s, width: r - e, height: s - n, cx: (e + r) / 2, cy: (n + s) / 2 };
}
function xh(t) {
  return wh(mh(t));
}
const _h = 10, Vt = (t) => String(Math.round(t * 1e3) / 1e3);
function Zr(t, e, n = _h) {
  const r = Math.max(0, Number(t) || 0), s = Math.max(0, Number(e) || 0), i = Math.max(0, Math.min(Number(n) || 0, r / 2, s / 2));
  if (!i) return `M 0 0 H ${Vt(r)} V ${Vt(s)} H 0 Z`;
  const o = Vt(i), a = (h, d) => `A ${o} ${o} 0 0 1 ${Vt(h)} ${Vt(d)}`;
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
  path: Zr(100, 60),
  defaultWidth: 100,
  defaultHeight: 60,
  hasRounding: !0,
  viewBox: "0 0 100 60",
  pathAt: (t, e) => Zr(t, e)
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
function vh() {
  return Array.from(nt.keys());
}
const Kt = "0.6s cubic-bezier(0.4, 0, 0.2, 1) both", kh = {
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
function Sh() {
  return { ...kh };
}
function U(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
const $h = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i, Oh = /^https?:\/\/[^\s]+$/i, wi = 2e3, Th = /^[A-Za-z0-9_-]{1,64}$/;
function an(t, e) {
  if (typeof e != "string") return;
  const n = e.trim().toLowerCase();
  return t.find((r) => r.toLowerCase() === n);
}
function K(t, e, n) {
  switch (t.type) {
    case "string":
      return e === null && t.nullable ? null : typeof e != "string" ? `${n} must be a string.` : e.length > t.maxLength ? `${n} must be at most ${t.maxLength} characters.` : t.minLength && e.trim().length < t.minLength ? `${n} must not be empty.` : null;
    case "number":
      return typeof e != "number" || !Number.isFinite(e) || e < t.min || e > t.max ? `${n} must be a number from ${t.min} to ${t.max}.` : null;
    case "boolean":
      return typeof e == "boolean" ? null : `${n} must be true or false.`;
    case "enum":
      return e === null && t.nullable || (t.caseless ? an(t.values, e) : t.values.find((s) => s === e)) !== void 0 ? null : `${n} must be one of: ${t.values.join(", ")}.`;
    case "shape": {
      if (e && typeof e == "object" && !Array.isArray(e)) {
        const r = ur(e);
        return r.ok ? null : `${n} is not a usable custom shape: ${r.message}`;
      }
      return an(t.values, e) !== void 0 ? null : `${n} must be one of: ${t.values.join(", ")} (or a custom shape {name, d, fillRule}).`;
    }
    case "list":
      return Array.isArray(e) && e.every((r) => typeof r == "string" && t.values.includes(r)) && new Set(e).size === e.length ? null : `${n} must be a list of different values from: ${t.values.join(", ")} (or an empty list).`;
    case "color":
      return typeof e == "string" && $h.test(e.trim()) ? null : `${n} must be a colour such as #336699 or rgb(51, 102, 153).`;
    case "point":
      return U(e) && Object.keys(e).every((r) => r === "x" || r === "y") && [e.x, e.y].every((r) => typeof r == "number" && Number.isFinite(r) && Math.abs(r) <= 1e6) ? null : `${n} must be a point {x, y} with numbers from -1000000 to 1000000.`;
    case "object":
      return U(e) ? null : `${n} must be an object.`;
    case "url":
      return e === null && t.nullable || typeof e == "string" && e.length <= wi && Oh.test(e.trim()) ? null : `${n} must be an http or https address${t.nullable ? ", or null to remove it" : ""}.`;
    case "id":
      return e === null && t.nullable || typeof e == "string" && Th.test(e) ? null : `${n} must be 1 to 64 letters, digits, _ or -${t.nullable ? ", or null" : ""}.`;
    case "custom":
      return t.check(e, n);
  }
}
function kt(t) {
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
      return { oneOf: [{ type: "string", enum: [...t.values] }, Mh()] };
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
        maxLength: wi,
        pattern: "^https?://\\S+$",
        description: "An http or https address."
      };
    case "id":
      return { type: t.nullable ? ["string", "null"] : "string", pattern: "^[A-Za-z0-9_-]{1,64}$" };
    case "custom":
      return t.schema;
  }
}
function Mh() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["name", "d"],
    description: "A custom shape: one SVG path (several closed parts and holes allowed, no markup), as shapes.generate or shapes.list return it.",
    properties: {
      name: { type: "string", minLength: 1, maxLength: Sn.maxName },
      d: { type: "string", minLength: 1, maxLength: Sn.maxInput, description: "Path data: commands and plain numbers only." },
      fillRule: { type: "string", enum: ["nonzero", "evenodd"], description: "evenodd when the shape has holes." },
      ref: {
        type: "object",
        additionalProperties: !1,
        required: ["id"],
        description: "The shape library entry it came from.",
        properties: { id: { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" }, name: { type: "string", maxLength: Sn.maxName } }
      }
    }
  };
}
function Ah(t) {
  return Array.isArray(t.oneOf) && t.oneOf[0]?.type === "string" && t.oneOf[0]?.enum ? { ...t.oneOf[0], ...Object.fromEntries(Object.entries(t).filter(([e]) => e !== "oneOf")) } : t;
}
const Ih = {}, Vu = ["linear", "radial"], Ku = Object.freeze({ minStops: 2, maxStops: 8 }), Zu = ["e0", "e1", "e2", "e3", "e4"], Ju = Object.freeze({
  e0: [],
  e1: [{ dx: 0, dy: 1, blur: 1, opacity: 0.08 }, { dx: 0, dy: 4, blur: 6, opacity: 0.08 }],
  e2: [{ dx: 0, dy: 2, blur: 2, opacity: 0.08 }, { dx: 0, dy: 8, blur: 12, opacity: 0.1 }],
  e3: [{ dx: 0, dy: 3, blur: 3, opacity: 0.1 }, { dx: 0, dy: 14, blur: 20, opacity: 0.12 }],
  e4: [{ dx: 0, dy: 4, blur: 4, opacity: 0.12 }, { dx: 0, dy: 22, blur: 32, opacity: 0.14 }]
}), Qu = 4, cn = [100, 200, 300, 400, 500, 600, 700, 800, 900], Eh = ["normal", "italic"], Jr = ["none", "uppercase", "lowercase", "capitalize"], Nh = ["proportional", "tabular"], Yt = Object.freeze({
  /** letterSpacing in em: -0.1 (tight display titles) to 1 (tracked kickers). */
  letterSpacingMin: -0.1,
  letterSpacingMax: 1,
  /** lineHeight as a multiple of the font size (the engine's default is 1.3). */
  lineHeightMin: 0.8,
  lineHeightMax: 3
}), er = ["meet", "slice", "none"], nr = [
  "xMinYMin",
  "xMidYMin",
  "xMaxYMin",
  "xMinYMid",
  "xMidYMid",
  "xMaxYMid",
  "xMinYMax",
  "xMidYMax",
  "xMaxYMax"
], gt = Object.freeze({
  /** Characters of markup one artwork note may hold, after sanitizing. */
  maxChars: 12e4,
  maxElements: 1500,
  maxTokens: 16,
  /** A token name: data-sb-token-fill="sky" etc. */
  tokenName: /^[a-z][a-z0-9-]{0,23}$/
}), xi = Object.freeze([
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
]), Qr = [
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
], td = ["canvas", "portable", "designTools"], ed = 3 * 1024 * 1024, ae = (t) => ({
  store: (e, n) => {
    e[t] = n;
  }
});
function Ph(t) {
  if (typeof t == "number" && cn.includes(t)) return t;
  if (typeof t == "string") {
    const e = t.trim().toLowerCase();
    if (e === "bold") return 700;
    const n = Number(e);
    if (cn.includes(n)) return n;
  }
  return 400;
}
const ts = (t, e, n) => typeof t == "number" && Number.isFinite(t) && t >= e && t <= n, Ch = {
  fontWeight: {
    spec: () => ({
      type: "custom",
      check: (t, e) => typeof t == "number" && cn.includes(t) ? null : `${e} must be a font weight from 100 to 900 in steps of 100 (400 is regular, 700 bold).`,
      schema: { type: "integer", enum: [...cn] }
    }),
    description: "Font weight, 100 to 900 in steps of 100 (400 regular, 600 semibold, 700 bold, 800 extra bold).",
    ...ae("fontWeight"),
    read: (t) => Ph(t.fontWeight)
  },
  fontStyle: {
    spec: () => ({ type: "enum", values: Eh }),
    description: "normal or italic.",
    ...ae("fontStyle"),
    read: (t) => t.fontStyle === "italic" ? "italic" : "normal"
  },
  letterSpacing: {
    spec: () => ({ type: "number", min: Yt.letterSpacingMin, max: Yt.letterSpacingMax }),
    description: "Space added between letters, in em: 0 is the font's own spacing, 0.08 to 0.14 suits tracked small capitals, -0.02 tight display titles.",
    ...ae("letterSpacing"),
    read: (t) => ts(t.letterSpacing, Yt.letterSpacingMin, Yt.letterSpacingMax) ? t.letterSpacing : 0
  },
  lineHeight: {
    spec: () => ({ type: "number", min: Yt.lineHeightMin, max: Yt.lineHeightMax }),
    description: "Distance between lines as a multiple of the font size (1.3 by default).",
    ...ae("lineHeight"),
    read: (t) => ts(t.lineHeight, Yt.lineHeightMin, Yt.lineHeightMax) ? t.lineHeight : 1.3
  },
  textTransform: {
    spec: () => ({ type: "enum", values: Jr }),
    description: "Draw the text in capitals (uppercase), small letters (lowercase) or with each word capitalized. The stored text is kept as written.",
    ...ae("textTransform"),
    read: (t) => Jr.includes(t.textTransform) ? t.textTransform : "none"
  },
  numeric: {
    spec: () => ({ type: "enum", values: Nh }),
    description: "tabular draws every figure the same width, so numbers in a column or a counting stat line up.",
    ...ae("numeric"),
    read: (t) => t.numeric === "tabular" ? "tabular" : "proportional"
  }
}, rr = "http://www.w3.org/2000/svg", sr = "http://www.w3.org/1999/xlink", jh = new Set(xi), Lh = /* @__PURE__ */ new Set(["title", "desc"]), Rh = /* @__PURE__ */ new Set([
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
]), ir = {
  "data-sb-token-fill": null,
  "data-sb-token-stroke": null,
  "data-sb-token-stop": "stop"
}, zh = /^#[A-Za-z_][\w.-]{0,127}$/, es = /url\(\s*([^)]*?)\s*\)/gi, Dh = /^#[A-Za-z_][\w.-]{0,127}$/, qh = /^[A-Za-z_][\w.-]{0,127}$/, Yh = /(javascript|vbscript)\s*:|data\s*:|expression\s*\(|@import|<!|<\?/i, Bh = /^[A-Za-z_][\w:.-]*$/, ns = /([^\s=/>]+)\s*=\s*("([^"]*)"|'([^']*)')/y, rs = 64, ss = gt.maxChars * 2;
class Cr extends Error {
}
const j = (t) => {
  throw new Cr(t);
}, is = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
function os(t, e) {
  return t.replace(/&([^;\s&]{1,12});|&/g, (n, r) => {
    if (!r) return j(`Artwork has a bare "&" in ${e}; write it as &amp;.`);
    if (is[r] !== void 0) return is[r];
    const s = /^#(x[0-9a-f]{1,6}|[0-9]{1,7})$/i.exec(r);
    if (s) {
      const i = s[1][0].toLowerCase() === "x" ? parseInt(s[1].slice(1), 16) : parseInt(s[1], 10);
      if (i > 0 && i <= 1114111 && !(i >= 55296 && i <= 57343)) return String.fromCodePoint(i);
    }
    return j(`Artwork uses the entity ${n} in ${e}, which is not allowed.`);
  });
}
const Fh = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), Hh = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function _i(t) {
  let e = 0;
  const n = [], r = [];
  let s = 0;
  const i = t.length;
  for (; e < i; ) {
    const o = t.indexOf("<", e), a = o === -1 ? i : o;
    if (a > e) {
      const m = t.slice(e, a), y = r[r.length - 1];
      m.trim() && (y || j("Artwork must be one <svg> element, with nothing before or after it."), Lh.has(y.name) || j(`Artwork has words inside <${y.name}>; only <title> and <desc> may hold words.`), y.children.push({ text: os(m, `<${y.name}>`) })), e = a;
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
    let h = o + 1;
    const d = /^[^\s/>]+/.exec(t.slice(h, h + 200));
    d || j("Artwork has a tag without a name.");
    const f = d[0];
    h += f.length, Bh.test(f) || j(`Artwork has a tag with an unreadable name: <${f.slice(0, 40)}>.`), jh.has(f) || j(`Artwork may not contain <${f}>. Allowed: ${xi.join(", ")}.`), r.length === 0 && n.length > 0 && j("Artwork must be one <svg> element, with nothing before or after it."), r.length === 0 && f !== "svg" && j(`Artwork must start with <svg>, not <${f}>.`), r.length >= rs && j(`Artwork nests deeper than ${rs} levels.`), s += 1, s > gt.maxElements && j(`Artwork has more than ${gt.maxElements} elements.`);
    const c = { name: f, attrs: [], children: [] }, l = /* @__PURE__ */ new Set();
    let u = !1;
    for (; ; ) {
      for (; h < i && /\s/.test(t[h]); ) h++;
      if (h >= i && j(`Artwork has a <${f}> tag that never ends.`), t[h] === ">") {
        h++;
        break;
      }
      if (t[h] === "/" && t[h + 1] === ">") {
        h += 2, u = !0;
        break;
      }
      ns.lastIndex = h;
      const m = ns.exec(t);
      m || j(`Artwork has an attribute on <${f}> without a quoted value.`);
      const y = m[1], x = m[3] ?? m[4] ?? "";
      h += m[0].length, l.has(y) && j(`Artwork gives <${f}> the attribute ${y} twice.`), l.add(y), c.attrs.push([y, Uh(f, y, os(x, `${y} on <${f}>`))]);
    }
    const b = r[r.length - 1];
    b ? b.children.push(c) : n.push(c), u || r.push(c), e = h;
  }
  return r.length && j(`Artwork never closes <${r[r.length - 1].name}>.`), n.length !== 1 && j("Artwork must be one <svg> element."), n[0];
}
function Uh(t, e, n) {
  const r = e.toLowerCase();
  if (r.startsWith("on") && j(`Artwork may not carry event attributes (${e} on <${t}>).`), (r === "style" || r === "class") && j(`Artwork may not use ${r} attributes (on <${t}>); use presentation attributes such as fill and stroke.`), e in ir) {
    const s = ir[e];
    return s && t !== s && j(`${e} goes on <${s}> only (found on <${t}>).`), gt.tokenName.test(n) || j(`Artwork token name "${n.slice(0, 40)}" must be 1 to 24 of a-z, 0-9 and -, starting with a letter.`), n;
  }
  if (Rh.has(e) || j(`Artwork may not use the attribute ${e} (on <${t}>).`), e === "xmlns")
    return n !== rr && j(`Artwork's xmlns must be ${rr}.`), n;
  if (e === "xmlns:xlink")
    return n !== sr && j(`Artwork's xmlns:xlink must be ${sr}.`), n;
  if (e === "id")
    return qh.test(n) || j(`Artwork id "${n.slice(0, 40)}" must start with a letter or _ and use only letters, digits, _, . and -.`), n;
  if (e === "href" || e === "xlink:href")
    return zh.test(n) || j(`Artwork may link only to its own parts (#id); ${e} on <${t}> points elsewhere.`), n;
  if (Yh.test(n) && j(`Artwork's ${e} on <${t}> holds a script, data or import address, which is not allowed.`), /url\s*\(/i.test(n)) {
    for (const s of n.matchAll(es)) {
      const i = s[1].replace(/^['"]|['"]$/g, "");
      Dh.test(i) || j(`Artwork may use url() only for its own parts, as url(#id); ${e} on <${t}> points elsewhere.`);
    }
    (n.match(/url\s*\(/gi) || []).length !== (n.match(es) || []).length && j(`Artwork's ${e} on <${t}> has an unfinished url().`);
  }
  return n;
}
function vi(t) {
  const e = t.attrs.map(([r, s]) => ` ${r}="${Fh(s)}"`).join("");
  if (!t.children.length) return `<${t.name}${e}/>`;
  const n = t.children.map((r) => "text" in r ? Hh(r.text) : vi(r)).join("");
  return `<${t.name}${e}>${n}</${t.name}>`;
}
const as = (t, e) => t.attrs.find(([n]) => n === e)?.[1];
function Xh(t) {
  const e = as(t, "viewBox");
  if (e !== void 0) {
    const i = e.trim().split(/[\s,]+/).map(Number);
    return i.length !== 4 || !i.every(Number.isFinite) || i[2] <= 0 || i[3] <= 0 ? j(`Artwork's viewBox "${e.slice(0, 60)}" must be four numbers with a positive width and height.`) : i;
  }
  const n = (i) => {
    const o = as(t, i), a = o !== void 0 ? /^\s*(\d+(?:\.\d+)?)\s*(px)?\s*$/.exec(o) : null;
    return a ? Number(a[1]) : NaN;
  }, r = n("width"), s = n("height");
  return Number.isFinite(r) && Number.isFinite(s) && r > 0 && s > 0 ? [0, 0, r, s] : j("Artwork needs a viewBox (or a width and height in plain numbers) so it can be fitted to its note.");
}
function ki(t, e = /* @__PURE__ */ new Set()) {
  for (const [n, r] of t.attrs) n in ir && e.add(r);
  for (const n of t.children) "text" in n || ki(n, e);
  return e;
}
function Si(t) {
  return t.attrs.some(([e]) => e === "xlink:href") || t.children.some((e) => !("text" in e) && Si(e));
}
function nd(t) {
  try {
    return _i(t);
  } catch (e) {
    if (e instanceof Cr) return null;
    throw e;
  }
}
function $i(t) {
  if (typeof t != "string" || !t.trim()) return { ok: !1, message: "Artwork must be SVG markup: one <svg> element." };
  if (t.length > ss) return { ok: !1, message: `Artwork is longer than ${ss} characters.` };
  try {
    const e = _i(t.replace(/^﻿/, "")), n = Xh(e), r = ki(e);
    r.size > gt.maxTokens && j(`Artwork uses ${r.size} token names; at most ${gt.maxTokens} are allowed.`);
    const s = e.attrs.filter(([o]) => o !== "xmlns" && o !== "xmlns:xlink");
    e.attrs = [["xmlns", rr], ...Si(e) ? [["xmlns:xlink", sr]] : [], ...s];
    const i = vi(e);
    return i.length > gt.maxChars && j(`Artwork is ${i.length} characters once cleaned; at most ${gt.maxChars} are allowed.`), { ok: !0, svg: i, viewBox: n };
  } catch (e) {
    if (e instanceof Cr) return { ok: !1, message: e.message };
    throw e;
  }
}
const Gh = ["section", "slot", "index", "manual"], Wh = /^[A-Za-z0-9_-]{1,64}$/, Vh = /^[a-z0-9-]{1,40}$/, Kh = (t) => !!t && typeof t == "object" && !Array.isArray(t);
function Oi(t, e) {
  if (t === null) return null;
  if (!Kh(t)) return `${e} must be an object {section, slot, index?, manual?}, or null.`;
  const n = Object.keys(t).filter((r) => !Gh.includes(r));
  return n.length ? `${e} has an unknown field: ${n.join(", ")}.` : typeof t.section != "string" || !Wh.test(t.section) ? `${e}.section must be 1 to 64 letters, digits, _ or -.` : typeof t.slot != "string" || !Vh.test(t.slot) ? `${e}.slot must be 1 to 40 of a-z, 0-9 and -.` : t.index !== void 0 && !(Number.isInteger(t.index) && t.index >= 0 && t.index <= 999) ? `${e}.index must be a whole number from 0 to 999.` : t.manual !== void 0 && typeof t.manual != "boolean" ? `${e}.manual must be true or false.` : null;
}
const Zh = (t) => t !== null && Oi(t, "part") === null, Jh = ["svg", "fit", "align", "tokens"];
function Qh(t, e) {
  if (t === null) return null;
  if (!U(t)) return `${e} must be an object {svg, fit?, align?, tokens?}, or null.`;
  const n = Object.keys(t).filter((s) => !Jh.includes(s));
  if (n.length) return `${e} has an unknown field: ${n.join(", ")}.`;
  if (t.fit !== void 0 && !er.includes(t.fit)) return `${e}.fit must be one of: ${er.join(", ")}.`;
  if (t.align !== void 0 && !nr.includes(t.align)) return `${e}.align must be one of: ${nr.join(", ")}.`;
  if (t.tokens !== void 0) {
    if (!U(t.tokens)) return `${e}.tokens must be an object of token names and colors.`;
    const s = Object.entries(t.tokens);
    if (s.length > gt.maxTokens) return `${e}.tokens may name at most ${gt.maxTokens} tokens.`;
    for (const [i, o] of s) {
      if (!gt.tokenName.test(i)) return `${e}.tokens has the name "${i.slice(0, 40)}"; a token name is 1 to 24 of a-z, 0-9 and -, starting with a letter.`;
      const a = K({ type: "color" }, o, `${e}.tokens.${i}`);
      if (a) return a;
    }
  }
  if (typeof t.svg != "string") return `${e}.svg must be SVG markup: one <svg> element.`;
  const r = $i(t.svg);
  return r.ok ? null : `${e}.svg is not usable: ${r.message}`;
}
function tl() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["svg"],
    properties: {
      svg: {
        type: "string",
        maxLength: gt.maxChars,
        description: "One <svg> element with a viewBox: paths, shapes, gradients, clip paths, masks and filters only. No script, style, class, text, image or links outside it."
      },
      fit: { type: "string", enum: [...er], description: "meet shows it whole (the default), slice fills the note and crops, none stretches." },
      align: { type: "string", enum: [...nr], description: "Where it sits when it does not fill the note (default xMidYMid)." },
      tokens: {
        type: "object",
        description: "Colors for the markup's token slots (data-sb-token-fill, -stroke, -stop), by token name.",
        additionalProperties: { type: "string", maxLength: 64 }
      }
    }
  };
}
function el() {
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
const nl = {
  artwork: {
    spec: () => ({ type: "custom", check: Qh, schema: tl() }),
    description: "Vector artwork that fills the note: {svg, fit?, align?, tokens?}. The markup is checked and kept as drawn; tokens recolor its token slots. null takes it off. Reads give its fit, alignment, tokens, viewBox and size, not the markup.",
    store: (t, e) => {
      if (e === null) {
        delete t.svgContent, delete t.artwork;
        return;
      }
      const n = $i(e.svg);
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
      return !U(e) || typeof t.svgContent != "string" ? null : { fit: e.fit, align: e.align, tokens: { ...e.tokens || {} }, viewBox: Array.isArray(e.viewBox) ? [...e.viewBox] : null, chars: t.svgContent.length };
    }
  },
  role: {
    spec: () => ({ type: "enum", values: Qr, nullable: !0 }),
    description: "What the note is in an infographic (title, stat, chart-mark, icon, art, source and so on). Kept in exports so design tools and screen readers can find it. null for none.",
    store: (t, e) => {
      e === null ? delete t.sbRole : t.sbRole = e;
    },
    read: (t) => Qr.includes(t.sbRole) ? t.sbRole : null
  },
  part: {
    spec: () => ({ type: "custom", check: Oi, schema: el() }),
    description: "Which section of an infographic component the note belongs to, and its slot there: {section, slot, index?, manual?}. manual: a person placed it by hand, so a reflow keeps it. null for none.",
    store: (t, e) => {
      e === null ? delete t.sbPart : t.sbPart = { section: e.section, slot: e.slot, ...e.index !== void 0 ? { index: e.index } : {}, ...e.manual !== void 0 ? { manual: e.manual } : {} };
    },
    read: (t) => Zh(t.sbPart) ? { ...t.sbPart } : null
  }
}, or = Object.freeze({
  color: "showColorTab",
  text: "showTextTab",
  shape: "showShapeTab",
  picture: "showImageTab",
  effects: "showEffectTab",
  ask: "showAITab"
}), cs = Object.keys(or), dt = (t) => ({
  store: (e, n) => {
    e[t] = n;
  },
  read: (e) => e[t]
}), rl = ["solid", "dashed", "dotted", "combo"], sl = Object.freeze(["dropShadow", "blur", "outline", "postItNote", "pencil"]), il = ["front", "back"], ol = ["left", "middle", "right"], al = ["top", "middle", "bottom"], H = {
  text: { spec: () => ({ type: "string", maxLength: 1e4 }), description: "The note's text.", ...dt("text") },
  shape: {
    spec: (t) => ({ type: "shape", values: t.shapes }),
    description: "A shape registered with the engine (custom shapes read back as custom:<name>).",
    store: (t, e, n) => {
      if (delete t.ink, e && typeof e == "object") {
        const s = ur(e);
        s.ok && io(t, s.shape);
        return;
      }
      const r = an(n.shapes, e);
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
  width: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Width in canvas units.", ...dt("width") },
  height: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Height in canvas units.", ...dt("height") },
  rotationAngle: {
    spec: () => ({ type: "number", min: -360, max: 360 }),
    description: "Rotation in degrees.",
    store: (t, e) => {
      t.rotate = { ...t.rotate || {}, rotationAngle: e }, delete t.rotationAngle;
    },
    read: (t) => Number(t.rotate?.rotationAngle ?? 0)
  },
  backgroundColor: { spec: () => ({ type: "color" }), description: "Fill colour.", ...dt("backgroundColor") },
  foregroundColor: {
    spec: () => ({ type: "color" }),
    description: "Text colour.",
    store: (t, e) => {
      t.foregroundColor = e, t.fontColor = e;
    },
    read: (t) => t.fontColor ?? t.foregroundColor
  },
  borderColor: { spec: () => ({ type: "color" }), description: "Border colour.", ...dt("borderColor") },
  borderWidth: { spec: () => ({ type: "number", min: 0, max: 100 }), description: "Border width.", ...dt("borderWidth") },
  borderOpacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Border opacity from 0 to 1.", ...dt("borderOpacity") },
  borderStyle: {
    spec: () => ({ type: "enum", values: rl }),
    description: "Border line style.",
    ...dt("borderStyle")
  },
  opacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Note opacity from 0 to 1.", ...dt("opacity") },
  fontFamily: {
    spec: (t) => ({ type: "enum", values: t.fonts, caseless: !0 }),
    description: "A font this instance offers.",
    store: (t, e, n) => {
      t.fontFamily = an(n.fonts, e);
    },
    read: (t) => t.fontFamily
  },
  fontSize: { spec: () => ({ type: "number", min: 1, max: 500 }), description: "Font size.", ...dt("fontSize") },
  textXAlign: { spec: () => ({ type: "enum", values: ol }), description: "Horizontal text alignment.", ...dt("textXAlign") },
  textYAlign: { spec: () => ({ type: "enum", values: al }), description: "Vertical text alignment.", ...dt("textYAlign") },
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
    spec: () => ({ type: "list", values: cs }),
    description: "Controls left off this note's style bar: color (fill and border), text (text colour, size, alignment, font), shape, picture, effects, ask. The list replaces the note's whole list, so to hide one more, send the ones already hidden (the summary lists them) plus it. An empty list shows them all. Chat and exec can still change the note.",
    store: (t, e) => {
      for (const [n, r] of Object.entries(or)) t[r] = !e.includes(n);
    },
    read: (t) => cs.filter((e) => t[or[e]] === !1)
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
  ...Ih,
  ...Ch,
  ...nl
}, Xe = {
  order: {
    spec: { type: "enum", values: il },
    description: "Bring the note to the front or send it to the back."
  }
}, cl = [...Object.keys(H), ...Object.keys(Xe)], hl = /* @__PURE__ */ new Set(["text", "shape", "x", "y", "width", "height"]), jr = Object.keys(H).filter((t) => !hl.has(t)), we = [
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
], bn = {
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
}, Ti = ["left", "right", "above", "below", "center"], Mi = ["row", "column", "grid"], ll = ["align-left", "align-center", "align-right", "align-top", "align-middle", "align-bottom"], ul = ["distribute-horizontal", "distribute-vertical"], Lr = ["row", "column", "grid", "circle", ...ll, ...ul, "tidy", "tree"], Rr = ["text", "sticky"], dl = 75, fl = Object.freeze({ x: 20, y: 20 }), pl = Object.freeze({
  operationsPerPlan: 50,
  notesPerAdd: 20,
  notesPerSlate: 1e3,
  connectorsPerOperation: 400,
  connectorsPerSlate: 5e3
}), En = /^(?!__free_)[A-Za-z0-9_-]{1,64}$/, hs = 200, ml = Object.freeze([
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
function wn(t = {}) {
  return {
    shapes: [...t.shapes ?? vh()],
    fonts: [...t.fonts ?? ml],
    animations: Object.keys(Sh()),
    effects: [...sl]
  };
}
function xn(t = {}) {
  return { ...pl, ...t.limits || {} };
}
class tt extends Error {
  constructor(e, n, r, s) {
    super(r), this.name = "OperationPlanError", this.code = e, this.status = n, s && (this.details = s);
  }
}
const gl = ["bezier", "orthogonal", "straight", "linear", "curved"], yl = ["cubic", "quadratic"], bl = ["solid", "dashed", "dotted"], wl = ["follow", "pinned"], ls = ["follow", "pinned", "top", "right", "bottom", "left"], Xt = {
  label: { spec: { type: "string", maxLength: 500 }, description: "Text shown on the connector." },
  lineColor: { spec: { type: "color" }, description: "Line colour." },
  lineWidth: { spec: { type: "number", min: 0.1, max: 100 }, description: "Line width." },
  lineOpacity: { spec: { type: "number", min: 0, max: 1 }, description: "Line opacity from 0 to 1." },
  lineType: { spec: { type: "enum", values: gl }, description: "Path style." },
  lineCurveType: { spec: { type: "enum", values: yl }, description: "Curve type." },
  lineCurviness: { spec: { type: "number", min: 0, max: 1 }, description: "How much the line bends." },
  lineDash: { spec: { type: "enum", values: bl }, description: "Solid, dashed or dotted line." },
  labelPosition: {
    spec: { type: "number", min: 0.05, max: 0.95 },
    description: "Where the label sits along the line, from near its start (0.05) to near its end (0.95); the middle (0.5) when unset."
  },
  showParentArrow: { spec: { type: "boolean" }, description: "Arrowhead at the starting note." },
  showChildArrow: { spec: { type: "boolean" }, description: "Arrowhead at the far end." },
  ends: {
    spec: { type: "enum", values: wl },
    description: "Both ends that are on notes: follow (each end takes the shortest way round its note as things move) or pinned (each end stays at the spot on its note's edge that faces the line's other end, where a following end sits)."
  },
  fromEnd: {
    spec: { type: "enum", values: ls },
    description: "The starting end: follow, pinned (at the spot on the note's edge facing the line's other end), or pinned to the middle of the note's top, right, bottom or left side."
  },
  toEnd: {
    spec: { type: "enum", values: ls },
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
}, zr = ["ends", "fromEnd", "toEnd", "toNote", "fromNote", "toPoint", "fromPoint"], Dr = Object.keys(Xt).filter((t) => !zr.includes(t)), Nn = { lineColor: "#333333", lineWidth: 3, lineType: "bezier" }, je = "__free_", Ai = ["linear", "radial"], Ii = ["horizontal", "vertical", "diagonal"], qr = ["cover", "contain", "repeat"], hn = 0.8, Ei = /^(https:\/\/[A-Za-z0-9.-]+(:\d{1,5})?(\/[A-Za-z0-9._~!$&*+,;=:@%\/?#-]*)?|\/(?!\/)[A-Za-z0-9._~%\/-]+)$/, Ni = 2e3;
function xl(t) {
  return typeof t == "string" && t.length <= Ni && Ei.test(t) && !/(^|\/)\.\.(\/|$)/.test(t);
}
const Ve = (t) => ({
  store: (e, n) => {
    e.options[t] = n;
  }
}), us = (t) => ({
  store: (e, n) => {
    e.options.viewPort = { ...e.options.viewPort || {}, [t]: n };
  }
}), pe = {
  name: { spec: { type: "string", minLength: 1, maxLength: 200 }, description: "The slate's name.", ...Ve("name") },
  description: { spec: { type: "string", maxLength: 5e3 }, description: "The slate's description.", ...Ve("description") },
  background: {
    spec: { type: "object" },
    description: "Canvas background: {color, gradient?: {type, colors, direction?, angle?}} or {color, picture: {url, fit?, dim?}}. A picture is an https address or a file this app stored; dim (0 to 0.8) lays the color over it so notes stay readable.",
    store: (t, e) => {
      const n = { ...t.options.containerStyle || {}, ...Tl(e) };
      delete n.backgroundEffect;
      for (const s of Object.keys(n)) n[s] === void 0 && delete n[s];
      t.options.containerStyle = n;
      const r = t.options.style;
      if (U(r) && typeof r.id == "string") {
        const s = { ...U(r.overrides) ? r.overrides : {}, bg: e.color }, i = Ml(e);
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
    ...Ve("mindMapMode")
  },
  autoResizeNodesBasedOnText: {
    spec: { type: "boolean" },
    description: "Notes grow to fit their text while it is typed.",
    ...Ve("autoResizeNodesBasedOnText")
  },
  showGrid: { spec: { type: "boolean" }, description: "Show the grid behind the canvas.", ...us("showGrid") },
  snapToObjects: { spec: { type: "boolean" }, description: "A dragged note snaps to the edges of its neighbours.", ...us("snapToObjects") },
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
    spec: { type: "custom", check: _l, schema: { type: ["object", "null"], description: "The infographic record the app keeps for this slate (its own schema), or null." } },
    description: "The infographic this slate is: the app's record of its sections, facts and theme, or null when it is an ordinary slate.",
    store: (t, e) => {
      e === null ? delete t.options.infographic : t.options.infographic = JSON.parse(JSON.stringify(e));
    }
  }
}, ds = 2e5;
function ar(t, e = 0) {
  if (e > 64) return !1;
  if (t === null || typeof t == "boolean" || typeof t == "string") return !0;
  if (typeof t == "number") return Number.isFinite(t);
  if (Array.isArray(t)) return t.every((n) => ar(n, e + 1));
  if (typeof t == "object") {
    const n = Object.getPrototypeOf(t);
    return n !== Object.prototype && n !== null ? !1 : Object.values(t).every((r) => ar(r, e + 1));
  }
  return !1;
}
function _l(t, e) {
  return t === null ? null : !U(t) || !ar(t) ? `${e} must be an object of plain JSON values, or null.` : JSON.stringify(t).length > ds ? `${e} must be at most ${ds} characters as JSON.` : null;
}
function Pi(t, e) {
  if (!U(t)) return [`${e} must be an object {color, gradient?}.`];
  const n = [];
  for (const s of Object.keys(t))
    s !== "color" && s !== "gradient" && s !== "picture" && n.push(`${e} has an unknown field: ${s}.`);
  const r = K({ type: "color" }, t.color, `${e}.color`);
  if (r && n.push(r), t.gradient !== void 0 && t.picture !== void 0 && n.push(`${e} is a gradient or a picture, not both.`), t.picture !== void 0 && n.push(...vl(t.picture, `${e}.picture`)), t.gradient !== void 0) {
    const s = t.gradient;
    if (!U(s)) return [...n, `${e}.gradient must be an object {type, colors, direction?, angle?}.`];
    for (const o of Object.keys(s))
      ["type", "colors", "direction", "angle"].includes(o) || n.push(`${e}.gradient has an unknown field: ${o}.`);
    s.angle !== void 0 && (typeof s.angle != "number" || !Number.isInteger(s.angle) || s.angle < 0 || s.angle > 359) && n.push(`${e}.gradient.angle must be a whole number of degrees from 0 to 359.`);
    const i = K({ type: "enum", values: Ai }, s.type, `${e}.gradient.type`);
    if (i && n.push(i), s.direction !== void 0) {
      const o = K({ type: "enum", values: Ii }, s.direction, `${e}.gradient.direction`);
      o && n.push(o);
    }
    !Array.isArray(s.colors) || s.colors.length < 2 || s.colors.length > 8 ? n.push(`${e}.gradient.colors must list 2 to 8 colours.`) : s.colors.forEach((o, a) => {
      const h = K({ type: "color" }, o, `${e}.gradient.colors[${a}]`);
      h && n.push(h);
    });
  }
  return n;
}
function vl(t, e) {
  if (!U(t)) return [`${e} must be an object {url, fit?, dim?}.`];
  const n = [];
  for (const r of Object.keys(t))
    ["url", "fit", "dim"].includes(r) || n.push(`${e} has an unknown field: ${r}.`);
  if (xl(t.url) || n.push(`${e}.url must be an https address or a file this app stored (a path such as /files/...).`), t.fit !== void 0) {
    const r = K({ type: "enum", values: qr }, t.fit, `${e}.fit`);
    r && n.push(r);
  }
  return t.dim !== void 0 && (typeof t.dim != "number" || !Number.isFinite(t.dim) || t.dim < 0 || t.dim > hn) && n.push(`${e}.dim must be a number from 0 to ${hn}.`), n;
}
const kl = /^[a-z][a-z-]{0,39}$/, Sl = ["bg", "palette", "fonts", "background"];
function $l(t, e, n) {
  if (t === null) return [];
  if (!U(t)) return [`${e} must be an object {id, overrides?, v?} or null.`];
  const r = [];
  for (const i of Object.keys(t))
    ["id", "overrides", "v"].includes(i) || r.push(`${e} has an unknown field: ${i}.`);
  (typeof t.id != "string" || !kl.test(t.id)) && r.push(`${e}.id must be a style name (lowercase letters and hyphens, at most 40).`), t.v !== void 0 && (typeof t.v != "number" || !Number.isInteger(t.v) || t.v < 1 || t.v > 1e3) && r.push(`${e}.v must be a whole number from 1 to 1000.`);
  const s = t.overrides;
  if (s === void 0) return r;
  if (!U(s)) return [...r, `${e}.overrides must be an object.`];
  for (const i of Object.keys(s))
    Sl.includes(i) || r.push(`${e}.overrides has an unknown field: ${i}.`);
  if (s.bg !== void 0) {
    const i = K({ type: "color" }, s.bg, `${e}.overrides.bg`);
    i && r.push(i);
  }
  if (s.background !== void 0) {
    const i = s.background, o = `${e}.overrides.background`;
    if (!U(i) || Object.keys(i).length !== 1 || !["gradient", "picture"].includes(Object.keys(i)[0]))
      r.push(`${o} must be {gradient} or {picture}.`);
    else {
      const a = typeof s.bg == "string" ? s.bg : "#ffffff";
      r.push(...Pi({ color: a, ...i }, o).filter((h) => !h.startsWith(`${o}.color`)));
    }
  }
  if (s.palette !== void 0 && (!Array.isArray(s.palette) || s.palette.length < 1 || s.palette.length > 12 ? r.push(`${e}.overrides.palette must list 1 to 12 colors.`) : s.palette.forEach((i, o) => {
    const a = typeof i == "string" ? i.split("-") : [i];
    a.length > 2 && r.push(`${e}.overrides.palette[${o}] must be a color or a "from-to" pair.`);
    for (const h of a) {
      const d = K({ type: "color" }, h, `${e}.overrides.palette[${o}]`);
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
const Ol = (t) => {
  const e = (t % 180 + 180) % 180;
  return e < 22.5 || e >= 157.5 ? "vertical" : e >= 67.5 && e < 112.5 ? "horizontal" : "diagonal";
};
function Tl(t) {
  const e = t.gradient, n = t.picture, r = typeof e?.angle == "number" ? e.angle : void 0;
  return {
    backgroundColor: t.color,
    backgroundColorAsGradient: !!e,
    backgroundGradientType: e?.type ?? "linear",
    backgroundGradientColors: e?.colors ?? [],
    backgroundGradientStrategy: e?.direction ?? (r !== void 0 ? Ol(r) : "horizontal"),
    backgroundGradientAngle: e?.type === "linear" ? r : void 0,
    backgroundImage: n?.url,
    backgroundSize: n ? n.fit ?? "cover" : void 0,
    backgroundDim: n && n.dim ? n.dim : void 0
  };
}
function Ml(t) {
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
function Ci() {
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
          bg: kt({ type: "color" }),
          palette: { type: "array", minItems: 1, maxItems: 12, items: { type: "string", maxLength: 64 } },
          fonts: { type: "object", additionalProperties: !1, properties: { display: { type: "string" }, body: { type: "string" } } },
          background: {
            type: "object",
            description: "The background beside bg: {gradient} or {picture}, as background takes them.",
            additionalProperties: !1,
            minProperties: 1,
            maxProperties: 1,
            properties: { gradient: ji(), picture: Li() }
          }
        }
      }
    }
  };
}
function ji() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["type", "colors"],
    properties: {
      type: { type: "string", enum: [...Ai] },
      colors: { type: "array", minItems: 2, maxItems: 8, items: kt({ type: "color" }) },
      direction: { type: "string", enum: [...Ii] },
      angle: { type: "integer", minimum: 0, maximum: 359, description: "Degrees, as CSS: 0 runs bottom to top, 90 left to right. Linear only." }
    }
  };
}
function Li() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["url"],
    properties: {
      url: { type: "string", maxLength: Ni, pattern: Ei.source, description: "An https address, or a file this app stored (/files/...)." },
      fit: { type: "string", enum: [...qr], description: "cover fills the canvas, contain shows the whole picture, repeat tiles it." },
      dim: { type: "number", minimum: 0, maximum: hn, description: "How much of the color is laid over the picture, so notes stay readable." }
    }
  };
}
function Ri() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["color"],
    properties: {
      color: kt({ type: "color" }),
      gradient: ji(),
      picture: Li()
    }
  };
}
function Al(t) {
  if (!t?.backgroundColor) return null;
  const e = t.backgroundGradientColors;
  if (!t.backgroundColorAsGradient || !Array.isArray(e) || e.length < 2) {
    if (typeof t.backgroundImage == "string" && t.backgroundImage) {
      const s = qr.includes(t.backgroundSize) ? t.backgroundSize : "cover", i = typeof t.backgroundDim == "number" && t.backgroundDim > 0 ? Math.min(t.backgroundDim, hn) : 0;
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
const Il = ["ids", "text", "match", "all", "within", "groupId"], El = ["ids", "text", "within", "groupId"];
function Jt(t, e) {
  if (!U(t)) return [`${e} must be a selector such as {ids: [...]}, {text}, {within}, {groupId} or {all: true}.`];
  const n = [];
  for (const s of Object.keys(t))
    Il.includes(s) || n.push(`${e} has an unknown field: ${s}.`);
  const r = El.filter((s) => t[s] !== void 0);
  if (r.length > 1 && n.push(`${e} must name notes one way, not by ${r.join(" and ")}.`), !r.length && t.all !== !0 && n.push(`${e} must name notes by ids, text, within, groupId or all: true.`), t.ids !== void 0 && (!Array.isArray(t.ids) || !t.ids.length || t.ids.some((s) => typeof s != "string" || !s)) && n.push(`${e}.ids must be a list of note ids.`), t.text !== void 0 && (typeof t.text != "string" || !t.text.trim()) && n.push(`${e}.text must be the text of a note.`), t.match !== void 0) {
    t.text === void 0 && n.push(`${e}.match goes with text.`);
    const s = K({ type: "enum", values: ["exact", "contains"] }, t.match, `${e}.match`);
    s && n.push(s);
  }
  if (t.all !== void 0 && t.all !== !0 && n.push(`${e}.all must be true when given.`), t.groupId !== void 0 && (typeof t.groupId != "string" || !t.groupId) && n.push(`${e}.groupId must be a group id.`), t.within !== void 0) {
    const s = t.within;
    U(s) && Object.keys(s).every((o) => ["x", "y", "width", "height"].includes(o)) && ["x", "y", "width", "height"].every((o) => typeof s[o] == "number" && Number.isFinite(s[o])) && s.width > 0 && s.height > 0 || n.push(`${e}.within must be {x, y, width, height} with a positive width and height.`);
  }
  return n;
}
function zi() {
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
const Di = ["youtube", "vimeo", "loom"], Nl = Object.freeze({
  youtube: "YouTube",
  vimeo: "Vimeo",
  loom: "Loom"
}), rd = Object.freeze([
  "https://www.youtube-nocookie.com",
  "https://player.vimeo.com",
  "https://www.loom.com"
]), Pl = Object.freeze({ width: 320, height: 180 }), mt = Object.freeze({ urlLength: 2e3, titleLength: 300, authorLength: 120, startSeconds: 86400 }), qi = /^[A-Za-z0-9_-]{11}$/, cr = /^\d{1,12}$/, hr = /^[0-9a-f]{6,20}$/i, Yi = /^[0-9a-f]{32}$/i, Cl = /* @__PURE__ */ new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be", "www.youtube-nocookie.com", "youtube-nocookie.com"]), jl = /* @__PURE__ */ new Set(["vimeo.com", "www.vimeo.com", "player.vimeo.com"]), Ll = /* @__PURE__ */ new Set(["loom.com", "www.loom.com"]);
function Yr(t) {
  if (!t) return;
  const e = String(t).trim().toLowerCase();
  let n;
  if (/^\d+$/.test(e)) n = Number(e);
  else {
    const r = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(e);
    if (!r || !r[0]) return;
    n = Number(r[1] || 0) * 3600 + Number(r[2] || 0) * 60 + Number(r[3] || 0);
  }
  return Number.isSafeInteger(n) && n > 0 && n <= mt.startSeconds ? n : void 0;
}
function Br(t) {
  return t.hostname.toLowerCase().replace(/\.$/, "");
}
function Rl(t) {
  const e = Br(t), n = t.pathname.split("/").filter(Boolean);
  let r;
  if (e === "youtu.be" ? r = n[0] : n[0] === "watch" ? r = t.searchParams.get("v") ?? void 0 : ["shorts", "embed", "live", "v"].includes(n[0]) && (r = n[1]), !r || !qi.test(r)) return null;
  const s = Yr(t.searchParams.get("t") ?? t.searchParams.get("start"));
  return { provider: "youtube", id: r, url: `https://www.youtube.com/watch?v=${r}`, ...s ? { start: s } : {} };
}
function zl(t) {
  const e = Br(t), n = t.pathname.split("/").filter(Boolean);
  let r, s;
  if (e === "player.vimeo.com") {
    if (n[0] !== "video") return null;
    r = n[1], s = t.searchParams.get("h") ?? void 0;
  } else {
    const o = n.findIndex((h) => cr.test(h));
    if (o < 0) return null;
    r = n[o];
    const a = n[o + 1];
    a && hr.test(a) && (s = a);
  }
  if (!r || !cr.test(r)) return null;
  s !== void 0 && !hr.test(s) && (s = void 0);
  const i = Yr((t.hash.match(/t=([0-9hms]+)/i) || [])[1]);
  return {
    provider: "vimeo",
    id: r,
    url: s ? `https://vimeo.com/${r}/${s}` : `https://vimeo.com/${r}`,
    ...s ? { hash: s } : {},
    ...i ? { start: i } : {}
  };
}
function Dl(t) {
  const e = t.pathname.split("/").filter(Boolean);
  if (!["share", "embed"].includes(e[0])) return null;
  const n = e[1] ? e[1].split("-").pop() : void 0;
  if (!n || !Yi.test(n)) return null;
  const r = n.toLowerCase(), s = Yr(t.searchParams.get("t"));
  return { provider: "loom", id: r, url: `https://www.loom.com/share/${r}`, ...s ? { start: s } : {} };
}
function Bi(t) {
  if (typeof t != "string") return null;
  const e = t.trim();
  if (!e || e.length > mt.urlLength || /\s/.test(e)) return null;
  let n;
  try {
    n = new URL(/^[a-z][a-z0-9+.-]*:/i.test(e) ? e : `https://${e}`);
  } catch {
    return null;
  }
  if (n.protocol !== "https:" && n.protocol !== "http:" || n.username || n.password || n.port) return null;
  const r = Br(n);
  return Cl.has(r) ? Rl(n) : jl.has(r) ? zl(n) : Ll.has(r) ? Dl(n) : null;
}
const sd = (t) => Bi(t) !== null;
function id(t, { play: e = !1 } = {}) {
  const n = e ? "1" : "0";
  switch (t?.provider) {
    case "youtube": {
      if (!qi.test(t.id)) return null;
      const r = new URLSearchParams({ autoplay: n, rel: "0", playsinline: "1", modestbranding: "1" });
      return t.start && r.set("start", String(t.start)), `https://www.youtube-nocookie.com/embed/${t.id}?${r}`;
    }
    case "vimeo": {
      if (!cr.test(t.id)) return null;
      const r = new URLSearchParams({ autoplay: n, dnt: "1" });
      return t.hash && hr.test(t.hash) && r.set("h", t.hash), `https://player.vimeo.com/video/${t.id}?${r}${t.start ? `#t=${t.start}s` : ""}`;
    }
    case "loom": {
      if (!Yi.test(t.id)) return null;
      const r = new URLSearchParams({ autoplay: n, hide_owner: "true", hideEmbedTopBar: "true" });
      return t.start && r.set("t", String(t.start)), `https://www.loom.com/embed/${t.id}?${r}`;
    }
    default:
      return null;
  }
}
const ql = /^(?:https:\/\/[^\s"'<>]+|\/sbimages\/media-posters(?:\/|%2F)(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]*)$/i, fs = (t, e) => typeof t != "string" ? void 0 : t.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, e) || void 0, ps = (t) => typeof t == "number" && Number.isFinite(t) && t > 0 && t <= 1e4 ? Math.round(t) : void 0;
function Fi(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the video's url." };
  const e = t, n = ["url", "provider", "id", "hash", "start", "title", "author", "poster", "posterWidth", "posterHeight"], r = Object.keys(e).filter((f) => !n.includes(f));
  if (r.length) return { ok: !1, message: `has fields it does not take: ${r.join(", ")}.` };
  const s = Bi(e.url);
  if (!s) return { ok: !1, message: "url must be a YouTube, Vimeo or Loom video address." };
  if (e.provider !== void 0 && e.provider !== s.provider) return { ok: !1, message: "provider does not match the url." };
  if (e.id !== void 0 && e.id !== s.id) return { ok: !1, message: "id does not match the url." };
  if (e.poster !== void 0 && (typeof e.poster != "string" || e.poster.length > mt.urlLength || !ql.test(e.poster)))
    return { ok: !1, message: "poster must be an https address or a poster this app stored (/sbimages/media-posters/...)." };
  const i = e.start === void 0 ? s.start : Number.isSafeInteger(e.start) && e.start > 0 && e.start <= mt.startSeconds ? e.start : NaN;
  if (Number.isNaN(i)) return { ok: !1, message: `start must be whole seconds from 1 to ${mt.startSeconds}.` };
  const o = fs(e.title, mt.titleLength), a = fs(e.author, mt.authorLength), h = ps(e.posterWidth), d = ps(e.posterHeight);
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
function Yl(t, e) {
  t.media = { ...e }, t.text = "", t.shape = "rectangle", t.vectorPath = "rectangle", t.shapeHint = "rectangle", t.imageFit = "cover", t.backgroundColor = "#111418", t.borderColor = "#111418", t.showTextTab = !1, e.poster ? (t.image = e.poster, t.imageOrigWidth = e.posterWidth || 480, t.imageOrigHeight = e.posterHeight || 360) : delete t.image;
}
function Bl(t) {
  const e = t?.media;
  return !e || typeof e != "object" || !Di.includes(e.provider) ? null : {
    provider: e.provider,
    url: e.url,
    ...e.title ? { title: e.title } : {},
    ...e.author ? { author: e.author } : {},
    ...e.start ? { start: e.start } : {},
    ...e.poster ? { poster: e.poster } : {}
  };
}
function od(t) {
  if (!t || !Di.includes(t.provider)) return "Video";
  const e = Nl[t.provider];
  return t.title ? `Video: ${t.title} (${e})` : `${e} video`;
}
const Mt = Object.freeze({ urlLength: 2e3, dimension: 1e4, altLength: 300 }), Fl = 320, Hl = /^(?:https:\/\/[^\s"'<>]+|\/(?:files|sbimages)\/(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]+)$/i, me = (t) => typeof t == "number" && Number.isFinite(t) && t >= 1 && t <= Mt.dimension ? Math.round(t) : void 0, Ul = (t, e) => typeof t != "string" ? void 0 : t.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, e) || void 0;
function Hi(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the photo's url, width and height." };
  const e = t, n = Object.keys(e).filter((o) => !["url", "width", "height", "alt"].includes(o));
  if (n.length) return { ok: !1, message: `has fields it does not take: ${n.join(", ")}.` };
  if (typeof e.url != "string" || e.url.length > Mt.urlLength || !Hl.test(e.url))
    return { ok: !1, message: "url must be an https address or a photo this app stored (/files/... or /sbimages/...)." };
  const r = me(e.width), s = me(e.height);
  if (!r || !s) return { ok: !1, message: `width and height must be numbers from 1 to ${Mt.dimension}.` };
  if (e.alt !== void 0 && (typeof e.alt != "string" || e.alt.length > Mt.altLength))
    return { ok: !1, message: `alt must be text of at most ${Mt.altLength} characters.` };
  const i = Ul(e.alt, Mt.altLength);
  return { ok: !0, photo: { url: e.url, width: r, height: s, ...i ? { alt: i } : {} } };
}
function Xl(t, e) {
  const n = me(t) ?? 1, r = me(e) ?? 1, s = Fl / Math.max(n, r);
  return { width: Math.max(20, Math.round(n * s)), height: Math.max(20, Math.round(r * s)) };
}
function Gl(t, e) {
  t.photo = { ...e }, t.text = "", t.shape = "rectangle", t.vectorPath = "rectangle", t.shapeHint = "rectangle", t.image = e.url, t.imageOrigWidth = e.width, t.imageOrigHeight = e.height, t.imageFit = "cover", t.showTextTab = !1;
}
function Wl(t) {
  const e = t?.photo;
  if (!e || typeof e != "object" || typeof t.image != "string" || !t.image) return null;
  const n = me(e.width), r = me(e.height);
  return !n || !r ? null : { url: t.image, width: n, height: r, ...typeof e.alt == "string" && e.alt ? { alt: e.alt } : {} };
}
const Ui = ["pen", "highlighter"];
function Fr(t) {
  const e = t?.ink;
  return !!e && typeof e == "object" && Array.isArray(e.points) && Ui.includes(e.tool);
}
const ft = Object.freeze({ points: 2e3, minSize: 1, maxSize: 64, coordinate: 1e6 }), Ie = Object.freeze({ color: "#1f2937", penSize: 4, highlighterSize: 18, highlighterOpacity: 0.35 }), Vl = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i, at = (t, e = 1) => {
  const n = 10 ** e;
  return Math.round(t * n) / n;
}, Qt = (t) => typeof t == "number" && Number.isFinite(t);
function Xi(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the stroke's points." };
  const e = t, n = Object.keys(e).filter((d) => !["points", "tool", "color", "size"].includes(d));
  if (n.length) return { ok: !1, message: `has fields it does not take: ${n.join(", ")}.` };
  const r = e.tool === void 0 ? "pen" : e.tool;
  if (!Ui.includes(r)) return { ok: !1, message: "tool must be pen or highlighter." };
  const s = e.color === void 0 ? Ie.color : e.color;
  if (typeof s != "string" || !Vl.test(s)) return { ok: !1, message: "color must be a hex color such as #1f2937." };
  const i = r === "highlighter" ? Ie.highlighterSize : Ie.penSize, o = e.size === void 0 ? i : e.size;
  if (!Qt(o) || o < ft.minSize || o > ft.maxSize)
    return { ok: !1, message: `size must be a number from ${ft.minSize} to ${ft.maxSize}.` };
  const a = e.points;
  if (!Array.isArray(a) || a.length < 1 || a.length > ft.points)
    return { ok: !1, message: `points must be a list of 1 to ${ft.points} points, each [x, y] or [x, y, pressure].` };
  const h = [];
  for (const d of a) {
    if (!Array.isArray(d) || d.length < 2 || d.length > 3 || !d.every(Qt))
      return { ok: !1, message: "each point must be [x, y] or [x, y, pressure], all numbers." };
    const [f, c, l = 0.5] = d;
    if (Math.abs(f) > ft.coordinate || Math.abs(c) > ft.coordinate)
      return { ok: !1, message: `each point must lie within ${ft.coordinate} of the origin.` };
    if (l < 0 || l > 1) return { ok: !1, message: "pressure must be from 0 to 1." };
    h.push([f, c, l]);
  }
  return { ok: !0, ink: { tool: r, color: s.toLowerCase(), size: o, points: h } };
}
function _n(t, e = 1) {
  if (t.length <= 2) return t.slice();
  const n = [t[0]];
  for (let r = 1; r < t.length - 1; r += 1) {
    const s = n[n.length - 1];
    Math.hypot(t[r][0] - s[0], t[r][1] - s[1]) >= e && n.push(t[r]);
  }
  return n.push(t[t.length - 1]), n;
}
const Ke = (t, e, n) => t === "highlighter" ? e / 2 : Math.max(0.5, e / 2 * (0.5 + n));
function Kl(t) {
  return t.length < 3 ? t : t.map((e, n) => {
    if (n === 0 || n === t.length - 1) return e;
    const r = t[n - 1], s = t[n + 1];
    return [(r[0] + 2 * e[0] + s[0]) / 4, (r[1] + 2 * e[1] + s[1]) / 4, e[2]];
  });
}
function Zl(t, e, n = "pen") {
  const r = Kl(_n(t, Math.max(0.5, e / 8))), s = (b, m, y, x, v = 8) => Array.from({ length: v + 1 }, ($, O) => {
    const p = x + Math.PI * O / v;
    return [b + Math.cos(p) * y, m + Math.sin(p) * y];
  }), i = r[0], o = r[r.length - 1];
  if (r.length < 2 || r.every((b) => Math.hypot(b[0] - i[0], b[1] - i[1]) < 0.5)) {
    const b = Ke(n, e, i[2]);
    return [...s(i[0], i[1], b, 0, 12), ...s(i[0], i[1], b, Math.PI, 12).slice(1, -1)];
  }
  const a = [], h = [];
  r.forEach((b, m) => {
    const y = r[Math.max(0, m - 1)], x = r[Math.min(r.length - 1, m + 1)];
    let v = x[0] - y[0], $ = x[1] - y[1];
    const O = Math.hypot(v, $) || 1;
    v /= O, $ /= O;
    const p = Ke(n, e, b[2]);
    a.push([b[0] - $ * p, b[1] + v * p]), h.push([b[0] + $ * p, b[1] - v * p]);
  });
  const d = (b, m) => Math.atan2(m[1] - b[1], m[0] - b[0]), f = d(r[r.length - 2], o) + Math.PI / 2, c = d(r[1], i) + Math.PI / 2, l = s(o[0], o[1], Ke(n, e, o[2]), f).slice(1, -1), u = s(i[0], i[1], Ke(n, e, i[2]), c).slice(1, -1);
  return [...a, ...l, ...h.reverse(), ...u];
}
function ms(t, e = 0, n = 0) {
  const r = t.length;
  if (r < 3) return "";
  const s = (d) => t[(d + r) % r], i = (d, f) => [(d[0] + f[0]) / 2 - e, (d[1] + f[1]) / 2 - n], o = (d) => `${at(d, 2)}`, a = i(s(0), s(1)), h = [`M${o(a[0])} ${o(a[1])}`];
  for (let d = 1; d <= r; d += 1) {
    const f = s(d), c = i(s(d), s(d + 1));
    h.push(`Q${o(f[0] - e)} ${o(f[1] - n)} ${o(c[0])} ${o(c[1])}`);
  }
  return h.join("") + "Z";
}
function Jl(t) {
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, s = -1 / 0;
  for (const [i, o] of t)
    i < e && (e = i), o < n && (n = o), i > r && (r = i), o > s && (s = o);
  return { x: e, y: n, width: Math.max(r - e, 1), height: Math.max(s - n, 1) };
}
function Gi(t) {
  const e = _n(t.points, 0.5), n = Zl(e, t.size, t.tool), r = xh(ms(n)), s = at(r.x, 2), i = at(r.y, 2), o = at(Math.max(r.width, 1), 2), a = at(Math.max(r.height, 1), 2), h = { x: s, y: i, width: o, height: a };
  return Ql(h, t, { x: s, y: i, width: o, height: a }, ms(n, s, i)), { x: s, y: i, width: o, height: a, options: h };
}
function Ql(t, e, n, r) {
  const s = [];
  for (const [i, o, a] of _n(e.points, 0.5)) s.push(at(i - n.x), at(o - n.y), at(a, 2));
  t.ink = { tool: e.tool, size: e.size, points: s, w: n.width, h: n.height }, t.text = "", t.shape = "custom", t.shapeHint = "custom", t.vectorPath = r, t.fillRule = "nonzero", t.textBox = null, t.backgroundColor = e.color, t.borderWidth = 0, t.borderColor = e.color, t.borderOpacity = 0, t.opacity = e.tool === "highlighter" ? Ie.highlighterOpacity : 1, t.filters = { vect: null, text: null }, t.showTextTab = !1, t.showShapeTab = !1, t.showAITab = !1, t.showImageTab = !1;
}
function Wi(t) {
  if (!Fr(t)) return null;
  const e = t.ink, n = Qt(e.w) && e.w > 0 && Qt(t.width) ? t.width / e.w : 1, r = Qt(e.h) && e.h > 0 && Qt(t.height) ? t.height / e.h : 1, s = Number(t.xPos ?? t.x ?? 0) || 0, i = Number(t.yPos ?? t.y ?? 0) || 0, o = [];
  for (let a = 0; a + 2 < e.points.length; a += 3) {
    const h = Qt(e.points[a + 2]) ? e.points[a + 2] : 0.5;
    o.push([at(s + e.points[a] * n), at(i + e.points[a + 1] * r), h]);
  }
  return { tool: e.tool, color: typeof t.backgroundColor == "string" ? t.backgroundColor : Ie.color, size: e.size, points: o };
}
function tu(t) {
  const e = _n(t, 1);
  if (e.length < 2) return null;
  const n = e.map((p) => [p[0], p[1]]), r = Jl(n), s = Math.hypot(r.width, r.height);
  if (s < 12) return null;
  let i = 0;
  for (let p = 1; p < n.length; p += 1) i += Math.hypot(n[p][0] - n[p - 1][0], n[p][1] - n[p - 1][1]);
  const o = n[0], a = n[n.length - 1], h = Math.hypot(a[0] - o[0], a[1] - o[1]);
  if (h >= 0.92 * i) return { shape: "line", ...r, from: o, to: a };
  if (h > Math.max(0.25 * s, 24) || n.length < 8) return null;
  const d = 2 * (r.width + r.height);
  if (i > 1.6 * d) return null;
  const f = i / 48, c = [[n[0][0], n[0][1]]];
  let l = 0;
  for (let p = 1; p < n.length; p += 1) {
    let [g, w] = n[p - 1];
    const [_, k] = n[p];
    let M = Math.hypot(_ - g, k - w);
    for (; M > 0 && l + M >= f; ) {
      const I = (f - l) / M;
      g += (_ - g) * I, w += (k - w) * I, c.push([g, w]), M = Math.hypot(_ - g, k - w), l = 0;
    }
    l += M;
  }
  const u = c.length;
  if (u < 8) return null;
  const b = [], m = Math.max(2, Math.round(u / 16));
  for (let p = 0; p < u; p += 1) {
    const g = c[(p - m + u) % u], w = c[p], _ = c[(p + m) % u], k = [w[0] - g[0], w[1] - g[1]], M = [_[0] - w[0], _[1] - w[1]], I = k[0] * M[0] + k[1] * M[1];
    Math.acos(Math.max(-1, Math.min(1, I / ((Math.hypot(k[0], k[1]) || 1) * (Math.hypot(M[0], M[1]) || 1))))) > 0.95 && b.push(p);
  }
  const y = [];
  b.forEach((p, g) => {
    (g === 0 || p - b[g - 1] > m) && y.push(p);
  }), y.length > 1 && y[0] + u - y[y.length - 1] <= m && y.pop();
  const x = y.length;
  let v = 0;
  for (let p = 0; p < u; p += 1) {
    const [g, w] = c[p], [_, k] = c[(p + 1) % u];
    v += g * k - _ * w;
  }
  const $ = Math.abs(v) / 2 / (r.width * r.height), O = (p) => ({ shape: p, ...r });
  return x <= 1 && $ > 0.62 && $ < 0.92 ? O("ellipse") : x === 3 && $ < 0.7 ? O("triangle") : x === 4 && $ < 0.7 && y.filter((g) => {
    const [w, _] = c[g], k = r.x + r.width / 2, M = r.y + r.height / 2;
    return Math.abs(w - k) < r.width * 0.2 || Math.abs(_ - M) < r.height * 0.2;
  }).length >= 3 ? O("diamond") : x >= 3 && x <= 5 && $ >= 0.78 ? O("rectangle") : x <= 2 && $ > 0.62 && $ < 0.92 ? O("ellipse") : null;
}
function eu(t) {
  const e = Wi(t);
  if (!e || e.tool !== "pen") return null;
  const n = tu(e.points);
  if (!n) return null;
  const r = typeof t.groupId == "string" && t.groupId ? { groupId: t.groupId } : {};
  if (n.shape === "line") {
    const o = e.points.reduce((h, d) => h + d[2], 0) / e.points.length;
    return { ...Gi({ tool: "pen", color: e.color, size: e.size, points: [[...n.from, o], [...n.to, o]] }).options, ...r };
  }
  const s = Math.max(20, at(n.width)), i = Math.max(20, at(n.height));
  return {
    ...r,
    x: at(n.x + (n.width - s) / 2),
    y: at(n.y + (n.height - i) / 2),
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
const nu = /\b(theme|background|canvas|palette|gradient|recolor|colour|color scheme)\b/i, Vi = /\b(clear|replace|reset|start over|delete all|remove all)\b/i;
function ke(t, e, n, r, s, { required: i = !0, plural: o = `${r}s` } = {}) {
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
function gs(t, e) {
  return (n, r, s) => {
    const i = Xe[n]?.spec ?? H[n].spec(t), o = K(i, r, `${e} ${n}`);
    o && s.push(o);
  };
}
function ys(t) {
  return (e, n, r) => {
    const s = K(Xt[e].spec, n, `${t} ${e}`);
    s && r.push(s);
  };
}
function _t(t) {
  return Array.isArray(t) && t.length > 0 && t.every((e) => typeof e == "string" && e.length > 0);
}
function ru(t, e = {}) {
  const n = wn(e), r = xn(e), s = e.userMessage || "";
  if (!U(t)) return { valid: !1, errors: ["The operation plan must be an object."] };
  const i = [];
  for (const c of Object.keys(t))
    c !== "message" && c !== "operations" && i.push(`The plan has an unknown field: ${c}.`);
  (typeof t.message != "string" || !t.message.trim()) && i.push("A natural completion message is required."), !Array.isArray(t.operations) || t.operations.length === 0 ? i.push("At least one slate operation is required.") : t.operations.length > r.operationsPerPlan && i.push(`A plan cannot contain more than ${r.operationsPerPlan} operations.`);
  const o = !!e.existingNodeIds?.length, a = new Set((e.existingNodeIds || []).filter(Boolean)), h = !!e.existingConnectionIds?.length, d = new Set((e.existingConnectionIds || []).filter(Boolean)), f = (c, l) => {
    o && U(c) && Array.isArray(c.ids) && c.ids.some((u) => !a.has(u)) && i.push(`${l} references notes that are not in the slate.`);
  };
  return (Array.isArray(t.operations) ? t.operations : []).forEach((c, l) => {
    const u = `Operation ${l + 1}`;
    if (!U(c) || !we.includes(c.kind)) {
      i.push(`${u} has an unsupported kind.`);
      return;
    }
    const b = bn[c.kind], m = Object.keys(c).filter((y) => !b.includes(y));
    for (const y of m) i.push(`${u} has an unknown field: ${y}.`);
    switch (c.kind) {
      case "add_nodes": {
        if ((!Number.isInteger(c.count) || c.count < 1 || c.count > r.notesPerAdd) && i.push(`${u} count must be an integer from 1 to ${r.notesPerAdd}.`), c.preset !== void 0) {
          const p = K({ type: "enum", values: Rr }, c.preset, `${u} preset`);
          p && i.push(p);
        }
        const y = U(c.placement) && c.placement.connect === !0, x = c.media !== void 0;
        if (x) {
          const p = Fi(c.media);
          p.ok || i.push(`${u} media ${p.message}`), c.count !== 1 && i.push(`${u} adds one media note at a time (count 1).`);
          for (const g of ["shape", "preset", "text"])
            c[g] !== void 0 && i.push(`${u} is a media note, so it takes no ${g}.`);
          y && i.push(`${u} is a media note, so it cannot copy and connect from another note.`);
        }
        const v = c.photo !== void 0;
        if (v) {
          const p = Hi(c.photo);
          p.ok || i.push(`${u} photo ${p.message}`), c.count !== 1 && i.push(`${u} adds one photo note at a time (count 1).`);
          for (const g of ["shape", "preset", "text", "media"])
            c[g] !== void 0 && i.push(`${u} is a photo note, so it takes no ${g}.`);
          y && i.push(`${u} is a photo note, so it cannot copy and connect from another note.`);
        }
        const $ = c.ink !== void 0;
        if ($) {
          const p = Xi(c.ink);
          p.ok || i.push(`${u} ink ${p.message}`), c.count !== 1 && i.push(`${u} adds one ink stroke at a time (count 1).`);
          for (const g of ["shape", "preset", "text", "media", "photo", "x", "y", "width", "height", "placement", "style"])
            c[g] !== void 0 && i.push(`${u} is an ink stroke, so it takes no ${g}.`);
        }
        if (!x && !v && !$ && (c.shape !== void 0 || c.preset === void 0 && !y)) {
          const p = K(H.shape.spec(n), c.shape, `${u} shape`);
          p && i.push(p);
        }
        for (const p of ["text", "width", "height"]) {
          if (c[p] === void 0) continue;
          const g = K(H[p].spec(n), c[p], `${u} ${p}`);
          g && i.push(g);
        }
        c.x === void 0 != (c.y === void 0) && i.push(`${u} needs both x and y, or neither.`);
        for (const p of ["x", "y"]) {
          if (c[p] === void 0) continue;
          const g = K(H[p].spec(n), c[p], `${u} ${p}`);
          g && i.push(g);
        }
        c.ids !== void 0 && (!_t(c.ids) || new Set(c.ids).size !== c.ids.length ? i.push(`${u} ids must be a list of different note ids.`) : c.ids.some((p) => !En.test(p)) ? i.push(`${u} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : Number.isInteger(c.count) && c.ids.length > c.count && i.push(`${u} has more ids than notes to add.`));
        const O = c.placement;
        if (O !== void 0)
          if (!U(O))
            i.push(`${u} placement must be an object.`);
          else {
            const p = c.x !== void 0 ? ["arrangement", "gap", ...O.connect === !0 ? ["relativeTo", "connect"] : []] : ["relativeTo", "direction", "arrangement", "gap", "connect"];
            for (const g of Object.keys(O))
              p.includes(g) || i.push(
                c.x !== void 0 && ["relativeTo", "direction", "connect"].includes(g) ? `${u} gives x and y, so placement cannot also give ${g}.` : `${u} placement has an unknown field: ${g}.`
              );
            O.connect !== void 0 && (typeof O.connect != "boolean" ? i.push(`${u} placement.connect must be true or false.`) : O.connect && (O.relativeTo === void 0 && i.push(`${u} placement.connect needs relativeTo, the note to copy and connect from.`), O.direction === "center" && i.push(`${u} cannot connect a note placed at the centre of another; choose left, right, above or below.`))), O.relativeTo !== void 0 && typeof O.relativeTo != "string" ? i.push(`${u} placement.relativeTo must be a note id.`) : O.relativeTo && o && !a.has(O.relativeTo) && i.push(`${u} references a note that is not in the slate.`);
            for (const [g, w] of [["direction", Ti], ["arrangement", Mi]]) {
              if (O[g] === void 0) continue;
              const _ = K({ type: "enum", values: w }, O[g], `${u} placement.${g}`);
              _ && i.push(_);
            }
            if (O.gap !== void 0) {
              const g = K({ type: "number", min: 0, max: 2e3 }, O.gap, `${u} placement.gap`);
              g && i.push(g);
            }
          }
        i.push(...ke(c.style, jr, u, "node style", gs(n, u), { required: !1 })), _t(c.ids) && c.ids.forEach((p) => a.add(p));
        return;
      }
      case "update_nodes":
      case "delete_nodes":
      case "arrange_nodes": {
        const y = Jt(c.target, `${u} target`);
        if (i.push(...y), y.length || f(c.target, u), c.kind === "update_nodes" && i.push(...ke(c.changes, cl, u, "node change", gs(n, u), { plural: "changes" })), c.kind === "delete_nodes" && U(c.target) && c.target.all === !0 && Object.keys(c.target).length === 1 && !Vi.test(s) && i.push(`${u} cannot delete every note without an explicit request.`), c.kind === "arrange_nodes") {
          const x = K({ type: "enum", values: Lr }, c.layout, `${u} layout`);
          if (x && i.push(x), c.gap !== void 0) {
            const v = K({ type: "number", min: 0, max: 2e3 }, c.gap, `${u} gap`);
            v && i.push(v);
          }
        }
        return;
      }
      case "tidy_ink": {
        const y = Jt(c.target, `${u} target`);
        i.push(...y), y.length || f(c.target, u), c.ids !== void 0 && (!_t(c.ids) || new Set(c.ids).size !== c.ids.length ? i.push(`${u} ids must be a list of different note ids.`) : c.ids.some((x) => !En.test(x)) ? i.push(`${u} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : c.ids.forEach((x) => a.add(x)));
        return;
      }
      case "duplicate_nodes": {
        const y = Jt(c.target, `${u} target`);
        if (i.push(...y), y.length || f(c.target, u), c.offset !== void 0) {
          const x = K({ type: "point" }, c.offset, `${u} offset`);
          x && i.push(x);
        }
        c.ids !== void 0 && (!_t(c.ids) || new Set(c.ids).size !== c.ids.length ? i.push(`${u} ids must be a list of different note ids.`) : c.ids.some((x) => !En.test(x)) ? i.push(`${u} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : U(c.target) && _t(c.target.ids) && c.ids.length > c.target.ids.length && i.push(`${u} has more ids than notes to copy.`)), _t(c.ids) && c.ids.forEach((x) => a.add(x));
        return;
      }
      case "connect_nodes": {
        const y = Jt(c.from, `${u} from`);
        if (i.push(...y), y.length || f(c.from, u), U(c.to) && c.to.point !== void 0) {
          Object.keys(c.to).length !== 1 && i.push(`${u} to must be a note selector or {point}, not both.`);
          const $ = K({ type: "point" }, c.to.point, `${u} to.point`);
          $ && i.push($);
        } else {
          const $ = Jt(c.to, `${u} to`);
          i.push(...$), $.length || f(c.to, u);
        }
        c.ids !== void 0 && (!_t(c.ids) || new Set(c.ids).size !== c.ids.length ? i.push(`${u} ids must be a list of different connector ids.`) : c.ids.some(($) => $.length > hs) && i.push(`${u} connector ids can be at most ${hs} characters.`)), i.push(...ke(c.style, Dr, u, "connection style", ys(u), { required: !1 })), _t(c.ids) && c.ids.forEach(($) => d.add($));
        const x = c.from?.ids, v = c.to?.ids;
        _t(x) && _t(v) && x.forEach(($) => v.forEach((O) => d.add(`${$}->${O}`)));
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        const y = c.connectionIds !== void 0, x = c.from !== void 0 || c.to !== void 0;
        if (y && x && i.push(`${u} names connectors by connectionIds or by from and to, not both.`), !y && !x && i.push(`${u} requires connectionIds or both from and to note selectors.`), y && (_t(c.connectionIds) ? h && c.connectionIds.some((v) => !d.has(v)) && i.push(`${u} references connectors that are not in the slate.`) : i.push(`${u} connectionIds must be a list of connector ids.`)), x)
          for (const v of ["from", "to"]) {
            const $ = Jt(c[v], `${u} ${v}`);
            i.push(...$), $.length || f(c[v], u);
          }
        if (c.kind === "update_connections") {
          i.push(...ke(c.changes, Object.keys(Xt), u, "connection change", ys(u)));
          const v = U(c.changes) ? c.changes : {};
          v.toNote !== void 0 && v.toPoint !== void 0 && i.push(`${u} moves the far end with toNote or toPoint, not both.`), v.fromNote !== void 0 && v.fromPoint !== void 0 && i.push(`${u} moves the starting end with fromNote or fromPoint, not both.`), v.ends !== void 0 && (v.fromEnd !== void 0 || v.toEnd !== void 0) && i.push(`${u} sets ends, or fromEnd and toEnd, not both.`), v.toPoint !== void 0 && v.toEnd !== void 0 && i.push(`${u} cannot pin a far end it leaves free (toPoint with toEnd).`), v.fromPoint !== void 0 && (v.toPoint !== void 0 || v.fromEnd !== void 0) && i.push(`${u} keeps one end on a note: fromPoint goes with neither toPoint nor fromEnd.`);
        }
        return;
      }
      case "update_slate": {
        i.push(
          ...ke(c.changes, Object.keys(pe), u, "slate change", (y, x, v) => {
            if (y === "background") {
              v.push(...Pi(x, `${u} background`));
              return;
            }
            if (y === "style") {
              v.push(...$l(x, `${u} style`, n.fonts));
              return;
            }
            const $ = K(pe[y].spec, x, `${u} ${y}`);
            $ && v.push($);
          })
        ), U(c.changes) && c.changes.background !== void 0 && !nu.test(s) && i.push(`${u} cannot change the canvas background unless the user explicitly asks for it.`);
        return;
      }
    }
  }), { valid: i.length === 0, errors: i };
}
const T = (t) => t.options.id, pt = (t, e) => H[e].read(t.options), yt = (t) => ({
  x: pt(t, "x"),
  y: pt(t, "y"),
  width: Number(t.options.width ?? 120),
  height: Number(t.options.height ?? 80)
}), Ft = (t) => !!t.targetPoint || `${t.childId || ""}`.startsWith(je), Te = (t, e) => `${t}->${e}`;
function ln(t) {
  return JSON.parse(JSON.stringify(t ?? null));
}
function vn(t) {
  const e = t?.nodes && !Array.isArray(t.nodes), n = e ? t.v2 ?? t : null, r = e ? {
    options: ln(n.options || {}),
    nodes: (n.freeNodes?.() ?? n.nodes.allNodes ?? []).map((s) => su(s?.v2 ?? s))
  } : ln(t || {});
  return r.options || (r.options = {}), r.nodes = (Array.isArray(r.nodes) ? r.nodes : []).map((s) => {
    const i = s?.options ? s : { options: { ...s || {} }, relationships: s?.relationships };
    return i.options.relationships && delete i.options.relationships, i.relationships = { ...i.relationships || {}, associations: [...i.relationships?.associations || []] }, i.relationships.associations.forEach((o) => {
      o.parentId || (o.parentId = i.options.id), o.id || (o.id = Te(o.parentId, o.childId));
    }), i;
  }), r;
}
function su(t) {
  const e = ln(t.options || {});
  e.x !== void 0 && (e.xPos = e.x, delete e.x), e.y !== void 0 && (e.yPos = e.y, delete e.y), e.fontColor !== void 0 && e.foregroundColor === void 0 && (e.foregroundColor = e.fontColor);
  const n = typeof t.getRotation == "function" ? t.getRotation() : void 0;
  typeof n == "number" && (e.rotate = { ...e.rotate || {}, rotationAngle: n });
  const r = t.relationships, s = typeof r?.getAssociations == "function" ? r.getAssociations() : Array.from(r?.associations || []);
  return {
    options: e,
    relationships: {
      associations: s.map(({ parent: i, child: o, ...a }) => ln(a))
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
const Pn = (t) => `${t ?? ""}`.replace(/\s+/g, " ").trim().toLowerCase();
function Ot(t, e, n) {
  const r = t.nodes;
  if (e.ids)
    return e.ids.map((s) => r.find((i) => T(i) === s)).filter(Boolean);
  if (e.text !== void 0) {
    const s = Pn(e.text), i = r.filter(
      (o) => e.match === "contains" ? Pn(o.options.text).includes(s) : Pn(o.options.text) === s
    );
    if (i.length > 1 && e.all !== !0)
      throw new tt(
        "ambiguous_selector",
        400,
        `${n} "${e.text}" matches ${i.length} notes (${i.map(T).join(", ")}). Name them by ids, or add all: true to change every one.`,
        { candidates: i.map((o) => ({ id: T(o), text: o.options.text ?? "" })) }
      );
    return i;
  }
  if (e.within) {
    const s = e.within;
    return r.filter((i) => {
      const o = yt(i);
      return o.x >= s.x && o.y >= s.y && o.x + o.width <= s.x + s.width && o.y + o.height <= s.y + s.height;
    });
  }
  return e.groupId !== void 0 ? r.filter((s) => s.options.groupId === e.groupId) : e.all === !0 ? [...r] : [];
}
const ue = (t) => Math.round(t * 1e4) / 1e4, bs = (t) => Math.max(0, Math.min(1, t));
function iu(t) {
  const e = bs(t.x), n = bs(t.y), r = [e, 1 - e, n, 1 - n], s = Math.min(...r);
  return s === r[0] ? { x: 0, y: ue(n) } : s === r[1] ? { x: 1, y: ue(n) } : s === r[2] ? { x: ue(e), y: 0 } : { x: ue(e), y: 1 };
}
function ou(t) {
  return { top: { x: 0.5, y: 0 }, right: { x: 1, y: 0.5 }, bottom: { x: 0.5, y: 1 }, left: { x: 0, y: 0.5 } }[t];
}
function Ki(t, e, n) {
  if (!n) return { ...t };
  const r = n * Math.PI / 180, s = t.x - e.x, i = t.y - e.y;
  return { x: e.x + s * Math.cos(r) - i * Math.sin(r), y: e.y + s * Math.sin(r) + i * Math.cos(r) };
}
function au(t, e) {
  const n = { x: t.x + t.width / 2, y: t.y + t.height / 2 }, r = Ki(e, n, -(t.rotation || 0));
  return { x: (r.x - t.x) / (t.width || 1), y: (r.y - t.y) / (t.height || 1) };
}
function cu(t, e) {
  const n = { x: t.x + t.width / 2, y: t.y + t.height / 2 }, r = Ki({ x: t.x + e.x * t.width, y: t.y + e.y * t.height }, n, t.rotation || 0);
  return { x: ue(r.x), y: ue(r.y) };
}
function hu(t, e) {
  const n = au(t, e), r = (n.x - 0.5) * (t.width || 1), s = (n.y - 0.5) * (t.height || 1);
  if (Math.abs(r) < 1e-9 && Math.abs(s) < 1e-9) return { x: 0.5, y: 0 };
  const i = r !== 0 ? t.width / 2 / Math.abs(r) : 1 / 0, o = s !== 0 ? t.height / 2 / Math.abs(s) : 1 / 0, a = Math.min(i, o);
  return iu({ x: 0.5 + r * a / (t.width || 1), y: 0.5 + s * a / (t.height || 1) });
}
function lu(t) {
  const e = { ...t };
  return e.showParentArrow = t.showChildArrow !== !1, e.showChildArrow = !!t.showParentArrow, e.sourceAnchor = t.targetAnchor ?? null, e.targetAnchor = null, e;
}
const Cn = (t) => ({ ...yt(t), rotation: Number(pt(t, "rotationAngle")) || 0 }), uu = (t) => ({ x: t.x + t.width / 2, y: t.y + t.height / 2 });
function du(t, e, n, r, s, i) {
  const o = (u) => t.nodes.find((b) => T(b) === u), a = (u) => {
    throw new tt("invalid_operation_plan", 400, `${s} ${u}`);
  }, h = (u) => {
    throw new tt("no_match", 409, `${s} names no note ${JSON.stringify(u)} on the slate.`);
  }, d = (u, b) => {
    u !== b && (u.relationships.associations = u.relationships.associations.filter((m) => m !== n), b.relationships.associations.push(n));
  };
  let f = e;
  if (r.toNote !== void 0) {
    const u = o(r.toNote) ?? h(r.toNote);
    n.childId = T(u), delete n.targetPoint, n.targetAnchor = null;
  } else r.toPoint !== void 0 && (Ft(n) || (n.childId = `${je}${i()}`), n.targetPoint = { x: r.toPoint.x, y: r.toPoint.y }, n.targetAnchor = null);
  if (r.fromNote !== void 0) {
    const u = o(r.fromNote) ?? h(r.fromNote);
    n.parentId = T(u), n.sourceAnchor = null, d(f, u), f = u;
  } else if (r.fromPoint !== void 0) {
    Ft(n) && a(`keeps one end on a note: the far end of ${n.id} is already free.`);
    const u = o(n.childId) ?? h(n.childId), b = lu(n);
    for (const m of Object.keys(n)) delete n[m];
    Object.assign(n, b, {
      parentId: T(u),
      childId: `${je}${i()}`,
      targetPoint: { x: r.fromPoint.x, y: r.fromPoint.y }
    }), d(f, u), f = u;
  }
  n.parentId === n.childId && a(`cannot connect ${n.id} from a note to itself.`);
  const c = (u) => {
    if (u === "target" && Ft(n)) return n.targetPoint;
    const b = o(u === "source" ? n.parentId : n.childId);
    if (!b) return null;
    const m = u === "source" ? n.sourceAnchor : n.targetAnchor;
    return m ? cu(Cn(b), m) : uu(Cn(b));
  }, l = (u, b, m) => {
    if (u === "target" && Ft(n)) {
      m && a(`cannot pin or follow the far end of ${n.id}: it is free, on no note.`);
      return;
    }
    const y = u === "source" ? "sourceAnchor" : "targetAnchor";
    if (b === "follow") n[y] = null;
    else if (b !== "pinned") n[y] = ou(b);
    else if (!n[y]) {
      const x = o(u === "source" ? n.parentId : n.childId), v = c(u === "source" ? "target" : "source");
      x && v && (n[y] = hu(Cn(x), v));
    }
  };
  return r.ends !== void 0 && (l("source", r.ends, !1), l("target", r.ends, !1)), r.fromEnd !== void 0 && l("source", r.fromEnd, !0), r.toEnd !== void 0 && l("target", r.toEnd, !0), f;
}
function fu(t) {
  return {
    fromEnd: t.sourceAnchor ? "pinned" : "follow",
    toEnd: Ft(t) ? "free" : t.targetAnchor ? "pinned" : "follow"
  };
}
function Zi(t) {
  const { x: e, y: n, width: r, height: s } = t, i = t.rotationAngle || 0;
  if (!i) return { minX: e, minY: n, maxX: e + r, maxY: n + s };
  const o = e + r / 2, a = n + s / 2, h = i * Math.PI / 180, d = Math.cos(h), f = Math.sin(h);
  let c = 1 / 0, l = 1 / 0, u = -1 / 0, b = -1 / 0;
  for (const [y, x] of [[e, n], [e + r, n], [e + r, n + s], [e, n + s]]) {
    const v = y - o, $ = x - a, O = o + v * d - $ * f, p = a + v * f + $ * d;
    c = Math.min(c, O), l = Math.min(l, p), u = Math.max(u, O), b = Math.max(b, p);
  }
  const m = (y) => Math.round(y * 1e6) / 1e6;
  return { minX: m(c), minY: m(l), maxX: m(u), maxY: m(b) };
}
function pu(t, e) {
  if (e.length < 2) return [];
  const n = e.map(Zi), r = Math.min(...n.map((d) => d.minX)), s = Math.max(...n.map((d) => d.maxX)), i = Math.min(...n.map((d) => d.minY)), o = Math.max(...n.map((d) => d.maxY)), a = (r + s) / 2, h = (i + o) / 2;
  return e.map((d, f) => {
    const c = n[f];
    let { x: l, y: u } = d;
    return t === "left" ? l += r - c.minX : t === "right" ? l += s - c.maxX : t === "centerH" ? l += a - (c.minX + c.maxX) / 2 : t === "top" ? u += i - c.minY : t === "bottom" ? u += o - c.maxY : t === "middle" && (u += h - (c.minY + c.maxY) / 2), { id: d.id, x: l, y: u };
  });
}
function mu(t, e) {
  if (e.length < 3) return [];
  const n = e.map((l, u) => ({ box: l, index: u, b: Zi(l) })), r = t === "horizontal", s = (l) => r ? l.b.minX : l.b.minY, i = (l) => r ? l.b.maxX - l.b.minX : l.b.maxY - l.b.minY, o = [...n].sort((l, u) => s(l) - s(u) || l.index - u.index), a = s(o[0]), d = (o.reduce((l, u) => Math.max(l, s(u) + i(u)), -1 / 0) - a - o.reduce((l, u) => l + i(u), 0)) / (o.length - 1), f = /* @__PURE__ */ new Map();
  let c = a;
  for (const l of o) {
    const u = c - s(l);
    f.set(l.index, {
      id: l.box.id,
      x: r ? l.box.x + u : l.box.x,
      y: r ? l.box.y : l.box.y + u
    }), c += i(l) + d;
  }
  return n.map((l) => f.get(l.index));
}
function un(t, e, n) {
  const r = Math.min(t.x + t.width + n - e.x, e.x + e.width + n - t.x), s = Math.min(t.y + t.height + n - e.y, e.y + e.height + n - t.y);
  return r > 0 && s > 0 ? { x: r, y: s } : null;
}
const gu = 4e6;
function yu(t, e, { gap: n = 20 } = {}) {
  const r = t.map((f) => ({ ...f })), s = e.map((f) => ({ ...f })), i = (f, c, l, u, b) => {
    const m = f.x + f.width / 2 - (c.x + c.width / 2), y = f.y + f.height / 2 - (c.y + c.height / 2);
    l.y <= l.x ? f.y += (y > 0 || y === 0 && b > 0 ? 1 : -1) * l.y * u : f.x += (m > 0 || m === 0 && b > 0 ? 1 : -1) * l.x * u;
  }, o = Math.max(1, r.length * (s.length + r.length / 2)), a = Math.max(1, Math.min(1e3, Math.floor(gu / o)));
  let h = !1;
  for (let f = 0; f < a; f += 1) {
    let c = !1;
    for (let l = 0; l < r.length; l += 1) {
      for (const u of s) {
        const b = un(r[l], u, n);
        b && (i(r[l], u, b, 1, 1), c = !0);
      }
      for (let u = l + 1; u < r.length; u += 1) {
        const b = un(r[l], r[u], n);
        b && (i(r[l], r[u], b, 0.5, -1), i(r[u], r[l], b, 0.5, 1), c = !0);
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
  return h || bu(r, s, n), r.map(({ id: f, x: c, y: l }) => ({ id: f, x: c, y: l }));
}
function bu(t, e, n) {
  const r = [...e], s = [];
  for (const u of t)
    r.some((b) => un(u, b, n)) ? s.push(u) : r.push(u);
  if (!s.length) return;
  const i = Math.min(...t.map((u) => u.x)), o = r.length ? Math.max(...r.map((u) => u.y + u.height)) + n : Math.min(...t.map((u) => u.y)), a = r.length ? Math.max(...r.map((u) => u.x + u.width)) : i, h = s.reduce((u, b) => u + (b.width + n) * (b.height + n), 0), d = Math.max(a - i, Math.sqrt(h) * 1.5, ...s.map((u) => u.width));
  let f = i, c = o, l = 0;
  for (const u of s)
    f > i && f + u.width > i + d && (f = i, c += l + n, l = 0), u.x = f, u.y = c, f += u.width + n, l = Math.max(l, u.height);
}
function wu(t, e, { gap: n = 48, obstacles: r = [] } = {}) {
  if (!t.length) return [];
  const s = new Map(t.map((p) => [p.id, p])), i = new Map(t.map((p) => [p.id, []])), o = new Map(t.map((p) => [p.id, 0]));
  for (const [p, g] of e)
    !s.has(p) || !s.has(g) || p === g || (i.get(p).push(g), o.set(g, o.get(g) + 1));
  const a = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), d = [], f = (p) => {
    d.push(p), h.set(p, 0), a.set(p, []);
    const g = [p];
    for (; g.length; ) {
      const w = g.shift();
      for (const _ of i.get(w))
        h.has(_) || (h.set(_, h.get(w) + 1), a.set(_, []), a.get(w).push(_), g.push(_));
    }
  };
  for (const p of t) o.get(p.id) === 0 && !h.has(p.id) && f(p.id);
  for (const p of t) h.has(p.id) || f(p.id);
  const c = [];
  for (const p of t) {
    const g = h.get(p.id);
    c[g] = Math.max(c[g] ?? 0, p.height);
  }
  const l = Math.min(...t.map((p) => p.x)), u = Math.min(...t.map((p) => p.y)), b = [];
  c.forEach((p, g) => {
    b[g] = g === 0 ? u : b[g - 1] + c[g - 1] + n;
  });
  const m = /* @__PURE__ */ new Map(), y = (p) => {
    const g = a.get(p), w = g.reduce((k, M) => k + y(M), 0) + n * Math.max(0, g.length - 1), _ = Math.max(s.get(p).width, w);
    return m.set(p, _), _;
  }, x = /* @__PURE__ */ new Map(), v = (p, g) => {
    const w = s.get(p), _ = a.get(p), k = m.get(p), M = b[h.get(p)];
    if (!_.length) {
      x.set(p, { id: p, x: g + (k - w.width) / 2, y: M });
      return;
    }
    const I = _.reduce((C, V) => C + m.get(V), 0) + n * (_.length - 1);
    let E = g + (k - I) / 2;
    for (const C of _)
      v(C, E), E += m.get(C) + n;
    const D = x.get(_[0]), P = x.get(_[_.length - 1]), z = (D.x + s.get(_[0]).width / 2 + P.x + s.get(_[_.length - 1]).width / 2) / 2, A = Math.min(Math.max(z - w.width / 2, g), g + k - w.width);
    x.set(p, { id: p, x: A, y: M });
  };
  let $ = l;
  for (const p of d) {
    const g = y(p);
    v(p, $), $ += g + n;
  }
  const O = t.map((p) => x.get(p.id));
  return xu(t, O, r, n);
}
function xu(t, e, n, r) {
  if (!n.length) return e;
  let s = 0;
  for (let i = 0; i <= n.length; i += 1) {
    let o = 0;
    if (e.forEach((a, h) => {
      const d = { ...t[h], x: a.x, y: a.y + s };
      for (const f of n)
        un(d, f, r) && (o = Math.max(o, f.y + f.height + r - d.y));
    }), !o) break;
    s += o;
  }
  return s ? e.map((i) => ({ ...i, y: i.y + s })) : e;
}
function _u() {
  const t = "abcdefghijklmnopqrstuvwxyz0123456789";
  let e = "";
  for (let n = 0; n < 12; n += 1) e += t[Math.floor(Math.random() * t.length)];
  return e;
}
function vu(t) {
  const e = (i) => {
    const o = (parseInt(i, 16) || 0) / 255;
    return o <= 0.03928 ? o / 12.92 : Math.pow((o + 0.055) / 1.055, 2.4);
  }, n = (i) => 0.2126 * e(i.substr(1, 2)) + 0.7152 * e(i.substr(3, 2)) + 0.0722 * e(i.substr(-2)), r = (i, o) => {
    const [a, h] = [n(i), n(o)];
    return (Math.max(a, h) + 0.05) / (Math.min(a, h) + 0.05);
  }, s = /^#[0-9a-f]{6}$/i.test(t) ? t : "#7aa2c8";
  return r(s, "#ffffff") > r(s, "#000000") ? "#ffffff" : "#000000";
}
function ku(t, e, n) {
  return t.x < e.x + e.width + n && t.x + t.width + n > e.x && t.y < e.y + e.height + n && t.y + t.height + n > e.y;
}
function Su(t, e, n, r, s, i) {
  let o = t;
  for (let a = 0; a <= e.length; a += 1) {
    const h = e.filter((c) => o.some((l) => ku({ ...l, width: n, height: r }, c, i)));
    if (!h.length) return o;
    let d = 0, f = 0;
    s === "left" ? d = Math.min(...h.map((c) => c.x - i)) - Math.max(...o.map((c) => c.x + n)) : s === "above" ? f = Math.min(...h.map((c) => c.y - i)) - Math.max(...o.map((c) => c.y + r)) : s === "below" || s === "center" ? f = Math.max(...h.map((c) => c.y + c.height + i)) - Math.min(...o.map((c) => c.y)) : d = Math.max(...h.map((c) => c.x + c.width + i)) - Math.min(...o.map((c) => c.x)), o = o.map((c) => ({ x: c.x + d, y: c.y + f }));
  }
  return o;
}
function Ji(t, e) {
  if (e) {
    const n = t.nodes.find((s) => T(s) === e);
    if (n) return n;
    const r = t.nodes.filter((s) => `${s.options.text ?? ""}`.trim().toLowerCase() === e.trim().toLowerCase());
    if (r.length === 1) return r[0];
  }
  return [...t.nodes].sort((n, r) => yt(r).x + yt(r).width - (yt(n).x + yt(n).width))[0];
}
function lr(t, e) {
  const n = e === "grid" ? Math.ceil(Math.sqrt(t)) : t;
  return Array.from({ length: t }, (r, s) => ({
    row: e === "column" ? s : e === "grid" ? Math.floor(s / n) : 0,
    column: e === "column" ? 0 : e === "grid" ? s % n : s
  }));
}
function $u(t, e, n, r) {
  const s = e.count, i = e.placement || {}, o = i.gap ?? (i.connect ? dl : 48);
  if (e.x !== void 0 && e.y !== void 0) {
    const l = i.arrangement || "row";
    return { points: lr(s, l).map(({ row: b, column: m }) => ({
      x: e.x + m * (n + o),
      y: e.y + b * (r + o)
    })), arrangement: l, gap: o };
  }
  const a = Ji(t, i.relativeTo), h = a ? yt(a) : { x: 0, y: 0, width: 160, height: 100 }, d = i.direction || "right", f = i.arrangement || (["left", "right"].includes(d) ? "column" : "row"), c = lr(s, f).map(({ row: l, column: u }) => {
    let b = h.x + u * (n + o), m = h.y + l * (r + o);
    return d === "right" && (b += h.width + o), d === "left" && (b -= n + o), d === "below" && (m += h.height + o), d === "above" && (m -= r + o), { x: b, y: m };
  });
  return { points: Su(c, t.nodes.map(yt), n, r, d, o), arrangement: f, gap: o };
}
function Ou(t, e) {
  if (!t) return { childId: `${je}${e()}` };
  const n = t.match(/->(__free_.+)$/);
  return { id: t, childId: n ? n[1] : `${je}${t.replace(/[^A-Za-z0-9_-]/g, "_")}` };
}
function jn(t, e) {
  if (!t.has(e)) return e;
  let n = 2;
  for (; t.has(`${e}~${n}`); ) n += 1;
  return `${e}~${n}`;
}
const Ln = (t, e) => JSON.stringify([t, e]);
function Se(t, e, n) {
  return new tt(
    "id_taken",
    409,
    `${t} names ${e} ids already in use: ${n.join(", ")}. Choose new ids, or name the existing ${e}s in a later operation.`,
    { ids: n }
  );
}
const ws = (t, e) => JSON.stringify(t) === JSON.stringify(e), Tu = ["id", "name", "text", "xPos", "yPos", "x", "y", "isLocked"], Rn = (t) => JSON.parse(JSON.stringify(t)), Ze = 1e6, xs = {
  "align-left": "left",
  "align-center": "centerH",
  "align-right": "right",
  "align-top": "top",
  "align-middle": "middle",
  "align-bottom": "bottom"
}, ce = (t) => ({ id: T(t), ...yt(t), rotationAngle: pt(t, "rotationAngle") });
function ad(t, e, n = {}) {
  const r = wn(n), s = xn(n), i = n.idFactory || _u, o = vn(t), a = ru(e, {
    ...n,
    existingNodeIds: o.nodes.map(T),
    existingConnectionIds: jt(o).map(({ association: l }) => l.id)
  });
  if (!a.valid)
    throw new tt("invalid_operation_plan", 400, a.errors.join(" "), { errors: a.errors });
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
  if (e.operations.forEach((l, u) => {
    const b = u + 1, m = `Operation ${b}`, y = { operation: b, kind: l.kind, matched: [], changed: [] };
    c.operations.push(y);
    const x = () => c.warnings.push(`${m} matched no notes.`), v = (p) => {
      c.skipped.push({ operation: b, id: T(p), reason: "locked" });
    }, $ = (p) => {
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
    switch (l.kind) {
      case "add_nodes": {
        if (l.ink !== void 0) {
          const et = Xi(l.ink);
          if (!et.ok) throw new tt("invalid_operation_plan", 400, `${m} ink ${et.message}`, { operation: b });
          const _e = new Set(o.nodes.map(T)), xt = l.ids?.[0] || i();
          if (y.matched.push(xt), _e.has(xt)) {
            if (!n.replay) throw Se(m, "note", [xt]);
          } else {
            $(1);
            const st = Gi(et.ink), se = { ...st.options, id: xt, name: xt };
            H.x.store(se, st.x, r), H.y.store(se, st.y, r), o.nodes.push({ options: se, relationships: { associations: [] } }), y.changed.push(xt), c.created.push(xt);
          }
          f.push({ ...l, ids: [xt] });
          return;
        }
        const p = l.preset ? oo[l.preset] : void 0, g = l.placement?.connect === !0, w = g ? o.nodes.find((et) => T(et) === l.placement.relativeTo) : void 0;
        if (g && !w)
          throw new tt("no_match", 409, `${m} placement.relativeTo names no note on the slate to connect from.`, { operation: b });
        if (w && w.options.isLocked === !0) {
          v(w);
          return;
        }
        const _ = l.shape ?? p?.shape, k = w ? yt(w) : void 0, M = typeof _ == "string" && _.toLowerCase() === "triangle", I = _ && typeof _ == "object" ? Qi(_) : 0, E = l.media !== void 0 ? Fi(l.media) : null;
        if (E && !E.ok) throw new tt("invalid_operation_plan", 400, `${m} media ${E.message}`, { operation: b });
        const D = l.photo !== void 0 ? Hi(l.photo) : null;
        if (D && !D.ok) throw new tt("invalid_operation_plan", 400, `${m} photo ${D.message}`, { operation: b });
        const P = E ? Pl : D?.ok ? Xl(D.photo.width, D.photo.height) : void 0, z = l.width ?? P?.width ?? p?.width ?? k?.width ?? (M ? 150 : I ? Math.round(I >= 1 ? 180 : 180 * I) : 180), A = l.height ?? P?.height ?? p?.height ?? k?.height ?? (M ? 130 : I ? Math.round(I >= 1 ? 180 / I : 180) : 110), C = w ?? Ji(o, l.placement?.relativeTo), V = l.style?.backgroundColor || p?.style?.backgroundColor || C?.options.backgroundColor || "#7aa2c8", { points: X, arrangement: wt, gap: $t } = $u(o, l, z, A), rt = new Set(jt(o).map(({ association: et }) => et.id)), qt = new Set(o.nodes.map(T)), ht = (l.ids || []).filter((et) => qt.has(et));
        if (ht.length && !n.replay) throw Se(m, "note", ht);
        const xe = X.map((et, _e) => l.ids?.[_e] || i());
        $(xe.filter((et) => !qt.has(et)).length), w && O(rt.size + xe.filter((et) => !qt.has(et)).length, xe.length), X.forEach(({ x: et, y: _e }, xt) => {
          const st = xe[xt];
          if (y.matched.push(st), qt.has(st)) return;
          const se = l.text ? l.count > 1 ? l.text.replace(/\{n\}/g, `${xt + 1}`) : l.text : "", Ge = w ? Rn(w.options) : void 0;
          if (Ge) for (const Ct of Tu) delete Ge[Ct];
          const Pt = Ge ? { ...Ge, id: st, name: st, text: se, width: z, height: A } : {
            id: st,
            name: st,
            text: se,
            defaultShaped: !0,
            width: z,
            height: A,
            backgroundColor: V,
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
          _ && H.shape.store(Pt, _, r), H.x.store(Pt, et, r), H.y.store(Pt, _e, r), w || H.foregroundColor.store(Pt, vu(V), r);
          for (const [Ct, kn] of Object.entries(p?.style || {})) H[Ct].store(Pt, kn, r);
          for (const [Ct, kn] of Object.entries(l.style || {})) H[Ct].store(Pt, kn, r);
          if (E?.ok && Yl(Pt, E.media), D?.ok && Gl(Pt, D.photo), o.nodes.push({ options: Pt, relationships: { associations: [] } }), y.changed.push(st), c.created.push(st), w) {
            const Ct = jn(rt, Te(T(w), st));
            rt.add(Ct), w.relationships.associations.push({ id: Ct, parentId: T(w), childId: st, ...Nn }), c.connected.push(Ct);
          }
        });
        const { placement: Xu, ...so } = l;
        f.push({
          ...so,
          ids: xe,
          x: X[0].x,
          y: X[0].y,
          placement: { arrangement: wt, gap: $t, ...w ? { relativeTo: T(w), connect: !0 } : {} }
        });
        return;
      }
      case "update_nodes": {
        const p = Ot(o, l.target, `${m} target`);
        y.matched = p.map(T), p.length || x();
        const g = [];
        for (const w of p) {
          if (w.options.isLocked === !0 && l.changes.locked !== !1) {
            v(w);
            continue;
          }
          const _ = JSON.stringify(w.options);
          for (const [k, M] of Object.entries(l.changes))
            Xe[k] || H[k].store(w.options, M, r);
          Mu(w.options, l.changes), g.push(T(w)), JSON.stringify(w.options) !== _ && y.changed.push(T(w));
        }
        if (l.changes.order && g.length) {
          const w = new Set(g), _ = o.nodes.map(T), k = o.nodes.filter((I) => w.has(T(I))), M = o.nodes.filter((I) => !w.has(T(I)));
          o.nodes = l.changes.order === "front" ? [...M, ...k] : [...k, ...M], o.nodes.forEach((I, E) => {
            const D = T(I);
            w.has(D) && _[E] !== D && !y.changed.includes(D) && y.changed.push(D);
          });
        }
        c.updated.push(...g), g.length && f.push({ kind: "update_nodes", target: { ids: g }, changes: l.changes });
        return;
      }
      case "delete_nodes": {
        const p = Ot(o, l.target, `${m} target`);
        if (y.matched = p.map(T), p.length || x(), !l.target.ids && o.nodes.length > 1 && p.length === o.nodes.length && !Vi.test(n.userMessage || ""))
          throw new tt("invalid_operation_plan", 400, `${m} cannot delete every note without an explicit request.`);
        const w = /* @__PURE__ */ new Set();
        for (const _ of p)
          _.options.isLocked === !0 ? v(_) : w.add(T(_));
        o.nodes = o.nodes.filter((_) => !w.has(T(_)));
        for (const _ of o.nodes)
          _.relationships.associations = _.relationships.associations.filter(
            (k) => !w.has(k.parentId) && !w.has(k.childId)
          );
        y.changed = [...w], c.deleted.push(...w), w.size && f.push({ kind: "delete_nodes", target: { ids: [...w] } });
        return;
      }
      case "tidy_ink": {
        const p = Ot(o, l.target, `${m} target`).filter((k) => Fr(k.options));
        y.matched = p.map(T), p.length || x();
        const g = new Set(o.nodes.map(T)), w = [], _ = [];
        for (const k of p) {
          if (k.options.isLocked === !0) {
            v(k);
            continue;
          }
          const M = eu(k.options);
          if (!M) continue;
          const I = T(k), E = l.ids?.[_.length] || i();
          if (g.has(E)) throw Se(m, "note", [E]);
          g.add(E);
          const D = o.nodes.indexOf(k), P = { ...M, id: E, name: E };
          H.x.store(P, M.x, r), H.y.store(P, M.y, r), o.nodes[D] = { options: P, relationships: k.relationships };
          for (const z of o.nodes)
            for (const A of z.relationships.associations)
              A.parentId === I && (A.parentId = E), A.childId === I && (A.childId = E);
          w.push(I), _.push(E);
        }
        y.changed = _, c.deleted.push(...w), c.created.push(..._), p.length && !_.length && c.warnings.push(`${m} found no stroke that looks like a shape or a straight line.`), _.length && f.push({ kind: "tidy_ink", target: { ids: w }, ids: _ });
        return;
      }
      case "duplicate_nodes": {
        const p = Ot(o, l.target, `${m} target`);
        y.matched = p.map(T), p.length || x();
        const g = l.offset ?? fl, w = new Set(o.nodes.map(T)), _ = (l.ids || []).filter((P) => w.has(P));
        if (_.length && !n.replay) throw Se(m, "note", _);
        const k = p.map((P, z) => l.ids?.[z] || i());
        $(k.filter((P) => !w.has(P)).length);
        for (const P of p) {
          const z = pt(P, "x") + g.x, A = pt(P, "y") + g.y;
          if (Math.abs(z) > Ze || Math.abs(A) > Ze)
            throw new tt(
              "invalid_operation_plan",
              400,
              `${m} would put the copy of ${T(P)} at ${z}, ${A}; a note's position must be from -${Ze} to ${Ze}.`
            );
        }
        const M = new Map(p.map((P, z) => [T(P), k[z]])), I = /* @__PURE__ */ new Map();
        p.forEach((P, z) => {
          const A = k[z];
          if (w.has(A)) return;
          const C = { options: { ...Rn(P.options), id: A, name: A }, relationships: { associations: [] } };
          H.x.store(C.options, pt(P, "x") + g.x, r), H.y.store(C.options, pt(P, "y") + g.y, r), o.nodes.push(C), I.set(A, C), y.changed.push(A), c.created.push(A);
        });
        const E = new Set(jt(o).map(({ association: P }) => P.id));
        let D = 0;
        for (const P of p) {
          const z = I.get(M.get(T(P)));
          if (z)
            for (const A of P.relationships.associations) {
              const C = M.get(A.childId);
              if (!C || Ft(A)) continue;
              const V = jn(E, Te(T(z), C));
              E.add(V), z.relationships.associations.push({ ...Rn(A), id: V, parentId: T(z), childId: C }), c.connected.push(V), D += 1;
            }
        }
        O(E.size, D), p.length && f.push({ kind: "duplicate_nodes", target: { ids: p.map(T) }, ids: k, offset: { ...g } });
        return;
      }
      case "connect_nodes": {
        const p = Ot(o, l.from, `${m} from`), g = l.to?.point, w = g ? [] : Ot(o, l.to, `${m} to`);
        (!p.length || !g && !w.length) && x();
        const _ = p.length * (g ? 1 : w.length);
        if (_ > s.connectorsPerOperation)
          throw new tt(
            "connector_limit",
            422,
            `${m} would join ${_} pairs of notes; one operation may join at most ${s.connectorsPerOperation}.`,
            { limit: s.connectorsPerOperation }
          );
        const k = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Map();
        for (const { association: z } of jt(o)) {
          k.add(z.id);
          const A = Ln(z.parentId, z.childId);
          M.has(A) || M.set(A, z.id);
        }
        const I = [], E = [], D = [];
        let P = 0;
        for (const z of p) {
          const A = T(z), C = g ? [null] : w.filter((V) => T(V) !== A);
          if (z.options.isLocked === !0) {
            C.length && v(z), P += C.length;
            continue;
          }
          C.length && D.push(A);
          for (const V of C) {
            const X = l.ids?.[P];
            if (P += 1, !V) {
              const qt = Ou(X, i), ht = qt.id ?? Te(A, qt.childId);
              if (k.has(ht)) {
                n.replay || I.push(ht), E.push(ht), y.matched.push(ht);
                continue;
              }
              z.relationships.associations.push({ id: ht, parentId: A, childId: qt.childId, targetPoint: { ...g }, ...Nn, ...l.style || {} }), k.add(ht), E.push(ht), y.matched.push(ht), y.changed.push(ht), c.connected.push(ht);
              continue;
            }
            const wt = T(V), $t = M.get(Ln(A, wt));
            if ($t) {
              E.push($t), y.matched.push($t);
              continue;
            }
            if (X && k.has(X)) {
              n.replay || I.push(X), E.push(X), y.matched.push(X);
              continue;
            }
            const rt = X || jn(k, Te(A, wt));
            z.relationships.associations.push({ id: rt, parentId: A, childId: wt, ...Nn, ...l.style || {} }), k.add(rt), M.set(Ln(A, wt), rt), E.push(rt), y.matched.push(rt), y.changed.push(rt), c.connected.push(rt);
          }
        }
        if (I.length) throw Se(m, "connector", I);
        if (k.size > s.connectorsPerSlate && y.changed.length)
          throw new tt(
            "connector_limit",
            422,
            `A slate can hold at most ${s.connectorsPerSlate} connectors; this plan would leave ${k.size}.`,
            { limit: s.connectorsPerSlate }
          );
        y.changed.length && f.push({
          kind: "connect_nodes",
          from: { ids: D },
          to: g ? { point: { ...g } } : { ids: w.map(T) },
          ids: E,
          ...l.style ? { style: l.style } : {}
        });
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        let p;
        if (l.connectionIds) {
          const g = new Set(l.connectionIds);
          p = jt(o).filter(({ association: w }) => g.has(w.id));
        } else {
          const g = new Set(Ot(o, l.from, `${m} from`).map(T)), w = new Set(Ot(o, l.to, `${m} to`).map(T));
          p = jt(o).filter(
            ({ association: _ }) => g.has(_.parentId) && w.has(_.childId) || w.has(_.parentId) && g.has(_.childId)
          );
        }
        if (y.matched = p.map(({ association: g }) => g.id), p.length || c.warnings.push(`${m} matched no connectors.`), l.kind === "disconnect_nodes") {
          for (const { node: g, association: w } of p)
            g.relationships.associations = g.relationships.associations.filter((_) => _ !== w);
          y.changed = [...y.matched], c.disconnected.push(...y.matched), p.length && f.push({ kind: "disconnect_nodes", connectionIds: y.matched });
          return;
        }
        for (const { node: g, association: w } of p) {
          const _ = JSON.stringify([T(g), w]), k = Object.entries(l.changes).filter(([I]) => !zr.includes(I));
          for (const [I, E] of k) w[Xt[I].field || I] = E;
          const M = du(o, g, w, l.changes, m, i);
          JSON.stringify([T(M), w]) !== _ && y.changed.push(w.id);
        }
        c.connectionsUpdated.push(...y.matched), p.length && f.push({ kind: "update_connections", connectionIds: y.matched, changes: l.changes });
        return;
      }
      case "arrange_nodes": {
        const p = Ot(o, l.target, `${m} target`);
        y.matched = p.map(T), p.length || x();
        const g = p.filter((A) => A.options.isLocked !== !0 ? !0 : (v(A), !1));
        if (!g.length) return;
        const w = l.layout;
        let _;
        if (xs[w]) _ = pu(xs[w], g.map(ce));
        else if (w === "distribute-horizontal" || w === "distribute-vertical")
          _ = mu(w === "distribute-horizontal" ? "horizontal" : "vertical", g.map(ce));
        else if (w === "tidy") {
          const A = new Set(g.map(T)), C = o.nodes.filter((V) => !A.has(T(V))).map(ce);
          _ = yu(g.map(ce), C, { gap: l.gap ?? 20 });
        } else if (w === "tree") {
          const A = jt(o).filter(({ association: X }) => !Ft(X)).map(({ association: X }) => [X.parentId, X.childId]), C = new Set(g.map(T)), V = o.nodes.filter((X) => !C.has(T(X))).map(ce);
          _ = wu(g.map(ce), A, { gap: l.gap ?? 48, obstacles: V });
        }
        if (_) {
          const A = new Map(g.map((C) => [T(C), C]));
          for (const C of _) {
            const V = A.get(C.id), X = [pt(V, "x"), pt(V, "y")];
            H.x.store(V.options, C.x, r), H.y.store(V.options, C.y, r), ws(X, [C.x, C.y]) || y.changed.push(C.id);
          }
          c.updated.push(...g.map(T)), f.push({ kind: "arrange_nodes", target: { ids: g.map(T) }, layout: l.layout, ...l.gap !== void 0 ? { gap: l.gap } : {} });
          return;
        }
        const k = g.map(yt), M = l.gap ?? 48, I = Math.min(...k.map((A) => A.x)), E = Math.min(...k.map((A) => A.y)), D = Math.max(...k.map((A) => A.width), 120), P = Math.max(...k.map((A) => A.height), 80), z = lr(g.length, l.layout === "circle" ? "row" : l.layout);
        g.forEach((A, C) => {
          const V = [pt(A, "x"), pt(A, "y")];
          let X, wt;
          if (l.layout === "circle") {
            const $t = Math.max(180, g.length * 35), rt = Math.PI * 2 * C / g.length;
            X = I + $t + Math.cos(rt) * $t, wt = E + $t + Math.sin(rt) * $t;
          } else
            X = I + z[C].column * (D + M), wt = E + z[C].row * (P + M);
          H.x.store(A.options, X, r), H.y.store(A.options, wt, r), ws(V, [X, wt]) || y.changed.push(T(A));
        }), c.updated.push(...g.map(T)), f.push({ kind: "arrange_nodes", target: { ids: g.map(T) }, layout: l.layout, ...l.gap !== void 0 ? { gap: M } : {} });
        return;
      }
      case "update_slate": {
        const p = l.changes, g = JSON.stringify(o);
        for (const [w, _] of Object.entries(pe))
          p[w] !== void 0 && _.store(o, p[w]);
        JSON.stringify(o) !== g && y.changed.push("slate"), f.push({ kind: "update_slate", changes: p });
        return;
      }
    }
  }), n.requireMatches && c.warnings.length) {
    const l = c.warnings[0];
    throw new tt("no_match", 409, l, { operation: Number(l.match(/^Operation (\d+)/)?.[1]) });
  }
  return c.unchanged = JSON.stringify(o) === h, { slate: o, materializedPlan: { message: e.message.trim(), operations: f }, report: c };
}
function Mu(t, e) {
  const n = e.shape;
  if (!n || typeof n != "object" || t.shape !== "custom" || e.width !== void 0 && e.height !== void 0) return;
  const r = Qi(n);
  if (!r) return;
  const s = (i) => Math.round(Math.min(5e3, Math.max(20, i)));
  e.height !== void 0 ? t.width = s(Number(t.height) * r) : t.height = s(Number(t.width || 180) / r);
}
function Qi(t) {
  const e = ur(t);
  return e.ok && e.shape.aspect > 0 ? Math.min(10, Math.max(0.1, e.shape.aspect)) : 0;
}
const _s = ["id", ...Object.keys(H), "image", "media", "photo", "ink", "styleRole"], Je = Object.freeze({ notes: 100, maxNotes: 500, maxChars: 6e4 }), Le = (t) => t.options.isComment === !0;
function to(t, e) {
  const n = t.options, r = (i) => !e || e.includes(i), s = { id: T(t) };
  for (const [i, o] of Object.entries(H)) {
    if (!r(i)) continue;
    const a = o.read(n);
    s[i] = a === void 0 ? null : a;
  }
  return r("image") && (s.image = n.image || null), r("media") && (s.media = Bl(n)), r("photo") && (s.photo = Wl(n)), r("ink") && (s.ink = Wi(n)), r("styleRole") && (s.styleRole = typeof n.styleRole == "string" ? n.styleRole : null), s;
}
function eo(t) {
  const e = Ft(t), n = { id: t.id, from: t.parentId, to: e ? null : t.childId };
  for (const [s, i] of Object.entries(Xt)) {
    if (zr.includes(s)) continue;
    const o = t[i.field ?? s];
    n[s] = o === void 0 ? null : o;
  }
  e && (n.toPoint = t.targetPoint ?? null);
  const r = fu(t);
  return (r.fromEnd !== "follow" || r.toEnd !== "follow") && Object.assign(n, r), n;
}
const ge = (t) => new tt("invalid_selection", 400, t);
function Au(t) {
  const e = {};
  if (t.ids !== void 0 && (e.ids = t.ids), t.within !== void 0 && (e.within = t.within), t.groupId !== void 0 && (e.groupId = t.groupId), t.q !== void 0)
    e.text = t.q, e.all = !0, t.match !== void 0 && (e.match = t.match);
  else if (t.match !== void 0)
    throw ge("match goes with q.");
  if (!Object.keys(e).length) return null;
  const n = Jt(e, "selection").map(
    (r) => r.replace("selection.text", "q").replace(/selection\./g, "").replace("by text", "by q")
  );
  if (n.length) throw ge(n.join(" "));
  return e;
}
const Iu = (t) => btoa(encodeURIComponent(JSON.stringify(t))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
function Eu(t) {
  try {
    const { after: e, at: n } = JSON.parse(decodeURIComponent(atob(t.replace(/-/g, "+").replace(/_/g, "/"))));
    if (typeof e == "string" && e && Number.isSafeInteger(n) && n >= 0) return { after: e, at: n };
  } catch {
  }
  throw ge("cursor is not one this slate gave. Read again from the first page.");
}
function Nu(t, { after: e, at: n }) {
  let r = -1;
  if (t.forEach((s, i) => {
    T(s) === e && (r < 0 || Math.abs(i - n) < Math.abs(r - n)) && (r = i);
  }), r < 0) throw ge("The note this cursor continues from is gone. Read again from the first page.");
  return r + 1;
}
function Pu(t) {
  if (!t.length) return null;
  const e = t.map(yt), n = Math.min(...e.map((o) => o.x)), r = Math.min(...e.map((o) => o.y)), s = Math.max(...e.map((o) => o.x + o.width)), i = Math.max(...e.map((o) => o.y + o.height));
  return { x: n, y: r, width: s - n, height: i - r };
}
function cd(t, e = {}) {
  const n = vn(t), r = n.nodes.filter((x) => !Le(x)), s = e.fields;
  if (s !== void 0) {
    const x = s.filter((v) => !_s.includes(v));
    if (x.length) throw ge(`Unknown note field: ${x.join(", ")}. Choose from ${_s.join(", ")}.`);
  }
  const i = e.limit ?? Je.notes;
  if (!Number.isInteger(i) || i < 1 || i > Je.maxNotes)
    throw ge(`limit must be a whole number from 1 to ${Je.maxNotes}.`);
  const o = e.maxChars ?? Je.maxChars, a = Au(e), h = a ? Ot({ ...n, nodes: r }, a, "selection") : r;
  let d = 0;
  e.cursor !== void 0 && (d = Nu(h, Eu(e.cursor)));
  const f = new Set(n.nodes.filter(Le).map(T)), c = /* @__PURE__ */ new Map();
  for (const { association: x } of jt(n)) {
    if (f.has(x.parentId) || f.has(x.childId)) continue;
    const v = c.get(x.parentId) ?? [];
    v.push(x), c.set(x.parentId, v);
  }
  const l = [], u = [];
  let b = 0, m = d;
  for (; m < h.length && l.length < i; m += 1) {
    const x = h[m], v = to(x, s), $ = (c.get(T(x)) ?? []).map(eo), O = JSON.stringify(v).length + JSON.stringify($).length;
    if (l.length && b + O > o) break;
    b += O, l.push(v), u.push(...$);
  }
  const y = l[l.length - 1];
  return {
    name: n.options.name || "",
    description: n.options.description || "",
    background: Al(n.options.containerStyle),
    style: n.options.style && typeof n.options.style == "object" ? n.options.style : null,
    bounds: Pu(r),
    nodeCount: h.length,
    nodes: l,
    connections: u,
    nextCursor: m < h.length && y ? Iu({ after: y.id, at: m - 1 }) : null
  };
}
const Cu = [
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
function hd(t) {
  const e = vn(t), n = new Set(e.nodes.filter(Le).map(T)), r = {};
  for (const i of Cu) e.options[i] !== void 0 && (r[i] = e.options[i]);
  const s = e.nodes.filter((i) => !n.has(T(i))).map((i) => ({
    options: i.options,
    relationships: {
      ...i.relationships,
      associations: i.relationships.associations.filter((o) => !n.has(o.childId))
    }
  }));
  return { options: r, nodes: s, shareId: `${t?.shareId ?? e.options.shareId ?? ""}` };
}
const ju = ["text", "shape", "x", "y", "width", "height", "rotationAngle", "locked", "templateCategory", "hiddenControls"], Lu = [
  "lineColor",
  "lineWidth",
  "lineOpacity",
  "lineType",
  "lineCurveType",
  "lineCurviness",
  "showParentArrow",
  "showChildArrow"
];
function ld(t) {
  const e = vn(t), n = e.nodes.filter((o) => !Le(o)), r = new Set(e.nodes.filter(Le).map((o) => o.options.id)), s = n.slice(0, 150).map((o) => {
    const a = to(o, ju);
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
      ...Fr(o.options) ? { ink: o.options.ink.tool } : {}
    };
  }), i = jt(e).filter(({ association: o }) => !r.has(o.parentId) && !r.has(o.childId)).slice(0, 250).map(({ association: o }) => {
    const a = eo(o);
    return {
      id: a.id,
      from: a.from,
      to: a.to,
      ..."toPoint" in a ? { toPoint: a.toPoint } : {},
      // Whether each end follows its note, is pinned to a spot on its edge, or is free.
      ..."fromEnd" in a ? { fromEnd: a.fromEnd, toEnd: a.toEnd } : {},
      label: a.label || "",
      // A key the connector does not store reads as undefined, as it always has in the summary.
      ...Object.fromEntries(Lu.map((h) => [h, a[h] ?? void 0]))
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
const Ru = /^Operation (\d+) (.+)$/s, zu = {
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
function vs(t) {
  const e = [...new Set(t)].sort((r, s) => r - s), n = [];
  for (let r = 0; r < e.length; r += 1) {
    let s = r;
    for (; s + 1 < e.length && e[s + 1] === e[s] + 1; ) s += 1;
    n.push(s > r ? `${e[r]}–${e[s]}` : String(e[r])), r = s;
  }
  return n.join(", ");
}
function ud(t) {
  return String(t ?? "").split(/(?<=\.)\s+(?=[A-Z])/).map((e) => e.trim()).filter(Boolean);
}
function no(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    const r = String(n ?? "").trim();
    if (!r) continue;
    const s = Ru.exec(r), i = s ? s[2] : r, o = s ? `op:${i}` : `plan:${r}`, a = e.get(o) ?? { problem: i, operations: [], message: "" };
    s && a.operations.push(Number(s[1])), e.set(o, a);
  }
  for (const n of e.values())
    if (!n.operations.length) n.message = n.problem;
    else if (n.operations.length === 1) n.message = `Operation ${n.operations[0]} ${n.problem}`;
    else {
      const [r, ...s] = n.problem.split(" "), i = zu[r];
      n.message = i ? `Operations ${vs(n.operations)} ${[i, ...s].join(" ")}` : `Operations ${vs(n.operations)}: ${n.problem}`;
    }
  return [...e.values()];
}
const Du = (t) => we.filter((e) => bn[e].includes(t));
function qu(t) {
  const e = /* @__PURE__ */ new Set();
  for (const { problem: n } of no(t)) {
    if (/^count must be an integer/.test(n)) {
      e.add('add_nodes requires count, a whole number: how many notes it adds. With ids, count is ids.length (count 1 with ids ["a"]).');
      continue;
    }
    const r = /^has an unknown field: ([A-Za-z_]+)\.$/.exec(n);
    if (r) {
      const s = r[1], i = Du(s);
      s === "connectionIds" ? e.add("connect_nodes names its new connectors with ids; connectionIds is only for disconnect_nodes and update_connections.") : i.length ? e.add(`${s} belongs to ${i.join(", ")} only.`) : e.add(`No operation takes ${s}.`);
      continue;
    }
    /^needs both x and y/.test(n) && e.add("add_nodes gives both x and y, or neither (then placement says where the notes go)."), /^has an unsupported kind/.test(n) && e.add(`kind is one of ${we.join(", ")}.`);
  }
  return [...e];
}
function dd(t = {}) {
  const e = wn(t), n = (r, s) => Object.fromEntries(Object.entries(r).map(([i, o]) => [i, { ...kt(s(o)), description: o.description }]));
  return {
    version: 1,
    kinds: Object.fromEntries(we.map((r) => [r, { fields: bn[r].filter((s) => s !== "kind") }])),
    noteKeys: { ...n(H, (r) => r.spec(e)), ...n(Xe, (r) => r.spec) },
    noteStyleKeys: [...jr],
    connectorKeys: n(Xt, (r) => r.spec),
    connectorStyleKeys: [...Dr],
    slateKeys: Object.fromEntries(
      Object.entries(pe).map(([r, s]) => [
        r,
        { ...r === "background" ? Ri() : r === "style" ? Ci() : kt(s.spec), description: s.description }
      ])
    ),
    selector: zi(),
    layouts: [...Lr],
    presets: [...Rr],
    limits: xn(t),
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
function Yu(t = {}, e = {}) {
  const n = wn(t), r = xn(t), s = (c) => {
    const l = kt(H[c].spec(n));
    return e.modelTool ? Ah(l) : l;
  }, i = (c) => Object.fromEntries(c.map((l) => [l, s(l)])), o = (c) => Object.fromEntries(c.map((l) => [l, { ...s(l), description: H[l].description }])), a = (c) => Object.fromEntries(c.map((l) => [l, kt(Xt[l].spec)])), h = zi(), d = { type: "array", items: { type: "string" } }, f = ro();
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
        description: Bu(r.notesPerAdd),
        items: {
          type: "object",
          additionalProperties: !1,
          required: ["kind"],
          description: `Fields by kind (any other field is refused). ${f}. add_nodes requires count.`,
          properties: {
            kind: { type: "string", enum: [...we], description: "Which operation this is; it decides the fields the operation may carry." },
            count: {
              type: "integer",
              minimum: 1,
              maximum: r.notesPerAdd,
              description: `add_nodes only, and required there: how many notes it adds, 1 to ${r.notesPerAdd}. With ids, count is normally ids.length (never fewer). Other kinds take no count.`
            },
            ...i(["shape", "text", "x", "y", "width", "height"]),
            preset: {
              type: "string",
              enum: [...Rr],
              description: "add_nodes: text (no fill or border) or sticky (a sticky note), as the note toolbar makes them. Gives the shape when none is given."
            },
            ids: { ...d, description: "add_nodes and duplicate_nodes: new note ids (1 to 64 letters, digits, _ or -), which later operations in the plan may name. connect_nodes: ids for the new connectors, one per pair. tidy_ink: ids for the notes its strokes become. An id already in use is refused." },
            connectionIds: {
              ...d,
              description: "disconnect_nodes and update_connections only: ids of connectors already on the slate. connect_nodes names its new connectors with ids, never connectionIds."
            },
            gap: { type: "number", minimum: 0, maximum: 2e3 },
            offset: { ...kt({ type: "point" }), description: "duplicate_nodes: how far the copies sit from the notes copied; 20, 20 when left out." },
            placement: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: where to put the notes. With x and y, only arrangement and gap apply. connect: true with relativeTo makes notes that copy that note's look and are joined to it, 75 from its edge, as the canvas's connection handles do.",
              properties: {
                relativeTo: { type: "string" },
                direction: { type: "string", enum: [...Ti] },
                arrangement: { type: "string", enum: [...Mi] },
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
                url: { type: "string", maxLength: mt.urlLength, description: "The video's address." },
                title: { type: "string", maxLength: mt.titleLength },
                author: { type: "string", maxLength: mt.authorLength },
                start: { type: "integer", minimum: 1, maximum: mt.startSeconds, description: "Where to start, in seconds." },
                poster: { type: "string", maxLength: mt.urlLength, pattern: "^(https://\\S+|/[^/\\\\\\s]\\S*)$", description: "The poster picture: an https address, or a path on this app (/...)." },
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
                url: { type: "string", maxLength: Mt.urlLength, pattern: "^(https://\\S+|/(files|sbimages)/\\S+)$", description: "The stored picture: an https address, or a path in this app's file store (/files/... or /sbimages/...)." },
                width: { type: "number", minimum: 1, maximum: Mt.dimension, description: "The picture's width in pixels." },
                height: { type: "number", minimum: 1, maximum: Mt.dimension, description: "The picture's height in pixels." },
                alt: { type: "string", maxLength: Mt.altLength, description: "What the photo shows, for a screen reader." }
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
                  maxItems: ft.points,
                  items: { type: "array", minItems: 2, maxItems: 3, items: { type: "number" } },
                  description: "[x, y] or [x, y, pressure 0 to 1] in canvas units, in drawing order."
                },
                tool: { type: "string", enum: ["pen", "highlighter"], description: "pen (the default) or highlighter (wide, see-through)." },
                color: { type: "string", pattern: "^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$" },
                size: { type: "number", minimum: ft.minSize, maximum: ft.maxSize, description: "Width in canvas units: 4 for a pen, 18 for a highlighter when left out." }
              }
            } },
            style: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: note keys for the new notes. connect_nodes: connector keys for the new connectors.",
              properties: { ...i(jr), ...a(Dr) }
            },
            target: h,
            from: h,
            to: {
              ...h,
              description: `${h.description} connect_nodes may instead give {point: {x, y}} for a connector with a free end.`,
              properties: { ...h.properties, point: kt({ type: "point" }) }
            },
            layout: {
              type: "string",
              enum: [...Lr],
              description: "arrange_nodes: row, column, grid, circle; align-* and distribute-* as the canvas aligns by what you see; tidy moves notes apart until none overlaps; tree lays connected notes out in layers under their root."
            },
            changes: {
              type: "object",
              additionalProperties: !1,
              minProperties: 1,
              description: `update_nodes: note keys (and order: front or back). update_connections: connector keys. update_slate: ${Object.keys(pe).join(", ")}.`,
              properties: {
                ...o(Object.keys(H)),
                ...Object.fromEntries(Object.entries(Xe).map(([c, l]) => [c, kt(l.spec)])),
                ...a(Object.keys(Xt)),
                ...Object.fromEntries(
                  Object.entries(pe).map(([c, l]) => [c, c === "background" ? Ri() : c === "style" ? Ci() : kt(l.spec)])
                )
              }
            }
          }
        }
      }
    }
  };
}
function ro() {
  return we.map((t) => `${t}: ${bn[t].filter((e) => e !== "kind").join(", ")}`).join("; ");
}
function Bu(t = 20) {
  return [
    `The operations, applied in order. Each operation's kind decides which fields it may carry; any other field is refused. Fields by kind: ${ro()}.`,
    `add_nodes requires count (1 to ${t}): one add_nodes may add several notes (count 3, ids ["a","b","c"]) or one (count 1, ids ["a"]).`,
    "connect_nodes names its new connectors with ids (one per pair); connectionIds is only for disconnect_nodes and update_connections.",
    'Examples: {"kind":"add_nodes","count":1,"ids":["title"],"shape":"rectangle","text":"Title","x":0,"y":0,"width":240,"height":80}; {"kind":"add_nodes","count":2,"ids":["a","b"],"shape":"rectangle","text":"Step","placement":{"relativeTo":"title","direction":"below","arrangement":"row"}}; {"kind":"connect_nodes","from":{"ids":["title"]},"to":{"ids":["a"]},"ids":["title-a"]}; {"kind":"update_nodes","target":{"ids":["a"]},"changes":{"text":"First step"}}.'
  ].join(" ");
}
const fd = Object.freeze({
  name: "applySlateOperations",
  description: "Edit the existing slate without starting a new slate, replacing its content, or changing its theme unless the user explicitly asked for that. Always include a natural completion message.",
  parameters: Yu({}, { modelTool: !0 })
});
function pd(t) {
  return `Call applySlateOperations again with a safe, valid plan. ${[...no(t).map((n) => n.message), ...qu(t)].join(" ")}`;
}
function md(t) {
  if (typeof t?.message == "string" && t.message.trim()) return t.message.trim();
  const e = (t?.operations || []).reduce(
    (n, r) => n + (r.kind === "add_nodes" ? r.count || 0 : 1),
    0
  );
  return `Done — I applied ${e} ${e === 1 ? "change" : "changes"} to the slate.`;
}
const Fu = /^\s*-?\d+(?:\.\d+)?\s*$/, Hu = /^\s*\d+\s*$/, Uu = {
  add_nodes: { count: "integer", x: "number", y: "number", width: "number", height: "number" },
  arrange_nodes: { gap: "number" }
};
function gd(t) {
  if (!U(t) || !Array.isArray(t.operations)) return { plan: t, changes: [] };
  const e = [], n = t.operations.map((r, s) => {
    if (!U(r) || typeof r.kind != "string") return r;
    const i = `Operation ${s + 1}`, o = Uu[r.kind];
    if (!o) return r;
    const a = { ...r };
    for (const [h, d] of Object.entries(o)) {
      const f = a[h];
      typeof f == "string" && (d === "integer" ? Hu : Fu).test(f) && (a[h] = Number(f), e.push(`${i} ${h} ${JSON.stringify(f)} read as ${a[h]}.`));
    }
    return r.kind === "add_nodes" && a.count === void 0 && Array.isArray(a.ids) && a.ids.length > 0 && a.ids.every((h) => typeof h == "string" && h.length > 0) && (a.count = a.ids.length, e.push(`${i} count read as ${a.count}, one note per id.`)), a;
  });
  return e.length ? { plan: { ...t, operations: n }, changes: e } : { plan: t, changes: e };
}
export {
  nr as ARTWORK_ALIGNS,
  xi as ARTWORK_ELEMENTS,
  er as ARTWORK_FITS,
  gt as ARTWORK_LIMITS,
  Qu as BACKGROUND_GLOWS_MAX,
  rl as BORDER_STYLES,
  Xt as CONNECTOR_KEYS,
  Dr as CONNECTOR_STYLE_KEYS,
  ml as DEFAULT_FONTS,
  ed as DESIGN_TOOLS_MAX_BYTES,
  Cu as DOCUMENT_OPTION_KEYS,
  sl as EFFECTS,
  Zu as ELEVATIONS,
  Ju as ELEVATION_LAYERS,
  td as EXPORT_MODES,
  Eh as FONT_STYLES,
  cn as FONT_WEIGHTS,
  Ku as GRADIENT_LIMITS,
  Ie as INK_DEFAULTS,
  ft as INK_LIMITS,
  Ui as INK_TOOLS,
  Lr as LAYOUTS,
  pl as LIMITS,
  rd as MEDIA_FRAME_ORIGINS,
  Nl as MEDIA_HOST_NAMES,
  mt as MEDIA_LIMITS,
  Pl as MEDIA_NOTE_SIZE,
  Di as MEDIA_PROVIDERS,
  Xe as NODE_INTENT_KEYS,
  H as NODE_KEYS,
  jr as NODE_STYLE_KEYS,
  Vu as NOTE_GRADIENT_TYPES,
  _s as NOTE_READ_KEYS,
  Qr as NOTE_ROLES,
  Nh as NUMERIC_STYLES,
  bn as OPERATION_FIELDS,
  tt as OperationPlanError,
  Mt as PHOTO_LIMITS,
  Fl as PHOTO_NOTE_LONG_SIDE,
  Rr as PRESETS,
  Je as READ_LIMITS,
  pe as SLATE_KEYS,
  we as SLATE_OPERATION_KINDS,
  fd as SLATE_OPERATION_TOOL,
  Jr as TEXT_TRANSFORMS,
  Yt as TYPE_LIMITS,
  pu as alignPositions,
  ad as applyPlanToJSON,
  Al as backgroundOf,
  Qh as checkArtwork,
  Oi as checkPart,
  xn as contractLimits,
  wn as contractLists,
  dd as describeOperations,
  mu as distributePositions,
  no as groupPlanErrors,
  Gi as inkNote,
  Zl as inkOutline,
  Fr as isInkNote,
  sd as isMediaUrl,
  id as mediaEmbedUrl,
  od as mediaLabel,
  md as naturalOperationFallback,
  gd as normalizePlan,
  ro as operationFieldsByKind,
  pd as operationPlanRetryPrompt,
  vs as operationRanges,
  Bu as operationsDescription,
  nd as parseArtwork,
  Bi as parseMediaUrl,
  Yr as parseStart,
  Xl as photoNoteSize,
  qu as planErrorHints,
  ud as planErrorsOf,
  eo as readConnector,
  Ph as readFontWeight,
  Wi as readInk,
  Xi as readInkValue,
  Bl as readMedia,
  Fi as readMediaValue,
  to as readNote,
  Wl as readPhoto,
  Hi as readPhotoValue,
  cd as readSlate,
  tu as recognizeInk,
  Zi as rotatedBounds,
  $i as sanitizeArtwork,
  Yu as slateOperationPlanSchema,
  Ql as storeInk,
  Gl as storePhoto,
  ld as summarizeSlate,
  eu as tidyInkOptions,
  yu as tidyPositions,
  hd as toSlateDocument,
  vn as toStoredSlate,
  wu as treePositions,
  ru as validatePlan
};
